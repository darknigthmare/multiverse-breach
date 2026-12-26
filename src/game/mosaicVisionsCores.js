// Floorplans for the City. Roads and collision footprints are in the same
// coordinates as the walking actor. Only the painting shifts down to its feet.
import { TAU, cream, gold, rect, line, poly, oval, glow, at, floor, stone } from './mosaicFacadeBrushes.js';
import { path, block, run, site } from './mosaicStreetPlans.js';
import { STREET_ROUTES } from './mosaicStreetRoutes.js';
import { MOSAIC_PERSON_FOOT_OFFSET as FOOT } from './mosaicCityRuntime.js';
import { drawBiomeGround } from './mosaicBiomeGround.js';

const ELM='A Nightmare on Elm Street', ATTIC='Hellraiser', DRAIN='Saw';
const RANCH='The Ring', HOUSE='The Grudge', FARM='The Conjuring';
const WOODS='Marble Hornets', WEST='Splatterhouse', VOID='Agony';
const gate=(x,y,w=98)=>block('pass','gate',x,y,w,42);
const high=(id,x,y,w,h)=>block(id,'tower',x,y,w,h);
const low=(id,x,y,w,h)=>block(id,'kiosk',x,y,w,h);
const stand=(id,x,y,w,h)=>block(id,'planter',x,y,w,h);
const race=(u,points,...stops)=>run(...STREET_ROUTES[u].slice(3),...stops.map(i=>points[i]));

function boiler() {
  // Steps rise along successive flues. Four feeds converge below the furnace.
  const steps=[[180,245],[283,245],[283,180],[490,180],[490,103],[693,103],[693,154],[829,154],
    [829,246],[1050,246],[1050,165],[1202,165],[1202,99],[1400,99],[1400,181],[1620,181],[1620,245],[1740,245]];
  return {
    landmarks:[
      high('chimney',189,411,144,191),low('bunk',430,438,153,159),
      high('valve',628,433,102,142),high('boiler',893,442,270,158),
      high('meter',1172,425,122,173),high('return',1428,430,155,161),
      high('flue',1652,411,91,178),low('radiator',291,646,220,110),
      low('left',1507,635,108,119),gate(1613,635),low('right',1700,635,68,124),
      low('drums',257,927,170,134),low('coals',658,908,204,120),
      low('leak',1100,918,169,112),high('stack',1395,942,116,100)
    ],
    paths:[
      path('steps',64,...steps),
      path('riser',66,[180,245],[71,285],[71,942],[169,1040],[1740,1040],[1740,812]),
      path('iron',57,[1740,245],[1818,323],[1818,734],[1740,812]),
      path('coal',79,[71,560],[735,560],[870,605],[1028,555],[1818,555]),
      path('boiler',88,[870,605],[870,704],[820,754],[820,1040]),
      path('west',55,[283,245],[310,272],[310,560]),
      path('valve',50,[490,180],[549,239],[549,560]),
      path('feed',56,[693,154],[723,184],[723,560]),
      path('water',51,[1050,246],[1070,266],[1070,555]),
      path('coal-chute',59,[1400,181],[1278,303],[1278,555]),
      path('steam',54,[1620,245],[1554,311],[1554,555]),
      path('door',64,[1613,555],[1613,812]),
      path('service',67,[71,781],[490,781],[625,721],[870,704],[1035,736],[1290,811],[1740,812]),
      path('foot',50,[490,560],[490,781],[396,875],[396,1040]),
      path('pipes',57,[1070,555],[1035,736],[890,880],[890,1040]),
      path('sump',53,[1278,555],[1290,811],[1290,1040])
    ],
    sites:[site('A',693,103,'Soufflet des fours','Furnace bellows'),site('B',1740,812,'Purge de secours','Emergency vent')],
    flow:race(ELM,steps,2,5,8,11,14)
  };
}

function rafters(){
  // Cross-bracing divides the wide plank floor. The gate is in a narrow loft bay.
  const truss=[[180,245],[324,101],[477,254],[637,94],[810,267],[951,126],[1114,289],[1291,112],[1431,252],[1588,95],[1740,245]];
  return {
    landmarks:[
      high('beams',185,401,133,158),gate(328,421,120),high('attic',492,426,191,154),
      low('trunk',710,421,97,163),high('window',966,431,240,153),high('ratchet',1190,431,112,159),
      high('mirror',1413,418,174,151),low('luggage',1628,407,112,173),
      low('chest',330,636,218,122),low('wheel',1602,645,147,146),
      low('crates',280,927,199,102),high('post',633,914,122,112),
      low('desk',1144,928,247,109),low('books',1478,933,104,97)
    ],
    paths:[
      path('truss',64,...truss),
      path('skirting',58,[180,245],[72,286],[72,971],[140,1040],[1740,1040],[1740,245]),
      path('rafters',74,[72,547],[514,547],[641,602],[783,541],[1131,541],[1326,608],[1495,548],[1740,548]),
      path('arch',58,[324,101],[328,547]),path('west',50,[637,94],[626,213],[626,595]),
      path('garret',68,[810,267],[810,541]),path('iron',52,[1114,289],[1114,541]),
      path('loft',55,[1291,112],[1291,596]),path('east',54,[1588,95],[1550,292],[1550,548]),
      path('braces',60,[72,786],[360,786],[545,738],[772,837],[997,737],[1193,839],[1423,760],[1740,812]),
      path('diagonal',66,[514,547],[772,837],[772,1040]),
      path('chain',63,[1131,541],[997,737],[823,1040]),
      path('central',57,[783,541],[997,737]),path('star',53,[545,738],[425,858],[425,1040]),
      path('slope',51,[1326,608],[1423,760],[1352,897],[1352,1040]),
      path('landing',55,[1596,789],[1596,1040])
    ],
    sites:[site('A',180,245,'Chatière du toit','Roof vent'),site('B',1352,1040,'Palier des cartons','Packing landing')],
    flow:race(ATTIC,truss,1,3,5,7,9)
  };
}

function washroom(){
  // The channels turn at right angles around a pair of flooded cells.
  const tube=[[180,245],[180,114],[448,114],[448,267],[708,267],[708,170],[1043,170],
    [1043,98],[1279,98],[1279,229],[1530,229],[1530,142],[1740,142],[1740,245]];
  return {
    landmarks:[
      low('sink',250,414,218,180),high('shower',535,417,214,177),
      high('clock',851,423,239,139),gate(1043,442,120),high('duct',1178,418,138,182),
      high('tank',1400,419,144,185),low('tub',1637,415,149,186),
      low('barrel',253,635,119,108),low('ductwork',464,651,147,111),
      low('valves',1587,661,146,153),
      low('cassette',250,932,232,114),low('mops',647,924,199,117),
      low('floor',1115,925,190,115),low('drain',1420,921,177,128)
    ],
    paths:[
      path('supply',64,...tube),
      path('wall',54,[180,245],[76,245],[76,1040],[1740,1040],[1740,245]),
      path('channel',74,[76,549],[1740,549]),
      path('filter',51,[448,267],[397,267],[397,549]),
      path('cell',54,[708,267],[687,267],[687,549]),path('clock',65,[1043,170],[1043,549]),
      path('east',56,[1279,229],[1290,229],[1290,549]),path('cistern',49,[1530,229],[1530,549]),
      path('return',83,[76,784],[682,784],[682,724],[1168,724],[1168,797],[1740,797]),
      path('overflow',59,[350,549],[350,784]),path('laundry',60,[682,549],[682,784]),
      path('floor',73,[926,549],[926,844],[820,844],[820,1040]),
      path('sump',56,[1168,549],[1168,724]),path('lateral',58,[1474,549],[1474,797]),
      path('basin',57,[488,784],[488,1040]),path('bench',58,[1272,797],[1272,1040]),
      path('acid',55,[1617,797],[1617,1040])
    ],
    sites:[site('A',76,784,'Robinet d’arrêt','Shutoff valve'),site('B',1740,142,'Dérivation de la minuterie','Timer bypass')],
    flow:race(DRAIN,tube,1,3,5,8,10)
  };
}

function pasture(){
  // Seven wet stepping stones lead off the oval race track towards the well.
  const coast=[[180,245],[285,144],[413,100],[589,130],[785,202],[969,245],[1149,180],[1262,108],
    [1433,92],[1577,132],[1663,182],[1740,245]];
  return {
    landmarks:[
      stand('cliff',211,411,177,170),high('stable',484,418,237,182),
      stand('oak',721,397,106,108),low('well',956,459,175,136),
      high('barn',1205,432,140,145),stand('cypress',1465,421,126,173),
      low('hay',1647,434,107,167),
      low('rail',181,623,112,112),gate(307,643,131),low('hayride',429,655,103,112),
      stand('beach',1603,677,127,137),
      low('ford',289,911,205,127),low('tape',662,909,178,118),
      stand('trees',1118,925,209,127),low('stalls',1466,907,153,129)
    ],
    paths:[
      path('coast',67,...coast),path('dune',60,[180,245],[65,276],[53,589],[82,811],[171,1017],[270,1040],[1740,1040],[1740,812]),
      path('hills',62,[1740,245],[1817,442],[1804,680],[1740,812]),
      path('horseshoe',80,[62,545],[316,551],[580,570],[741,536],[826,505],[870,595],[1057,565],
        [1095,484],[1082,318],[993,286],[862,287],[810,360],[826,505]),
      path('paddock',66,[1095,484],[1095,539],[1190,561],[1387,557],[1601,574],[1810,570]),
      path('bay',60,[285,144],[332,333],[316,551]),path('stable',53,[589,130],[633,311],[650,505],[580,570]),
      path('ford',64,[969,245],[993,286]),path('hedge',54,[1433,92],[1350,323],[1387,557]),
      path('west',65,[316,551],[307,640],[307,787]),
      path('surf',71,[82,811],[307,787],[543,754],[805,813],[1062,772],[1277,732],[1489,779],[1740,812]),
      path('stones',58,[870,595],[890,642],[805,813],[820,1040]),
      path('track',59,[580,570],[543,754],[461,880],[450,1040]),
      path('race',55,[1057,565],[1125,616],[1062,772],[956,856],[875,1040]),
      path('shore',53,[1387,557],[1277,732],[1318,927],[1289,1040]),
      path('trail',50,[1489,779],[1600,823],[1650,1010],[1650,1040])
    ],
    sites:[site('A',180,245,'Balise de la falaise','Cliff marker'),site('B',1650,1010,'Marée basse','Low tide')],
    flow:race(RANCH,coast,1,3,5,7,9)
  };
}

function tatami(){
  // A nested corridor curls around the stairwell. Two gardens flank it.
  const gallery=[[180,245],[267,245],[267,115],[586,115],[586,199],[853,199],[853,97],[1131,97],
    [1131,244],[1375,244],[1375,135],[1659,135],[1659,245],[1740,245]];
  return {
    landmarks:[
      high('lattice',251,400,200,180),low('pond',492,424,128,172),
      high('screen',712,435,188,154),high('stairs',1001,444,225,171),
      high('hatch',1232,437,97,155),high('paper',1492,417,201,156),
      low('shoes',204,646,189,102),low('rack',457,662,160,108),
      stand('bamboo',1462,659,105,159),gate(1570,640),low('walls',1671,649,92,155),
      low('tea',315,923,280,109),low('futon',671,920,149,130),
      low('box',1111,913,172,140),stand('pine',1409,932,158,150)
    ],
    paths:[
      path('gallery',61,...gallery),path('eaves',59,[180,245],[68,245],[68,1040],[1740,1040],[1740,245]),
      path('entrance',71,[68,548],[405,548],[405,567],[846,567],[846,299],[1153,299],[1153,565],[1344,565],[1344,543],[1740,543]),
      path('spring',58,[267,245],[388,245],[388,548]),path('mirror',56,[586,199],[586,567]),
      path('roof',54,[853,199],[846,199],[846,299]),path('landing',57,[1131,244],[1153,244],[1153,299]),
      path('annex',54,[1375,244],[1344,244],[1344,543]),path('wall',54,[1659,245],[1659,543]),
      path('back',59,[68,747],[615,747],[615,807],[1282,807],[1282,778],[1740,778]),
      path('step',78,[846,567],[1153,567]),path('stair',62,[968,567],[968,704],[792,704],[792,807],[820,807],[820,1040]),
      path('shoe',53,[338,548],[338,747]),path('bedding',58,[615,567],[615,747],[525,747],[525,1040]),
      path('pond',52,[1153,565],[1153,719],[1282,719],[1282,807],[1282,1040]),
      path('kitchen',54,[1570,543],[1570,778],[1570,1040])
    ],
    sites:[site('A',267,115,'Lucarne de la galerie','Gallery skylight'),site('B',1282,1040,'Marche du vestibule','Vestibule step')],
    flow:race(HOUSE,gallery,2,4,6,8,10)
  };
}

function farmhouse(){
  // Long shallow drive past the storm cellar. A separate path circles
  // the old orchard on the west, even when the cellar yard is chained.
  const orchard=[[180,245],[334,228],[447,102],[669,102],[754,191],[979,191],[1110,92],
    [1280,92],[1376,188],[1530,258],[1740,245]];
  return {
    landmarks:[
      high('silo',193,409,137,159),low('woodpile',376,429,120,164),
      stand('tree',634,411,220,211),high('house',981,436,338,170),
      high('wing',1240,446,82,157),high('shed',1503,434,201,155),
      low('bench',210,639,155,128),stand('post',377,658,87,109),
      low('cellar',957,650,133,109),stand('bush',1597,658,155,125),
      low('cart',262,924,234,121),gate(460,931,129),stand('apple',659,916,165,116),
      low('radio',1108,918,154,109),stand('roots',1400,940,154,114)
    ],
    paths:[
      path('orchard',66,...orchard),
      path('orchard-edge',53,[180,245],[63,299],[63,726],[114,815],[114,1040],[1740,1040],[1740,245]),
      path('yard',74,[63,550],[458,562],[659,596],[801,549],[1229,549],[1451,581],[1740,533]),
      path('wood',51,[334,228],[283,294],[283,556]),path('fruit',62,[447,102],[483,168],[483,564]),
      path('tree',54,[754,191],[783,277],[783,556]),path('silo',50,[1110,92],[1178,187],[1178,549]),
      path('evergreen',52,[1376,188],[1376,570]),path('road',55,[1530,258],[1650,355],[1650,547]),
      path('drive',89,[114,815],[460,790],[820,756],[1187,795],[1431,760],[1740,812]),
      path('steps',76,[801,549],[836,659],[820,756],[820,1040]),
      path('swing',57,[458,562],[460,790],[460,1040]),
      path('cellar',56,[1229,549],[1072,614],[1059,708],[1187,795],[1281,896],[1281,1040]),
      path('hedge',50,[1451,581],[1431,760],[1554,857],[1613,1040])
    ],
    sites:[site('A',1110,92,'Portillon du verger','Orchard wicket'),site('B',114,1040,'Ponton du pré','Meadow pier')],
    flow:race(FARM,orchard,1,3,5,7,9)
  };
}

