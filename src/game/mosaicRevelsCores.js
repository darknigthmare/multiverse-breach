import { TAU, cream, gold, ink, rect, line, poly, oval, glow, floor, at, flag, stone, windowPane, door } from './mosaicFacadeBrushes.js';
import { path, block, run, site } from './mosaicStreetPlans.js';
import { STREET_ROUTES } from './mosaicStreetRoutes.js';
import { MOSAIC_PERSON_FOOT_OFFSET as FOOT } from './mosaicCityRuntime.js';
import { drawBiomeGround } from './mosaicBiomeGround.js';

const kuvaq='Deponia', titan='Flashback', goat='Goat Simulator', mages='Magicka', guild='Noob';
const hills='Palworld', desk='Sam & Max', sky='Tail Concerto', caps='Tomba';
const tree=(id,...args)=>block(id,'planter',...args);
const slab=(id,...args)=>block(id,'plinth',...args);
const tower=(id,...args)=>block(id,'tower',...args);
const hut=(id,...args)=>block(id,'kiosk',...args);
const gear=(id,...args)=>block(id,'turbine',...args);
const gate=(x,y,w=98)=>block('pass','gate',x,y,w,42);
const race=(world,trail,...indices)=>run(...STREET_ROUTES[world].slice(3),...indices.map(i=>trail[i]));

// Scrappers' zigzag under the scrap chutes, with a second route along the pipe yard.
function scrap() {
  const chute=[[86,235],[286,235],[416,95],[655,95],[778,235],[1031,235],[1171,92],[1403,92],[1568,248],[1740,245]];
  return {
    landmarks:[
      tower('heap',865,440,280,143), gear('winch',541,421,155,134), hut('tin',1164,407,125,143),
      gate(1050,387,78), gear('pipe',264,412,188,128), slab('axles',185,96,164,92),
      slab('reels',559,208,142,62), slab('kettle',887,99,151,82), slab('stove',1640,112,115,91),
      hut('den',1501,424,204,121), gear('silo',1597,665,117,166), gear('mill',264,643,140,95),
      slab('nuts',341,923,133,91), gear('wheels',1131,923,154,117), hut('tank',682,926,125,124)
    ],
    sites:[site('A',416,95,'Chute des boulons','Bolt chute'),site('B',1462,848,'Tri des carcasses','Scrap sorting')],
    flow:race(kuvaq,chute,1,3,4,6,8),
    paths:[
      path('chutes',64,...chute),
      path('buckets',70,[86,235],[86,870],[248,1040],[1740,1040],[1740,245]),
      path('drop',68,[1031,235],[1050,294],[1050,536],[820,764],[820,1040]),
      path('rails',81,[86,540],[406,540],[528,660],[924,660],[1050,536],[1490,536],[1462,848],[1740,812]),
      path('cogs',60,[286,235],[406,341],[406,540],[395,741],[190,757],[86,757]),
      path('west',58,[655,95],[675,245],[675,540],[556,660],[556,791],[86,791]),
      path('trap',61,[406,540],[1050,540],[1088,578],[1195,578],[1337,435],[1337,92]),
      path('spill',66,[1337,435],[1337,808],[1462,848]),
      path('crush',62,[1568,248],[1675,354],[1675,536],[1490,536]),
      path('lift',64,[556,791],[820,764],[988,764],[1030,806],[1337,806],[1337,1040]),
      path('rings',52,[556,791],[472,875],[472,1040]),
      path('coil',58,[988,764],[988,1040]),
      path('freight',54,[1462,848],[1620,940],[1620,1040])
    ]
  };
}

// A jungle break split into mossy ledges around the colonists' signal.
function memory() {
  const ruins=[[185,566],[292,459],[292,250],[510,250],[677,92],[894,92],[1080,244],[1328,244],[1484,94],[1660,94],[1740,245]];
  return {
    landmarks:[
      gear('memory',864,422,210,145), tree('canopy',547,417,204,160), tree('helix',1156,439,166,135),
      gate(703,386,84), tree('roots',140,413,121,161), slab('spring',248,121,165,94),
      slab('tools',760,245,136,82), tree('fans',1178,108,186,97), gear('beacon',1511,441,135,150),
      gear('tube',1611,692,127,162), tree('vines',278,658,144,106), tree('orchid',599,918,150,108),
      slab('capsule',1072,910,134,116), tree('sprout',1438,920,162,100)
    ],
    sites:[site('A',292,250,'Ressaut des lianes','Vine ledge'),site('B',1290,823,'Passage des spores','Spore walk')],
    flow:race(titan,ruins,1,3,5,7,9),
    paths:[
      path('ruins',63,...ruins),
      path('roots',53,[185,566],[100,650],[100,929],[214,1040],[1740,1040],[1740,245]),
      path('warp',80,[510,250],[578,307],[703,307],[703,644],[820,760],[820,1040]),
      path('river',77,[185,566],[356,566],[454,664],[703,644],[987,644],[1099,533],[1410,533],[1538,558],[1740,558]),
      path('reach',54,[510,250],[358,379],[358,541],[454,614],[454,822],[100,822]),
      path('power',67,[1080,244],[1019,305],[1019,612],[987,644],[987,760],[820,760]),
      path('grow',51,[703,550],[1019,550],[1099,533]),
      path('swamp',72,[1328,244],[1328,533],[1290,823],[1474,823],[1740,812]),
      path('abyss',60,[1660,94],[1660,381],[1740,461]),
      path('bloom',56,[454,822],[635,822],[820,760]),
      path('water',57,[454,822],[320,949],[320,1040]),
      path('hatch',72,[987,760],[1188,760],[1290,823],[1290,1040]),
      path('probe',51,[1474,823],[1605,853],[1610,931],[1610,1040])
    ]
  };
}

// The farm road merges into a roundabout before climbing to the horned tower.
function suburb() {
  const bypass=[[90,570],[90,255],[336,255],[496,132],[770,132],[849,256],[1162,256],[1280,134],[1515,92],[1740,245]];
  return {
    landmarks:[
      tower('belfry',799,427,242,157), hut('barn',491,431,198,147), hut('shop',1174,441,204,146),
      gate(994,421,106), tree('hedge',219,423,145,156), gear('pump',207,122,98,112),
      slab('hay',893,94,96,98), slab('logs',1072,109,170,100), tree('hayrick',1680,81,89,73),
      gear('swing',1502,419,193,142), slab('tub',1614,682,114,142), gear('tractor',232,635,140,102),
      slab('jump',596,923,174,113), gear('mower',1204,920,162,109), tree('trees',1470,947,136,92)
    ],
    sites:[site('A',496,132,'Pont de la grange','Barn bridge'),site('B',1354,702,'Pompe de San Angora','San Angora pump')],
    flow:race(goat,bypass,2,4,5,6,8),
    paths:[
      path('bypass',92,...bypass),
      path('farm',68,[90,570],[90,894],[238,1040],[1740,1040],[1740,245]),
      path('round',93,[634,554],[1008,554],[1155,678],[1008,791],[634,791],[486,678],[634,554]),
      path('tower',68,[994,256],[994,554]),
      path('paddock',77,[336,255],[336,522],[486,678],[383,779],[90,779]),
      path('pikes',65,[486,678],[1155,678],[1354,678],[1354,702],[1494,818],[1740,812]),
      path('stock',76,[1280,134],[1354,256],[1354,678]),
      path('track',55,[1354,553],[1740,553]),
      path('fence',55,[336,522],[634,554],[634,256],[496,132]),
      path('barn',58,[634,791],[477,832],[444,912],[315,1040]),
      path('drive',75,[820,678],[820,1040]),
      path('fly',77,[1008,791],[1034,921],[1034,1040]),
      path('run',55,[1354,702],[1354,1040])
    ]
  };
}

// Eight magic schools share a frozen wheel. The elements meet in the court.
function runes() {
  const ring=[[167,245],[298,245],[512,97],[733,97],[836,238],[1092,238],[1224,95],[1489,95],[1574,245],[1740,245]];
  return {
    landmarks:[
      tower('spire',848,439,260,150),tower('frost',503,417,201,146), hut('kiln',1158,430,168,158),
      gate(663,417,82), tree('elm',229,423,164,162), slab('flame',202,106,108,90),
      slab('ice',591,249,120,96), gear('earth',1028,93,123,93), slab('lightning',1381,237,117,99),
      tree('ash',1522,417,144,133), gear('cauldron',1611,682,109,105), slab('stream',246,649,176,112),
      hut('scribe',565,925,147,110), tree('pine',1139,925,127,99), slab('ruin',1462,928,125,110)
    ],
    sites:[site('A',298,245,'Flamme du solstice','Solstice flame'),site('B',1626,535,'Creuset des runes','Rune crucible')],
    flow:race(mages,ring,1,3,4,6,8),
    paths:[
      path('drift',64,...ring),
      path('grove',62,[167,245],[82,349],[82,891],[199,1040],[1740,1040],[1740,245]),
      path('wheel',86,[663,538],[967,538],[1083,657],[967,786],[663,786],[545,657],[663,538]),
      path('rune',57,[733,97],[733,244],[663,320],[663,538]),
      path('rime',51,[82,538],[663,538],[967,786],[967,1040]),
      path('hail',55,[298,245],[358,330],[358,796],[663,786],[967,538],[1626,535],[1740,535]),
      path('shock',61,[1224,95],[1292,159],[1292,535],[1460,682],[1460,812],[1740,812]),
      path('aurora',57,[1083,657],[1460,682]),
      path('rays',59,[545,657],[1083,657]),
      path('fall',56,[814,538],[814,1040]),
      path('icicle',59,[82,796],[358,796],[358,1040]),
      path('shard',59,[967,786],[1205,786],[1315,896],[1315,1040]),
      path('sun',56,[1460,812],[1600,856],[1597,949],[1597,1040])
    ]
  };
}

// A broad avenue lined with merchants, with stairs to the guild terrace.
function imperial() {
  const terrace=[[79,450],[79,207],[294,207],[477,87],[734,87],[734,222],[1138,222],[1138,81],[1441,81],[1589,245],[1740,245]];
  return {
    landmarks:[
      hut('notice',827,435,249,153),tower('palace',493,419,242,178), tower('library',1179,420,210,164),
      gate(1011,436,86), hut('silks',201,384,146,144), slab('books',179,75,151,82),
      slab('stall',543,218,163,85),slab('shield',982,94,162,94),tower('watch',1525,416,164,154),
      gear('anvil',1617,660,110,107),slab('helm',209,632,139,112), hut('inn',327,925,197,134),
      tree('bay',634,939,135,120),slab('well',1190,917,155,108), hut('potions',1471,914,161,93)
    ],
    sites:[site('A',477,87,'Balcon impérial','Imperial balcony'),site('B',1515,760,'Cour des armuriers','Armourers’ court')],
    flow:race(guild,terrace,1,3,5,6,8),
    paths:[
      path('terrace',82,...terrace),
      path('colonnade',68,[79,450],[79,902],[202,1040],[1740,1040],[1740,245]),
      path('palais',90,[79,533],[365,533],[524,672],[1138,672],[1299,533],[1740,533]),
      path('steps',76,[294,207],[318,264],[318,533],[318,760],[79,760]),
      path('emperor',86,[1011,222],[1011,535],[827,672],[827,1040]),
      path('guard',69,[734,222],[659,304],[659,535],[827,672]),
      path('banner',62,[365,533],[1299,533]),
      path('silk',82,[318,760],[524,760],[524,1040]),
      path('market',72,[524,672],[524,760],[647,812],[1004,812],[1138,760],[1515,760],[1740,760]),
      path('boots',66,[1138,672],[1138,760]),
      path('study',63,[1441,81],[1363,245],[1363,760],[1363,1040]),
      path('jest',65,[1004,812],[1004,1040]),
      path('barter',68,[1515,760],[1654,911],[1654,1040]),
      path('forge',60,[1589,245],[1686,344],[1686,533])
    ]
  };
}

