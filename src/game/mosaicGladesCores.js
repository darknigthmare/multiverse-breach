import { TAU, cream, gold, ink, rect, line, poly, oval, glow, floor, at, flag, stone, windowPane, door } from './mosaicFacadeBrushes.js';
import { path, block, run, site } from './mosaicStreetPlans.js';
import { STREET_ROUTES } from './mosaicStreetRoutes.js';
import { MOSAIC_PERSON_FOOT_OFFSET as FOOT } from './mosaicCityRuntime.js';
import { drawBiomeGround } from './mosaicBiomeGround.js';

const island='Croc', woods='Croc: Legend of the Gobbos', junk='Earthworm Jim', kelp='Freddi Fish';
const tube='Gex', dark='Heart of Darkness', cars='Putt-Putt', stars='Ristar';
const tree=(id,...args)=>block(id,'planter',...args);
const slab=(id,...args)=>block(id,'plinth',...args);
const tall=(id,...args)=>block(id,'tower',...args);
const kiosk=(id,...args)=>block(id,'kiosk',...args);
const motor=(id,...args)=>block(id,'turbine',...args);
const gate=(x,y,w=98)=>block('pass','gate',x,y,w,42);
const race=(world,trail,...indices)=>run(...STREET_ROUTES[world].slice(3),...indices.map(i=>trail[i]));

// The stone causeway rises between two thatched villages. The tower in the
// middle of the approach splits the main lane into a pair of flanking ramps.
function castle() {
  const moat=[[92,245],[199,125],[500,125],[630,245],[960,245],[1160,105],[1405,105],[1595,245],[1740,245]];
  return {
    landmarks:[
      tall('keep',870,435,290,152),tall('spire',1117,408,108,159),tree('canopy',230,452,160,169),
      kiosk('mill',521,419,140,147),kiosk('eaves',1429,433,205,151),kiosk('hut',1609,578,111,132),
      tree('chestnut',760,119,150,108),slab('lily',1165,250,89,90),tree('pine',1630,104,121,96),
      gate(665,411),slab('well',292,631,133,110),tree('apple',540,906,159,115),
      slab('quay',1147,926,167,117),tree('hedge',1542,923,140,96),slab('obelisk',955,645,97,96)
    ],
    sites:[site('A',199,125,'Sentier de la noix','Nut trail'),site('B',1645,812,'Charge du bac','Ferry loading')],
    flow:race(island,moat,2,3,4,5,7),
    paths:[
      path('drawbridge',80,...moat),
      path('chestnut',58,[92,245],[92,878],[255,1040],[1740,1040],[1740,245]),
      path('gatehouse',78,[630,245],[665,298],[665,543],[820,740],[820,1040]),
      path('village',71,[92,556],[412,556],[665,543],[1018,543],[1187,650],[1366,699],[1740,699]),
      path('waterwheel',55,[412,556],[412,299],[500,125]),
      path('docks',63,[92,878],[296,796],[665,796],[820,740],[1068,740],[1253,812],[1740,812]),
      path('well',62,[412,556],[412,796],[322,1040]),
      path('ramp',60,[1018,543],[1068,604],[1068,740],[960,943],[960,1040]),
      path('firs',63,[1405,105],[1251,327],[1251,670],[1253,812],[1302,1040]),
      path('pebbles',57,[1395,1040],[1395,812],[1366,699],[1399,561],[1515,561],[1515,699]),
      path('cistern',56,[255,1040],[180,939],[180,796],[180,701],[187,556]),
      path('landing',66,[665,796],[700,893],[700,1040]),
      path('thatch',63,[1595,245],[1595,353],[1740,498]),
      path('ford',56,[1645,812],[1645,944],[1740,1040])
    ]
  };
}

// A ring of mushrooms at the rescue clearing and diagonal bridges over a stream.
function rescue() {
  const loop=[[139,240],[306,240],[435,104],[648,104],[806,220],[1106,220],[1272,97],[1569,97],[1740,245]];
  return {
    landmarks:[
      tall('cage',816,433,211,154),tree('caps',537,425,200,163),tree('stump',1144,430,208,138),
      slab('pond',241,405,183,147),tree('cedar',1510,389,149,95),tree('willow',1613,682,119,189),
      tree('seeds',975,95,198,97),tree('violet',1390,218,101,82),tree('acorn',548,208,99,66),
      gate(981,412,105),slab('fallen',247,634,178,78),tree('toads',325,917,194,131),
      tree('flower',695,907,126,150),tree('fern',1176,921,193,101),slab('fence',1438,945,173,110)
    ],
    sites:[site('A',139,240,'Source aux champignons','Mushroom spring'),site('B',1340,495,'Hameau de fougères','Fern hamlet')],
    flow:race(woods,loop,1,2,4,5,7),
    paths:[
      path('vine',60,...loop),
      path('currents',71,[139,240],[83,360],[83,815],[180,1040],[1740,1040],[1740,245]),
      path('fork',81,[83,542],[314,542],[477,637],[670,637],[820,763],[992,763],[1200,606],[1340,495],[1517,495],[1740,399]),
      path('lock',58,[1106,220],[981,315],[981,566],[1097,684]),
      path('rescue',62,[648,104],[675,260],[675,637],[492,790],[405,790],[83,815]),
      path('leaves',57,[306,240],[403,315],[403,462],[314,542]),
      path('fireflies',55,[675,562],[811,540],[981,566],[1200,606]),
      path('seeds',62,[1272,97],[1272,223],[1340,351],[1340,495],[1357,790],[992,763]),
      path('hollow',64,[1357,790],[1488,683],[1488,495]),
      path('bend',51,[492,790],[557,889],[495,1040]),
      path('nests',63,[820,763],[820,1040]),
      path('footbridge',75,[992,763],[1010,920],[1010,1040]),
      path('burrow',62,[1357,790],[1314,895],[1314,1040]),
      path('jetty',61,[1357,790],[1560,840],[1740,813])
    ]
  };
}

// Scrapyard aisles switch between conveyor belts of different gauges.
function salvage() {
  const belt=[[120,535],[342,535],[446,431],[446,226],[758,226],[904,81],[1166,81],[1166,252],[1390,252],[1390,505],[1740,505]];
  return {
    landmarks:[
      motor('belt',878,441,376,126),motor('crane',1224,430,115,171),tall('stack',243,408,201,133),
      slab('cargo',246,126,181,125),kiosk('cab',595,121,207,82),motor('saw',1562,389,216,126),
      motor('tyres',564,391,125,144),motor('compressor',1391,122,138,99),gate(1120,440,92),
      motor('washer',330,678,195,81),slab('car',502,914,304,94),tall('cubes',1108,918,146,109),
      kiosk('booth',1441,934,145,131),motor('shredder',1600,613,146,101)
    ],
    sites:[site('A',120,535,'Aire des ferrailleurs','Salvage bay'),site('B',1390,505,'Axe de la scie','Saw spindle')],
    flow:race(junk,belt,2,4,5,7,9),
    paths:[
      path('feed',82,...belt),
      path('pit',60,[120,535],[120,957],[205,1040],[1740,1040],[1740,245]),
      path('compactor',77,[120,535],[75,490],[75,236],[387,236],[446,226]),
      path('furnace',73,[1740,245],[1566,245],[1390,252]),
      path('arms',62,[1740,245],[1740,82],[1513,82],[1513,245]),
      path('pass',75,[1166,252],[1120,298],[1120,547],[988,679],[988,1040]),
      path('press',86,[342,535],[470,535],[581,646],[988,646],[1120,547],[1390,547],[1488,717],[1740,717]),
      path('crush',54,[470,535],[470,787],[120,787]),
      path('magnet',61,[1390,505],[1390,547],[1390,753],[1270,871],[1270,1040]),
      path('lift',78,[470,787],[778,787],[920,646]),
      path('racks',60,[653,226],[653,533],[765,646]),
      path('runout',64,[778,787],[778,1040]),
      path('fan',59,[1740,813],[1580,813],[1580,1040]),
      path('burner',62,[988,795],[1348,795],[1580,813]),
      path('dock',54,[205,1040],[286,957],[286,787])
    ]
  };
}

function cove() {
  const reef=[[111,330],[252,194],[566,194],[696,92],[944,92],[1076,226],[1366,226],[1516,94],[1740,245]];
  return {
    landmarks:[
      kiosk('shell',798,438,238,149),tree('garden',1147,426,228,151),tree('arches',410,438,283,150),
      slab('bottle',354,101,144,74),tree('fan',825,241,147,74),tree('anemone',1327,99,128,95),
      tall('reef',1533,433,188,140),tree('rock',331,664,116,94),slab('pearl',997,654,70,97),
      gate(1331,436,117),tree('grass',272,926,164,101),tree('sponge',622,914,136,127),
      slab('chest',1157,935,177,106),slab('anchor',1519,925,144,81),tree('spire',1584,694,108,114)
    ],
    sites:[site('A',696,92,'Perchoir des coraux','Coral perch'),site('B',1310,796,'Récif des perles','Pearl reef')],
    flow:race(kelp,reef,1,3,4,5,7),
    paths:[
      path('tideline',76,...reef),
      path('wave',69,[111,330],[145,621],[82,815],[150,1040],[1740,1040],[1740,245]),
      path('snail',94,[145,621],[230,560],[418,560],[540,694],[741,694],[826,755],[1055,755],[1310,796],[1491,824],[1740,790]),
      path('buoys',56,[1366,226],[1331,349],[1331,520],[1204,593],[1055,755]),
      path('tide',60,[566,194],[615,327],[615,540],[741,694]),
      path('reef',66,[615,540],[837,584],[945,535],[1121,535],[1204,593]),
      path('sail',62,[945,535],[966,351],[1076,226]),
      path('spiral',65,[82,815],[367,762],[540,694]),
      path('bubbles',68,[367,762],[458,878],[393,1040]),
      path('drift',64,[540,694],[741,819],[741,922],[820,1040]),
      path('comb',70,[826,755],[913,906],[913,1040]),
      path('canyon',61,[1310,796],[1428,659],[1511,567],[1740,542]),
      path('crest',60,[1310,796],[1387,920],[1387,1040]),
      path('jaws',61,[1331,520],[1428,659])
    ]
  };
}

// A nested television frame with two picture-in-picture loops.
function channels() {
  const plug=[[97,246],[97,99],[464,99],[464,237],[662,237],[662,99],[1014,99],[1014,237],[1349,237],[1349,99],[1740,99],[1740,245]];
  return {
    landmarks:[
      motor('wall',830,442,395,159),kiosk('tape',389,433,196,120),motor('dish',1194,435,147,154),
      kiosk('remote',1568,442,117,166),tall('amp',178,423,99,199),motor('disc',280,220,137,94),
      slab('film',1592,196,152,82),tree('aerial',790,212,129,95),gate(566,455,96),
      slab('plug',300,616,168,75),slab('reel',943,675,94,121),kiosk('mic',1608,740,119,124),
      slab('switch',550,921,216,98),motor('camera',1150,931,194,88),slab('ticket',1416,918,130,126)
    ],
    sites:[site('A',97,246,'Baie des câbles','Cable bay'),site('B',1740,245,'Entrée Péritel','SCART input')],
    flow:race(tube,plug,1,3,5,7,9),
    paths:[
      path('scart',78,...plug),
      path('border',64,[97,246],[97,1040],[1740,1040],[1740,245]),
      path('inner',68,[250,296],[1370,296],[1370,801],[431,801],[431,560],[250,560],[250,296]),
      path('track',62,[464,237],[464,296],[566,296],[566,651],[878,651],[878,801]),
      path('aux',72,[1370,605],[1060,605],[1060,296],[1014,296],[1014,237]),
      path('mix',56,[1060,605],[1060,735],[1370,735]),
      path('chrominance',57,[97,560],[431,560],[566,560],[1060,560]),
      path('pause',68,[97,728],[431,728],[431,801],[317,801],[317,1040]),
      path('woofer',66,[1370,296],[1740,296]),
      path('focus',70,[1370,605],[1740,605]),
      path('input',56,[1370,801],[1517,801],[1517,1040]),
      path('mono',59,[1349,237],[1349,296]),
      path('gain',63,[755,801],[755,1040]),
      path('fader',65,[996,801],[996,1040]),
      path('mixer',66,[1517,900],[1740,900])
    ]
  };
}

function eclipse() {
  const edge=[[97,245],[261,245],[420,101],[582,122],[807,243],[980,243],[1195,89],[1365,89],[1580,245],[1740,245]];
  return {
    landmarks:[
      tall('sun',939,442,248,157),kiosk('nest',612,415,187,172),kiosk('lantern',1214,424,136,147),
      tall('fangs',251,413,204,186),tree('roots',809,101,156,91),kiosk('crown',1544,392,159,98),
      tree('tent',1591,115,153,95),gate(447,408,119),tall('needle',1565,645,103,135),
      slab('drums',372,734,60,74),tree('moss',717,662,91,74),tree('shells',402,970,87,67),
      slab('pier',633,918,177,106),kiosk('beacon',1109,910,118,139),tree('frond',1436,931,171,110)
    ],
    sites:[site('A',261,245,'Tronc creux','Hollow trunk'),site('B',1580,245,'Belvédère du ciel','Sky lookout')],
    flow:race(dark,edge,2,3,4,6,8),
    paths:[
      path('sun',75,...edge),
      path('rim',68,[97,245],[78,802],[177,1040],[1740,1040],[1740,245]),
      path('rift',63,[261,245],[447,282],[447,569],[78,802]),
      path('braid',85,[447,569],[768,569],[894,718],[1078,818],[1436,818],[1740,740]),
      path('zig',67,[582,122],[717,243],[766,358],[766,569]),
      path('spine',76,[447,569],[447,826],[177,1040]),
      path('high',74,[980,243],[1110,286],[1110,522],[894,718]),
      path('sunset',64,[1195,89],[1384,277],[1384,557],[1436,818]),
      path('canyon',72,[1740,389],[1637,500],[1384,557],[1110,522]),
      path('huts',61,[78,802],[447,826],[894,718],[790,879],[790,1040]),
      path('veil',63,[447,826],[485,944],[485,1040]),
      path('sap',56,[894,718],[953,903],[953,1040]),
      path('shadow',57,[1078,818],[1188,669],[1300,703],[1436,818]),
      path('chimney',63,[1300,703],[1253,818],[1253,1040]),
      path('anchor',67,[1436,818],[1610,818],[1740,925])
    ]
  };
}