function rosswood(){
  // Two looping trails meet at the camera. The two legs of the fork are
  // marked at ground level, with the blind gate off on the short spur.
  const trail=[[180,245],[346,251],[466,165],[564,100],[694,145],[812,258],[953,177],[1101,105],
    [1278,186],[1406,230],[1562,170],[1634,116],[1740,245]];
  return {
    landmarks:[
      stand('cedar',243,409,178,183),low('pack',480,419,127,141),
      stand('pine',739,447,194,163),high('camera',1021,439,149,162),
      stand('thicket',1231,428,96,162),high('tower',1447,431,198,161),
      stand('pines',1660,399,91,157),
      stand('sink',179,637,124,145),stand('fir',362,652,148,128),
      low('fallen',1520,662,147,114),gate(1657,652,101),
      low('log',229,917,171,139),stand('shadow',498,905,172,111),
      low('tapes',713,921,107,130),stand('stones',1153,925,274,107),stand('brush',1485,914,114,118)
    ],
    paths:[
      path('trail',62,...trail),path('spur',53,[180,245],[87,279],[50,492],[69,712],[103,854],[133,1040],[1740,1040],[1740,812]),
      path('drop',51,[1740,245],[1792,370],[1816,628],[1740,812]),
      path('branch',53,[53,527],[390,552],[606,596],[733,580],[886,534],[1108,577],[1300,549],[1591,569],[1802,548]),
      path('left',48,[346,251],[379,307],[390,552]),path('west',53,[564,100],[580,238],[606,596]),
      path('camera',56,[812,258],[902,336],[886,534]),path('watch',53,[1101,105],[1140,349],[1108,577]),
      path('fire',58,[1278,186],[1311,291],[1313,428],[1300,549]),
      path('dark',49,[1562,170],[1580,358],[1591,569]),path('bar',54,[1657,566],[1657,791]),
      path('wrack',73,[69,712],[190,789],[490,790],[624,757],[820,787],[1161,751],[1385,808],[1527,761],[1740,812]),
      path('fork',66,[390,552],[478,573],[479,708],[490,790],[355,832],[355,1040]),
      path('lens',65,[733,580],[693,681],[820,787],[903,658],[886,534]),
      path('tapes',49,[820,787],[820,1040]),
      path('gear',50,[1108,577],[1161,751],[969,837],[888,1040]),
      path('copse',56,[1300,549],[1385,808],[1349,943],[1377,1040])
    ],
    sites:[site('A',564,100,'Balise des cèdres','Cedar marker'),site('B',1740,812,'Sortie du sentier','Trail exit')],
    flow:race(WOODS,trail,2,4,6,8,10)
  };
}

function ancestral(){
  // A processional aisle splits around a stone altar, then rejoins in
  // the cellar. The west side gallery connects directly to the outer yard.
  const vault=[[180,245],[325,146],[459,146],[551,238],[676,238],[810,104],[1125,104],
    [1259,238],[1384,238],[1476,146],[1600,146],[1740,245]];
  return {
    landmarks:[
      high('arch',227,415,186,202),high('candle',422,423,78,177),
      high('window',573,431,158,174),high('organ',969,441,388,170),
      high('glass',1227,426,104,161),high('column',1410,412,116,188),
      gate(1545,424,128),high('statue',1672,424,94,182),
      low('altar',961,650,126,133),low('wine',271,632,188,121),low('stone',1629,629,127,99),
      low('tomb',259,928,201,138),high('red',622,941,105,126),
      high('blue',1154,916,135,125),stand('pit',1410,925,154,106)
    ],
    paths:[
      path('vault',71,...vault),path('cloister',56,[180,245],[63,245],[63,1040],[1740,1040],[1740,245]),
      path('dais',85,[63,552],[620,552],[701,596],[784,596],[845,552],[1075,552],[1136,596],[1219,596],[1300,552],[1740,552]),
      path('candle',51,[325,146],[351,248],[351,552]),path('west',51,[676,238],[705,267],[705,596]),
      path('choir',65,[810,104],[745,169],[745,596]),path('glass',52,[1384,238],[1316,306],[1316,552]),
      path('lock',61,[1600,146],[1545,201],[1545,552]),
      path('fan',77,[845,552],[793,653],[850,764],[960,805],[1070,764],[1127,653],[1075,552]),
      path('aisle',82,[63,760],[307,760],[399,710],[700,710],[850,764],[1070,764],[1220,710],[1521,710],[1613,760],[1740,760]),
      path('nave',95,[960,805],[820,885],[820,1040]),path('pillar',50,[620,552],[531,710],[465,883],[465,1040]),
      path('stairs',66,[1300,552],[1393,710],[1281,852],[1281,1040]),
      path('wine',54,[465,552],[399,623],[399,710]),path('well',53,[1521,710],[1561,820],[1599,1040])
    ],
    sites:[site('A',63,760,'Banc de la crypte','Crypt pew'),site('B',1600,146,'Galerie des vitraux','Glass gallery')],
    flow:race(WEST,vault,1,3,5,7,9)
  };
}

function canopy(){
  // Rafts of basalt hang from luminous roots. Spurs split on the long
  // diagonal bridge rather than radiating around the spawn.
  const tangle=[[180,245],[281,198],[359,102],[535,162],[626,244],[798,188],
    [922,115],[1071,224],[1240,260],[1328,175],[1439,98],[1626,218],[1740,245]];
  return {
    landmarks:[
      stand('pillar',214,392,136,208),stand('fruit',469,425,140,167),
      stand('arch',751,438,275,166),stand('nest',1097,441,194,158),
      high('spikes',1429,420,201,174),stand('ledge',1651,413,97,163),
      stand('thorn',199,650,143,119),gate(348,638,138),stand('fang',461,668,69,106),
      stand('roots',1543,674,144,129),
      stand('crown',254,906,194,113),stand('bones',675,923,103,112),
      stand('pod',1096,918,143,112),stand('hive',1439,927,180,118)
    ],
    paths:[
      path('tangle',62,...tangle),path('bark',52,[180,245],[69,266],[51,461],[79,680],[49,797],[94,946],[163,1040],[1740,1040],[1740,812]),
      path('fracture',77,[62,545],[383,536],[575,607],[783,557],[949,588],[1150,551],[1326,604],[1567,546],[1810,585]),
      path('ridge',50,[1740,245],[1807,418],[1810,585],[1740,812]),
      path('twig',49,[281,198],[343,342],[383,536]),path('teeth',52,[535,162],[584,303],[575,607]),
      path('canopy',56,[1071,224],[948,306],[949,588]),path('rock',56,[1240,260],[1258,386],[1231,575]),
      path('shaft',52,[1626,218],[1564,304],[1567,546]),path('gate',66,[348,537],[348,755]),
      path('arm',77,[49,797],[210,788],[417,747],[594,798],[832,753],[991,779],[1225,716],[1495,794],[1740,812]),
      path('crown',53,[575,607],[531,697],[594,798],[437,918],[409,1040]),
      path('braid',73,[783,557],[832,753],[919,837],[820,1040]),
      path('tree',54,[949,588],[832,753],[745,867],[769,1040]),
      path('pod',59,[1150,551],[1060,666],[991,779]),
      path('bone',47,[1326,604],[1225,716],[1275,897],[1222,1040]),
      path('chains',49,[1495,794],[1581,832],[1602,1040])
    ],
    sites:[site('A',922,115,'Graine du vide','Void seed'),site('B',409,1040,'Écorce de basalte','Basalt bark')],
    flow:race(VOID,tangle,1,3,5,7,10)
  };
}

// Autumn in the orchard, signal noise at sea, and cold light inside the
// house need different values even on the simplified floor-only map.
const ink='#100f1c',snow='#ebfff6',red='#f84935',coal='#372131',copper='#bb603c',brass='#d5a064';
const silver='#a2b3c4',lead='#475069',teal='#79ebdd',blue='#6ba9ce',plum='#754883';
const palette={
  // Field, low light, highlight, road, curb, point of interest.
  [ELM]:['#502c32','#241f2b','#a55a40','#5f4b52','#e9864e','#ff752c'],
  [ATTIC]:['#422e42','#211b34','#885458','#704443','#de9856','#cb8fff'],
  [DRAIN]:['#467474','#203b4b','#a0cdb8','#769d97','#c4f4cf','#84fce4'],
  [RANCH]:['#44615f','#223847','#809f86','#7c8f82','#abc5ab','#cceeff'],
  [HOUSE]:['#95835f','#352a37','#d7bb79','#564046','#cc9d68','#80c3ac'],
  [FARM]:['#8e5e37','#573232','#eeaa53','#b58851','#e9c381','#ffd162'],
  [WOODS]:['#33453e','#131f29','#658154','#766858','#ad965c','#bddf84'],
  [WEST]:['#443447','#231c32','#6b555e','#923448','#dd9b67','#ff6f56'],
  [VOID]:['#190e25','#0b0b1c','#4f2448','#773549','#fe8653','#ff503a']
};

function random(seed){
  let x=seed;
  return ()=>((x=Math.imul(x,1664525)+1013904223|0)>>>0)/4294967296;
}

function bolts(c,x,y,width,n,col=silver) {
  for(let i=0;i<n;i++){
    const dx=x+width*i/(n-1);
    rect(c,dx-3,y-3,6,6,ink);rect(c,dx-2,y-2,4,3,col);
  }
}

function diamond(c,x,y,w,h,tint,edge=ink,weight=2) {
  poly(c,[[x,y-h],[x+w,y],[x,y+h],[x-w,y]],tint,edge,weight);
}

function tiles(c,world,base,shade,light,rand) {
  const xStep=world===ELM?66:world===WEST?53:world===DRAIN?37:world===HOUSE?108:97;
  const yStep=world===ELM?28:world===WEST?41:world===DRAIN?37:world===HOUSE?72:22;
  const stagger=world===ELM||world===WEST||world===ATTIC;
  for(let j=0;j<1092;j+=yStep)for(let i=stagger&&j%(yStep*2)?-xStep/2:0;i<1890;i+=xStep){
    rect(c,i,j,xStep-1,yStep-1,shade);
    rect(c,i+2,j+2,xStep-3,yStep-3,base);
    rect(c,i+2,j+2,xStep-3,2,light+'95');
    if(rand()<.43)rect(c,i+1,j+1,xStep-2,yStep-2,rand()<.5?'#200f273a':'#ffe6ad13');
    if(world===ATTIC){
      for(let d=0;d<3;d++)rect(c,i+7+rand()*40,j+4+rand()*15,18+rand()*32,1,light+'93');
      bolts(c,i+6,j+10,xStep-12,2,brass);
    }else if(world===HOUSE){
      for(let y=5;y<70;y+=4)rect(c,i+4,j+y,xStep-8,2,light+'7c');
      for(const x of [i,i+xStep-7]){
        rect(c,x,j,7,yStep,'#53474a');
        for(let y=5;y<70;y+=8)rect(c,x+2,j+y,3,3,light+'9e');
      }
    }else if(world===WEST&&rand()<.32)diamond(c,i+26,j+20,7,5,light,shade,1);
    else if(rand()<.12)line(c,[[i+4,j],[i+xStep*.4,j+yStep*.57],[i+xStep*.62,j+yStep*.52],[i+xStep*.71,j+yStep]],shade+'b5');
  }
}

function meadow(c,world,base,shade,light,rand) {
  if(world===FARM) {
    for(let i=-325;i<1920;i+=19){
      line(c,[[i,0],[i+298,1087]],shade+'72',7);
      line(c,[[i+5,0],[i+303,1087]],light+'54',4);
    }
  }
  for(let i=0;i<181;i++)glow(c,rand()*1890,rand()*1080,25+rand()*106,(i%3?shade:light)+'97');
  for(let i=0;i<3490;i++){
    const x=rand()*1890,y=rand()*1080;
    rect(c,x,y,3+rand()*7,2,i%5?shade+'9e':light);
    if(i%5===0)line(c,[[x-4,y-5],[x,y],[x+5,y-8]],light+'bb',2);
    if(i%19===0&&world===WOODS) {
      oval(c,x,y,10,5,shade);oval(c,x,y-2,8,4,base);rect(c,x-4,y-5,6,2,light);
    }
  }
  if(world===RANCH)for(let i=0;i<50;i++){
    const x=rand()*1890,y=43+rand()*960,w=rand()*46+13;
    oval(c,x,y,w,w*.3,'#334f57',shade,3);
    oval(c,x+1,y+1,w*.89,w*.24,'#536f78');
    rect(c,x-w*.58,y-4,w*.74,2,'#b0d7d99a');
  }
}

function abyss(c,shade,light,rand){
  for(let n=0;n<93;n++)glow(c,rand()*1880,rand()*1080,106+rand()*55,light+'a5');
  for(let n=0;n<143;n++){
    const x=rand()*1880,y=rand()*1080,w=rand()*20+4,h=rand()*80+19;
    poly(c,[[x-w,y-h*.33],[x,y-h],[x+w,y-h*.68],[x+6,y]],shade,light,2);
    poly(c,[[x-w,y-h*.33],[x,y-h],[x+4,y-h*.77],[x+6,y]],light,null);
    line(c,[[x-w,y-h*.33],[x,y-h],[x+w,y-h*.68]],n%5?'#99515c':red,2);
  }
  for(let n=0;n<940;n++)rect(c,rand()*1890,rand()*1080,2,2+n%6,n%3?'#922949':red);
}