// Pasture between a hillside shrine and the camp's wheel. Two fords cross the rivulet.
function prairie() {
  const wind=[[82,464],[172,287],[310,207],[559,179],[792,253],[1000,253],[1185,144],[1369,97],[1559,196],[1740,245]];
  return {
    landmarks:[
      tower('prism',877,445,177,142),slab('arches',535,417,244,154),gear('windmill',1194,422,148,153),
      gate(724,409,91),tree('cherry',236,429,156,135), tree('oak',223,105,182,117),
      slab('stone',844,112,151,84),slab('moss',1422,245,102,77),tree('cypress',1654,97,103,84),
      hut('camp',1497,413,183,130),slab('trough',1613,648,89,106),tree('fruit',252,634,150,108),
      slab('bed',388,920,157,117), tree('bush',657,912,125,110), gear('stove',1164,924,169,102),
      tree('pine',1487,917,131,106)
    ],
    sites:[site('A',559,179,'Falaise de départ','Starting cliff'),site('B',1668,815,'Gué des prairies','Meadow ford')],
    flow:race(hills,wind,1,3,4,6,8),
    paths:[
      path('winds',65,...wind),
      path('ramble',58,[82,464],[82,843],[279,1040],[1740,1040],[1740,245]),
      path('grass',86,[82,544],[321,544],[497,656],[728,730],[820,762],[1058,614],[1217,539],[1494,539],[1740,457]),
      path('prism',65,[792,253],[724,312],[724,544],[820,762],[820,1040]),
      path('ford',53,[310,207],[368,338],[368,552],[387,773],[194,814],[82,814]),
      path('arch',58,[321,544],[724,544],[1016,544],[1058,614],[1058,796]),
      path('columns',56,[1000,253],[1034,312],[1016,544]),
      path('stove',64,[1185,144],[1343,285],[1343,599],[1494,687],[1668,815],[1740,812]),
      path('brook',54,[387,773],[580,804],[820,762],[1058,796],[1248,812],[1489,787],[1668,815]),
      path('flowers',60,[580,804],[530,906],[530,1040]),
      path('tinder',51,[1058,796],[1008,899],[1008,1040]),
      path('grove',63,[1343,599],[1343,1040]),
      path('slope',46,[1668,815],[1609,924],[1609,1040])
    ]
  };
}

// An interior with archive stacks, two carpeted corridors and a street-facing window.
function agency() {
  const hallway=[[102,197],[336,197],[336,88],[660,88],[660,240],[1004,240],[1004,101],[1352,101],[1352,243],[1740,243]];
  return {
    landmarks:[
      tower('blinds',818,433,267,159), gear('phone',456,438,225,129),
      hut('files',1166,420,209,147), gate(616,432,86), tower('safe',199,420,131,150),
      slab('books',176,81,138,84), slab('journal',526,207,123,101), slab('plates',811,93,158,109),
      hut('drawer',1498,426,132,161), gear('stand',1595,645,129,130), slab('couch',298,623,221,117),
      gear('type',608,928,167,108),slab('page',1103,923,121,125),gear('lamp',1448,928,121,127)
    ],
    sites:[site('A',336,88,'Archives des enquêtes','Case archives'),site('B',1598,804,'Table du standard','Switchboard desk')],
    flow:race(desk,hallway,1,3,5,7,9),
    paths:[
      path('folders',68,...hallway),
      path('exit',59,[102,197],[102,944],[192,1040],[1740,1040],[1740,243]),
      path('carpet',83,[102,542],[614,542],[614,768],[992,768],[992,542],[1740,542]),
      path('witness',69,[660,240],[616,294],[616,542],[992,542],[1004,240]),
      path('papers',57,[336,197],[301,249],[301,542]),
      path('alley',68,[102,768],[614,768],[992,768],[1352,768],[1352,804],[1740,804]),
      path('stacks',67,[1352,243],[1352,768],[1352,1040]),
      path('street',58,[1740,243],[1650,331],[1650,542]),
      path('tape',60,[482,542],[482,768],[482,1040]),
      path('chair',69,[614,665],[992,665],[1352,665]),
      path('switch',63,[820,665],[820,1040]),
      path('vault',62,[1229,768],[1229,1040]),
      path('spool',61,[1598,804],[1598,1040])
    ]
  };
}

// A landing deck between mooring masts. Lateral catwalks and small floating quays.
function airstrip() {
  const ferry=[[85,382],[258,245],[430,245],[603,85],[807,85],[963,237],[1136,237],[1290,84],[1467,84],[1638,245],[1740,245]];
  return {
    landmarks:[
      tower('dirigible',839,438,345,139),gear('plane',449,429,195,142), tower('mooring',1211,429,120,146),
      gate(1083,381,74),hut('dock',186,461,140,111),slab('buoy',191,122,142,112),
      gear('winder',650,219,125,94),tree('sprig',1048,100,154,96),slab('boxes',1481,244,108,77),
      hut('customs',1559,411,161,142), gear('turbine',1611,682,114,124), slab('drums',222,656,138,84),
      tree('tree',380,947,136,96), gear('sail',686,926,127,114),hut('ticket',1148,912,165,102),
      slab('bags',1481,924,143,91)
    ],
    sites:[site('A',258,245,'Échelle de Resaca','Resaca ladder'),site('B',1376,525,'Quai des aéronefs','Airship berth')],
    flow:race(sky,ferry,1,3,5,7,9),
    paths:[
      path('flights',76,...ferry),
      path('ridge',59,[85,382],[85,904],[219,1040],[1740,1040],[1740,245]),
      path('deck',95,[85,557],[450,557],[598,682],[820,759],[1065,682],[1228,525],[1376,525],[1609,525],[1740,558]),
      path('cleat',69,[963,237],[1083,314],[1083,534],[981,615],[598,615],[450,557]),
      path('pilot',51,[430,245],[597,346],[597,682]),
      path('chimney',54,[1290,84],[1363,194],[1376,525],[1376,792],[1740,812]),
      path('windsock',59,[1065,682],[1138,788],[1376,792],[1376,1040]),
      path('ballast',68,[85,778],[413,778],[598,682],[556,861],[556,1040]),
      path('rope',51,[258,245],[297,334],[297,557],[413,679],[413,778]),
      path('rivet',65,[820,615],[820,759],[820,1040]),
      path('ladder',56,[820,759],[1008,874],[1008,1040]),
      path('hatch',50,[1065,682],[1376,525]),
      path('wings',53,[1638,245],[1700,331],[1700,525]),
      path('taxi',51,[1609,805],[1630,1040])
    ]
  };
}

// A spiral of split logs under the pink mushroom canopy, with two hanging ramps.
function mushrooms() {
  const walk=[[77,372],[221,228],[480,228],[622,98],[811,98],[955,245],[1202,245],[1357,92],[1586,92],[1740,245]];
  return {
    landmarks:[
      tree('cap',861,432,278,141),tree('orchard',484,432,218,148), hut('cave',1208,423,134,135),
      gate(653,407,88), tree('shelf',207,451,155,128),slab('pond',288,92,139,92),
      tree('flock',751,244,124,80),slab('cross',1073,94,152,88),tree('bulb',1529,413,136,140),
      slab('nest',1622,665,132,156),tree('buds',262,643,131,129), tree('bell',404,919,146,132),
      slab('root',1127,929,126,126), tree('fern',1439,938,138,97)
    ],
    sites:[site('A',622,98,'Touffe des hauteurs','Upper mushroom patch'),site('B',1156,705,'Vallon des lianes','Creeper hollow')],
    flow:race(caps,walk,1,3,5,6,8),
    paths:[
      path('bridge',62,...walk),
      path('pond',59,[77,372],[77,918],[207,1040],[1740,1040],[1740,245]),
      path('spore',78,[77,551],[395,551],[576,723],[820,775],[1002,775],[1156,705],[1375,542],[1740,542]),
      path('spiral',65,[576,723],[530,670],[653,548],[968,548],[1055,644],[974,723],[827,723],[763,655],[890,655]),
      path('fern',51,[955,245],[1060,332],[1055,644],[1156,705],[1253,812],[1740,812]),
      path('split',55,[480,228],[653,311],[653,548],[395,551]),
      path('covered',65,[1202,245],[1361,305],[1375,542],[1375,812]),
      path('mist',49,[1375,542],[1474,670],[1474,812],[1618,943],[1618,1040]),
      path('vine',54,[221,228],[331,338],[331,551],[430,652],[430,815],[77,815]),
      path('span',61,[430,815],[557,815],[576,723]),
      path('roots',49,[557,815],[671,932],[671,1040]),
      path('knoll',61,[820,775],[820,1040]),
      path('caps',47,[1002,775],[1002,1040]),
      path('pilings',55,[1253,812],[1304,976],[1304,1040])
    ]
  };
}

