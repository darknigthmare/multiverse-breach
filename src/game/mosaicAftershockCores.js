// Traversable streets, raised scenery and the painted ground share the same
// actor-space plan. Only the artwork adds the distance from centre to feet.
import { TAU, rect, poly, line, oval, glow, floor, at, stone } from './mosaicFacadeBrushes.js';
import { path, block, run, site } from './mosaicStreetPlans.js';
import { STREET_ROUTES } from './mosaicStreetRoutes.js';
import { MOSAIC_PERSON_FOOT_OFFSET as FOOT } from './mosaicCityRuntime.js';
import { drawBiomeGround } from './mosaicBiomeGround.js';

const march='System of a Down', house='The Collector', vegas='The Weeknd', nest='Them!';
const ship='Virus', dock='Angels Fall First', beat='BIT.TRIP', works='Chappie';
const town='Defiance', temple='E.Y.E: Divine Cybermancy';
const high=(id,...dimensions)=>block(id,'tower',...dimensions);
const low=(id,...dimensions)=>block(id,'stacks',...dimensions);
const gate=(x,y,w=100)=>block('pass','gate',x,y,w,42);
const race=(world,...p)=>run(...STREET_ROUTES[world].slice(3),...p);

// Two service streets run behind the tables. The parade can still follow
// the avenue when the little western cross street is closed.
function procession(){
  const avenue=[[116,142],[392,142],[572,142],[952,142],[1332,142],[1542,142],[1740,142]];
  return {
    landmarks:[
      high('brass',195,429,150,148), high('tenement',478,429,208,161),
      high('feast',864,442,353,155), high('band',1198,431,151,153),
      high('corner',1463,432,166,130),low('drums',1630,437,111,113),
      low('tray',174,650,94,83),gate(304,650,132),low('stand',423,650,82,100),
      low('cart',1648,637,122,89),low('cases',315,907,145,78),
      low('bar',649,918,199,89),low('soup',1110,917,146,101),
      high('speaker',1449,914,132,88),low('crates',1184,222,140,62)
    ],
    sites:[site('A',1740,142,'Tête du défilé','Parade front'),site('B',304,752,'Entrée de service','Service entry')],
    flow:race(march,...avenue.slice(1,6)),
    paths:[
      path('drill',129,...avenue),
      path('backs',47,[68,287],[1740,287]),path('serve',68,[68,574],[1740,574]),
      path('seating',126,[68,752],[1740,752]),path('sound',42,[152,1040],[1740,1040]),
      path('round',55,[116,142],[68,190],[68,956],[152,1040]),
      path('spoons',61,[392,142],[304,230],[304,752]),
      path('snare',59,[572,142],[632,202],[632,574],[518,688],[518,1040]),
      path('lead',48,[952,142],[1092,282],[1092,574],[978,688],[978,752]),
      path('tambour',48,[1332,142],[1332,574],[1506,748],[1506,752]),
      path('service',53,[1740,142],[1740,1040]),path('keys',68,[847,574],[847,1040]),
      path('wings',53,[1291,752],[1291,1040])
    ]
  };
}

// A matched pair of corridors outlines the house and its cellar. The carpet
// descends from the central opening to the turn at the bottom of the steps.
function residence(){
  const gallery=[[95,318],[317,318],[317,155],[673,155],[673,264],[1024,264],[1024,125],[1434,125],[1434,318],[1740,318]];
  return {
    landmarks:[
      high('window',180,424,151,134), high('piano',458,445,194,135),
      high('stairs',836,437,332,147), high('books',1179,437,192,139),
      high('clock',1394,431,108,140), low('sofa',1612,431,167,134),
      low('hall',220,648,160,91),low('bottles',1467,647,92,76),
      gate(1579,647),low('can',1680,647,70,83),low('coffer',198,906,151,110),
      low('organ',461,912,177,103),low('chest',709,925,112,71),
      high('rack',1184,919,195,103),low('wash',1435,918,162,100),
      low('safe',841,137,123,98)
    ],
    flow:race(house,gallery[2],gallery[3],gallery[4],gallery[5],gallery[6]),
    sites:[site('A',1434,125,'Palier des chambres','Bedroom landing'),site('B',838,1040,'Retour de cave','Cellar return')],
    paths:[
      path('bedrooms',55,...gallery),path('vestibule',71,[63,563],[1740,563]),
      path('steps',102,[838,563],[838,1040]),path('entresol',67,[63,749],[1740,749]),
      path('parlour',39,[317,318],[317,563],[368,563],[368,749],[325,749],[325,1040]),
      path('dining',50,[673,264],[624,264],[624,1040]),path('library',46,[1024,264],[1040,264],[1040,1040]),
      path('back',52,[1434,318],[1322,318],[1322,563],[1322,749],[1322,1040]),
      path('office',45,[1579,563],[1579,1040]),
      path('cellars',49,[95,318],[63,318],[63,1040],[1740,1040],[1740,318])
    ]
  };
}

function strip(){
  const ring=[[65,352],[315,102],[584,102],[743,261],[991,261],[1150,102],[1434,102],[1740,408]];
  return {
    landmarks:[
      high('palm',179,418,126,150),high('hotel',476,436,191,164),
      high('casino',854,433,356,168),high('sign',1193,435,168,159),
      high('suites',1454,461,190,126),high('frond',1628,448,87,98),
      low('cab',187,658,178,98),low('stand',1465,668,101,88),
      gate(1578,668),low('bell',1680,668,74,89),
      low('car',387,919,227,98),low('jackpot',688,913,141,98),
      low('roulette',1107,904,184,99),low('limo',1452,907,231,96)
    ],
    sites:[site('A',65,352,'Allée des loges','Backstage lane'),site('B',1740,869,'Station de nuit','Night cab rank')],
    flow:race(vegas,...ring.slice(1,6)),
    paths:[
      path('backstage',63,...ring),path('neon',94,[65,551],[461,551],[653,743],[1026,743],[1218,551],[1740,551]),
      path('wet',58,[65,770],[425,770],[583,612],[1090,612],[1255,777],[1740,777]),
      path('carpet',98,[854,536],[854,743]),path('boulevard',83,[65,352],[65,874],[231,1040],[1569,1040],[1740,869],[1740,408]),
      path('valet',44,[315,102],[315,551],[425,661],[425,770]),
      path('cashier',42,[584,102],[625,143],[625,535],[667,577],[667,612]),
      path('tower',49,[1150,102],[1066,186],[1066,612]),
      path('taxi',47,[1434,102],[1321,215],[1321,551],[1446,551],[1578,598],[1578,777]),
      path('return',52,[425,770],[561,804],[561,1040]),
      path('garage',46,[1255,777],[1255,1040]),path('sunrise',68,[854,743],[854,1040])
    ]
  };
}

function cone(){
  const crest=[[140,245],[270,97],[461,179],[646,117],[886,194],[1123,152],[1319,250],[1521,182],[1740,245]];
  return {
    landmarks:[
      high('mesa',188,418,178,144),low('west',465,407,109,117),
      high('mouth',850,437,325,150),low('east',1172,424,108,137),
      high('cliff',1446,429,176,160),low('prickly',1628,407,102,120),
      low('rib',168,629,104,97),gate(287,629,108),low('meter',407,629,105,87),
      low('rocks',1635,660,115,98),low('truck',351,908,204,115),
      low('south',683,910,115,93), low('shaft',1087,917,163,91),
      low('boom',1444,914,153,100)
    ],
    sites:[site('A',646,117,'Dos de la dune','Dune crest'),site('B',938,1040,'Piste du bassin','Basin trail')],
    flow:race(nest,...crest.slice(1,6)),
    paths:[
      path('rim',58,...crest),
      path('chamber',85,[850,553],[680,553],[533,648],[699,795],[998,795],[1164,648],[1017,553],[850,553]),
      path('burrow',63,[850,553],[850,718],[938,806],[938,1040]),
      path('tracks',64,[140,245],[49,362],[49,696],[192,819],[192,988],[414,1040],[1433,1040],[1740,897],[1740,245]),
      path('fork',42,[270,97],[327,279],[327,476],[287,539],[287,760],[192,819]),
      path('gallery',53,[49,524],[251,535],[533,539],[680,553],[608,455],[646,117]),
      path('tail',49,[49,732],[287,760],[480,744],[533,648],[542,988],[692,1040]),
      path('maze',49,[1123,152],[1062,284],[1062,500],[1017,553]),
      path('wind',53,[1319,250],[1297,478],[1164,648],[1502,539],[1740,570]),
      path('spur',53,[1740,796],[1387,752],[1164,648],[1273,851],[1241,1040])
    ]
  };
}

function vessel(){
  const bow=[[71,354],[238,187],[445,112],[804,112],[1091,112],[1347,167],[1540,275],[1740,475]];
  return {
    landmarks:[
      high('derrick',198,415,139,145),high('radar',512,404,186,159),
      high('claw',861,434,338,148),high('bridge',1194,414,164,154),
      high('funnel',1438,409,108,148),low('davit',1584,472,110,132),
      low('buoy',188,646,120,98),low('drum',1456,650,82,93),
      gate(1562,650,110),low('gauge',1664,650,77,85),
      low('boat',376,900,197,97),low('screws',671,912,151,97),
      low('winch',1109,903,155,94),low('engine',1459,900,209,93)
    ],
    sites:[site('A',445,112,'Balcon du radar','Radar platform'),site('B',1740,817,'Davier de poupe','Stern davit')],
    flow:race(ship,...bow.slice(1,6)),
    paths:[
      path('prow',71,...bow),path('port',65,[71,354],[71,554],[1370,554],[1740,554],[1740,475]),
      path('starboard',64,[71,554],[71,758],[1740,758],[1740,554]),
      path('coast',45,[71,758],[207,950],[391,1040],[1456,1040],[1619,967],[1740,817],[1740,758]),
      path('mount',48,[238,187],[343,292],[343,758]),
      path('hatch',49,[804,112],[651,265],[651,554],[549,656],[549,1040]),
      path('lift',51,[1091,112],[1064,139],[1064,554],[1166,656],[1166,758]),
      path('aft',47,[1347,167],[1360,180],[1360,554],[1360,758],[1242,876],[1242,1040]),
      path('flood',58,[1562,554],[1562,758]),path('bulkhead',78,[859,554],[859,1040])
    ]
  };
}

// Two loading ramps slope past one another between the transport's engines.
function freighter(){
  const jetty=[[94,267],[328,267],[478,117],[782,117],[888,223],[1134,223],[1256,101],[1513,101],[1740,328]];
  return {
    landmarks:[
      high('tower',193,423,157,138), high('engine',488,423,174,157),
      high('shuttle',838,433,355,151),high('jet',1190,423,176,154),
      low('crane',1453,412,183,148),low('cone',1634,452,95,119),
      low('anchor',165,633,101,93),gate(292,633,127),low('cell',413,633,97,96),
      low('bracket',1619,652,155,98),low('load',343,922,205,101),
      low('fuel',679,917,146,101),low('tract',1141,922,228,100),
      low('visor',1504,914,122,94),low('pipe',933,111,135,90)
    ],
    sites:[site('A',478,117,'Plateau des grues','Crane platform'),site('B',1233,762,'Quai des soutes','Hold dock')],
    flow:race(dock,...jetty.slice(1,6)),
    paths:[
      path('jetty',77,...jetty),
      path('freight',81,[61,538],[546,538],[770,762],[1740,762]),
      path('unload',78,[61,762],[913,762],[1137,538],[1740,538]),
      path('lift',106,[838,527],[838,1040]),path('apron',51,[94,267],[61,300],[61,866],[235,1040],[1740,1040],[1740,328]),
      path('dock',54,[328,267],[292,303],[292,762]),path('intake',49,[478,117],[614,253],[614,606]),
      path('steps',46,[1134,223],[1063,294],[1063,612]),path('strut',48,[1513,101],[1325,289],[1325,538]),
      path('clamps',58,[1271,538],[1390,657],[1390,1040]),path('winch',58,[546,538],[546,1040])
    ]
  };
}

function rhythm(){
  const square=[[55,211],[283,211],[283,99],[572,99],[572,231],[910,231],[910,101],[1267,101],[1267,221],[1538,221],[1538,110],[1740,110]];
  return {
    landmarks:[
      high('pulse',160,433,133,132),high('peak',427,433,174,138),
      high('equalizer',813,435,340,143),high('spikes',1129,435,156,135),
      low('trail',1407,433,165,116),low('tap',1636,417,101,134),
      low('minus',184,648,108,76),low('switch',1456,648,95,74),
      gate(1573,648,111),low('plus',1676,648,72,74),low('wave',338,917,210,90),
      low('mix',675,917,125,89),low('tape',1144,917,191,91),low('rest',1461,917,116,82)
    ],
    sites:[site('A',572,231,'Mesure haute','Upper bar'),site('B',1274,1040,'Fin de boucle','Loop end')],
    flow:race(beat,...square.slice(3,8)),
    paths:[
      path('cycle',54,...square),path('beat',85,[55,567],[1740,567]),
      path('offbeat',85,[55,737],[1740,737]),path('loop',49,[55,211],[55,1040],[1740,1040],[1740,110]),
      path('cut',42,[283,211],[283,567],[365,567],[365,737]),
      path('bars',42,[572,231],[572,567],[669,567],[669,737],[540,737],[540,1040]),
      path('osc',50,[910,231],[995,231],[995,278],[1020,278],[1020,567],[986,567],[986,737],[875,737],[875,1040]),
      path('cross',47,[1267,221],[1267,567],[1182,567],[1182,737],[1274,737],[1274,1040]),
      path('fade',55,[1538,221],[1550,221],[1550,567],[1573,567],[1573,737])
    ]
  };
}

function foundry(){
  const rails=[[103,258],[372,258],[514,116],[858,116],[1234,116],[1382,264],[1568,264],[1740,92]];
  return {
    landmarks:[
      high('rack',204,399,155,125), high('left',467,412,180,158),
      high('gantry',855,430,354,148),high('right',1184,412,177,154),
      high('chart',1413,414,126,150),low('press',1608,436,153,119),
      low('gauge',176,639,110,86),gate(304,639,122),low('barrel',425,639,92,91),
      low('cart',1625,653,141,103),low('weld',357,923,221,94),
      low('bins',672,913,159,95),low('lathe',1148,905,188,104),low('tools',1445,923,156,100),
      low('heater',816,245,156,78)
    ],
    sites:[site('A',858,116,'Aiguillage des rails','Rail junction'),site('B',1369,747,'Poste de mesure','Measuring station')],
    flow:race(works,...rails.slice(1,6)),
    paths:[
      path('frame',72,...rails),path('line',58,[103,258],[71,290],[71,1040],[1740,1040],[1740,92]),
      path('pit',63,[519,647],[630,536],[1074,536],[1185,647],[1074,758],[630,758],[519,647]),
      path('bridge',68,[857,536],[857,1040]),path('north',51,[71,537],[630,537]),
      path('south',51,[71,756],[630,756]),path('lock',50,[304,537],[304,756]),
      path('test',46,[372,258],[332,298],[332,537]),path('body',48,[514,116],[630,232],[630,536]),
      path('electrics',47,[1234,116],[1074,276],[1074,536],[1369,536],[1369,747],[1085,747]),
      path('dock',43,[1568,264],[1506,326],[1506,536],[1369,536]),
      path('switch',58,[1506,536],[1740,536]),path('crane',56,[1369,747],[1740,747]),
      path('skip',46,[519,647],[519,1040]),path('testbed',47,[1185,647],[1280,742],[1280,1040])
    ]
  };
}