// Build all outlines first, then all interiors, so intersecting tracks
// read as one walkable surface and do not leave seams at junctions.
function surfacing(c,paths,world,rand){
  const [,shade,,road,edge]=palette[world];
  const natural=[RANCH,FARM,WOODS,VOID].includes(world);
  c.lineCap=natural?'round':'square';
  c.lineJoin=natural?'round':'bevel';
  const trims=[[18,ink+'91'],[13,shade],[9,edge],[4,shade],[-1,road]];
  if(world===VOID)trims.unshift([41,'#fe431842'],[26,'#ba3530']);
  for(const [w,col] of trims)for(const p of paths)line(c,p.points,col,p.width+w);
  for(const p of paths)for(let j=1;j<p.points.length;j++){
    const [x,y]=p.points[j-1],[u,v]=p.points[j],dist=Math.hypot(u-x,v-y);
    const r=p.width/2-3,spacing=world===DRAIN?29:world===ATTIC?27:world===HOUSE?19:world===ELM?16:12;
    at(c,x,y,()=>{
      c.rotate(Math.atan2(v-y,u-x));
      if(world===ELM||world===WEST||world===ATTIC)for(const d of [-1,1]){
        rect(c,0,d*(r-5)-2,dist,3,world===WEST?brass:shade);
        rect(c,0,d*(r-8)-1,dist,2,world===WEST?'#562039':edge);
      }
      if(world===DRAIN)for(const offset of [-r*.53,0,r*.53])rect(c,0,offset,dist,2,shade+'8a');
      if(world===FARM)for(const offset of [-17,17])rect(c,0,offset,dist,5,'#64453568');
      if(world===VOID){
        line(c,[[0,-7],[dist*.56,5],[dist,0]],'#cc5653',6);
        line(c,[[0,-7],[dist*.56,5],[dist,0]],'#ff9949',2);
      }
      for(let i=spacing*.5;i<dist;i+=spacing){
        if(world===ELM){
          rect(c,i,-r+9,4,2*r-18,ink+'ce');rect(c,i+4,-r+9,2,2*r-18,edge+'8d');
          if(p.id==='steps'||p.id==='boiler')rect(c,i+5,-r+10,3,2*r-20,edge);
          if(i%32<16)bolts(c,i,-r+4,7,2,copper);
        }else if(world===ATTIC){
          rect(c,i,-r+9,2,2*r-18,shade+'bb');
          diamond(c,i+12,0,7,11,road,brass,2);
        }else if(world===HOUSE||world===DRAIN){
          rect(c,i,-r,2,r*2,shade+'a9');rect(c,i+3,-r,1,r*2,edge+'88');
          if(world===HOUSE)rect(c,i+6,-r*.52,2,rand()*r,edge+'6d');
        }else if(world===WEST){
          if(i%36<12)diamond(c,i,0,4,r*.34,brass,coal,2);
        }else if(world===VOID){
          const d=rand()>.5?1:-1;
          line(c,[[i-11,d*r],[i,d*(r-8)],[i+4,d*r]],'#ff8850',2);
          if(rand()<.3)line(c,[[i,d*r],[i+4,d*(r+12)],[i-6,d*(r+24)]],'#bd4540',4);
        }else{
          for(let n=0;n<4;n++)rect(c,i+rand()*6,(rand()-.5)*r*1.95,2+rand()*6,2,n?shade+'88':edge);
          if(world===WOODS&&p.id==='fork')rect(c,i,-r+5,3,r*2-10,edge);
        }
      }
    });
  }
}

function chain(c,start,end,n,width=5,metal=silver){
  const [x,y]=start,[dx,dy]=[end[0]-x,end[1]-y],len=Math.hypot(dx,dy)/n;
  at(c,x,y,()=>{
    c.rotate(Math.atan2(dy,dx));
    for(let i=0;i<n;i++){
      const v=i%2?width*.38:width;
      oval(c,len*(i+.5),0,len*.63,v,null,ink,6);
      oval(c,len*(i+.5),0,len*.63,v,null,metal,2.4);
      rect(c,len*i+2,-v-1,len*.54,1,snow);
    }
  });
}

function markings(c,world,rand){
  if(world===ELM){
    for(const x of [665,991]){
      floor(c,x,622,68,65,'#311823');
      for(let i=0;i<6;i++)rect(c,x+7+10*i,629,4,49,'#fc5b2b');
      glow(c,x+34,652,79,'#ee563cbc');
    }
    for(const x of [733,943])for(let n=0;n<7;n++)line(c,[[x,717+n*12],[x+12,708+n*12]],'#eaa55f',6);
    for(let i=0;i<4;i++)line(c,[[465+i*17,695],[473+i*21,735],[501+i*18,774]],'#241528',4);
  }else if(world===ATTIC){
    // Gilt joinery and oblique chain shadows lead into the skylight.
    for(const [x,y,r] of [[803,662,63],[1138,742,48],[552,628,36],[1295,630,35]]){
      for(let i=0;i<4;i++)diamond(c,x,y,r-i*8,(r-i*8)*.8,i===0?ink:'#302137',i%2?brass:gold,2);
      for(const s of [-1,1])for(const d of [-1,1])line(c,[[x+s*r,y],[x+s*r*1.25,y+d*r*.21],[x+s*r*.82,y+d*r*.54]],'#fbc77c',3);
      rect(c,x-4,y-4,9,9,brass);
    }
    chain(c,[852,502],[772,837],23,6,lead);chain(c,[1000,503],[1145,823],24,6,lead);
    glow(c,957,514,192,'#b69cf07f');
  }else if(world===DRAIN){
    for(const x of [805,1000]){
      floor(c,x-27,604,54,145,lead);
      for(let y=612;y<742;y+=10)rect(c,x-20,y,40,5,ink);
    }
    for(const [x,y] of [[532,565],[868,596],[1072,742],[1200,603]]){
      line(c,[[x,y],[x+22,y+35],[x+12,y+43],[x+39,y+63],[x+44,y+94]],'#1b3341',4);
      line(c,[[x+22,y+35],[x+44,y+28],[x+69,y+37]],'#172632',2);
    }
    for(let n=0;n<71;n++){
      const x=rand()*1800,y=rand()*1080;
      oval(c,x,y,5+n%24,3+n%9,'#28576fa0');
      rect(c,x-8,y-2,10,2,'#b0f3ef88');
    }
  }else if(world===RANCH){
    for(let i=0;i<7;i++){
      const x=865-i*6+Math.sin(i*2)*9,y=554+i*33;
      oval(c,x,y,23,11,'#3f5057',ink);
      oval(c,x-1,y-4,22,10,'#9baca4','#536770',2);rect(c,x-8,y-11,13,2,snow);
    }
    for(let n=0;n<27;n++){
      const x=350+n*32;
      rect(c,x,699+Math.sin(n*.27)*78,rand()*62+12,2,'#c7e9ee9a');
    }
  }else if(world===HOUSE){
    for(let i=0;i<32;i++){
      const x=1030+Math.cos(i)*rand()*127,y=545+i*6;
      at(c,x,y,()=>{c.rotate(i*.4);rect(c,-6,-10,11,19,'#f1e7c7');rect(c,-3,-5,2,10,coal);});
    }
    for(let i=0;i<24;i++)line(c,[[980+i*4,556],[920+i*4,617],[947+i*3,669],[867+i*3,728],[872+i*3,738+i%7*6]],'#150e1c91',1);
  }else if(world===FARM){
    for(const s of [-1,1])for(let n=0;n<9;n++){
      const x=650+4*n+s*31,y=561+n*15;
      rect(c,x-4,y-5,8,11,'#4e3024');rect(c,x+6,y-3,9,11,'#64402c');
    }
    for(let i=0;i<83;i++){
      const x=601+Math.cos(i)*rand()*320,y=488+rand()*300;
      diamond(c,x,y,6,3,i%2?gold:'#c14f20','#6c362b',1);
    }
  }else if(world===WOODS){
    for(let i=0;i<18;i++) {
      const x=998+Math.sin(i*.22)*119,y=544+16*i;
      oval(c,x+(i%2?8:-8),y,5,8,'#251d23a5');
    }
    for(const x of [659,894])for(const y of [612,771]){
      const dx=x<700?1:-1,dy=y<700?1:-1;
      line(c,[[x+dx*24,y],[x,y],[x,y+dy*20]],'#cecc98',3);
    }
  }else if(world===WEST){
    for(const x of [706,1220])for(let y=614;y<701;y+=14) {
      rect(c,x-64,y,128,11,'#67465c');
      rect(c,x-64,y,128,3,'#ca977e');
      for(const d of [-52,52])rect(c,x+d,y,5,11,gold);
    }
    for(const s of [-1,1])for(let i=0;i<7;i++)diamond(c,960+s*(24+19*i),770-i*7,8,9,'#c7a687',ink);
  }else{
    for(let i=0;i<8;i++){
      const y=561+i*31,x=870-i*8;
      line(c,[[x-34,y-12],[x,y+7],[x+36,y-14]],'#e7754b',4);
    }
    for(const [x,y] of [[554,698],[921,672],[1045,780],[1179,570]]) glow(c,x,y,115,'#ff553875');
  }
}

function ground(c,room,layout){
  drawBiomeGround(c,room,layout);
  const world=room.universe,[field,shade,light]=palette[world],rand=random(187*world.length);
  c.save();c.translate(0,FOOT);
  c.beginPath();c.rect(12,9,1870,1081);c.clip();
  rect(c,12,9,1870,1081,field);
  if(world===VOID)abyss(c,shade,light,rand);
  else if([FARM,WOODS,RANCH].includes(world))meadow(c,world,field,shade,light,rand);
  else tiles(c,world,field,shade,light,rand);
  surfacing(c,layout.paths.filter(p=>!p.id.startsWith('outer-')),world,rand);
  markings(c,world,rand);
  for(const b of layout.landmarks) {
    if(b.id==='pass'||b.id.startsWith('outer-'))continue;
    const r=b.w/2,l=b.x-r,y=b.y-b.h/2;
    if(world===VOID) {
      poly(c,[[l,y+27],[l+23,y],[l+b.w-15,y],[l+b.w,y+21],[l+b.w-9,y+b.h],[l+18,y+b.h]],'#431a3c','#e16846',4);
    }else {
      rect(c,l,y,b.w,b.h,ink+'80');
      rect(c,l+2,y+2,b.w-4,4,light+'52');
      rect(c,l+3,y+b.h-5,b.w,8,ink+'78');
    }
  }
  c.restore();
}

function waterline(c,x,y,w,tint){
  oval(c,x,y,w,12,'#233c4a',ink,3);oval(c,x,y-2,w*.92,8,tint);
  for(let i=-1;i<=1;i++)rect(c,x-11+i*w*.42,y-2+3*i,22,2,snow);
}
function panel(c,x,y,w,h,tint,lit=brass) {
  floor(c,x,y,w,h,tint,ink);rect(c,x,y,w,4,lit);
  rect(c,x+1,y+4,3,h-6,lit+'8c');rect(c,x+w-5,y+5,4,h-6,ink+'96');
  rect(c,x+1,y+h-5,w-2,4,ink+'91');
}
function pipe(c,points,width,tint,light=brass){
  line(c,points,ink,width+6);line(c,points,tint,width);line(c,points,light,width*.29);
  for(const [x,y] of points){
    const r=width*.66;
    oval(c,x,y,r,r,tint,ink,3);oval(c,x,y,.54*r,.54*r,light,ink,2);
  }
}
function wheel(c,x,y,r,col=red,n=7) {
  at(c,x,y,()=>{
    oval(c,0,0,r,r,null,ink,10);oval(c,0,0,r,r,null,col,5);
    for(let i=0;i<n;i++){
      c.rotate(TAU/n);rect(c,-4,-r+4,8,r-4,ink);rect(c,-2,-r+3,4,r-3,col);
    }
    oval(c,0,0,9,9,ink,col,3);rect(c,-4,-5,9,8,silver);
  });
}
function dial(c,x,y,r,needle=true){
  at(c,x,y,()=>{
    oval(c,0,0,r+6,r+6,lead,ink,4);oval(c,0,0,r,r,cream,ink,3);
    for(let i=0;i<15;i++)at(c,0,0,()=>{
      c.rotate((i-7)*.29);
      rect(c,-2,2-r,4,i%2?4:8,i<12?ink:red);
    });
    if(needle){
      line(c,[[0,0],[r*.64,-r*.52]],red,4);
      oval(c,0,0,4,4,ink);
    }
  });
}
function crate(c,x,y,w,h,col,lit=brass) {
  panel(c,x,y,w,h,col,lit);
  for(let i=10;i<w;i+=13)rect(c,x+i,y+7,2,h-12,ink+'9b');
  line(c,[[x+6,y+h-9],[x+w-7,y+7]],ink,11);
  line(c,[[x+6,y+h-9],[x+w-7,y+7]],lit,6);
  for(const j of [y+8,y+h-9])bolts(c,x+6,j,w-12,2,lit);
}
function chest(c,x,y,w,h,col=coal,trim=brass){
  panel(c,x,y,w,h,col,trim);
  panel(c,x-2,y-3,w+4,h*.3,col,trim);
  for(const d of [x+9,x+w-16])rect(c,d,y-1,7,h,trim);
  floor(c,x+w/2-9,y+h*.24,18,h*.31,trim,ink);
  rect(c,x+w/2-2,y+h*.34,5,7,ink);
}
function drums(c,r,h,tint,lit) {
  panel(c,-r,-h,2*r,h-8,tint,lit);
  for(const y of [-h+8,-h*.5,-9]){
    oval(c,0,y,r+3,9,tint,ink,3);
    if(y<-h*.8)oval(c,0,y-1,r-3,6,ink,lit);
    else rect(c,1-r,y-7,r*2-2,4,lit);
  }
  rect(c,-r+9,21-h,6,h-40,lit+'8e');
}
function cable(c,points,width=7,col=lead){
  line(c,points,ink,width+4);line(c,points,col,width);
}
function logs(c,r,depth=3,dark=coal,light=brass){
  const n=Math.max(2,Math.floor(r/14)),diam=2*r/n;
  for(let row=0;row<Math.min(n,depth);row++)for(let i=0;i<n-row;i++){
    const x=(i-(n-row-1)/2)*diam,y=-diam*(.5+row*.83);
    oval(c,x,y,diam*.5,diam*.5,dark,ink);
    oval(c,x,y,diam*.42,diam*.42,light);
    oval(c,x+2,y,diam*.25,diam*.25,null,dark,1.5);
    rect(c,x+1,y-1,3,3,dark);
  }
}
function hatch(c,x,y,w,h,tint,lit=cream){
  panel(c,x,y,w,h,tint,lit);
  rect(c,x+6,y+7,w-12,h-14,ink);
  for(let j=12;j<h-9;j+=9)rect(c,x+9,y+j,w-18,4,tint);
}

