import { TAU, cream, gold, ink, rect, line, poly, oval, glow, floor, at, stone, windowPane } from './mosaicFacadeBrushes.js';
import { path, block, run, site } from './mosaicStreetPlans.js';
import { STREET_ROUTES } from './mosaicStreetRoutes.js';
import { MOSAIC_PERSON_FOOT_OFFSET as FOOT } from './mosaicCityRuntime.js';
import { drawBiomeGround } from './mosaicBiomeGround.js';

const news='Early Edition', zinc='Fantomas', inn='La Petite Histoire de France', movie='Last Action Hero', pitch='Les Tuche';
const arena='Rocky', storm='Sharknado', beam='Skyline', gallery='The Da Vinci Code', ranch='Zorro';
const tower=(id,...base)=>block(id,'tower',...base);
const low=(id,...base)=>block(id,'plinth',...base);
const gate=(x,y,w)=>block('pass','gate',x,y,w,42);
const course=(id,...legs)=>run(...STREET_ROUTES[id].slice(3),...legs);

// The L bends around the news office, crossing the short delivery route twice.
function chicago(){
  const loop=[[126,247],[338,247],[478,107],[718,107],[827,216],[1128,216],[1244,100],[1581,100],[1740,259]];
  return {
    landmarks:[
      tower('press',250,425,238,167),low('papers',491,474,91,92),
      tower('pub',746,438,317,162),tower('clock',1162,434,118,167),
      tower('escape',1497,430,344,167),low('rail',967,77,206,93),
      low('bin',231,650,201,133),low('hydrant',1463,667,61,78),
      gate(1560,660,124),low('meter',1668,661,78,94),
      low('cab',304,922,284,115),low('box',635,919,115,123),
      low('booth',1072,913,148,138),low('seat',1424,918,199,99)
    ],
    flow:course(news,loop[1],loop[2],loop[4],loop[6],loop[7]),
    sites:[site('A',478,107,'Quai des rotatives','Press platform'),site('B',1740,804,'Carrefour du soir','Evening crossroads')],
    paths:[
      path('rail',82,...loop),
      path('rim',70,[126,247],[73,305],[73,936],[182,1040],[1740,1040],[1740,259]),
      path('news',79,[73,562],[397,562],[660,562],[816,633],[973,633],[1130,562],[1740,562]),
      path('office',55,[338,247],[397,307],[397,562],[397,803],[503,843],[503,916],[503,1040]),
      path('park',95,[73,785],[397,803],[875,803],[1097,765],[1330,804],[1740,804]),
      path('bends',61,[827,216],[990,302],[990,532],[973,633],[875,803],[875,1040]),
      path('clock',60,[1244,100],[1262,310],[1262,562],[1330,804],[1225,944],[1225,1040]),
      path('rear',53,[397,307],[701,286],[990,302],[1262,310],[1740,259]),
      path('door',64,[1560,562],[1560,804]),
      path('paper',57,[660,562],[583,707],[397,803]),
      path('stop',59,[973,633],[1097,765])
    ]
  };
}

function rooftops(){
  const peaks=[[103,270],[296,89],[487,219],[686,80],[909,246],[1104,94],[1289,213],[1504,68],[1740,245]];
  return {
    landmarks:[
      tower('mast',202,417,146,168),tower('dormer',536,440,231,141),
      tower('stacks',872,440,264,156),tower('tank',1199,416,107,174),
      tower('loft',1501,442,338,159),low('rope',868,90,137,86),
      low('pot',156,650,68,124),gate(276,662,147),low('pipe',404,665,98,133),
      low('vent',1536,659,238,154),low('skylight',282,925,236,117),
      low('case',671,915,124,111),low('dish',1136,923,196,104),
      low('search',1454,914,136,115)
    ],
    flow:course(zinc,peaks[1],peaks[3],peaks[4],peaks[5],peaks[7]),
    sites:[site('A',686,80,'Faîte des lucarnes','Dormer ridge'),site('B',282,1040,'Échelle de façade','Facade ladder')],
    paths:[
      path('ridge',62,...peaks),
      path('rim',50,[103,270],[72,369],[72,941],[180,1040],[1740,1040],[1740,245]),
      path('zinc',73,[72,555],[384,555],[548,613],[732,553],[889,660],[1100,547],[1264,653],[1399,554],[1740,554]),
      path('returns',70,[72,808],[478,808],[706,672],[909,799],[1125,671],[1358,810],[1740,810]),
      path('west',58,[487,219],[338,329],[338,494],[384,555],[276,555],[276,808]),
      path('bridge',62,[686,80],[701,324],[701,517],[732,553],[706,672]),
      path('passage',59,[1104,94],[1056,368],[1056,476],[1100,547],[1125,671]),
      path('chain',50,[1289,213],[1289,547],[1399,554],[1358,810],[1307,927],[1307,1040]),
      path('beam',60,[338,329],[701,294],[1056,293],[1289,263]),
      path('drain',56,[548,613],[478,808],[547,926],[547,1040]),
      path('rope',52,[909,799],[889,660]),
      path('steps',76,[909,799],[858,906],[858,1040])
    ]
  };
}

function orders(){
  const lane=[[113,254],[282,130],[550,130],[672,252],[983,252],[1187,114],[1455,114],[1610,269],[1740,269]];
  return {
    landmarks:[
      tower('door',220,435,193,166),tower('ale',494,413,183,187),
      tower('counter',844,437,342,153),tower('hearth',1191,439,159,144),
      tower('pantry',1540,428,275,181),low('bell',828,92,115,117),
      low('bench',222,650,208,108),low('sack',1466,669,91,102),
      gate(1570,659,112),low('vat',1673,662,84,108),
      low('stew',332,914,384,100),low('cask',730,919,109,117),
      low('table',1163,917,294,101),low('bags',1467,895,143,131)
    ],
    flow:course(inn,lane[1],lane[2],lane[4],lane[5],lane[7]),
    sites:[site('A',1455,114,'Allée du cellier','Cellar aisle'),site('B',1740,797,'Cour des voyageurs','Travellers’ yard')],
    paths:[
      path('cellar',62,...lane),
      path('door',77,[113,254],[57,350],[57,948],[177,1040],[1740,1040],[1740,269]),
      path('rush',96,[57,555],[604,555],[718,613],[997,613],[1081,556],[1740,556]),
      path('board',83,[57,779],[432,779],[714,719],[987,719],[1240,797],[1740,797]),
      path('kegs',58,[282,130],[356,278],[356,555],[462,635],[432,779]),
      path('stove',62,[672,252],[632,336],[632,555],[604,555]),
      path('attic',61,[356,278],[672,252],[983,252],[1060,329],[1060,556],[1081,556]),
      path('west',59,[718,613],[714,719],[586,854],[586,1040]),
      path('aisle',68,[997,613],[987,719],[885,824],[885,1040]),
      path('flour',54,[1187,114],[1351,285],[1351,556],[1322,712],[1240,797]),
      path('lift',62,[1570,556],[1570,797],[1570,1040])
    ]
  };
}

function cinema(){
  const film=[[109,246],[299,246],[475,79],[729,79],[896,236],[1091,96],[1364,96],[1518,248],[1740,248]];
  return {
    landmarks:[
      tower('poster',224,436,139,152),tower('booth',566,424,285,172),
      tower('screen',980,439,330,147),low('ticket',1224,434,101,132),
      tower('curtain',1518,437,306,162),low('projector',921,76,151,82),
      low('ropes',171,656,92,113),gate(296,651,149),low('snack',421,662,94,106),
      low('seats',1554,659,226,137),low('seats-back',362,915,388,108),
      low('reel',705,907,101,118),low('seats-side',1162,920,279,110),
      low('box',1464,912,117,129)
    ],
    flow:course(movie,film[1],film[2],film[4],film[6],film[7]),
    sites:[site('A',729,79,'Couloir de la cabine','Booth corridor'),site('B',1162,1040,'Sortie de salle','Theater exit')],
    paths:[
      path('perforations',72,...film),
      path('side',67,[109,246],[64,316],[64,927],[160,1040],[1740,1040],[1740,248]),
      path('fanfare',80,[64,554],[676,554],[989,653],[1276,554],[1740,554]),
      path('floor',73,[64,785],[586,785],[817,737],[989,653],[1147,741],[1370,792],[1740,792]),
      path('seat',63,[676,554],[586,785],[610,896],[610,1040]),
      path('stairs',66,[1276,554],[1370,792],[1362,1040]),
      path('rear',58,[299,246],[354,347],[354,554],[296,554],[296,785]),
      path('hall',58,[354,347],[423,276],[765,276],[896,236],[1330,290],[1518,248]),
      path('cone',63,[765,276],[765,441],[772,584],[817,737],[817,1040]),
      path('frame',58,[1330,290],[1320,554],[1276,554]),
      path('first',65,[586,785],[899,827],[1176,808],[1370,792])
    ]
  };
}

function football(){
  const walk=[[117,258],[242,102],[478,102],[662,215],[921,130],[1132,254],[1294,112],[1518,103],[1740,251]];
  return {
    landmarks:[
      tower('shed',193,432,138,182),tower('house',484,428,289,171),
      low('goal',874,446,273,143),tower('fries',1186,431,163,162),
      tower('roof',1540,445,304,139),low('boots',750,77,117,75),
      low('fence',255,646,274,114),low('flag',1473,650,48,122),
      gate(1565,653,127),low('post',1669,659,74,120),
      low('car',315,907,235,111),low('ball',632,909,110,81),
      low('bench',1148,922,264,107),low('tree',1450,900,165,127)
    ],
    flow:course(pitch,walk[1],walk[3],walk[4],walk[5],walk[7]),
    sites:[site('A',242,102,'Fond du jardin','Back garden'),site('B',1740,782,'Entrée du terrain','Pitch entrance')],
    paths:[
      path('walk',77,...walk),
      path('street',105,[117,258],[65,384],[65,895],[201,1040],[1740,1040],[1740,251]),
      path('school',73,[65,550],[420,550],[545,636],[1199,636],[1326,550],[1740,550]),
      path('pitch',73,[545,636],[545,805],[1199,805],[1199,636]),
      path('goal',64,[420,550],[1235,550],[1326,550]),
      path('wall',54,[242,102],[304,327],[304,550],[420,550]),
      path('house',58,[662,215],[678,365],[678,550]),
      path('lane',61,[304,296],[662,215],[1132,254],[1336,318],[1336,550],[1199,636]),
      path('players',77,[65,803],[545,805],[483,949],[483,1040]),
      path('swing',76,[1199,805],[1536,782],[1740,782]),
      path('key',62,[1565,550],[1565,782]),
      path('midfield',63,[874,550],[874,1040]),
      path('bench',57,[1353,795],[1331,906],[1331,1040])
    ]
  };
}

function spectrum(){
  const tiers=[[101,247],[363,93],[616,188],[838,85],[1103,188],[1371,96],[1567,184],[1740,242]];
  return {
    landmarks:[
      tower('board',246,424,191,174),tower('red',529,434,177,154),
      tower('ring',846,438,338,159),tower('blue',1170,434,175,154),
      tower('stands',1532,431,263,154),low('sign',859,274,142,75),
      low('bag',169,653,79,107),gate(282,654,132),low('bell',402,663,96,106),
      low('desk',1536,659,239,107),low('seats',268,920,233,129),
      low('scales',636,904,122,126),low('belt',1117,921,189,111),
      low('bench',1468,905,222,107)
    ],
    flow:course(arena,tiers[1],tiers[2],tiers[3],tiers[4],tiers[6]),
    sites:[site('A',838,85,'Sommet des tribunes','Top of the stands'),site('B',846,1040,'Entrée des boxeurs','Fighters’ entrance')],
    paths:[
      path('stands',79,...tiers),
      path('rim',70,[101,247],[67,358],[67,938],[174,1040],[1740,1040],[1740,242]),
      path('ringside',90,[67,555],[640,555],[846,616],[1050,555],[1740,555]),
      path('lower',95,[67,789],[561,789],[846,749],[1132,789],[1740,789]),
      path('entry',104,[846,616],[846,1040]),
      path('left',63,[363,93],[390,273],[390,554],[282,555],[282,789]),
      path('right',63,[1371,96],[1323,275],[1323,552],[1284,700],[1132,789]),
      path('landing',60,[390,273],[645,273],[649,555],[561,789],[482,934],[482,1040]),
      path('rafter',62,[1323,275],[1045,275],[1050,555],[1132,789],[1284,825],[1284,921],[1284,1040]),
      path('red',61,[616,188],[645,273]),
      path('blue',61,[1103,188],[1045,275]),
      path('ribbon',62,[561,789],[640,688],[846,616],[1050,688],[1132,789])
    ]
  };
}

function pier(){
  const surge=[[92,248],[293,114],[535,109],[732,253],[937,115],[1191,209],[1336,93],[1572,185],[1740,232]];
  return {
    landmarks:[
      tower('guard',257,423,239,168),tower('wheel',624,435,249,168),
      low('sign',961,433,120,139),low('fin',1206,451,144,135),
      tower('truck',1535,447,292,150),low('cone',804,88,102,79),
      low('breakers',266,644,285,112),low('float',1460,644,96,93),
      gate(1575,640,120),low('chain',1675,644,75,92),
      low('boat',330,920,312,115),low('anchor',676,918,128,128),
      low('fence',1157,922,277,114),low('motor',1499,910,121,102)
    ],
    flow:course(storm,surge[1],surge[3],surge[4],surge[6],surge[7]),
    sites:[site('A',1336,93,'Poste météo','Weather station'),site('B',330,1040,'Cale des vedettes','Boat slip')],
    paths:[
      path('swell',81,...surge),
      path('shore',72,[92,248],[57,436],[57,897],[191,1040],[1740,1040],[1740,232]),
      path('ramp',127,[57,776],[483,776],[625,721],[787,611],[978,562],[1146,591],[1339,727],[1454,775],[1740,775]),
      path('pier',94,[57,540],[434,540],[599,579],[787,611],[935,757],[1087,806],[1339,727]),
      path('braces',59,[293,114],[446,319],[434,540],[483,776],[558,916],[558,1040]),
      path('back',64,[446,319],[732,253],[1191,209],[1368,303],[1572,185]),
      path('rescue',62,[732,253],[816,352],[787,611],[770,771],[821,948],[821,1040]),
      path('beam',66,[1368,303],[1368,547],[1339,727]),
      path('gate',61,[1368,547],[1575,547],[1575,775]),
      path('east',54,[1575,547],[1740,547]),
      path('raft',63,[1087,806],[1345,810],[1375,947],[1365,1040]),
      path('flood',55,[911,237],[1068,379],[1049,559])
    ]
  };
}