function market(){
  const slope=[[93,168],[289,224],[486,156],[622,242],[853,106],[1084,226],[1330,117],[1535,229],[1740,255]];
  return {
    landmarks:[
      high('tower',186,410,154,145),high('store',469,442,175,124),
      high('need',827,432,315,166),high('clinic',1178,437,185,154),
      high('hotel',1427,419,137,135),high('sign',1617,419,94,129),
      low('plant',174,633,154,96),low('bench',1467,615,108,77),
      gate(1578,615),low('tin',1671,615,74,89),low('jeep',365,932,214,105),
      low('rocks',679,921,146,94),low('stall',1118,921,184,100),
      low('bike',1486,919,171,101),low('gen',809,252,174,76)
    ],
    sites:[site('A',853,106,'Chemin de la dynamo','Dynamo lane'),site('B',1740,698,'Vers les arches','To the arches')],
    flow:race(town,...slope.slice(1,6)),
    paths:[
      path('stairs',57,...slope),path('hill',105,[65,737],[361,748],[791,602],[984,582],[1388,711],[1740,698]),
      path('ridge',54,[93,168],[44,521],[65,737],[190,1040],[1740,1040],[1740,255]),
      path('stalls',47,[44,521],[278,522],[361,748],[588,783],[861,754],[1144,811],[1388,711]),
      path('hook',52,[289,224],[332,364],[300,585]),
      path('tow',48,[622,242],[602,428],[660,646],[541,816],[541,1040]),
      path('service',48,[1084,226],[1037,400],[1060,607],[944,749],[887,1040]),
      path('yard',49,[1330,117],[1316,339],[1328,543],[1199,650],[1291,860],[1251,1040]),
      path('bar',57,[1740,515],[1578,516],[1578,704]),path('quay',50,[1328,543],[1578,516])
    ]
  };
}

function cathedral(){
  const vault=[[90,260],[265,85],[530,85],[676,231],[833,278],[990,231],[1136,85],[1417,85],[1592,260],[1740,260]];
  return {
    landmarks:[
      high('tower',188,418,154,160),high('west',500,427,188,154),
      high('nave',833,434,336,157),high('east',1166,427,188,154),
      high('spire',1442,437,155,134),low('relic',1628,427,105,106),
      low('lamp',185,657,108,89),gate(309,657,118),low('font',427,657,93,99),
      low('obelisk',1618,653,130,114),low('choir',354,914,220,95),
      low('altar',699,916,124,96),low('orb',1128,900,144,99),
      low('organ',1467,909,178,101)
    ],
    sites:[site('A',833,278,'Balcon du grand sceau','Seal balcony'),site('B',1740,735,'Palier des chants','Choir landing')],
    flow:race(temple,...vault.slice(2,7)),
    paths:[
      path('apse',67,...vault),
      path('ambit',57,[90,260],[60,290],[60,860],[240,1040],[1560,1040],[1740,860],[1740,260]),
      path('aisle',79,[60,555],[1740,555]),path('rift',95,[833,555],[833,1040]),
      path('north',52,[265,85],[331,151],[331,555],[309,555],[309,754]),
      path('left',47,[676,231],[631,276],[631,555],[490,696],[490,812],[583,905],[583,1040]),
      path('right',47,[990,231],[1034,275],[1034,555],[1175,696],[1175,812],[994,826],[996,1040]),
      path('taper',52,[1417,85],[1324,178],[1324,555],[1324,1040]),
      path('balcony',60,[60,754],[491,754],[664,689],[833,790],[1002,689],[1175,754],[1324,754],[1740,735])
    ]
  };
}

const layouts=new Map([[march,procession],[house,residence],[vegas,strip],[nest,cone],[ship,vessel],
  [dock,freighter],[beat,rhythm],[works,foundry],[town,market],[temple,cathedral]]);