function steamPlant(c,b) {
  const {id}=b,r=b.w/2-6;
  if(id==='boiler'){
    for(const s of [-1,1]){
      const x=s*(r-18);
      pipe(c,[[x,-15],[x,-167],[s*48,-167]],22,copper);
      pipe(c,[[x-s*20,-8],[x-s*20,-214],[s*28,-214],[s*28,-159]],10,lead,silver);
      wheel(c,x,-88,22);
      panel(c,x-17,-27,34,26,lead,silver);
    }
    stone(c,-77,-147,154,141,'#4e2531','#a45441');
    for(const [radius,col] of [[85,ink],[80,copper],[74,ink],[67,'#b14135']])oval(c,0,-142,radius,radius,col);
    for(let i=0;i<15;i++) {
      const a=i/15*TAU;
      oval(c,70*Math.cos(a),-142+70*Math.sin(a),5,5,brass,ink);
    }
    dial(c,0,-169,27);
    for(const [a,col] of [[62,ink],[56,brass],[50,coal],[44,'#e53920']]){
      oval(c,0,-75,a,a,col);rect(c,-a,-75,2*a,67,col);
    }
    glow(c,0,-59,111,'#fe6c1ace');
    for(let i=-2;i<=2;i++){
      const x=i*14,y=-65-35*Math.cos(i*2.7);
      poly(c,[[x-9,-14],[x-8,-55],[x+5,y],[x+11,-50],[x+9,-14]],'#ffca34',null);
      poly(c,[[x-7,-11],[x+3,-53],[x+8,-11]],cream,null);
    }
    for(let x=-35;x<=35;x+=14)rect(c,x-3,-88,6,75,ink);
    panel(c,-62,-22,124,20,lead);bolts(c,-54,-11,108,8);
  }else if(id==='chimney'||id==='flue'||id==='stack'){
    const h=id==='chimney'?214:id==='stack'?122:172;
    stone(c,-r,-h,r*2,h-2,'#432337','#99443a');
    for(const y of [-h-8,-h+28,-45])panel(c,-r-5,y,r*2+10,13,lead,silver);
    hatch(c,-r*.65,-h*.63,1.3*r,h*.31,coal,copper);
    for(let y=21-h;y<-8;y+=24)rect(c,r-8,y,12,4,brass);
  }else if(id==='meter'||id==='valve'){
    panel(c,-r,-136,r*2,134,lead,copper);
    dial(c,0,-109,r*.66);
    pipe(c,[[-r*.62,-10],[-r*.62,-52],[r*.61,-52],[r*.61,-10]],10,copper);
    wheel(c,0,-43,r*.53,id==='valve'?red:brass);
  }else if(id==='bunk'){
    for(const y of [-124,-54]){
      panel(c,-r,y,2*r,24,'#773c38');rect(c,-r+4,y+2,r*2-8,5,'#349574');
      oval(c,42-r,y-7,29,9,cream,ink);
      for(let x=69-r;x<r-4;x+=18)rect(c,x,y+1,8,20,'#296655');
    }
    for(const x of [-r,r])panel(c,x-4,-149,8,147,lead,silver);
    for(let y=-111;y<-8;y+=15)rect(c,r-40,y,34,4,silver);
    rect(c,r-39,-121,5,118,lead);
  }else if(id==='drums'||id==='coals'){
    if(id==='drums')for(const s of [-1,1])at(c,r*.52*s,0,()=>drums(c,r*.44,99,s>0?copper:lead,brass));
    else{
      for(let i=0;i<16;i++){
        const x=(i-7.5)*11,y=-58-17*Math.sin(i);
        diamond(c,x,y,16,19,lead,ink);line(c,[[x-9,y],[x+4,y-8]],red,2);
      }
      crate(c,-r,-51,2*r,48,coal,copper);
    }
  }else if(id==='leak'){
    waterline(c,0,-11,r,lead);
    pipe(c,[[18,-23],[18,-77],[-42,-77],[-42,-44]],19,copper);
    for(const y of [-28,-15])oval(c,-42,y,3,6,teal);
  }else if(id==='return'||id==='radiator'){
    const h=id==='return'?165:110;
    for(let i=6-r;i<r-6;i+=18)pipe(c,[[i,-17],[i,14-h]],11,copper,red);
    for(const y of [15-h,-15])pipe(c,[[-r,y],[r,y]],12,lead,silver);
    if(id==='return')wheel(c,0,-90,42);
  }else{
    panel(c,-r,-109,r*2,106,lead);
    hatch(c,11-r,-90,2*r-22,53,copper);
    rect(c,8-r,-20,2*r-16,6,red);
  }
}

function books(c,x,y,w,n) {
  for(let i=0;i<n;i++){
    const left=x-w/2+8*Math.sin(i*3),top=y-i*14-13;
    panel(c,left,top,w,12,[plum,copper,lead][i%3]);
    rect(c,left+4,top+3,w-12,5,cream);
  }
}
function frame(c,r,h,tint,light) {
  for(const s of [-1,1])panel(c,s*(r-7)-7,-h,14,h, tint,light);
  panel(c,-r-4,-h-3,2*r+8,15,tint,light);
}
function candelabra(c,x,y,col=gold,scale=1) {
  at(c,x,y,()=>{
    panel(c,-15,-9,30,9,coal);
    rect(c,-4,-57,8,54,brass);
    line(c,[[-21,-54],[-21,-32],[21,-32],[21,-54]],brass,5);
    for(const dx of [-21,0,21]){
      const top=dx?-72:-88;
      floor(c,dx-4,top,9,22,cream,coal);
      glow(c,dx,top-10,23,col+'aa');
      poly(c,[[dx-6,top-7],[dx+3,top-24],[dx+6,top-7],[dx,top]],col,null);
      rect(c,dx-1,top-10,3,9,snow);
    }
  },scale);
}

function loft(c,b){
  const id=b.id,r=b.w/2-5,tone='#664034',sky='#a9e3ff';
  if(id==='window'||id==='mirror'){
    const h=id==='window'?190:153;
    poly(c,[[-r,0],[-r,28-h],[0,-h-48],[r,28-h],[r,0]],coal,ink,5);
    for(let x=7-r;x<r-7;x+=17)rect(c,x,33-h,11,h-33,tone);
    for(const s of [-1,1])cable(c,[[s*(r+7),31-h],[0,-h-47]],18,brass);
    frame(c,r,h-35,tone,brass);
    if(id==='window'){
      panel(c,-65,-171,130,130,plum,gold);
      rect(c,-59,-165,118,118,'#403261');
      glow(c,0,-106,147,'#75dfffaa');
      for(const s of [-1,1]){
        for(let i=1;i<=5;i++)cable(c,[[s*56,-168+i*23],[s*(56-i*11),-165]],3,sky);
        chain(c,[s*r,-167],[s*15,-42],10,5,silver);
        chain(c,[s*(r-20),-158],[s*(r-29),-20],9,4);
      }
      diamond(c,0,-105,47,51,coal,brass,5);
      diamond(c,0,-105,29,33,plum,gold,4);
      diamond(c,0,-105,14,18,sky,ink,4);
      panel(c,-80,-43,160,20,tone,gold);
      bolts(c,-68,-31,136,6,brass);
    }else{
      oval(c,0,-89,r*.73,83,ink,brass,6);oval(c,0,-89,r*.62,73,lead,silver,4);
      line(c,[[-31,-93],[-7,-109],[-18,-132],[12,-151]],sky,3);
      line(c,[[-7,-109],[14,-82],[11,-67],[28,-37]],ink,3);
      chain(c,[0,-126],[-5,0],9);
    }
  }else if(id==='beams'||id==='attic'){
    frame(c,r,167,tone,brass);
    for(const s of [-1,1]){
      cable(c,[[s*(r-15),-22],[-s*(r-15),-143]],14,copper);
      chain(c,[s*(r-17),-162],[s*r*.55,-29],12,5,silver);
    }
    if(id==='attic')chest(c,-r,-70,2*r,69,plum);
    else wheel(c,0,-116,34,brass);
  }else if(id==='ratchet'||id==='post'){
    panel(c,-r*.42,-165,r*.84,160,tone);
    for(const y of [-148,-42,-23])panel(c,-r*.52,y,1.04*r,17,lead,silver);
    if(id==='ratchet'){
      wheel(c,0,-116,48,brass,10);
      chain(c,[39,-115],[38,-14],8);
    }else candelabra(c,0,-156,sky,.68);
  }else if(id==='wheel'){
    cable(c,[[-r+9,-2],[0,-87],[r-9,-2]],17,copper);
    wheel(c,0,-70,63,brass,14);
    chain(c,[0,-64],[r,-33],6);
  }else if(id==='desk'){
    frame(c,r,78,tone,brass);
    books(c,59-r,-80,80,4);
    candelabra(c,r-42,-78);
    panel(c,30-r,-65,2*r-60,39,copper,brass);bolts(c,-32,-46,64,3);
  }else if(id==='books'){
    books(c,0,0,b.w*.76,7);
  }else if(id==='crates') {
    for(const s of [-1,1])crate(c,s*.5*r-r*.49,-71,r*.98,70,tone,copper);
    crate(c,-43,-140,86,67,tone,brass);
  }else{
    const h=id==='luggage'?71:62;
    chest(c,-r,-h,2*r,h,id==='trunk'?lead:tone);
    if(id==='chest'){
      chain(c,[-r,-6],[24,-85],12);
      chain(c,[r,-5],[-2,-73],9);
    }else chest(c,7-r,-2*h+11,2*r-14,h-13,coal);
  }
}

function darkroom(c,b){
  const r=b.w/2-5,id=b.id;
  const tile='#87ae99',grout='#3c6468',pearl='#c6ddd0';
  if(id==='clock'||id==='shower'||id==='duct'){
    const h=id==='clock'?172:153;
    panel(c,-r,-h,2*r,h-2,grout,pearl);
    for(let i=2-r;i<r-10;i+=19)for(let y=6-h;y<-20;y+=19){
      const w=Math.min(17,r-i-1);
      rect(c,i,y,w,17,Math.sin(i+y)>.35?tile:'#69918c');rect(c,i,y,w,2,'#bde6cf88');
    }
    rect(c,-r,-32,2*r,12,'#335665');
    if(id==='clock'){
      for(const s of [-1,1]){
        const x=s*(r-19);
        pipe(c,[[x,-6],[x,-173],[s*38,-173],[s*38,-138]],12,lead,silver);
        wheel(c,x,-62,21,s<0?red:blue);
      }
      dial(c,0,-116,55,false);
      line(c,[[-20,-148],[0,-116],[41,-115]],ink,5);
      oval(c,0,-116,5,5,red);
      panel(c,-57,-49,114,42,ink,lead);
      for(let j=0;j<4;j++) {
        const x=-45+j*23+(j>=2?4:0);
        const mask=[6,63,63,63][j];
        const strokes=[[0,0,15,3],[13,0,3,13],[13,13,3,13],[0,23,15,3],[0,13,3,13],[0,0,3,13]];
        strokes.forEach(([dx,dy,w,h],i)=>{if(mask&(1<<i))rect(c,x+dx,-41+dy,w,h,red);});
      }
      for(const y of [-34,-25])rect(c,-2,y,4,3,red);
      glow(c,0,-25,59,'#ff453d55');
    }else if(id==='shower'){
      for(const s of [-1,1]){
        pipe(c,[[s*59,-43],[s*59,-154],[s*45,-154]],10,lead,silver);
        oval(c,s*45,-146,24,9,lead,ink,3);
        for(let i=0;i<5;i++)rect(c,s*45+i*6-12,-145,3,4,pearl);
        wheel(c,59*s,-45,15,s>0?red:blue,4);
      }
      panel(c,-r-6,-20,r*2+12,21,tile,pearl);
    }else{
      hatch(c,-r+9,-141,2*r-18,101,lead,silver);
      cable(c,[[-22,-47],[2,-29],[27,-51],[39,-23],[32,0]],5,ink);
    }
  }else if(id==='tub'||id==='sink'){
    for(const s of [-1,1])panel(c,s*(r-24)-11,-56,22,53,grout,pearl);
    pipe(c,[[-12,-74],[-12,-117],[8,-117],[8,-98]],10,lead,silver);
    panel(c,-r,-76,2*r,57,tile,pearl);
    oval(c,0,-72,r+5,21,pearl,ink,4);waterline(c,0,-70,r-7,grout);
    if(id==='tub')chain(c,[24,-72],[r-11,-9],7,4,silver);
    else for(const s of [-1,1])wheel(c,s*r*.47,-90,12,s<0?red:blue,4);
  }else if(id==='tank'||id==='barrel'){
    drums(c,r,id==='tank'?139:87,grout,tile);
    if(id==='tank')pipe(c,[[r-16,-11],[r-16,-152],[0,-152]],14,lead,silver);
    else diamond(c,-8,-43,15,15,cream,ink);
  }else if(id==='ductwork'||id==='valves'){
    for(const s of [-1,1]){
      pipe(c,[[s*(r-19),-9],[s*(r-19),-119],[s*14,-119],[s*14,-68]],15,lead,tile);
      wheel(c,s*(r-19),-83,22,id==='valves'?red:blue);
    }
  }else if(id==='cassette'){
    panel(c,-r,-112,r*2,109,lead,silver);
    panel(c,14-r,-97,r*2-28,59,ink,tile);
    for(const x of [-55,55])wheel(c,x,-67,17,pearl,5);
    rect(c,-24,-81,48,26,grout);rect(c,-18,-77,23,6,ink);
    for(let i=0;i<9;i++)rect(c,i*21-r+16,-24,14,11,i===2?red:silver);
  }else if(id==='mops'){
    for(let i=-1;i<=1;i++)cable(c,[[i*54,-128],[i*11,-14]],7,brass);
    drums(c,r*.63,64,lead,tile);
  }else {
    waterline(c,0,-15,r,'#446578');
    hatch(c,-r+12,id==='drain'?-78:-62,2*r-24,53,lead,tile);
    if(id==='floor')chain(c,[r-12,-47],[0,-14],6);
  }
}

function roof(c,x,y,r,h,shingles,light){
  poly(c,[[x-r,y],[x,y-h],[x+r,y]],shingles,ink,4);
  for(let dy=10;dy<h-4;dy+=10){
    const dx=r*(1-dy/h)-4;
    rect(c,x-dx,y-dy,2*dx,2,ink+'96');
    for(let i=8-dx;i<dx-8;i+=18)rect(c,x+i,y-dy+1,2,9,ink+'4f');
  }
  cable(c,[[x-r,y],[x,y-h],[x+r,y]],6,light);
  panel(c,x-r-3,y,r*2+6,10,shingles,light);
}