function rally() {
  const zoo=[[90,397],[259,229],[571,229],[712,88],[951,88],[1080,217],[1426,217],[1535,108],[1740,108],[1740,245]];
  return {
    landmarks:[
      kiosk('zoo',810,426,268,158),kiosk('station',473,427,185,158),kiosk('garage',1195,438,160,151),
      motor('wash',1602,497,155,242),slab('pump',942,670,77,122),tall('tower',211,453,117,129),
      tree('palm',215,107,131,75),tree('tree',506,110,102,91),tree('bush',1215,93,164,92),
      slab('bus',263,644,220,93),gate(1458,419,109),motor('caravan',387,919,200,119),
      slab('paws',658,910,104,121),slab('pond',1153,925,152,114),tree('flower',1420,924,169,80)
    ],
    sites:[site('A',90,397,'Rue de la pompe','Pump Street'),site('B',1535,108,'Boucle du zoo','Zoo loop')],
    flow:race(cars,zoo,1,2,4,6,7),
    paths:[
      path('zoo',97,...zoo),
      path('verge',81,[90,397],[90,880],[250,1040],[1740,1040],[1740,245]),
      path('slalom',74,[90,534],[415,534],[532,650],[806,650],[912,544],[1458,544],[1458,251],[1426,217]),
      path('roundabout',85,[806,650],[806,728],[891,813],[1014,813],[1087,740],[1087,639],[992,544]),
      path('trunk',96,[1087,740],[1431,740],[1542,851],[1740,851]),
      path('gates',74,[1542,851],[1628,937],[1628,1040]),
      path('awning',61,[1458,544],[1458,740]),
      path('west',74,[259,229],[320,290],[320,534]),
      path('entry',66,[571,229],[628,286],[628,650]),
      path('road',77,[1080,217],[1050,247],[1050,544]),
      path('shrub',68,[90,761],[377,761],[488,650],[532,650]),
      path('tail',83,[377,761],[539,761],[539,1040]),
      path('paint',75,[806,728],[806,1040]),
      path('lockers',68,[1087,740],[1298,740],[1298,1040]),
      path('lane',71,[1740,254],[1458,254])
    ]
  };
}

// A swing crossing. The downward arcs in the footpaths mirror the chains.
function swing() {
  const bows=[[82,150],[251,249],[411,200],[559,86],[750,211],[912,250],[1153,88],[1367,245],[1515,228],[1641,137],[1740,245]];
  return {
    landmarks:[
      tree('ring',845,430,168,139),tree('flytrap',529,434,190,154),tree('vine',1192,435,172,140),
      tree('bloom',209,461,221,128),tree('palm',1552,438,178,168),tree('aster',895,97,172,101),
      slab('star',1373,96,134,92),gate(1372,414,109),slab('rope',190,640,111,75),
      tree('frost',953,660,94,109),tree('lily',1634,700,110,93),slab('bars',506,926,205,103),
      tree('shoot',732,940,74,127),tree('net',1195,912,193,111),slab('ladder',1538,926,130,86)
    ],
    sites:[site('A',559,86,'Juste sous la cime','Upper canopy'),site('B',1515,228,'Échelle de l’est','East ladder')],
    flow:race(stars,bows,1,3,5,6,8),
    paths:[
      path('rope',82,...bows),
      path('climb',70,[82,150],[61,796],[179,1040],[1740,1040],[1740,245]),
      path('swing',91,[61,796],[227,752],[421,557],[598,677],[750,690],[942,540],[1123,664],[1258,632],[1369,541],[1512,623],[1740,556]),
      path('clasp',58,[1367,245],[1369,541]),
      path('stem',65,[251,249],[378,373],[378,515],[421,557]),
      path('lattice',61,[750,211],[687,344],[687,530],[598,677]),
      path('bud',64,[378,515],[291,565],[72,565]),
      path('loop',68,[1153,88],[1054,272],[1054,430],[942,540]),
      path('star',66,[750,690],[896,773],[1011,773],[1123,664]),
      path('shoot',73,[61,796],[227,890],[410,816],[598,677]),
      path('petals',71,[410,816],[309,938],[309,1040]),
      path('vine',65,[750,690],[829,821],[829,1040]),
      path('rapids',61,[1011,773],[1011,1040]),
      path('rush',67,[1123,664],[1277,794],[1400,794],[1512,623]),
      path('bars',63,[1400,794],[1366,909],[1366,1040]),
      path('tail',66,[1400,794],[1531,850],[1740,796])
    ]
  };
}

// Base, high ground, verge, travel surface, local light.
const palettes={
  [island]:['#487d3c','#88b44e','#6b482a','#dcaa65','#f8db88'],
  [woods]:['#143b47','#317451','#3e2848','#bb7756','#f3be6c'],
  [junk]:['#482939','#8c4944','#2e2430','#786064','#ffaa27'],
  [kelp]:['#134782','#267ba2','#277d98','#77cecf','#defffa'],
  [tube]:['#180e36','#433576','#080f29','#30416e','#57e9fa'],
  [dark]:['#17162e','#874449','#212034','#ba7553','#ffd888'],
  [cars]:['#629947','#99ca68','#f5cd96','#576080','#fff7a4'],
  [stars]:['#123775','#376486','#20274d','#498f78','#ffe764']
};
const white='#fffdeb', pine='#186449', mint='#5deeb9', aqua='#5aecf4', red='#e74452', pink='#ff779e';
const bark='#784236', wood='#b96843', sand='#c89258', steel='#585878', silver='#a4b9c9';
const sides=[-1,1];
function point(c,x,y,r,tint=gold,n=5) {
  const shape=[];
  for(let i=0;i<2*n;i++){
    const a=TAU*i/(2*n),d=i%2?r*.46:r;
    shape.push([x+d*Math.sin(a),y-d*Math.cos(a)]);
  }
  poly(c,shape,tint,ink,r>12?3:1.5);
  oval(c,x-1,y-2,r*.18,r*.16,white);
}
function flare(c,x,y,r,tint=white) {
  poly(c,[[x,y-r],[x+2,y-2],[x+r,y],[x+2,y+2],[x,y+r],[x-2,y+2],[x-r,y],[x-2,y-2]],tint,null);
}
function jewel(c,x,y,r,tint) {
  oval(c,x,y,r,r,tint,ink,2.4);
  oval(c,x+1,y+2,r*.9,r*.78,'#3f105832');
  oval(c,x-r*.09,y-r*.27,r*.74,r*.56,'#ffffff3c');
  oval(c,x-r*.3,y-r*.4,r*.27,r*.19,white);
  if(r>13)line(c,[[x+r*.7,y+r*.25],[x+r*.51,y+r*.51],[x+r*.12,y+r*.7]],'#fffdc9aa',2.4);
}
function strand(c,p,w,face,edge=ink,light=cream) {
  line(c,p,edge,w+5);line(c,p,face,w);
  if(light)line(c,p,light,w*.19);
}
function reed(c,x,y,h,sway,col,lime){
  const blade=[];
  for(let j=0;j<=10;j++)blade.push([x+sway*Math.sin(j*.7),y-h*j/10]);
  line(c,blade,ink,h*.114);line(c,blade,col,h*.08);
  for(let j=2;j<=9;j+=2){
    const [u,v]=blade[j], d=(j%4?-1:1)*h*.18;
    poly(c,[[u,v],[u+d*.8,v-1],[u+d,v-h*.15],[u+d*.37,v-h*.11]],j%4?lime:col);
  }
  line(c,blade,lime,2);
}
function ravine(c,p,w,paint){
  for(const [d,tint] of [[22,'#1b143da8'],[16,paint],[4,'#291d3a'],[0,'#1c3559'],[-13,'#2283a3'],[-22,'#46acb8']])
    line(c,p,w+d>0?tint:paint,Math.max(1,w+d));
}
function landscape(c,world) {
  const [base,face]=palettes[world];
  c.beginPath();c.rect(12,6,1865,1087);c.clip();rect(c,12,6,1865,1087,base);
  if(world===island||world===woods){
    const village=world===island;
    for(let i=0;i<70;i++){
      const x=43+(i*181)%1861,y=45+(i*437)%1077,w=120+i%7*9;
      oval(c,x,y,w,97,face+'88');
      oval(c,x-10,y-4,w-9,90,'#e1ff730d');
    }
    for(let i=0;i<610;i++){
      const x=(i*167)%1831,y=(i*83+11*i*i)%1080;
      line(c,[[x-5,y-7],[x,y],[x+4,y-8]],village?'#315f3480':'#1036519c',3);
      rect(c,x-2,y-7,3,5,'#c9ee8788');
      if(i%11===1){
        oval(c,x+10,y-5,6,4,i%2?white:pink);
        oval(c,x+10,y-6,3,3,gold);
      }
    }
    if(village) {
      ravine(c,[[5,400],[265,525],[545,535],[730,632],[991,633],[1310,490],[1880,473]],57,'#beb672');
      ravine(c,[[991,633],[1172,868],[1282,1092]],42,'#d7c681');
    }else{
      ravine(c,[[42,112],[215,391],[461,495],[545,665],[818,810],[935,1100]],83,'#72b77b');
      ravine(c,[[1890,991],[1399,819],[1256,604],[1195,268],[1066,0]],42,'#55bd79');
      for(const [x,y] of [[868,465],[810,737],[374,391],[1150,838]])glow(c,x,y,220,'#96fa5c66');
    }
  }else if(world===junk){
    for(let j=0;j<13;j++)for(let i=0;i<14;i++){
      const x=147*i+j%2*73-95,y=91*j-19;
      floor(c,x,y,146,90,(i+2*j)%5?face:'#a56b44','#452535');
      rect(c,x,y,146,5,'#d99b6764');
      for(const u of [6,135])for(const v of [10,82])rect(c,x+u,y+v,5,4,'#412631');
      if((j+3*i)%4===0)for(let k=0;k<8;k++)rect(c,x+18+k*14,y+21,9,47,'#36172b5c');
    }
    for(const [x,y] of [[284,155],[592,656],[1485,817],[811,398],[518,958]]) {
      for(let j=0;j<8;j++)oval(c,x+72*Math.cos(j),y+46*Math.sin(j),75,37,'#221534aa');
      for(let j=0;j<11;j++)oval(c,x+94*Math.sin(5.3*j),y+57*Math.sin(j),16,10,null,'#c0757347',3);
    }
    for(const i of [40,89,145,501,712])strand(c,[[0,i],[477,i],[1270,i+230],[1900,i+261]],7,'#803231','#45263b','#b47458');
  }else if(world===kelp){
    for(let i=0;i<32;i++){
      const x=90+(i*727)%1810,y=(i*355)%1123;
      oval(c,x,y,230,136,face+'cf');
      oval(c,x,y,207,122,'#68dcc535');
      for(let j=0;j<5;j++)oval(c,x+130-j*12,y-44+j*24,27-j,8,'#a8ffee39');
    }
    for(let i=0;i<300;i++){
      const x=(i*91)%1837,y=(i*337)%1052;
      if(i%8===2)reed(c,x,y,48+i%33,6,'#168762','#78d66d');
      else oval(c,x,y,4+i%7,3,'#d5ffc060');
    }
    for(let i=0;i<7;i++){
      const x=72+i*265;
      poly(c,[[x,0],[x+50,0],[x-350,1100],[x-475,1100]],'#bffff516',null);
    }
  }else if(world===tube){
    for(let x=45;x<1900;x+=64)rect(c,x,0,2,1110,face);
    for(let y=31;y<1100;y+=45)rect(c,0,y,1900,2,face);
    for(let i=0;i<31;i++){
      const x=67+58*i,y=88+(i*227)%821,col=[aqua,pink,gold][i%3];
      const p=[[x,y],[x+70,y],[x+130,y+60],[x+130,y+155]];
      line(c,p,base,14);line(c,p,col+'88',3);
      oval(c,x,y,6,6,col,base);oval(c,x+130,y+155,9,9,base,col,3);
      glow(c,x,y,91,col+'44');
    }
    for(let y=0;y<1100;y+=6)rect(c,0,y,1900,2,'#03011d48');
  }else if(world===dark){
    for(let i=0;i<69;i++){
      const x=(i*599)%1811,y=(i*113)%1190;
      poly(c,[[x-96,y+174],[x-31,y-114],[x+75,y-169],[x+59,y+37]],i%2?'#442039':'#282241','#1e1433',4);
      line(c,[[x-96,y+174],[x-31,y-114],[x+75,y-169]],'#905050',3);
    }
    glow(c,930,402,735,'#ffb44caa');
    for(let i=0;i<20;i++)at(c,936,417,()=>{
      c.rotate(i*TAU/20);
      poly(c,[[0,0],[-31,740],[43,740]],'#ffd28415',null);
    });
  }else if(world===cars) {
    for(let i=-125;i<1980;i+=126)line(c,[[i,0],[i+275,1100]],face,64);
    for(let i=0;i<640;i++){
      const x=i*571%1849,y=(i*555+i*i)%1103;
      oval(c,x,y,4,3,'#325e3c66');
      if(i%12===1)oval(c,x,y,7,5,i%5?cream:red);
    }
    for(const [x,y,w,h] of [[355,325,218,191],[663,328,302,189],[1105,329,292,186],[145,541,238,172],[1490,343,210,321]]) {
      floor(c,x,y,w,h,'#c3aea3','#606480');
      for(let i=6;i<w;i+=31)rect(c,x+i,y,2,h,'#74556288');
      rect(c,x,y+3,w,4,'#ffeece');
    }
  }else{
    for(let i=0;i<310;i++){
      const x=(i*691)%1882,y=(i*19+i*i)%1103;
      if(i%4){
        const r=39+(i*13)%70;
        oval(c,x,y,r,r*.75,face+'88','#0d3d6c',3);
        oval(c,x,y-r*.22,r*.84,r*.42,'#43bb9054');
        oval(c,x-r*.21,y-r*.34,r*.43,r*.24,'#daffb72b');
      }else flare(c,x,y,8,gold);
    }
    for(let j=0;j<4;j++) {
      const x=223+j*383;
      strand(c,[[x,0],[x+108,390],[x+110,719],[x-71,1100]],19,'#2cb878','#0d345a','#8cfb93');
    }
    for(const [x,y] of [[839,493],[528,700],[1511,515]])glow(c,x,y,255,'#aaff8588');
  }
}
function stripe(c,width,world,len,i) {
  const w=width/2, step=world===stars?27:world===kelp?38:world===cars?58:world===woods?16:21;
  for(let d=step*.55;d<len-4;d+=step){
    if(world===cars){
      rect(c,d-15,-2,29,4,'#fff6b8');
      for(const dir of sides)rect(c,d-14,dir*(w-5)-2,30,5,'#fffef2');
    }else if(world===tube) {
      for(const dir of sides)rect(c,d-7,dir*(w-7),12,2,i%3===0?pink:aqua);
      if(d<20)floor(c,d-5,-5,9,9,'#52dce7');
    }else if(world===junk){
      rect(c,d-3,-w+4,10,width-8,'#3a253746');
      for(const dir of sides)line(c,[[d-6,dir*(w-9)],[d+1,dir*(w-2)]],gold,6);
    }else if(world===woods||world===dark){
      const offset=2*Math.sin(d);
      floor(c,d-7,-w+2+offset,14,width-4,[wood,sand,bark][(i+Math.floor(d/step))%3],world===woods?'#563632':'#46212e');
      rect(c,d-6,-w+4+offset,2,width-10,'#fff8c251');
      for(const dir of sides)rect(c,d-2,dir*(w-9),3,3,ink);
    }else if(world===kelp) {
      oval(c,d,Math.sin(d)*w*.36,11,6,'#fffbab7a','#71bfcd');
      oval(c,d-4,w*.61,4,3,'#eaffeb9f');
      oval(c,d+9,-w*.68,2,2,white);
    }else if(world===island) {
      line(c,[[d,-w+4],[d-3,0],[d,w-4]],'#87503586',3);
      rect(c,d+3,-2,13,3,'#fff2ad77');
    }else {
      for(const dir of sides)oval(c,d,dir*(w-5),8,5,'#87d55a','#22485c');
      if(d<19||d>len-32)point(c,d,0,10,'#ffdd5e');
    }
  }
}
function ground(c,room,layout) {
  drawBiomeGround(c,room,layout);
  const world=room.universe, [,,edge,road,light]=palettes[world];
  c.save();
  c.translate(0,FOOT);c.lineJoin='round';c.lineCap='round';
  landscape(c,world);
  const lanes=layout.paths.filter(p=>!p.id.startsWith('outer-'));
  // Keep the narrow junctions open where a new lane meets a wider one.
  for(const [extra,tint] of [[16,'#08082561'],[9,edge],[3,light],[0,road]]) {
    for(const p of lanes)line(c,p.points,tint,p.width+extra);
  }
  for(const {points,width} of lanes) {
    for(let i=1;i<points.length;i++){
      const [x,y]=points[i-1],[u,v]=points[i];
      at(c,x,y,()=>{
        c.rotate(Math.atan2(v-y,u-x));
        stripe(c,width,world,Math.hypot(u-x,v-y),i);
      });
    }
  }
  // Circular landings cover the cut ends of boards where three bridges meet.
  if(world===woods||world===dark) {
    const stops=[];
    for(const lane of lanes)for(const [x,y] of [lane.points[0],lane.points.at(-1)]) {
      if(stops.some(([u,v])=>Math.hypot(x-u,y-v)<68))continue;
      let branches=0;
      for(const p of lanes)for(let i=1;i<p.points.length;i++){
        const [u,v]=p.points[i-1],[a,b]=p.points[i];
        if(Math.hypot(x-u,y-v)+Math.hypot(x-a,y-b)<Math.hypot(a-u,b-v)+.5)
          branches+=Math.min(Math.hypot(x-u,y-v),Math.hypot(x-a,y-b))<1?1:2;
      }
      if(branches<3)continue;
      stops.push([x,y]);
      const r=world===woods?33:36;
      oval(c,x,y,r,r,world===woods?sand:wood,ink,3);
      oval(c,x,y,r-5,r-5,null,light,2);
      for(let j=0;j<8;j++){
        const angle=j*TAU/8;
        oval(c,x+(r-6)*Math.cos(angle),y+(r-6)*Math.sin(angle),2,2,ink);
      }
      if(world===woods)oval(c,x,y,14,14,null,bark,3);
      else point(c,x,y,17,gold,4);
    }
  }
  for(const p of layout.paths.filter(p=>p.id.startsWith('outer-'))) {
    line(c,p.points,edge,p.width+7);line(c,p.points,road,p.width);
  }
  for(let i=0;i<4500;i++)rect(c,i*483%1871,i*817%1091,i%4+1,2,i%3?'#2115361c':'#fff8cd22');
  c.restore();
}