const ink='#140f21',rim='#2e3147',zinc='#8796a2',steel='#4d5e75',ice='#d3edf4';
const scarlet='#ce3242',red='#ff534d',rose='#ff699f',gold='#ffd45c',cream='#fff0c8';
const soil='#ac603e',leather='#643236',copper='#df8845',sand='#f4c578';
const limeLight='#aedd6b',cyan='#5bfced',blue='#3886d8',mint='#48df9f',purple='#8953d2',magenta='#f24bbb';
const sides=[-1,1],tiles=[rose,gold,mint,cyan,'#8e92ff',magenta];
const tones={
  // Background, tile, road centre, outer rim, road marking
  [march]:['#40383f','#655457','#494859','#e0c493','#ffcd46'],
  [house]:['#201c2a','#664330','#74343e','#4e2935','#ecb661'],
  [vegas]:['#1b142a','#321933','#31213f','#871935','#ff464a'],
  [nest]:['#bd774a','#e8af6a','#f7cf8e','#bf7540','#fff0b6'],
  [ship]:['#0b2138','#204366','#45637a','#203047','#ffa461'],
  [dock]:['#101626','#283445','#506a82','#76939c','#ffbd42'],
  [beat]:['#140e30','#211347','#27225a','#5347a2','#f558bb'],
  [works]:['#353140','#535256','#606469','#1d1b27','#ffc239'],
  [town]:['#753932','#b66543','#cf925f','#814430','#f8bf71'],
  [temple]:['#1b142e','#362c49','#534466','#1e213c','#ab89ff']
};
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
function chevron(c,x,y,angle,col,w=25){
  at(c,x,y,()=>{
    c.rotate(angle);line(c,[[-w*.36,-w*.5],[0,0],[-w*.36,w*.5]],col,5);
  });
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
function spray(c,n,color,v=100){
  for(let i=1;i<=n;i++){
    const x=(i*313+i*i*37)%1840,y=(i*317+i*i*11)%1100;
    rect(c,x,y,4+i%v,1+i%3,color);
  }
}
function river(c,x,y,w,h,col){
  for(const [a,b,t] of [[0,0,col],[-13,-11,col],[4,-23,col]])oval(c,x+a,y+b,w+2*a,h,t);
  for(let i=1;i<=9;i++){
    const a=20+i*41%(w-14);
    rect(c,x-a,y-h-10+i*109%(h*2),a*1.54,i%3+1,i%2?ice+'65':'#15082e60');
  }
}
function bedding(c,w){
  const [base,tile]=tones[w];
  rect(c,0,0,1870,1130,base);
  if(w===nest||w===town){
    rect(c,0,0,1870,1130,tile);
    for(let i=0;i<60;i++){
      const x=i*347%1810,y=i*173%1100;
      poly(c,[[x-99,y],[x-33,y-23],[x+46,y-17],[x+89,y],[x+12,y-7]],i%2?'#ffeb9a3e':'#8c301d34',null);
    }
    for(let i=0;i<300;i++){
      const x=i*1021%1791,y=i*701%1099;
      line(c,[[x,y],[x+9,y-3],[x+17,y],[x+11,y+2]],'#69212b46',3);
      rect(c,x+3,y-4,9,2,'#ffecb996');
    }
    if(w===nest){
      for(let i=9;i>0;i--){
        const r=i*87;
        oval(c,850,483,r,r*.49,i%2?'#ffe9b026':'#df804125','#a5513946',2);
        oval(c,852,481,r,r*.49,null,'#fff0ade0',1.5);
      }
    }else{
      for(const x of [156,560,1198,1615]){
        line(c,[[x,0],[x+19,190],[x+2,224],[x+40,310],[x+16,360],[x+47,483]],'#551f264f',15);
      }
    }
    spray(c,940,'#63342b4f',8);spray(c,670,'#ffefad8a',5);
    return;
  }
  if(w===ship){
    for(let i=0;i<170;i++){
      const x=i*599%1806,y=i*397%1140;
      line(c,[[x-75,y],[x-44,y-9],[x-20,y-5],[x,y-20],[x+29,y-4],[x+70,y]],i%2?'#294a64':'#1f3954',10);
      rect(c,x-6,y-19,13,3,'#9bdefb7a');
    }
    const deck=[[108,320],[388,126],[490,89],[1031,89],[1413,173],[1684,386],[1792,577],
      [1792,792],[1501,1009],[356,1009],[108,838]];
    poly(c,deck,'#2c4151','#708391',13);
    c.save();c.clip();
    for(let x=112;x<1790;x+=48){
      rect(c,x,79,44,968,x%96<48?'#3c4d59':'#314657');
      for(let y=103;y<1000;y+=93)rect(c,x+5,y,3,4,'#86a0ad');
    }
    for(const x of [298,1478])river(c,x,674,202,98,'#163d58');
    river(c,939,909,178,84,'#193b51');
    c.restore();return;
  }
  if(w===temple){
    for(let y=-22;y<1210;y+=73)for(let x=y%2?0:54;x<1960;x+=108){
      kite(c,x,y,54,72,tile,base);kite(c,x,y,43,59,'#302644','#504764');kite(c,x,y,9,17,'#483268');
    }
    for(let i=0;i<10;i++)oval(c,833,539,59*i,38*i,null,i%3?'#ac80fe55':'#95f6e854',2);
    return;
  }
  if(w===dock){
    spray(c,770,'#b3ddff78',3);
    for(const x of [138,421,704,987,1270,1553]){
      for(let j=0;j<4;j++){
        const y=151+j*253;
        const shape=[[x-81,y-113],[x+68,y-113],[x+125,y-55],[x+125,y+80],[x+94,y+111],[x-120,y+111],[x-120,y-74]];
        poly(c,shape,tile,'#3f505e',5);
        for(let i=0;i<5;i++){
          rect(c,x-88,y-29+i*13,174,8,'#111a2b');rect(c,x+49,y-29+i*13,35,3,'#2c90bc');
        }
      }
    }
    return;
  }
  if(w===beat){
    for(let x=0;x<1850;x+=48)for(let y=0;y<1100;y+=48){
      rect(c,x,y,45,45,(x+y)%96?tile:'#1b153c');
      rect(c,x+3,y+3,4,4,'#483775');
    }
    for(let i=0;i<5;i++) {
      const col=tiles[i];
      for(let n=0;n<100;n++){
        const h=21*Math.sin((n+i)*.3);
        rect(c,n*20,129+i*210+h,15,4,col+'55');
      }
    }
    return;
  }
  if(w===house){
    for(let y=14;y<1100;y+=21)for(let x=-(y%4)*52;x<1850;x+=202){
      rect(c,x,y,199,19,y>707?'#354346':tile);
      rect(c,x,y,199,3,'#ffd7bc36');rect(c,x+17,y+14,121,2,'#2709204d');
    }
    for(const x of [63,325,624,1040,1322,1579]) {
      rect(c,x,585,46,149,'#20132172');rect(c,x+6,599,33,119,'#25131a40');
    }
    spray(c,860,'#160d174a',9);return;
  }
  for(let y=21;y<1120;y+=69)for(let x=0;x<1870;x+=91){
    rect(c,x,y,88,66,tile);
    rect(c,x+1,y+1,85,3,'#fff1c430');
    for(const a of [x+5,x+77])rect(c,a,y+56,4,4,'#1d0e2e68');
  }
  if(w===vegas){
    for(const x of [435,687,924,1308,1612]){
      river(c,x,688+(x%125),105,54,'#18112d');
      glow(c,x,611,203,'#fb093e6e');
    }
  }else if(w===works){
    for(let i=0;i<80;i++){
      const x=i*347%1860,y=i*193%1100;
      for(let j=0;j<3;j++)rect(c,x,y+j*10,74,7,'#1917257c');
    }
    spray(c,690,'#23172156',13);
  }else spray(c,620,'#2414212f',5);
}
function paving(c,w,ways){
  const [, ,road,edge,trim]=tones[w];
  c.lineJoin=w===nest||w===town?'round':'bevel';
  c.lineCap=w===town||w===nest?'round':'butt';
  for(const [extra,color] of [[13,edge],[4,trim+'96'],[0,road]]){
    for(const p of ways)line(c,p.points,color,p.width+extra);
  }
  for(const p of ways){
    const pts=p.points;
    c.save();
    if(w===march||w===vegas){
      c.setLineDash(w===march?[27,31]:[42,19]);
      line(c,pts,w===march?'#fff5d695':'#ffce9699',3);
    }else if(w===nest||w===town){
      c.setLineDash([6,19,3,5,4,11]);line(c,pts,'#79431c25',p.width*.55);
    }else if(w===ship||w===temple||w===works||w===house){
      c.setLineDash(w===ship?[4,11]:[2,34]);
      line(c,pts,'#130e245a',p.width-4);
    }else if(w===dock){
      c.setLineDash([4,8]);line(c,pts,'#24364683',p.width-3);
    }
    c.restore();
  }
}

function cutlery(c,x,y,s,col){
  at(c,x,y,()=>{
    oval(c,0,0,23,23,null,col,3);oval(c,0,0,17,17,null,col,1);
    line(c,[[-35,-19],[-35,18]],col,4);
    line(c,[[-40,-19],[-40,-7],[-30,-7],[-30,-19]],col,3);
    line(c,[[33,-19],[33,19]],col,4);oval(c,33,-11,6,9,col);
  },s);
}
function sigil(c,x,y,r,col){
  oval(c,x,y,r,r,ink,col,3);oval(c,x,y,r*.84,r*.84,null,col);
  rays(c,16,x,y,r*.78,r*.95,col,2);
  for(const d of sides)poly(c,[[x,y-r*.73*d],[x-r*.61,y+r*.48*d],[x+r*.61,y+r*.48*d]],ink+'58',col);
  gem(c,x,y,r*.22,r*.42,col);
}
function centres(c,w){
  if(w===march){
    for(const x of [154,641,1098,1435,1647]){
      for(let i=0;i<7;i++)rect(c,x,691+17*i,46,10,'#fff6d69d');
      cutlery(c,x+14,142,1.3,'#ffefbd');
    }
    for(let i=0;i<11;i++)cutlery(c,100+i*154,575,.72,'#e1ceb77e');
    for(const d of sides)for(let i=0;i<5;i++)chevron(c,847+d*(108+i*40),752,d>0?0:Math.PI,gold,43);
  }else if(w===house){
    for(const y of [564,749])for(const x of [150,422,736,966,1221,1510])kite(c,x,y,22,18,'#672834','#d9ae78');
    for(let j=0;j<15;j++){
      const x=838,y=514+j*14,half=35+j*2;
      rect(c,x-half,y,half*2,15,j<6?'#201324':'#46323b');rect(c,x-half,y,half*2,4,'#b88964');
      rect(c,x-20-j,y,40+j*2,10,'#771f37');
    }
    for(const d of sides)band(c,[[838+d*44,513],[838+d*74,731]],6,'#ad9159');
    for(const [x,y] of [[193,456],[448,536],[1185,480],[1526,762]])glow(c,x,y,112,'#ffac6459');
  }else if(w===vegas){
    for(const x of [212,551,759,991,1227,1518]){
      const y=698+(x%133);
      river(c,x,y,94,34,'#310f32');
      for(let j=0;j<13;j++)rect(c,x-64+j*9,y-41+18*Math.sin(j),7,30+16*Math.sin(j*.5),j%3?'#ff1a486c':'#ffaf5954');
    }
    poly(c,[[756,517],[951,517],[1001,709],[696,709]],'#8f1238',gold,4);
    for(let i=0;i<5;i++){
      stars(c,854,547+i*36,9,gold);
      for(const d of sides)lamp(c,854+d*(101+i*12),529+i*40,red,7);
    }
  }else if(w===nest){
    for(let i=0;i<23;i++){
      const x=856+Math.sin(i*.48)*45+(i>9?3*(i-9):0),y=544+i*22;
      for(const d of sides)at(c,x+d*21,y+d*5,()=>{
        c.rotate(d*.68);oval(c,0,0,4,10,'#ae653c','#ffdeb5',1);
      });
    }
    for(const [x,y] of [[465,459],[1172,482],[683,950]]){
      for(let i=1;i<=3;i++)oval(c,x,y,42*i,21*i,null,'#a549388a',2);
    }
  }else if(w===ship){
    for(const x of [317,723,1334,1644]){
      for(const y of [554,758])for(const d of sides)rect(c,x-46,y+d*24,92,4,'#fff6b8bf');
    }
    for(const x of [776,895]){
      band(c,[[x,512],[x,609],[x+47,666],[x+47,829],[x-61,905],[x-61,970]],7,x<800?'#9c393b':'#718da5');
    }
    for(let i=0;i<6;i++)chevron(c,859,560+i*33,-Math.PI/2,'#f8cb70',29);
  }else if(w===dock){
    for(const [x,y,d] of [[550,542,1],[1133,542,-1]]){
      at(c,x,y,()=>{
        c.rotate(-d*Math.PI/4);
        for(let i=0;i<11;i++){
          rect(c,-38,i*27,76,11,'#385066');rect(c,-38,i*27,76,3,'#bde7f5');
          for(const j of sides)rect(c,j*34-2,i*27,5,21,i%2?gold:cream);
          if(i%3===0)chevron(c,0,i*27+13,Math.PI/2,gold,32);
        }
      });
    }
    for(let j=0;j<9;j++){
      const half=72+j*4;
      rect(c,838-half,495+j*16,half*2,16,steel);rect(c,838-half,495+j*16,half*2,4,ice);
      for(const d of sides)rect(c,838+d*(half-12),495+j*16,10,16,gold);
    }
    for(let i=0;i<7;i++)chevron(c,838,670+i*53,-Math.PI/2,cyan,53);
  }else if(w===beat){
    for(const y of [567,737])for(let i=0;i<22;i++){
      const x=59+i*77,t=tiles[(i+(y===567?0:3))%6];
      floor(c,x,y-37,66,74,ink,t);rect(c,x+5,y-30,55,61,t+'55');
      if(i%4===0)rect(c,x+21,y-12,24,24,t);else rect(c,x+25,y-3,16,6,t);
    }
    for(let i=0;i<24;i++)rect(c,106+67*i,648,i%3?34:49,8,tiles[i%6]);
  }else if(w===works){
    const pit=[[566,647],[645,564],[1068,564],[1141,647],[1064,728],[637,728]];
    poly(c,pit,'#21232c',gold,9);
    for(let i=0;i<15;i++)rect(c,649+i*27,573,11,139,'#383940');
    for(const x of [669,742,968,1032])for(const y of [585,705])lamp(c,x,y,red);
    for(let i=0;i<13;i++){
      rect(c,800,510+i*20,114,19,steel);rect(c,800,510+i*20,114,3,zinc);
      for(const x of [800,903])rect(c,x,510+i*20,11,20,i%2?gold:ink);
    }
    for(const x of [163,1370])for(const y of [526,737])stripe(c,x,y,154);
  }else if(w===town){
    for(const [x,y,a] of [[325,531,.2],[602,513,-.3],[1044,497,-.08],[1286,594,.87],[942,781,.22]]){
      at(c,x,y,()=>{
        c.rotate(a);
        for(let j=0;j<7;j++){
          rect(c,-34,j*14,68,14,'#975537');rect(c,-34,j*14,68,4,'#e79a50');
          for(const d of sides)rect(c,d*27,j*14+4,3,3,ink);
        }
      });
    }
    for(let i=0;i<52;i++){
      const x=i*397%1770,y=i*277%1030;
      gem(c,x,y,6+i%4,7+i%9,i%2?cyan:purple);
    }
  }else{
    const fault=[[806,503],[849,567],[790,651],[864,733],[786,858],[846,961],[813,1057]];
    band(c,fault,64,ink,'#7954bb');band(c,fault,8,'#f3d9fc','#9055fa');
    for(const x of [500,1166]){
      line(c,[[x,501],[x,570],[833,745]],'#895ddc',7);
      sigil(c,x,570,60,'#d7a1fc');
    }
    for(let i=0;i<14;i++){
      rect(c,744,703+i*7,180,6,i%2?'#5c526e':'#392f4b');
      for(const x of [748,912])rect(c,x,703+i*7,4,5,cyan);
    }
  }
}

function ground(c,d,l){
  drawBiomeGround(c,d,l);
  const w=d.universe;
  c.save();c.translate(0,FOOT);c.beginPath();c.rect(15,9,1829,1091);c.clip();
  bedding(c,w);
  paving(c,w,l.paths.filter(p=>!p.id.startsWith('outer-')||p.id==='outer-entrance'||p.id==='outer-market-road'||p.id.startsWith('outer-link-')));
  centres(c,w);
  for(const p of l.landmarks){
    if(p.id==='pass'||p.id.startsWith('outer-'))continue;
    oval(c,p.x+4,p.y+p.h*.39,p.w*.55,p.h*.26,'#0e061f65');
  }
  c.restore();
}

// Elevations. Ground level is y=0 for all props, regardless of footprint.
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
function speaker(c,x,y,s,col=steel){
  at(c,x,y,()=>{
    bevel(c,-30,-114,60,114,col);
    for(const [a,r] of [[-86,19],[-37,24]]){
      ring(c,0,a,r,zinc);oval(c,0,a,r*.59,r*.59,rim,ink);
      oval(c,0,a,r*.28,r*.28,ink,zinc);
    }
    lamp(c,-17,-10,red,2.7);
  },s);
}
function lampPost(c,x,y,h,col=gold){
  bevel(c,x-9,y-h,18,h,steel);bevel(c,x-17,y-15,34,14,rim);
  ring(c,x,y-h,23,zinc);lamp(c,x,y-h,col,13);
}
function cog(c,x,y,r,col){
  rays(c,14,x,y,r*.75,r,col,r*.24);
  oval(c,x,y,r*.78,r*.78,col,ink);ring(c,x,y,r*.56,zinc,rim);
  rays(c,6,x,y,r*.23,r*.41,col,3);lamp(c,x,y,col,r*.16);
}
function barrier(c,b,w){
  const tone=tones[w][4],span=b.w*.5-10,lit=b.opened?mint:red;
  const posts=w===house?leather:w===nest?soil:w===temple?purple:steel;
  for(const d of sides){
    const x=span*d;
    bevel(c,x-11,-64,22,65,posts,tone);
    bevel(c,x-13,-15,26,14,rim);
    if(w===beat)floor(c,x-7,-62,14,15,lit);
    else lamp(c,x,-57,lit,7);
    if(b.opened)bevel(c,x-4,-101,9,65,tone,ice);
  }
  if(b.opened)return;
  if(w===temple||w===house){
    for(let i=-span+10;i<=span-10;i+=12){
      line(c,[[i,-41],[i,-5]],zinc,5);
      kite(c,i,-45,6,9,tone);
    }
    for(const y of [-36,-15])bevel(c,-span,y,span*2,7,posts,tone);
    if(w===temple)sigil(c,0,-28,23,cyan);
    else gem(c,0,-29,13,16,red);
  }else if(w===beat||w===vegas){
    for(const y of [-41,-19])band(c,[[-span,y],[span,y]],5,tone);
    if(w===beat)for(let i=-24;i<=24;i+=12)floor(c,i-4,-34,8,8,magenta);
    else stars(c,0,-30,18,gold);
  }else{
    bevel(c,-span,-39,span*2,20,zinc);
    stripe(c,-span+4,-37,span*2-8,w===march||w===nest?ice:tone,14);
    lamp(c,0,-28,red,8);
  }
}
function pennants(c,x0,x1,y){
  const coords=[];
  for(let i=0;i<15;i++){
    const x=x0+(x1-x0)*i/14,h=y+28*Math.sin(i*Math.PI/14);
    coords.push([x,h]);
    if(i>0&&i<14)poly(c,[[x-9,h],[x+9,h],[x,h+21]],i%2?scarlet:cream);
    if(i%2===0)lamp(c,x,h,gold,3.8);
  }
  line(c,coords,ink,3);
}
function banquet(c,x,y,n,s=1){
  at(c,x,y,()=>{
    const k=26*n;
    for(const d of sides)bevel(c,d*(k-16)-5,-54,11,54,leather,copper);
    floor(c,-k,-61,2*k,44,scarlet);
    for(let i=0;i<n*4;i++)for(let j=0;j<3;j++){
      if((i+j)%2===0)rect(c,-k+i*13,-61+j*14,13,14,cream);
    }
    poly(c,[[-k,-61],[-k+18,-109],[k-18,-109],[k,-61]],cream);
    for(let i=0;i<n;i++){
      const a=i*50-25*(n-1);
      oval(c,a,-78,18,11,ice,leather);
      oval(c,a,-78,13,7,'#ebc781',soil,1);
      rect(c,a-21,-88,2,20,steel);
      rect(c,a+21,-88,2,20,zinc);
      if(i%2===0){
        glass(c,a-6,-123,12,22,'#44654a');floor(c,a-3,-135,6,12,mint);
        rect(c,a-5,-113,10,7,cream);
      }else{
        oval(c,a,-102,15,7,soil,ink);
        for(let j=0;j<3;j++)oval(c,a-8+j*8,-106-(j%2)*4,6,6,j%2?gold:red,leather,1);
      }
    }
  },s);
}
function horns(c,x,y,s){
  at(c,x,y,()=>{
    for(const a of [0,14,28])band(c,[[-19+a,-28],[-19+a,-8],[27,-8],[27,-65]],6,gold,leather);
    poly(c,[[17,-57],[-5,-110],[60,-110],[36,-57]],gold,leather);
    oval(c,27,-110,33,13,copper,leather,3);
    oval(c,27,-110,21,8,leather,cream,2);
    for(let i=0;i<3;i++)bevel(c,-32+i*12,-52,8,42,copper,gold);
  },s);
}
function drum(c,x,y,s,col){
  at(c,x,y,()=>{
    floor(c,-35,-42,70,42,col);
    oval(c,0,-44,35,13,cream,ink);oval(c,0,-44,31,9,sand,leather,1);
    line(c,[[-32,-34],[-18,-3],[0,-30],[15,-3],[32,-34]],cream);
    rect(c,-35,-4,70,4,gold);
    for(const d of sides)line(c,[[d*24,-37],[-d*16,-64]],soil,4);
  },s);
}

function feastArt(c,id){
  if(id==='feast'){
    for(const x of [-158,158]){
      bevel(c,x-6,-189,12,185,soil,gold);lamp(c,x,-192,gold,6);
    }
    pennants(c,-156,156,-185);banquet(c,0,0,6);
    for(const x of [-50,48]){
      bevel(c,x-5,-161,10,62,cream,gold);
      lamp(c,x,-164,gold);
    }
  }else if(id==='brass'||id==='band'){
    const left=id==='brass';
    bevel(c,-71,-30,142,31,scarlet,gold);
    if(left){horns(c,-36,-29,.85);horns(c,20,-28,.83);}
    else{speaker(c,-50,-29,1.1);horns(c,17,-28,.95);drum(c,11,-18,.9,scarlet);}
    for(let i=-60;i<=60;i+=24)lamp(c,i,-15,gold,4);
  }else if(id==='tenement'||id==='corner'){
    const w=id==='corner'?70:95;
    stone(c,-w,-176,2*w,177,leather,id==='corner'?soil:'#a45449');
    for(let i=0;i<3;i++)for(const d of [-116,-63]){
      const x=(i-1)*w*.67;
      glass(c,x-14,d-42,28,40,'#494359',i===1?cream:gold);
      rect(c,x-2,d-41,3,38,cream);rect(c,x-16,d,32,5,sand);
    }
    bevel(c,-w-7,-190,w*2+14,17,leather,sand);
    floor(c,-19,-52,38,52,rim);pennants(c,-w,w,-85);
  }else if(id==='drums'){
    drum(c,0,-43,1,blue);drum(c,-24,-1,.86,scarlet);drum(c,27,-1,.75,copper);
  }else if(id==='bar')banquet(c,0,0,4,.86);
  else if(id==='cart'){
    for(const d of sides)wheel(c,39*d,-14,15);
    banquet(c,0,-9,3,.74);
  }else if(id==='stand'){
    bevel(c,-26,-17,52,16,rim);bevel(c,-4,-74,8,60,zinc);
    floor(c,-37,-94,74,43,leather);
    for(const x of [-33,2]){rect(c,x,-91,31,36,cream);for(let i=0;i<4;i++)rect(c,x+4,-86+7*i,23,3,rim);}
  }else if(id==='speaker'){
    for(const d of sides)speaker(c,d*31,0,1.04);
  }else if(id==='soup'||id==='tray'){
    const k=id==='soup'?62:41;
    bevel(c,-k,-37,2*k,38,leather,sand);
    oval(c,0,-54,k,24,zinc,ink);
    oval(c,0,-65,k-3,17,id==='soup'?copper:cream,ice,4);
    if(id==='soup')line(c,[[23,-66],[49,-106]],ice,5);
    else cutlery(c,0,-63,.7,steel);
  }else if(id==='cases'||id==='crates'){
    for(const x of [-34,34]){
      bevel(c,x-31,-62,62,61,id==='cases'?rim:soil);
      rect(c,x-6,-57,11,50,zinc);rect(c,x-28,-41,56,11,zinc);
      rect(c,x-4,-36,8,8,ink);
    }
  }
}

function wood(c,x,y,w,h){
  bevel(c,x,y,w,h,leather,copper);
  for(let i=x+7;i<=x+w-15;i+=12)rect(c,i,y+5,6,h-9,'#984e36');
}
function bookcase(c,x,y,n){
  wood(c,x,y,76,n*42+6);
  for(let i=0;i<n;i++){
    const a=y+i*42+7;
    rect(c,x+7,a,62,34,ink);
    for(let j=0;j<6;j++){
      const xx=x+9+j*10,yy=a+5+(i+j)%4*3;
      rect(c,xx,yy,8,a+33-yy,[soil,'#386666',scarlet,'#605354'][(i+j)%4]);
      rect(c,xx,yy+4,8,2,sand);
    }
  }
}
function couch(c,x,y,s){
  at(c,x,y,()=>{
    for(const d of sides)bevel(c,d*64-6,-26,12,26,leather);
    bevel(c,-71,-99,142,73,'#78363b',soil);
    for(const h of [-81,-62])for(let i=0;i<5;i++)oval(c,-49+i*24,h,3,3,ink,sand,1);
    for(const d of sides){
      bevel(c,d*30-30,-47,60,32,'#95494c',copper);
      bevel(c,d*70-12,-55,24,44,'#79333e',soil);
    }
  },s);
}
function manorArt(c,id){
  if(id==='stairs'){
    stone(c,-149,-172,298,173,'#432c33','#795350');
    poly(c,[[-110,1],[-110,-141],[-76,-161],[76,-161],[110,-141],[110,1]],ink,leather,6);
    for(let i=0;i<10;i++){
      const y=-100+i*10,h=41+i*6;
      rect(c,-h,y,2*h,9,i<5?'#4c3235':'#78503b');rect(c,-h,y,2*h,2,sand);
      rect(c,-h*.47,y,h*.94,8,'#972538');
    }
    for(const d of sides){
      for(let j=0;j<7;j++)bevel(c,d*(46+j*9)-3,-119+j*16,6,22,soil);
      band(c,[[117*d,-5],[48*d,-129]],6,copper);
      bevel(c,d*132-9,-179,18,178,leather,soil);
      lamp(c,d*131,-106,gold,10);glow(c,130*d,-82,56,'#ffa64f8b');
    }
    wood(c,-161,-189,322,25);
    for(let i=0;i<3;i++)line(c,[[-121,-136+39*i],[118,-54-38*i]],'#fbc1b299',1.5);
    lamp(c,0,-153,red,4);
  }else if(id==='piano'||id==='organ'){
    if(id==='piano')poly(c,[[-82,-79],[-40,-171],[64,-136],[80,-73]],rim,ink,5);
    else for(let j=-4;j<=4;j++)bevel(c,j*14-6,-152+9*Math.abs(j),11,96,sand,cream);
    bevel(c,-78,-99,156,78,id==='piano'?rim:leather,copper);
    for(let i=0;i<21;i++)rect(c,-73+7*i,-61,6,29,cream);
    for(let i=0;i<20;i++)if(i%7!==2&&i%7!==6)rect(c,-69+7*i,-61,5,17,ink);
    for(const x of [-72,58])wood(c,x,-28,14,28);
    if(id==='piano'){oval(c,0,-77,14,5,soil,gold);rect(c,-12,-78,24,2,gold);}
  }else if(id==='books'){
    for(const x of [-79,2])bookcase(c,x,-175,4);
    wood(c,-86,-189,172,14);
  }else if(id==='clock'){
    wood(c,-40,-148,80,141);
    ring(c,0,-137,47,copper,cream);
    rays(c,12,0,-137,31,39,leather,3);
    line(c,[[-22,-148],[0,-137],[0,-168]],ink,4);
    floor(c,-25,-86,50,73,ink);rect(c,-2,-85,4,52,gold);oval(c,0,-34,14,14,copper,gold);
    bevel(c,-48,-12,96,12,soil,copper);
  }else if(id==='window'){
    glass(c,-62,-143,124,134,'#293952');
    for(const x of [-33,-3,27])wood(c,x,-145,8,138);
    for(const y of [-105,-66,-10])wood(c,-67,y,134,9);
    for(const d of sides)poly(c,[[64*d,-145],[20*d,-145],[46*d,-41],[29*d,-6],[65*d,-6]],'#6d2636');
  }else if(id==='sofa'||id==='hall')couch(c,0,0,id==='sofa'?1:.86);
  else if(id==='chest'||id==='coffer'){
    const k=id==='chest'?51:66;wood(c,-k,-65,2*k,65);
    for(const x of [-39,29])bevel(c,x,-64,10,60,steel);
    floor(c,-k-2,-44,2*k+4,7,leather);bevel(c,-11,-51,22,23,copper,gold);rect(c,-3,-43,6,8,ink);
  }else if(id==='rack'){
    bevel(c,-82,-120,164,119,'#483436',soil);
    for(let i=0;i<6;i++){
      const x=i*26-66;rect(c,x,-106,3,68,zinc);
      bevel(c,x-4,-40,11,31,i%2?scarlet:soil);bevel(c,x-10,-109,24,11,steel);
    }
  }else if(id==='bottles'){
    wood(c,-41,-16,82,16);
    for(const x of [-24,0,24]){
      glass(c,x-9,-64,18,49,x?'#2d6851':soil);glass(c,x-4,-78,8,14,rim);rect(c,x-8,-43,16,14,cream);
    }
  }else if(id==='wash'){
    bevel(c,-71,-61,142,61,'#345164');oval(c,0,-64,73,24,ice,rim);
    oval(c,0,-64,61,17,steel);band(c,[[-43,-67],[-43,-106],[-24,-106],[-24,-92]],6,zinc);
  }else if(id==='safe'){
    bevel(c,-55,-94,110,94,rim);
    bevel(c,-43,-85,86,75,steel);ring(c,-10,-48,23,copper);rays(c,6,-10,-48,3,16,zinc,4);rect(c,24,-65,7,29,ice);
  }else if(id==='can')barrel(c,0,0,27,73,'#4e6253');
}

function feather(c,x,y,dx,dy,col,light){
  poly(c,[[x,y],[x+dx*.42-dy*.16,y+dy*.42+dx*.16],[x+dx,y+dy],
    [x+dx*.58+dy*.16,y+dy*.58-dx*.16]],col);
  line(c,[[x,y],[x+dx*.68,y+dy*.68]],light);
}
function palm(c,x,y,s){
  at(c,x,y,()=>{
    bevel(c,-23,-25,46,25,scarlet,gold);
    for(let i=0;i<9;i++){
      const a=i*-12-30,b=i*.8;
      poly(c,[[b-10,a-7],[b+12,a-7],[b+5,a+9],[b-8,a+9]],'#ad4d42');
      rect(c,b-6,a-5,10,3,gold);
    }
    for(const d of sides)for(const [a,b] of [[55,42],[71,8],[52,-35],[17,-57]]){
      feather(c,5,-132,a*d,b,b<0?'#266658':'#145a56',mint);
    }
    for(const a of [-7,6,16])lamp(c,a,-127,rose,5);
  },s);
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
function vegasArt(c,id){
  if(id==='casino'){
    bevel(c,-163,-121,326,121,'#67183d',scarlet);
    for(const x of [-143,-117,117,143]){
      glass(c,x-9,-103,18,98,'#8f213a',gold);
      rect(c,x-4,-98,8,91,red);
    }
    for(let i=0;i<=12;i++){
      const t=(i-6)*.192;
      c.save();c.translate(0,-82);c.rotate(t);
      poly(c,[[-5,0],[-13,-89],[0,-125],[13,-89],[5,0]],i%2?'#8a0f35':scarlet,gold,2.4);
      line(c,[[0,-101],[0,-60]],i%2?rose:gold,5);lamp(c,0,-103,red,5);c.restore();
    }
    ring(c,0,-99,48,gold,'#860b2b');gem(c,0,-99,17,31,red);
    for(const d of sides)stars(c,d*31,-102,6,gold);
    for(let j=-2;j<=2;j++){
      const x=j*31;
      glass(c,x-14,-56,28,56,'#371d35',gold);rect(c,x+6,-36,3,14,gold);
    }
    poly(c,[[-124,-52],[-96,-85],[96,-85],[124,-52]],scarlet,gold,3);
    bevel(c,-125,-56,250,17,'#941236',gold);
    for(let i=-108;i<=108;i+=18)lamp(c,i,-48,cream,4);
  }else if(id==='hotel'||id==='suites'){
    const left=id==='hotel',t=left?red:rose;
    for(let i=2;i>=0;i--){
      const x=(left?1:-1)*51*(i-1),h=125+i*35;
      bevel(c,x-33,-h,65,h,'#4a1735',t);
      for(let j=0;j<8+i*2;j++)for(let m=0;m<3;m++){
        const a=x-23+m*17,b=-h+13+j*14;
        rect(c,a,b,12,8,(m*2+j+i)%5?j%3?t:gold:rim);
      }
      rect(c,x-30,-h,3,h,t);rect(c,x-34,-h-4,69,6,gold);
    }
    if(!left)stars(c,0,-32,23,gold);else lamp(c,51,-202,rose,4);
  }else if(id==='sign'){
    for(const x of [-28,28])bevel(c,x-6,-97,12,97,rim,red);
    kite(c,0,-116,84,76,'#7f122f',gold);
    kite(c,0,-116,70,62,'#3e1031',red);
    for(let i=0;i<7;i++)for(const d of sides){
      const x=d*(i*11+4),y=-186+10*i;
      if(d<0||i>4)lamp(c,x,y,gold,4);
      lamp(c,x,-233-y,d<0?rose:red,4);
    }
    line(c,[[9,-171],[21,-155],[17,-139],[55,-130],[63,-98]],ink,8);
    line(c,[[23,-160],[41,-141],[31,-117],[48,-104]],ice,1.4);
    stars(c,-17,-116,26,red);bevel(c,-43,-20,86,20,rim,gold);
  }else if(id==='palm'||id==='frond')palm(c,0,0,id==='palm'?1:.72);
  else if(id==='cab')car(c,0,0,.92,'#c18321',gold);
  else if(id==='car')car(c,0,0,1.12,scarlet,cream);
  else if(id==='limo')car(c,0,0,1,rim,rose,23);
  else if(id==='roulette'){
    bevel(c,-76,-24,152,24,scarlet,gold);
    ring(c,0,-60,61,gold,'#275450');rays(c,20,0,-60,35,55,ink,11);rays(c,10,0,-60,35,55,red,11);
    ring(c,0,-60,25,copper);rays(c,6,0,-60,5,20,gold,5);lamp(c,0,-60,cream);
    oval(c,-40,-79,6,6,cream);
  }else if(id==='jackpot'){
    bevel(c,-52,-103,104,101,scarlet,gold);band(c,[[53,-35],[64,-35],[71,-78]],5,zinc);lamp(c,71,-77,rose,6);
    for(const x of [-31,0,31]){glass(c,x-13,-85,26,43,cream,gold);kite(c,x,-63,9,13,red);}
    stripe(c,-39,-25,78,gold);stars(c,0,-102,14,gold);
  }else if(id==='stand'){
    bevel(c,-29,-65,58,66,scarlet,gold);bevel(c,-45,-82,90,18,'#8b2039',rose);stars(c,0,-38,12,gold);
  }else if(id==='bell'){
    bevel(c,-31,-13,62,13,steel,gold);
    oval(c,0,-16,28,24,copper,ink);oval(c,0,-22,27,17,gold,soil);rect(c,-5,-54,10,14,gold);rect(c,-8,-57,16,5,gold);
  }
}

function sandstone(c,x,y,s,col=soil){
  at(c,x,y,()=>{
    poly(c,[[-60,0],[-50,-37],[-20,-64],[22,-59],[52,-36],[60,0]],col,leather);
    poly(c,[[-50,-37],[-20,-64],[22,-59],[0,-43],[5,-29]],sand,null);
    poly(c,[[5,-29],[22,-59],[52,-36],[60,0],[12,0]],'#6129365b',null);
    line(c,[[-40,-22],[-10,-19],[-5,-29],[0,-22]],'#da884d',3);
  },s);
}
function seismic(c,x,y,s,col){
  at(c,x,y,()=>{
    for(const d of sides)band(c,[[0,-71],[d*41,0]],7,steel);
    bevel(c,-37,-113,74,61,'#345052',sand);glass(c,-30,-104,60,35,'#173739');
    line(c,[[-26,-79],[-16,-79],[-10,-89],[-4,-78],[4,-96],[11,-84],[24,-84]],col,3);
    rect(c,-3,-146,6,32,steel);lamp(c,0,-144,red,6);
    for(const a of [-25,-7,11])rect(c,a,-62,11,5,gold);
  },s);
}
function cavernArt(c,id){
  if(id==='mouth'){
    const outline=[[-169,0],[-141,-70],[-94,-95],[-62,-158],[-19,-184],[57,-169],[91,-138],[113,-82],[153,-62],[167,0]];
    poly(c,outline,'#c46c3d',leather,3);
    for(let i=0;i<6;i++){
      const x=157-i*14,y=-21-i*25;
      line(c,[[-x,y],[-x*.65,y-8],[-x*.39,y],[x*.36,y-14],[x*.72,y-10],[x,y-5]],i%2?sand:'#713035',6);
    }
    sandstone(c,-118,-3,.82);sandstone(c,116,-12,.74);
    const opening=[[-69,1],[-72,-35],[-39,-86],[15,-105],[47,-80],[70,-22],[57,1]];
    poly(c,opening,'#2d131d','#754129',11);
    poly(c,[[-51,1],[-38,-40],[-24,-61],[6,-75],[35,-55],[46,0]],ink,null);
    line(c,[[-81,-31],[-42,-90],[13,-110],[52,-85]],'#ffe0a6',6);
    for(const x of [-95,-79,67,86,97])oval(c,x,-11,11,7,x%2?copper:soil,leather);
    glow(c,0,-18,51,'#ff401d4a');
  }else if(id==='west'||id==='east'||id==='south'){
    seismic(c,0,0,id==='south'?.8:1,id==='west'?limeLight:id==='east'?gold:cyan);
  }else if(id==='mesa'||id==='cliff'){
    const t=id==='mesa'?1:-1;
    c.scale(t,1);
    poly(c,[[-82,-3],[-59,-108],[-30,-121],[-22,-176],[52,-176],[65,-56],[84,0]],soil,leather,4);
    for(let j=0;j<7;j++){
      const y=-158+j*21;
      line(c,[[-22-j*4,y],[18,y+4],[53+j*2,y+2]],j%3?copper:sand,8);
    }
    poly(c,[[12,-165],[52,-176],[65,-56],[84,0],[9,-4],[22,-102]],'#6824346b',null);
    line(c,[[-19,-170],[48,-170]],sand,8);
    sandstone(c,-18,0,1.12);sandstone(c,48,0,.62);
  }else if(id==='prickly'){
    for(const d of sides){
      band(c,[[0,-41],[d*31,-41+d*14],[d*34,-96+d*16]],18,'#608443');
      line(c,[[d*31,-54+d*14],[d*34,-94+d*16]],limeLight,3);
    }
    bevel(c,-14,-133,28,133,'#547d48',limeLight);
    for(let j=0;j<7;j++)rect(c,-2,-128+j*18,4,8,sand);
    oval(c,0,-133,11,8,red);
  }else if(id==='rib'){
    for(let i=0;i<5;i++){
      const x=-44+i*21;
      band(c,[[x,-4],[x-8,-22-i*6],[x,-50-i*7]],7,cream,soil);
    }
    band(c,[[-53,-35],[36,-46]],4,sand,leather);
  }else if(id==='rocks'){
    sandstone(c,0,-21,.89);sandstone(c,21,0,.55);sandstone(c,-28,0,.44);
  }else if(id==='shaft'){
    sandstone(c,0,0,1.23,sand);oval(c,0,-37,43,27,ink,leather,6);
    line(c,[[-38,-44],[-11,-68],[20,-60]],cream,4);
  }else if(id==='meter'){
    bevel(c,-44,-72,88,71,steel,cream);
    ring(c,0,-38,31,sand,ice);rays(c,16,0,-38,18,25,rim,2);
    line(c,[[0,-38],[17,-49]],red,4);
  }else if(id==='truck'){
    car(c,0,0,1,'#717144',sand,4);
    wheel(c,-68,-66,21);lamp(c,21,-90,red,6);
  }else if(id==='boom'){
    for(const x of [-42,42])bevel(c,x-6,-80,12,80,soil,sand);
    stripe(c,-71,-59,142,cream,19);
    kite(c,0,-66,31,32,gold);rect(c,-3,-85,6,20,ink);rect(c,-3,-58,6,6,ink);
  }
}

function boom(c,x,y,flip,tone){
  at(c,x,y,()=>{
    c.scale(flip,1);
    bevel(c,-32,-39,64,39,steel,zinc);bevel(c,-20,-93,40,59,tone,gold);
    band(c,[[-21,-75],[62,-154]],18,tone);
    band(c,[[-11,-49],[43,-119]],7,zinc);
    ring(c,0,-94,19,zinc,tone);
    bevel(c,55,-163,22,22,tone,gold);line(c,[[68,-141],[68,-69]],rim,5);
    band(c,[[68,-73],[78,-63],[74,-55],[57,-56],[54,-64]],6,gold);
    stripe(c,-27,-29,54);
  });
}
function dish(c,x,y,r){
  at(c,x,y,()=>{
    c.rotate(-.43);
    oval(c,0,0,r*.64,r,rim,ink,3);oval(c,6,0,r*.6,r*.97,zinc,ice);
    oval(c,11,0,r*.4,r*.61,steel,ice);oval(c,17,0,r*.23,r*.4,rim,ice);
    for(const d of sides)line(c,[[9,r*.69*d],[r,0]],ice,3);
    lamp(c,r,0,red,4);
  });
}
function pipe(c,x,y,s,col){
  at(c,x,y,()=>{
    band(c,[[-52,-43],[-17,-43],[-17,-69],[28,-69],[28,-22],[54,-22]],14,col);
    for(const x of [-47,47])bevel(c,x-4,x<0?-57:-37,9,29,zinc,ice);
    bevel(c,-34,-48,32,31,rim,zinc);lamp(c,-18,-33,red,6);
  },s);
}
function wharfArt(c,id){
  if(id==='claw'){
    bevel(c,-152,-156,304,156,rim,steel);
    for(let i=0;i<6;i++)rect(c,-146,-137+i*20,292,5,'#2c2533');
    for(const d of sides){
      const x=d*134;
      bevel(c,x-18,-176,36,176,'#4d6372',zinc);
      for(let j=0;j<5;j++)rect(c,x-9,-38-j*26,18,8,'#1a2636');
      lamp(c,x,-167,red);
      poly(c,[[x,-101],[77*d,-101],[54*d,-43],[82*d,-22]],'#282738',zinc);
      for(const j of [0,1,2])band(c,[[76*d,-98],[64*d,-126+j*9],[44*d,-126+j*9]],4,j?zinc:scarlet);
      cog(c,d*93,-62,29,copper);
    }
    bevel(c,-164,-172,328,18,'#3b4e66',ice);
    stripe(c,-84,-153,168);
    bevel(c,-38,-158,76,45,copper,gold);bevel(c,-15,-111,30,39,steel,ice);
    for(const d of sides){
      band(c,[[0,-82],[d*41,-49],[d*21,-21]],12,copper);
      bevel(c,d*41-8,-55,16,13,steel,ice);
    }
    ring(c,0,-84,20,copper,steel);lamp(c,0,-84,cyan,8);
    bevel(c,-104,-16,208,15,steel,zinc);stripe(c,-102,-14,204,red);
  }else if(id==='radar'){
    bevel(c,-50,-46,100,47,'#4f5f69');
    for(const d of sides)band(c,[[d*39,-45],[-d*20,-116]],9,zinc);
    dish(c,-4,-133,69);
    stripe(c,-44,-28,88,ice);
  }else if(id==='derrick'||id==='davit'){
    boom(c,id==='derrick'?-24:28,0,id==='derrick'?1:-1,id==='derrick'?copper:scarlet);
  }else if(id==='bridge'){
    bevel(c,-68,-124,136,124,'#748487',ice);
    for(let i=0;i<4;i++)glass(c,-64+i*33,-111,29,53,'#284963',cyan);
    bevel(c,-80,-137,160,20,steel,ice);
    for(const x of [-36,26]){bevel(c,x,-180,5,43,steel);lamp(c,x+3,-183,red);}
    floor(c,-19,-54,38,53,zinc);ring(c,0,-38,12,ice,'#103a49');
    for(const x of [-54,54])ring(c,x,-31,17,ice,'#224459');
  }else if(id==='funnel'){
    bevel(c,-40,-142,80,142,'#a94433',copper);
    bevel(c,-46,-158,92,42,rim,zinc);
    rect(c,-38,-67,76,30,cream);
    for(let j=0;j<5;j++)rect(c,-33,-151+j*7,68,4,ink);
    for(const x of [-28,28])rect(c,x,-117,4,117,'#160d2880');
  }else if(id==='buoy'){
    ring(c,0,-56,53,scarlet,ice);
    rays(c,4,0,-56,25,48,scarlet,29,.77);
    oval(c,0,-56,27,27,ink,leather);
    line(c,[[-49,-55],[-33,-7],[32,-7],[50,-55]],sand,3);
  }else if(id==='drum')barrel(c,0,0,33,78,scarlet);
  else if(id==='gauge')lampPost(c,0,0,85,red);
  else if(id==='boat'){
    poly(c,[[-94,-69],[96,-69],[70,-8],[40,0],[-45,0],[-70,-10]],copper,ink,4);
    rect(c,-92,-64,182,15,cream);
    for(let j=-2;j<=2;j++)ring(c,j*29,-33,10,ice,steel);
    poly(c,[[-64,-71],[-31,-107],[31,-107],[52,-71]],steel,ice);
    for(const d of sides)glass(c,d*21-15,-99,28,24,rim);
  }else if(id==='screws'){
    for(const x of [-36,36]){
      ring(c,x,-52,39,zinc);
      for(let i=0;i<5;i++)feather(c,x,-52,34*Math.cos(i*TAU/5),34*Math.sin(i*TAU/5),copper,cream);
      lamp(c,x,-52,gold);
    }
    bevel(c,-64,-16,128,16,rim,zinc);
  }else if(id==='winch'){
    bevel(c,-58,-17,116,17,steel);bevel(c,-64,-77,128,58,rim);
    for(let i=0;i<13;i++)rect(c,-45+i*7,-76,5,54,sand);
    for(const x of [-57,57])bevel(c,x-9,-86,18,75,steel);
  }else if(id==='engine'){
    bevel(c,-92,-97,184,96,rim);cog(c,-46,-53,43,zinc);
    cog(c,24,-59,32,copper);cog(c,58,-32,23,zinc);stripe(c,-72,-13,144,red);
  }
}

function fan(c,x,y,r,col){
  ring(c,x,y,r,zinc,'#253453');
  oval(c,x,y,r*.79,r*.79,ink,col,3);
  for(let i=0;i<10;i++){
    at(c,x,y,()=>{
      c.rotate(i*TAU/10);
      poly(c,[[0,0],[r*.14,-r*.55],[r*.37,-r*.64],[r*.16,-r*.31]],steel,ice,1);
    });
  }
  ring(c,x,y,r*.24,col,steel);lamp(c,x,y,col,r*.09);
}
function canister(c,x,y,h,col){
  bevel(c,x-17,y-h,34,h,rim);glass(c,x-10,y-h+11,20,h-23,col);lamp(c,x,y-9,col,4);
}
function transportArt(c,id){
  if(id==='shuttle'){
    poly(c,[[-177,-50],[-136,-130],[-69,-127],[-48,-185],[48,-185],[69,-127],[136,-130],[177,-50],[92,-42],[57,-16],[-57,-16],[-92,-42]],'#96afbd',ink,4);
    for(const d of sides){
      poly(c,[[d*173,-51],[d*135,-122],[d*124,-120],[d*139,-52]],gold,ink,2);
      poly(c,[[d*74,-143],[d*104,-176],[d*127,-166],[d*91,-66]],steel,ice,3);
      poly(c,[[d*65,-129],[d*87,-129],[d*87,-17],[d*65,-4]],'#deeff0');
      fan(c,d*119,-84,37,cyan);
      bevel(c,d*77-13,-25,26,26,steel);lamp(c,d*77,-19,gold,7);
    }
    poly(c,[[-65,-109],[-42,-153],[42,-153],[65,-109]],rim,ink,3);
    for(let i=0;i<4;i++)glass(c,-43+i*22,-144,19,25,'#265585',cyan);
    bevel(c,-65,-105,130,100,rim,ice);
    for(const d of sides)for(let i=0;i<4;i++)rect(c,d*52-3,-90+i*17,6,11,cyan);
    for(let j=0;j<5;j++){
      const a=31+4*j;
      rect(c,-a,-54+11*j,2*a,10,steel);rect(c,-a,-54+11*j,2*a,3,ice);
    }
    stripe(c,-53,-103,106);lamp(c,0,-171,gold,6);
  }else if(id==='engine'||id==='jet'){
    const flip=id==='jet'?1:-1;
    bevel(c,-68,-32,136,32,steel);
    poly(c,[[-72,-35],[-72,-139],[-31,-177],[32,-177],[76,-135],[76,-34]],'#9baab3',ink,3);
    rect(c,flip*56-9,-133,18,98,gold);
    fan(c,0,-89,78,cyan);stripe(c,-58,-15,116);
    lamp(c,flip*28,-167,red,5);
  }else if(id==='tower'){
    bevel(c,-43,-128,86,127,steel);
    bevel(c,-61,-157,122,53,zinc,ice);
    for(let i=0;i<3;i++)glass(c,-50+i*34,-151,31,34,'#275686',cyan);
    bevel(c,-8,-213,16,56,steel);lamp(c,0,-211,red,6);
    for(let i=0;i<5;i++)stripe(c,-33,-95+i*15,66,ice);
  }else if(id==='crane')boom(c,32,0,-1,'#c27b21');
  else if(id==='cone')lampPost(c,0,0,110,cyan);
  else if(id==='anchor'||id==='bracket'){
    const k=id==='anchor'?46:69;
    bevel(c,-k,-33,k*2,33,steel);
    for(const d of sides){
      band(c,[[d*(k-16),-27],[d*(k-16),-66],[d*(k-36),-74]],15,zinc);
      lamp(c,d*(k-36),-75,gold);
    }
    stripe(c,-k+8,-21,k*2-16,gold);
  }else if(id==='cell')for(const x of [-19,19])canister(c,x,0,93,cyan);
  else if(id==='fuel')for(const x of [-40,0,40])canister(c,x,0,x?84:112,gold);
  else if(id==='load')for(const x of [-93,5]){
    bevel(c,x,-96,89,96,'#49647b');
    for(let j=0;j<5;j++)rect(c,x+14+j*14,-76,6,56,rim);
    stripe(c,x+4,-13,81,gold);
  }
  else if(id==='tract'){
    car(c,0,0,1.05,'#ac651c',cream,8);
    bevel(c,-79,-94,55,50,'#c27820');stripe(c,-77,-64,53);lamp(c,29,-98,red);
  }else if(id==='visor'){
    bevel(c,-49,-82,98,82,steel);glass(c,-40,-69,80,46,'#234775');
    for(let i=0;i<4;i++)chevron(c,-16+i*13,-44,0,cyan,19);
  }else if(id==='pipe')pipe(c,0,0,1.11,blue);
}

function pixel(c,x,y,v,t){
  rect(c,x-2,y-2,v+4,v+4,ink);rect(c,x,y,v,v,t);rect(c,x,y,v,3,'#ffefe6ab');rect(c,x,y+v-4,v,4,'#2107495c');
}
function led(c,x,y,w,h,t){
  floor(c,x,y,w,h,t);
  rect(c,x,y+3,w,2,'#ffedeaa9');rect(c,x,y+h-5,w,5,'#130d417a');
}
function soundArt(c,id,calibrated){
  const plum='#35195d',periwinkle='#877de3';
  if(id==='equalizer'){
    led(c,-164,-141,328,141,plum);led(c,-153,-129,306,117,ink);
    for(let i=0;i<17;i++){
      const n=calibrated ? [5,8,10,8,5,8,10,8,13,8,10,8,5,8,10,8,5][i] : [4,6,9,13,9,6,4,5,8,7,5,11,13,7,5,4,1][i],x=i*17-143;
      for(let j=0;j<n;j++)rect(c,x,-35-j*12,14,9,j<3?cyan:j<6?periwinkle:j<10?magenta:rose);
      rect(c,x,-40-n*12,14,5,gold);
    }
    for(let i=0;i<4;i++)pixel(c,-24+i*13,-10,8,tiles[i]);
    for(const d of sides)for(let i=0;i<4;i++)rect(c,d*160-2,-125+i*30,4,23,magenta);
  }else if(id==='pulse'){
    led(c,-60,-117,120,117,plum);led(c,-48,-105,96,92,ink);
    const points=[[-41,-51],[-22,-51],[-22,-66],[-8,-66],[-8,-92],[6,-92],[6,-34],[17,-34],[17,-51],[41,-51]];
    line(c,points,calibrated?mint:cyan,6);
    if(calibrated) for(let j=0;j<4;j++)rect(c,-31+17*j,-24,11,5,mint);
  }else if(id==='peak'||id==='spikes'){
    const flip=id==='peak'?1:-1;
    led(c,-71,-25,142,24,periwinkle);
    for(let i=0;i<6;i++)for(let j=0;j<=i;j++)pixel(c,flip*(i*24-60)-10,-45-j*23,20,tiles[flip===1?i:5-i]);
  }else if(id==='trail'){
    for(let i=0;i<6;i++)pixel(c,-77+i*24,-32-(i%3)*26,26,tiles[i]);
    led(c,-78,-8,156,8,magenta);
  }else if(id==='tap'){
    led(c,-43,-9,86,9,periwinkle);led(c,-22,-152,44,142,cyan);
    for(let i=0;i<4;i++)pixel(c,-11,-140+i*32,22,blue);
  }else if(id==='minus'||id==='plus'){
    led(c,-36,-74,72,74,plum);
    const t=id==='minus'?red:mint;
    rect(c,-24,-42,48,11,t);if(id==='plus')rect(c,-5,-61,11,48,t);
  }else if(id==='switch'){
    led(c,-41,-34,82,34,magenta);led(c,-28,-83,56,48,periwinkle);rect(c,-14,-65,28,8,ice);
  }else if(id==='mix'){
    led(c,-58,-103,116,102,plum);
    for(let i=0;i<4;i++){
      rect(c,-43+i*26,-90,8,80,ink);pixel(c,-48+i*26,-92+i*47%61,17,tiles[i]);
    }
  }else if(id==='wave'){
    led(c,-98,-88,196,88,plum);
    for(let i=0;i<12;i++){
      const y=-48+Math.round(Math.sin(i)*2)*12;
      pixel(c,-92+i*15,y,14,tiles[i%6]);
      if(calibrated)pixel(c,-89+i*15,-83-y,9,mint);
    }
  }else if(id==='rest'){
    led(c,-51,-88,102,88,plum);
    for(const x of [-23,8])led(c,x,-72,16,56,gold);
  }else if(id==='tape'){
    led(c,-85,-96,170,96,magenta);led(c,-74,-78,148,42,plum);
    for(const d of sides)for(let i=0;i<4;i++)for(let j=0;j<4;j++)if(j===3||j===0||i===0||i===3)
      rect(c,d*46-16+i*8,-73+j*8,7,7,cyan);
    rect(c,-45,-23,90,9,plum);
  }
}

function clamp(c,x,y,s,tone){
  at(c,x,y,()=>{
    bevel(c,-25,-57,50,45,tone,zinc);
    for(const d of sides)band(c,[[d*20,-22],[d*26,-6],[d*14,8]],6,zinc);
    lamp(c,0,-34,cyan);
  },s);
}
function factoryArt(c,id,calibrated){
  const tangerine='#ec781e',slate='#344358';
  if(id==='gantry'){
    bevel(c,-155,-152,310,148,rim,steel);
    for(let a=0;a<8;a++)rect(c,-143,-133+a*15,285,8,'#1d1b27');
    for(const d of sides){
      bevel(c,d*146-11,-164,22,164,'#b67b2e',gold);
      lamp(c,d*146,-122,calibrated?mint:red,5);
    }
    bevel(c,-168,-178,336,29,steel,ice);stripe(c,-163,-164,326);
    for(let j=0;j<3;j++){
      const x=j*84-84,y=calibrated?-76:j===1?-82:-62;
      bevel(c,x-22,-158,44,24,zinc,ice);
      band(c,[[x,-137],[x,y-32]],7,zinc);
      poly(c,[[x-31,y-32],[x+31,y-32],[x+26,y+11],[x+14,y+28],[x-14,y+28],[x-26,y+11]],blue,ink,3);
      poly(c,[[x-21,y-24],[x+21,y-24],[x+12,y],[x-12,y]],slate,zinc);
      for(const d of sides){
        ring(c,x+d*30,y-19,10,zinc);rect(c,x+d*16-4,y+12,9,29,steel);rect(c,x+d*16-4,y+27,9,8,ice);
      }
      lamp(c,x,y-15,cyan);
    }
    bevel(c,-161,-18,322,18,steel);stripe(c,-137,-14,274);
  }else if(id==='left'||id==='right'){
    const left=id==='left';
    c.scale(left?1:-1,1);
    bevel(c,-74,-37,102,37,steel);
    stripe(c,-67,-26,86);bevel(c,-57,-68,72,40,tangerine,gold);
    if(calibrated){
      const x=left?63:0;
      band(c,[[-21,-71],[-54,-156],[x,-115],[x,-69]],24,tangerine);
      for(const [a,b] of [[-21,-71],[-54,-156],[x,-115]])ring(c,a,b,19,mint,rim);
      clamp(c,x,-25,.88,steel);
      return;
    }
    band(c,[[-21,-71],[-56,-151],[42,-96]],28,tangerine);
    band(c,[[-8,-77],[-30,-121],[22,-84]],6,zinc);
    for(const [x,y] of [[-21,-71],[-56,-151],[42,-96]])ring(c,x,y,21,tangerine,rim);
    if(left)clamp(c,43,-30,.94,steel);
    else{
      band(c,[[44,-78],[70,-31]],13,zinc);
      for(let i=0;i<5;i++)line(c,[[68,-33],[48+i*8,-9-i*2]],gold,2);
      lamp(c,68,-31,gold,7);
    }
  }else if(id==='rack'){
    bevel(c,-69,-116,138,117,rim,zinc);
    for(let j=0;j<2;j++)for(let i=0;i<4;i++)bevel(c,-59+31*i,-109+52*j,25,48,j?blue:zinc);
  }else if(id==='chart'){
    bevel(c,-32,-53,64,53,steel);
    bevel(c,-57,-142,114,116,slate,zinc);glass(c,-48,-133,96,95,'#194553',cyan);
    for(let i=0;i<7;i++)rect(c,-39,-119+i*10,i*17%46+21,4,i===4?red:cyan);
    for(const x of [19,34])lamp(c,x,-82,gold);
  }else if(id==='press'){
    for(const d of sides)bevel(c,d*52-9,-117,18,113,zinc);
    bevel(c,-64,-127,128,42,steel);stripe(c,-60,-100,120);
    bevel(c,-14,-84,28,43,zinc,ice);bevel(c,-39,-61,78,20,tangerine,gold);
    bevel(c,-71,-19,142,19,rim);
  }else if(id==='gauge'){
    bevel(c,-50,-67,100,67,slate);glass(c,-41,-59,82,35,'#0e3344');
    for(let i=0;i<10;i++)rect(c,-35+i*7,-31-i*17%21,5,4,i<8?cyan:red);
    stripe(c,-38,-16,76);
  }else if(id==='barrel')barrel(c,0,0,35,86,blue);
  else if(id==='cart'){
    for(const x of [-46,46])wheel(c,x,-14,14);
    bevel(c,-62,-82,124,59,steel);clamp(c,-13,-31,.69,tangerine);clamp(c,25,-40,.77,zinc);
    band(c,[[53,-64],[53,-114],[72,-114]],7,zinc);
  }else if(id==='weld'){
    bevel(c,-95,-83,190,84,steel);
    for(let i=0;i<5;i++)rect(c,-50,-71+i*11,73,6,rim);
    canister(c,52,0,100,cyan);lamp(c,-72,-40,red,8);stripe(c,-77,-16,110);
  }else if(id==='bins'){
    for(let i=0;i<3;i++){bevel(c,-74+i*49,-80,47,80,i===1?tangerine:blue);rect(c,-66+i*49,-64,28,14,cream);}
  }else if(id==='lathe'){
    bevel(c,-84,-28,168,28,slate);bevel(c,-79,-99,44,70,blue);
    bevel(c,44,-90,33,65,zinc);bevel(c,-35,-73,79,16,steel,ice);
    ring(c,-55,-67,15,zinc);stripe(c,-77,-18,154);
  }else if(id==='tools'){
    bevel(c,-68,-94,136,95,tangerine,gold);
    for(let i=0;i<4;i++){floor(c,-56,-85+i*20,112,16,soil);rect(c,-16,-80+i*20,32,5,ice);}
  }else if(id==='heater')pipe(c,0,0,1.22,copper);
}

function awning(c,x,y,w,tint){
  const k=w*.5;
  poly(c,[[x-k,y],[x-k+20,y-36],[x+k-20,y-36],[x+k,y]],tint);
  for(let i=0;i<9;i++){
    const a=x-k+i*w/9;
    line(c,[[a,y],[x+(a-x)*.78,y-34]],'#ffd4ad7a',3);
    rect(c,a,y,w/9-1,4+i*37%8,tint);
  }
  rect(c,x-k,y,w,4,leather);
}
function corrugated(c,x,y,w,h,col){
  bevel(c,x,y,w,h,col,copper);
  for(let i=x+6;i<x+w-5;i+=12){
    rect(c,i,y+5,4,h-12,'#230f265e');
    rect(c,i+4,y+5,2,h-12,'#fff2c855');
  }
}
function storefront(c,id){
  const wide=id==='need',k=wide?139:73;
  const col=id==='clinic'?steel:id==='hotel'?'#a34c3a':'#955035';
  corrugated(c,-k,-143,2*k,143,col);
  for(let j=0;j<(wide?6:3);j++)glass(c,-k+12+j*43,-134,34,38,rim,id==='clinic'?cyan:gold);
  for(const d of sides) {
    bevel(c,d*k-7,-161,14,161,leather,copper);
    glass(c,d*k*.7-21,-62,42,56,'#2c2832',sand);
    rect(c,d*k*.7-2,-61,4,55,leather);
    rect(c,d*k*.7-21,-39,43,4,leather);
  }
  floor(c,-19,-65,38,64,rim);rect(c,-13,-55,26,27,'#fbb46577');
  awning(c,0,-66,2*k+20,id==='clinic'?'#2a7671':wide?'#8a2737':'#974829');
  bevel(c,-k-9,-158,2*k+18,15,'#65372f',sand);
  if(wide){
    // Separate supports let the two red panels read as a single landmark.
    for(const d of sides){
      bevel(c,d*69-7,-184,14,86,steel);
      floor(c,d*69-55,-154,110,43,'#401727',red);
      glow(c,d*69,-127,60,'#ff17496e');
      for(const a of [-39,-20,0,20,39])lamp(c,d*69+a,-105,gold,3);
      lamp(c,d*69,-184,red);
    }
    // Letter strokes, stable in the atlas even without web fonts.
    const glyphs={
      N:[[[0,24],[0,0],[14,24],[14,0]]],E:[[[14,0],[0,0],[0,24],[14,24]],[[0,12],[12,12]]],
      D:[[[0,0],[9,0],[15,5],[15,19],[9,24],[0,24],[0,0]]],
      W:[[[0,0],[2,24],[8,14],[14,24],[16,0]]],
      A:[[[0,24],[7,0],[15,24]],[[3,15],[12,15]]],T:[[[0,0],[15,0]],[[8,0],[8,24]]]
    };
    for(const [x,text] of [[-111,'NEED'],[27,'WANT']]){
      for(let i=0;i<4;i++)at(c,x+i*23,-144,()=>{
        for(const stroke of glyphs[text[i]]){line(c,stroke,red,6);line(c,stroke,cream,2);}
      });
    }
    for(const x of [-58,58])barrel(c,x,0,18,53,leather);
    for(let j=0;j<3;j++)rect(c,-32-4*j,-12+4*j,64+j*8,3,sand);
  }else if(id==='clinic'){
    floor(c,-22,-135,44,43,cream);rect(c,-5,-131,10,34,scarlet);rect(c,-17,-119,34,10,scarlet);
  }else if(id==='hotel'){
    bevel(c,18,-200,26,134,leather,copper);for(let j=0;j<4;j++)lamp(c,31,-185+j*29,gold);
  }else for(let i=0;i<5;i++)lamp(c,-48+i*24,-77,gold,3);
}
function arkArt(c,id){
  if(['store','need','clinic','hotel'].includes(id))storefront(c,id);
  else if(id==='tower'){
    for(const d of sides)band(c,[[d*60,0],[-d*28,-158]],8,soil);
    for(const x of [-38,38])bevel(c,x-5,-158,10,158,leather,copper);
    barrel(c,0,-81,54,77,'#496061');awning(c,0,-156,137,soil);
  }else if(id==='sign'){
    bevel(c,-9,-124,18,124,soil,sand);
    for(let j=0;j<3;j++){
      const y=-142+j*32;
      wood(c,-49,y,98,28);chevron(c,j===1?-26:36,y+14,j===1?Math.PI:0,sand,15);rect(c,-20,y+10,38,5,gold);
    }
  }else if(id==='plant'||id==='rocks'){
    sandstone(c,0,0,id==='plant'?1.1:.88,leather);
    for(const [x,h] of [[-24,28],[0,46],[24,32]])gem(c,x,-29-h,15,h,id==='plant'?mint:purple);
  }else if(id==='bench'){
    for(const d of sides)wood(c,d*38-6,-70,12,70);
    wood(c,-54,-72,108,23);wood(c,-54,-32,108,18);
  }else if(id==='tin')barrel(c,0,0,32,78,soil);
  else if(id==='jeep'){
    car(c,0,0,1.05,'#66564a',sand,4);wheel(c,-69,-66,26);stripe(c,-24,-39,63);
    band(c,[[-82,-43],[-40,-100],[22,-100],[61,-43]],5,steel);
  }else if(id==='bike'){
    for(const x of [-48,48])wheel(c,x,-29,29);
    band(c,[[-48,-30],[-12,-64],[22,-66],[48,-29]],10,copper);
    band(c,[[48,-29],[21,-87],[8,-87]],7,zinc);lamp(c,35,-76,gold);
    bevel(c,-32,-41,58,18,steel);
  }else if(id==='stall'){
    for(const d of sides)bevel(c,d*67-5,-98,10,98,soil,copper);
    wood(c,-79,-40,158,40);awning(c,0,-92,180,'#78425c');
    for(let j=0;j<6;j++)gem(c,j*24-60,-54,9,15,j%2?purple:cyan);
  }else if(id==='gen'){
    corrugated(c,-78,-74,156,74,soil);cog(c,-32,-43,34,zinc);canister(c,32,-1,88,red);
    stripe(c,-21,-17,96,gold);
  }
}

function finial(c,x,y,s,col){
  at(c,x,y,()=>{
    bevel(c,-19,-116,38,116,'#3f3754',zinc);
    poly(c,[[-21,-109],[0,-190],[21,-109]],rim,ink,3);
    line(c,[[0,-175],[0,-110]],col,2);
    bevel(c,-23,-116,46,15,steel,zinc);
    gem(c,0,-88,13,22,col);
    for(const d of sides)rect(c,d*9-1,-61,3,44,col);
    bevel(c,-24,-14,48,14,rim,steel);
  },s);
}
function shrineArt(c,id){
  const lilac='#b793ff';
  if(id==='nave'||id==='west'||id==='east'){
    const main=id==='nave',t=main?cyan:lilac;
    const k=main?157:89;
    stone(c,-k,-120,2*k,120,ink,'#403353');
    if(main)for(const d of sides)finial(c,d*141,0,1.08,t);
    for(let i=0;i<4;i++){
      const a=k*(.87-i*.11),b=main?-216+i*16:-178+i*18;
      poly(c,[[-a,-2],[-a,b+88],[-a*.67,b+39],[0,b],[a*.67,b+39],[a,b+88],[a,-2]],i===3?ink:i%2?steel:rim,i%2?zinc:ink,3);
    }
    for(const d of sides){
      const x=d*k*.72;
      finial(c,x,0,main?.88:.76,lilac);
      if(main)for(let j=0;j<3;j++){
        line(c,[[x,-91+j*20],[d*56,-99+j*20],[d*27,-129+j*20]],'#37848b',5);
        lamp(c,x,-91+j*20,cyan,3);
      }
    }
    sigil(c,0,main?-123:-97,main?59:36,t);
    if(!main){
      const side=id==='west'?1:-1;
      chevron(c,side*6,-35,side===1?0:Math.PI,lilac,30);
    }else{
      for(const d of sides)bevel(c,d*30-7,-62,14,54,rim,zinc);
      gem(c,0,-37,13,28,t);
    }
    for(let j=0;j<3;j++)bevel(c,-k*.68-4*j,-14+6*j,k*1.36+8*j,5,rim,zinc);
  }else if(id==='tower'||id==='spire'){
    for(const d of sides)finial(c,d*44,0,id==='tower'?.65:.85,lilac);
    finial(c,0,0,id==='tower'?1.17:.95,cyan);
  }else if(id==='relic'||id==='lamp'||id==='orb'){
    const k=id==='orb'?53:33;
    bevel(c,-k,-28,k*2,28,rim,zinc);
    if(id==='lamp')gem(c,0,-64,25,48,lilac);
    else sigil(c,0,-31-k,k,id==='orb'?lilac:cyan);
    for(const d of sides)lamp(c,d*.67*k,-14,cyan,3);
  }else if(id==='font'){
    bevel(c,-34,-48,68,48,steel);
    oval(c,0,-51,47,19,rim,zinc);oval(c,0,-55,38,13,purple,lilac);
    glow(c,0,-65,36,'#aa8afc9f');
  }else if(id==='obelisk')finial(c,0,0,.98,lilac);
  else if(id==='choir'||id==='organ'){
    const n=id==='choir'?5:4;
    for(let i=-n;i<=n;i++){
      const h=id==='choir'?143-16*Math.abs(i):84+12*Math.abs(i);
      bevel(c,i*18-7,-h,15,h,steel,zinc);
      rect(c,i*18-3,-h+11,6,23,lilac);
    }
    bevel(c,-n*20,-42,n*40,41,rim,zinc);
    for(let i=1-n*2;i<n*2;i++)rect(c,i*9-3,-33,6,23,i%2?ice:purple);
  }else if(id==='altar'){
    stone(c,-46,-46,92,46,rim,steel);
    bevel(c,-58,-59,116,14,'#5e4169',zinc);
    for(const x of [-36,0,36]){
      rect(c,x-4,-88,8,29,ice);gem(c,x,-94,6,11,cyan);
    }
  }
}

const drawings={[march]:feastArt,[house]:manorArt,[vegas]:vegasArt,[nest]:cavernArt,[ship]:wharfArt,
  [dock]:transportArt,[beat]:soundArt,[works]:factoryArt,[town]:arkArt,[temple]:shrineArt};

// Save the static silhouette once per visible canvas and prop. A short-lived
// export or map canvas releases its own snapshots when closed.
const painted=new WeakMap();
function prop(c,d,p,time,{player,calibrated}={}){
  const w=d.universe,base=p.y+p.h/2;
  const paint=ctx=>p.id==='pass'?barrier(ctx,p,w):drawings[w](ctx,p.id,calibrated);
  c.save();
  c.translate(p.x,base+FOOT);
  if(player && player.y<base && player.y>base-234 && Math.abs(player.x-p.x)<p.w/2+21)c.globalAlpha*=.38;
  let cache=painted.get(c);
  if(!cache){cache=new Map();painted.set(c,cache);}
  // A single context is reused across districts by the atlas.
  if(cache.world!==w){cache.clear();cache.world=w;}
  const key=p.id+(p.opened?'-open':'')+(calibrated?'-on':'');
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
  if(w===march){
    for(let j=0;j<50;j++){
      const x=81+j*187%1581+Math.sin(j+t*2)*16,y=98+(j*389+t*34)%908;
      rect(c,x,y,3+(j%4),7,tiles[j%5]+'bb');
    }
  }else if(w===house){
    for(let i=0;i<4;i++){
      const x=677+i*93;
      line(c,[[x,543],[x+61,695],[x-75,784]],'#fbc1b23e',1);
      const n=(t*.24+i*.37)%1;stars(c,x+61*n,543+152*n,5,'#fff2dc9a');
    }
  }else if(w===vegas){
    for(let i=0;i<16;i++){
      const x=112+(i*731)%1609,y=554+(i*289)%278;
      rect(c,x,y,22+10*Math.sin(i+t*2),3,i%2?'#ff3d6991':'#f3d6837a');
    }
    glow(c,1193,410,84,'#ff1544'+(Math.sin(t*2)>.4?'6a':'32'));
  }else if(w===nest){
    for(const [x,y] of [[465,459],[1172,482],[683,950]]){
      const r=24+(37*t+x)%99;
      oval(c,x,y,r,r*.5,null,'#fffad786',3);
    }
    for(let i=0;i<38;i++)rect(c,29+(i*577+t*58)%1701,50+i*293%941,i%9+8,2,'#ffeaca96');
  }else if(w===ship){
    for(let i=0;i<110;i++){
      const x=66+(i*683+t*72)%1711,y=55+(i*379+t*186)%1007;
      line(c,[[x,y],[x+8,y+20]],'#b5f4ff5a',2);
    }
  }else if(w===dock){
    for(const x of [488,1190]){
      glow(c,x,511,78,'#37def94a');
      for(let j=0;j<5;j++){
        const a=(j*31+t*47)%64;
        rect(c,x-37+j*18,510+a,4,22,'#76e6f97d');
      }
    }
  }else if(w===beat){
    for(let j=0;j<2;j++)for(let i=0;i<22;i++){
      const a=(i*.123-t*.86+j*.48)*TAU;
      if(Math.cos(a)>.34){
        const x=60+i*77,y=531+j*170;
        rect(c,x,y,64,71,'#ffffff25');
        rect(c,x+16,y+11,33,5,tiles[(i+j*3)%6]);
      }
    }
  }else if(w===works){
    for(let j=0;j<18;j++){
      const a=(t*1.2+j*.37)%1;
      rect(c,1118+Math.cos(j)*a*54,471+75*a*a-25*a,2+j%3,6,j%2?'#ffc341c6':'#fff4c178');
    }
  }else if(w===town){
    for(let j=0;j<15;j++){
      const x=100+(j*483-t*31+1700*100)%1691,y=137+(j*233+t*59)%810;
      line(c,[[x+15,y-34],[x,y]],'#a1fdfb45',2);
      kite(c,x,y,3+j%3,7,j%2?'#f8865299':'#5ffbe599',null);
    }
  }else{
    for(let j=0;j<24;j++){
      const x=833+Math.sin(j*23+t*.7)*42,y=1025-(j*173+t*39)%497;
      rect(c,x,y,3+j%3,5,j%2?'#8efaffbb':'#c06cffd0');
    }
  }
  c.restore();
}

function district(world,brief,sprites){
  return {plan:layouts.get(world), ground, prop, air, sprites, brief};
}

export default {
  [march]:district(march,'Le défilé de B.Y.O.B. part de la large avenue au nord. Deux rues de service desservent les cuisines et les immeubles de brique, puis des traverses obliques débouchent sur le banquet de rue entre cuivres et tambours. Suivre les couverts peints au sol et les chevrons jaunes du carrefour central.',{
    brass:'Cuivres du cortège. Deux grands pavillons évasés en laiton jaune et tubes repliés sur une estrade rouge cloutée de lampes.',
    tenement:'Maison aux fanions. Haute façade de brique brune, six fenêtres élancées et guirlande rouge et crème devant le seuil sombre.',
    feast:'Banquet de rue. Grande nappe à carreaux rouges et blancs, six assiettes, bouteilles vertes et corbeilles de fruits entre deux candélabres sous les fanions.',
    band:'Estrade de la fanfare. Gros pavillon doré derrière un tambour à lacets, enceinte noire à gauche et rampe de feux ambrés.',
    corner:'Immeuble du coin. Étroite maison de brique ocre, six baies à meneaux et petits drapeaux disposés en arc devant la porte.',
    drums:'Tambours de parade. Trois fûts bleu, rouge et orange avec des peaux tendues, lacets en chevrons et baguettes croisées.',
    tray:'Service des couverts. Grand plat émaillé blanc marqué du symbole de la table, fourchette et cuillère gris acier.',
    pass:'Barrière du défilé. Traverse blanche et noire sur deux bornes rouges à arêtes jaunes. Bras redressés et lampes vertes en position ouverte.',
    stand:'Pupitre de fanfare. Double partition crème à traits noirs sur panneau de bois incliné et pied gris central.',
    cart:'Desserte roulante. Trois assiettes sur une petite table à carreaux rouges, deux grosses roues sous les pieds.',
    cases:'Malles de tournée. Deux coffres bleu nuit au ras du sol cerclés de bandes grises en croix à boucle noire.',
    bar:'Table du sud. Nappe à damier sur quatre pieds bruns, file de quatre assiettes et bouteilles aux étiquettes crème.',
    soup:'Soupière de rue. Large vasque argentée remplie de potage orange avec une louche en biais sur un banc de bois.',
    speaker:'Double enceinte. Deux hautes colonnes noires à deux haut-parleurs cerclés de métal et minuscules témoins rouges.',
    crates:'Réserves du banquet. Deux coffrets ocre côte à côte sous sangles croisées en acier clair, rivets aux quatre angles.'
  }),
  [house]:district(house,'La résidence des Chase se lit en coupe. Un vestibule de parquet brun dessert le piano, la bibliothèque et l’escalier du sous-sol. Des fils attrapent la lumière entre les deux tapis. Les couloirs de cave aux lattes froides reprennent les divisions des pièces du haut. Le passage de service longe l’aile est.',{
    window:'Fenêtre du salon. Quatre carreaux de large sur trois de haut, bois sombre devant la nuit bleue et rideaux bordeaux noués bas.',
    piano:'Piano du salon. Couvercle noir levé en biais, ovale de laiton sur le coffre, vingt et une touches claires devant deux pieds de bois.',
    stairs:'Escalier du sous-sol. Dix degrés qui se resserrent dans la pénombre, tapis rouge et rampes ocre sous une baie maçonnée à fils croisés.',
    books:'Bibliothèque du vestibule. Deux corps de bois brun à quatre étagères chargées de livres sourds à petits filets d’or.',
    clock:'Pendule du palier. Long coffre de bois nervuré à cadran crème, douze repères bruns et balancier de cuivre derrière une vitre sombre.',
    sofa:'Canapé de droite. Deux coussins brique, dossier capitonné de petits boutons clairs et accoudoirs carrés.',
    hall:'Banquette du hall. Petit canapé de velours rouge foncé à boutons d’or et pieds courts en bois.',
    bottles:'Flacons du cellier. Trois bouteilles vertes et brunes à étiquettes pâles sur une planche épaisse.',
    pass:'Grille de service. Pointes de fer entre deux traverses en bois sombre, verrou rouge en losange. Montants dressés et lampes vertes à l’ouverture.',
    can:'Bidon de cave. Fût vert grisé à double cercle d’acier, couvercle elliptique percé d’un bouchon noir.',
    coffer:'Malle du sous-sol. Large coffre à lattes de bois rouge, deux ferrures verticales claires et serrure en laiton.',
    organ:'Orgue de la cave. Neuf tuyaux dorés en gradins au-dessus d’un clavier ivoire dans une console d’acajou.',
    chest:'Coffret du palier bas. Petit coffre en planches renforcé de deux bandes d’acier et d’un gros verrou carré.',
    rack:'Râtelier à outils. Six marteaux suspendus sur un panneau de bois noirci, alternance de manches ocre et rouge.',
    wash:'Évier de service. Cuve ovale bleu ardoise cerclée d’émail blanc avec robinet coudé sur le côté gauche.',
    safe:'Coffre à combinaison. Bloc de fonte à porte grise, molette à six rayons dans un cercle de cuivre et poignée droite.'
  }),
  [vegas]:district(vegas,'Las Vegas après minuit. Depuis le tapis étoilé du casino, deux avenues de néons rouges divergent puis se recoupent sur un sol mouillé. Trois carrefours donnent sur l’enseigne brisée. Au nord, le chemin des coulisses remonte entre les hôtels. Au sud, le boulevard longe les tables de jeu et les voitures.',{
    palm:'Palmier du boulevard. Tronc segmenté sous une couronne de palmes vertes aux nervures menthe, trois petites lampes roses entre les branches.',
    hotel:'Hôtel écarlate. Trois tours rectangulaires en gradins montants vers la droite, rangées de fenêtres or et rouge, balise rose au sommet.',
    casino:'Entrée du casino. Éventail de treize rayons écarlates sertis d’or derrière un cabochon rouge, marquise d’ampoules au-dessus de cinq portes vitrées.',
    sign:'Enseigne brisée. Losange bordeaux sur deux jambes lumineuses, étoile rouge à gauche, filet fêlé et interruption des ampoules en haut à droite.',
    suites:'Tour des suites. Trois volumes décroissants de gauche à droite aux fenêtres roses et ambre, grande étoile dorée en pied.',
    frond:'Palmier des suites. Petit tronc brun annelé dans un bac rouge bordé d’or et couronne de feuilles éclairées de rose.',
    cab:'Taxi du Strip. Berline jaune ocre à vitres bleues et roues noires, phare doré allumé côté droit.',
    stand:'Pupitre du voiturier. Coffre rouge à étoile dorée fermé d’une tablette large à liseré rose.',
    pass:'Cordon des coulisses. Deux traverses de néon rouge et étoile centrale dorée ferment l’accès. Feux verts et bras levés à l’ouverture.',
    bell:'Sonnette du casino. Cloche bombée en laiton poli, bouton en haut et semelle bleu nuit rehaussée d’or.',
    car:'Coupé écarlate. Longue caisse rouge vif, bande crème filante sous les vitres d’acier et roues à moyeux clairs.',
    jackpot:'Machine à sous. Trois losanges rouges sur rouleaux ivoire, boîtier écarlate et levier incliné à boule rose.',
    roulette:'Roulette éclairée. Disque vert cerclé d’or à cases rouges et noires, bille blanche et axe étoilé sur piédestal rouge.',
    limo:'Limousine du boulevard. Carrosserie bleu nuit étirée, filet rose à mi-hauteur et vitrage partagé par plusieurs montants noirs.'
  }),
  [nest]:district(nest,'Dans le désert du Nouveau-Mexique, trois sismographes encadrent une dépression claire. Les rides du sable montent en cône vers l’entrée du nid. Des empreintes par paires remontent la galerie centrale et des boyaux irréguliers se dédoublent sous les falaises. La route de la crête passe derrière le cône.',{
    mesa:'Mesa occidentale. Plateau à parois abruptes striées d’ocre et de jaune, arête sombre à droite et deux blocs au pied.',
    west:'Sismographe vert. Écran de verre à trace vert pomme sous une balise rouge, deux jambes d’acier écartées sur le sable.',
    mouth:'Entrée du nid. Haut monticule de couches ocre rouge, trou béant à rebord de sable clair et blocs de roche qui s’effritent par paliers.',
    east:'Sismographe jaune. Boîtier gris bleuté à trace jaune entre trois boutons et une antenne rouge, trépied sombre.',
    cliff:'Falaise de l’est. Table de grès ocre rayée de bancs pâles, ombre à gauche et éboulis au premier plan.',
    prickly:'Cactus du rebord. Deux bras relevés à hauteurs différentes, flancs vert clair et bouton de fleur rouge en tête.',
    rib:'Côtes blanchies. Cinq os courbes couleur ivoire de hauteur croissante liés par une fine arête de sable.',
    pass:'Barrage du bassin. Montants couleur terre autour d’une traverse blanche et noire à feu rouge. Bras dressés et deux témoins verts pour l’accès libre.',
    meter:'Cadran des secousses. Grand disque pâle gradué à l’aiguille rouge oblique sur un coffret gris riveté.',
    rocks:'Éboulis du coude. Trois blocs de roche ocre à éclats dorés sur le dessus, deux plus petits contre le plus haut.',
    truck:'Véhicule de piste. Carrosserie kaki soulignée de sable, roue de secours verticale à gauche et gyrophare rouge sur le toit.',
    south:'Sismographe cyan. Petit appareil sur deux appuis ouverts, trace turquoise sur écran sombre et antenne à lampe rouge.',
    shaft:'Puits secondaire. Creux ovale noir enserré dans un talus de grès bas à lèvre blanche.',
    boom:'Panneau d’alerte. Deux poteaux de bois, traverse hachurée et losange jaune portant un point d’exclamation noir.'
  }),
  [ship]:district(ship,'Sur le pont du Volkov, deux coursives entre les lames longent les zones inondées. Les tuyaux gris et rouges remontent à l’atelier du navire sous le radar. À l’ouest la proue force un détour oblique, à l’est la cloison du treuil sépare les deux chemins de poupe.',{
    derrick:'Grue de proue. Mât ocre et longue flèche orange triangulée par un vérin, crochet doré au bout d’un câble vertical.',
    radar:'Parabole du Volkov. Grand disque gris incliné à reflets blancs et pointe rouge au bout des haubans, jambes croisées sur socle rayé.',
    claw:'Atelier du navire. Pince suspendue orange et noyau cyan devant un tablier sombre, deux engrenages de cuivre et fils apparents sous une poutre rayée.',
    bridge:'Passerelle vitrée. Cabine gris vert à quatre fenêtres cyan au-dessus de trois hublots, deux antennes à feux rouges vers le ciel.',
    funnel:'Cheminée du pont. Haute souche rouge brun coupée d’une large bande ivoire, grille sombre à cinq fentes au couronnement.',
    davit:'Davier de poupe. Bras articulé rouge pointé vers la gauche, vérin gris sous la flèche et crochet de levage doré.',
    buoy:'Bouée de pont. Large anneau rouge et blanc avec cordage sable pendant devant la partie inférieure.',
    drum:'Bidon de secours. Cylindre rouge bordé de deux gros cercles de métal gris, bouchon décentré sur le dessus.',
    pass:'Cloison de poupe. Deux montants gris sous feux rouges, barre noire et orange au milieu. Bras relevés au vert entre les coursives.',
    gauge:'Feu de quart. Lampe ronde rouge dans un boîtier de métal sur mât court et socle renforcé.',
    boat:'Canot de sauvetage. Coque orange à bande crème et cinq hublots ronds sous une petite cabine à deux vitres.',
    screws:'Hélices déposées. Deux roues à cinq pales de cuivre et moyeux dorés contre un socle d’acier bleu.',
    winch:'Treuil de pont. Cordage de chanvre blond enroulé en rangs sur un tambour horizontal entre deux joues d’acier.',
    engine:'Boîte de transmission. Trois roues dentées grises et cuivre engrenées devant un large carter à bord rayé de rouge.'
  }),
  [dock]:district(dock,'Au quai de Ground Incursion, le transport pose son ventre entre deux turbines bleues. Deux rampes de fret descendent en sens opposés vers l’axe des chevrons cyan. L’accès nord avance en créneaux au bord du vide entre les plates-formes des grues et le quai sud remonte vers les soutes.',{
    tower:'Tour de quai. Poste de contrôle vitré à trois baies bleues sur un fût d’acier hachuré de blanc, longue antenne à feu rouge.',
    engine:'Turbine de bâbord. Grande admission à dix pales acier autour d’un moyeu cyan, filet jaune à gauche et balise rouge en haut à gauche.',
    shuttle:'Rampe du transport. Coque blanche à ailerons ambre, deux propulseurs latéraux et quatre vitres bleues sur une soute ouverte à rampe striée.',
    jet:'Turbine de tribord. Carter blanc à bande jaune à droite, anneau cyan autour de dix pales gris froid et feu rouge en haut à droite.',
    crane:'Grue des soutes. Flèche jaune ocre inclinée à gauche, vérin gris et crochet suspendu au câble noir sur un socle rayé.',
    cone:'Feu du quai. Haute tige d’acier au socle carré et projecteur rond couleur cyan cerclé de gris.',
    anchor:'Mors de bâbord. Deux crochets gris courts dressés face à face, petites balises jaunes et socle hachuré.',
    pass:'Verrou de fret. Barre ambre et noire à feu rouge entre deux montants gris. Deux bras relevés et balises vertes à l’ouverture.',
    cell:'Accumulateurs. Deux grandes cellules cyan dans des cadres en métal sombre avec petites diodes à la base.',
    bracket:'Mors de tribord. Deux pinces épaisses espacées sur un large rail d’acier gris, lampes or aux extrémités.',
    load:'Conteneurs de soute. Deux caissons bleu ardoise à nervures verticales posés côte à côte sur des seuils rayés de jaune.',
    fuel:'Réserve du quai. Trois cylindres sous verre ambré, celui du milieu plus haut, trois pastilles lumineuses sur la base.',
    tract:'Tracteur de quai. Voiture ocre à coffre haut sur l’arrière, bandes de sécurité et gyrophare rouge sur la cabine.',
    visor:'Écran d’arrimage. Quatre chevrons turquoise pointant à droite sur une dalle vitrée bleue à large biseau.',
    pipe:'Raccord des grues. Tuyau bleu à quatre coudes et colliers blancs, voyant rouge sur la section montante.'
  }),
  [beat]:district(beat,'La grille de BIT.TRIP BEAT oppose deux rangées de dalles pulsées. Des barrettes multicolores dessinent la ligne du rythme entre les deux. Au nord le parcours monte et redescend en ondes carrées derrière l’égaliseur, au sud les retours à angles droits contournent les appareils de mixage.',{
    pulse:'Oscilloscope. Trace cyan en escalier sur écran noir carré dans un gros boîtier prune à reflets mauves.',
    peak:'Montée de pixels. Six colonnes de cubes lumineux du rose au magenta qui gagnent un carré par rang vers la droite.',
    equalizer:'Égaliseur central. Dix-sept colonnes à deux grands pics, barrettes cyan, violettes et roses, crêtes jaunes et petits témoins de couleur en bas.',
    spikes:'Descente de pixels. Six colonnes de cubes aux arêtes claires diminuant d’un étage par rang vers la droite.',
    trail:'Double rebond. Six carrés colorés dessinant deux petites marches au-dessus d’une ligne horizontale magenta.',
    tap:'Barre de frappe. Haute raquette cyan à quatre pavés bleus sur un pied plat violet.',
    minus:'Borne de retrait. Large signe moins rouge dans un boîtier pourpre à bord éclairé.',
    switch:'Bouton de reprise. Pavé violet à trait blanc horizontal monté sur une base rose plus large.',
    pass:'Verrou de mesure. Deux rayons roses barrés de quatre carrés entre signaux rouges. Bras relevés au vert en position ouverte.',
    plus:'Borne d’ajout. Signe plus vert menthe en gros pixels sur un socle carré violet.',
    wave:'Courbe sonore. Douze gros pixels colorés dessinent une onde sur un panneau horizontal prune.',
    mix:'Mélangeur. Quatre rainures noires sur fond violet et curseurs carrés rose, jaune, vert et bleu à hauteurs différentes.',
    tape:'Cassette de boucle. Boîtier magenta à fenêtre violette, deux bobines cyan en pixels et fente noire sous la fenêtre.',
    rest:'Borne de pause. Deux rectangles verticaux jaune vif dans un boîtier violet sombre.'
  }),
  [works]:district(works,'À l’usine Tetravaal les rails de l’atelier des robots se séparent au nord avant les postes de diagnostic. Entre le bras de préhension et la soudeuse, une passerelle aux rives jaune et noir traverse la fosse hexagonale. Les deux côtés du tour de fosse rejoignent les chemins de manutention.',{
    rack:'Pièces de rechange. Huit compartiments métalliques, quatre gris au-dessus de quatre bleus, dans une étagère noire.',
    left:'Bras de préhension. Deux segments orange à gros pivots noirs, vérin d’acier et pince grise à voyant cyan tournée vers la fosse.',
    gantry:'Rail des châssis. Trois coques mécaniques bleues sans tête suspendues à hauteurs décalées, socles de fixation ronds et points de diagnostic cyan sous la poutre rayée.',
    right:'Bras de soudure. Articulation orange repliée vers la gauche sur un piédestal hachuré, lance d’acier et éclats jaunes au bout.',
    chart:'Diagnostic mural. Haut pupitre à dalle turquoise avec barres de mesure, ligne rouge et deux diodes orange alignées.',
    press:'Presse de montage. Deux montants gris, linteau à chevrons jaunes et vérin central terminé par une plaque orange au-dessus du banc.',
    gauge:'Contrôle de ligne. Petit écran horizontal à points bleus et deux alertes rouges, liseré rayé au-dessous.',
    pass:'Arrêt de manutention. Deux feux rouges au-dessus d’une traverse de métal hachurée jaune et noir. Bras levés et signaux verts pour libérer la voie.',
    barrel:'Bidon de l’atelier. Récipient bleu brillant à cercles noirs et bouchon gris sur le bord du couvercle.',
    cart:'Chariot de pinces. Deux embouts articulés gris et orange suspendus devant un bac à poignée haute et deux roulettes.',
    weld:'Groupe de soudure. Caisson ventilé à alarme rouge saillante et bouteille transparente cyan à droite, bande jaune en pied.',
    bins:'Bacs de tri. Trois compartiments verticaux avec étiquettes crème, deux bleus encadrant un bac orange.',
    lathe:'Tour d’usinage. Arbre horizontal en acier entre une poupée bleue à cadran et un bloc gris plus étroit sur banc rayé.',
    tools:'Servante d’atelier. Quatre tiroirs roux à longues poignées argentées encastrés dans un cadre orange vif.',
    heater:'Tuyau du chauffage. Gaine orange coudée à manchons d’acier clair et thermostat rouge sur boîtier sombre.'
  }),
  [town]:district(town,'La grande rue de Defiance serpente entre les boutiques en tôle, puis passe sous les deux panneaux rouges du NeedWant. Des volées de planches brisent la pente des ruelles latérales. La venelle du générateur franchit la crête derrière le bar et le marché aux éclats d’arche occupe la terrasse basse.',{
    tower:'Château d’eau. Cuve bleu gris aux cercles de fer sur de hautes jambes de bois croisées, toit de tôle ocre en saillie.',
    store:'Échoppe de la pente. Tôle rouille, trois fenêtres en haut et cinq ampoules chaudes sous un auvent orange à bords irréguliers.',
    need:'Façade du NeedWant. Double panneau NEED et WANT en néon rouge sur métal riveté, six fenêtres, long auvent grenat et deux tonneaux près du seuil.',
    clinic:'Dispensaire. Bardage de tôle bleu gris, trois fenêtres cyan, croix rouge sur fond crème et auvent turquoise.',
    hotel:'Hôtel de la crête. Logis de tôle rouge, avancée de toile ocre et étroite enseigne verticale à quatre feux ambrés.',
    sign:'Poteau de la grande rue. Trois panneaux de bois à flèches sable empilés, celui du milieu pointe à gauche.',
    plant:'Filon vert. Trois cristaux vert menthe sortent d’un bloc brun rouge à reflets dorés, le plus haut centré.',
    bench:'Banc de la descente. Deux traverses en planches épaisses sur de courts montants de bois sombre.',
    pass:'Barrière des étals. Traverse rayée sable et noir éclairée en rouge. Bras relevés et feux verts quand la rue est libre.',
    tin:'Fût du passage. Bidon ocre rouge cerclé de fer, bouchon décentré et tranche gauche éclairée.',
    jeep:'Tout-terrain du marché. Carrosserie gris terre, roue de secours verticale et arceau de métal au-dessus du toit, flanc jaune rayé.',
    rocks:'Filon violet. Cristaux mauves à facettes triangulaires en éventail sur un petit roc de terre rouge.',
    stall:'Marché aux fragments. Six éclats cyan et violets alignés sur un comptoir en planches sous un toit de toile prune.',
    bike:'Moto de la rue basse. Deux larges roues à moyeu gris, cadre tubulaire cuivré, guidon d’acier et phare jaune.',
    gen:'Générateur du bar. Caisson de tôle rouille avec roue dentée à gauche, tube rouge lumineux à droite et marquage de sécurité jaune.'
  }),
  [temple]:district(temple,'Au temple du Secreta Secretorum, un balcon domine les deux chœurs et le sceau de la nef du quartier général. Deux faisceaux violets entre les arches d’acier visent le pont de la faille. Le déambulatoire se replie autour du temple et rejoint les marches de l’orgue sans franchir la grille ouest.',{
    tower:'Flèches occidentales. Très haute aiguille à gemme cyan entre deux pointes violettes plus courtes, bases de métal nervuré.',
    west:'Chœur de gauche. Ogive de pierre noire et d’acier autour d’un sceau lilas, chevron lumineux orienté vers la droite.',
    nave:'Nef du quartier général. Quatre arcatures d’acier en retrait, doubles pinacles violets et grand sceau turquoise relié aux piles par six conduits.',
    east:'Chœur de droite. Arche sombre entre deux aiguilles serties de violet, sceau géométrique et chevron lilas tourné à gauche.',
    spire:'Flèches orientales. Trois aiguilles de hauteur voisine sur bases métalliques, losange central cyan et gemmes latérales mauves.',
    relic:'Relique du chœur. Petit disque à deux triangles entrecroisés et pierre turquoise dressé sur un socle à deux feux.',
    lamp:'Veilleuse de nef. Long cristal violet taillé en pointe aux deux extrémités, pied de fer à deux lampes cyan.',
    pass:'Herse du temple. Barreaux pointus et sceau cyan entre deux feux rouges sur montants violets. Au vert, dégager la grille et dresser les bras latéraux.',
    font:'Bassin rituel. Coupe ovale à lèvre d’acier, fluide violet diffusant une lueur pâle sur un piédestal massif.',
    obelisk:'Aiguille isolée. Fût gris violet à deux stries lilas, gemme de même teinte sous une pointe de métal sombre.',
    choir:'Buffet des chants. Onze tuyaux d’acier aux fentes lilas culminent au centre derrière un clavier ivoire et violet.',
    altar:'Autel aux trois lueurs. Trois fines colonnettes blanches coiffées de cristaux cyan sur une large dalle violette et un socle de pierre.',
    orb:'Sceau du pont. Grand disque noir à double cercle violet, seize graduations et deux triangles croisés sur un losange clair.',
    organ:'Orgue de la galerie. Neuf tuyaux gris aux fentes violettes plus hauts aux extrémités entourent un clavier bicolore.'
  })
};