function pine(c,r,h,tint,shade,light){
  const rand=random(Math.floor(h*21+r));
  panel(c,-7,-h*.7,14,h*.7,coal,copper);
  for(let i=0;i<5;i++){
    const x=6*Math.sin(i),y=-h+h*.145*i,w=r*(i*.15+.39);
    const points=[[x,y]];
    for(let j=0;j<=9;j++)points.push([x+w*(1-j/4.5),y+h*(.29+rand()*.08)]);
    poly(c,points,i%2?tint:shade,ink,3);
    for(let j=0;j<6;j++){
      const left=w*rand();
      line(c,[[x-left*.55,y+h*.17],[x-left,y+h*.29]],j%2?tint:light,3);
    }
    line(c,[[x-w,y+h*.29],[x,y]],light,2);
  }
}
function branches(c,r,h,col,light,rope=false){
  const rand=random(Math.floor(h*r));
  function limb(x,y,dx,dy,w,level){
    const a=x+dx,b=y+dy,u=x+dx*.53+rand()*12,v=y+dy*.57;
    cable(c,[[x,y],[u,v],[a,b]],w,col);
    line(c,[[x-w*.25,y],[u-w*.25,v],[a-w*.25,b]],light,Math.max(1,w*.12));
    if(level>0)for(const d of [-1,1])limb(a,b,dx*.32+d*r*.33*(.35+rand()*.65),dy*.68,w*.55,level-1);
  }
  limb(0,-5,0,-h*.38,25,light===gold?4:3);
  for(const d of [-1,1]){
    limb(0,-h*.28,d*r*.5,-h*.18,12,2);
    cable(c,[[0,-21],[d*21,-10],[d*r*.64,-5]],6,col);
  }
  if(rope){
    const y=-h*.46;
    for(const x of [r*.46-18,r*.46+18])line(c,[[x,y],[x,-24]],cream,3);
    panel(c,r*.46-24,-24,48,9,copper,brass);
  }
}

function fence(c,r,col,light,h=89){
  for(const y of [16-h,-29])panel(c,-r,y,r*2,12,col,light);
  for(let i=0;i<3;i++){
    const x=(i-1)*(r-8);
    panel(c,x-7,-h,14,h-3,col,light);
    rect(c,x-6,-h+6,11,4,ink);bolts(c,x-2,-30,6,2,silver);
  }
}

function vcr(c,x,y,r,screen=false){
  at(c,x,y,()=>{
    if(screen){
      panel(c,-r,-2*r*.76-28,r*2,r*1.52,lead,silver);
      panel(c,-r+7,-r*1.52-19,2*r-14,r*1.52-15,ink,blue);
      for(let j=12;j<r*1.49-12;j+=3){
        const y=j-r*1.52-19;
        rect(c,12-r,y,r*2-24,2,j%2?lead:'#536777');
        rect(c,17-r+Math.abs(Math.sin(j))*r*.73,y,r*.54,2,silver);
      }
      oval(c,0,-r*.76-28,r*.54,r*.52,ink,snow,4);
      glow(c,0,-r*.76-28,r,'#77c0e444');
    }
    panel(c,-r,-29,2*r,26,lead,silver);
    rect(c,8-r,-20,r,7,ink);rect(c,r-16,-19,7,5,red);
    for(let x=6;x<r-22;x+=11)rect(c,x,-16,8,7,silver);
  });
}

function paddock(c,b){
  const r=b.w/2-6,id=b.id,grey='#49545b',light='#b1c6b7',weathered='#726159';
  if(id==='well'){
    // Offset half courses on the front of the barrel leave the rim whole.
    for(let y=-13;y>=-107;y-=19){
      oval(c,0,y,r,24,grey,ink,4);
      const pieces=y%2?8:7;
      for(let j=0;j<pieces;j++){
        const a=TAU*.5*j/pieces,z=a+TAU*.5/pieces;
        const x1=r*Math.cos(a),x2=r*Math.cos(z),y1=y+22*Math.sin(a),y2=y+22*Math.sin(z);
        poly(c,[[x1,y1-17],[x2,y2-17],[x2,y2],[x1,y1]],(j+y)%3?'#71807e':'#8c9f96',ink,2);
        line(c,[[x1,y1-15],[x2,y2-15]],light,3);
      }
    }
    oval(c,0,-111,r+6,29,light,ink,4);oval(c,0,-111,r-10,23,grey,ink,3);
    oval(c,0,-108,r-13,19,'#090d18','#8dc1cf',2);
    for(let i=0;i<8;i++){
      const a=i/8*TAU;
      line(c,[[(r-8)*Math.cos(a),-111+23*Math.sin(a)],[(r+5)*Math.cos(a),-111+29*Math.sin(a)]],ink,3);
    }
    for(const x of [-65,-36,43,59]) {
      const y=x===43?-53:-67;
      line(c,[[x,-86],[x+2,y],[x-8,y+7]],'#284237',6);
      oval(c,x-3,y+5,9,4,'#586e45');
    }
    glow(c,0,-111,r+47,'#81ffff23');
    waterline(c,0,-2,r*.76,'#556971');
  }else if(id==='stable'||id==='barn'||id==='stalls'){
    const h=id==='stalls'?79:id==='stable'?130:119;
    panel(c,-r,-h,2*r,h-4,weathered,light);
    for(let x=7-r;x<r;x+=13)rect(c,x,8-h,3,h-14,coal);
    roof(c,0,-h,r+7,id==='stalls'?29:60,grey,light);
    if(id==='stable'){
      for(const s of [-1,1]){
        const x=s*r*.5;
        panel(c,x-38,-90,76,88,ink,light);
        crate(c,x-38,-48,76,44,weathered,light);
      }
      rect(c,-18,-158,36,22,ink);
    }else{
      floor(c,-r*.71,24-h,r*1.42,h-24,ink);
      for(const x of [-r*.69,3])crate(c,x,28-h,r*.67,h-31,weathered,light);
    }
  }else if(id==='oak')branches(c,r,207,weathered,grey);
  else if(id==='trees'||id==='cypress'){
    if(id==='trees')at(c,r*.47,0,()=>pine(c,r*.48,152,grey,ink,light));
    at(c,id==='trees'?-r*.39:0,0,()=>pine(c,id==='trees'?r*.66:r,201,'#385051','#233342','#768d82'));
  }else if(id==='tape')vcr(c,0,0,r*.8,true);
  else if(id==='rail')fence(c,r,weathered,light);
  else if(id==='hayride'||id==='hay'){
    for(let j=0;j<4;j++) {
      const y=-25-j*24;
      panel(c,-r+j*3,y,2*r-j*6,21,'#98764d','#dbbd7b');
      for(const x of [-12,11])rect(c,x,y,4,20,weathered);
    }
    if(id==='hayride')wheel(c,0,-33,28,grey);
  }else{
    const sea=id!=='cliff';
    if(sea)waterline(c,0,-12,r,blue);
    for(let i=-2;i<=2;i++){
      const x=i*r*.32,w=r*.31,h=(sea?75:157)*(.55+.45*Math.cos(i));
      poly(c,[[x-w,-15],[x-w*.6,-h],[x+w*.64,-h+10],[x+w,-9]],grey,ink,3);
      poly(c,[[x-w,-15],[x-w*.6,-h],[x,-h+7],[x+w*.16,-12]],'#748583',null);
      line(c,[[x-w*.6,-h],[x+w*.64,-h+10]],light,4);
    }
  }
}

function lattice(c,x,y,w,h,panes,light='#f9daa1'){
  panel(c,x,y,w,h,'#503744',brass);
  const dw=(w-10)/panes;
  for(let i=0;i<panes;i++)for(let j=0;j<6;j++){
    const a=x+6+i*dw,b=y+7+j*(h-11)/6;
    rect(c,a,b,dw-3,(h-11)/6-3,(i*7+j)%5?light:'#bc9b7a');
    rect(c,a,b,dw-3,3,'#5541534d');
  }
}

function pagoda(c,b){
  const r=b.w/2-7,id=b.id,wood='#644033',paper='#e3dcb6';
  if(id==='stairs'){
    lattice(c,-r,-172,2*r,172,10,paper);
    panel(c,-r-9,-179,2*r+18,18,wood,brass);
    panel(c,-53,-176,106,162,ink,coal);
    for(let i=0;i<11;i++){
      const w=30+i*4,y=-137+i*12;
      panel(c,-w,y,w*2,12,i%2?wood:'#543342',i<3?copper:brass);
    }
    for(const s of [-1,1]){
      const x=s*72;
      cable(c,[[s*34,-162],[x,-49],[x,-6]],9,wood);
      panel(c,x-6,-62,12,61,wood,brass);
      oval(c,x,-66,10,9,brass,ink);
    }
    poly(c,[[-45,-179],[46,-179],[25,-207],[-28,-207]],ink,brass,3);
    for(let i=0;i<6;i++)line(c,[[7+i*4,-175],[i*5-6,-136],[4+i*4,-118],[2+i*4,-86-i*4]],ink,3);
  }else if(id==='lattice'||id==='screen'||id==='paper'){
    const h=id==='lattice'?143:128;
    lattice(c,-r,-h,r*2,h,8,id==='paper'?paper:'#f1cf94');
    frame(c,r,h+8,wood,brass);
    panel(c,-r-6,-h-9,2*r+12,12,coal,brass);
    rect(c,-4,-h,8,h,wood);
    if(id==='screen')poly(c,[[-22,-99],[-8,-81],[21,-87],[8,-49],[33,-39],[18,-23],[-13,-42],[-21,-71]],ink,coal,3);
    if(id==='lattice')for(let x=15-r;x<r;x+=13)rect(c,x,14-h,5,h-16,coal);
    else for(const s of [-1,1])rect(c,s*13-3,-82,6,20,ink);
  }else if(id==='hatch'){
    panel(c,-r,-157,r*2,157,wood);
    panel(c,-r+3,-145,r*2-6,82,ink,copper);
    poly(c,[[4-r,-142],[r-4,-142],[r+12,-181],[8-r,-181]],wood,brass,4);
    rect(c,-14,-169,28,6,ink);
    line(c,[[12,-97],[12,-42]],paper,2);oval(c,12,-40,4,6,brass);
  }else if(id==='shoes'||id==='rack'){
    frame(c,r,89,wood,brass);panel(c,-r,-53,2*r,10,copper,brass);
    for(let i=0;i<6;i++){
      const x=(i%3-1)*r*.58,y=i<3?-71:-22;
      oval(c,x,y,15,12,i%2?ink:coal,brass);rect(c,x-12,y,25,4,paper);
    }
  }else if(id==='bamboo'||id==='pine'){
    if(id==='pine'){pine(c,r,149,'#355d50','#29483c','#879557');return;}
    for(let i=-2;i<=2;i++){
      const x=i*14,y=-130-22*Math.cos(i*3);
      cable(c,[[x,-8],[x+i*4,y]],8,'#608350');
      for(let j=1;j<=4;j++){
        rect(c,x-5,y*j/5,13,4,brass);
        poly(c,[[x,y*j/5],[x+33,y*j/5-25],[x+21,y*j/5-8]],'#7aba72');
      }
    }
    panel(c,-r,-37,r*2,35,coal,brass);
  }else if(id==='pond'){
    for(let y=-18;y>=-91;y-=38)waterline(c,0,y,r,'#719c91');
    for(const x of [-19,18])oval(c,x,x-59,20,8,'#5e7a44',ink);
  }else if(id==='tea'){
    frame(c,r,59,wood,brass);
    for(const s of [-1,1]) {
      const x=s*66;
      oval(c,x,-75,18,17,paper,ink);oval(c,x,-84,18,7,coal,ink);
    }
    oval(c,0,-87,26,25,lead,ink);panel(c,-20,-113,40,9,lead,silver);
    oval(c,0,-121,7,8,coal);
  }else if(id==='futon'){
    for(let i=0;i<3;i++) {
      panel(c,-r,-90+i*28,2*r,26,i%2?paper:'#95a1a0',paper);
      rect(c,-32,-86+i*28,15,21,plum);rect(c,24,-86+i*28,15,21,plum);
    }
  }else if(id==='box')chest(c,-r,-73,r*2,73,red,brass);
  else frame(c,r,144,coal,brass);
}

function windows(c,x,y,col){
  panel(c,x-18,y-41,36,45,coal,brass);
  for(const dx of [-13,2])for(const dy of [-34,-17]){
    rect(c,x+dx,y+dy,11,14,col);rect(c,x+dx,y+dy,3,14,cream);
  }
  rect(c,x-22,y+3,44,5,brass);
}

function farmstead(c,b){
  const r=b.w/2-6,id=b.id,timber='#734836',sun='#ffce78',slate='#493544';
  if(id==='house'||id==='wing'||id==='shed'){
    const main=id==='house',h=main?143:id==='wing'?124:96;
    if(main)stone(c,r-59,-215,23,80,timber,copper);
    panel(c,-r,-h,2*r,h-2,'#b5865c',sun);
    for(let y=10-h;y<-10;y+=8)rect(c,-r,y,2*r,2,'#6c4137ac');
    roof(c,0,-h,r+6,main?59:39,slate,brass);
    if(main){
      for(const x of [-118,-62,0,62,118])windows(c,x,-87,x?sun:ink);
      for(const s of [-1,1])for(const x of [66,125])windows(c,s*x,-28,x<120?ink:sun);
      panel(c,-28,-71,56,66,ink,timber);
      rect(c,-22,-63,38,53,slate);rect(c,8,-36,5,6,gold);
      roof(c,0,-74,59,27,slate,sun);
      for(const x of [-49,40])panel(c,x,-66,9,60,timber,brass);
      for(let i=0;i<3;i++)panel(c,-42-i*10,-19+i*7,84+i*20,7,timber,brass);
      oval(c,0,-164,13,13,ink,sun,3);
    }else if(id==='shed'){
      for(const x of [-r+6,4])crate(c,x,-80,r-10,78,timber,brass);
    }else{
      windows(c,0,-66,ink);windows(c,0,-16,red);
    }
  }else if(id==='tree'){
    branches(c,r,245,coal,timber,true);
  }else if(id==='silo'){
    drums(c,r,148,timber,brass);roof(c,0,-154,r+6,43,slate,brass);
    for(let y=-154;y<-5;y+=14)rect(c,r-36,y,28,4,silver);
  }else if(id==='woodpile')logs(c,r);
  else if(id==='bench'||id==='cart'){
    frame(c,r,68,timber,brass);
    if(id==='cart'){
      panel(c,-r,-88,2*r,45,timber,brass);
      for(const x of [-r*.65,r*.65])wheel(c,x,-29,26,brass);
    }else for(let i=0;i<4;i++)panel(c,-r,-91+i*11,2*r,10,timber,brass);
  }else if(id==='cellar'){
    poly(c,[[-r,-83],[r,-83],[r-9,-4],[9-r,-4]],ink,timber,5);
    for(let i=0;i<6;i++)rect(c,19-r,-8-i*10,2*r-38,5,i<3?brass:timber);
    for(const s of [-1,1]){
      const x=s*(r-5);
      poly(c,[[x,-80],[x,-7],[x+s*17,-28],[x+s*17,-104]],timber,ink,3);
      line(c,[[x,-32],[x+s*16,-64]],brass,3);
    }
  }else if(id==='radio'){
    panel(c,-r,-83,2*r,80,timber,brass);
    hatch(c,-r+5,-73,r-6,63,coal);
    dial(c,r*.46,-49,17);
    line(c,[[r-18,-79],[r+14,-157]],silver,3);
  }else if(id==='post')fence(c,r,timber,brass,102);
  else{
    const h=id==='apple'?111:57;
    if(id!=='bush')branches(c,r,h,timber,slate);
    if(id!=='roots')for(let i=0;i<10;i++){
      const x=Math.cos(i)*r*.65,y=Math.sin(i)*22-h*.84;
      oval(c,x,y,r*.43,r*.41,i%2?'#806337':'#63442c',ink,3);
      oval(c,x-4,y-8,r*.31,r*.29,i%2?'#c16b2b':'#9b6828');
      if(id==='apple')oval(c,x+6,y-5,6,6,red,coal);
    }
  }
}