function leaves(c,x,y,r,lime='#aad949',leaf='#41903d') {
  oval(c,x,y,r,r*.75,pine,ink,3);
  oval(c,x,y-r*.12,r*.92,r*.56,leaf);
  oval(c,x-r*.21,y-r*.3,r*.58,r*.32,lime);
  oval(c,x-r*.38,y-r*.38,r*.24,r*.12,'#fffdb767');
  for(const d of sides)line(c,[[x+r*.5*d,y+r*.25],[x+r*.3*d,y+r*.1],[x+r*.26*d,y+r*.26]],pine,3);
}
function turf(c,w,col=pine,light='#78c451') {
  oval(c,0,-12,w,18,col,ink,3);
  oval(c,0,-17,w*.96,14,light);
  for(let i=0;i<7;i++){
    const x=(i/3-1)*w*.77;
    oval(c,x,-16+Math.sin(i*18)*5,6,3,i%2?col:'#fff79693');
  }
}
function trunk(c,x,y,r,h,shadow=bark,lit=wood){
  at(c,x,y,()=>{
    poly(c,[[-r*1.6,0],[-r,-h*.23],[-r*.9,-h],[r*.89,-h],[r,-h*.34],[r*1.55,0]],shadow,ink,3);
    poly(c,[[-r*1.2,-4],[-r*.76,-h*.94],[2,-h*.94],[4,-h*.13]],lit,null);
    for(const dir of sides)line(c,[[r*.8*dir,-7],[r*.42*dir,-h*.43],[r*.63*dir,-h*.8]],'#2a172578',3);
  });
}
function blossom(c,x,y,r,col){
  for(let i=0;i<6;i++)at(c,x,y,()=>{
    c.rotate(i*TAU/6);oval(c,0,-r*.6,r*.35,r*.54,col,ink);
  });
  jewel(c,x,y,r*.44,gold);
}
function slats(c,x,y,w,h,body,light) {
  floor(c,x,y,w,h,body);
  for(let i=3;i<w-4;i+=14){
    rect(c,x+i,y,2,h,'#301b3959');rect(c,x+i+2,y,2,h,light);
    rect(c,x+i+6,y+5,3,3,ink);
  }
  rect(c,x,y,w,3,light);
}
function tower(c,x,y,w,h,roof) {
  at(c,x,y,()=>{
    stone(c,-w,-h,2*w,h,'#664158','#ad8282');
    for(let i=10;i<h-13;i+=42)floor(c,-4,-h+i,8,21,ink);
    floor(c,-w-7,-h,2*w+14,11,'#edd3a6');
    poly(c,[[-w-10,-h],[0,-h-w*1.65],[w+10,-h]],roof,ink,3);
    line(c,[[-w+2,-h-3],[0,-h-w*1.54],[13,-h-3]],'#ffca9e90',4);
    for(let j=1;j<=3;j++)rect(c,-w*j*.26,-h-w*1.65+w*.4*j,w*j*.52,3,'#451d4f88');
    jewel(c,0,-h-w*1.65,5,gold);
  });
}
function cottage(c,w,h,tint){
  slats(c,-w,-h,w*2,h,'#d38346','#f7a94c');
  for(const dir of sides) {
    floor(c,dir*(w-6)-4,-h,8,h,bark);
    if(w>55)windowPane(c,dir*w*.65,-24,true);
  }
  door(c,0,-3,sand,Math.min(18,w*.31),h*.43);
  for(let i=0;i<3;i++){
    const r=(w+13)*(1-i*.22),y=-h-i*21;
    poly(c,[[-r,y],[0,y-54],[r,y],[r*.68,y-4],[r*.42,y+5],[0,y-1],[-r*.63,y+4]],i===1?'#ba562e':tint,ink,3);
    for(let j=-3;j<=3;j++)line(c,[[r*j*.16,y-20],[r*j*.22,y-4]],'#fff497b0',3);
  }
  jewel(c,0,-h-93,9,gold);
}

function village(c,b) {
  const r=b.w/2;
  switch(b.id){
    case 'keep':
      stone(c,-r+18,-128,b.w-36,128,'#655069','#aa8991');
      floor(c,-r+22,-130,b.w-44,14,'#dbc599');
      for(let x=-110;x<=110;x+=36)stone(c,x,-154,22,25,'#613957','#ba9190');
      for(const d of sides){
        tower(c,d*(r-31),0,29,d>0?146:128,d>0?'#ac3762':'#ba3752');
        floor(c,d*68-11,-112,22,62,'#952b4a');
        point(c,d*68,-88,10);
      }
      tower(c,0,-128,36,55,'#ac2551');
      door(c,0,-5,'#edd4a1',37,66,true);
      jewel(c,0,-124,14,'#24cdd8');
      for(let j=0;j<3;j++)floor(c,-50-j*4,-11+j*5,100+j*8,4,'#ddb376');
      break;
    case 'spire':
      tower(c,0,-1,r*.78,133,'#a4315e');flag(c,0,-195,'#d74243');door(c,0,-3,sand,18,29);break;
    case 'mill':
      cottage(c,r-6,88,'#ed9335');
      at(c,27,-55,()=>{
        oval(c,0,0,45,45,bark,ink,3);oval(c,0,0,32,32,ink,gold,3);
        for(let i=0;i<8;i++){
          c.rotate(TAU/8);floor(c,-4,-44,8,42,wood);floor(c,-9,-51,18,9,sand);
        }
        jewel(c,0,0,13,gold);
      });break;
    case 'hut': cottage(c,r-4,67,'#d7513b');break;
    case 'eaves':
      cottage(c,r-8,96,'#eaa44f');
      for(const d of sides)blossom(c,d*r*.68,-10,14,red);
      break;
    case 'obelisk':
      stone(c,-39,-25,78,25,bark,sand);
      poly(c,[[-30,-25],[-20,-96],[0,-127],[20,-96],[30,-25]],'#d38056');
      poly(c,[[-27,-27],[-18,-96],[0,-124],[0,-28]],'#ffda83',null);
      jewel(c,0,-68,18,'#27ddbc');break;
    case 'well':
      stone(c,-r+9,-58,b.w-18,54,bark,sand);
      oval(c,0,-57,r-6,22,'#224c65',ink,4);oval(c,0,-57,r-16,16,'#3aa6bd','#ebd29c',5);
      for(const d of sides)floor(c,d*(r-12)-5,-122,10,75,wood);
      floor(c,-r+4,-114,b.w-8,12,bark);
      rect(c,14,-108,4,50,cream);floor(c,2,-73,28,21,wood);
      poly(c,[[-r-5,-116],[0,-156],[r+5,-116]],'#cc4138',ink,4);break;
    case 'quay':
      oval(c,0,-27,r,32,'#377b88',ink,4);
      slats(c,-r+12,-66,b.w-23,65,wood,'#d99a58');
      for(const d of sides)trunk(c,d*(r-22),-2,10,79);
      flag(c,28,-62,red);break;
    case 'lily':
      oval(c,0,-30,r,34,'#27668c',ink,3);oval(c,3,-32,r-9,24,'#45b591','#8ee389',3);
      blossom(c,6,-41,18,pink);break;
    case 'pine':
      trunk(c,0,0,13,121);
      for(let i=0;i<4;i++){
        const s=r-i*9,y=-28-i*29;
        poly(c,[[-s,y],[0,y-66],[s,y],[0,y+7]],i%2?'#449535':pine,ink,3);
        line(c,[[-s+5,y],[0,y-61]],'#bfda60',4);
      }break;
    default: {
      const high=b.id==='canopy'?126:b.id==='hedge'?28:80;
      trunk(c,0,-2,r*.23,high);
      for(const d of sides)leaves(c,d*r*.48,-high,r*.59);
      leaves(c,0,-high-r*.5,r*.70);
      if(b.id==='apple'||b.id==='chestnut')for(let i=-1;i<=1;i++)jewel(c,i*r*.6,-high-(i===0?32:0),11,b.id==='apple'?red:'#b1652e');
    }
  }
}