const sides=[-1,1];
const white='#fff9df', cyan='#5df8eb', rose='#ed466e', brass='#d58d46', leaf='#469252', scarlet='#ce3941';
const palettes={
  [kuvaq]:['#873d32','#c3713f','#48222b','#a55b39','#e1a858','#30c5a5'],
  [titan]:['#102d32','#215849','#12222e','#34465b','#68a6ab',cyan],
  [goat]:['#74a142','#afd045','#3e4350','#595668','#eadcb2','#f98056'],
  [mages]:['#372653','#5b3e78','#271934','#6d598d','#a895e1','#a5ecff'],
  [guild]:['#d39b66','#edd29d','#71394b','#9d3351','#ffd470','#50e8da'],
  [hills]:['#669840','#bbd64d','#735d33','#d3ac69','#ffdc90','#54fff9'],
  [desk]:['#7c422a','#af6943','#391831','#913448','#e6ac5d','#afe68b'],
  [sky]:['#3476ba','#83dae1','#573037','#bd7848','#ffce83','#4decff'],
  [caps]:['#583c84','#a26db0','#493335','#b66034','#ffcb63','#fff76e']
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
function blades(c,x,y,r,col,shade) {
  at(c,x,y,()=>{
    for(let i=-2;i<=2;i++){
      at(c,0,0,()=>{
        c.rotate(i*.55);
        const h=49-Math.abs(i)*6;
        poly(c,[[0,0],[-8,-19],[-6,-h*.75],[2,-h],[10,-h*.5],[7,-10]],col,shade,1.8);
        line(c,[[0,-5],[2,5-h]],'#e4ed8599',2);
      });
    }
  },r/50);
}
function rays(c,x,y,len,n,col,shift) {
  for(let i=0;i<n;i++) at(c,x,y,()=>{
    c.rotate((i+shift)*TAU/n);
    poly(c,[[0,0],[-len/n, -len],[len/n,-len]],col,null);
  });
}
function pattern(c,world) {
  const [base,face]=palettes[world];
  rect(c,-10,-42,1898,1136,base);
  if(world===kuvaq) {
    for(let i=0;i<90;i++) {
      const x=i*157%1943,y=(i*461+i*i)%1102;
      oval(c,x,y,131,85,face+'43','#68273155',4);
      oval(c,x-4,y-8,103,63,face+'60');
      if(i%4===0)cog(c,x,y,24+i%34,'#a96138','#8e4333');
    }
    for(let i=0;i<485;i++) {
      const x=i*653%1861,y=(i*361+i*i)%1079;
      rect(c,x,y,3+i%11,3,i%2?'#54282b77':'#ffd08355');
      if(i%9===1)oval(c,x,y,9,7,'#c67e4766','#6d3432',2);
    }
    for(const [x,y] of [[90,324],[1097,595],[241,736],[1326,184]]) {
      const p=[[x,y],[x+134,y],[x+250,y+116],[x+250,y+264]];
      striped(c,p,22,'#774949','#dc844d');
      for(const d of [6,86,120])floor(c,x+d,y-15,9,30,brass);
    }
  } else if(world===titan) {
    for(let i=0;i<96;i++){
      const x=i*531%1880,y=(i*179+i*i)%1093;
      oval(c,x,y,130,79,face+'85','#05293188',4);
      oval(c,x-2,y-6,104,61,'#40885c47');
    }
    const river=[[512,-20],[512,295],[620,480],[933,627],[878,926],[1062,1128]];
    for(const [w,col] of [[111,ink],[100,'#2c7574'],[93,'#195061'],[65,'#143347']])line(c,river,col,w);
    for(let i=0;i<122;i++)blades(c,(i*607+73)%1891,(29+i*229+i*i)%1119,21+i%36,'#22644d','#0d363f');
    for(let i=0;i<9;i++){
      const x=i*242;
      poly(c,[[x,-28],[x+87,-28],[x-265,1073],[x-444,1073]],'#b6ffba0e',null);
    }
  } else if(world===goat) {
    for(let i=-6;i<22;i++)line(c,[[i*111,0],[i*111+631,1146]],face,56);
    for(const [x,y,w,h] of [[368,313,232,218],[1082,279,228,251],[1398,335,222,174],[524,903,222,141],[1403,818,183,220]]){
      floor(c,x,y,w,h,'#c6af8a','#8f764e');
      for(let j=0;j<h;j+=27)rect(c,x,y+j,w,2,'#90725069');
    }
    for(let i=0;i<713;i++){
      const x=i*181%1879,y=i*379%1091;
      rect(c,x,y,5,4,i%9===0?cream:'#476a306b');
      rect(c,x+7,y-4,2,7,'#53733782');
    }
  } else if(world===mages) {
    for(let i=-25;i<36;i++) {
      line(c,[[i*99,-20],[i*99+1200,1180]],face,4);
      line(c,[[i*99,-20],[i*99-1200,1180]],face,4);
    }
    for(let i=0;i<17;i++) {
      const x=i*761%1797,y=i*233%1100;
      glow(c,x,y,160,'#79efff59');
      for(const r of [62,73,91])oval(c,x,y,r,r,null,'#75e4fb56',1.8);
      for(let j=0;j<8;j++)at(c,x,y,()=>{
        c.rotate(j*TAU/8);
        line(c,[[0,-89],[52,0],[0,89]],'#acefff38',2);
      });
    }
  } else if(world===guild) {
    for(let i=-30;i<40;i++)for(let j=0;j<31;j++){
      const x=i*96+(j%2?48:0),y=j*37;
      if(x<-50||x>1930)continue;
      lozenge(c,x,y,47,37,(i+j)%3===1?'#e7bc8c':face,'#b37e5e',1.4);
      lozenge(c,x,y,8,7,'#bb7550',null);
    }
    for(const [x,y] of [[825,680],[1599,982],[215,936]]){
      rays(c,x,y,230,18,'#d6754440',.5);
      oval(c,x,y,190,190,null,'#a96a4e',7);
      oval(c,x,y,177,177,null,'#a96a4e',3);
    }
  } else if(world===hills) {
    for(let j=0;j<53;j++) {
      const x=j*487%1823,y=j*491%1078;
      oval(c,x,y,241,140,'#4567335c');
      oval(c,x,y-22,231,128,face+'7c','#dbec7058',3);
    }
    const ford=[[1200,-40],[1093,323],[1158,495],[883,698],[724,668],[480,815],[236,1094]];
    for(const [w,col] of [[117,'#607e44'],[109,'#d2da6a'],[103,'#b5ffe1'],[96,'#45c7ad'],[69,'#209da2']])line(c,ford,col,w);
    for(let i=0;i<800;i++) {
      const x=i*353%1849,y=(i*139+i*i)%1093;
      line(c,[[x,y+3],[x+8,y-5],[x+3,y+1],[x+14,y-3]],i%2?'#edff964e':'#1843185e',2);
      if(i%8===1)oval(c,x-4,y-3,4,3,i%3?cream:rose);
    }
  } else if(world===desk) {
    for(let y=-30;y<1100;y+=25)for(let x=-(y%100+120);x<1877;x+=134) {
      rect(c,x,y,132,23,(x+y)%3?face:'#a76339');
      rect(c,x+4,y+2,112,3,'#ffb46544');
      rect(c,x+10,y+17,86,2,'#5e271939');
      rect(c,x+129,y+12,2,2,ink);
    }
    for(let i=0;i<9;i++) {
      const x=584+i*53;
      poly(c,[[x,418],[x+28,418],[x+274,1017],[x+212,1017]],'#ffeea838',null);
    }
  } else if(world===sky) {
    for(let i=0;i<145;i++) {
      const x=i*241%1973,y=(i*399+i*i)%1170;
      oval(c,x,y,114,49,face+'61');
      oval(c,x+32,y-23,62,38,'#d5fff852');
    }
    for(const [x,y] of [[321,431],[835,448],[1373,426],[1428,932],[457,924],[854,148]]) {
      oval(c,x,y+29,244,128,'#654359',ink,4);
      oval(c,x,y+15,232,126,'#a05943','#d28359',9);
      oval(c,x,y,242,104,'#479065',ink,3);
      oval(c,x,y-13,241,95,'#a8cd66','#e5ef9e',4);
    }
  } else {
    for(let i=0;i<95;i++) {
      const x=77+i*367%1831,y=(i*199+i*i)%1107;
      oval(c,x,y,103,54,'#2c274c55');
      oval(c,x+3,y-14,70,42,face+'70');
    }
    for(let i=0;i<150;i++){
      const x=94+i*103%1723,y=i*679%1104;
      blades(c,x,y,28+i%35,i%3?'#1e9882':'#5693c0','#3e2e56');
    }
    for(let i=0;i<322;i++){
      const x=33+i*553%1871,y=i*587%1127;
      oval(c,x,y,3+i%5,3+i%5,i%4?'#f3d9bb67':'#eec8ea8a');
    }
  }
}

function edgeDetail(c,w,len,world,accent) {
  const step=world===goat?56:world===caps?21:world===sky?25:world===guild?33:world===desk?31:22;
  for(let d=step*.6;d<len-5;d+=step){
    if(world===goat){
      rect(c,d-15,-2,31,4,cream);
      for(const j of sides)rect(c,d-20,j*(w-5)-2,42,4,white);
    }else if(world===titan){
      rect(c,d-8,2-w,16,2*w-4,'#505973');
      rect(c,d-6,-1,12,2,'#8a9fac');
      for(const j of sides) rect(c,d-5,j*(w-7)-2,10,3,accent);
    }else if(world===sky||world===caps) {
      rect(c,d-step/2,1-w,3,w*2-2,'#6e3c2b');
      rect(c,d-step/2+3,1-w,2,w*2-2,'#ffda8982');
      for(const j of sides)oval(c,d,j*(w-7),3,3,world===sky?gold:'#794742',ink,1);
    }else if(world===kuvaq){
      rect(c,d-step/2,1-w,3,w*2-2,'#51282d77');
      for(const j of sides)floor(c,d-3,j*(w-6)-2,6,4,'#e7aa65','#5d332a');
      if(Math.round(d)%11===2)rect(c,d-7,1,13,2,'#8d4936');
    }else if(world===hills){
      for(const j of sides)oval(c,d,j*(w-8),2+(Math.floor(d)%4),3,'#986f4479');
      oval(c,d+5,5,3,2,'#ffdf9255');
    }else if(world===guild||world===desk){
      for(const j of sides) {
        rect(c,d-step*.5,j*(w-7)-1,step+1,2,'#ffc471b3');
        lozenge(c,d,j*(w-7),5,4,world===guild?cream:gold,null);
      }
      if(world===guild)lozenge(c,d,0,4,5,'#ffcd6663',null);
    }else {
      rect(c,d-2,3-w,2,2*w-6,'#a39fc562');
      for(const j of sides)rect(c,d-4,j*(w-7)-2,10,3,accent);
    }
  }
}

const magicColors=['#87faff','#579bed','#5bea90','#ffd139','#ed663d','#ff8ebc','#ad82ff','#fcf8df'];
function ground(c,room,layout) {
  drawBiomeGround(c,room,layout);
  const world=room.universe, [,,edge,road,light,accent]=palettes[world];
  c.save();
  c.translate(0,FOOT);c.lineJoin='round';c.lineCap='round';
  c.beginPath();c.rect(5,-FOOT,1873,1128);c.clip();
  pattern(c,world);
  const roads=layout.paths.filter(p=>!p.id.startsWith('outer-'));
  for(const [extra,col] of [[18,'#19152c64'],[12,edge],[6,light],[0,road]]) {
    for(const p of roads)line(c,p.points,col,p.width+extra);
  }
  for(const p of roads)for(let i=1;i<p.points.length;i++){
    const [x,y]=p.points[i-1],[u,v]=p.points[i];
    at(c,x,y,()=>{
      c.rotate(Math.atan2(v-y,u-x));
      edgeDetail(c,p.width/2,Math.hypot(u-x,v-y),world,accent);
    });
  }
  if(world===mages){
    for(const r of [133,114,90,64])oval(c,814,663,r,r*.79,'#4330623a',r===114?cyan:'#eeb1ef',3);
    for(let i=0;i<8;i++)at(c,814,663,()=>{
      c.scale(1,.79);c.rotate(i*TAU/8);
      line(c,[[0,-114],[80,82],[-80,82],[0,-114]],'#ffc9ea84',2);
      glow(c,0,-114,37,magicColors[i]+'bd');
      jewel(c,0,-114,12,magicColors[i]);
    });
  }else if(world===desk){
    for(const [x,y,angle] of [[845,607,.25],[390,722,-.07],[849,779,.16],[862,815,-.29],[1201,768,-.14]])at(c,x,y,()=>{
      c.rotate(angle);floor(c,-18,-22,36,45,cream,'#583432');
      for(let i=0;i<4;i++)rect(c,-12,-12+6*i,17+i*2,2,'#865957');
    });
  }else if(world===sky||world===caps) {
    const piers=world===sky?[[450,557],[598,682],[820,759],[1065,682],[1376,525],[1376,792]]:[[653,548],[576,723],[820,775],[1156,705],[1375,542]];
    for(const [x,y] of piers){
      oval(c,x,y,47,38,world===sky?'#82605b':'#9a4025',ink,3);
      oval(c,x,y-3,45,34,road,gold,2);
      for(let j=-2;j<=2;j++) {
        const d=Math.sqrt(41**2-(j*15)**2)*.75;
        rect(c,x+j*15,y-d-3,3,2*d,'#6a3932');
      }
    }
  }else if(world===guild){
    for(const x of [646,991]){
      lozenge(c,x,670,47,39,'#702536',gold,4);
      lozenge(c,x,670,35,27,'#ed5962',cream,2);
      flare(c,x,670,22,gold);
    }
  }else if(world===goat){
    // Cut through curb markings where slip lanes meet the main road.
    for(const p of roads)line(c,p.points,road,p.width-18);
    c.setLineDash([26,23]);
    for(const p of roads)line(c,p.points,cream,3);
    c.setLineDash([]);
    for(const [x,y] of [[486,678],[1155,678],[634,554],[1008,554],[634,791],[1008,791],[820,678],[820,791],[1354,678]]){
      const large=x===486||x===1155;
      oval(c,x,y,large?60:34,large?60:34,road);
      if(large){
        oval(c,x,y,25,25,'#9cc753',white,6);
        for(let i=0;i<8;i++)at(c,x,y,()=>{
          c.rotate(i*TAU/8);
          rect(c,-9,41,20,3,cream);
        });
      }
    }
    for(const x of [683,944,1206])for(let j=-3;j<=3;j++)rect(c,x-14,676+j*8,28,5,'#fff5caac');
  }
  c.restore();
}

// Scenery coordinates are relative to the foot of the drawing. A span of
// 160 here is scaled to the footprint width, independent of the sprite height.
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
function trunk(c,x,y,base,light) {
  poly(c,[[x-31,y],[x-11,y-39],[x-18,y-121],[x+10,y-120],[x+12,y-35],[x+26,y]],base,ink,4);
  line(c,[[x-16,y-7],[x-4,y-42],[x-10,y-92]],light,7);
  for(const side of sides)striped(c,[[x,y-38],[x+32*side,y-73],[x+40*side,y-105]],12,base,light);
}
function leaves(c,x,y,w,h,col,light) {
  oval(c,x,y,w,h,col,ink,3.5);
  oval(c,x,y-h*.19,w*.92,h*.77,light);
  oval(c,x-w*.24,y-h*.45,w*.47,h*.28,'#fffdb448');
  for(const s of sides)line(c,[[x+s*w*.2,y],[x+s*w*.42,y+h*.21],[x+s*w*.55,y]],'#0c342e77',3);
}
function fruitTree(c,base,light,fruit) {
  trunk(c,0,-6,'#924425','#cf995b');
  for(const [x,y,w] of [[-42,-97,38],[43,-100,39],[0,-132,50],[6,-81,35]]) {
    leaves(c,x,y,w,w*.81,base,light);
    if(fruit)jewel(c,x-w*.25,y+12,9,fruit);
  }
  blades(c,25,0,36,light,ink);
  blades(c,-46,-6,26,base,ink);
}
function crag(c,x,y,r,dark,face,light) {
  at(c,x,y,()=>{
    poly(c,[[-48,0],[-46,-28],[-22,-62],[12,-70],[43,-43],[49,-14],[40,0]],face,ink,4);
    poly(c,[[-43,-29],[-21,-60],[11,-68],[36,-46],[6,-35]],light,null);
    poly(c,[[10,-33],[40,-42],[46,-14],[38,-1],[1,-1]],dark,null);
    line(c,[[-20,-29],[-10,-21],[-16,-12]],dark,3);
  },r/50);
}
function bloom(c,x,y,r,tint,core) {
  for(let i=0;i<5;i++)at(c,x,y,()=>{
    c.rotate(i*TAU/5);
    oval(c,0,-r*.54,r*.37,r*.52,tint,ink,2);
  });
  jewel(c,x,y,r*.33,core);
}
function wheel(c,x,y,r) {
  for(const [f,col] of [[1,ink],[.84,'#545268'],[.7,ink],[.53,'#959e9b'],[.38,'#414857'],[.2,gold]])oval(c,x,y,r*f,r*f,col);
  for(let i=0;i<12;i++)at(c,x,y,()=>{
    c.rotate(i*TAU/12);
    rect(c,-2,1-r,5,r*.22,'#686771');
  });
}
const copper='#ac5531',peach='#ffc77a',teal='#1e9894',mint='#84f1cd',slate='#3c485c',steel='#8facca';

// Patched boilers, cable drums and salvage. The street-facing side of the
// heap has a round hatch. The top leans in the direction of the bolt chute.
function salvage(c,id) {
  if(id==='heap'){
    at(c,-11,-7,()=>{
      c.rotate(-.16);
      pipe(c,-20,-149,21,89,copper,peach);
      pipe(c,8,-123,15,54,slate,steel);
      floor(c,-37,-149,49,11,copper);
      flag(c,6,-114,teal);
      planks(c,-45,-106,91,47,'#af5e38','#e5925a');
    });
    barrel(c,-47,-23,18,51,'#417482',mint);
    at(c,44,-20,()=>{c.rotate(.21);pane(c,-27,-69,50,59,teal,mint);});
    pane(c,-56,-69,109,66,copper,peach);
    at(c,0,-63,()=>{c.rotate(-.08);pane(c,-69,-14,131,12,teal,mint);});
    for(const [x,y,r] of [[-62,-40,24],[-42,-17,18],[59,-27,24],[29,-13,15],[23,-95,18]])cog(c,x,y,r,brass,slate);
    cog(c,-8,-40,38,gold,copper);
    oval(c,-8,-40,18,19,ink,mint,3);
    oval(c,-12,-46,8,7,'#6be3dc');
    rect(c,-19,-35,20,2,teal);
    for(const x of [-65,42])pane(c,x,-11,27,9,copper,brass);
  } else if(id==='winch'){
    pane(c,-75,-23,144,21,slate,steel);
    pipe(c,-55,-107,43,86,copper,peach);
    striped(c,[[-38,-47],[-38,-136],[57,-134]],14,brass,peach);
    line(c,[[-37,-89],[5,-134],[-39,-132],[-39,-89]],ink,5);
    cog(c,-31,-83,29,gold,teal);
    cog(c,47,-136,18,slate,steel);
    for(const x of [39,53])line(c,[[x,-130],[x,-85]],ink,4);
    pane(c,19,-84,53,27,scarlet,peach);
    pane(c,9,-62,71,11,slate,steel);
    for(const i of [25,63])rect(c,i,-45,6,9,cyan);
  } else if(id==='tin'||id==='den'){
    const f=id==='tin';
    pipe(c,35,-132,21,68,copper,peach);
    pane(c,-65,-92,130,86,f?teal:copper,f?mint:peach);
    for(let i=-54;i<63;i+=17)rect(c,i,-90,3,69,ink+'72');
    at(c,0,-90,()=>{
      c.rotate(f?.06:-.11);pane(c,-76,-13,152,26,f?copper:teal,peach);
      for(let j=-67;j<74;j+=13)rect(c,j,-11,5,21,'#2c20357c');
    });
    if(f) {
      door(c,16,-3,brass,22,32);
      windowPane(c,-33,-34,true);
    } else {
      pane(c,-53,-68,105,47,slate,steel);
      for(const x of [-31,0,31])windowPane(c,x,-32,true);
    }
    cog(c,-50,-95,19,gold,slate);
  } else if(id==='pipe'){
    for(let i=0;i<3;i++){
      const y=-24-i*39;
      pipe(c,-72,y-19,145,37,i===1?teal:copper,i===1?mint:peach);
      oval(c,53,y,23,20,slate,peach,3);oval(c,53,y,15,14,ink);
    }
  } else if(id==='axles'||id==='wheels'){
    for(let i=0;i<3;i++) {
      const col=i%2?teal:brass;
      if(id==='axles')pipe(c,i*46-55,-132+i*23,23,102-i*23,col,peach);
      else wheel(c,i*48-52,-28-(i%2)*49,31);
      cog(c,i*47-45,-24-(i%2)*14,24,col,slate);
    }
  } else if(id==='reels'||id==='mill'){
    const f=id==='mill';
    pane(c,-75,-53,150,48,slate,steel);
    for(const x of sides) {
      const r=f?44:36;
      if(f)cog(c,x*38,-57,r,x===1?teal:brass,slate);
      else wheel(c,x*36,-39,r);
    }
    if(f)cog(c,0,-105,31,gold,copper);
  } else {
    const isTank=id==='tank'||id==='silo';
    if(isTank) {
      barrel(c,0,-7,60,id==='tank'?75:126,id==='tank'?copper:teal,peach);
      for(let i=-45;i<52;i+=16)rect(c,i,-43,6,22,ink);
      cog(c,28,id==='tank'?-66:-112,22,gold,slate);
    }else if(id==='nuts'){
      box(c,0,-14,copper,peach);
      for(const x of [-56,48,-18])cog(c,x,-24,24,x<0?teal:brass,copper);
    }else{
      const k=id==='kettle';
      oval(c,0,-50,60,45,k?teal:copper,ink,5);
      pane(c,-38,-97,76,15,brass,peach);
      if(k) {
        striped(c,[[-48,-40],[-70,-64],[-76,-90]],13,teal,mint);
        oval(c,57,-56,24,22,null,ink,8);
      }else {
        pipe(c,8,-143,28,47,copper,peach);
        pane(c,-37,-72,74,45,ink,brass);
        for(let x=-29;x<33;x+=12)rect(c,x,-59,6,28,'#ff9944');
      }
    }
  }
}

function terminal(c,x,y,w,h) {
  pane(c,x,y,w,h,slate,steel);
  floor(c,x+7,y+9,w-14,h-19,'#193247');
  for(let i=0;i<4;i++)rect(c,x+14,y+16+i*7,(w-32)*(.4+(i%3)*.25),3,i===0?cream:cyan);
}
function jungle(c,id) {
  if(id==='memory'){
    pane(c,-75,-29,150,24,slate,steel);
    for(const d of sides){
      const x=d*56;
      poly(c,[[x-18,-26],[x-8,-100],[x+8,-100],[x+18,-26]],slate,ink,4);
      rect(c,x-5,-97,10,57,cyan);
      panelBolt(c,x,-34,6);
    }
    terminal(c,-34,-60,68,49);
    for(let i=0;i<5;i++)oval(c,0,-57-i*13,14+i*6,7+i*2,null,cyan+'74',2);
    glow(c,0,-99,80,'#3cf9ffb3');
    gem(c,0,-104,27,42,cyan);
    for(const d of [-1,1])line(c,[[d*3,-142],[d*27,-106],[d*7,-66]],white,2);
  }else if(id==='canopy'||id==='roots'){
    trunk(c,0,-5,'#66423e','#cb7c45');
    for(let i=-2;i<=2;i++){
      leaves(c,i*25,-143+Math.abs(i)*16,29,25,'#103b44',i%2?'#357259':'#6ca359');
      const x=i*27;
      line(c,[[x,-111],[x-8,-76],[x+5,-55],[x-5,-19]],i%2?'#8fbd4b':'#276647',6);
      if(i%2)bloom(c,x+1,-53,8,rose,gold);
    }
    blades(c,-36,0,40,leaf,ink);
    if(id==='roots')crag(c,31,-1,36,slate,'#43635d','#6d9883');
  }else if(id==='helix'||id==='sprout'||id==='orchid'||id==='vines'){
    for(const d of sides)blades(c,d*27,-3,62,d<0?'#26684f':'#48a85b',ink);
    for(let i=-1;i<=1;i++) {
      const x=45*i,h=(id==='helix'?144:98)-34*Math.abs(i);
      striped(c,[[x*.5,-12],[x-9,-h*.55],[x+4,-h]],6,'#517149',mint);
      if(id==='helix'||id==='orchid')bloom(c,x+4,-h,i===0?32:22,id==='helix'?'#9981ec':rose,gold);
      else blades(c,x+4,-h+20,31,'#70a747',ink);
    }
  }else if(id==='tube'||id==='beacon'){
    const beacon=id==='beacon';
    pipe(c,-38,-128,76,125,slate,steel);
    pane(c,-29,-111,57,76,beacon?'#693453':teal,steel);
    if(beacon) {
      jewel(c,0,-131,25,rose);
      for(let i=0;i<3;i++)line(c,[[-18,-71+i*14],[0,-88+i*14],[18,-71+i*14]],cream,4);
    }else{
      rect(c,-11,-98,21,58,cyan);
      for(let i=0;i<4;i++)rect(c,-31,-92+13*i,63,5,ink);
    }
    blades(c,44,-6,44,leaf,ink);
  }else if(id==='spring'||id==='fans'){
    if(id==='spring') {
      oval(c,0,-31,78,36,'#178b96',ink,4);
      for(let i=0;i<4;i++)oval(c,i*13-24,-12-i*13,18,4,null,cyan,2);
    }
    for(const d of sides)blades(c,d*44,-8,55,(d===1?'#449460':leaf),ink);
    if(id==='fans')blades(c,0,-14,92,'#69c050',ink);
  }else {
    const capsule=id==='capsule';
    pane(c,-73,-70,146,61,slate,steel);
    if(capsule){
      oval(c,0,-50,62,47,'#377886',ink,5);
      oval(c,-12,-65,34,13,mint);
      for(const x of sides)pipe(c,x*60-11,-83,24,78,slate,steel);
    }else{
      terminal(c,-62,-63,70,53);wheel(c,39,-40,33);
    }
  }
}
function panelBolt(c,x,y,r) {
  oval(c,x,y,r,r,steel,ink,2);
  line(c,[[x-r*.55,y+r*.55],[x+r*.55,y-r*.55]],ink,2);
}

function roof(c,x,y,w,h,col,lit) {
  poly(c,[[x-w,y],[x,y-h],[x+w,y]],col,ink,4);
  line(c,[[x-w+8,y-2],[x,y-h+5],[x+w-8,y-2]],lit,4);
  pane(c,x-w,y,w*2,8,col,lit);
}
function farm(c,id){
  if(id==='belfry'){
    for(const j of sides) {
      poly(c,[[16*j,-109],[51*j,-128],[68*j,-156],[77*j,-154],[72*j,-117],[48*j,-92],[28*j,-87]],gold,ink,4);
      line(c,[[34*j,-106],[60*j,-124],[72*j,-148]],cream,4);
    }
    stone(c,-40,-116,80,113,'#544157','#bca994');
    roof(c,0,-109,53,50,'#c64236',gold);
    jewel(c,0,-127,11,cream);
    door(c,0,-5,cream,16,24,true);
    windowPane(c,0,-64,true);
    striped(c,[[-37,-63],[-59,-59],[-65,-39],[-45,-23],[52,-19],[72,-9]],13,'#ed4f3d',gold);
    for(let i=0;i<5;i++)floor(c,-36+i*11,-37+i*6,10,5,cream);
  }else if(id==='barn'||id==='shop'){
    const barn=id==='barn';
    planks(c,-66,-90,132,86,barn?scarlet:'#407d97',barn?'#ff8b67':'#b8e3de');
    if(barn){
      roof(c,0,-94,77,43,'#692d38',cream);
      pane(c,-36,-74,72,67,scarlet,cream);
      for(const d of sides)striped(c,[[d*27,-66],[-d*27,-14]],5,cream,white);
      rect(c,-3,-71,6,64,ink);
      oval(c,0,-102,11,11,ink,cream,4);
    }else{
      pane(c,-55,-58,103,48,'#30617f',steel);
      for(const x of [-38,-12,14])windowPane(c,x,-25,false);
      pane(c,-76,-96,152,29,gold,cream);
      for(let x=-74;x<75;x+=26)rect(c,x,-93,13,22,scarlet);
      jewel(c,0,-118,20,scarlet);rect(c,-12,-122,24,7,white);
    }
  }else if(id==='tractor'||id==='mower'){
    const tractor=id==='tractor',col=tractor?scarlet:leaf;
    if(tractor){
      pane(c,-55,-104,58,66,teal,mint);
      rect(c,-28,-101,5,54,ink);
      pane(c,-63,-116,77,12,col,cream);
      pipe(c,43,-88,15,53,slate,steel);
    }else line(c,[[-15,-44],[-52,-91],[-73,-91]],ink,8);
    pane(c,-49,-67,121,40,col,gold);
    for(let i=0;i<6;i++)rect(c,17+i*7,-57,4,19,ink);
    wheel(c,-34,-32,tractor?36:24);wheel(c,47,-21,23);
  }else if(id==='jump'||id==='tub'){
    const jump=id==='jump';
    for(const j of sides)pane(c,53*j-7,-39,14,38,slate,steel);
    pane(c,-75,-59,150,30,jump?scarlet:teal,cream);
    oval(c,0,-58,76,37,jump?slate:'#53d1f6',ink,4);
    oval(c,0,-58,65,28,null,cream,4);
    if(jump)line(c,[[-21,-53],[0,-72],[21,-53]],gold,6);
    else jewel(c,-26,-55,18,rose);
  }else if(id==='swing'){
    for(const j of sides)striped(c,[[j*61,-4],[j*50,-128]],11,scarlet,cream);
    striped(c,[[-72,-123],[72,-123]],11,teal,cream);
    for(const j of sides)line(c,[[j*36,-117],[j*27,-42]],ink,4);
    pane(c,-37,-43,74,13,gold,cream);
  }else if(id==='pump'){
    pane(c,-48,-110,94,105,scarlet,cream);
    pane(c,-33,-92,65,38,cream,gold);
    line(c,[[44,-82],[62,-82],[68,-18],[44,-22]],ink,6);
    jewel(c,0,-122,22,cyan);
  }else if(id==='trees'||id==='hedge'){
    if(id==='trees')fruitTree(c,'#376b37','#8abc42',scarlet);
    else for(const i of [-44,0,44])leaves(c,i,-45,35,43,'#458444','#89c845');
  }else{
    const logs=id==='logs';
    for(const [x,y] of [[-36,-34],[34,-34],[0,-90]]){
      oval(c,x,y,36,33,logs?copper:gold,ink,3.8);
      for(let r=9;r<33;r+=10)oval(c,x,y,r,r*.9,null,logs?peach:'#bb6d32',3);
    }
    if(!logs)line(c,[[-67,-28],[0,-114],[66,-28]],ink,3);
  }
}
function pine(c,x,y,h) {
  at(c,x,y,()=>{
    pane(c,-7,-61,14,61,copper,peach);
    for(let j=0;j<3;j++){
      const r=41-j*8;
      poly(c,[[-r,-35-j*35],[0,-102-j*26],[r,-35-j*35]],'#31615b',ink,3);
      line(c,[[-r,-35-j*35],[0,-49-j*35],[r,-35-j*35]],'#98cebe',6);
    }
  },h/155);
}
function castle(c,id) {
  if(id==='spire'){
    for(const j of sides) {
      stone(c,46*j-20,-66,40,58,'#443451','#726493');
      roof(c,46*j,-66,27,42,'#5d3274','#e88bde');
    }
    stone(c,-33,-114,66,108,'#473851','#9b8cb0');
    door(c,0,-4,gold,17,26);
    for(let i=0;i<8;i++)jewel(c,-49+i*14,-77,6,magicColors[i]);
    roof(c,0,-107,50,59,'#5c3273','#cb83f1');
    oval(c,0,-120,12,12,ink,gold,3);
    flare(c,0,-120,10,cyan);
    gem(c,0,-164,8,13,cyan);
  }else if(id==='frost'||id==='ice'||id==='lightning'){
    const col=id==='lightning'?'#ffeb5f':cyan;
    crag(c,0,-8,69,'#4e4c69','#657da4','#b1cee3');
    for(let j=-1;j<2;j++) at(c,j*44,-18,()=>{
      c.rotate(j*.31);
      gem(c,0,j===0?-69:-39,25,j===0?74:49,col);
    });
  }else if(id==='kiln'||id==='flame'){
    stone(c,-64,-101,128,95,'#54314a','#8e5e6f');
    door(c,0,-8,brass,33,41,true);
    for(let j=-1;j<=1;j++){
      const x=j*16;
      poly(c,[[x-11,-16],[x+2,j===0?-90:-57],[x+13,-16]],j===0?gold:'#f4573d','#cb4931');
    }
    glow(c,0,-27,54,'#ffc25195');pane(c,-74,-115,148,13,'#9c6054',gold);
    if(id==='kiln')pipe(c,24,-162,39,46,slate,steel);
  }else if(id==='cauldron'){
    for(const d of sides)oval(c,d*59,-64,21,21,null,ink,7);
    oval(c,0,-56,60,55,slate,ink,6);
    oval(c,0,-86,68,31,teal,ink,8);
    oval(c,0,-84,60,22,'#95e85c',mint,4);
    for(let i=-1;i<=1;i++)jewel(c,i*27,-113+i*21,10,mint);
    gem(c,0,-26,14,21,gold);
  }else if(id==='stream'){
    oval(c,0,-27,78,32,'#397aba','#87eaff',4);
    gem(c,0,-60,18,41,cyan);
    glow(c,0,-42,56,'#5bfbffaa');
  }else if(id==='elm'||id==='ash'||id==='pine'){
    for(let i=-1;i<=1;i++)pine(c,45*i,i*4-7,i===0?158:id==='pine'?94:81);
  }else if(id==='scribe'){
    planks(c,-70,-90,138,84,'#956242',gold);
    roof(c,0,-87,82,63,'#354d76',cyan);
    door(c,-19,-8,brass,20,27);
    windowPane(c,35,-46,true);
  }else {
    for(let j=-1;j<=1;j++)crag(c,47*j,-2,j===0?41:32,slate,'#776495','#c0a2ce');
    if(id==='earth')gem(c,0,-91,24,54,'#79da76');
    else for(const i of [-48,5])stone(c,i,i<0?-95:-62,42,i<0?92:58,slate,'#9891ab');
  }
}
function scroll(c,x,y,w,h,col=cream) {
  at(c,x,y,()=>{
    pane(c,-w/2,-h,w,h,col,white);
    for(let j=0;j<4;j++)rect(c,-w*.31,-h+9+7*j,w*(j===3?.34:.63),2,copper);
    for(const i of [-h,-4])floor(c,-w/2-3,i,w+6,5,gold);
    jewel(c,w*.21,-10,6,scarlet);
  });
}
function drape(c,x,y,r,tint) {
  at(c,x,y,()=>{
    floor(c,-24,-94,48,8,gold);
    poly(c,[[-18,-85],[18,-85],[18,-13],[0,2],[-18,-13]],tint,ink,3);
    line(c,[[-15,-19],[0,-8],[15,-19]],cream,3);
    gem(c,0,-49,10,18,gold);
  },r);
}
function dome(c,x,y,r) {
  at(c,x,y,()=>{
    oval(c,0,0,48,60,teal,ink,4);
    for(const j of [-35,0,35])line(c,[[j,0],[j*.85,-28],[0,-60]],gold,3);
    pane(c,-53,-7,106,13,brass,cream);
    gem(c,0,-62,8,15,gold);
  },r/50);
}
function capital(c,id) {
  if(id==='notice') {
    for(const d of sides) {
      pane(c,d*56-8,-101,16,98,copper,peach);
      drape(c,d*73,-27,.58,'#32428a');
    }
    planks(c,-69,-109,138,85,copper,peach);
    pane(c,-77,-124,154,17,'#375898',gold);
    gem(c,0,-121,17,29,gold);
    for(const j of [-1,0,1])at(c,j*39,-36,()=>{
      c.rotate(j*.11);scroll(c,0,0,32,j===0?49:60);
    });
    jewel(c,8,-40,14,scarlet);
    flare(c,8,-40,9,gold);
  } else if(id==='palace'||id==='library'||id==='watch'){
    const lib=id==='library';
    stone(c,-65,-96,130,92,'#af675b','#e6c19a');
    dome(c,0,-92,lib?36:57);
    for(const d of sides) {
      if(lib) {
        stone(c,d*51-17,-116,34,104,'#995249','#ddae82');
        roof(c,d*51,-113,23,41,teal,mint);
      }
      drape(c,47*d,-22,.72,d===1?'#363e75':'#ba374c');
    }
    door(c,0,-3,brass,24,48,true);
    if(id==='watch')flag(c,0,-144,scarlet);
  }else if(id==='silks'||id==='inn'||id==='potions'){
    const tint=id==='inn'?'#6c467c':id==='potions'?teal:scarlet;
    planks(c,-61,-104,122,98,'#67353b',peach);
    for(let i=0;i<7;i++){
      const col=i%2?tint:cream,x=-74+21*i;
      pane(c,x,-118,21,37,col,white);
      oval(c,x+10,-81,11,9,col,ink,2);
    }
    pane(c,-75,-29,150,24,brass,gold);
    for(const i of [-1,0,1]){
      const x=i*36;
      if(id==='inn')barrel(c,x,-33,14,34,brass,peach);
      else if(id==='potions') {
        pane(c,x-4,-67,8,16,mint,cream);
        jewel(c,x,-46,14,[cyan,rose,gold][i+1]);
      }else pane(c,x-11,-62,20,32,[rose,teal,gold][i+1],white);
    }
  }else if(id==='helm'||id==='shield'){
    pane(c,-65,-23,130,22,brass,gold);
    oval(c,0,-70,53,55,slate,gold,5);
    if(id==='helm'){
      pane(c,-54,-76,108,14,brass,gold);
      rect(c,-36,-52,72,9,ink);
      rect(c,-4,-54,8,34,gold);
      poly(c,[[-11,-122],[-5,-140],[29,-144],[42,-132],[12,-129],[7,-121]],scarlet,ink,3);
    }else gem(c,0,-73,28,40,cyan);
  }else if(id==='well'){
    barrel(c,0,-5,65,58,'#ad796a',cream);
    oval(c,0,-59,52,15,'#57cedb');
    for(const i of [-1,1])pane(c,i*48-6,-109,12,59,copper,gold);
    roof(c,0,-107,73,35,teal,mint);
  }else if(id==='bay'){
    fruitTree(c,leaf,'#9cce52',gold);
  }else if(id==='anvil'){
    planks(c,-39,-51,78,49,copper,peach);
    poly(c,[[-60,-102],[79,-102],[71,-77],[33,-67],[28,-49],[-27,-49],[-36,-76],[-74,-92]],slate,ink,5);
    rect(c,-61,-101,135,6,steel);
  }else{
    for(let i=-1;i<=1;i++){
      pane(c,i*45-20,-98+i*6,38,94-i*6,[teal,copper,scarlet][i+1],gold);
      for(let j=0;j<3;j++)rect(c,i*45-12,-79+j*21,23,5,cream);
    }
  }
}

function pasture(c,id) {
  if(id==='prism'){
    for(let i=0;i<3;i++)pane(c,-70+13*i,-17-i*13,140-i*26,13,'#5e8395','#cedaba');
    for(const j of sides) {
      poly(c,[[j*23,-34],[j*54,-101],[j*68,-105],[j*59,-52],[j*39,-24]],slate,ink,4);
      line(c,[[j*26,-29],[j*56,-86]],cyan,4);
    }
    glow(c,0,-94,79,'#55ffffa0');
    gem(c,0,-94,31,73,'#28b6e4');
    gem(c,0,-88,15,37,cyan);
    for(const j of sides)gem(c,j*43,-130,7,12,mint);
    blades(c,-57,-1,22,leaf,ink);
  } else if(id==='arches'){
    for(const x of [-39,39]){
      for(let j=0;j<2;j++){
        c.beginPath();c.arc(x,-70,38,Math.PI,TAU);
        c.strokeStyle=j?'#baad90':ink;c.lineWidth=j?19:25;c.stroke();
      }
    }
    for(const x of [-74,0,74]){
      stone(c,x-12,-78,24,76,'#7c715e','#d1c5a1');
      pane(c,x-14,-84,28,12,'#b4ac87','#ffe490');
    }
    for(const x of [-39,39]){
      pane(c,x-8,-128,16,24,'#baa577',cream);
      blades(c,x-9,-114,21,leaf,ink);
    }
    for(const x of [51,-43])crag(c,x,-3,19,'#777466','#a9a889','#d1dba0');
  } else if(id==='windmill'){
    poly(c,[[-45,-2],[-28,-93],[28,-93],[46,-2]],'#dcac75',ink,4);
    roof(c,0,-86,46,43,'#a13e31','#e26737');
    door(c,0,-4,brass,13,22);
    for(let i=0;i<4;i++)at(c,0,-91,()=>{
      c.rotate(i*TAU/4+.48);
      pane(c,-4,-74,8,74,brass,gold);
      pane(c,3,-74,20,47,cream,gold);
      for(let j=0;j<3;j++)rect(c,3,-66+j*14,20,3,copper);
    });
    jewel(c,0,-91,12,gold);
  }else if(id==='cherry'||id==='oak'||id==='fruit'){
    fruitTree(c,leaf,id==='cherry'?'#ff9b9f':'#9db835',id==='fruit'?scarlet:gold);
  }else if(id==='cypress'||id==='pine'){
    pine(c,-32,-6,121);pine(c,23,-6,157);
  }else if(id==='camp'){
    poly(c,[[-78,-6],[-15,-120],[36,-120],[78,-6]],'#aa583a',ink,4);
    poly(c,[[-78,-6],[-15,-120],[38,-6]],cream,ink,4);
    poly(c,[[-57,-7],[-15,-100],[15,-7]],ink,ink);
    for(const i of [-1,1])line(c,[[-15,-120],[i*55-14,-8]],brass,5);
    flag(c,-14,-115,teal); box(c,49,-2,brass,cream);
  }else if(id==='stove'){
    for(let i=0;i<7;i++)crag(c,55*Math.cos(i*TAU/7),-20+14*Math.sin(i*TAU/7),19,slate,'#756966','#bead98');
    for(let j=-1;j<2;j++) {
      const x=j*22;
      poly(c,[[x-17,-30],[x,j===0?-108:-64],[x+21,-27]],'#ff6c30','#9f3722',3);
      poly(c,[[x-6,-30],[x,-60],[x+15,-26]],gold,null);
    }
    glow(c,0,-61,64,'#ffb3007c');
  }else if(id==='trough'||id==='bed'){
    planks(c,-75,-64,150,60,brass,peach);
    pane(c,-72,-84,144,36,id==='bed'?'#6c4a24':'#45cee6',mint);
    for(let j=-1;j<=1;j++){
      if(id==='bed')blades(c,j*44,-60,44,'#88bd40',ink);
      else oval(c,j*42,-63,14,5,null,white,2);
    }
  }else {
    for(let i=-1;i<=1;i++) {
      crag(c,i*43,-4,i===0?59:33,'#767263','#aca48f','#e3d6af');
      if(id!=='stone')blades(c,42*i,-9,34,'#8dc440',ink);
      if(id==='bush')bloom(c,42*i,-46,17,cream,gold);
    }
  }
}

function fileCard(c,x,y,angle) {
  at(c,x,y,()=>{
    c.rotate(angle);pane(c,-14,-22,28,44,cream,white);
    for(let i=0;i<4;i++)rect(c,-10,-14+i*6,17-i%2*4,2,copper);
    jewel(c,0,-20,3,rose);
  });
}
function office(c,id) {
  if(id==='blinds'){
    pane(c,-77,-141,154,136,copper,peach);
    floor(c,-69,-135,138,124,'#444879');
    oval(c,26,-99,22,22,cream);
    for(let j=0;j<10;j++){
      const h=26+(j*13%65);
      rect(c,-67+j*14,-h-12,13,h,ink);
      for(let i=0;i<h/9-1;i++)rect(c,-65+j*14,-h-8+i*9,8,4,i%2?gold:teal);
    }
    for(const x of [-24,24])pane(c,x-2,-131,5,121,copper,peach);
    for(let j=0;j<7;j++){
      const h=-133+j*12;
      poly(c,[[-70,h],[70,h-4],[70,h+2],[-70,h+8]],j===6?'#935338':'#d18a4d',ink,2);
      line(c,[[-69,h],[67,h-4]],gold,2);
    }
    line(c,[[52,-134],[52,-35]],cream,2);jewel(c,52,-35,5,gold);
    pane(c,-84,-16,168,12,brass,cream);
  }else if(id==='phone'){
    poly(c,[[-72,-8],[-44,-98],[40,-98],[72,-8]],'#318066',ink,5);
    pane(c,-76,-13,152,11,'#327354',mint);
    for(let i=0;i<8;i++)oval(c,-60,-20-i*10,8,10,null,ink,4);
    oval(c,0,-47,36,32,'#d7c18d',ink,4);
    for(let i=0;i<10;i++)oval(c,26*Math.cos(i*TAU/10),-47+22*Math.sin(i*TAU/10),5,5,ink);
    jewel(c,0,-47,11,cream);
    striped(c,[[-66,-89],[-58,-112],[-29,-123],[37,-123],[57,-113],[64,-89]],22,'#15584e',mint);
    for(const x of [-61,61])pane(c,x-18,-98,36,18,'#23695c',mint);
  }else if(id==='files'){
    for(const d of sides)pane(c,d*56-6,-97,12,97,copper,peach);
    pane(c,-78,-135,156,117,'#ba814e',peach);
    for(const [x,y,a] of [[-51,-88,.12],[4,-105,-.2],[42,-62,.17],[-14,-54,-.22]])fileCard(c,x,y,a);
    line(c,[[-51,-108],[4,-125],[42,-82],[-14,-74],[-51,-108],[42,-82]],'#c62538',3.3);
    flare(c,58,-117,9,gold);
  }else if(id==='safe'){
    pane(c,-59,-135,118,132,slate,steel);
    pane(c,-48,-123,96,109,'#535062',steel);
    for(const y of [-104,-43])pane(c,43,y,16,26,steel,cream);
    wheel(c,0,-76,32);
    line(c,[[0,-52],[0,-97]],cream,5);line(c,[[-22,-75],[22,-75]],cream,5);
  }else if(id==='books'||id==='drawer'){
    pane(c,-69,-141,138,135,copper,peach);
    for(let j=1;j<=3;j++) {
      const y=-j*43;
      pane(c,-59,y,118,32,id==='books'?ink:'#966142','#da9a53');
      if(id==='books')for(let i=0;i<6;i++)pane(c,-53+18*i,y+4,15,26,[scarlet,leaf,'#695488'][i%3],gold);
      else pane(c,-17,y+8,34,8,gold,cream);
    }
  }else if(id==='journal'||id==='page'){
    for(let i=0;i<3;i++) {
      const y=-12-12*i;
      pane(c,-73,y-28,146,34,cream,white);
      rect(c,-70,y-6,139,3,'#977448');
    }
    fileCard(c,0,-88,.16);
    if(id==='journal')pane(c,-55,-87,106,26,slate,cream);
  }else if(id==='type'){
    pane(c,-43,-128,86,67,cream,white);
    for(let j=0;j<7;j++)rect(c,-35,-120+j*7,41+j%3*8,3,ink);
    pane(c,-74,-74,148,69,slate,steel);
    pane(c,-78,-83,156,11,ink,steel);
    for(let j=0;j<3;j++)for(let i=0;i<8;i++)oval(c,-54+i*15,-57+13*j,6,5,cream,ink,2);
    pane(c,-36,-22,72,8,cream,white);
  }else if(id==='couch'){
    pane(c,-70,-105,140,98,'#75412e',peach);
    for(const d of sides){
      pane(c,29*d-29,-54,58,35,brass,peach);
      pane(c,d*69-11,-72,22,66,'#804532',peach);
      for(let i=1;i<4;i++)jewel(c,d*16*i,-82,4,brass);
    }
  }else if(id==='plates'){
    for(let i=-1;i<=1;i++) {
      pane(c,i*43-31,-65+i*10,62,48,steel,white);
      for(let j=0;j<3;j++)rect(c,i*43-19+15*j,-56+i*10,6,22,ink);
    }
  }else {
    oval(c,0,-14,54,13,slate,ink,4);
    striped(c,[[0,-16],[-26,-68],[0,-118]],13,brass,cream);
    poly(c,[[-56,-82],[-24,-137],[31,-137],[63,-82]],id==='lamp'?teal:scarlet,ink,4);
    oval(c,4,-83,59,13,gold,ink,3);glow(c,5,-72,55,'#ffeb8873');
  }
}

function airscrew(c,x,y,r) {
  at(c,x,y,()=>{
    c.rotate(.42);
    for(const d of sides)oval(c,0,d*r*.5,r*.18,r*.53,peach,ink,3);
    jewel(c,0,0,r*.26,brass);
  });
}
function zeppelin(c,id) {
  if(id==='dirigible'){
    for(const x of [-38,38])line(c,[[x,-80],[x*.5,-28]],ink,3);
    pane(c,-34,-43,68,31,brass,peach);
    for(const x of [-24,-8,8,24])oval(c,x,-29,6,7,teal,ink,2);
    for(const d of sides)poly(c,[[-44,-97],[-79,-97+d*55],[-55,-97+d*54],[-21,-97]],scarlet,ink,3);
    oval(c,1,-101,76,45,cream,ink,4);
    oval(c,0,-95,75,31,'#e29447');
    oval(c,0,-95,75,18,'#e65336');
    line(c,[[-67,-96],[68,-96]],cream,4);
    for(const x of [-40,0,40]){
      const r=x===0?43:37;
      oval(c,x,-101,10,r,null,ink,2);
      oval(c,x,-101,8,r,null,brass,2);
    }
    jewel(c,71,-102,11,gold);
    airscrew(c,-55,-29,24);
  }else if(id==='plane'){
    poly(c,[[-74,-54],[-41,-54],[-12,-41],[65,-41],[74,-25],[43,-16],[-41,-18]],scarlet,ink,4);
    for(const x of [-33,0,33])line(c,[[x,-46],[x,-102]],ink,7);
    for(const y of [-104,-52])pane(c,-73,y,139,13,gold,cream);
    pane(c,-26,-68,58,38,scarlet,cream);
    for(const x of [-26,21])wheel(c,x,-11,11);
    airscrew(c,63,-55,45);
  }else if(id==='mooring'||id==='turbine'||id==='winder'){
    const mast=id==='mooring';
    pipe(c,-31,-126,62,120,teal,mint);
    pane(c,-56,-34,112,29,copper,peach);
    cog(c,0,-91,47,brass,teal);
    if(mast){
      for(const d of sides)striped(c,[[0,-142],[d*50,-143],[d*50,-169]],12,'#ec8041',gold);
      jewel(c,0,-142,18,cyan);
    }else if(id==='winder'){
      for(let i=0;i<5;i++)pane(c,-47,-94+10*i,94,8,peach,cream);
    }else airscrew(c,0,-86,73);
  }else if(id==='dock'||id==='customs'||id==='ticket'){
    const f=id==='customs';
    planks(c,-67,-82,134,76,'#a8583a','#d88742');
    roof(c,0,-83,79,51,f?teal:scarlet,cream);
    if(f)flag(c,0,-130,scarlet);
    for(const x of [-44,44])windowPane(c,x,-35,id!=='dock');
    door(c,0,-5,brass,15,29);
    jewel(c,0,-97,13,f?gold:cyan);
  }else if(id==='sprig'||id==='tree'){
    fruitTree(c,leaf,'#a8cd62',gold);
  }else if(id==='buoy'||id==='sail'){
    pane(c,-62,-25,124,23,teal,cream);
    pipe(c,-7,-150,14,125,brass,gold);
    if(id==='buoy') {
      jewel(c,0,-94,44,rose);
      pane(c,-44,-103,88,17,cream,white);
    }else {
      poly(c,[[5,-149],[64,-52],[5,-52]],cream,ink,5);
      poly(c,[[-7,-109],[-63,-46],[-7,-46]],scarlet,ink,5);
    }
  }else if(id==='drums'){
    for(let j=-1;j<=1;j++)barrel(c,j*53,-8,22,j===0?98:69,teal,cream);
  }else{
    for(const [x,y] of [[0,-63],[-37,-2],[37,-2]]) {
      if(id==='boxes')box(c,x,y,brass,peach);
      else {
        pane(c,x-12,y-51,24,19,ink,gold);
        pane(c,x-32,y-41,64,41,copper,brass);
        for(const d of sides)rect(c,x+17*d,y-40,5,37,cream);
      }
    }
  }
}
function toadstool(c,x,y,scale,col) {
  at(c,x,y,()=>{
    poly(c,[[-23,0],[-13,-49],[-21,-103],[23,-105],[15,-57],[27,-5],[13,1]],cream,ink,4);
    line(c,[[-10,-10],[-3,-50],[-10,-94]],'#fbaa65',7);
    oval(c,0,-88,66,21,'#c16b57',ink,5);
    for(let i=-4;i<=4;i++)line(c,[[0,-79],[i*13,-95]],cream,3);
    poly(c,[[-74,-92],[-63,-126],[-37,-154],[1,-167],[40,-159],[64,-130],[76,-97],[62,-82],[25,-81],[-18,-93],[-61,-81]],col,ink,5);
    line(c,[[-57,-126],[-32,-150],[0,-160],[37,-152]],'#ffedbc8c',5);
    for(const [u,v,r] of [[-46,-108,13],[-17,-140,12],[23,-116,19],[51,-134,6],[-11,-108,6],[9,-149,6]])oval(c,u,v,r,r*.79,cream,ink,2);
    blades(c,26,-3,22,'#6cc455',ink);
  },scale);
}
function spores(c,id) {
  if(id==='cap'||id==='bell'){
    toadstool(c,0,-6,1,id==='cap'?'#fa457e':'#feb340');
    for(const j of sides)toadstool(c,j*54,-2,.34,j===1?'#47bcac':'#884feb');
  }else if(id==='orchard'||id==='flock'){
    for(const [x,y,s,col] of [[0,-38,.73,'#f59631'],[-49,-5,.56,'#48bec1'],[41,-3,.55,'#a94ee5']])toadstool(c,x,y,s,id==='flock'?rose:col);
  }else if(id==='cave'){
    crag(c,0,-4,76,'#544260','#976387','#ce8bb5');
    door(c,0,-3,'#d99b59',27,39,true);
    toadstool(c,36,-71,.48,rose);
    blades(c,-45,-6,48,'#62b357',ink);
  }else if(id==='root'||id==='shelf'){
    trunk(c,0,-2,'#73364a','#cd6736');
    leaves(c,0,-112,71,41,'#147969','#56af67');
    for(const x of sides)toadstool(c,x*51,-18,.41,id==='shelf'?'#f65e5c':'#bc77e0');
  }else if(id==='pond'||id==='nest'){
    const pond=id==='pond';
    oval(c,0,-43,77,41,pond?'#2d7b97':copper,ink,3);
    oval(c,0,-41,60,32,pond?'#45c5bc':brass,cream,4);
    if(pond)bloom(c,14,-48,32,rose,cream);
    else for(const i of [-39,36,-4])jewel(c,i,-51+i*.21,24,cream);
  }else if(id==='cross'){
    pane(c,-11,-119,22,117,brass,peach);
    poly(c,[[-69,-100],[32,-100],[75,-72],[32,-46],[-69,-46]],brass,ink,4);
    line(c,[[-51,-76],[34,-76],[18,-88]],cream,7);
    line(c,[[34,-76],[18,-61]],cream,7);
  }else{
    for(const j of [-44,0,44]) {
      blades(c,j,-8,j===0?98:53,leaf,ink);
      if(id!=='fern')bloom(c,j,j===0?-110:-73,j===0?37:30,id==='bulb'?rose:gold,cream);
    }
  }
}

const artists={
  [kuvaq]:salvage,[titan]:jungle,[goat]:farm,[mages]:castle,[guild]:capital,
  [hills]:pasture,[desk]:office,[sky]:zeppelin,[caps]:spores
};
function threshold(c,world,open) {
  const [,face,edge,road,light,trim]=palettes[world],tint=open?trim:scarlet;
  for(const s of sides){
    const x=s*65;
    pane(c,x-14,-70,28,66,edge,light);
    pane(c,x-19,-25,38,21,road,light);
    if(world===kuvaq)cog(c,x,-72,22,brass,ink);
    else if(world===titan)terminal(c,x-16,-85,32,31);
    else if(world===goat)poly(c,[[x-24,-54],[x,-107],[x+24,-54]],'#f07234',ink,4);
    else if(world===mages)gem(c,x,-72,20,37,'#a99dff');
    else if(world===guild)lozenge(c,x,-71,24,31,gold);
    else if(world===hills)blades(c,x,-67,39,leaf,ink);
    else if(world===desk)pane(c,x-23,-77,46,22,brass,gold);
    else if(world===sky)airscrew(c,x,-69,28);
    else bloom(c,x,-70,27,rose,gold);
    jewel(c,x,-57,10,tint);
    if(open)line(c,[[x,-43],[x,-30]],trim,6);
  }
  if(open){
    for(const y of [-27,-9])line(c,[[-32,y],[0,y-11],[32,y]],trim,6);
  }else{
    pane(c,-57,-54,114,31,face,light);
    for(let i=-54;i<=28;i+=24)line(c,[[i,-28],[i+17,-48]],edge,11);
    jewel(c,0,-40,21,tint);
    rect(c,-12,-43,24,7,white);
  }
}
function paint(c,b,world){
  c.lineJoin='round';
  c.scale(b.w/160,b.id==='pass'?1:Math.min(1.29,b.h/120));
  oval(c,0,-7,79,14,'#170e2f5c');
  if(b.id==='pass')threshold(c,world,b.opened);
  else artists[world](c,b.id);
}

const layers=new WeakMap();
function prop(c,room,b,time,{player}={}) {
  const world=room.universe,base=b.y+b.h/2,center=Math.ceil(b.w/2)+65;
  c.save();
  c.translate(b.x,base+FOOT);
  if(player&&player.y<base&&player.y>base-252&&Math.abs(player.x-b.x)<=b.w/2+17)c.globalAlpha*=.39;
  if(player&&c.canvas?.ownerDocument) {
    let store=layers.get(c);
    if(store?.world!==world){store={world,tiles:new Map()};layers.set(c,store);}
    const key=b.id+(b.opened?'-open':'');
    let tile=store.tiles.get(key);
    if(!tile){
      tile=c.canvas.ownerDocument.createElement('canvas');
      tile.width=2*center;tile.height=342;
      const brush=tile.getContext('2d');
      brush.translate(center,297);paint(brush,b,world);
      store.tiles.set(key,tile);
    }
    c.drawImage(tile,-center,-297);
  }else paint(c,b,world);
  c.restore();
}

function air(c,room,layout,time,{reducedMotion=false}={}){
  const world=room.universe,t=reducedMotion?0:time;
  c.save();
  c.translate(0,FOOT);
  for(let i=0;i<38;i++){
    const a=1.36*i+t*.7, wave=Math.sin(a);
    const x=65+i*193%1630+22*wave,y=1010-(i*87+t*(18+i%4*6))%930,r=5+3*Math.cos(a);
    if(world===kuvaq)line(c,[[x,y],[x+3+wave*4,y-r*1.6]],'#ffdd7ea0',2);
    else if(world===titan){
      oval(c,x,y,2,2,cyan);
      oval(c,x,y,r,r,'#6bf9e331');
    }else if(world===goat)lozenge(c,x,1100-y,r,3,'#e7eb79b0',null);
    else if(world===mages){
      const orbit=71+13*i;
      flare(c,840+Math.cos(a)*orbit*1.5,554+Math.sin(a)*orbit*.78,r,magicColors[i%8]);
    }else if(world===guild)flare(c,x,y,r,'#fff9bcd9');
    else if(world===hills){
      line(c,[[x-4,y+r],[x,y]],'#fcffb598',2);
      oval(c,x,y,4,3,'#fffae8ae');
    }else if(world===desk)rect(c,x,y,2+r*.46,3,'#ffe69385');
    else if(world===sky){
      const dx=70+(i*279+t*(32+i%5*21))%1560,dy=60+i*113%930;
      line(c,[[dx,dy],[dx+12*r,dy]],'#f8ffff71',2);
    }else{
      oval(c,x,y,r,r,'#ffe79947','#fffbb0bd',1.8);
      oval(c,x-r*.28,y-r*.27,1.3,1.3,white);
    }
  }
  c.restore();
}

const district=(plan,brief,sprites)=>({plan,ground,air,prop,sprites,brief});
export default {
  [kuvaq]:district(scrap,
    'Kuvaq en couches de rebut sur les cratères rouges. Suivre la tôle à rivets du dépôt, remonter par les convoyeurs obliques puis reconnaître la butte à sa trappe turquoise entre la grue et la cahute.',{
    heap:'Butte aux six engrenages. Entasser des tôles cuivre, un vieux fût et des tuyaux en déséquilibre. Une trappe ronde à verre bleu occupe la plus grosse couronne dorée.',
    winch:'Grue de tri. Potence ocre contreventée, poulie dentée et électroaimant rouge suspendu par deux filins noirs. Deux étincelles bleues sous le sabot.',
    tin:'Cabane en bidons. Cannelures turquoise, porte bombée cerclée de fer et fenêtre jaune sous une plaque de rouille penchée.',
    pass:'Verrou du ferrailleur. Potelets à roues dentées, fléau rayé et disque rouge en travers si fermé. À découvert, garder deux flèches turquoise entre les potelets.',
    pipe:'Trois conduites. Empiler du cuivre autour du conduit vert, brider les longueurs et ouvrir trois gueules de fonte à droite.',
    axles:'Peigne de transmission. Trois axes de récupération de hauteurs décroissantes sur roues dentées couleur miel et vert-de-gris.',
    reels:'Dévidoir double. Deux bobines noires à moyeu gris sur un berceau très bas, reflets froids sur les arêtes du métal.',
    kettle:'Bouilloire de fortune. Ventre turquoise bosselé, couvercle de laiton, anse noire à droite et bec coudé très haut à gauche.',
    stove:'Poêle de récupération. Marmite rousse transformée en foyer, barreaux orange vif et départ de conduit décentré.',
    den:'Atelier des assembleurs. Baraque basse en tôle cuivre, bandeau de trois vitres et auvent turquoise retenu par un pignon.',
    silo:'Cuve verticale. Grand fût vert à cerclage pâle, vanne dentée dorée en haut à droite et évents noirs à la base.',
    mill:'Broyeur à sec. Pignons massifs de couleurs dépareillées sous un satellite doré, sur bâti en fonte bleutée.',
    nuts:'Caisse de pignons. Caisse rousse à renfort diagonal avec pièces turquoise et bronze éparpillées devant les angles.',
    wheels:'Cimetière de pneus. Trois roues en triangle, une jante verte perchée et deux engrenages bas mordant le caoutchouc.',
    tank:'Collecteur du sud. Réservoir de cuivre trapu, large ellipse sombre au sommet et crépine verticale au pied.'
  }),
  [titan]:district(memory,
    'Jungle de Titan en contrebas des caillebotis de recherche. Les bandes cyan serpentent entre capteurs et plantes géantes. Viser le cristal en suspension, puis longer les lianes pour contourner le sas.',{
    memory:'Projecteur de mémoire. Cristal cyan en lévitation dans cinq ellipses fines. Deux montants fuselés encadrent une console sombre à quatre lignes lumineuses.',
    canopy:'Canopée de Titan. Houppier étagé en cinq lobes, vrilles noueuses et petites fleurs roses devant un tronc bifide aux arêtes cuivrées.',
    helix:'Grande hélice mauve. Trois fleurs violettes sur tiges articulées en gradins, étamines jaunes et longues feuilles sombres au sol.',
    pass:'Sas de quarantaine. Deux consoles d’acier, plaque rayée à témoin rouge quand elle bloque le pont. Montrer les chevrons cyan et les deux montants quand le pont est libre.',
    roots:'Racines fendues. Tronc en éventail barré de lianes coudées, pierre verte coincée dans la fourche au ras des fougères.',
    spring:'Résurgence. Vasque bleu pétrole à quatre ronds de surface, deux éventails de feuilles aux pointes presque noires.',
    tools:'Valise de diagnostic. Boîtier bleu acier très large, écran en retrait à gauche et molette circulaire sombre à droite.',
    fans:'Éventail de fougères. Feuilles en lances vert pomme au centre, deux petites rosettes vert sapin aux extrémités.',
    beacon:'Balise de repérage. Colonne industrielle aux manchons bleus, trois chevrons ivoire sur fond lie-de-vin et voyant rubis.',
    tube:'Tube de stase. Boîtier d’acier à quatre brides sur une verrière turquoise avec puissance cyan au centre. Pousse sauvage à droite.',
    vines:'Buisson de lianes. Tiges vertes brisées à mi-hauteur, coiffées de petites palmes triangulaires sur un tapis de grandes frondes.',
    orchid:'Orchidées du marais. Fleurs carmin à cœur jaune groupées autour d’une corolle plus large. Base de feuilles vert bouteille.',
    capsule:'Capsule au repos. Bulle de verre bleu-vert à reflet menthe enchâssée dans un support rectangulaire à vérins latéraux.',
    sprout:'Jeunes frondes. Tiges minces aux arêtes claires entre deux masses de feuillage dans des tons allant du pin au citron.'
  }),
  [goat]:district(suburb,
    'San Angora entre grange et supérette. La nationale décrit un anneau écrasé à deux îlots gazonnés sous la tour à cornes. Traverser par la médiane ou rejoindre les bottes de foin par le chemin de ferme.',{
    belfry:'Tour du toboggan. Tour carrée à petites pierres et toiture rouge coiffée de deux cornes. Un toboggan écarlate dévale depuis son flanc gauche et tourne devant la porte.',
    barn:'Grange à double battant. Pignons bruns bordés de crème, oculus sous faîte et deux grandes écharpes blanches croisées sur le bois rouge.',
    shop:'Supérette. Vitrine bleutée divisée en carreaux et store à raies jaunes et rouges. Enseigne ronde rouge à rectangle blanc.',
    pass:'Barrage routier. Coiffer deux socles d’un cône orange chaque fois. Barre oblique bicolore et signal rouge en position fermée, chevrons orange au sol en position libre.',
    hedge:'Haie de lotissement. Trois buissons arrondis accolés, ombrer les lobes sous un sommet fraîchement taillé couleur anis.',
    pump:'Pompe de station. Borne de métal verni rouge, plaque de compteur crème, globule bleu et tuyau noir replié à droite.',
    hay:'Balles de foin. Trois rouleaux paille sanglés en triangle, faces dorées gravées de cercles bruns et ombre aux contacts.',
    logs:'Réserve de bois. Empilement en pyramide de trois billes fraîchement coupées. Dessiner les anneaux clairs sur le cœur roux.',
    hayrick:'Meule de talus. Petit tas de bottes rondes aux stries ambrées. Une sangle sombre suit les pans de la meule.',
    swing:'Balançoire. Portique rouge évasé à traverse turquoise, longues suspentes noires divergentes et assise jaune.',
    tub:'Piscine du jardin. Cuve hors sol turquoise sur pieds courts, ligne de flottaison ivoire et ballon rose excentré.',
    tractor:'Tracteur de ferme. Capot rouge à grille ajourée, volant haut, gros pneu arrière et petite roue avant au moyeu d’acier.',
    jump:'Trampoline. Toile anthracite en ellipse à bord crème, chevron jaune et cadre rouge sur deux pieds de métal.',
    mower:'Tondeuse. Capot vert rainuré, levier noir coudé et deux roues crantées presque égales sous le châssis.',
    trees:'Pommier de clôture. Petit arbre fruitier en trois volumes ronds vert tendre sur branches brunes, pommettes rouges brillantes.'
  }),
  [mages]:district(runes,
    'Cour d’Aldrheim en dalles violettes. Huit pierres de couleur s’inscrivent dans la roue sous les trois flèches des magiciens. Les allées du feu et de la glace rejoignent le détour nord.',{
    spire:'Tour des magiciens. Trois toits violets aigus sur maçonnerie mauve. Frise de huit orbes, oculus étoilé et pointe de cristal cyan.',
    frost:'Bastion du gel. Triptyque de pointes translucides couleur glacier émergeant d’un rocher bleu, la plus haute au centre.',
    kiln:'Fourneau. Cheminée d’acier déportée, linteau de cuivre et grandes flammes dans une voûte grillagée.',
    pass:'Sceau de la cour. Bornes coiffées de cristaux mauves. Intercaler une traverse rayée rouge si fermé ou des chevrons de glace si ouvert.',
    elm:'Bosquet du couchant. Grand résineux triangulaire et deux rejets, trois rangs de branches au liseré givré.',
    flame:'Autel du feu. Trois langues orange et or derrière la grille en plein cintre sous une tablette rouge.',
    ice:'Éclats du nord. Deux petits cristaux divergents autour d’une longue lame turquoise sur socle de schiste.',
    earth:'Géode de terre. Trois blocs violets irréguliers fendus par un losange d’émeraude à facettes.',
    lightning:'Autel de foudre. Trois lames de soufre jaune vif aux bords blancs jaillissent du granit froid.',
    ash:'Bois de la forge. Trois pointes de sapins à rameaux émeraude foncé ourlés de menthe sur troncs cuivrés.',
    cauldron:'Marmite à deux anses. Fonte bleue sertie d’or, bain vert acide et trois bulles suspendues.',
    stream:'Source magique. Cristal d’eau dressé au milieu d’un bassin ovale bleu roi serti de glace.',
    scribe:'Loge du scribe. Haut pignon indigo à rive cyan, murs de planches, porte ronde et fenêtre éclairée.',
    pine:'Sapinière. Cime centrale haute et rideaux latéraux de branches bleutées en trois étages.',
    ruin:'Mur écroulé. Deux pans inégaux de blocs lilas émergent de gravats pourpres aux arêtes brisées.'
  }),
  [guild]:district(imperial,
    'À Centralis, les tapis carmin traversent le parvis impérial à losanges. Les deux étoiles brodées guident vers le panneau des quêtes, entre le dôme du palais et les tours de la bibliothèque.',{
    notice:'Rendez-vous de la guilde. Large panneau en bois cerclé d’or, parchemins inclinés à sceaux rouges, médaillon étoilé et diamant sommital.',
    palace:'Palais impérial. Dôme turquoise nervuré d’or, grande herse cintrée, bannières rouges et bleues frappées de joyaux.',
    library:'Bibliothèque. Tours jumelles aux toits de jade autour d’une grande porte à barreaux et de deux tentures.',
    pass:'Barrage du palais. Bornes à losanges d’or. Déployer la barre à sceau rouge si fermé, laisser deux flèches turquoise si ouvert.',
    silks:'Drapier. Comptoir de bois sous une toile rouge et crème festonnée. Coupons colorés en devanture.',
    books:'Grimoires. Trois dos de cuir vert, brun et rouge surmontés de filets dorés et de cartouches crème.',
    stall:'Comptoir des actes. Trois reliures dressées de taille décroissante avec bandes claires sur les nerfs.',
    shield:'Écu impérial. Disque d’acier bleui à listel doré portant une grande gemme turquoise sur piédestal.',
    watch:'Guet. Dôme à fanion rouge, tentures et grille de fer sur une tour étroite de pierre blonde.',
    anvil:'Enclume. Longue table d’acier à deux pointes, arête argentée et billot de bois brun.',
    helm:'Heaume. Casque rond à barre nasale dorée, fente noire et petit plumet rouge sur socle.',
    inn:'Auberge. Store rayé prune et vanille à festons, alignement de petits tonneaux sur le bar.',
    bay:'Laurier impérial. Couronne en boules vertes sur tronc ramifié parsemée de fruits dorés.',
    well:'Puits. Eau bleue dans une margelle ocre, deux montants de bois supportant un toit de jade.',
    potions:'Échoppe de potions. Flacons colorés sur comptoir sous un auvent à bandes crème et turquoise.'
  }),
  [hills]:district(prairie,
    'Prairie du départ traversée par un torrent en diagonale. Les sentiers de terre blonde relient les arches ruinées au moulin. La balise sert de repère depuis le feu du bivouac.',{
    prism:'Balise de départ. Haut losange bleu flottant entre deux montants de pierre noire veinés de cyan, éclats blancs aux épaules.',
    arches:'Aqueduc ruiné. Deux arcs de calcaire sur trois piliers à chapiteaux envahis de pousses, blocs tombés dans les ouvertures.',
    windmill:'Moulin. Fût ocre percé d’une porte ronde, toit rouge et quatre ailes de bois tendues de toile blonde.',
    pass:'Clôture des prés. Montants couverts d’herbes pointues. Barre rayée à disque rouge si fermé, deux chevrons d’eau si ouvert.',
    cherry:'Arbre rose. Branches basses porteuses de trois nuées de pétales saumon, petites baies couleur miel.',
    oak:'Chêne. Tronc fourchu de terre rouge sous un large feuillage olive ponctué de fruits jaunes.',
    stone:'Éboulis. Trois rocs à pans irréguliers, face ombrée gris ardoise et sommet clair.',
    moss:'Pierres moussues. Éclats de roches grises frontales colonisées par des herbes jaune-vert.',
    cypress:'Résineux du plateau. Étager des pointes vert sombre aux revers argentés sur un tronc brun.',
    camp:'Bivouac. Tente triangulaire en toile écrue à entrée sombre. Fanion turquoise, caisse et haubans ocre.',
    trough:'Abreuvoir. Bac de bois haut aux planches dorées rempli d’eau turquoise à reflets menthe.',
    fruit:'Arbre fruitier. Baies écarlates en relief sur trois boules de feuillage clair et branches en fourche.',
    bed:'Carré de semis. Trois bouquets de feuilles pointues sur terre noire dans un bac de planches.',
    bush:'Fleurs des prés. Corolles blanches à cœur jaune entre des blocs gris et de hautes herbes.',
    stove:'Foyer du camp. Cercle de sept pierres brunes entourant trois flammes orange à cœur doré.',
    pine:'Sapin du bivouac. Trois étages de branches sombres en chevron avec bord souligné de vert pâle.'
  }),
  [desk]:district(agency,
    'Le bureau de la police freelance devient un labyrinthe de tapis rouges sur parquet. Remonter les faisceaux de soleil vers les stores, entre le téléphone vert et le tableau des indices.',{
    blinds:'Fenêtre sur la rue. Cadre en chêne massif et store vénitien de biais, cordon blanc devant une rangée d’immeubles éclairés.',
    phone:'Téléphone. Combiné vert bouteille sur socle évasé, cadran crème à trous noirs et fil en spirale à gauche.',
    files:'Tableau des indices. Fiches jaunies de biais sur liège ourlé de bois, punaises et fil rouge croisé.',
    pass:'Cordon du bureau. Potelets à chapiteaux de laiton. Barre de bois rayée à signal rouge si fermé, chevrons verts si libre.',
    safe:'Coffre. Porte d’acier épaisse à mécanisme rond en saillie et épaisses charnières latérales.',
    books:'Bibliothèque de poche. Rangées de petites reliures vertes, rouges et mauves dans des casiers sombres.',
    journal:'Journal plié. Épais paquet de papier crème aux lignes noires avec large bandeau d’encre.',
    plates:'Plaques classées. Trois rectangles gris métallisé décalés portant chacun trois marques verticales noires.',
    drawer:'Classeur. Caisson en bois roux à tiroirs superposés, poignées et porte-étiquettes contrastés.',
    stand:'Lampadaire rouge. Abat-jour écarlate sur bras coudé en laiton et pied plat bleu nuit.',
    couch:'Canapé. Cuir caramel à dossier capitonné et deux gros coussins entre accoudoirs carrés.',
    type:'Machine à écrire. Clavier d’acier sombre à touches rondes ivoire et feuille rayée sortant du rouleau.',
    page:'Pile de rapports. Paquet épais à tranches dorées, petite fiche de travers dépassant au sommet.',
    lamp:'Lampe verte. Large abat-jour turquoise à intérieur doré sur tige articulée et pied ovale sombre.'
  }),
  [sky]:district(airstrip,
    'Les îlots flottants de Resaca sont reliés par des pontons de bois boulonnés au-dessus des nuages. Longer le quai arrondi du dirigeable entre le biplan et le mât d’amarrage.',{
    dirigible:'Dirigeable du ponton. Enveloppe ivoire à bande vermillon cintrée de trois arceaux, nez doré, hélice arrière et nacelle à quatre hublots.',
    plane:'Biplan. Deux ailes blondes, carlingue rouge, train à deux roues et hélice oblique à droite.',
    mooring:'Mât d’amarrage. Fût turquoise à roue de laiton sur socle cuivré, tête ornée de verre bleu.',
    pass:'Barrière d’embarquement. Petites hélices sur poteaux. Traverse rayée au feu rouge si fermée, chevrons cyan si ouverte.',
    dock:'Remise du quai. Planches brunes, fenêtres sombres, porte voûtée et fronton rouge à cabochon bleu.',
    buoy:'Bouée aérienne. Orbe rose à bande crème traversé par une hampe de cuivre sur embase verte.',
    winder:'Treuil. Tambour denté doré fixé sur support vertical turquoise à traverse de bois.',
    sprig:'Pommier du nord. Feuillage en boules vert citron et petits fruits d’or sur tronc ramifié.',
    boxes:'Fret. Trois caisses de bois blond renforcées aux angles, superposées en triangle.',
    customs:'Douane. Petit chalet de bois à pignon turquoise, joyau doré et pavillon rouge au faîtage.',
    turbine:'Turbine. Roue de cuivre à moyeu brillant sur carter turquoise et assise de bois roux.',
    drums:'Réserve du quai. Trois barils turquoise à cercles pâles, celui du milieu plus haut.',
    tree:'Arbre du quai. Couronne en trois volumes vert anis, branches basses et fruits jaunes en relief.',
    sail:'Voilure. Deux triangles de toile rouge et crème de part et d’autre d’un mât de laiton.',
    ticket:'Billetterie. Guichet en planches à toiture rouge, deux fenêtres jaunes et oculus turquoise.',
    bags:'Bagages. Trois malles couleur tabac à sangles crème et poignées noires bordées d’or.'
  }),
  [caps]:district(mushrooms,
    'Île des champignons géants. Des passerelles de rondins tournent au-dessus du sous-bois violet. Suivre les plateformes rondes du bosquet tricolore à la grotte en passant sous le grand chapeau rose.',{
    cap:'Parasol géant. Immense chapeau framboise à pastilles vanille, lamelles orangées sur pied ivoire courbe et deux petits voisins mauve et turquoise.',
    orchard:'Bosquet tricolore. Grand champignon abricot derrière deux chapeaux turquoise et violet à taches crème.',
    cave:'Grotte. Voûte grillagée dans un rocher prune, graminées vertes à gauche et champignon rouge au sommet.',
    pass:'Clôture fleurie. Fleurs roses sur poteaux violets. Barre à disque rouge si fermée, deux chevrons citron si ouverte.',
    shelf:'Arbre à consoles. Épais tronc roux coiffé d’une masse verte, deux petits chapeaux rouges latéraux.',
    pond:'Bassin fleuri. Vasque turquoise à bord bleu sombre et grande fleur rose à cœur blanc flottant à droite.',
    flock:'Colonie miniature. Trois champignons serrés aux chapeaux orange, bleu et mauve parsemés de points clairs.',
    cross:'Flèche du sentier. Large planche de bois découpée en pointe, flèche ivoire vers la droite.',
    bulb:'Fleurs roses. Trois corolles à cœur crème perchées sur des gerbes de feuilles pointues.',
    nest:'Nid. Coupe de fibres rousses à rebord crème avec trois gros œufs ivoire luisants.',
    buds:'Fleurs jaunes. Trois fleurs couleur soleil de tailles inégales sur feuilles en longues lames.',
    bell:'Cloche orange. Chapeau ocre à taches de crème, pied courbé entre deux jeunes champignons colorés.',
    root:'Souche. Bois rouge à feuillage rond émeraude flanqué de deux champignons violets.',
    fern:'Fougère. Trois gerbes de lames vertes rayonnantes dont la centrale monte presque au double.'
  })
};