function forest(c,b){
  const r=b.w/2-5,id=b.id,fern='#415f4b',deep='#1c3331',moss='#81a762';
  if(id==='camera'){
    for(const x of [-r,0,r]) {
      cable(c,[[0,-132],[x*.45,-78],[x,-8]],10,lead);
      line(c,[[0,-132],[x*.45,-78],[x,-8]],silver,2);
      rect(c,x-7,-11,15,12,ink);
    }
    panel(c,-26,-135,52,16,coal,silver);
    cable(c,[[-37,-170],[-37,-210],[17,-210],[17,-181]],8,lead);
    panel(c,-r,-191,2*r-15,58,lead,silver);
    panel(c,-r-3,-178,44,35,ink,silver);
    rect(c,-r+2,-172,32,21,'#8baa8c');
    for(let i=0;i<5;i++)rect(c,-r+5,-169+i*4,25-i*4,2,deep);
    panel(c,-15,-178,18,23,ink,lead);
    rect(c,-11,-173,8,7,red);
    for(const [w,col] of [[37,ink],[32,lead],[29,ink],[24,silver],[21,ink],[17,fern],[11,deep]])
      oval(c,32,-162,w,w,col);
    oval(c,24,-170,6,6,snow);rect(c,35,-164,4,4,teal);
  }else if(id==='tower'){
    frame(c,r,207,coal,copper);
    for(const s of [-1,1])cable(c,[[s*(r-8),-12],[-s*(r-8),-139]],9,brass);
    panel(c,-r,-209,2*r,69,fern,moss);
    for(const x of [-r*.65,0,r*.65])windows(c,x,-150,x===0?ink:gold);
    roof(c,0,-207,r+4,35,deep,moss);
    for(let i=-135;i<=-11;i+=12)rect(c,-17,i,34,4,silver);
    for(const x of [-17,17])rect(c,x,-135,4,135,lead);
  }else if(id==='pack'||id==='tapes'){
    if(id==='tapes'){
      for(let j=0;j<3;j++)at(c,0,-29-j*24,()=>{
        c.rotate((j-1)*.14);
        panel(c,-r,-19,2*r,36,ink,silver);
        for(const x of [-24,24])oval(c,x,-2,10,10,lead,silver,3);
        rect(c,-10,-11,20,7,cream);rect(c,-7,4,14,4,red);
      });
    }else{
      chest(c,-r,-78,r*2,76,fern,moss);
      rect(c,-22,-48,42,26,deep);
      rect(c,-14,-44,27,6,cream);
      for(const x of [-r+14,r-26])panel(c,x,-103,12,95,coal,brass);
    }
  }else if(id==='fallen'||id==='log'){
    for(let j=0;j<2;j++) {
      const y=-36-j*34;
      panel(c,-r,y-21,2*r-7,35,coal,copper);
      for(let i=0;i<3;i++)rect(c,13-r,y-11+i*6,r*1.62,3,'#493935');
      oval(c,r-16,y-3,14,18,brass,ink);
      oval(c,r-16,y-4,9,13,copper,coal);
    }
    line(c,[[-41,-79],[-61,-124],[-49,-132]],coal,9);
  }else if(id==='shadow'||id==='brush')branches(c,r,145,ink,deep);
  else if(id==='sink'||id==='stones'){
    const n=id==='sink'?4:9;
    for(let i=0;i<n;i++){
      const x=(i-(n-1)/2)*29,y=-34+Math.sin(i*2)*16;
      poly(c,[[x-23,y+15],[x-8,y-18],[x+5,y-39],[x+16,y-24],[x+24,y+15]],'#485054',ink);
      line(c,[[x-21,y+12],[x+5,y-39],[x+13,y-23]],moss,6);
    }
  }else {
    const h={pine:242,cedar:215,pines:169,fir:135,thicket:175}[id];
    if(id==='pine'||id==='cedar')for(const s of [-1,1])at(c,s*r*.53,0,()=>pine(c,r*.53,h*.8,deep,ink,fern));
    pine(c,r*.88,h,fern,deep,moss);
    if(id==='pine'||id==='fir'){
      panel(c,-12,-81,24,32,brass,cream);
      rect(c,-7,-75,14,6,red);rect(c,-7,-67,14,6,snow);
    }
  }
}

function lancet(c,x,y,r,h,colour){
  at(c,x,y,()=>{
    poly(c,[[-r,0],[-r,39-h],[0,-h],[r,39-h],[r,0]],colour,ink,7);
    line(c,[[3-r,-3],[3-r,40-h],[0,6-h],[r-3,40-h],[r-3,-3]],brass,3);
    for(let i=0;i<3;i++)diamond(c,0,-18-i*(h-35)/3,r*.72,(h-35)/5,i%2?plum:cream,ink,3);
    rect(c,-2,27-h,4,h-29,ink);
    panel(c,-r-3,-6,2*r+6,10,coal,brass);
  });
}

function gothic(c,b){
  const id=b.id,r=b.w/2-5,dark='#472335',slate='#694354',rose='#cb2b44';
  if(id==='organ'){
    stone(c,-r,-148,2*r,146,dark,slate);
    for(const s of [-1,1]){
      const x=s*(r-25);
      panel(c,x-21,-205,42,198,dark,brass);
      roof(c,x,-207,25,46,coal,brass);
      lancet(c,x,-84,14,112,rose);
      for(let j=0;j<7;j++){
        const dx=s*(43+j*14),h=136+j*11;
        panel(c,dx-6,-h,12,h-66,copper,gold);
        rect(c,dx-4,6-h,8,11,ink);
        rect(c,dx-1,18-h,3,h-99,brass);
        rect(c,dx-5,-99,11,7,ink);
      }
      panel(c,s*90-53,-81,106,16,slate,brass);
      panel(c,x-26,-51,52,49,coal,copper);
      diamond(c,x,-27,13,16,rose,gold);
    }
    lancet(c,0,-73,42,187,rose);
    oval(c,0,-158,49,49,ink,gold,5);
    for(let i=0;i<10;i++)at(c,0,-158,()=>{
      c.rotate(i*TAU/10);diamond(c,0,-28,10,15,i%2?gold:rose,ink,2);
    });
    oval(c,0,-158,13,13,red,cream,2);
    panel(c,-110,-65,220,57,dark,copper);
    for(let row=0;row<2;row++)for(let i=0;i<26;i++){
      const x=-103+i*8,y=-55+row*23;
      rect(c,x,y,7,18,cream);
      if(i%7!==2&&i%7!==6)rect(c,x+5,y,5,10,ink);
    }
  }else if(id==='window'||id==='glass'){
    panel(c,-r,-183,2*r,179,dark,brass);
    lancet(c,0,-36,r-10,190,id==='window'?rose:blue);
    for(const x of [-r+13,r-13])candelabra(c,x,-4,id==='window'?gold:teal,.57);
  }else if(id==='arch'){
    frame(c,r,172,slate,brass);
    poly(c,[[-r,-152],[0,-215],[r,-152],[r-14,-130],[0,-186],[15-r,-130]],dark,ink,4);
    for(let x=28-r;x<r-14;x+=17)rect(c,x,-159,7,157,ink);
    for(const y of [-100,-50])rect(c,14-r,y,2*r-28,9,brass);
  }else if(id==='altar'){
    for(let i=0;i<3;i++)panel(c,-r+i*9,-19-i*19,2*r-i*18,18,slate,brass);
    panel(c,-r,-80,2*r,24,dark,brass);
    for(const s of [-1,1])candelabra(c,s*(r-10),-81,gold,.52);
    diamond(c,0,-105,24,39,coal,brass,4);
    diamond(c,0,-105,11,18,red,cream,2);
    glow(c,0,-105,52,'#ff553f87');
  }else if(id==='red'||id==='blue'||id==='candle'){
    panel(c,-r,-52,r*2,51,slate,copper);
    candelabra(c,0,-52,id==='blue'?teal:gold,id==='candle'?1.23:.86);
  }else if(id==='column'||id==='statue'){
    stone(c,-r*.63,-187,1.26*r,180,coal,slate);
    for(const y of [-177,-142,-55,-24])panel(c,-r,y,2*r,20,dark,brass);
    if(id==='statue')diamond(c,0,-204,29,60,rose,gold,5);
    else chain(c,[-r,-170],[r,-44],11,5,silver);
  }else if(id==='wine'){
    for(const s of [-1,1])at(c,s*r*.51,0,()=>drums(c,r*.39,s>0?97:76,copper,brass));
  }else if(id==='pit'){
    oval(c,0,-41,r,40,ink,brass,7);
    for(let i=-3;i<=3;i++)rect(c,i*17,-69,5,56,slate);
  }else {
    stone(c,-r,-75,r*2,72,coal,slate);
    panel(c,-r-5,-84,2*r+10,19,dark,brass);
    diamond(c,0,-47,21,17,id==='tomb'?rose:silver,ink);
  }
}

function root(c,x,y,dx,dy,w,lit){
  const pts=[[x,y],[x+dx*.27-8,y+dy*.39],[x+dx*.61+8,y+dy*.64],[x+dx,y+dy]];
  line(c,pts,ink,w+7);line(c,pts,'#782344',w);line(c,pts,'#b93c4f',w*.63);line(c,pts,lit,w*.19);
  for(let i=1;i<3;i++){
    const [u,v]=pts[i];
    poly(c,[[u-3,v-8],[u-24,v-26],[u+2,v+6]],'#c84b46',ink);
    rect(c,u-4,v-5,6,8,lit);
  }
}
function forestOfAsh(c,b){
  const r=b.w/2-7,id=b.id,lit='#ffbd60',shadow='#411a3d',ash='#a3384d';
  if(id==='arch'){
    for(const d of [-1,1]){
      const x=d*(r-41);
      root(c,x,-22,-d*18,-159,39,lit);
      root(c,x-d*18,-181,-x+d*18,-53,36,lit);
      root(c,x,-47,d*28,41,20,red);
      root(c,x,-56,-d*39,54,24,lit);
      root(c,x,-160,d*37,-57,17,red);
      root(c,x,-179,-d*28,104,10,lit);
      for(let j=0;j<3;j++) {
        const dx=d*(j+1)*16,y=-211+j*8;
        root(c,dx,y,-d*7,23+j*11,7,red);
      }
    }
    for(let i=0;i<4;i++)diamond(c,0,-179,40-i*9,70-i*14,[ink,ash,red,gold][i],ink,3);
    glow(c,0,-176,95,'#ff5e3fc9');
    diamond(c,0,-174,7,22,cream,null);
    oval(c,0,-10,46,9,ink,red,2);
  }else if(id==='nest'||id==='fruit'||id==='hive'||id==='pod'){
    const h=id==='nest'?148:id==='fruit'?97:80;
    for(let i=-1;i<=1;i++){
      const x=i*r*.54,y=-h*(i?.54:.9);
      root(c,x*.51,-9,x*.54,y,16,red);
      oval(c,x,y,r*.44,h*.46,shadow,ink,5);
      oval(c,x,y,r*.38,h*.38,ash,red,3);
      diamond(c,x,y,r*.27,h*.32,'#ff6c41',ink,3);
      diamond(c,x,y,6,h*.22,lit,null);
      for(const d of [-1,1])line(c,[[x,y-h*.41],[x+d*r*.24,y],[x,y+h*.41]],shadow,5);
      glow(c,x,y,r*.59,'#fc523d9c');
    }
  }else if(id==='roots'||id==='crown'||id==='thorn'){
    const h=id==='roots'?153:94;
    for(let i=-2;i<=2;i++){
      const x=i*r*.41;
      root(c,x*.63,-9,x*.47,-h*(1.3-Math.abs(i)*.27),16,lit);
    }
    if(id==='crown')oval(c,0,-37,r,18,null,gold,4);
  }else {
    const h=id==='bones'?98:id==='ledge'?125:169;
    const col=id==='bones'?brass:ash;
    for(let i=-2;i<=2;i++){
      const x=i*r*.35,w=r*.31,y=-h*(.67+.34*Math.cos(i));
      poly(c,[[x-w,-3],[x-w,y*.47],[x*1.3,y],[x+w,y*.68],[x+w,-13]],shadow,ink,3);
      poly(c,[[x-w,-6],[x-w,y*.47],[x*1.3,y],[x+3,y*.33]],col,null);
      line(c,[[x-w,y*.47],[x*1.3,y],[x+w,y*.68]],lit,2);
    }
    if(id==='pillar')root(c,-r,-28,2*r,-82,12,lit);
  }
}