function cap(c,x,y,w,col) {
  at(c,x,y,()=>{
    trunk(c,0,0,w*.35,w*1.31,'#af8059','#ffe0ac');
    oval(c,0,-w*1.16,w,w*.52,col,ink,4);
    oval(c,-w*.12,-w*1.35,w*.65,w*.24,'#fff2963a');
    for(let j=-1;j<2;j++)oval(c,j*w*.64,-w*(1.12+(j===0 ? .34 : 0)),w*.18,w*.135,white);
    line(c,[[-w*.91,-w],[0,-w*.84],[w*.91,-w]],'#5015337f',3);
  });
}
function undergrowth(c,b) {
  const r=b.w/2;
  turf(c,r,'#154b45','#57a34a');
  switch(b.id){
    case 'cage':
      for(const d of sides) {
        trunk(c,d*80,-12,16,146);
        leaves(c,d*81,-145,33);
      }
      strand(c,[[-95,-156],[0,-173],[95,-156]],15,bark,ink,'#efbf72');
      oval(c,0,-135,12,24,null,silver,7);
      oval(c,0,-74,65,51,'#1f2652','#764f4c',5);
      glow(c,0,-69,81,'#58ffe4cc');jewel(c,0,-72,21,'#06dcda');
      floor(c,-67,-38,134,19,silver);
      for(let i=-2;i<=2;i++){
        const p=[[i*28,-31],[i*26,-110],[i*7,-136]];
        strand(c,p,8,steel,ink,silver);
      }
      floor(c,-65,-105,130,9,'#94b1c6');
      floor(c,-69,-38,138,9,'#94b1c6');
      jewel(c,0,-79,19,gold);
      rect(c,-3,-79,6,12,ink);oval(c,0,-81,6,6,ink);
      break;
    case 'caps':cap(c,-20,-10,89,'#ef4e62');cap(c,56,-2,47,'#ffa13d');break;
    case 'violet':cap(c,0,-5,r,'#a259d6');break;
    case 'toads':
      for(let i=0;i<3;i++)cap(c,(i-1)*59,i*4-12,32+i*5,[pink,'#a75bcd',red][i]);break;
    case 'pond':
      oval(c,0,-47,r,55,'#1f5360',ink,4);oval(c,0,-43,r*.91,46,'#258d90','#65d9b6',4);
      for(let j=0;j<5;j++)oval(c,33*Math.sin(j),-44,17+j*4,7+j*3,null,'#b1ffca97');
      blossom(c,49,-36,16,pink);break;
    case 'stump':
      trunk(c,0,0,72,122);oval(c,0,-122,r*.8,31,'#cb7648',ink,4);
      for(let i=1;i<=4;i++)oval(c,-3,-122,16*i,6*i,null,'#f9c481',3);
      door(c,0,-7,'#e8a653',21,43);
      for(const d of sides)windowPane(c,d*50,-39,true);
      cap(c,68,-7,26,'#d1385a');leaves(c,-56,-132,35);break;
    case 'fence':
      for(let i=-2;i<=2;i++)trunk(c,i*34,-4,10,67+15*Math.cos(i));
      for(const y of [-27,-54])floor(c,-r,y,b.w,8,wood);break;
    case 'fallen':
      floor(c,-r,-79,b.w,67,bark);slats(c,-r+1,-72,b.w-15,44,wood,'#d88748');
      oval(c,r-4,-46,17,34,sand,ink,3);oval(c,r-4,-46,10,24,bark,cream,2);
      leaves(c,-54,-78,33);break;
    case 'fern':case 'flower':
      for(let j=-3;j<=3;j++)at(c,j*r*.22,-16,()=>{
        c.rotate(j*.19);reed(c,0,0,98+32*Math.cos(j),5,'#187657','#9fdf62');
      });
      if(b.id==='flower')blossom(c,0,-64,28,'#ffb35a');break;
    case 'seeds':case 'acorn':
      for(let j=-1;j<=1;j++){
        const x=j*r*.52,y=-r*(j ? .35 : .53);
        jewel(c,x,y,r*.31,'#d67b35');
        oval(c,x,y-r*.21,r*.35,r*.16,bark,ink,3);
        leaves(c,x+3,y-r*.42,r*.19);
      }break;
    default:
      trunk(c,0,-6,25,142);
      for(let j=-2;j<=2;j++){
        const x=j*r*.39,y=-154+Math.abs(j)*17;
        if(b.id==='willow')reed(c,x,-29,135,6,pine,'#87d654');
        leaves(c,x,y,r*.51,'#66c55b','#218852');
      }
      if(b.id==='cedar')leaves(c,0,-203,r*.52,'#93de60','#318848');
  }
}

function tyre(c,x,y,r,tint=steel){
  at(c,x,y,()=>{
    oval(c,0,0,r,r,'#282337',ink,4);
    for(let i=0;i<16;i++){
      c.rotate(TAU/16);line(c,[[-1,-r+1],[4,-r*.76]],tint,3);
    }
    oval(c,0,0,r*.67,r*.67,null,'#524759',3);
    oval(c,0,0,r*.45,r*.45,'#2b1624',ink,4);
    oval(c,0,2,r*.43,r*.41,null,'#b27156',2);
  });
}
function plate(c,x,y,w,h,tint,lit=gold) {
  floor(c,x,y,w,h,tint);
  rect(c,x+2,y+2,w-4,4,lit);
  rect(c,x+2,y+h-10,w-4,9,'#190e3669');
  for(const u of [x+6,x+w-10])for(const v of [y+8,y+h-13])rect(c,u,v,5,5,ink);
}
function caution(c,x,y,w) {
  floor(c,x,y,w,12,ink);
  for(let i=0;i<w-14;i+=19)poly(c,[[x+i,y+12],[x+i+8,y],[x+i+17,y],[x+i+9,y+12]],gold,null);
}
function scrap(c,b) {
  const r=b.w/2;
  switch(b.id){
    case 'belt':
      for(let j=-1;j<=1;j++){
        plate(c,j*116-24,-103,48,100,'#b14337');
        caution(c,j*116-24,-27,48);
      }
      at(c,0,-89,()=>{
        c.rotate(-.16);
        plate(c,-r+28,-20,b.w-56,51,steel,silver);
        for(const d of sides)jewel(c,d*(r-28),5,27,'#de6940');
        for(let x=-129;x<139;x+=23)jewel(c,x,3,9,silver);
        for(const y of [-19,27])floor(c,-r+30,y,b.w-60,5,ink);
        for(const [x,radius] of [[-117,37],[-20,52],[87,29],[142,23]])tyre(c,x,-radius-16,radius,'#937477');
      });
      break;
    case 'crane':
      plate(c,-54,-52,108,52,'#d24836');caution(c,-52,-20,104);
      plate(c,-48,-161,35,111,'#f08924');
      strand(c,[[-42,-128],[67,-210]],21,'#c45b29',ink,gold);
      rect(c,56,-198,6,81,ink);
      oval(c,58,-116,13,16,gold,ink,3);
      floor(c,32,-109,53,18,'#c54231');
      for(const d of sides)strand(c,[[58+d*20,-94],[58+d*30,-68],[58+d*14,-57]],10,steel,ink,silver);
      jewel(c,-29,-136,12,gold);break;
    case 'saw':
      for(let i=0;i<3;i++)tyre(c,(i-1)*63,-46,42);
      at(c,0,-99,()=>{
        for(let i=0;i<17;i++){
          c.rotate(TAU/17);poly(c,[[-14,-53],[-8,-81],[9,-57],[11,-42]],silver);
        }
        jewel(c,0,0,60,'#8095a2');jewel(c,0,0,21,'#c34926');
      });
      caution(c,-r,-30,b.w);break;
    case 'tyres':
      tyre(c,-12,-94,56);tyre(c,28,-42,45);tyre(c,-32,-32,37);break;
    case 'washer':
      for(const d of sides){
        plate(c,d*46-43,-91,86,87,d===1?'#99b08a':'#d7c0a3',white);
        jewel(c,d*46,-42,28,steel);jewel(c,d*46-19,-74,7,red);
      }break;
    case 'car':
      for(const d of sides)tyre(c,d*93,-35,32);
      poly(c,[[-142,-43],[-133,-94],[-72,-94],[-51,-132],[37,-143],[76,-97],[142,-79],[146,-36]],'#b14032',ink,4);
      poly(c,[[-60,-97],[-42,-128],[35,-135],[61,-97]],'#292639',ink,4);
      rect(c,-7,-133,10,42,wood);floor(c,90,-67,22,10,gold);
      tyre(c,12,-53,47);caution(c,-139,-67,59);break;
    case 'cab': case 'booth':
      plate(c,-r,-116,b.w,116,'#a44835');
      floor(c,-r+12,-95,b.w-24,47,'#413148');
      for(let x=-r+22;x<r-14;x+=26)rect(c,x,-95,5,48,'#d1834d');
      caution(c,-r,-128,b.w);
      if(b.id==='booth')jewel(c,0,-130,16,red);
      else tyre(c,0,-30,29);
      break;
    case 'shredder':
      plate(c,-r,-111,b.w,111,steel,silver);
      floor(c,-r+9,-96,b.w-17,60,ink);
      for(const y of [-95,-36])for(let x=-56;x<55;x+=17)poly(c,[[x,y],[x+14,y],[x+8,y===-95?-66:-64]],silver);
      caution(c,-r,-23,b.w);break;
    case 'compressor':
      for(const d of sides){
        plate(c,d*31-25,-103,50,103,'#4e7e82',aqua);
        strand(c,[[d*31,-101],[d*31,-126],[0,-126]],14,'#dc623f');
      }
      jewel(c,0,-125,16,cream);line(c,[[0,-125],[7,-133]],red,4);break;
    default: {
      const n=b.id==='stack'?3:2;
      for(let j=0;j<n;j++)for(let i=0;i<3-j;i++) {
        const w=b.w/3,x=-r+(i+j*.5)*w,y=-58*(j+1);
        plate(c,x,y,w-2,56,[steel,'#b35d43','#5e887e'][i+j]);
        for(let k=0;k<3;k++)rect(c,x+12+k*9,y+12,5,31,'#351c328c');
      }
      if(b.id==='stack')tyre(c,5,-190,38);
      if(b.id==='cargo')caution(c,-r,-39,b.w);
    }
  }
}

function coral(c,x,y,h,col,lit) {
  at(c,x,y,()=>{
    for(const dir of sides)for(let i=0;i<2;i++){
      const end=dir*(27+i*14),top=-70+i*27;
      strand(c,[[0,0],[0,top*.6],[end,top*.7],[end,top-12]],10,col,ink,lit);
      jewel(c,end,top-12,7,lit);
    }
    strand(c,[[0,1],[0,-107]],17,col,ink,lit);jewel(c,0,-109,12,col);
  },h/120);
}
function scallop(c,x,y,r,col,lit) {
  at(c,x,y,()=>{
    for(let j=-4;j<=4;j++)at(c,0,0,()=>{
      c.rotate(j*.27);oval(c,0,-r*.45,r*.19,r*.54,col,ink,3);
      oval(c,-r*.04,-r*.62,r*.076,r*.30,lit);
    });
    oval(c,0,-12,r*.61,r*.18,col,ink,4);
    oval(c,0,-14,r*.55,r*.12,'#703052','#ef9f88',3);
  });
}
function ocean(c,b){
  const r=b.w/2;
  turf(c,r,'#2a5974','#529d99');
  switch(b.id){
    case 'shell':
      for(const d of sides)reed(c,d*86,-7,154,d*13,'#22935b','#8fe671');
      scallop(c,0,-64,122,'#f3776a','#ffd997');
      oval(c,0,-66,78,59,'#cb734f',ink,4);
      for(const d of sides)jewel(c,d*49,-80,17,aqua);
      door(c,0,-5,'#ffb74e',21,45);
      jewel(c,0,-136,21,'#ffecd3');
      for(const d of sides)coral(c,d*87,-12,65,'#dd5885','#ffbd97');
      break;
    case 'garden':case 'grass':
      for(let i=-3;i<=3;i++)reed(c,i*r*.244,-12,66+(b.id==='garden'?112:67)*Math.cos(i*.38),i*4+7,i%2?pine:'#529e36',i%2?'#5cffa5':'#e0e85a');
      for(const d of sides)scallop(c,d*r*.62,-6,32,pink,cream);
      break;
    case 'fan':scallop(c,0,-9,74,'#b679da','#ffa8ec');jewel(c,0,-18,18,'#b1e6fd');break;
    case 'pearl':scallop(c,0,-6,51,'#e35e82','#ffb984');jewel(c,0,-36,25,cream);break;
    case 'chest':
      slats(c,-r+9,-107,b.w-18,72,wood,gold);
      floor(c,-r+3,-83,b.w-6,73,bark);
      for(let i=-3;i<=3;i++)jewel(c,i*21,-68-13*Math.cos(i),16,i%2?gold:aqua);
      slats(c,-r,-58,b.w,52,wood,sand);
      for(const d of sides)floor(c,d*r*.72-6,-109,13,104,gold);
      jewel(c,0,-51,14,gold);break;
    case 'bottle':
      at(c,0,-53,()=>{
        c.rotate(.73);
        poly(c,[[-21,-4],[-20,-31],[-10,-39],[-10,-64],[10,-64],[10,-37],[20,-29],[22,45],[-20,45]],'#5bc8bb',ink,4);
        floor(c,-14,-72,28,14,wood);floor(c,-16,-15,33,45,cream);
        line(c,[[-9,9],[8,9],[0,0],[0,18]],red,3);
      });break;
    case 'anchor':
      strand(c,[[0,-117],[0,-19]],14,steel,ink,silver);
      strand(c,[[-37,-89],[37,-89]],9,steel,ink,silver);
      strand(c,[[-54,-56],[-38,-23],[0,-10],[38,-23],[54,-56]],13,steel,ink,silver);
      oval(c,0,-126,14,15,null,silver,7);
      for(const d of sides)poly(c,[[42*d,-49],[53*d,-72],[67*d,-42]],silver);
      break;
    case 'arches':
      for(let i=-3;i<=3;i++){
        const x=i*34,y=-42-92*Math.cos(i*.51);
        oval(c,x,y,40,44,'#4a56a8',ink,4);oval(c,x,y-14,35,22,'#ac8dde');
        for(let j=-1;j<=1;j++)oval(c,x+j*13,y-12,6,7,'#645593');
      }
      coral(c,-93,-109,99,'#fc5c80','#ffb090');coral(c,82,-93,77,'#efa347',cream);break;
    case 'sponge':case 'anemone':
      for(let i=-2;i<=2;i++){
        const x=i*23,y=-54-65*Math.cos(i*1.1),col=b.id==='sponge'?'#ff9654':'#d756a8';
        floor(c,x-13,y,26,-y-14,col);oval(c,x,y,16,10,col,ink,3);oval(c,x,y,11,6,'#832a5a');
      }break;
    default:
      oval(c,0,-35,r*.92,38,'#585488',ink,3);
      oval(c,-6,-46,r*.75,18,'#9284aa');
      if(b.id==='reef')for(const d of sides)coral(c,d*43,-42,d===1?98:129,'#eb6959',cream);
      if(b.id==='spire')coral(c,0,-53,144,pink,gold);
      if(b.id==='rock')point(c,0,-42,23,'#e76b59');
  }
}