function marina(){
  const skyline=[[108,258],[289,258],[445,105],[720,105],[896,227],[1080,99],[1328,99],[1481,252],[1740,252]];
  return {
    landmarks:[
      tower('villa',238,434,204,147),low('pool',534,462,159,99),
      tower('column',920,441,355,144),tower('scope',1228,454,104,121),
      tower('penthouse',1521,426,275,179),low('vent',871,77,153,95),
      low('rails',163,633,101,93),gate(286,642,133),low('frond',410,650,102,154),
      low('lounge',1538,650,241,141),low('chair',310,916,257,100),
      low('boat',659,916,187,115),low('hull',1134,924,243,103),low('mast',1478,918,133,117)
    ],
    flow:course(beam,skyline[1],skyline[2],skyline[4],skyline[6],skyline[7]),
    sites:[site('A',108,258,'Toit des résidences','Residential roof'),site('B',1740,810,'Ponton du levant','Eastern dock')],
    paths:[
      path('city',71,...skyline),
      path('rim',58,[108,258],[65,379],[65,943],[169,1040],[1740,1040],[1740,252]),
      path('rim-pool',73,[65,551],[697,551],[883,608],[1128,551],[1740,551]),
      path('view',89,[65,810],[514,810],[680,715],[883,782],[1052,711],[1235,810],[1740,810]),
      path('pool',63,[697,551],[680,715],[514,810],[514,1040]),
      path('scope',56,[1128,551],[1052,711],[1235,810],[1336,927],[1336,1040]),
      path('axis',92,[883,608],[883,1040]),
      path('lift',69,[286,551],[286,810]),
      path('balcony',61,[289,258],[412,334],[412,551],[514,551],[680,715]),
      path('south',63,[1481,252],[1333,299],[1333,551],[1235,810]),
      path('hex',67,[412,334],[690,253],[896,227],[1131,259],[1333,299]),
      path('west',58,[690,253],[697,551]),
      path('east',58,[1131,259],[1128,551])
    ]
  };
}

function museum(){
  const vault=[[87,245],[261,245],[261,99],[593,99],[593,211],[1036,211],[1036,99],[1399,99],[1399,245],[1740,245]];
  return {
    landmarks:[
      tower('gatehouse',200,433,147,163),tower('prism',476,439,232,157),
      tower('hall',879,437,374,154),tower('canvas',1197,436,133,154),
      tower('arch',1523,443,293,145),low('rosette',825,76,151,87),
      low('lantern',211,648,156,109),low('easel',1454,668,91,120),
      gate(1563,648,117),low('case',1671,646,88,118),
      low('chest',302,923,238,112),low('plinth',670,915,130,128),
      low('panel',1155,921,210,119),low('desk',1447,912,164,103)
    ],
    flow:course(gallery,vault[1],vault[3],vault[4],vault[6],vault[8]),
    sites:[site('A',593,99,'Palier des verrières','Glass roof landing'),site('B',302,1040,'Réserve des cadres','Frame store')],
    paths:[
      path('vault',75,...vault),
      path('terrace',61,[87,245],[67,245],[67,1040],[1740,1040],[1740,245]),
      path('suite',104,[67,565],[1740,565]),
      path('gallery',101,[67,789],[1740,789]),
      path('nave',82,[879,565],[879,1040]),
      path('column',61,[261,245],[316,299],[316,565],[427,661],[427,789],[497,861],[497,1040]),
      path('west',73,[593,211],[643,276],[643,565],[427,661]),
      path('east',73,[1036,211],[1098,276],[1098,565],[1275,661],[1275,789],[1313,872],[1313,1040]),
      path('door',65,[1399,245],[1316,308],[1316,565],[1563,565],[1563,789]),
      path('meander',64,[427,661],[643,789],[879,565],[1098,789],[1275,661]),
      path('wall',54,[316,299],[643,276],[1098,276],[1316,308])
    ]
  };
}

function hacienda(){
  const roofs=[[121,236],[278,86],[565,86],[751,258],[971,100],[1201,259],[1398,88],[1616,88],[1740,245]];
  return {
    landmarks:[
      tower('stalls',223,420,188,181),tower('stable',500,420,165,180),
      tower('court',855,432,376,158),tower('bell',1202,424,144,178),
      tower('wing',1542,430,246,156),low('vines',791,89,116,75),
      low('trough',154,658,89,126),gate(281,649,146),low('cactus',413,652,94,128),
      low('cart',1541,650,257,146),low('orange',254,926,154,124),
      low('bench',604,929,233,101),low('fountain',1137,924,245,114),
      low('well',1448,900,164,103)
    ],
    flow:course(ranch,roofs[1],roofs[3],roofs[4],roofs[5],roofs[7]),
    sites:[site('A',971,100,'Balcon du domaine','Estate balcony'),site('B',254,1040,'Porte de l’oranger','Orange tree gate')],
    paths:[
      path('zigzag',74,...roofs),
      path('rim',65,[121,236],[61,313],[61,920],[152,1040],[1740,1040],[1740,245]),
      path('upper',87,[61,555],[625,555],[855,604],[1088,555],[1740,555]),
      path('court',94,[61,782],[584,782],[855,741],[1157,782],[1740,782]),
      path('arcades',63,[278,86],[368,258],[368,555],[281,555],[281,782]),
      path('entry',65,[368,258],[751,258],[1201,259],[1351,309],[1351,555]),
      path('yard',62,[625,258],[625,555],[525,662],[584,782],[415,830],[408,941],[408,1040]),
      path('porch',62,[1088,258],[1088,555],[1229,674],[1157,782],[1308,823],[1308,907],[1308,1040]),
      path('stalls',68,[525,662],[855,741],[1229,674],[1351,555]),
      path('fountain',83,[855,604],[855,1040])
    ]
  };
}

// Substrate, walking surface, shadow, edging and markings.
const palette={
  [news]:['#98766a','#514654','#322942','#bf9a78','#f9d5a4'],
  [zinc]:['#272645','#667488','#172338','#b7c8c0','#ffe2a6'],
  [inn]:['#6f3a2a','#ab693b','#4f2321','#dd9851','#ebbc80'],
  [movie]:['#351725','#762137','#251126','#dd8e44','#fac862'],
  [pitch]:['#638b4e','#b5946f','#70564c','#dcbd89','#ffefc0'],
  [arena]:['#1b243e','#334772','#10152d','#6587a7','#e8fafa'],
  [storm]:['#286681','#526379','#213544','#91c5be','#f5d274'],
  [beam]:['#161933','#274664','#101930','#4489af','#5ce8ff'],
  [gallery]:['#9b5535','#732537','#311829','#df9c50','#feda88'],
  [ranch]:['#d98952','#e5b776','#8e4934','#ffd198','#8a633e']
};
const white='#fff8dc',blue='#6dcddf',red='#f15254',steel='#65748b';
const night='#141528',green='#7bf4ab',bronze='#ac7845',cyan='#79edff';