function passage(c,b,world){
  const r=b.w/2,colour=palette[world][5],light=b.opened?'#8ff6aa':colour;
  const wood=[RANCH,FARM,HOUSE,WOODS].includes(world);
  const post=world===VOID?plum:wood?'#74452f':world===WEST?coal:lead;
  for(const s of [-1,1]){
    const x=r*s;
    panel(c,x-9,-102,18,101,post,wood?brass:silver);
    panel(c,x-15,-16,30,15,post,brass);
    if(world===DRAIN){
      // A pressure line loops outside each filter, clear of the moving bars.
      const bend=x+s*27;
      pipe(c,[[x,-81],[bend,-81],[bend,-22],[x,-22]],8,copper,brass);
      dial(c,bend,-57,16,!b.opened);
      if(b.opened){
        line(c,[[bend,-57],[bend-10,-49]],light,5);
        oval(c,bend,-57,3,3,ink);
      }
    }
    if(world===VOID)root(c,x,-16,3,-95,14,brass);
    if(world===WEST)candelabra(c,x,-98,gold,.52);
    oval(c,x,-97,11,12,light,ink,3);glow(c,x,-97,29,light+'88');
    if(b.opened)line(c,[[x-6,-65],[x,-57],[x+6,-65]],light,3);
  }
  if(b.opened)return;
  if(world===ATTIC||world===FARM) {
    for(const s of [-1,1])chain(c,[-r,-50+s*32],[r,-50-s*32],9,6,world===ATTIC?silver:brass);
  }else if(world===VOID){
    for(const s of [-1,1])root(c,-r,-52+s*28,2*r,-s*56,15,colour);
  }else if(world===HOUSE){
    lattice(c,-r+6,-94,r*2-12,92,6,'#ccb78e');
    rect(c,-3,-92,6,88,coal);
  }else if(world===RANCH||world===WOODS){
    for(const y of [-75,-37])panel(c,-r,y,r*2,16,post,brass);
    cable(c,[[-r+9,-24],[r-9,-74]],8,brass);
    if(world===WOODS)for(let i=-3;i<=3;i++)rect(c,i*13,-70,6,9,red);
  }else if(world===ELM){
    for(const y of [-74,-27])pipe(c,[[-r,y],[r,y]],13,copper,red);
    wheel(c,0,-53,37,colour,9);
  }else{
    for(let i=-3;i<=3;i++) {
      const x=r*i*.22;
      panel(c,x-4,-88,8,79,post,silver);
      if(world===WEST)diamond(c,x,-84,6,14,gold);
    }
    for(const y of [-71,-33])panel(c,-r,y,r*2,9,post,colour);
  }
  if(world!==ELM){panel(c,-14,-65,28,30,coal,brass);rect(c,-9,-54,18,6,red);}
}

const paint={
  [ELM]:steamPlant,[ATTIC]:loft,[DRAIN]:darkroom,[RANCH]:paddock,[HOUSE]:pagoda,
  [FARM]:farmstead,[WOODS]:forest,[WEST]:gothic,[VOID]:forestOfAsh
};

const surfaces=new WeakMap();
function prop(c,room,b,t,{player,reducedMotion=false}={}){
  const time=reducedMotion?0:t;
  const world=room.universe,base=b.y+b.h/2;
  const draw=ctx=>b.id==='pass'?passage(ctx,b,world):paint[world](ctx,b);
  c.save();
  c.translate(b.x,base+FOOT);
  if(player&&player.y<base&&player.y>base-272&&Math.abs(player.x-b.x)<=b.w/2+22)c.globalAlpha*=.38;

  // Keep the lowered and raised gate on the exact same foot pivot. The cache
  // is attached to a drawing context, so leaving a room can release it.
  let cache=surfaces.get(c);
  if(!cache){cache=new Map();surfaces.set(c,cache);}
  const key=world+'/'+b.id+(b.opened?'/raised':'');
  let surface=cache.get(key);
  if(!surface&&c.canvas?.ownerDocument) {
    surface=c.canvas.ownerDocument.createElement('canvas');
    surface.width=Math.ceil(b.w*.5)+84;
    surface.height=177;
    const brush=surface.getContext('2d');
    brush.scale(.5,.5);brush.translate(surface.width,312);
    draw(brush);cache.set(key,surface);
  }
  if(surface){
    c.imageSmoothingEnabled=false;
    c.drawImage(surface,-surface.width,-312,2*surface.width,354);
  }else draw(c);

  if(!b.opened) {
    if(world===ELM&&b.id==='boiler') {
      glow(c,0,-60,63+9*Math.sin(time*8),'#ffba3367');
      for(let i=0;i<5;i++){
        const d=(time*42+21*i)%90;
        rect(c,-25+12*i,-57-d,3,4,cream);
      }
    }else if(world===DRAIN&&b.id==='shower'){
      for(const x of [-45,45])rect(c,x,-141+(time*62+x+66)%100,3,8,snow);
    }else if(world===WOODS&&b.id==='camera'){
      glow(c,-7,-171,13+Math.sin(4*time)*6,'#ff4328ce');
    }else if(world===ATTIC&&b.id==='window')glow(c,0,-103,49+13*Math.cos(2*time),'#fdcdfa85');
    else if(world===RANCH&&b.id==='well')oval(c,0,-108,34+12*Math.sin(time*2),5,null,'#bae7df69',2);
    else if(world===WEST&&b.id==='organ')glow(c,0,-158,67+13*Math.cos(time*2.7),'#f561514c');
    else if(world===VOID&&b.id==='arch')glow(c,0,-174,52+22*Math.cos(time*2),'#ff8b38a0');
  }
  c.restore();
}

function air(c,room,layout,time,{reducedMotion=false}={}){
  const world=room.universe,t=reducedMotion?0:time,colour=palette[world][5];
  c.save();c.translate(0,FOOT);
  if(world===RANCH||world===WOODS){
    for(let i=0;i<107;i++){
      const x=22+(i*557+t*49)%1830,y=24+(i*617+t*245)%1044;
      line(c,[[x,y],[x+4,y+19]],world===RANCH?'#cef6ff7c':'#bbdf9770',1.5);
    }
    for(let i=0;i<7;i++){
      const x=(i*787+t*64)%1690,y=(i*167+34*t)%1040;
      rect(c,x,y,181,2,'#deffff59');rect(c,x+79,y+5,28,3,'#cfffff78');
    }
  }else if(world===DRAIN){
    for(let i=0;i<21;i++){
      const x=73+(i*623)%1684,y=144+(i*113)%872,r=(i*7+t*16)%36;
      oval(c,x,y,6+r,3+r*.38,null,'#e1fff672',2);
    }
  }else if(world===FARM||world===HOUSE){
    for(let i=0;i<66;i++){
      const x=33+(i*367+17*t)%1815,y=42+(i*629+t*23+Math.sin(t+i)*8)%1010;
      at(c,x,y,()=>{
        c.rotate(i+t*.57);
        if(world===FARM)diamond(c,0,0,7,3,i%2?gold:copper,coal,1);
        else rect(c,-4,-1,8,3,'#f8eabd91');
      });
    }
  }else {
    for(let i=0;i<61;i++){
      const x=24+(i*753+11*t)%1822,y=32+(i*317+1047-(19*t)%1047)%1047;
      glow(c,x,y,6+i%11,colour+'8d');
      rect(c,x,y,2+i%3,3,colour);
    }
    if(world===ELM)for(let i=0;i<14;i++){
      const d=(i*21+t*28)%107,x=i%2?633:1217;
      glow(c,x+Math.sin(i+t)*16,511-d,d*.4+6,'#f9c4a34d');
    }
  }
  c.restore();
}

function district(plan,brief,sprites) {
  return {plan,ground,air,prop,sprites,brief};
}