function monitor(c,x,y,w,h,scene){
  at(c,x,y,()=>{
    plate(c,-w,-h,2*w,h,'#4e4b75','#a48cb7');
    rect(c,-w+5,-h+6,2*w-10,h-13,ink);
    const a=w-10,v=h-18;
    c.save();c.translate(0,-v/2-9);c.scale(a/80,v/106);
    const screen=[[-80,-41],[-72,-50],[-41,-53],[63,-53],[79,-44],[80,40],[70,51],[-57,53],[-80,46]];
    poly(c,screen,['#3d336e','#48336a','#9f4b77','#236384','#130f29'][scene],ink,4);
    c.clip();
    if(scene===0){
      const bars=[white,gold,aqua,'#83ec95','#ed45ae','#e24468','#5a65f3'];
      for(let j=0;j<7;j++){
        rect(c,-80+23*j,-53,24,76,bars[j]);
        rect(c,-80+23*j,23,24,23,j%2?ink:bars[6-j]);
      }
      oval(c,0,0,40,40,ink,white,3);
      poly(c,[[-11,-22],[23,0],[-11,22]],aqua,white);
    }else if(scene===1){
      oval(c,27,-16,28,28,'#ffe7ac');oval(c,39,-22,27,27,'#48336a');
      poly(c,[[-80,33],[-36,6],[-29,11],[16,-6],[65,14],[80,8],[80,54],[-80,54]],ink);
      for(const [u,v] of [[-21,-28],[0,-44],[45,-4]]){
        rect(c,u-9,v,18,42,ink);poly(c,[[u-14,v],[u,v-14],[u+14,v]],ink);
        rect(c,u-3,v+9,6,9,gold);
      }
    }else if(scene===2){
      oval(c,0,-12,34,32,'#ffb566');
      poly(c,[[-80,21],[-31,-17],[0,17],[32,-23],[80,12],[80,57],[-80,57]],'#28173e');
      for(let j=0;j<5;j++)rect(c,-80,18+j*10,160,2,pink);
      for(let j=-3;j<=3;j++)line(c,[[j*8,18],[j*35,55]],pink,2);
    }else if(scene===3){
      for(let j=0;j<21;j++)flare(c,-74+(j*37)%140,-48+(j*77)%90,5,white);
      oval(c,-14,0,34,34,'#c455cd',ink,3);
      c.rotate(-.27);oval(c,-14,-4,69,11,null,aqua,7);
    }else{
      for(let j=0;j<77;j++)rect(c,-80+j*41%155,-51+j*17%102,5+j%21,3,[white,pink,aqua][j%3]);
    }
    for(let j=-53;j<=52;j+=6)rect(c,-81,j,163,3,'#15133d56');
    poly(c,[[-70,-53],[-5,-53],[-80,-4],[-80,-33]],'#f6ffff3a',null);
    c.restore();
    rect(c,w-23,-6,9,3,aqua);
  });
}
function screenRoom(c,b) {
  const r=b.w/2;
  switch(b.id){
    case 'wall':
      for(const d of sides){
        monitor(c,d*134,-7,61,83,d===1?2:1);monitor(c,d*134,-90,61,87,d===1?4:3);
      }
      monitor(c,0,-19,79,141,0);
      for(let i=-1;i<=1;i++)jewel(c,i*25,-11,7,i===0?pink:aqua);
      strand(c,[[0,-161],[-49,-215]],6,silver);strand(c,[[0,-161],[30,-204]],6,silver);
      jewel(c,0,-159,15,pink);break;
    case 'tape': case 'film':
      plate(c,-r,-100,b.w,98,'#282742',silver);
      if(b.id==='film'){
        for(let i=-3;i<=3;i++)for(const y of [-90,-17])rect(c,i*20,y,11,7,white);
        for(let i=-1;i<=1;i++){
          floor(c,i*47-20,-76,39,49,steel);point(c,i*47,-49,14,gold);
        }
      }else{
        floor(c,-r+22,-81,b.w-44,58,'#141433');
        for(const d of sides)jewel(c,d*47,-53,22,silver);
        floor(c,-21,-77,42,50,pink);rect(c,-18,-69,36,13,cream);
      }
      break;
    case 'dish':
      plate(c,-47,-30,94,30,'#52437a',silver);
      strand(c,[[0,-26],[0,-118]],22,'#624986');
      at(c,0,-122,()=>{
        c.rotate(-.52);
        oval(c,0,3,69,45,'#7655ae',ink,3);oval(c,0,-5,68,31,silver,ink,4);
        for(const d of sides)line(c,[[58*d,0],[0,-67],[0,14]],ink,4);
        jewel(c,0,-67,12,pink);
      });break;
    case 'remote':
      plate(c,-r,-196,b.w,195,'#292347',silver);jewel(c,-30,-173,13,red);
      for(let j=0;j<4;j++)for(let i=-1;i<=1;i++)floor(c,i*29-11,-135+j*19,21,11,j===0?[aqua,pink,gold][i+1]:silver);
      jewel(c,0,-32,23,'#7365b6');jewel(c,0,-32,10,aqua);break;
    case 'amp':
      plate(c,-r,-190,b.w,190,'#231d43','#9469c6');
      for(const y of [-51,-139]){
        oval(c,0,y,39,39,ink,'#74669a',5);oval(c,0,y,28,28,null,pink,2);jewel(c,0,y,17,steel);
      }break;
    case 'disc':case 'reel': {
      const col=b.id==='reel'?silver:'#a87dff';
      jewel(c,0,-r,r-2,col);
      for(let i=0;i<6;i++)at(c,0,-r,()=>{
        c.rotate(i*TAU/6);
        if(b.id==='reel')oval(c,0,-r*.58,r*.2,r*.18,ink);
        else poly(c,[[0,-14],[-9,-r+4],[16,-r+8]],i%2?aqua:pink,null);
      });
      jewel(c,0,-r,r*.22,ink);break;
    }
    case 'aerial':
      for(const d of sides){
        strand(c,[[0,-15],[d*50,-137]],6,silver);
        jewel(c,d*50,-137,9,aqua);
      }
      plate(c,-r,-39,b.w,39,steel,pink);break;
    case 'mic':
      strand(c,[[0,-25],[0,-151]],16,steel);
      plate(c,-r*.77,-29,b.w*.77,29,steel);
      oval(c,0,-149,36,53,'#7979ad',ink,3);
      for(let i=-2;i<=2;i++)floor(c,-27,-154+i*14,54,5,ink);
      jewel(c,0,-104,9,red);break;
    case 'camera':
      plate(c,-r+21,-131,112,110,steel,silver);
      for(const d of sides)jewel(c,-25+d*36,-147,34,'#756497');
      poly(c,[[23,-107],[83,-134],[83,-45],[23,-69]],'#26224c',ink,4);
      oval(c,82,-90,16,45,aqua,ink,4);floor(c,-65,-24,87,24,steel);break;
    case 'ticket':monitor(c,0,0,r,116,2);break;
    case 'switch':
      plate(c,-r,-68,b.w,68,'#454267',silver);
      for(let j=-3;j<=3;j++){
        rect(c,j*26-3,-56,6,44,ink);floor(c,j*26-9,-31+Math.sin(j)*17,18,9,pink);
      }break;
    case 'plug':
      for(let j=-1;j<=1;j++){
        plate(c,j*49-15,-90,30,87,[red,gold,cream][j+1]);
        floor(c,j*49-6,-123,12,35,silver);
      }
  }
}

function fronds(c,x,y,r,tint,lit) {
  for(let i=-3;i<=3;i++)at(c,x,y,()=>{
    c.rotate(i*.39);
    poly(c,[[-1,0],[-r*.23,-r*.6],[-r*.08,-r],[r*.14,-r*.8],[r*.2,-r*.55]],tint,ink,3);
    line(c,[[0,-2],[-r*.08,-r*.85]],lit,2.4);
  });
}
function beacon(c,x,y,r) {
  glow(c,x,y,r*3.1,'#ff944acd');
  oval(c,x,y,r,r*1.35,'#f59637',ink,3);
  oval(c,x,y,r*.58,r,cream);
  for(const d of sides)floor(c,x-r,y+d*r-4,2*r,7,'#83402b');
}
function dusk(c,b) {
  const r=b.w/2;
  switch(b.id) {
    case 'sun':
      glow(c,0,-125,150,'#fd803add');
      for(let i=0;i<32;i++)at(c,0,-124,()=>{
        c.rotate(i*TAU/32);
        poly(c,[[-12,-59],[0,-(i%4?87:113)],[7,-59]],i%4?'#ef6237':'#ffd072','#9b362c',2);
      });
      oval(c,0,-124,76,76,'#ffc056',cream,5);
      oval(c,4,-128,73,73,'#16102a',ink,2);
      oval(c,4,-128,61,61,null,'#4a1f3a',3);
      flare(c,-47,-67,21,white);
      for(const d of sides){
        strand(c,[[d*77,-15],[d*102,-69],[d*110,-134]],17,'#682b38',ink,'#f8a450');
        beacon(c,d*110,-144,11);
      }
      slats(c,-r,-43,b.w,42,'#9b4838','#ce7951');
      for(let j=-3;j<=3;j++)poly(c,[[j*29-13,-40],[j*29+12,-40],[j*29,-20]],'#ffc774');
      break;
    case 'nest':case 'lantern':case 'crown':
      trunk(c,0,-2,r*.42,102,'#411d2e','#823635');
      oval(c,0,-53,r,15,bark,ink,3);
      poly(c,[[-r*.8,-60],[-r*.83,-114],[0,-168],[r*.86,-117],[r*.76,-60]],'#b56545',ink,4);
      for(let j=-1;j<=1;j++)strand(c,[[j*r*.63,-56],[j*r*.72,-120],[0,-158]],8,'#713039');
      for(let i=-2;i<=2;i++){
        const x=i*r*.4;
        poly(c,[[0,-187],[x-r*.36,-130],[x,-115],[x+r*.34,-129]],i%2?'#b9383e':'#df7943',ink);
      }
      for(const d of sides)beacon(c,d*r*.34,-88,13);
      if(b.id==='nest')fronds(c,0,-170,48,'#71344e','#e66f51');
      else if(b.id==='lantern')beacon(c,0,-189,24);
      else flag(c,0,-181,'#ec673c');
      break;
    case 'fangs':case 'needle':
      for(let i=-1;i<=1;i++){
        const x=i*r*.57,y=i===0?-203:-110-26*i;
        poly(c,[[x-r*.44,0],[x-r*.32,y*.71],[x+9,y],[x+r*.32,y*.45],[x+r*.51,0]],'#2c1936',ink,3);
        poly(c,[[x-r*.32,y*.71],[x+9,y],[x-3,y*.44],[x-r*.33,-8]],'#ad4d3a',null);
        line(c,[[x-r*.33,y*.71],[x+9,y]],'#ffd477',3);
      }
      break;
    case 'roots':
      for(let j=-2;j<=2;j++)strand(c,[[j*35,-4],[j*24,-42],[j*10,-71],[j*24,-109]],14,'#742b38',ink,'#b25435');
      break;
    case 'tent':
      poly(c,[[-r,0],[-5,-122],[r,0]],'#ac3f32',ink,4);
      poly(c,[[-24,0],[-5,-122],[27,0]],'#301934');
      beacon(c,34,-23,10);break;
    case 'drums':
      slats(c,-r,-65,b.w,65,'#873435','#ffa758');
      oval(c,0,-62,r,14,'#ffbc72',ink,4);break;
    case 'shells':
      for(let j=-1;j<=1;j++)jewel(c,j*23,-21-16*Math.cos(j),19,'#ffac67');break;
    case 'pier':
      slats(c,-r,-61,b.w,58,'#7c3d39','#d77842');
      for(const d of sides)trunk(c,d*(r-12),0,11,91);
      strand(c,[[-r+10,-80],[0,-66],[r-10,-80]],4,sand);break;
    case 'beacon':
      trunk(c,0,0,17,111);beacon(c,0,-135,34);break;
    case 'moss':case 'frond':
      for(const d of sides)fronds(c,d*r*.38,-6,r*.81,'#7d2a41','#ff8b4b');
  }
}