function dash(c,points,tint,width,on,off){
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
function tiles(c,w,h,shade,offset=0){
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
function groundBase(c,u){
  if(u===news){
    tiles(c,72,37,'#573e435e',36);
    for(let i=0;i<425;i++){
      const x=i*113%1805,y=i*331%1120-24;
      rect(c,x,y,3+i%19,2,i%2?'#3a253c73':'#e2af8366');
    }
    for(const [x,y] of [[942,374],[198,527],[334,718],[1045,908],[1365,335],[1505,802]]){
      oval(c,x,y,29,18,'#574257',ink);oval(c,x,y,22,12,null,'#87737b',3);
      for(let j=0;j<4;j++)rect(c,x-12+j*7,y-7,4,14,ink);
    }
  }else if(u===zinc){
    for(let j=0;j<8;j++){
      const y=j*152-45;
      for(let i=-1;i<12;i++){
        const x=i*177+j%2*71;
        const tint=(i+j)%3?'#3f415e':'#56465c';
        floor(c,x,y,175,148,tint);
        for(let l=0;l<3;l++)for(let k=0;k<6;k++){
          const a=x+13+k*26,b=y+16+l*42;
          rect(c,a,b,13,25,ink);
          rect(c,a+1,b+1,11,15,(i*l+k+j)%4?'#6a5660':'#b37d55');
          rect(c,a+6,b+1,2,17,'#513745');
        }
      }
    }
    // Panel seams run down the pitched faces, independent of walkway direction.
    for(const [x,y,w,h] of [[307,259,471,342],[623,258,541,361],[1088,232,617,383],[20,783,765,303],[913,771,794,326]]){
      poly(c,[[x,y+h],[x+61,y],[x+w-50,y],[x+w,y+h]],'#526176',night,6);
      for(let i=0;i<13;i++){
        const a=x+63+i*(w-115)/12,b=x+i*w/12;
        line(c,[[a,y],[b,y+h]],'#3c4e65',7);
        line(c,[[a+2,y],[b+2,y+h]],'#a7b3b8',2);
      }
      rect(c,x+49,y-3,w-87,9,'#a3b2bd');
    }
  }else if(u===inn){
    for(let y=-24;y<1150;y+=41){
      rect(c,0,y,1815,38,(y+24)%82?'#80482d':'#874d2b');
      rect(c,0,y+2,1815,3,'#b6733c');
      for(let x=-100+(y+24)%157;x<1810;x+=177){
        rect(c,x,y,4,38,'#4e2a24');
        for(const h of [6,29])rect(c,x+9,y+h,4,4,'#402129');
        line(c,[[x+22,y+21],[x+49,y+15],[x+101,y+18],[x+129,y+14]],'#542c2444',3);
      }
    }
  }else if(u===movie){
    for(let j=0;j<21;j++)for(let i=0;i<25;i++){
      const x=i*78+(j%2?39:0),y=56*j;
      diamond(c,x,y,34,25,'#4d2132','#73263b');
      star(c,x,y,8,'#be874b',null);
    }
    for(const y of [265,797])rect(c,0,y,1806,12,'#ba6152');
  }else if(u===pitch){
    for(let i=0;i<18;i++)rect(c,i*106,-FOOT,106,1120,i%2?'#6a914e':'#5d8344');
    for(let i=0;i<623;i++){
      const x=i*149%1806,y=i*117%1110-19;
      line(c,[[x-5,y-3],[x,y],[x+2,y-8]],i%2?'#335f4385':'#e8e56980',2);
      if(i%11===0)oval(c,x-10,y-4,2,2,cream);
    }
  }else if(u===arena){
    for(let j=0;j<17;j++){
      const y=j*69;
      for(let i=0;i<32;i++){
        const x=i*58+(j%2?29:0);
        floor(c,x-22,y-24,44,42,'#12203a');
        rect(c,x-18,y-19,36,13,(i+j)%4?'#294074':'#773247');
        rect(c,x-17,y+2,34,12,'#263961');
      }
    }
  }else if(u===storm){
    for(let i=0;i<455;i++){
      const x=i*83%1805,y=i*279%1116-20;
      const tint=i%2?'#1a4a668f':'#6dc8cd7a';
      line(c,[[x-18,y+4],[x+1,y-4],[x+17,y],[x+26,y-3]],tint,i%5+1);
    }
    for(const [x,y,w,h] of [[60,301,823,252],[210,805,685,238],[1325,762,469,292]]){
      floor(c,x,y,w,h,'#6e5143');
      for(let i=3;i<w-16;i+=19){
        rect(c,x+i,y+2,16,h-4,(i%3)?'#9a7656':'#b38565');
        for(let j=0;j<5;j++)rect(c,x+i+5,y+8+j*(h-17)/4,4,3,'#4f3c3b');
      }
    }
  }else if(u===beam){
    for(let i=0;i<23;i++){
      const x=i*83,y=486-i*233%308,h=689-y;
      floor(c,x,y,79,h,'#1c2748');
      for(let j=0;j<h-20;j+=23)for(let k=0;k<4;k++){
        rect(c,x+6+k*19,y+j+7,11,14,(j*i+k*7)%4?'#273460':'#d99c67');
      }
    }
    rect(c,0,690,1810,450,'#123354');
    for(let i=0;i<361;i++){
      const x=i*97%1801,y=697+i*189%402;
      rect(c,x,y,i%2?22:47,2+(i%3),i%5?'#28668e':'#b2bfb147');
    }
    floor(c,212,324,1342,506,'#27354f','#152541');
    for(let i=0;i<18;i++)rect(c,215+i*78,324,3,507,'#15243b');
    for(let i=0;i<8;i++)rect(c,212,324+i*68,1342,3,'#172841');
  }else if(u===gallery){
    for(let i=0;i<30;i++)for(let j=-4;j<40;j++){
      const x=i*62,y=j*34,offset=i%2?0:26,end=26-offset;
      poly(c,[[x,y+offset],[x+62,y+end],[x+62,y+end+34],[x,y+offset+34]],(j+i)%2?'#985538':'#ae653a','#74422e',2);
      line(c,[[x+3,y+offset+5],[x+60,y+end+5]],'#d38a4b',2);
    }
  }else{
    tiles(c,54,38,'#7f482f75',27);
    for(let i=0;i<179;i++){
      const x=i*451%1812,y=i*159%1130-32;
      rect(c,x,y,18,3,'#fbd6875e');
      if(i%7===0)diamond(c,x+38,y,7,5,'#b36d41',null);
    }
  }
}

function paving(c,u,paths){
  const [,surface,shade,trim,paint]=palette[u];
  const layers=u===zinc?[[shade,17],[trim,12],[surface,0]]:[[shade,19],[trim,14],[shade,6],[surface,0]];
  for(const [tint,expand] of layers){
    for(const p of paths){
      let t=tint;
      if(u===storm&&tint===surface&&!['ramp','swell','shore'].includes(p.id))t='#a5825d';
      line(c,p.points,t,p.width+expand);
    }
  }
  for(const {points:p,width:w,id} of paths){
    switch(u){
      case news:
        if(id==='rail'){
          dash(c,p,'#302633',w-9,6,9);
          line(c,p,'#b39d8b',45);line(c,p,'#483844',38);
          dash(c,p,'#2d1f2c',38,5,10);
        }else if(w>=70)dash(c,p,paint,4,30,19);
        else dash(c,p,'#84757a86',w-12,2,34);
        break;
      case zinc:
        dash(c,p,'#32365872',w-6,3,32);
        dash(c,p,paint,3,8,36);break;
      case inn:
        dash(c,p,'#7f432b8e',w-5,3,23);
        dash(c,p,'#ffd57a91',4,3,20);break;
      case movie:
        dash(c,p,'#b545547e',w-17,8,16);
        dash(c,p,paint,6,6,29);break;
      case pitch:
        dash(c,p,'#714c2a42',w-18,5,18);
        if(w>=75)dash(c,p,'#fce0a9a4',5,23,21);
        break;
      case arena:
        dash(c,p,'#15193167',w-11,4,36);
        dash(c,p,paint,4,6,24);break;
      case storm:
        if(['ramp','swell','shore'].includes(id))dash(c,p,paint,5,33,23);
        else{
          dash(c,p,'#392c2b85',w-2,3,16);
          dash(c,p,'#f7d1978c',w-4,1,16);
        }break;
      case beam:
        dash(c,p,'#10142e77',w-8,3,49);
        dash(c,p,paint,3,18,38);break;
      case gallery:
        dash(c,p,'#5316309a',w-4,3,22);
        dash(c,p,paint,5,5,33);break;
      case ranch:
        dash(c,p,'#ad693764',w-2,3,27);
        dash(c,p,'#fff5b999',4,11,24);break;
    }
  }
}

function chicagoMarks(c){
  for(const [x,y] of [[335,562],[1145,562],[1438,804],[618,803]]){
    for(let i=0;i<5;i++)rect(c,x+i*15,y-26,9,55,'#eed0a6');
  }
  // Newsprint lines across the pavement run to the door of the pub.
  for(let i=0;i<6;i++)at(c,646+i*49,693-44*Math.sin(i/2),()=>{
    c.rotate(.3*Math.cos(i));
    floor(c,-10,-14,20,28,'#f7e3bb','#905746');
    rect(c,-7,-10,14,4,'#a53e3d');
    for(let j=0;j<3;j++)rect(c,-7,-1+j*4,11,1,steel);
  });
  for(const x of [348,406])for(const y of [228,342]){
    floor(c,x-8,y-7,18,28,'#68493d');rect(c,x-6,y-7,12,6,cream);
  }
}
function roofMarks(c){
  for(const [x,y,ang] of [[482,585,.33],[791,593,.55],[993,609,-.47],[587,740,-.52],[1225,727,.5]]){
    at(c,x,y,()=>{
      c.rotate(ang);
      floor(c,-51,-26,102,52,'#825940');
      for(let j=0;j<8;j++){
        rect(c,-48+j*12,-26,10,52,j%2?'#d8a16c':'#d09464');
        for(const k of [-22,17])rect(c,-44+j*12,k,3,3,ink);
      }
    });
  }
  for(const [x,y] of [[701,357],[1056,361],[1230,216],[858,856]]){
    for(const s of [-1,1])floor(c,x+s*18,y,5,117,'#ba8d5b');
    for(let i=0;i<8;i++)rect(c,x-17,y+6+i*14,38,5,'#e3bf87');
  }
}
function rushes(c){
  for(let i=0;i<120;i++){
    const x=162+i*137%1452,y=584+i*79%224;
    line(c,[[x-7,y],[x+8,y+(i%3-1)*7]],i%2?'#e4b477a8':'#7b4821a5',2);
  }
  for(const [x,y] of [[726,662],[914,685],[1090,709]]){
    oval(c,x,y,34,20,'#50251f48');oval(c,x,y,15,8,null,'#562a1a99',3);
  }
  for(const x of [380,570,918,1109]){
    rect(c,x,758,16,5,'#f2c577');rect(c,x+17,767,6,12,'#9b5b2a');
  }
}
function filmstrip(c){
  at(c,842,678,()=>{
    c.rotate(-.08);
    floor(c,-242,-61,484,122,night,'#b78147');
    for(let i=-7;i<=7;i++)for(const y of [-54,44])rect(c,i*31-9,y,18,11,'#edd3a0');
    for(let i=-2;i<=2;i++){
      floor(c,i*93-41,-36,82,72,'#78364b','#361e2e');
      star(c,i*93,0,23,i?'#c67356':gold,null);
    }
  });
  for(const x of [442,585,1094,1247])for(let i=0;i<5;i++)rect(c,x,270+i*10,26,4,'#f9b979');
}
function chalk(c){
  // The crossing paths are mowed into the pitch, which is fully walkable.
  floor(c,506,533,743,327,'#619049','#365833');
  for(let i=0;i<10;i++)rect(c,508+i*74,534,74,324,i%2?'#56863d':'#65964c');
  for(let i=0;i<160;i++)rect(c,520+i*83%709,541+i*139%310,7,2,i%2?'#84b755':'#40763d');
  for(const s of [-1,1]){
    const x=874+s*345;
    line(c,[[874,549],[x,549],[x,842],[874,842]],white,4);
    line(c,[[874+s*163,550],[874+s*163,662],[874,662]],white,4);
    line(c,[[874+s*96,550],[874+s*96,598],[874,598]],white,4);
    line(c,[[x,571],[x-s*20,549]],white,4);
  }
  oval(c,874,638,5,4,white);
  c.beginPath();c.ellipse(874,639,89,52,0,.49,Math.PI-.49);c.lineWidth=4;c.strokeStyle=white;c.stroke();
  c.beginPath();c.ellipse(874,842,106,61,0,Math.PI,TAU);c.stroke();
  oval(c,874,838,5,5,white);
}
function contenders(c){
  for(const s of [-1,1]){
    const x=846+s*224,t=s<0?'#ab3643':'#3165a7';
    poly(c,[[x-50,549],[x+49,549],[846+59,785],[846-61,785]],t,'#dcdac6',4);
    for(let i=0;i<4;i++)star(c,846+s*(215-i*43),570+i*45,12,white,null);
  }
  floor(c,762,765,168,284,'#253253','#c0d7dc');
  for(let i=0;i<10;i++){
    line(c,[[782,797+i*26],[846,777+i*26],[909,797+i*26]],i%2?'#4c7499':'#dee7ee',4);
  }
  oval(c,846,740,83,45,'#1d2244',gold,5);
  for(let i=0;i<7;i++)star(c,792+i*18,741,8,i===3?white:gold,null);
}
function wave(c,x,y,w,tint){
  const points=[];
  for(let i=0;i<13;i++)points.push([x+w*i/12,y+7*Math.sin(i*1.6)]);
  line(c,points,tint,5);
}
function breakers(c){
  for(let i=0;i<6;i++){
    const x=319+i*184,y=739+47*Math.sin(i);
    oval(c,x,y,101,49,'#19738bb0');
    wave(c,x-76,y,162,'#91ced0b6');
    wave(c,x-45,y+22,79,'#c7ddd5');
  }
  for(let i=0;i<6;i++)rect(c,1360+i*16,753,9,57,'#fff4c18e');
  for(const x of [439,844,1266]){
    line(c,[[x,672],[x+33,657],[x+3,647]],'#fbe5b9',6);
  }
}
function landing(c){
  for(const s of [-1,1]){
    line(c,[[884,691],[884+s*140,608],[884+s*258,672],[884+s*138,752],[884,691]],'#74d9ff84',4);
    for(let j=0;j<6;j++){
      rect(c,883+s*(25+j*25),777-j*6,5,7,'#6fb9d8');
    }
  }
  oval(c,884,684,87,53,'#223b57','#57daff',3);
  oval(c,884,684,64,37,null,'#75e0ef',3);
  for(let i=0;i<6;i++){
    const a=i/6*TAU;
    diamond(c,884+74*Math.cos(a),684+45*Math.sin(a),5,7,white,null);
  }
  for(let j=0;j<15;j++){
    rect(c,760,831+j*14,258,12,j%2?'#3a4855':'#425d6a');
    rect(c,781,835+j*14,4,4,cream);rect(c,997,835+j*14,4,4,cream);
  }
}
function inlay(c){
  oval(c,879,675,154,97,'#46252b','#d49c55',5);
  oval(c,879,675,137,84,'#341d2d','#c47c3d',3);
  for(let i=0;i<16;i++){
    const a=i*TAU/16;
    diamond(c,879+125*Math.cos(a),675+76*Math.sin(a),6,5,i%2?gold:cream,null);
  }
  for(const s of [-1,1]){
    line(c,[[879,620],[879+s*84,724],[879,724]],gold,4);
    line(c,[[879,724],[879+s*84,620],[879,620]],'#c28f51',3);
  }
  diamond(c,879,672,25,30,'#dea05b',cream);
  for(let j=0;j<5;j++){
    const x=473+j*55;
    diamond(c,x,685-j*16,12,10,j%2?'#6b322d':'#e9b05d','#fdd584');
  }
}
function patio(c){
  oval(c,855,667,228,111,'#ab5939','#643631',3);
  oval(c,855,667,216,105,'#336c70',cream,5);
  oval(c,855,667,164,81,'#f0c682',cream,3);
  for(let i=0;i<20;i++){
    const a=i/20*TAU;
    diamond(c,855+190*Math.cos(a),667+92*Math.sin(a),13,8,i%2?'#f68a51':white,null);
  }
  for(let i=0;i<8;i++){
    const a=i/8*TAU;
    poly(c,[[855,667],[855+75*Math.cos(a-.3),667+37*Math.sin(a-.3)],[855+140*Math.cos(a),667+68*Math.sin(a)],[855+75*Math.cos(a+.3),667+37*Math.sin(a+.3)]],i%2?'#cd6742':'#397c7c',cream);
  }
  oval(c,855,667,19,12,cream,'#a9543f');
}
const floorDetails={
  [news]:chicagoMarks,[zinc]:roofMarks,[inn]:rushes,[movie]:filmstrip,[pitch]:chalk,
  [arena]:contenders,[storm]:breakers,[beam]:landing,[gallery]:inlay,[ranch]:patio
};
function ground(c,room,layout){
  drawBiomeGround(c,room,layout);
  const u=room.universe;
  const paths=layout.paths.filter(p=>!p.id.startsWith('outer-')||p.points[0][0]===1740||p.points[0][1]===1040);
  c.save();c.translate(0,FOOT);
  c.beginPath();c.rect(0,-FOOT,1805,1096+FOOT);c.clip();
  c.lineJoin='round';c.lineCap='butt';
  rect(c,0,-FOOT,1806,1096+FOOT,palette[u][0]);
  groundBase(c,u);
  paving(c,u,paths);
  floorDetails[u](c);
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

function stair(c,x,y,w,n,body,light){
  for(let i=0;i<n;i++){
    const a=w/2-i*6;
    floor(c,x-a,y-(i+1)*9,a*2,8,body);rect(c,x-a,y-(i+1)*9,a*2,3,light);
  }
}
function bench(c,x,y,w,paint){
  for(const s of [-1,1])floor(c,x+s*w*.39-5,y-63,10,57,steel);
  for(const h of [-76,-59,-42,-25])box(c,x-w/2,y+h,w,12,paint,'#d7a065');
}
function venetian(c,x,y,w,n,tint){
  for(let j=0;j<n;j++){
    rect(c,x,y+j*10,w,6,night);
    rect(c,x,y+j*10,w,2,tint);
  }
}
function grille(c,x,y,w,h,tint){
  for(let i=0;i<=w;i+=15)floor(c,x+i,y,3,h,tint);
  for(const a of [y,y+h-5])floor(c,x-4,a,w+8,5,tint);
}
function paper(c,x,y,w,h){
  floor(c,x,y,w,h,'#edd9ad','#4b3132');
  rect(c,x+3,y+3,w-6,5,'#aa4039');
  rect(c,x+4,y+11,w*.38,h*.3,'#554357');
  for(let i=0;i<4;i++)rect(c,x+w*.52,y+12+i*4,w*.36,2,steel);
  for(let i=0;i<3;i++)rect(c,x+4,y+h-14+i*4,w-8,2,bronze);
}
function chicagoArt(c,b){
  switch(b.id){
    case 'press':
      stone(c,-109,-151,218,146,'#5e3d39','#9d513f');
      floor(c,-112,-163,224,13,'#6b4c42');
      for(const x of [-75,-25,25,75])windowPane(c,x,-109,x<0);
      glass(c,-94,-89,188,74,'#29434a');
      for(const x of [-84,-41,2,45])paper(c,x,-75,38,53);
      break;
    case 'papers':
      box(c,-41,-105,82,101,'#b53836');
      floor(c,-34,-96,68,64,ink);
      paper(c,-26,-93,53,60);
      rect(c,-22,-23,41,7,night);break;
    case 'pub':
      stone(c,-148,-164,296,156,'#713c37','#8b493a');
      for(const x of [-122,-82,-42,0,42,82,122])windowPane(c,x,-129,x!==42);
      box(c,-153,-118,306,112,'#12493f','#d3ac69');
      for(const s of [-1,1]){
        for(let i=0;i<3;i++){
          const x=s*(60+i*31);
          glass(c,x-13,-85,26,54,'#9b4e32','#ffda7cbd');
          rect(c,x-13,-60,26,3,'#51282a');
          rect(c,x-1,-85,3,54,'#51282a');
        }
        floor(c,s*90-46,-28,95,9,'#b38558');
        shade(c,s===-1?-144:44,-92,100,7,'#2d7555','#e7dcb1');
      }
      floor(c,-34,-98,68,91,'#5b3325',bronze);glass(c,-26,-82,52,45,'#763b28','#ffcb76a8');
      oval(c,21,-29,4,4,gold);
      oval(c,0,-118,49,26,'#124133',gold,3);
      for(const x of [-12,0,12])oval(c,x,-116-Math.cos(x*.2)*7,9,8,'#75b861',cream,1);
      rect(c,-1,-114,2,13,cream);
      at(c,14,-9,()=>{c.rotate(-.08);paper(c,-19,-25,38,27);});
      break;
    case 'clock':
      box(c,-35,-113,70,108,'#5d403a','#db995d');
      for(const x of [-17,2])floor(c,x,-98,15,82,'#235455');
      clock(c,0,-131,49,cream,night);
      floor(c,-48,-174,96,7,bronze);
      break;
    case 'escape':
      stone(c,-157,-175,314,169,'#652d34','#904234');
      for(let j=0;j<3;j++)for(let i=-2;i<=2;i++)windowPane(c,58*i,-20-j*57,(j+i)%2===0);
      for(let j=0;j<3;j++)grille(c,-95,-41-j*56,189,23,'#4e4b54');
      for(let j=0;j<2;j++){
        const s=j===0?1:-1,y=-22-j*57;
        line(c,[[-66*s,y],[66*s,y-55]],ink,11);
        line(c,[[-66*s,y],[66*s,y-55]],steel,5);
      }
      break;
    case 'rail':
      for(let i=0;i<5;i++){
        const x=-89+i*36;
        line(c,[[x,-9],[x+17,-62],[x+35,-9]],'#954537',9);
      }
      for(const y of [-70,-13])floor(c,-99,y,198,11,'#703843');break;
    case 'bin':
      box(c,-96,-85,192,77,'#286359','#468175');
      for(const x of [-84,-36,12,60])rect(c,x,-77,17,51,'#204645');
      floor(c,-99,-97,198,13,'#375059');break;
    case 'hydrant':
      floor(c,-21,-72,42,65,'#bd3d37');oval(c,0,-72,25,13,red,ink);
      oval(c,0,-41,15,15,bronze,ink);oval(c,0,-41,9,9,night,cream);break;
    case 'meter':
      floor(c,-6,-86,12,81,steel);box(c,-29,-126,58,61,'#604252',steel);
      clock(c,0,-100,20,'#fcc36d',night);break;
    case 'cab':
      van(c,264,'#d9922c');box(c,3,-129,37,13,cream,gold);
      for(let i=0;i<12;i++)rect(c,-47+i*8,-62+(i%2)*6,8,6,night);
      break;
    case 'box':
      box(c,-47,-94,94,83,'#2e5178',steel);
      floor(c,-34,-75,68,14,night);floor(c,-18,-47,36,21,cream);break;
    case 'booth':
      box(c,-57,-150,114,144,'#344e5c','#afc2c2');
      glass(c,-46,-129,92,116,'#345577');
      floor(c,-13,-110,35,52,steel);
      line(c,[[-15,-108],[-30,-105],[-30,-70],[-15,-67]],night,10);
      rect(c,-45,-52,92,6,'#a4b9b9');break;
    case 'seat':bench(c,0,0,187,'#874431');break;
  }
}

// Zinc roofs. Differing cap heights separate the brick flues at a glance.
function flue(c,x,y,w,h,body){
  box(c,x-w/2,y-h,w,h,body,'#9fabb0');
  for(let i=0;i<4;i++)rect(c,x-w*.4+i*w*.25,y-h+5,3,h-9,'#acbdc563');
  floor(c,x-w*.56,y-h-8,w*1.12,12,steel);
  for(const s of [-1,1]){
    const a=x+s*w*.21,k=y-h-25+(s===1?6:0);
    floor(c,a-w*.14,k,w*.28,y-h-k-4,'#b85c3d');
    oval(c,a,k,w*.17,6,'#392c33','#e68453',3);
  }
}
function dormer(c,x,y,w,h,roof){
  box(c,x-w/2,y-h,w,h,'#c6af8a');
  for(const s of [-1,1]){
    const a=x+s*w*.21;
    glass(c,a-w*.18,y-h+9,w*.36,h-17,'#334963','#98c4d681');
    rect(c,a-2,y-h+9,4,h-16,'#e1caaa');
    rect(c,a-w*.18,y-h*.51,w*.36,5,'#e1caaa');
  }
  poly(c,[[x-w*.59,y-h],[x,y-h-w*.29],[x+w*.59,y-h]],roof);
  line(c,[[x-w*.6,y-h-1],[x,y-h-w*.29-2],[x+w*.6,y-h-1]],'#9bb2bf',5);
  oval(c,x,y-h-w*.11,w*.066,w*.065,night,'#cfc1aa');
}
function zincArt(c,b){
  switch(b.id){
    case 'mast':
      for(const x of [-51,51])line(c,[[x,-18],[0,-137]],steel,6);
      floor(c,-4,-223,8,203,'#9aafb9');
      for(let i=0;i<5;i++)floor(c,-49-i*4,-202+i*18,98+i*8,4,steel);
      oval(c,0,-223,6,7,red,ink);
      box(c,-51,-32,102,24,'#354861');break;
    case 'dormer':
      dormer(c,0,-8,188,106,'#263455');break;
    case 'stacks':
      for(const [x,w,h,t] of [[-83,59,86,'#5c687b'],[-14,70,139,'#7d8c99'],[63,60,106,'#506276']])flue(c,x,-22,w,h,t);
      box(c,-125,-32,250,27,'#475a73','#9ab0bd');
      for(let x=-100;x<=100;x+=40)rect(c,x,-22,5,10,cream);
      break;
    case 'tank':
      floor(c,-38,-131,76,108,steel);
      oval(c,0,-131,39,12,'#bed1d4',ink);
      for(const y of [-102,-60,-22])oval(c,0,y,39,10,null,'#26324b',5);
      rect(c,-27,-112,11,82,'#a3bbc6');
      floor(c,-47,-21,94,15,'#35465b');break;
    case 'loft':
      poly(c,[[-166,-8],[-137,-153],[136,-153],[166,-8]],'#334660');
      for(let i=-4;i<=4;i++)line(c,[[i*30,-150],[i*36,-9]],steel,3);
      for(const x of [-81,81])dormer(c,x,-17,112,83,'#263a52');
      floor(c,-150,-156,300,9,'#8b9eb1');break;
    case 'rope':
      for(let i=0;i<5;i++)oval(c,0,-39+i*5,56,14,null,'#cc9f59',5);
      line(c,[[30,-40],[54,-53],[50,-71],[19,-68]],cream,4);break;
    case 'pot':flue(c,0,-5,53,65,'#586d82');break;
    case 'pipe':
      line(c,[[-32,-11],[-32,-86],[23,-86],[23,-120]],ink,29);
      line(c,[[-32,-11],[-32,-86],[23,-86],[23,-120]],'#738993',22);
      oval(c,23,-122,13,5,night,cream);break;
    case 'vent':
      box(c,-113,-87,226,79,'#475676');
      for(const x of [-96,12])venetian(c,x,-76,83,6,'#b1b8c2');
      break;
    case 'skylight':
      box(c,-107,-94,214,85,'#273b50');
      for(let i=0;i<5;i++)glass(c,-96+i*39,-88,36,68,'#316989');
      break;
    case 'case':
      line(c,[[-23,-69],[-23,-90],[21,-90],[21,-69]],ink,9);
      box(c,-58,-68,116,62,'#64372d','#9e5e3e');
      for(const x of [-39,29])floor(c,x,-71,9,63,bronze);
      oval(c,0,-41,10,6,gold,ink);break;
    case 'dish':
      floor(c,-7,-75,14,70,steel);
      at(c,0,-88,()=>{
        c.rotate(-.45);
        oval(c,0,0,77,32,'#ddd7bc',ink,4);
        for(const x of [-46,37])line(c,[[x,9],[7,-57]],steel,5);
        oval(c,7,-57,8,9,red,ink);
      });
      box(c,-48,-24,96,17,'#3a485e');break;
    case 'search':
      floor(c,-9,-64,18,57,steel);
      box(c,-58,-132,116,91,'#37405c');
      oval(c,0,-88,47,45,'#fbdba4',ink,5);
      oval(c,0,-88,29,30,white);glow(c,0,-88,78,'#f5eede9a');break;
  }
}

function barrel(c,x,y,w,h){
  box(c,x-w/2,y-h,w,h,'#8a492c','#bf7a46');
  for(let i=-2;i<=2;i++)rect(c,x+i*w*.17,y-h+3,4,h-5,'#512920');
  oval(c,x,y-h,w*.53,h*.11,'#b57343',ink);
  for(const k of [.28,.78])floor(c,x-w*.52,y-h*k,w*1.04,7,'#3b434f');
}
function sack(c,x,y,t){
  poly(c,[[x-31,y],[x-39,y-31],[x-31,y-62],[x-11,y-77],[x-22,y-98],[x+21,y-98],[x+10,y-77],[x+38,y-51],[x+32,y]],t);
  floor(c,x-14,y-80,29,7,'#59301f');
  line(c,[[x-23,y-13],[x-27,y-43],[x-14,y-66]],'#edc492',4);
  diamond(c,x+5,y-36,11,15,'#89512f',null);
}
function tankard(c,x,y){
  oval(c,x+11,y-14,10,10,null,'#d69148',4);
  floor(c,x-11,y-29,23,29,'#c67b35');
  for(const x0 of [-8,-1,6])rect(c,x+x0,y-23,3,19,'#865334');
  oval(c,x,y-28,13,6,cream);
}
function board(c,x,y,w){
  for(const s of [-1,1])floor(c,x+s*w*.41-8,y-48,16,45,'#482120');
  box(c,x-w/2,y-87,w,51,'#8a4828','#d89654');
  for(let i=0;i<3;i++)rect(c,x-w/2,y-74+i*14,w,3,'#61341f');
}
function innArt(c,b){
  switch(b.id){
    case 'door':
      stone(c,-85,-147,170,139,'#755947','#aa8965');
      oval(c,0,-92,56,54,'#49241a',ink);
      rect(c,-57,-93,114,87,'#49241a');
      for(let i=-3;i<=3;i++)rect(c,i*15-5,-119+i*i*2,10,112-i*i*2,'#733921');
      for(const y of [-89,-39])floor(c,-56,y,111,8,steel);
      oval(c,27,-62,9,10,null,gold,4);break;
    case 'ale':
      for(const x of [-41,41])barrel(c,x,-10,70,104);
      barrel(c,0,-72,66,79);break;
    case 'counter':
      box(c,-154,-155,308,148,'#794125','#b87543');
      for(const y of [-147,-85])floor(c,-159,y,318,12,'#492320');
      for(const x of [-85,0,85]){
        oval(c,x,-113,35,35,'#9a572a','#39242a',4);
        oval(c,x,-113,27,27,null,'#ddb571',3);
        floor(c,x-4,-111,8,17,bronze);
        floor(c,x-9,-99,18,6,gold);
      }
      box(c,-163,-66,326,59,'#683722','#c4824b');
      for(let i=-6;i<=6;i++)floor(c,i*24-10,-57,21,41,'#8d4a2d','#4b2b25');
      for(const x of [-136,-90,95,128])tankard(c,x,-66);
      floor(c,-37,-62,74,43,'#d69a58','#57231d');
      for(let i=-2;i<=2;i++)line(c,[[i*12+4,-54],[i*12-2,-30]],'#783d2d',4);
      break;
    case 'hearth':
      stone(c,-72,-147,144,141,'#6e5140','#b08764');
      stone(c,-48,-185,96,43,'#755340','#987656');
      floor(c,-78,-120,156,15,'#6a3623');
      oval(c,0,-62,51,43,night,ink);
      rect(c,-52,-64,104,51,night);
      for(let i=-2;i<=2;i++){
        const x=i*15;
        poly(c,[[x-14,-19],[x+4,-81+Math.abs(i)*16],[x+13,-19]],i%2?gold:'#f15a2c',null);
      }
      glow(c,0,-50,76,'#ffb04e9a');
      line(c,[[-33,-95],[0,-72],[34,-95]],night,4);
      oval(c,0,-64,27,17,'#38303c',ink);break;
    case 'pantry':
      box(c,-127,-161,254,155,'#563122');
      for(const y of [-118,-65]){
        for(let i=-2;i<=2;i++)tankard(c,i*49,y);
        floor(c,-123,y,246,11,'#ae6530');
      }
      grille(c,-109,-46,216,32,'#b0733b');break;
    case 'bell':
      floor(c,-51,-108,102,10,'#72412d');
      for(const x of [-46,38])floor(c,x,-109,8,101,'#824729');
      poly(c,[[-30,-39],[-13,-89],[12,-89],[30,-39]],bronze);
      floor(c,-34,-45,68,8,gold);oval(c,0,-31,6,9,bronze);break;
    case 'bench':bench(c,0,0,193,'#814125');break;
    case 'sack':sack(c,0,-5,'#ca935a');break;
    case 'vat':barrel(c,0,-5,73,71);break;
    case 'stew':
      board(c,0,0,363);
      for(const x of [-128,-74,74,128]){
        oval(c,x,-56,23,11,'#f7d090',ink);
        oval(c,x,-56,16,7,'#b54a21');
      }
      oval(c,0,-74,39,31,'#45404a',ink);
      oval(c,0,-91,37,13,'#a2442c','#6a6471',5);
      line(c,[[0,-86],[25,-128]],bronze,6);break;
    case 'cask':barrel(c,0,-5,92,106);break;
    case 'table':
      board(c,0,0,273);
      for(const x of [-84,-29,26,81])tankard(c,x,-70);break;
    case 'bags':
      sack(c,-31,-22,'#ac6b3b');sack(c,28,-5,'#d5a076');break;
  }
}

// Red velvet, twin reels and a strip of light reaching the screen.
function seatRow(c,x,y,n,w,tint){
  const step=w/n;
  for(let i=0;i<n;i++){
    const a=x+i*step;
    box(c,a,y,step-4,38,tint,'#d7896b');
    rect(c,a+6,y+5,step-16,3,'#e8826c');
    rect(c,a+7,y+20,step-18,3,'#6f2137');
    floor(c,a+1,y+30,step-6,11,tint);
  }
}
function reel(c,x,y,r){
  oval(c,x,y,r,r,'#c09861',ink,4);
  for(let i=0;i<5;i++){
    const a=i/5*TAU;
    oval(c,x+r*.6*Math.cos(a),y+r*.6*Math.sin(a),r*.21,r*.21,night);
  }
  oval(c,x,y,r*.2,r*.2,cream,ink);
}
function drape(c,w,t){
  box(c,-w/2,-166,w,159,'#311127',bronze);
  for(const s of [-1,1])for(let i=0;i<4;i++){
    const x=s*(w*.42-i*24);
    poly(c,[[x-24,-170],[x+21,-170],[s*w*.38,-62],[x+24,-13],[x-24,-13],[s*w*.33,-62]],i%2?t:'#651431');
  }
  floor(c,-w*.49,-169,w*.98,8,bronze);
  for(const x of [-w*.38,w*.38])floor(c,x-24,-67,48,9,gold);
}
function movieArt(c,b){
  switch(b.id){
    case 'poster':
      box(c,-60,-157,120,152,'#bf874b');
      floor(c,-50,-144,100,128,'#302143');
      oval(c,0,-103,40,35,'#eb7045');
      for(let i=-2;i<=2;i++)rect(c,i*18-9,-95+Math.sin(i)*18,17,60-Math.sin(i)*18,night);
      for(const x of [-32,0,32])star(c,x,-35,12,gold,null);
      break;
    case 'booth':
      box(c,-133,-157,266,149,'#994137',gold);
      floor(c,-119,-141,238,104,'#35172a');
      box(c,-60,-96,120,57,'#876652',bronze);
      for(const x of [-43,43])reel(c,x,-132,37);
      for(const r of [26,19,12])oval(c,41,-70,r,r,r===12?white:'#a8682e',ink,3);
      glow(c,42,-70,67,'#fff2a985');
      for(let i=0;i<4;i++)rect(c,-51,-87+i*10,53,4,night);
      for(const x of [-96,96])glass(c,x-12,-133,24,85,'#815263');
      box(c,-137,-37,274,31,'#63302c','#f1b56b');
      row(c,-114,-24,13,19,cream);break;
    case 'screen':
      drape(c,314,'#ac223c');
      for(let j=0;j<6;j++){
        const w=218-33*j,h=121-17*j;
        floor(c,-w/2+j*3,-89-h/2,w,h,['#ffc479','#d26844','#953245','#612338','#261930','#e8c178'][j]);
      }
      star(c,15,-89,16,white,null);
      row(c,-140,-178,15,20,cream,4);break;
    case 'ticket':
      floor(c,-6,-121,12,116,bronze);
      at(c,0,-91,()=>{
        c.rotate(.23);
        floor(c,-35,-58,70,113,gold);
        floor(c,-28,-48,56,94,'#be5d2f',cream);
        star(c,0,-15,22,white,null);
        for(let i=0;i<5;i++)rect(c,-24+i*10,21,6,3,cream);
      });break;
    case 'curtain':
      drape(c,278,'#b62846');
      stair(c,0,0,219,4,'#602038',bronze);
      star(c,0,-114,37,gold,cream,6);break;
    case 'projector':
      box(c,-48,-48,96,44,'#4e3241');
      for(const x of [-27,26])reel(c,x,-62,23);
      poly(c,[[49,-43],[70,-48],[70,-11],[49,-19]],gold);break;
    case 'ropes':
      for(const x of [-35,35]){
        floor(c,x-3,-82,7,78,bronze);oval(c,x,-82,8,10,gold,ink);
      }
      line(c,[[-35,-69],[0,-43],[35,-69]],'#d43f4a',8);break;
    case 'snack':
      box(c,-43,-87,86,80,'#8e2c36');
      for(let i=0;i<7;i++)rect(c,-39+i*12,-80,6,67,cream);
      for(let i=0;i<4;i++)oval(c,-30+i*20,-86,14,16,i%2?white:gold,ink);
      break;
    case 'seats':case 'seats-back':case 'seats-side':
      for(let j=0;j<2;j++)seatRow(c,-b.w/2,-98+j*48,Math.floor(b.w/43),b.w,j?'#8a2540':'#b23945');
      break;
    case 'reel':reel(c,0,-51,47);break;
    case 'box':
      box(c,-54,-120,108,116,'#932e3a',gold);
      glass(c,-41,-110,82,63,'#443551');
      box(c,-59,-44,118,12,'#b87944',cream);break;
  }
}
function gable(c,w,wall,t){
  box(c,-w/2,-119,w,112,wall);
  poly(c,[[-w*.57,-117],[-w*.36,-163],[w*.32,-163],[w*.55,-117]],t);
  for(let i=-5;i<=5;i++)line(c,[[i*w*.067,-159],[i*w*.105,-119]],'#fbc1906e',3);
  floor(c,-19,-84,38,77,'#844437');
  oval(c,10,-43,3,4,gold);
  for(const s of [-1,1]){
    const x=s*w*.29;
    windowPane(c,x,-58,true);
    for(const a of [-20,14])floor(c,x+a,-91,7,35,'#478680');
  }
}
function footballArt(c,b){
  switch(b.id){
    case 'shed':gable(c,129,'#b58756','#665856');break;
    case 'house':
      gable(c,258,'#f3d996','#b55b3d');
      floor(c,-103,-180,23,41,'#984637');
      shade(c,-38,-87,76,5,'#c84535',cream);
      for(let i=-5;i<=5;i++){
        if(Math.abs(i)<2)continue;
        floor(c,i*22-6,-37,13,36,'#e8d8ae');
      }
      for(const x of [-123,35])floor(c,x,-21,87,6,white);
      break;
    case 'goal':
      poly(c,[[-108,-14],[-96,-99],[96,-99],[108,-14]],'#25494075',null);
      for(let i=-7;i<=7;i++)line(c,[[i*18,-133],[i*14,-96],[i*16,-15]],'#f6f7deb0',2);
      for(let i=0;i<7;i++)rect(c,-103,-96+i*13,206,2,'#ede7d2af');
      for(const s of [-1,1]){
        line(c,[[s*126,-133],[s*101,-97],[s*106,-18],[s*126,-6]],'#e4e6d3',5);
        floor(c,s*126-5,-138,10,135,white);
        rect(c,s*126-4,-35,9,23,'#d95340');
      }
      floor(c,-133,-139,266,10,white);
      break;
    case 'fries':
      box(c,-76,-120,152,115,'#c4362c',cream);
      floor(c,-65,-93,130,54,'#50252a');
      shade(c,-74,-100,147,9,red,white);
      for(let i=0;i<7;i++)floor(c,-33+i*10,-173+i%3*9,8,43,gold);
      poly(c,[[-44,-140],[44,-140],[30,-112],[-32,-112]],'#d42e2e',cream,3);
      for(const x of [-40,-12,16,44])box(c,x-9,-60,18,21,'#e96522',gold);
      box(c,-79,-39,158,13,bronze,white);break;
    case 'roof':gable(c,260,'#ddb686','#4b6170');break;
    case 'boots':
      for(const x of [-23,21]){
        box(c,x-16,-62,30,39,'#3a3b42');
        box(c,x-18,-31,47,24,'#25232c');
        rect(c,x-11,-38,17,6,cream);
      }break;
    case 'fence':
      for(let i=0;i<12;i++){
        const x=-126+i*21;
        poly(c,[[x,-6],[x,-85],[x+8,-97],[x+16,-85],[x+16,-6]],'#dcd7b5');
      }
      for(const y of [-64,-25])floor(c,-132,y,264,9,'#b79875');break;
    case 'flag':
      floor(c,-12,-119,6,115,white);poly(c,[[-6,-119],[36,-104],[-6,-91]],red);break;
    case 'post':
      floor(c,-7,-96,14,88,steel);floor(c,-33,-104,66,34,'#276a44');
      line(c,[[-17,-88],[15,-88],[7,-95]],white,4);break;
    case 'car':van(c,226,'#c95f3f');break;
    case 'ball':
      oval(c,0,-42,39,39,'#f7f0dc',night,4);
      poly(c,[[-12,-50],[3,-59],[16,-46],[9,-29],[-10,-31]],ink);
      for(let i=0;i<5;i++){
        const a=i/5*TAU;
        line(c,[[10*Math.sin(a),-42+10*Math.cos(a)],[35*Math.sin(a),-42+35*Math.cos(a)]],night,2);
        oval(c,31*Math.sin(a),-42+31*Math.cos(a),7,8,ink);
      }
      break;
    case 'bench':bench(c,0,0,245,'#914f31');break;
    case 'tree':branch(c,0,0,.98,['#26492e','#47782b','#7da03d']);break;
  }
}

// The championship platform. Different corner colours continue into the aisles.
function arenaArt(c,b){
  switch(b.id){
    case 'board':
      box(c,-87,-139,174,128,'#253861');
      clock(c,0,-95,37,'#d5e0dc',night);
      for(const x of [-61,61]){
        floor(c,x-14,-124,28,62,night);
        for(let i=0;i<4;i++)rect(c,x-8,-116+i*13,16,7,x<0?red:blue);
      }
      row(c,-63,-37,8,18,gold,5);break;
    case 'red':case 'blue':{
      const t=b.id==='red'?'#ca2d41':'#2b65b0';
      for(const x of [-55,42])floor(c,x,-99,12,91,steel);
      box(c,-76,-106,152,98,t,'#c7c7bc');
      floor(c,-62,-92,124,71,'#1c243a');
      for(const x of [-26,23]){
        floor(c,x-19,-58,38,26,t);
        oval(c,x,-69,23,22,t,ink);
        rect(c,x-13,-44,26,6,white);
        line(c,[[x-10,-65],[x-9,-75],[x+3,-79]],'#ffffff70',4);
      }
      break;
    }
    case 'ring':
      box(c,-164,-68,328,61,'#18396e','#a6c1ca');
      poly(c,[[-165,-68],[-122,-120],[122,-120],[165,-68]],'#5686bc',ink,3);
      oval(c,0,-92,49,16,'#e2d5a5',cream);
      for(const s of [-1,1]){
        const t=s<0?'#d73443':'#17448f';
        box(c,s*121-7,-179,14,66,t);
        box(c,s*153-9,-138,18,82,t);
      }
      for(let i=0;i<3;i++){
        const t=[red,white,'#709ad3'][i],y=-172+i*19;
        line(c,[[-121,y],[121,y]],t,5);
        for(const s of [-1,1])line(c,[[s*121,y],[s*153,y+50]],t,5);
        line(c,[[-153,y+50],[153,y+50]],ink,8);
        line(c,[[-153,y+50],[153,y+50]],t,4);
      }
      for(let i=-3;i<=3;i++)star(c,i*43,-38,12,white,null);
      stair(c,0,-1,93,3,steel,cream);
      break;
    case 'stands':
      for(let i=0;i<3;i++)seatRow(c,-126,-154+i*49,6,254,i===1?'#984042':'#233f6b');
      break;
    case 'sign':
      box(c,-67,-76,134,64,'#3b527a',steel);
      for(let i=-1;i<=1;i++)star(c,i*38,-44,17,i?gold:white,null);
      break;
    case 'bag':
      line(c,[[-20,-119],[0,-147],[20,-119]],steel,4);
      box(c,-28,-120,56,108,'#a5273c','#713145');
      for(const y of [-102,-36])rect(c,-28,y,56,11,night);break;
    case 'bell':
      box(c,-43,-26,86,20,'#81392a');
      oval(c,0,-62,35,34,gold,bronze,5);
      oval(c,0,-62,12,12,bronze,ink);
      line(c,[[-26,-24],[35,-79]],'#492c27',5);
      oval(c,34,-79,9,9,night);break;
    case 'desk':
      board(c,0,0,221);
      for(const x of [-66,0,66]){
        paper(c,x-25,-96,49,50);
        line(c,[[x+14,-53],[x+22,-79]],night,4);
      }
      break;
    case 'seats':
      for(const y of [-102,-54])seatRow(c,-110,y,5,222,'#384e79');
      break;
    case 'scales':
      box(c,-52,-36,104,30,steel);floor(c,-7,-100,14,72,steel);
      clock(c,0,-98,36,white,night);break;
    case 'belt':
      floor(c,-89,-75,178,42,'#64282f');
      for(const s of [-1,1])diamond(c,s*64,-54,16,16,gold,cream);
      oval(c,0,-54,44,40,bronze,night,4);
      oval(c,0,-54,33,32,gold,cream,4);
      star(c,0,-55,25,bronze,cream);break;
    case 'bench':
      bench(c,0,0,212,'#793040');
      rect(c,-49,-86,58,77,'#e2e5df');rect(c,-49,-28,58,8,blue);break;
  }
}

// Santa Monica. Fixed tide marks belong to the pier, rain moves independently.
function sail(c,x,y,w,sails){
  at(c,x,y,()=>{
    poly(c,[[-106,-44],[104,-44],[76,-13],[-71,-13]],'#276789',ink,3);
    rect(c,-112,-56,224,13,white);
    rect(c,-93,-40,183,6,'#ad3d44');
    floor(c,-58,-87,102,31,'#dfd5ba');
    for(let i=0;i<4;i++)glass(c,-53+24*i,-83,18,21,'#234765');
    if(sails){
      floor(c,-3,-178,6,97,bronze);
      poly(c,[[-8,-172],[-8,-97],[-73,-97]],cream);
      poly(c,[[6,-143],[68,-94],[6,-94]],'#de654b');
    }
    wave(c,-110,-13,220,'#87d8d6');
  },w/245);
}
function surfArt(c,b){
  switch(b.id){
    case 'guard':
      for(const x of [-75,75])floor(c,x-6,-62,12,56,'#9b5b36');
      box(c,-102,-141,204,101,'#f1cb94');
      for(const x of [-69,-23,23,69])glass(c,x-17,-124,34,41,'#22576a');
      poly(c,[[-117,-142],[-84,-171],[81,-171],[116,-142]],'#c33937');
      grille(c,-98,-67,197,33,'#f8db95');
      stair(c,0,-5,89,5,bronze,cream);break;
    case 'wheel':{
      const r=83,y=-104;
      for(const s of [-1,1]){
        line(c,[[s*67,-21],[0,y]],ink,17);
        line(c,[[s*67,-21],[0,y]],cream,10);
      }
      oval(c,0,y,r,r,null,night,9);
      oval(c,0,y,r,r,null,'#f3c15c',5);
      oval(c,0,y,r-14,r-14,null,'#c24643',4);
      for(let i=0;i<12;i++){
        const a=i/12*TAU,x=r*Math.cos(a),v=y+r*Math.sin(a);
        line(c,[[0,y],[x,v]],'#fbe5be',3);
        floor(c,x-11,v-3,22,17,i%3===0?red:i%3===1?blue:gold);
        rect(c,x-8,v,16,6,night);
      }
      oval(c,0,y,17,17,'#e9574a',cream,4);star(c,0,y,12,gold,null);
      box(c,-112,-26,224,18,'#8e4a3e',bronze);break;
    }
    case 'sign':
      floor(c,-6,-93,12,86,steel);
      diamond(c,0,-108,52,54,'#ecae49',ink);
      poly(c,[[-22,-99],[-4,-111],[6,-133],[10,-105],[21,-99]],night);
      wave(c,-29,-89,58,night);break;
    case 'fin':
      poly(c,[[-51,-26],[-23,-73],[-6,-117],[-14,-145],[20,-119],[43,-83],[49,-32]],'#23364d',ink,4);
      line(c,[[-39,-38],[-16,-74],[-3,-126]],'#7ba6b7',5);
      for(let i=0;i<3;i++)wave(c,-73+i*12,-41+i*15,139-i*21,i===1?white:blue);
      break;
    case 'truck':
      at(c,0,-21,()=>{c.rotate(-.08);van(c,265,'#bb6034');});
      for(let i=0;i<3;i++)wave(c,-128,-34+i*12,260,i===1?white:blue);
      break;
    case 'cone':
      box(c,-38,-18,76,15,'#ae4f2e');
      poly(c,[[-24,-16],[-6,-73],[6,-73],[25,-16]],'#f2732c');
      rect(c,-14,-44,27,9,white);break;
    case 'breakers':
      for(const x of [-85,0,85]){
        line(c,[[x-31,-7],[x+31,-90]],ink,29);
        line(c,[[x-31,-7],[x+31,-90]],'#8c7557',22);
        line(c,[[x+31,-7],[x-31,-90]],'#c9aa87',19);
      }
      wave(c,-136,-16,274,white);break;
    case 'float':
      oval(c,0,-44,34,33,null,ink,23);
      oval(c,0,-44,34,33,null,'#df4737',17);
      for(const s of [-1,1]){
        rect(c,s*34-9,-51,18,14,white);rect(c,-7,s*34-53,14,18,white);
      }
      break;
    case 'chain':
      box(c,-22,-73,44,65,'#8c542d');
      for(let j=0;j<4;j++)oval(c,0,-62+j*14,28,8,null,j%2?steel:night,5);
      break;
    case 'boat':sail(c,0,0,293,false);break;
    case 'anchor':
      line(c,[[0,-98],[0,-19]],night,12);
      line(c,[[-55,-52],[-31,-24],[0,-14],[31,-24],[55,-52]],night,12);
      oval(c,0,-106,16,15,null,night,7);
      floor(c,-34,-76,68,6,steel);
      for(const s of [-1,1])diamond(c,s*51,-53,11,19,steel,ink);
      break;
    case 'fence':
      for(const x of [-89,89])floor(c,x-7,-69,14,65,steel);
      hazard(c,-130,-77,260,32);
      for(const x of [-105,105])oval(c,x,-86,11,11,red,ink);
      break;
    case 'motor':
      box(c,-53,-103,106,65,'#485864',steel);
      venetian(c,-38,-96,77,5,'#b3c8cc');
      floor(c,-10,-40,20,37,steel);
      for(const x of [-16,16])oval(c,x,-18,21,8,'#46525f',ink);break;
  }
}
function penthouse(c,w,h){
  box(c,-w/2,-h,w,h-12,'#23304c','#456e92');
  for(let i=0;i<5;i++){
    const step=(w-20)/5,x=11-w/2+i*step;
    glass(c,x,-h+6,step-4,h-29,i%2?'#264363':'#1a3959','#69addc5c');
    rect(c,x,-h*.47,step-4,4,steel);
    if(i===2)rect(c,x+3,-h*.46,step-10,15,'#f7cf8977');
  }
  grille(c,-w/2,-53,w,42,'#5f869c');
}
function marinaArt(c,b){
  switch(b.id){
    case 'villa':penthouse(c,187,154);break;
    case 'pool':
      box(c,-78,-66,156,62,'#5f7c97','#b2dfef');
      floor(c,-69,-69,138,52,'#1584a0',cyan);
      for(const x of [-54,-26])line(c,[[x,-43],[x,-85],[x+8,-91],[x+15,-85]],cream,4);
      for(let i=0;i<4;i++)rect(c,-19+i*17,-51+i*6,33,3,cyan);
      break;
    case 'column':
      for(const s of [-1,1]){
        const x=s*127;
        box(c,x-38,-129,76,114,'#163159','#3578a7');
        for(let i=0;i<5;i++)for(let j=0;j<4;j++){
          rect(c,x-30+j*16,-121+i*20,10,13,(i+j)%3?'#1e5479':'#7fdaea');
        }
        floor(c,x-3,-158,6,29,steel);oval(c,x,-160,4,4,red);
      }
      oval(c,0,-29,113,22,'#1b528e','#62dfff',4);
      oval(c,0,-33,81,16,'#3692d9',white,3);
      for(let i=0;i<4;i++){
        const w=73-i*18;
        poly(c,[[-w,-29],[w,-29],[w*.67,-188],[-w*.67,-188]],['#2966ee99','#3f9cffbb','#42dfffcc','#d0ffffff'][i],null);
      }
      for(const x of [-69,-47,-30,29,52,72]){
        rect(c,x,-159+18*Math.sin(x),3,82,cyan);
        diamond(c,x,-76+18*Math.sin(x),4,7,white,null);
      }
      glow(c,0,-76,119,'#64d6ffad');
      oval(c,0,-180,76,9,'#52d8fc77',cyan,3);
      break;
    case 'scope':
      floor(c,-6,-103,12,99,steel);
      floor(c,-32,-12,64,7,'#406991');
      at(c,0,-97,()=>{
        c.rotate(-.27);
        box(c,-42,-23,86,41,'#627987');
        for(const x of [-23,21]){
          oval(c,x,-5,18,17,night,cyan,3);
          oval(c,x-5,-10,5,6,white);
        }
      });break;
    case 'penthouse':penthouse(c,256,183);break;
    case 'vent':
      box(c,-73,-70,146,63,'#3b5d77','#74aab7');
      venetian(c,-59,-61,116,5,blue);break;
    case 'rails':
      grille(c,-42,-80,84,76,'#92c4dd');break;
    case 'frond':
      line(c,[[0,-16],[11,-81],[-9,-135]],'#6b655a',11);
      for(let i=0;i<7;i++){
        const a=i/7*TAU,x=49*Math.cos(a),y=39*Math.sin(a);
        poly(c,[[-9,-131],[x-6,-138+y],[x*1.27,-130+y*1.33],[x+3,-151+y*.6]],i%2?'#23745e':'#167982');
      }
      box(c,-34,-32,68,27,'#406178',blue);break;
    case 'lounge':
      for(const x of [-82,79])floor(c,x,-37,7,33,steel);
      poly(c,[[-112,-104],[-81,-44],[110,-44],[105,-27],[-93,-27]],'#adcfdd',ink);
      line(c,[[-110,-106],[-81,-51],[105,-51]],'#377887',8);break;
    case 'chair':bench(c,0,0,246,'#455b7b');break;
    case 'boat':sail(c,0,0,184,true);break;
    case 'hull':sail(c,0,0,235,false);break;
    case 'mast':
      floor(c,-4,-157,9,144,'#648bab');
      line(c,[[-54,-17],[0,-145],[53,-17]],steel,4);
      poly(c,[[4,-141],[55,-125],[4,-112]],red);
      box(c,-59,-31,118,22,'#336789',cyan);break;
  }
}

// The gallery has its own wall panels, glazed pyramid and gilded frames.
function painting(c,x,y,w,h,t){
  floor(c,x,y,w,h,bronze,ink);
  floor(c,x+5,y+5,w-10,h-10,t,gold);
  oval(c,x+w*.69,y+h*.34,w*.12,w*.11,'#edd395');
  poly(c,[[x+6,y+h*.63],[x+w*.37,y+h*.39],[x+w*.67,y+h*.62],[x+w-6,y+h*.46],[x+w-6,y+h-6],[x+6,y+h-6]],'#3a3b46',null);
  poly(c,[[x+6,y+h*.72],[x+w*.57,y+h*.83],[x+w-6,y+h*.6],[x+w-6,y+h-6],[x+6,y+h-6]],'#263d42',null);
  for(const s of [0,1])for(const a of [0,1])diamond(c,x+3+(w-6)*s,y+4+(h-8)*a,4,5,gold,null);
}
function column(c,x,y,h,tint){
  floor(c,x-12,y-h,24,h,tint);
  for(const i of [-1,0,1])rect(c,x+i*7-1,y-h+7,3,h-14,'#916843');
  for(const top of [y-h,y-14])floor(c,x-18,top,36,13,'#c58a53');
}
function arch(c,x,y,r,h,body,shadow){
  oval(c,x,y-h,r,r,shadow,body,6);
  rect(c,x-r,y-h,r*2,h,shadow);
  for(const s of [-1,1])rect(c,x+s*r-3,y-h,6,h,body);
  floor(c,x-7,y-h-r-4,14,13,body);
}
function museumArt(c,b,calibrated){
  switch(b.id){
    case 'gatehouse':
      stone(c,-68,-148,136,135,'#876249','#d2aa70');
      arch(c,0,-14,44,66,'#fed79b','#302130');
      grille(c,-38,-82,74,68,'#704444');
      floor(c,-70,-151,140,12,'#efd2a1');break;
    case 'prism':
      poly(c,[[-110,-35],[5,-172],[109,-36],[40,-8]],'#2a6478',cream,3);
      poly(c,[[5,-172],[109,-36],[40,-8]],'#234c65',cream,3);
      for(let i=1;i<=5;i++){
        const r=i/6,x=5+r*35,y=-172+r*164;
        line(c,[[5-r*115,-172+r*137],[x,y],[5+r*104,-172+r*136]],'#92c4be',2);
        line(c,[[5,-172],[-110+150*r,-35+26*r]],'#9cc9bb',2);
        line(c,[[5,-172],[40+69*r,-8-28*r]],'#5996a4',2);
      }
      line(c,[[5,-172],[40,-8]],white,3);
      star(c,8,-135,12,white,null,4);
      break;
    case 'hall':
      box(c,-177,-166,354,154,'#602a32','#d9aa67');
      for(let i=-1;i<=1;i++){
        const x=i*106;
        arch(c,x,-20,43,84,'#e9b46b','#4a2632');
        painting(c,x-33,-113,66,79,i<0?'#97604a':i===0?'#425665':'#557768');
        star(c,x,-132,calibrated?14:8,calibrated?cream:gold,null,6);
      }
      for(const x of [-159,-53,53,159])column(c,x,-18,135,'#ecc997');
      floor(c,-183,-173,366,14,'#bb7445');
      for(let i=-9;i<=9;i++)rect(c,i*18,-170,7,7,cream);
      stair(c,0,-2,352,2,bronze,cream);break;
    case 'canvas':painting(c,-59,-151,118,145,'#6e536e');break;
    case 'arch':
      box(c,-139,-154,278,149,'#9b6a49',cream);
      for(const x of [-71,71]){
        arch(c,x,-18,53,64,'#ffd7a3','#351f2b');
        lantern(c,x,-91,ink,gold);
      }
      for(const x of [-129,0,129])column(c,x,-12,126,'#dbaf7a');
      break;
    case 'rosette':
      box(c,-66,-69,132,62,'#763f38');
      oval(c,0,-48,42,37,'#37212f',gold,3);
      star(c,0,-48,32,'#d08f46',cream,8);break;
    case 'lantern':
      for(const x of [-43,43]){
        floor(c,x-5,-96,11,91,bronze);
        lantern(c,x,-100,'#623939','#ffdf94');
      }
      box(c,-71,-27,142,24,'#72463b',cream);break;
    case 'easel':
      line(c,[[-39,-7],[0,-136],[39,-7]],bronze,9);
      painting(c,-37,-113,74,79,'#406375');break;
    case 'case':
      box(c,-39,-69,78,61,'#774235');
      glass(c,-34,-106,68,51,'#315461');
      diamond(c,0,-81,14,17,gold,cream);break;
    case 'chest':
      box(c,-112,-86,224,78,'#894535');
      for(const x of [-73,65])floor(c,x,-91,9,85,bronze);
      floor(c,-111,-59,222,6,gold);
      floor(c,-15,-68,30,27,bronze);break;
    case 'plinth':
      box(c,-50,-65,100,60,'#996749',cream);
      poly(c,[[-24,-72],[0,-129],[25,-72]],'#b39253',gold);
      diamond(c,0,-83,6,10,ink,null);break;
    case 'panel':
      for(const x of [-79,79])floor(c,x,-93,8,90,bronze);
      box(c,-98,-109,196,81,'#eaca95');
      for(const x of [-52,4,57])star(c,x,-69,18,calibrated?'#fffbd9':'#955536',ink,6);break;
    case 'desk':
      board(c,0,0,154);
      for(const x of [-49,0])paper(c,x,-99,47,51);
      if(calibrated)for(const x of [-27,24])star(c,x,-67,13,gold,ink,6);
      break;
  }
}
function roofTiles(c,x,y,w){
  poly(c,[[x-4,y],[x+16,y-34],[x+w-20,y-34],[x+w+5,y]],'#a44932');
  const n=Math.floor(w/14);
  for(let i=0;i<n;i++){
    const a=x+i*(w/n)+6;
    line(c,[[a+(n/2-i)*1.6,y-30],[a,y]],'#da7143',7);
    oval(c,a,y,6,4,'#7c3728','#f0874b');
  }
}
function plant(c,x,y,h){
  for(const s of [-1,1]){
    line(c,[[x,y-32],[x+s*31,y-h*.39],[x+s*31,y-h*(s<0?.85:.65)]],ink,22);
    line(c,[[x,y-32],[x+s*31,y-h*.39],[x+s*31,y-h*(s<0?.85:.65)]],'#397254',16);
  }
  floor(c,x-10,y-h,20,h,'#34714e');
  oval(c,x,y-h,10,10,'#4e8c54',ink);rect(c,x-6,y-h+2,4,h-10,'#76a161');
  oval(c,x+5,y-h-8,6,6,red);
}
function haciendaArt(c,b){
  switch(b.id){
    case 'stalls':
      box(c,-88,-128,176,118,'#bb7946');
      for(const x of [-41,41]){
        floor(c,x-34,-115,68,101,'#513225');
        grille(c,x-29,-109,57,51,'#a37447');
        floor(c,x-34,-59,68,46,'#83432c');
      }
      roofTiles(c,-97,-126,194);break;
    case 'stable':
      box(c,-77,-124,154,118,'#dca46b');
      floor(c,-65,-105,130,94,'#723a27');
      for(const s of [-1,1]){
        line(c,[[s*59,-100],[s*7,-16]],bronze,8);
        line(c,[[s*6,-100],[s*57,-15]],bronze,8);
      }
      rect(c,-3,-105,6,93,ink);
      roofTiles(c,-87,-121,174);break;
    case 'court':
      box(c,-181,-146,362,140,'#d8a76a',cream);
      for(let i=-1;i<=1;i++){
        const x=i*115;
        arch(c,x,-14,47,69,white,'#57332f');
        if(i===0){
          floor(c,-25,-86,50,73,'#783728');
          for(let k=-2;k<=2;k++)rect(c,k*10,-83,2,69,'#532229');
          oval(c,9,-55,4,4,gold);
        }else lantern(c,x,-70,'#602c24',gold);
      }
      for(const x of [-171,-57,57,171])column(c,x,-12,92,'#ffecb7');
      roofTiles(c,-185,-143,370);
      stair(c,0,0,351,2,'#ac693d','#ffd08e');break;
    case 'bell':
      box(c,-55,-154,110,145,'#ecc892');
      arch(c,0,-49,36,58,cream,'#733825');
      poly(c,[[-27,-67],[-12,-115],[12,-115],[27,-67]],gold);
      floor(c,-32,-73,64,8,bronze);oval(c,0,-61,6,7,gold,ink);
      roofTiles(c,-69,-150,138);break;
    case 'wing':
      box(c,-117,-132,234,121,'#e9bd7a');
      for(const x of [-81,-26,29,84])windowPane(c,x,-81,true);
      grille(c,-102,-77,207,33,'#4a2d32');
      roofTiles(c,-128,-131,256);break;
    case 'vines':
      box(c,-52,-48,104,41,'#a04a35');
      for(let i=0;i<5;i++)oval(c,-39+i*20,-52-10*Math.sin(i),17,18,i%2?'#367946':'#619344',ink);break;
    case 'trough':
      box(c,-39,-70,78,61,bronze);
      oval(c,0,-70,38,10,'#30898b',cream,3);break;
    case 'cactus':
      plant(c,0,-11,123);box(c,-39,-29,78,26,'#bc5d39',cream);break;
    case 'cart':
      box(c,-110,-96,186,62,'#865533');
      for(const y of [-86,-63,-41])floor(c,-116,y,196,8,'#b27442');
      line(c,[[60,-37],[131,-16]],'#633b29',8);
      for(const x of [-73,40]){
        wheel(c,x,-32,30);
        for(let i=0;i<6;i++)line(c,[[x,-32],[x+24*Math.sin(i*TAU/6),-32+24*Math.cos(i*TAU/6)]],bronze,3);
      }
      break;
    case 'orange':
      branch(c,0,0,.92,['#284c39','#457437','#80a441'],true);break;
    case 'bench':bench(c,0,0,214,'#8d4a2e');break;
    case 'fountain':
      oval(c,0,-29,114,30,bronze,ink,3);
      oval(c,0,-44,113,31,'#368d9d','#fee2ad',6);
      floor(c,-14,-107,28,63,'#dfa05d');
      oval(c,0,-97,56,16,'#8e532e','#f2c089',5);
      for(let i=-2;i<=2;i++){
        line(c,[[0,-101],[i*12,-132],[i*22,-131],[i*39,-66],[i*37,-43]],blue,4);
        oval(c,i*37,-43,12,5,null,white,3);
      }
      break;
    case 'well':
      stone(c,-68,-59,136,55,'#8a5e3b','#ca8f5e');
      oval(c,0,-61,66,16,'#402432',bronze,4);
      for(const x of [-50,44])floor(c,x,-130,9,76,'#733322');
      roofTiles(c,-76,-125,152);
      rect(c,0,-121,3,43,cream);box(c,-15,-86,30,19,steel);
      break;
  }
}

function barrier(c,b,u){
  const a=b.w/2-9,light=b.opened?green:red;
  const [,body,,trim]=palette[u];
  for(const x of [-a,a]){
    box(c,x-9,-57,18,52,body,trim);
    rect(c,x-5,-48,10,13,light);
    glow(c,x,-42,17,light+'95');
  }
  if(b.opened)return;
  switch(u){
    case news:case storm:
      hazard(c,-a,-43,a*2,18);
      if(u===storm)wave(c,-a,-9,a*2,white);
      break;
    case movie:case gallery:
      for(const [w,t] of [[11,ink],[6,u===movie?'#ec546a':gold]])line(c,[[-a,-44],[0,-24],[a,-44]],t,w);
      break;
    case zinc:case beam:
      grille(c,-a,-45,2*a,38,u===beam?blue:steel);break;
    case arena:
      for(const [y,t] of [[-45,red],[-30,white],[-16,blue]])floor(c,-a,y,2*a,4,t);
      break;
    case inn:case pitch:case ranch:
      for(const y of [-40,-19])floor(c,-a,y,a*2,11,u===pitch?white:bronze);
      line(c,[[-a,-41],[a,-12]],ink,8);
      line(c,[[-a,-41],[a,-12]],u===pitch?white:bronze,5);
      break;
  }
}
const artists={
  [news]:chicagoArt,[zinc]:zincArt,[inn]:innArt,[movie]:movieArt,[pitch]:footballArt,
  [arena]:arenaArt,[storm]:surfArt,[beam]:marinaArt,[gallery]:museumArt,[ranch]:haciendaArt
};
function prop(c,room,b,time,{player,calibrated}={}){
  const base=b.y+b.h/2;
  c.save();
  c.translate(b.x,base+FOOT);
  if(player&&player.y<base&&player.y>base-234&&Math.abs(player.x-b.x)<=b.w/2+12)c.globalAlpha*=.38;
  if(!b.opened)oval(c,0,-3,b.w*.51,Math.min(14,b.h*.17),'#140c2c62');
  if(b.id==='pass')barrier(c,b,room.universe);
  else artists[room.universe](c,b,calibrated);
  c.restore();
}
function air(c,room,layout,time,{reducedMotion=false}={}){
  const t=reducedMotion?0:time,u=room.universe;
  c.save();c.translate(0,FOOT);
  if(u===news){
    for(let i=0;i<18;i++){
      at(c,121+(149*i+49*t)%1528,95+(i*163+15*t)%864,()=>{
        c.rotate(t+i*4);floor(c,-6,-10,12,20,'#f1e4ce','#9e8873');
        for(let i=0;i<3;i++)rect(c,-4,-6+i*4,7,1,steel);
      });
    }
  }else if(u===zinc){
    for(let i=0;i<7;i++){
      const r=(i*17+16*t)%114;
      glow(c,866+r*.49+18*Math.sin(t+r),283-r,29+r*.43,'#e1e3ee78');
    }
    const x=1069+267*Math.cos(.7*t);
    poly(c,[[1454,896],[x-98,514],[x+98,514]],'#ffe0ae2b',null);
    oval(c,x,514,98,33,'#fae1994b');
  }else if(u===inn){
    glow(c,1191,508,127+17*Math.sin(5.5*t),'#ff952fa8');
    for(let i=0;i<13;i++){
      const x=133+(157*i)%1508;
      glow(c,x,676+76*Math.cos(i),65+11*Math.cos(4*t+i),'#ffb03f52');
    }
  }else if(u===movie){
    poly(c,[[566,463],[736,620],[1092,735]],'#ffeab533',null);
    glow(c,873,683,175+13*Math.cos(t*9),'#ffb96a58');
    for(let i=0;i<28;i++){
      const a=i/28*TAU+t*.4;
      oval(c,842+293*Math.sin(a),675+66*Math.cos(a),3,3,gold);
    }
  }else if(u===pitch){
    for(let i=0;i<22;i++){
      const x=87+i*76,y=271+13*Math.sin(.53*i);
      line(c,[[x,y],[x+76,271+13*Math.sin(.53*(i+1))]],night,2);
      poly(c,[[x,y],[x+43,y+4],[x+17+9*Math.sin(i+t*2),y+32]],['#4da0ca',white,red][i%3]);
    }
  }else if(u===arena){
    for(const s of [-1,1]){
      const x=846+s*244*Math.cos(t*1.25);
      const tint=s<0?'#ff8b76':'#72cbfa';
      poly(c,[[846+s*350,209],[x-86,734],[x+86,734]],tint+'42',null);
      oval(c,x,734,86,26,tint+'77');
    }
  }else if(u===storm){
    for(let i=0;i<162;i++){
      const y=(i*167+494*t)%995+49,x=82+(113*i)%1680-(y-489)*.21;
      line(c,[[x,y],[x-7,y+24]],'#e4faff73',1.8);
    }
    for(let i=0;i<7;i++)wave(c,391+i*152-32*Math.sin(i+t),703+85*Math.sin(i*1.9+t),126,'#c7eaf7a6');
  }else if(u===beam){
    for(let i=0;i<42;i++){
      const x=918+137*Math.cos(i*1.25+t),y=719-(i*131+t*56)%563;
      glow(c,x,y,17,'#41c3ff80');
      rect(c,x-1,y,3,12,cyan);
    }
    glow(c,920,354,176+22*Math.sin(3*t),'#578dffab');
  }else if(u===gallery){
    for(let i=0;i<9;i++){
      const a=i/9*TAU+t*.34;
      const x=879+136*Math.sin(a),y=675+83*Math.cos(a);
      glow(c,x,y,33,'#ffb74aa2');
      star(c,x,y,6,cream,null,4);
    }
  }else{
    for(let i=0;i<49;i++){
      const x=113+(i*217+39*t)%1576,y=143+(i*313+t*24)%879;
      at(c,x,y,()=>{
        c.rotate(i+t);
        diamond(c,0,0,i%3+3,8,i%2?'#8f5b2ca2':'#697d2fcb',null);
      });
    }
  }
  c.restore();
}


const sprites={
  [news]:{
    'press':'Rédaction du journal. Briquettes brun rouge, quatre fenêtres d’étage et une vitrine où quatre unes ivoire à bandeau rouge s’alignent sous une corniche de pierre.',
    'papers':'Distributeur de journaux. Boîtier rouge à arêtes sombres, la première page du journal derrière une vitre et une large fente pour les pièces en partie basse.',
    'pub':'Bar McGinty’s. Sur un fond de briques de Chicago, menuiseries vert bouteille et six baies ambrées sous deux stores rayés. Médaillon ovale à trèfle clair et petit journal du lendemain posé au pied de la porte brune.',
    'clock':'Horloge du métro surélevé. Grand cadran ivoire à douze points et aiguilles noires sur un pilier brun à deux inserts de fonte verte.',
    'escape':'Escalier de secours. Façade de brique à quinze fenêtres, balcons de fer en trois rangées. Relier les paliers par deux volées en diagonales opposées.',
    'rail':'Poutre du métro. Cinq croisillons en V renversé couleur rouille entre deux longerons d’acier lie-de-vin. Laisser le fond transparent.',
    'bin':'Benne de ruelle. Grand caisson vert sombre à quatre nervures en retrait, capot débordant gris bleu à bord épais.',
    'hydrant':'Borne d’incendie. Corps vermillon à chapeau ovale bombé et gros raccord central de bronze avec ouverture noire.',
    'pass':'Barrière de livraison. Fermée avec traverse jaune et noire entre montants à feux rouges. Ouverte sans traverse, les feux passent au vert.',
    'meter':'Parcmètre. Petit cadran orange à aiguilles sur un coffret brun-rouge à pied étroit de métal gris.',
    'cab':'Taxi de Chicago. Véhicule jaune vu de profil, toit à lanterne crème, vitres bleues et petit damier noir sur filet blanc le long des portières.',
    'box':'Boîte aux lettres. Coffre bleu postal surmonté d’un couvercle gris, grande fente noire et plaque ivoire sans texte.',
    'booth':'Cabine téléphonique. Haute baie de verre fumé bleu dans un cadre de métal, poste gris et combiné noir anguleux à gauche.',
    'seat':'Banc du carrefour. Quatre grandes lattes d’acajou aux reflets clairs et deux pieds d’acier sous le dossier.'
  },
  [zinc]:{
    'mast':'Antenne du faîte. Long mât d’acier à cinq traverses de longueurs croissantes vers le bas, feu rouge au sommet et double hauban sur socle bleu sombre.',
    'dormer':'Lucarne à pignon. Deux grandes vitres à croisillons de pierre beige, fronton bleu nuit bordé de métal clair et petit oculus au centre.',
    'stacks':'Cheminées de zinc. Trois conduits nervurés de hauteurs différentes sur une souche commune à six rivets. Deux pots de terre cuite sur chaque conduit, ouvertures sombres et cerclages d’orange.',
    'tank':'Réserve des toits. Cuve étroite de métal bleuté à couvercle elliptique, trois cercles bleu nuit et grand reflet blanc à gauche.',
    'loft':'Fenêtres des combles. Deux lucarnes jumelles à pignon sur un pan de zinc trapézoïdal à neuf plis rayonnants. Couronner d’un faîtage clair.',
    'rope':'Corde de traverse. Cinq boucles de chanvre couleur miel avec un brin clair qui remonte en crochet sur le côté droit.',
    'pot':'Pots de la coursive. Courte gaine de zinc bleu à deux pots rouge brun, celui de gauche dépasse légèrement l’autre.',
    'pass':'Grille de la coursive. Fermée avec barreaux gris entre deux feux rouges. Ouverte avec les poteaux seuls, feux verts et passage transparent.',
    'pipe':'Gouttière coudée. Tuyau de zinc montant depuis la gauche en deux coudes droits, bouche supérieure elliptique à lèvre claire tournée vers le ciel.',
    'vent':'Aérations des combles. Deux panneaux sombres à six fentes horizontales dans un coffrage bleu ardoise à capot de tôle.',
    'skylight':'Verrière du versant. Cinq vitres étroites aux reflets obliques bleu azur dans un long cadre de métal presque noir.',
    'case':'Mallette du messager. Cuir fauve biseauté sur le dessus, deux courroies verticales, fermoir doré au centre et poignée noire ajourée.',
    'dish':'Parabole. Large ellipse crème inclinée, deux tiges fines soutiennent un récepteur rouge au-dessus du réflecteur et de son pied d’acier.',
    'search':'Projecteur des toits. Caisson bleu gris sur pied, grande optique crème et cœur blanc à halo court. Garder le faisceau mobile dans une couche indépendante.'
  },
  [inn]:{
    'door':'Porte de la taverne. Ouverture cintrée sur cadre de pierres beiges, battant à sept planches brunes, deux bandes de fer et anneau de bronze à droite.',
    'ale':'Tonneaux de bière. Deux fûts à cerclage de fer supportent un tonnelet plus petit. Planches rousses et couvercles elliptiques éclairés au-dessus des pans sombres.',
    'counter':'Comptoir des commandes. Trois fonds de tonnelets ronds à robinets de cuivre dans une boiserie brune. Quatre chopes de bière sur le plateau et une ardoise ocre à cinq traits gravés en façade.',
    'hearth':'Cheminée de pierre. Grand foyer voûté sous un linteau de chêne et une souche étroite. Flammes orange en pointe derrière la marmite noire suspendue à la crémaillère.',
    'pantry':'Vaisselier de la taverne. Deux rangs de cinq chopes aux anses claires sur de larges tablettes en bois. Petit garde-corps à barreaux en dessous.',
    'bell':'Cloche du service. Petite cloche en bronze à battant doré dans un portique de bois brut, jours transparents de chaque côté.',
    'bench':'Banc des voyageurs. Quatre lattes de chêne brun rouge, arêtes polies couleur miel et pieds en fer simples.',
    'sack':'Sac de farine. Toile ocre clair nouée au col et petit losange de cuir sur la face bombée.',
    'pass':'Porte du cellier. Fermée avec deux traverses de chêne, écharpe diagonale et balises rouges. Ouverte avec passage vide et balises vertes.',
    'vat':'Petite cuve. Fût en chêne roux à bandes de fer, parois à lattes verticales et dessus blond ovale.',
    'stew':'Table du ragoût. Grande planche rustique sur deux pieds massifs. Marmite de fer à cuillère oblique au milieu et quatre assiettes de soupe posées deux par deux.',
    'cask':'Fût de réserve. Gros tonneau haut à cinq nervures sombres et deux cercles épais de fer bleui sous un couvercle ovale.',
    'table':'Table des voyageurs. Quatre chopes couleur ambre à mousse crème alignées sur une table de bois assemblée en larges planches.',
    'bags':'Sacs de grain. Deux sacs renflés de toile, le brun plus haut à gauche, le beige en avant à droite. Cols serrés par des cordons bruns.'
  },
  [movie]:{
    'poster':'Affiche de la séance. Ciel de cinéma à soleil rouge, silhouette urbaine noire et trois étoiles dorées dans une bordure de laiton, sans lettres.',
    'booth':'Cabine de projection. Deux grandes bobines d’or ajourées au-dessus d’un projecteur brun à lentille blanche et quatre fentes. Fenêtres violettes aux extrémités, châssis rouge et rangée de treize lampes claires en bas.',
    'screen':'Passage dans l’écran. Rideaux carmin ouverts sur six cadres lumineux emboîtés du jaune pâle au noir. Une étoile blanche au fond et quinze ampoules sur la corniche.',
    'ticket':'Billet magique. Grand ticket d’or incliné sur tige de laiton, cadre orange et étoile blanche, cinq petites perforations sous le motif central.',
    'curtain':'Rideau de scène. Deux pans de velours écarlate retenus par des embrasses d’or, étoile à six branches au fond et quatre marches sombres.',
    'projector':'Projecteur de réserve. Deux bobines dorées à cinq trous sur boîtier prune et petit cône lumineux tourné vers la droite.',
    'ropes':'Cordon de la file. Deux fins poteaux à pommeau de laiton entre lesquels pend un cordon rouge sombre en arc.',
    'pass':'Accès au balcon. Fermé avec cordon rouge abaissé au milieu et deux témoins rouges. Ouvert sans cordon et avec les deux voyants verts.',
    'snack':'Cornet de maïs. Grand contenant à rayures rouges et blanches, quatre masses de maïs soufflé en crème et or dépassent du rebord.',
    'seats':'Fauteuils de droite. Deux rangs de cinq dossiers rouge sombre à couture horizontale, assises inclinées et tranches moins saturées.',
    'seats-back':'Fond de la salle. Deux grandes rangées de neuf sièges de velours rouge, la première sombre et la seconde plus vivement éclairée.',
    'reel':'Bobine de film. Grand disque de métal doré percé de cinq ouvertures rondes noires. Moyeu clair serti d’un contour sombre.',
    'seats-side':'Fauteuils latéraux. Deux rangées de six sièges rouge cerise séparés par des bordures sombres et rehaussés de reflets corail.',
    'box':'Guichet des places. Cabine rouge à corniche jaune, large vitre fumée à reflets obliques et petite tablette de bois clair.'
  },
  [pitch]:{
    'shed':'Abri du jardin. Petit volume en bois ocre à toit brun en pente, porte centrale et deux fenêtres à volets vert d’eau.',
    'house':'Pavillon de Bouzolles. Murs jaune pâle, grand toit de tuiles rouille et petite cheminée rouge. Fenêtres à volets verts, porte à store rayé et deux pans de clôture blanche.',
    'goal':'But du terrain de foot. Montants blancs à bandes rouges aux pieds, traverse épaisse et cage en retrait. Tendre quinze cordes du filet entre barre avant et fond maillé vert translucide.',
    'fries':'Friterie. Kiosque rouge écarlate à store rayé, quatre portions sur la tablette. Grand cornet avec sept frites dorées de longueurs alternées au-dessus du toit.',
    'roof':'Maison au toit d’ardoise. Pavillon crème à deux fenêtres allumées et volets bleutés sous un grand toit d’ardoise strié.',
    'boots':'Chaussures de foot. Deux petites chaussures montantes noires, languette grise, liseré blanc et bout prolongé vers la droite.',
    'fence':'Clôture du jardin. Douze planches crème à pointes triangulaires derrière deux lattes horizontales de bois beige.',
    'flag':'Drapeau de corner. Petit triangle rouge pointant vers la droite sur un long montant vertical blanc cassé.',
    'pass':'Portillon du terrain. Fermé avec lattes blanches et renfort oblique entre potelets rouges. Ouvert sans lattes avec voyants verts.',
    'post':'Fléchage du terrain. Petit panneau vert à flèche blanche orientée vers la droite sur un poteau métallique gris.',
    'car':'Voiture de famille. Profil rouge orangé aux larges vitres bleues, bande blanche le long des flancs et deux pneus noirs cerclés de gris.',
    'ball':'Ballon du match. Sphère ivoire à pentagone sombre au centre et cinq panneaux noirs périphériques reliés par des coutures fines.',
    'bench':'Banc des remplaçants. Quatre longues lattes de bois d’un brun chaud sur deux pieds en fer aux angles carrés.',
    'tree':'Arbre de la touche. Ramure fourchue de bois brun, feuillage vert en masses rondes et bac au ton de terre cuite.'
  },
  [arena]:{
    'board':'Tableau des scores. Grand cadran blanc dans une caisse bleu nuit, deux colonnes lumineuses rouge et bleue de chaque côté et huit diodes jaunes en bas.',
    'red':'Gants du coin rouge. Paire de gants écarlates à poignets rayés de blanc sur fond sombre dans un casier rouge à rebord de métal.',
    'ring':'Ring du championnat. Plateau trapézoïdal bleu à ovale crème, quatre poteaux rouges et bleus, trois cordes de chaque côté et jupe bleu nuit à sept étoiles blanches. Escabeau au milieu.',
    'blue':'Gants du coin bleu. Deux gants de boxe bleus à coins arrondis dans une vitrine bleu roi sur pieds, poignets blancs et coutures discrètes.',
    'stands':'Gradins du Spectrum. Trois rangées de six sièges aux reflets obliques sur le haut. Les rangs bleu nuit encadrent une bande de fauteuils rouges.',
    'sign':'Enseigne des tribunes. Caisson bleu surmonté d’un capot d’acier, trois étoiles en ligne avec la plus claire au centre.',
    'bag':'Sac de frappe. Haut sac rouge sombre à deux bandes noires. Deux chaînes courtes en V renversé retiennent le sommet.',
    'pass':'Accès aux vestiaires. Fermé avec trois cordes rouge, blanche et bleue et témoins rouges. Ouvert avec passage transparent entre balises vertes.',
    'bell':'Gong du ring. Gros disque jaune à noyau de bronze sur socle roux. Maillet en travers, tête noire dirigée vers le haut à droite.',
    'desk':'Table des juges. Trois feuilles crème à lignes sombres et crayons posés en biais sur une longue table en bois.',
    'seats':'Places du premier rang. Dix fauteuils bleu sombre en deux rangées de cinq, dossiers rembourrés au liseré clair.',
    'scales':'Balance de la pesée. Plateforme métallique surmontée d’un grand cadran rond gradué à aiguille sombre en haut d’une tige verticale.',
    'belt':'Ceinture du championnat. Lanière de cuir brun rouge, plaque ronde dorée ornée d’une étoile et motifs en losanges aux extrémités.',
    'bench':'Banc des vestiaires. Lattes de bois foncé à reflets rouges et serviette blanche à bordure bleue retombant sur la partie gauche.'
  },
  [storm]:{
    'guard':'Poste de secours. Cabane crème à quatre baies bleues sur pilotis avec courte volée de marches. Toiture rouge à pans et rambarde jaune pâle.',
    'wheel':'Grande roue de la jetée. Douze nacelles rouges, bleues et jaunes autour d’une double jante rouge et or. Moyeu étoilé relié à la jante par douze rayons crème, deux jambes obliques sur socle bordeaux.',
    'sign':'Panneau d’alerte. Losange jaune à liseré noir sur poteau gris. Un aileron sombre au-dessus d’une vague stylisée à angles nets.',
    'fin':'Aileron dans la crue. Pointe recourbée vers la gauche, dos bleu nuit et arête gris bleu. Trois vagues blanches et turquoise recouvrent le pied.',
    'truck':'Utilitaire échoué. Profil rouille à fenêtres bleues légèrement penché, trois lignes de vagues recouvrent les roues.',
    'cone':'Cône de voirie. Petit cône orange tronqué à bande blanche horizontale sur socle carré aplati.',
    'breakers':'Brise-lames. Trois paires de grosses poutres de bois croisées et blanchies par le sel, brisées par une ligne d’écume en bas.',
    'float':'Bouée de sauvetage. Anneau rouge à centre transparent, quatre bandes blanches régulièrement réparties et contour sombre.',
    'pass':'Barrage de la bretelle. Fermé avec bande oblique jaune et noire, vague blanche et témoins rouges. Ouvert sans barrage, deux témoins verts.',
    'chain':'Bollard du quai. Pieu brun court à tête biseautée, quatre tours de cordage gris sombre et bleu à sa base.',
    'boat':'Vedette de secours. Longue coque bleue à bande rouge, bastingage blanc et petite cabine à quatre hublots au-dessus de l’écume.',
    'anchor':'Ancre de la jetée. Tige de fer noir à anneau supérieur, traverse métallique bleue et deux bras terminés en pointes losangées.',
    'fence':'Barrière de voirie. Longue traverse à rayures obliques jaunes et noires sur deux pieds de métal, deux feux rouges saillants.',
    'motor':'Moteur hors-bord. Coffrage d’acier à cinq fentes d’aération, arbre vertical et hélice à deux pales bleutées.'
  },
  [beam]:{
    'villa':'Résidence du port. Cinq panneaux de verre bleu fumé à croisée horizontale et étroit balcon de métal clair à barreaux.',
    'pool':'Piscine de la terrasse. Bassin rectangulaire turquoise serti de blanc, deux mains courantes de métal à gauche et reflets à droite.',
    'column':'Colonne de lumière bleue. Deux tours aux baies bleues et antennes rouges encadrent une colonne translucide de quatre couches cyan et blanches. Disques elliptiques à la base et éclats verticaux.',
    'scope':'Jumelles de terrasse. Deux grandes optiques noires à liseré bleu et reflets blancs sur une tête inclinée. Pied de métal à semelle horizontale.',
    'penthouse':'Baies du penthouse. Large façade à cinq travées de verre bleu nuit, quelques reflets orange et garde-corps bleu acier en bas.',
    'vent':'Ventilation du toit. Caisson bleu sombre à capot de zinc pâle et cinq lames d’aération turquoise.',
    'rails':'Garde-corps de terrasse. Petite section de rambarde d’acier clair à barreaux régulièrement espacés sur fond transparent.',
    'pass':'Portillon du balcon. Fermé avec barreaux bleu clair et feux rouges. Ouvert avec passage vide entre deux témoins verts.',
    'frond':'Palmier en bac. Tronc mince à deux coudes et sept palmes bleu-vert découpées sur un bac d’acier sombre.',
    'lounge':'Chaise longue. Assise ivoire bleuie à dossier relevé sur la gauche et coussin turquoise sur deux pieds de métal.',
    'chair':'Banc du front de mer. Quatre lattes bleu ardoise à arêtes éclairées fixées sur deux pieds d’acier.',
    'boat':'Voilier de la marina. Voile crème à gauche et foc vermillon à droite sur mât de bois. Coque bleue à liseré rouge.',
    'hull':'Vedette à quai. Coque bleu sombre et liston blanc, cabine beige à quatre vitrages, vague bleue à la flottaison.',
    'mast':'Fanion du ponton. Fin mât gris à double hauban sur socle bleu, pavillon rouge triangulaire vers la droite.'
  },
  [gallery]:{
    'gatehouse':'Entrée du musée. Petit porche de pierre blonde sous corniche claire et grille de bronze dans une arche en plein cintre.',
    'prism':'Pyramide de verre. Deux pans vitrés bleu pétrole de largeurs différentes. Faire converger les fines arêtes claires au sommet, étoile blanche sur le versant gauche.',
    'hall':'Grande Galerie. Trois tableaux de paysages protégés par trois cintres à clef claire sur fond grenat. Quatre colonnes cannelées de pierre dorée, frise rectangulaire et deux degrés clairs.',
    'canvas':'Paysage du soir. Grande toile verticale à ciel mauve et soleil crème au-dessus de deux crêtes sombres. Cadre double doré à clous d’angle.',
    'arch':'Galerie latérale. Deux arcades de pierre blonde avec lanterne dans chaque niche et trois colonnes cannelées devant les baies.',
    'rosette':'Rosace de la galerie. Étoile à huit pointes ocre et or dans un médaillon sombre cerclé de jaune sur boiserie brune.',
    'lantern':'Lampes de la galerie. Deux lanternes à facettes jaunes sur pieds de bronze réunis par un socle acajou.',
    'easel':'Chevalet de la réserve. Petit paysage aux tons bleus et verts sur deux longues jambes de bois ouvertes en triangle.',
    'pass':'Cordon de la galerie. Fermé avec cordon d’or suspendu entre deux montants rouges. Ouvert avec passage libre et deux feux verts.',
    'case':'Vitrine du bijou. Losange doré sur fond de verre bleu dans un coffret en acajou, reflet oblique et tranche claire.',
    'chest':'Coffre de la réserve. Coffre rectangulaire brun-rouge à deux sangles verticales, bandeau horizontal doré et plaque de serrure au centre.',
    'plinth':'Maquette de la pyramide. Petite pyramide ocre sur socle carré de pierre brune à dessus crème. Losange sombre sur la face principale.',
    'panel':'Panneau des étoiles. Trois étoiles à six rayons en file sur un grand panneau couleur parchemin dressé sur deux pieds minces.',
    'desk':'Table des inventaires. Deux fiches à bandeaux rouges posées côte à côte sur une table de bois à pieds massifs.'
  },
  [ranch]:{
    'stalls':'Boxes de la cour. Deux stalles aux demi-portes de bois et grilles hautes à barreaux verticaux sous un toit de tuiles brun rouge.',
    'stable':'Portes de l’écurie. Grand vantail double en bois brun à deux renforts croisés, murs couleur sable et toiture à tuiles canal.',
    'court':'Cour à arcades. Trois baies cintrées sur quatre colonnes crème sous un grand toit de tuiles rouges. Deux lanternes de cuivre encadrent la porte centrale à lattes de bois et bouton doré.',
    'bell':'Cloche de l’hacienda. Petite tour ocre aux murs épais, une cloche de bronze doré dans une ouverture cintrée, corniche de tuiles orangées.',
    'wing':'Aile des balcons. Quatre fenêtres hautes aux vitres allumées sur un mur ocre. Balcon au garde-corps sombre et tuiles rondes.',
    'vines':'Vignes du balcon. Cinq touffes de feuillage vert alternant nuances sombres et claires sur un bac en terre cuite.',
    'trough':'Abreuvoir. Cuve courte de bois brun à ouverture elliptique remplie d’eau turquoise et rebord ivoire.',
    'pass':'Barrière de l’écurie. Fermée avec deux traverses de bois, renfort en biais et montants à feux rouges. Ouverte sans traverses et feux verts.',
    'cactus':'Cactus du patio. Deux bras relevés à des hauteurs différentes et fleur rouge au sommet sur un tronc vert strié. Pot roux à bord clair.',
    'cart':'Charrette du domaine. Caisse brune à trois traverses claires, deux grandes roues à rayons et timon qui descend vers la droite.',
    'orange':'Oranger du jardin. Arbre à tronc noueux, feuillage vert en masses étagées et fruits orangés au-dessus d’un bac de terre cuite.',
    'bench':'Banc du patio. Quatre longues lattes de bois brun chaud sur pieds gris sombre, arêtes rehaussées d’ocre.',
    'fountain':'Fontaine de la cour. Large bassin elliptique turquoise à margelle blanche, petit plateau sur pied central et cinq jets d’eau bleus à remous blancs.',
    'well':'Puits couvert. Cuve en pierres ocre à ouverture noire sous un toit de tuiles porté par deux poutres. Petit seau gris suspendu dans l’axe.'
  }
};
function district(u,plan,brief){
  return {plan,ground,prop,air,sprites:sprites[u],brief};
}
export default {
  [news]:district(news,chicago,'À Chicago, le métro surélevé dessine deux coudes derrière les immeubles de brique. Les journaux guident de la rédaction au seuil du bar McGinty’s. L’horloge indique la rue des livraisons qui coupe la grande avenue à l’est.'),
  [zinc]:district(zinc,rooftops,'Sur les grands boulevards, les pans de zinc nervurés plongent vers des façades éclairées. Trois souches de cheminées dominent deux sentiers en dents de scie. Échelles et pontons de planches relient les lucarnes à la parabole et au projecteur.'),
  [inn]:district(inn,orders,'À Domrémy en 1430, les planches de la taverne relient le comptoir aux tables desservies de chaque côté. Le comptoir des commandes est pris entre les fûts et la cheminée. La porte près des sacs donne un passage court depuis le cellier.'),
  [movie]:district(movie,cinema,'Dans le cinéma de Nick, le faisceau de la cabine à deux bobines éclaire une bande de pellicule posée de biais. Les allées en éventail descendent vers les fauteuils rouges. Le billet doré veille à droite de l’écran aux cadres emboîtés.'),
  [pitch]:district(pitch,football,'À Bouzolles, le terrain de foot prend tout le centre du quartier. La rue passe derrière le but entre le pavillon à volets verts et la friterie. Le point de penalty fait face au filet tandis que le fanion indique la sortie vers le banc de touche.'),
  [arena]:district(arena,spectrum,'Dans le Spectrum de Philadelphie, une montée aux chevrons blancs se partage en deux allées étoilées de couleurs opposées. Le ring du championnat occupe le haut de cette fourche entre les vitrines de gants. Le gong indique la sortie des vestiaires.'),
  [storm]:district(storm,pier,'À Santa Monica, la bretelle inondée coupe le platelage en bois en dessinant un S. À gauche, la grande roue signale les pilotis du poste de secours. Après le panneau jaune et l’aileron, le raccourci de la bouée rejoint la chaussée devant l’utilitaire échoué.'),
  [beam]:district(beam,marina,'À Marina del Rey, une colonne bleue jaillit entre deux tours au-dessus de la terrasse. Deux diagonales contournent le motif de lumière au sol entre la piscine et les jumelles. Le ponton central descend vers les bateaux du port.'),
  [gallery]:district(gallery,museum,'Au Louvre de nuit, deux tapis grenat traversent le parquet à chevrons. La pyramide de verre repère l’entrée ouest. Sous les trois paysages de la Grande Galerie, la marqueterie dorée oriente le regard vers les vitrines à l’est.'),
  [ranch]:district(ranch,hacienda,'Dans l’hacienda de Don Rafael, le patio en mosaïque turquoise sépare l’oranger et la fontaine des arcades sous tuiles canal. La cloche surplombe le chemin du puits. Un trajet en zigzag rejoint le balcon derrière les portes des écuries.')
};