export default {
  [ELM]:district(boiler,
    'Le dortoir d’Elm Street s’est enfoncé dans la chaufferie. Interrompre les lits de métal par des manomètres, des tubes de cuivre et le foyer rouge derrière sa grille. Quatre conduites se croisent devant le four. Franchir les paliers décalés vers les cheminées du nord, puis contourner les soupapes par la coursive de droite.',
    {
      chimney:'Cheminée du dortoir. Haute maçonnerie de brique sombre à trois cercles de fer et claire-voie rouge. Une échelle est fixée sur la droite.',
      bunk:'Lits de la chaufferie. Deux sommiers métalliques superposés, barreaux d’échelle clairs, oreillers ivoire. Sur les couvertures, alterner bandes vert sombre et brique.',
      valve:'Régulateur du dortoir. Volant écarlate sur une conduite en U devant un coffret gris. Grande aiguille oblique au cadran supérieur.',
      boiler:'Chaudière rouge. Gueule cintrée éclairée de l’intérieur, barreaux verticaux et flammes jaunes sous un grand tambour vermillon boulonné. Cadran crème en surplomb. Deux rampes de tuyaux coudés avec volants rouges encadrent le foyer.',
      meter:'Manomètre de sortie. Caisse en acier bleuté, grand volant de laiton, échelle graduée et petite zone rouge sur la droite.',
      return:'Retour de vapeur. Batterie de tubes de cuivre verticaux entre deux longs raccords d’acier. Grande roue rouge en façade.',
      flue:'Conduit de tirage. Fût étroit en brique rouge, bouche grillagée à lames noires. Trois renforts de fer bleu et petites marches de laiton latérales.',
      radiator:'Radiateur bas et large. Éléments de fonte orangée aux extrémités rondes, cernés de conduites d’acier horizontales.',
      left:'Boîte de purge. Large grille de ventilation à lamelles de cuivre dans un coffre d’acier avec une ligne rouge de surchauffe au pied.',
      pass:'Vanne du passage. Deux conduites brûlantes et une roue crantée entre deux potelets de métal à signal rouge. À l’ouverture retirer les tuyaux et la roue, allumer deux témoins verts sur les potelets.',
      right:'Évent étroit. Renfoncement de cuivre à grille horizontale et petit témoin rouge au bas de la boîte de métal.',
      drums:'Fûts de chauffe. Deux tonneaux de hauteurs différentes, l’un bleu, l’autre orange, avec trois anneaux clairs et ouverture sombre.',
      coals:'Trémie à charbon. Long coffre barré d’une diagonale de bois, plein de blocs gris bleuté aux arêtes encore incandescentes.',
      leak:'Coude percé. Tuyau coudé en cuivre, deux gouttes turquoise sous le raccord gauche et fine flaque bleu nuit.',
      stack:'Cheminée de la réserve. Corps de brique tronqué, plinthe ceinturée, ouverture sombre et deux brides claires presque jointives au sommet.'
    }),
  [ATTIC]:district(rafters,
    'Dans le grenier des Cotton, reproduire au sol les diagonales des charpentes. Raccorder les tapis de losanges en laiton aux ombres des chaînes sous la lucarne violette. Les malles ferment la traverse basse. Depuis la trappe de l’ouest, le faîtage en dents de scie rejoint le miroir à l’est.',
    {
      beams:'Ferme de charpente. Deux étais de bois roux en croix sous une poutre, poulie dorée et deux chaînes d’acier tendues vers le sol.',
      pass:'Verrou du grenier. Grandes chaînes à maillons argentés en X et cadenas rouge au centre. Après ouverture, laisser les poteaux de guet éclairés en vert sur le même socle.',
      attic:'Soupente aux bagages. Poutres de cuivre croisées, chaînes obliques et malle prune à ferrures dorées occupant le bas du cadre.',
      trunk:'Malles d’étage. Deux coffres superposés de gris bleu et d’aubergine, serrures et gros clous de laiton alignés.',
      window:'Lucarne aux chaînes. Pignon de bois très sombre, clarté mauve sur les planches. Dans le carré de la fenêtre, emboîter des losanges d’or autour d’un cristal de lumière bleue. Quatre chaînes descendent du linteau au seuil.',
      ratchet:'Treuil à cliquet. Fixer la grande roue dorée au sommet du poteau à trois renforts de fer. Laisser pendre une chaîne du côté droit.',
      mirror:'Psyché du grenier. Miroir ovale dans une niche à pignon. Fente oblique de verre pâle, fissure latérale sombre, courte chaîne sur la glace.',
      luggage:'Pile de bagages. Coffre de cuir noir sur une valise brune, angles soulignés de laiton et larges serrures à fente.',
      chest:'Malle entravée. Cuir fauve, bords dorés et fermeture cernée de deux lourdes chaînes en diagonale.',
      wheel:'Volant des combles. Large cercle de métal jaune aux quatorze rayons sur un chevalet de bois. Chaîne courte déportée vers la droite.',
      crates:'Caisse de déménagement. Une caisse à croisillon clair sur deux grands caissons cloutés aux planches verticales.',
      post:'Cierge de palier. Chandelier aux trois flammes bleu glacier sur une vieille poutre cerclée de plaques d’acier.',
      desk:'Table des actes. Long tiroir de bois roux à trois rivets. À gauche, pile de livres fermés. À droite, chandelier en laiton allumé.',
      books:'Livres du débarras. Sept volumes aux tranches ivoire, reliures prune, cuivre et bleu nuit décalées sur trois hauteurs.'
    }),
  [DRAIN]:district(washroom,
    'Sous-sol du premier test. Sur le carrelage vert d’eau, disposer deux grandes grilles et des fissures qui coupent les rigoles. Le cadran et ses chiffres rouges dominent la pièce. Les conduites à angles droits passent des douches à la cuve. La grille de dérivation se contourne par le couloir des filtres.',
    {
      sink:'Lavabo commun. Grande vasque de céramique usée sur deux pieds. Deux robinets à volant rouge et bleu, bec d’acier en retour et eau sombre.',
      shower:'Double douche. Au fond de la niche carrelée, deux tuyaux verticaux surmontés de larges pommeaux métalliques. Volants de couleurs opposées, plinthe de céramique claire.',
      clock:'Minuterie du sous-sol. Horloge ronde ivoire à bord d’acier au-dessus d’un boîtier de chiffres rouges à segments. Encadrer la baie de deux canalisations flanquées de vannes rouge et bleue.',
      pass:'Grille des filtres. Barreaux bleu gris rivetés entre deux traverses claires. Ajouter le verrou rouge. De chaque côté, une boucle de cuivre longe le montant et porte un manomètre à cadran ivoire. À l’ouverture, abaisser les aiguilles et passer les témoins au vert.',
      duct:'Conduit de ventilation. Grande grille aux lames bleues sur une cloison de faïence grisée. Un câble noir pend sous la grille.',
      tank:'Réservoir sous pression. Cylindre vert sombre ceint de trois anneaux. Une conduite métallique remonte sur sa droite et revient vers le couvercle.',
      tub:'Baignoire de service. Vasque claire, rebord émaillé, robinet courbé et chaînette pendante à droite. Eau d’un bleu terne.',
      barrel:'Bidon de produit usé. Tonnelet trapu aux cercles vert pâle avec un losange ivoire près du centre.',
      ductwork:'Conduites basses. Deux tubes coudés à douilles d’acier avec volants de réglage bleus et retours très rapprochés.',
      valves:'Dérivation auxiliaire. Deux vannes rouges à sept rayons, lignes de tuyaux verticales et raccords de métal émaillé.',
      cassette:'Enregistreur à bande. Caisse à touches ivoire et rouge, lucarne noire à deux bobines argentées. Minuscule étiquette claire entre les deux.',
      mops:'Seau du débarras. Trois manches de bois en éventail plongent dans un seau sombre dont le bord métallique prend la lumière.',
      floor:'Trappe du caniveau. Long caillebotis de métal gris sur une flaque azur, chaînette repliée vers le centre.',
      drain:'Avaloir de la rigole. Grille à lames parallèles bleu nuit surmontant une flaque aux trois reflets blanc froid.'
    }),
  [RANCH]:district(pasture,
    'Sur les terres mouillées du ranch des Morgan, faire serpenter une piste en fer à cheval autour du puits de pierre. Sept dalles pâles mènent à sa margelle. Laisser la grange et les deux box dans le même axe visuel. Le sentier de la falaise contourne la clôture avant de descendre à la plage du sud-est.',
    {
      cliff:'Pans de falaise. Masse de cinq lames de roche bleu-gris émergées en éventail, crêtes presque blanches éclairées de biais.',
      stable:'Écurie du ranch. Deux box aux ouvertures noires, battants de bois croisés à mi-hauteur, petit jour rectangulaire dans un pignon d’ardoise.',
      oak:'Chêne du puits. Tronc pâle sur des racines plates. Dessiner des fourches successives de branches nues qui se découpent sur la brume.',
      well:'Puits de pierre. Tambour de pierres grises à joints décalés et larges traces de mousse. La coupe ovale de la margelle encercle une bouche noire avec un mince reflet bleu pâle. Flaque au pied des pierres.',
      barn:'Grange des Morgan. Bois gris brun lavé de pluie, toiture sombre à liseré clair et deux battants de bois barrés de traverses obliques.',
      cypress:'Cyprès de la grange. Branches triangulaires en étages irréguliers, vert sombre sur le flanc droit, gris de pluie sur le gauche.',
      hay:'Fourrage du pré. Quatre couches de ballot aux sangles brunes et aux minces filets de paille claire.',
      rail:'Barrière d’écurie. Trois poteaux de bois gris aux têtes boulonnées tenant deux longs madriers horizontaux.',
      pass:'Clôture du paddock. Deux madriers à renfort diagonal entre piquets de bois, cadenas au centre. Retirer les planches et le cadenas quand les deux témoins des piquets passent au vert.',
      hayride:'Fourrage sur roues. Paquets de paille de plus en plus étroits à deux sangles, grande roue grise au premier plan.',
      beach:'Rocher d’estran. Cinq pointes d’ardoise basse au-dessus d’un trait d’eau bleue, ombres usées sur les versants est.',
      ford:'Gué noyé. Chaussée fragmentée en blocs anguleux dressés devant une longue flaque aux reflets blancs.',
      tape:'Téléviseur du pré. Boîtier anthracite posé sur un lecteur de bande. Sur l’écran à lignes parasites, un cercle de lumière blanche sur un disque noir. Témoin rouge à droite de la fente.',
      trees:'Brise-vent du rivage. Deux conifères se chevauchent, grand arbre à gauche, jeune arbre à droite. Franges sombres dans le feuillage bleu.',
      stalls:'Remise de la plage. Toiture très basse au-dessus d’une porte double. Croisillons clairs sur les petites lattes grises.'
    }),
  [HOUSE]:district(tatami,
    'À la maison des Saeki, opposer la trame des tatamis aux couloirs de bois noir. Les marches deviennent plus étroites sous le panneau ouvert des combles. Les papiers et les traînées d’encre relient la trappe à la galerie centrale. Le jardin latéral évite la cloison coulissante.',
    {
      lattice:'Entrée à claire-voie. Grands montants noirs verticaux sur des panneaux de papier doré quadrillés, poutre débordante et seuil de bois.',
      pond:'Bassin du patio. Trois lignes d’eau bleu vert et deux larges feuilles ovales flottantes, ombre brune sous les bords.',
      screen:'Cloison déchirée. Treillis fin de bois brun sur papier couleur miel. Découper un trou irrégulier anguleux dans la moitié droite, à hauteur des poignées.',
      stairs:'Escalier des Saeki. Volée de onze marches entre deux rampes brun roux et deux baies de papier translucide. Trappe noire au plafond du palier et fins fils d’encre brisés sur les marches supérieures.',
      hatch:'Ouverture des combles. Cadre sombre en hauteur, panneau de bois soulevé et petite poignée noire vue de biais. Tirette claire sous la baie.',
      paper:'Portes de la galerie. Deux écrans de papier écru à carreaux. Deux poignées verticales noires de part et d’autre du montant central.',
      shoes:'Banc à chaussures. Deux rangs de trois paires sombres au liseré crème sur des tablettes de bois verni.',
      rack:'Étagère du vestibule. Bois roux à tranche claire et six chaussons à semelles très pâles rangés sous le plateau.',
      bamboo:'Bambous du jardin. Cinq chaumes à nœuds dorés et feuilles vertes pointues s’écartent d’une jardinière de bois sombre.',
      pass:'Panneau coulissant. Quadrillage fin et poignée rouge sur papier écru. Retirer la cloison une fois ouverte et garder les deux piliers du seuil au signal vert.',
      walls:'Châssis du jardin. Encadrement de bois très sombre, linteau bas à liseré chaud, vide au milieu.',
      tea:'Table du thé. Théière ronde ardoise à couvercle bombé, deux tasses claires aux bords sombres posées sur un plateau bas de bois brun.',
      futon:'Futons repliés. Trois matelas empilés, tissus gris vert et ivoire à doubles bandes pourpres sur les plis.',
      box:'Coffre à linge. Boîte de laque écarlate à deux ferrures de laiton et grosse serrure carrée.',
      pine:'Pin du patio. Petit conifère vert céladon aux branches étagées très basses et à la pointe asymétrique.'
    }),
  [FARM]:district(farmhouse,
    'Devant la ferme des Perron, partager le chemin entre le grand arbre à balançoire et les volets ouverts de la cave. La piste des chariots traverse les sillons du verger et rejoint la remise au-delà des pommiers.',
    {
      silo:'Silo du verger. Tambour brun cerclé de cuivre à toit sombre, échelle sur le flanc droit.',
      woodpile:'Réserve de bois. Empiler les rondins fauves sur trois rangs décalés et marquer les cernes.',
      tree:'Arbre de la balançoire. Tronc torsadé, ramure sèche en fourche et planche en suspens entre deux cordes sous la branche droite.',
      house:'Ferme des Perron. Façade ocre à lattes de bois. Cinq fenêtres à l’étage, lucarne ronde, cheminée de brique, petit porche à double colonne au-dessus de trois marches très larges.',
      wing:'Aile étroite de la maison. Fenêtres superposées, carreaux rouges en bas et noirs au-dessus.',
      shed:'Remise du pré. Double battant à renforts obliques sous un toit gris violacé à bord clair.',
      bench:'Banc du verger. Quatre planches de bois miel sur pieds droits et traverses sombres.',
      post:'Barrière étroite. Trois petits poteaux de bois brun à ferrures argentées.',
      cellar:'Escalier de cave. Deux battants bruns ouverts sur six marches plongeant dans le noir. Lames droites plus claires à l’entrée.',
      bush:'Haie brûlée par le soleil. Touffes rondes de feuillage brun et ocre en rang serré.',
      cart:'Charrette du pré. Plateau large, ridelle de bois et deux roues à rayons dorés.',
      pass:'Chaîne du verger. Deux chaînes de laiton croisées sur le cadenas rouge. À l’ouverture seuls restent les poteaux de bois aux témoins verts.',
      apple:'Pommier du pré. Branches basses, couronne de feuillage cuivré et pommes rouges.',
      radio:'Radio d’enquête. Coffret en bois à grille noire, cadran rond et antenne fine inclinée à droite.',
      roots:'Racines exposées. Petites fourches sèches et bois veiné de brun sur une souche étalée.'
    }),
  [WOODS]:district(rosswood,
    'À Rosswood Park, suivre les marques du sentier entre les cèdres jusqu’au trépied. Deux branches de la piste forment une boucle à gauche de la caméra. La piste de la tour permet de contourner la barrière forestière.',
    {
      cedar:'Cèdres de l’entrée. Trois silhouettes superposées, sommet central à branches irrégulières et stries vert olive.',
      pack:'Sac de tournage. Étui vert foncé aux deux sangles de cuir, grande poche étiquetée en façade.',
      pine:'Pin de la clairière. Trois masses coniques de verts profonds, balise rouge et blanche sur la branche basse.',
      camera:'Caméra de Rosswood. Boîtier bleu acier sur grand trépied noir. Objectif en anneaux de verre vert, écran déployé à gauche, poignée rigide et voyant rouge.',
      thicket:'Bosquet du sentier. Flèche vert sombre et branches en dents de scie éclairées à gauche.',
      tower:'Tour de guet. Cabane à trois fenêtres sur de grands étais croisés. Échelle centrale et toit vert mousse.',
      pines:'Sapin de la lisière. Silhouette étroite, cinq étages de feuillage à pointes irrégulières.',
      sink:'Pierres du creux. Éclats de schiste en pente coiffés d’un liseré de mousse verte.',
      fir:'Sapin balisé. Conifère ramassé portant une petite plaque rouge et blanche près du pied.',
      fallen:'Arbre tombé. Deux troncs horizontaux à branches brisées, coupe claire vers la droite.',
      pass:'Barrière du parc. Traverses de bois et marques rouges de chantier. Après ouverture garder les poteaux extérieurs éclairés de vert.',
      log:'Bois mort. Deux longues billes de bois à écorce rayée et nœud saillant près de la souche.',
      shadow:'Arbre dénudé. Branches presque noires et racines obliques découpées sur le chemin.',
      tapes:'Cassettes retrouvées. Trois bandes vidéo aux boîtiers noirs et deux bobines argentées, étiquettes crème et témoins rouges.',
      stones:'Affleurement de la crête. Neuf pierres gris vert aux arêtes de mousse alignées en dents de scie.',
      brush:'Broussailles du tournant. Bouquet de petites fourches noires à nervures vertes.'
    }),
  [WEST]:district(ancestral,
    'Dans le manoir West, faire bifurquer l’allée de velours écarlate autour de l’autel. Deux volées de pierre remontent vers les vitraux de part et d’autre du grand orgue. Le cloître occidental contourne les grilles.',
    {
      arch:'Entrée de la crypte. Portail à barreaux de fer et linteau brisé sous un arc de pierre prune.',
      candle:'Chandelier haut. Trois bougies d’ivoire sur une branche de laiton et socle violet.',
      window:'Vitrail rouge. Lancette écarlate à losanges crème et pourpre entre deux chandeliers.',
      organ:'Orgue du manoir West. Double clavier d’ivoire, deux éventails de tuyaux de cuivre et grandes tours latérales. Rosace or et rubis au centre de la verrière.',
      glass:'Vitrail froid. Baie ogivale bleue à montants dorés, deux cierges bleu pâle à sa base.',
      column:'Colonne entravée. Fût de pierre violette, renforts de cuivre et chaîne en diagonale.',
      pass:'Herse du manoir. Sept pieux à pointe dorée et deux chandeliers. Lever la herse et garder les piliers allumés en vert après ouverture.',
      statue:'Flèche du cloître. Haut losange rouge écarlate cerclé d’or au-dessus d’une colonne de marbre sombre.',
      altar:'Autel souterrain. Trois gradins de pierre portent une dalle de cuivre, un cristal écarlate sur pointe et deux cierges miniatures.',
      wine:'Réserve du caveau. Deux tonneaux de cuivre à anneaux de laiton, le plus haut à droite.',
      stone:'Bloc du caveau. Pierre de taille violette et losange métallique sous le rebord doré.',
      tomb:'Tombe du parterre. Long socle maçonné à corniche de cuivre et rubis enchâssé au centre.',
      red:'Candélabre occidental. Trois flammes couleur miel et grand socle de marbre prune.',
      blue:'Candélabre oriental. Trois feux turquoise sur une fine armature dorée et une large assise de pierre.',
      pit:'Puits de la crypte. Ovale noir souligné d’or derrière sept barreaux de pierre sombre.'
    }),
  [VOID]:district(canopy,
    'Dans la forêt flottante, suspendre les îlots de basalte par de longues racines de braise. Le pont diagonal passe sous une double arche et se divise au-dessus du gouffre. Les graines lumineuses signalent le sentier de retour.',
    {
      pillar:'Pilier de basalte. Cinq éclats de roche sombre soulignés de feu et liés par une racine rouge.',
      fruit:'Fruits suspendus. Trois amandes allongées à cœur jaune vif flottent sur des attaches cramoisies.',
      arch:'Arche de racines. Deux troncs violets noueux à nervure incandescente se rejoignent au-dessus du vide. Filaments retombants autour d’un losange orange à noyau clair.',
      nest:'Nid de la canopée. Trois grands fuseaux pourpres, celui du centre très haut, stries de feu sur la coque et creux dorés.',
      spikes:'Crête du gouffre. Lames de basalte étirées vers le haut et bords orangés sur les pointes.',
      ledge:'Éperon du vide. Éventail étroit de roche aubergine à reflets rouges sur la gauche.',
      thorn:'Ronces de la berge. Cinq branches courtes en chevrons, sève dorée et pointes latérales.',
      pass:'Pont entravé. Deux lianes de feu croisées entre des butées de roche. Libérer le tablier en retirant les lianes et garder les deux témoins verts.',
      fang:'Croc du seuil. Aiguilles volcaniques très serrées aux sommets jaune pâle.',
      roots:'Racines du levant. Longs filaments magenta veinés de jaune montant en éventail.',
      crown:'Couronne du vide. Racines rouges à piquants dessinant cinq pointes dans un anneau doré.',
      bones:'Fossiles de la corniche. Éclats de minéral ocre à tranche claire accrochés à une base de roche sombre.',
      pod:'Gousse du pont. Trois graines de braise à coques fendues sur de courtes racines écarlates.',
      hive:'Ruche de basalte. Trois lobes renflés à membranes sombres, chacun percé d’un losange de feu.'
    })
};