function tyreBay(c,r,col) {
  plate(c,-r,-112,2*r,112,col,cream);
  floor(c,-r+18,-88,2*r-36,88,ink);
  for(let j=0;j<4;j++){
    floor(c,15-r,-91+j*11,2*r-30,10,silver);
    rect(c,16-r,-91+j*11,2*r-32,3,white);
  }
  for(const d of sides)floor(c,d*(r-10)-5,-54,10,52,red);
  floor(c,-r-6,-123,2*r+12,17,red);
}
function paw(c,x,y,r){
  oval(c,x,y,r,r*.75,ink);
  for(let i=0;i<4;i++)oval(c,x+(i-1.5)*r*.75,y-r*(i%3?1.31:.87),r*.32,r*.45,ink);
}
function post(c,x,y,w,h,tint){
  at(c,x,y,()=>{
    floor(c,-w,-h,2*w,h,tint);
    rect(c,-w+1,-h+1,w*.54,h-2,'#ffffcd9a');
    rect(c,w*.54,-h+1,w*.36,h-2,'#10173544');
    floor(c,-w-5,-11,2*w+10,11,ink);
    rect(c,-w-5,-10,2*w+10,4,silver);
  });
}
function motors(c,b) {
  const r=b.w/2;
  switch(b.id){
    case 'zoo':
      for(const d of sides){
        post(c,d*91,-5,18,144,'#de7436');
        leaves(c,d*95,-11,42);blossom(c,d*96,-21,14,pink);
      }
      at(c,0,-108,()=>{
        c.rotate(-.05);
        const arrow=[[-127,-47],[62,-47],[62,-76],[143,0],[62,76],[62,47],[-127,47]];
        poly(c,arrow,'#195640',ink,5);
        c.scale(.95,.90);poly(c,arrow,'#8dc645',cream,4);
        for(let x=-113;x<62;x+=27)for(const d of sides)oval(c,x,d*38,4,4,gold);
        // Painted paw prints lead towards the zoo, with no text baked in.
        for(let i=-1;i<=1;i++)paw(c,i*46-27,i%2?7:15,13);
        poly(c,[[58,-31],[98,0],[58,31]],cream,ink,3);
      });
      for(let j=-1;j<2;j++){
        line(c,[[-70,-136],[-64+j*29,-183-10*(j===0)]],cream,2);
        oval(c,-64+j*29,-195-15*(j===0),16,21,[aqua,red,gold][j+1],ink,3);
        oval(c,-69+j*29,-203-15*(j===0),5,7,white);
      }
      break;
    case 'station':
      plate(c,-r,-127,b.w,126,'#ade7d4',cream);
      floor(c,-r+12,-78,b.w-24,53,'#3781b5');
      for(let j=-2;j<=2;j++)rect(c,j*30-3,-77,6,54,white);
      floor(c,-r-10,-129,b.w+20,26,'#d3383a');rect(c,-r-10,-123,b.w+20,7,'#ffb449');
      jewel(c,0,-134,34,white);
      poly(c,[[0,-159],[15,-132],[9,-118],[-9,-118],[-15,-132]],red,ink,3);break;
    case 'garage':
      tyreBay(c,r,'#6ab6cb');tyre(c,0,-133,41,silver);
      jewel(c,0,-133,16,gold);break;
    case 'pump':
      plate(c,-32,-119,65,119,red,cream);
      floor(c,-26,-108,52,48,cream);
      for(let i=-1;i<=1;i++)rect(c,i*15-4,-99,9,24,ink);
      jewel(c,0,-34,15,gold);
      strand(c,[[32,-99],[47,-85],[47,-19],[37,-14],[31,-52]],5,ink);break;
    case 'wash':
      tyreBay(c,r,'#3187b8');
      for(const d of sides){
        for(let j=0;j<7;j++)oval(c,d*(r-19),-18-j*12,20,11,j%2?'#05a3c4':aqua,ink);
      }
      for(let j=-2;j<=2;j++)jewel(c,23*j,-131-29*Math.cos(j),j===0?28:18,'#8de6ed');
      break;
    case 'tower':
      post(c,0,-3,20,98,'#ffae46');
      plate(c,-r,-158,b.w,82,'#a4dded',cream);
      poly(c,[[-r-12,-155],[0,-211],[r+12,-155]],red,ink,4);
      jewel(c,0,-128,33,white);
      line(c,[[1,-149],[1,-128],[18,-122]],ink,5);break;
    case 'palm':
      trunk(c,0,-6,16,85);fronds(c,0,-79,74,'#5caf38','#b7ed56');break;
    case 'tree':
      trunk(c,0,-9,14,68);leaves(c,0,-92,r*1.1);break;
    case 'flower':
      turf(c,r);
      for(let j=-2;j<=2;j++)blossom(c,33*j,-31-18*Math.cos(j),19,j%2?cream:red);break;
    case 'bush':
      for(let j=-1;j<=1;j++)leaves(c,j*44,-41-9*Math.cos(j),43);break;
    case 'bus':case 'caravan': {
      const bus=b.id==='bus';
      for(const d of sides)tyre(c,d*r*.62,-23,26);
      plate(c,-r,-112,b.w,88,bus?'#ffbf39':'#eae6c5',white);
      for(let j=-2;j<=2;j++){
        const x=j*36;
        floor(c,x-14,-99,28,34,'#4e8fb3');
        poly(c,[[x-11,-97],[x+5,-97],[x-11,-70]],'#aeeced',null);
      }
      rect(c,-r,-60,b.w,9,bus?ink:'#32aa91');
      if(!bus)floor(c,-46,-130,92,18,'#e34f42');
      floor(c,r-20,-45,15,12,red);break;
    }
    case 'paws':
      post(c,0,-3,7,88,silver);floor(c,-42,-116,84,76,cream);paw(c,0,-67,22);break;
    case 'pond':
      oval(c,0,-41,r,45,'#2fb0cd',ink,4);
      for(let j=1;j<=3;j++)oval(c,0,-41,j*19,j*11,null,white,2);
      blossom(c,21,-45,16,pink);
  }
}

function liana(c,path,w=11){
  strand(c,path,w,'#0eb981',ink,'#90ef71');
  for(let i=1;i<path.length-1;i++){
    const [x,y]=path[i];
    oval(c,x,y,w*.78,w*.76,'#77c64f',ink,2);
  }
}
function jaws(c,x,y,r){
  at(c,x,y,()=>{
    oval(c,0,-4,r*.89,r*.73,'#862659',ink,4);
    for(const d of sides){
      for(let j=-2;j<=2;j++){
        const x=j*r*.25,y=d*r*(.30+Math.abs(j)*.08);
        poly(c,[[x-r*.11,y],[x+r*.11,y],[x+3,y-d*r*.27]],cream,ink,2);
      }
      poly(c,[[-r,d*r*.54],[-r*.58,d*r*.88],[r*.4,d*r*.84],[r,d*r*.49],[0,d*r*.32]],'#dc4464',ink,4);
      for(let i=-1;i<=1;i++)oval(c,i*r*.39,d*r*.61,r*.12,r*.088,'#ffce98');
    }
    strand(c,[[-r,-r*.51],[0,-r*.3],[r,-r*.51]],9,'#ff8938',ink,gold);
    strand(c,[[-r,r*.51],[0,r*.3],[r,r*.51]],9,'#ff8938',ink,gold);
  });
}
function flora(c,b){
  const r=b.w/2;
  switch(b.id) {
    case 'ring':
      for(const d of sides) {
        liana(c,[[104*d,-252],[79*d,-225],[64*d,-202],[45*d,-169]]);
        fronds(c,86*d,-2,48,'#45b446','#c1ef5a');
      }
      glow(c,0,-108,139,'#ffe85aa6');
      for(const [w,col] of [[85,ink],[80,'#f39836'],[76,'#fff37b'],[69,'#e76a21'],[64,ink]])oval(c,0,-106,w,w,null,col,6);
      for(let i=0;i<8;i++){
        const x=Math.cos(i*TAU/8)*72,y=-106+Math.sin(i*TAU/8)*72;
        jewel(c,x,y,9,i%2?pink:aqua);
      }
      point(c,0,-105,55,'#ffdc3f');point(c,0,-105,27,'#ff883d');flare(c,-10,-112,15);
      for(let j=-2;j<=2;j++)leaves(c,32*j,-13,22,'#bbdb41','#46a347');break;
    case 'flytrap':case 'shoot':
      liana(c,[[-15,-6],[13,-50],[-18,-83],[0,-114]],24);
      fronds(c,0,-23,r*.94,'#398b4e','#91ec40');
      jaws(c,0,-128,r*.84);break;
    case 'vine':case 'net':
      for(let i=-2;i<=2;i++){
        const x=i*r*.4;
        liana(c,[[x,-10],[x-17,-58],[x+12,-113],[x,-167]],i%2?8:14);
        if(i%2===0)blossom(c,x,-150,22,pink);
        else jewel(c,x,-90,17,'#e68043');
      }
      if(b.id==='net')for(let j=0;j<4;j++)liana(c,[[-r,-20-j*40],[0,-12-j*40],[r,-20-j*40]],6);
      break;
    case 'bloom':
      turf(c,r);for(let i=-1;i<=1;i++){
        liana(c,[[i*61,-12],[i*61-10,-58],[i*58,-93-41*Math.cos(i)]],17);
        blossom(c,i*58,-93-41*Math.cos(i),i===0?51:36,i===0?pink:'#ffb23b');
      }break;
    case 'palm':
      liana(c,[[0,-12],[-14,-74],[0,-121]],29);
      fronds(c,0,-118,109,'#269850','#a1ea57');
      for(let i=-1;i<=1;i++)jewel(c,i*29,-94-16*Math.cos(i),19,'#ff852b');
      break;
    case 'rope':
      for(const d of sides)liana(c,[[d*r,-6],[d*48,-70],[d*59,-109]]);
      for(let j=0;j<4;j++)floor(c,-r,-18-j*26,b.w,8,'#da9a45');break;
    case 'aster':
      fronds(c,0,-7,r*.82,'#39ad6b','#93e744');
      blossom(c,0,-65,56,'#8b7afe');break;
    case 'star':
      turf(c,r);point(c,0,-64,58,gold);jewel(c,0,-61,14,aqua);break;
    case 'frost':case 'lily':
      for(const d of sides)fronds(c,d*r*.34,-9,r*.84,'#21b668','#b2ff56');
      blossom(c,0,-60,r*.83,b.id==='lily'?pink:'#80f7fe');break;
    case 'bars':
      for(const d of sides)post(c,d*(r-9),0,11,124,'#4b92a8');
      for(const y of [-115,-92])floor(c,-r,y,b.w,11,gold);
      for(const j of [-2,-1,0,1,2])floor(c,j*33-4,-115,8,50,'#f77932');
      point(c,0,-65,23);break;
    case 'ladder':
      for(const d of sides)post(c,d*41,0,9,144,'#1db671');
      for(let j=0;j<6;j++)floor(c,-48,-18-j*23,96,10,'#ffc635');
      for(const d of sides)point(c,d*41,-144,14);
  }
}

// Opening a gate removes its crosspiece. Side posts keep exactly the same
// ground contact in both sprite states and frame the newly passable lane.
function threshold(c,b,world) {
  const r=b.w/2;
  for(const d of sides)at(c,d*r,0,()=>{
    if(world===kelp)coral(c,0,-6,57,pink,cream);
    else if(world===dark) {
      trunk(c,0,0,10,75,'#532438','#a94a34');beacon(c,0,-72,9);
    }else if(world===woods||world===island){
      trunk(c,0,0,11,72);
      if(world===woods)leaves(c,0,-69,17);
      else floor(c,-15,-77,30,11,sand);
    }else if(world===stars) {
      post(c,0,-1,9,65,'#22b380');point(c,0,-76,18);
    }else if(world===tube){
      post(c,0,0,10,51,steel);monitor(c,0,-42,21,35,b.opened?3:4);
    }else{
      post(c,0,0,11,57,world===junk?steel:gold);
      floor(c,-14,-77,28,30,ink);
    }
    jewel(c,0,world===cars||world===junk?-62:-40,7,b.opened?mint:red);
  });
  if(b.opened)return;
  switch(world){
    case island:
      for(let j=-2;j<=2;j++)floor(c,j*17-6,-65,11,62,wood);
      for(const y of [-50,-19])floor(c,-r,y,b.w,8,bark);
      jewel(c,0,-33,12,gold);break;
    case woods:
      liana(c,[[-r,-50],[-20,-28],[0,-24],[20,-28],[r,-50]]);
      liana(c,[[-r,-20],[-20,-41],[0,-49],[20,-41],[r,-20]]);
      blossom(c,0,-35,16,pink);break;
    case junk:
      caution(c,-r,-42,b.w);caution(c,-r,-23,b.w);tyre(c,0,-31,21);break;
    case kelp:
      for(let j=0;j<4;j++)line(c,[[-r,-51+j*12],[0,-39+j*12],[r,-51+j*12]],'#fff9ac',3);
      for(let j=-3;j<=3;j++)line(c,[[j*13,-47],[j*13,-4]],'#fff9ac',2);
      point(c,0,-29,18,'#ff8368');break;
    case tube:
      for(const y of [-14,-26,-38,-50])strand(c,[[-r,y],[r,y]],2,Math.abs(y)%7<3?pink:aqua,ink,null);
      floor(c,-21,-52,42,42,ink);rect(c,-13,-35,27,6,red);break;
    case dark:
      for(let j=-3;j<=3;j++)poly(c,[[j*13-8,-2],[j*13+1,-53-13*Math.cos(j)],[j*13+8,-2]],'#381533','#ee7441');
      break;
    case cars:
      floor(c,-r,-43,b.w,15,cream);
      for(let j=-2;j<=2;j++)rect(c,j*20-5,-43,12,15,red);break;
    case stars:
      for(let j=-3;j<=3;j++)jewel(c,j*17,-28-12*Math.abs(j),11,'#57d5cf');
      point(c,0,-31,21,'#fd705e');
  }
}
const artists={ [island]:village,[woods]:undergrowth,[junk]:scrap,[kelp]:ocean,[tube]:screenRoom,[dark]:dusk,[cars]:motors,[stars]:flora };
const layers=new WeakMap();
function prop(c,room,b,time,{player}={}) {
  const world=room.universe,base=b.y+b.h/2,center=Math.ceil(b.w/2)+65;
  const draw=b.id==='pass'?threshold:artists[world];
  c.save();
  c.translate(b.x,base+FOOT);
  if(player&&player.y<base&&player.y>base-252&&Math.abs(player.x-b.x)<=b.w/2+17)c.globalAlpha*=.39;
  // Maps, studio exports and arrivals are one-shot renders. Only the live
  // room holds onto canvases, relinquishing them when its world changes.
  if(player&&c.canvas?.ownerDocument) {
    let store=layers.get(c);
    if(store?.world!==world){store={world,tiles:new Map()};layers.set(c,store);}
    const key=b.id+(b.opened?'-open':'');
    let tile=store.tiles.get(key);
    if(!tile){
      tile=c.canvas.ownerDocument.createElement('canvas');
      tile.width=2*center;tile.height=342;
      const brush=tile.getContext('2d');
      brush.translate(center,297);draw(brush,b,world);
      store.tiles.set(key,tile);
    }
    c.drawImage(tile,-center,-297);
  }else draw(c,b,world);
  c.restore();
}

function air(c,room,layout,time,{reducedMotion=false}={}){
  const world=room.universe,t=reducedMotion?0:time;
  c.save();c.translate(0,FOOT);
  if(world===kelp) {
    for(let i=0;i<32;i++){
      const x=75+i*79%1720+18*Math.sin(t+i),y=1000-(i*131+t*(18+i%3*13))%929;
      const r=3+i%9;
      oval(c,x,y,r,r,'#efffff16','#bcffff88',1.8);
      oval(c,x-r*.3,y-r*.4,r*.22,r*.22,white);
    }
  }else if(world===junk) {
    for(let i=0;i<14;i++){
      const f=(t*1.14+i/14)%1;
      const x=1051+f*(78+28*Math.cos(i)),y=399+f*f*130+28*f*Math.sin(i*31);
      rect(c,x,y,6,3,i%2?gold:cream);
    }
  }else if(world===tube) {
    for(const [x,y,w] of [[830,430,119],[696,401,87],[964,478,79]]) {
      const row=y-35+((92*t+x)%60);
      rect(c,x-w/2,row,w,3,'#ecffff6e');
      rect(c,x-w/2+26,row-12,w*.42,2,'#fe98da59');
    }
  }else if(world===cars) {
    for(let i=0;i<13;i++) {
      const x=1574+Math.sin(i+t*.78)*43,y=482-((i*57+t*26)%182);
      oval(c,x,y,5+i%4,5+i%4,'#a1f2ff58',white,1.3);
    }
    for(let i=0;i<6;i++)flare(c,719+i*27,383+11*Math.sin(t+i),4+3*Math.sin(t*2+i));
  }else if(world===dark) {
    for(let i=0;i<22;i++){
      const x=550+(i*431)%795,y=739-(t*22+i*73)%576;
      glow(c,x,y,14,'#ff922fbb');rect(c,x,y,i%3+2,4,cream);
    }
  }else if(world===stars){
    for(let i=0;i<8;i++){
      const a=i/8*TAU+t*.66;
      flare(c,845+114*Math.cos(a),400+58*Math.sin(a),6+4*Math.sin(a*4),cream);
    }
  }else{
    for(let i=0;i<30;i++){
      const x=77+(i*141+t*6)%1690,y=44+i*113%904+Math.sin(t*.8+i)*23;
      if(world===woods){
        glow(c,x,y,21,'#cdff72a1');oval(c,x,y,3,3,cream);
      }else at(c,x,y,()=>{
        c.rotate(i+t*.8);oval(c,0,0,7,3,'#ffe475a8');
      });
    }
  }
  c.restore();
}

const sprites={
  [island]:{
    keep:'Château sur la chaussée. Maçonnerie vieux rose à créneaux, deux tours à poivrière framboise, donjon central, écussons étoilés et cabochon turquoise au-dessus de la herse.',
    spire:'Tour de guet solitaire. Pierres mauves assisées en quinconce, porte basse ocre, toit conique lie-de-vin et fanion rouge en haut du mât.',
    canopy:'Chêne du village. Dessiner un fût court aux nervures miel supportant une triple couronne de feuillage vert citron aux ombres sapin.',
    mill:'Moulin de la rive. Monter un toit de chaume orangé à trois pans sur une cabane en planches et fixer la roue à huit aubes au coin avant droit.',
    eaves:'Maison du verger. Trois couches de paille découpée, deux fenêtres jaune pâle écartées et fleurs corail plantées de chaque côté des marches.',
    hut:'Petite hutte de guet. Façade étroite de planches verticales, porte voûtée en bois brun et toit pointu aux trois couches de paille rouge.',
    chestnut:'Châtaignier de la route haute. Touffes rondes d’un vert vif, tronc trapu dégagé et trois châtaignes brillantes à reflets noisette.',
    lily:'Bassin au nénuphar. Petite mare ovale indigo bordée de terre sombre, îlot de verdure et unique fleur rose aux étamines dorées.',
    pine:'Sapin du rempart. Empiler quatre triangles de feuillage émeraude à dent centrale sur un tronc brun, souligner le flanc gauche de citron.',
    pass:'Palissade de la meunerie. Deux pieux surmontés de petites dalles ocre. Pour fermer, cinq lattes verticales, deux traverses et un disque doré. Pour ouvrir, ne conserver que les montants à feux verts.',
    well:'Puits à poulie. Tambour de grès ocre, eau cyan et petit seau suspendu par un fil clair sous le pignon rouge.',
    apple:'Pommier du quai. Trois masses de feuillage arrondi et trois pommes rouges luisantes disposées en triangle au-dessus du tronc évasé.',
    quay:'Débarcadère du verger. Platelage de bois roux sur une lentille d’eau bleue, deux bittes d’amarrage, fanion carmin côté droit.',
    hedge:'Haie du chemin bas. Trois bosquets serrés, celui du milieu plus haut, liserés jaune anis sur les feuilles et tronc à peine visible.',
    obelisk:'Pierre du gué. Monolithe de grès pointu sur socle de briques, une face jaune et une face rousse réunies par une gemme turquoise en relief.'
  },
  [woods]:{
    cage:'Cage de la clairière. Deux troncs et une poutre trapue retiennent un panier de fer gris bleuté. Cinq barreaux convergent sur un anneau. Une lueur menthe passe derrière le gros cadenas doré.',
    caps:'Champignons du sentier. Grand chapeau rouge framboise et second orange à sa droite. Pieds crème évasés et trois pastilles blanches par chapeau.',
    stump:'Foyer dans la souche. Vue plongeante sur les cernes concentriques d’un gros tronc coupé. Deux fenêtres jaunes, porte ronde, mousse et petit champignon à droite.',
    pond:'Source à la corolle rose. Emboîter des vasques ovales vert pétrole et turquoise puis tracer des rides pâles sous une fleur posée sur le bord droit.',
    cedar:'Cèdre du hameau. Haut tronc rayé, couronne arquée de petits coussins vert sombre avec un panache vert pomme au sommet.',
    willow:'Saule de la rivière. Cinq touffes de feuilles arrondies en arc de cercle. Faire descendre de longues tresses menthe de part et d’autre du fût.',
    seeds:'Réserve du sentier. Trois gros glands à coiffe brune, feuilles brillantes et coques ambrées imbriquées dans une assise de mousse.',
    violet:'Champignon pourpre. Un seul pied crème et roux sous un chapeau violet à trois taches rondes. Ombre verte au pied.',
    acorn:'Réserve du passage bas. Trois petits glands brun doré sur un nid de feuilles basses. Souligner les cupules de brun foncé.',
    pass:'Lien de ronces. Deux petits arbres à baies lumineuses. Croiser entre eux deux rameaux verts noués par une fleur rose. Une fois libérés, les troncs restent séparés et les baies passent au vert.',
    fallen:'Tronc couché. Cylindre horizontal en écorce rayée, touffe verte sur la gauche et tranche claire cerclée de roux à droite.',
    toads:'Fratrie de la berge. Aligner trois chapeaux à pois blanc crème, rose, violet puis rouge, du plus petit au plus haut.',
    flower:'Fougère en fleur. Éventail serré de feuilles vertes aux pointes anis avec une grande fleur orange clair centrée sur la tige.',
    fern:'Rideau de fougères. Feuilles vert sombre dentelées sur sept frondes courbes qui s’écartent vers les rives du passage sud.',
    fence:'Clôture du sous-bois. Cinq rondins de tailles différentes et deux traverses brunes à l’horizontale sur un coussin de mousse.'
  },
  [junk]:{
    belt:'Convoyeur de New Junk City. Quatre pneus de diamètres différents sur un tapis qui grimpe vers la droite. Bord caoutchouc noir, douze rouleaux acier et trois pieds rouges rayés de jaune.',
    crane:'Pince de tri. Socle rouille à bande noire et jaune, bras orange levé à droite. Suspendre deux mâchoires grises ouvertes à un crochet doré.',
    stack:'Pyramide de ferraille. Trois niveaux de blocs pressés en vert de gris, acier mauve et rouille. Poser un gros pneu debout au sommet.',
    cargo:'Caisse de transit. Cinq balles de tôles rivetées en deux étages, stries verticales noires et bande de danger sur le premier rang.',
    cab:'Guichet de la casse. Large baraque rouge délavée, grille horizontale à barreaux de cuivre, auvent rayé et pneu fixé au bas de la façade.',
    saw:'Disque de la décharge. Faire émerger une scie circulaire bleu acier à moyeu rouge d’un amas de trois pneus. Barre de sécurité noire et or au sol.',
    tyres:'Tas de pneus. Superposer trois anneaux anthracite à sculpture mauve et liserés rouille, le plus gros à l’arrière.',
    compressor:'Compresseur. Deux bonbonnes bleu pétrole à méplats, reliées par un tube cuivre coudé avec manomètre blanc à aiguille rouge.',
    pass:'Barrage du convoyeur. Deux montants gris et voyants rouges reliés par deux lisses rayées jaune et noir avec un pneu au milieu. Retirer lisses et pneu en position ouverte et passer les voyants au vert.',
    washer:'Lave-linge au rebut. Deux machines cabossées, blanc cassé et céladon grisé, hublots acier et boutons rouges au coin supérieur gauche.',
    car:'Épave rouge. Coupé écrasé à vitres noires et pavillon oblique, un pneu supplémentaire sur la portière et des bandes de sécurité côté gauche.',
    cubes:'Balles de tôle. Trois blocs comprimés en bas et deux au-dessus. Renforcer les coins avec des boulons et varier le métal bleu, vert et rouge.',
    booth:'Poste de la presse. Cabine rouge sombre à fenêtre grillagée avec un gros gyrophare rouge sur un toit zébré de jaune.',
    shredder:'Broyeur de carcasses. Deux rangées de dents argentées se font face dans un caisson carré gris bleuté à liseré noir et jaune.'
  },
  [kelp]:{
    shell:'Maison coquillage de la crique. Large éventail de nacre saumon et or, perle au sommet, hublots bleu ciel, porte cintrée. Ajouter deux bouquets de corail rose devant le varech.',
    garden:'Jardin du varech. Sept grandes tiges ondulées, menthe et citron, repliées sur leurs feuilles pointues. Deux coquilles roses devant les racines.',
    arches:'Arche du récif. Assembler sept rochers mauves piquetés de trous bleu sombre. Poser deux coraux en chandelier, rose à gauche et orange à droite.',
    bottle:'Bouteille échouée. Verre vert d’eau couché en biais, bouchon de liège et carré de papier crème portant un signe rouge abstrait.',
    fan:'Pétoncle violet. Neuf côtes de nacre lilas en éventail autour d’une perle bleu pâle enchâssée dans la valve inférieure.',
    anemone:'Bouquet d’anémones. Cinq tubes rose violine en gradins, bord sombre à la bouche et large pied vert océan.',
    reef:'Rocher aux deux coraux. Dalle arrondie violette avec ramures orangées aux extrémités rondes ivoire, la plus haute à gauche.',
    rock:'Refuge de l’étoile. Une étoile de mer orange à cinq bras posée sur un galet mauve et une couronne d’algues basses.',
    pearl:'Perle du courant. Conque ouverte fuchsia aux nervures pêche. Une très grosse perle ivoire à point de lumière blanc au centre.',
    pass:'Filet du goulet. Deux petits coraux roses retiennent un filet de quatre cordages clairs en feston et une étoile orange. Après ouverture le filet entier disparaît et les pointes des coraux passent au vert.',
    grass:'Touffe de rive. Court varech vert et or, feuilles étagées et deux coquilles ouvertes sur le sable à l’avant.',
    sponge:'Éponges orange. Cinq tubes orange au centre sombre, un grand tube au milieu, trois tailles sur le même support de roche bleue.',
    chest:'Coffre ouvert. Bois rouge doublé de lattes et de bandes dorées, sept perles turquoise et or visibles sous le haut couvercle.',
    anchor:'Ancre de l’épave. Grand anneau de suspension et barre transversale, deux griffes triangulaires en métal gris aux reflets clairs.',
    spire:'Corail candélabre. Une haute ramure rose à boutons dorés s’élève d’un galet mauve, pied d’algues aux feuilles plates.'
  },
  [tube]:{
    wall:'Mur de chaînes. Groupement de cinq téléviseurs bombés. Dessiner sur la mire centrale un triangle clair, autour quatre vignettes de château nocturne, planète, neige vidéo et coucher de soleil. Antenne en V.',
    tape:'Cassette vidéo. Boîtier anthracite couché à deux moyeux gris derrière une fenêtre noire. Étiquette verticale rose et crème vide.',
    dish:'Parabole. Large réflecteur ovale gris mauve tourné vers la gauche. Trois bras métalliques rejoignent une petite tête rose.',
    remote:'Télécommande géante. Corps vertical violet foncé, touche rouge isolée, pavé de douze boutons en relief, disque de navigation cyan.',
    amp:'Enceinte. Colonne noire et violette portant deux grandes membranes sombres aux anneaux roses et moyeux ardoise.',
    disc:'Disque optique. Grand disque violet debout, six reflets prismatiques cyan et magenta, centre noir et éclat blanc.',
    film:'Pellicule. Bande de trois vignettes étoilées, fines perforations crème et cadre de plastique bleu nuit.',
    aerial:'Antenne. Deux longues branches argentées ouvertes en V, embouts bleu électrique et boîtier de réception rayé de rose.',
    pass:'Interruption de programme. Deux mini-écrans à parasites encadrent quatre rayons roses et bleus, barrés d’un signe rouge. Supprimer les rayons et diffuser une planète sur les deux postes libérés.',
    plug:'Fiches vidéo. Trois connecteurs alignés à tête cylindrique argentée et manchons rouge, jaune et blanc avec ombres mauves.',
    reel:'Bobine de film. Grande roue argentée à six ouvertures noires réparties autour du moyeu central bleu nuit.',
    mic:'Micro sur pied. Capsule ovale bleu lavande, grille de cinq fentes noires, voyant rouge et pied en métal gris.',
    switch:'Table de mixage. Plateau horizontal mauve foncé, sept glissières à curseurs roses alignés en forme de vague.',
    camera:'Caméra de studio. Deux bobines violettes sur un boîtier gris, objectif évasé à lentille cyan tourné vers la droite.',
    ticket:'Poste de contrôle. Tube cathodique épais montrant un soleil safran descendant sur une grille fuchsia en perspective.'
  },
  [dark]:{
    sun:'Balcon de l’éclipse. Disque bleu nuit légèrement décalé dans une couronne safran aux pointes inégales. Plancher rouge à chevrons dorés et deux torchères inclinées.',
    nest:'Hutte aux plumes. Fût de bois sombre et corbeille surélevée à deux lanternes. Cinq pans de couverture ocre et rouge sous un panache violine.',
    lantern:'Maison du veilleur. Hutte sur tronc à couverture rouille pointue, une grande lanterne au faîte et deux petites à la façade.',
    fangs:'Aiguilles de la faille. Trois éclats de roche noire aux arêtes de feu. La pointe centrale dépasse les deux autres de plusieurs coudées.',
    roots:'Racines de la cime. Cinq rejets cuivrés noueux resserrés au milieu et ouverts en éventail, rehauts mandarine.',
    crown:'Corbeille à fanion. Cabane en vannerie sombre posée sur une souche, toit en feuilles orangées avec fanion rouge et deux feux de façade.',
    tent:'Tente des hauteurs. Toile triangulaire brique entrouverte sur du noir et une petite lampe de sol à droite.',
    pass:'Dentelle d’ombre. Sept aiguilles sombres de basalte striées d’orange entre deux piquets à lanternes. À l’ouverture les pointes s’effacent et les piquets gardent une balise verte.',
    needle:'Épine du ravin. Trois longues pointes resserrées, rouge brun dans la lumière et presque violettes à l’ombre.',
    drums:'Tambour du passage. Peau ovale beige bien tendue sur un petit fût vermillon aux longues attaches jaune orangé.',
    moss:'Plume de roche. Deux petits éventails de feuilles rouge prune, nervures de braise, au ras du sol.',
    shells:'Galets chauds. Trois pierres sphériques orange clair serrées en pyramide, reflets blancs et ombre pourpre.',
    pier:'Ponton suspendu. Planches d’acajou jointives et deux piquets épais avec une corde souple au centre.',
    beacon:'Veilleuse. Lanterne ovale de verre jaune tenue par deux cercles bruns sur un long pied de bois rayé.',
    frond:'Fougères de braise. Deux grandes touffes de feuilles pointues pourpres et nervures cuivre disposées comme des ailes.'
  },
  [cars]:{
    zoo:'Indicateur du zoo. Grande flèche vert pomme bordée de crème pointant à droite, trois traces de pattes, trois ballons de fête. Deux poteaux orange plantés dans des massifs de fleurs roses.',
    station:'Station-service. Façade menthe, bandeau rouge et jaune, verrière bleue à montants blancs et médaillon de la goutte rouge au centre.',
    garage:'Atelier de la route. Façade bleue et auvent rouge, rideau d’acier à demi levé, pneu noir et or au sommet.',
    wash:'Lavage automatique. Portique bleu piscine sous une guirlande de bulles. Deux grands rouleaux de brosses cyan encadrent le passage noir.',
    pump:'Pompe du rond-point. Corps rouge à voyant jaune, compteur à trois rouleaux sombres sur fond ivoire, flexible noir en boucle à droite.',
    tower:'Horloge municipale. Colonne jaune, cadran rond sur boîte bleu clair, aiguilles lisibles et toit pyramidal rouge.',
    palm:'Palmier de la station. Fût à fibres rousses et couronne de sept grandes palmes en lame vert lime.',
    tree:'Arbre du terre-plein. Une boule de feuillage vert tendre en trois tons sur un court tronc brun.',
    bush:'Haie taillée. Trois boules de feuilles jointives vert vif légèrement plus hautes au centre.',
    bus:'Car scolaire. Carrosserie jaune de profil, cinq fenêtres bleues à reflets en diagonale, bande noire et deux roues à gomme sombre.',
    pass:'Barrière routière. Lisse claire à cinq bandes rouges entre deux feux rouges sur mâts jaunes. Retirer la lisse et passer les deux feux au vert pour la variante ouverte.',
    caravan:'Caravane du rond-point. Large caisse crème à bande verte et cinq fenêtres, coffre de toit rouge, deux roues visibles côté rue.',
    paws:'Panneau animalier. Silhouette de patte noire sur un carré crème à bordure épaisse, pied métallique à socle noir.',
    pond:'Bassin de repos. Trois rides blanches elliptiques sur l’eau bleue et une corolle rose légèrement décentrée à droite.',
    flower:'Plate-bande. Cinq fleurs simples rouges et crème en petit arc sur une banquette de gazon ovale.'
  },
  [stars]:{
    ring:'Anneau suspendu de la canopée. Deux lianes vertes, cerceau orange à filets or et huit gemmes roses et cyan. Grande étoile double flottant au centre, buissons sous le cercle.',
    flytrap:'Plante carnivore. Deux amples mâchoires rose framboise à dents crème et lèvres orangées au sommet d’une tige verte sinueuse.',
    vine:'Rideau végétal. Cinq lianes tordues grimpent en parallèle. Trois corolles roses alternent avec deux fruits cuivrés.',
    bloom:'Fleurs des hauteurs. Corolle rose géante à cœur jaune flanquée de deux marguerites orangées plus basses.',
    palm:'Palmier de la canopée. Tronc vert articulé et sept palmes à nervures jaunes. Trois gros fruits orange sont groupés sous les pointes.',
    aster:'Aster. Rosace de six pétales bleu lavande autour d’un cœur jaune devant un faisceau de feuilles vert pomme.',
    star:'Borne de la cime. Étoile épaisse jaune d’or à cabochon turquoise sur un petit socle vert mousse.',
    pass:'Pont de perles. Deux montants émeraude étoilés soutiennent sept grosses perles bleu clair en guirlande et une étoile rouge au milieu. Retirer la guirlande et l’étoile rouge pour l’ouverture.',
    rope:'Échelle de lianes. Deux branches vert brillant aux coudes minces et quatre traverses rapprochées couleur abricot.',
    frost:'Fleur de rosée. Six pétales bleu glacier et cœur doré entre deux bouquets de larges feuilles vertes.',
    lily:'Lys du chemin haut. Rosace rose à pistil rond d’or et frondes vertes dentées à la base.',
    bars:'Barreaux de traversée. Deux barres or horizontales et cinq prises orange, étoile sous la prise centrale et poteaux bleus.',
    shoot:'Jeune pousse. Petite tête carnivore à mâchoires rouges et dents crème sur une haute tige coudée au pied duveteux.',
    net:'Treillis des baies. Croiser quatre liens et cinq tiges articulées en un filet vert, ajouter trois grandes fleurs roses et deux fruits ronds.',
    ladder:'Échelle de la rive. Six barreaux jaunes entre deux tiges vertes terminées par une paire d’étoiles dorées.'
  }
};

function centre(world,plan,brief){
  return {plan,ground,prop,air,sprites:sprites[world],brief};
}
export default {
  [island]:centre(island,castle,'Faire courir les douves entre moulin, verger et château. Les voies de pierre ocre se divisent devant la borne turquoise. Celle de gauche traverse le passage à palissade entre moulin et herse, celle de droite contourne la tour par le bassin au nénuphar. Garder les toits de chaume et les poivrières framboise visibles depuis le verger.'),
  [woods]:centre(woods,rescue,'Entourer la cage à serrure d’or de grands champignons, d’un foyer creusé dans une souche et de deux cours d’eau obliques. Les pontons bifurquent au-dessus des rapides. À l’est de la cage, deux lianes retiennent la traverse qui rejoint la route des hauteurs. La voie de l’ouest reste accessible par la source.'),
  [junk]:centre(junk,salvage,'Mettre en scène un tri de carcasses sur un parvis de tôles et de flaques d’huile. Le convoyeur soulève quatre pneus vers la pince. La voie de sortie est barrée à son extrémité droite. Passer par la zone de compactage, puis traverser les allées en créneau derrière les blocs de ferraille pour revenir à la grue.'),
  [kelp]:centre(kelp,cove,'Faire glisser les couloirs de sable turquoise en courbes brisées autour du coquillage habité et des grands bouquets de varech. Prolonger la branche ouest entre les rochers mauves et la maison. Garder la perle seule au milieu du courant, le récif de corail rouge au-delà du filet sur la branche est et le coffre au sud.'),
  [tube]:centre(tube,channels,'Étirer des conducteurs bleus et roses entre des cadres rectangulaires emboîtés. Cinq chaînes surplombent la régie. Le passage brouillé jouxte la cassette, la parabole est à droite et les fiches du signal se trouvent tout à gauche. Dessiner le parcours de zapping en marches carrées sur le pourtour supérieur.'),
  [dark]:centre(dark,eclipse,'Suspendre des passerelles rouge brun au-dessus d’un ravin d’obsidienne. Les corbeilles de bois aux toits de feuilles encadrent le disque noir ourlé de feu. À gauche, longer la hutte à plumes pour trouver la rangée d’épines. Les chemins de l’est coupent en diagonale sous les aiguilles et rejoignent la crête.'),
  [cars]:centre(cars,rally,'Marquer les voies goudronnées avec des tirets crème et les îlots avec de larges bandes de gazon. La station, la grande flèche du zoo à traces de pattes et le garage dominent le rond-point octogonal. Aller vers le portique de lavage en suivant la flèche. Le passage à feux lève la barrière sur le chemin du zoo.'),
  [stars]:centre(stars,swing,'Au-dessus des couronnes bleues et vertes, relier les plateformes par une succession de sentiers en arcs inversés ponctués d’étoiles. Placer l’anneau suspendu au-dessus de la branche médiane, entre les mâchoires de la fleur et les tiges à fruits. La chaîne de perles mène aux cimes par la droite. Garder les barreaux et l’échelle près de la rive sud.')
};
