import { path, block, run, site } from './mosaicStreetPlans.js';
import { STREET_ROUTES } from './mosaicStreetRoutes.js';
import { MOSAIC_PERSON_FOOT_OFFSET as FOOT } from './mosaicCityRuntime.js';
import { drawBiomeGround } from './mosaicBiomeGround.js';
import { TAU, ink, cream, gold, chestnut, rect, line, poly, oval, glow, at, floor, stone, windowPane } from './mosaicFacadeBrushes.js';

const holiday='Home Alone', exam='Mr. Bean', yard='Malcolm in the Middle';
const flat='The Big Bang Theory', island='The Truman Show', school='Buffy the Vampire Slayer';
const manor='Charmed', studio='Roger Rabbit';
const high=(id,...bounds)=>block(id,'tower',...bounds);
const mid=(id,...bounds)=>block(id,'kiosk',...bounds);
const low=(id,...bounds)=>block(id,'stacks',...bounds);
const gate=(x,y,w)=>block('pass','gate',x,y,w,42);
function lap(world,route,...steps) {
  return run(...STREET_ROUTES[world].slice(3),...steps.map(i=>route[i]));
}

// Two ice tracks split around the yard and merge in front of the steps.
function snow(){
  const drift=[[180,245],[281,132],[506,132],[620,245],[804,245],[929,120],[1102,120],[1230,248],[1451,248],[1573,126],[1740,245]];
  return {
    landmarks:[
      high('fir',178,426,139,145),mid('garage',496,430,210,157),
      high('house',838,428,342,153),high('tree',1173,421,171,157),
      mid('cabin',1436,421,171,166),high('pine',1658,436,85,155),
      low('sled',200,628,135,90),gate(323,632,98),low('bush',421,644,89,85),
      low('train',1557,629,219,92),low('parcels',256,919,157,94),
      mid('van',622,904,223,105),low('gifts',1099,923,156,97),mid('hut',1439,915,178,119)
    ],
    flow:lap(holiday,drift,1,3,5,7,9),
    sites:[site('A',281,132,'Haie des guirlandes','Fairy-light hedge'),site('B',1740,812,'Virage de la luge','Sled bend')],
    paths:[
      path('drift',64,...drift),
      path('verge',68,[180,245],[81,344],[81,865],[161,945],[161,1040],[1740,1040],[1740,245]),
      path('alley',65,[281,132],[323,267],[323,540],[323,740],[81,740]),
      path('drive',79,[620,245],[634,339],[634,544],[471,544],[323,540],[81,540]),
      path('steps',76,[634,544],[732,579],[921,579],[1045,547],[1045,248],[1102,120]),
      path('fir',61,[1045,547],[1194,547],[1309,526],[1309,248]),
      path('shed',56,[1309,526],[1424,550],[1569,550],[1569,270],[1573,126]),
      path('lane',61,[1569,550],[1740,550]),
      path('ice',75,[323,740],[477,740],[618,803],[1026,803],[1187,732],[1510,732],[1620,812],[1740,812]),
      path('sled',62,[471,544],[550,658],[477,740],[421,829],[421,1040]),
      path('fork',64,[477,740],[656,740],[838,579],[1026,803]),
      path('porch',74,[838,579],[838,803],[838,1040]),
      path('garden',57,[1309,526],[1269,657],[1187,732],[1291,860],[1291,1040]),
      path('carol',55,[1510,732],[1603,845],[1603,1040])
    ]
  };
}

// A chalk stripe snakes down the desk rows before reaching the clock.
function hall(){
  const aisle=[[180,245],[350,245],[350,116],[658,116],[658,246],[1006,246],[1006,121],[1326,121],[1326,245],[1587,245],[1587,128],[1740,128],[1740,245]];
  return {
    landmarks:[
      low('scripts',209,433,165,114),mid('desk',499,420,188,140),
      high('board',833,417,273,143),mid('ink',1161,437,187,154),
      high('clock',1433,422,146,164),low('chair',1657,430,86,125),
      low('rack',239,649,170,96),low('envelopes',722,648,109,91),
      mid('pencils',1422,915,128,110),gate(1578,638,111),low('bin',1669,635,65,123),
      mid('front',259,916,151,108),mid('papers',629,920,189,102),
      mid('seat',1123,920,194,111),low('bags',825,102,134,88)
    ],
    flow:lap(exam,aisle,1,3,5,7,9),
    sites:[site('A',180,245,'Distribution des copies','Exam paper collection'),site('B',1578,1040,'Sortie du surveillant','Invigilator’s exit')],
    paths:[
      path('balcony',54,...aisle),
      path('rim',60,[180,245],[66,245],[66,1040],[1740,1040],[1740,245]),
      path('platform',81,[66,554],[1740,554]),
      path('centre',68,[66,744],[446,744],[512,804],[964,804],[1024,744],[1740,744]),
      path('aisle-a',62,[350,245],[350,554],[408,610],[408,744],[408,1040]),
      path('aisle-b',55,[658,246],[658,554],[579,631],[579,744],[512,804]),
      path('aisle-c',56,[1006,246],[1006,554],[1006,744],[913,813],[913,1040]),
      path('aisle-d',55,[1326,245],[1326,554],[1326,744],[1326,1040]),
      path('door',64,[1587,245],[1578,312],[1578,1040]),
      path('lectern',67,[839,554],[839,804],[839,1040]),
      path('spill',53,[1006,635],[1130,635],[1187,690],[1187,744]),
      path('last-row',57,[1740,744],[1813,816],[1813,965],[1740,1040])
    ]
  };
}

// Cut across the uneven lawn, around the laundry and down the dirt tracks.
function suburb(){
  const verge=[[180,245],[283,191],[471,244],[595,170],[734,116],[912,240],[1128,134],[1280,222],[1466,123],[1606,198],[1740,245]];
  return {
    landmarks:[
      mid('camper',228,414,218,156),mid('washing',515,436,198,130),
      high('ranch',851,437,319,154),mid('workshop',1162,414,179,161),
      high('ash',1426,414,144,157),mid('fence',1646,425,131,152),
      low('pool',217,632,223,107),low('tyres',445,656,79,77),
      gate(374,907,92),low('boxes',245,917,147,106),low('bike',552,906,224,91),
      low('cooler',1121,928,173,81),low('goalmouth',1457,931,158,96),low('tubs',1609,646,145,108)
    ],
    flow:lap(yard,verge,2,4,5,7,9),
    sites:[site('A',283,191,'Coin du camping-car','Camper corner'),site('B',1605,1040,'But du jardin','Garden goal')],
    paths:[
      path('verge',55,...verge),
      path('dirt',68,[180,245],[53,314],[53,719],[111,827],[111,1040],[1740,1040],[1740,245]),
      path('camper',60,[471,244],[384,323],[384,556],[370,707],[374,1040]),
      path('laundry',53,[595,170],[654,301],[654,529],[384,556],[53,554]),
      path('eaves',58,[654,529],[769,584],[923,584],[1053,547],[1053,278],[1128,134]),
      path('workshop',65,[1053,547],[1200,547],[1298,554],[1298,300],[1280,222]),
      path('neighbour',54,[1298,554],[1544,537],[1544,278],[1606,198]),
      path('back',59,[1544,537],[1740,538]),
      path('pitch',82,[53,719],[370,707],[510,764],[683,757],[870,699],[1020,760],[1258,741],[1441,813],[1740,812]),
      path('mud',48,[384,556],[530,548],[623,700],[510,764],[374,848]),
      path('ball',58,[769,584],[870,699],[820,910],[777,1040]),
      path('bins',49,[1200,547],[1100,621],[1020,760],[973,867],[973,1040]),
      path('posts',65,[1298,554],[1441,653],[1441,813],[1284,848],[1284,1040]),
      path('goal',52,[1605,812],[1605,1040])
    ]
  };
}

function apartment(){
  const landing=[[180,245],[319,245],[319,102],[637,102],[637,254],[896,254],[896,126],[1174,126],[1174,243],[1470,243],[1470,125],[1740,125],[1740,245]];
  return {
    landmarks:[
      high('lift',216,413,121,170),high('shelf',459,421,188,174),
      mid('sofa',808,437,291,149),high('equations',1103,440,185,151),
      high('lens',1399,426,151,153),high('door',1640,414,126,174),
      low('stairs',191,641,155,118),gate(319,641,92),low('mail',425,645,104,97),
      low('comics',1598,649,156,129),mid('kitchen',286,911,245,129),
      low('games',659,916,167,90),mid('television',1128,912,208,110),
      low('cushions',1491,912,188,95),low('mugs',753,129,117,91)
    ],
    flow:lap(flat,landing,1,3,5,7,9),
    sites:[site('A',319,102,'Palier du quatrième','Fourth-floor landing'),site('B',1740,812,'Balcon de Pasadena','Pasadena balcony')],
    paths:[
      path('landing',63,...landing),
      path('outside',57,[180,245],[69,245],[69,1040],[1740,1040],[1740,245]),
      path('lobby',71,[319,245],[319,748],[69,748]),
      path('mail',57,[69,548],[601,548],[601,253],[637,254]),
      path('sitting',72,[601,548],[601,600],[981,600],[981,273],[896,254]),
      path('study',58,[981,549],[1250,549],[1250,243]),
      path('hall',63,[1250,549],[1544,549],[1544,243],[1470,243]),
      path('back-door',67,[1544,549],[1740,549]),
      path('comics',61,[1740,812],[1477,812],[1477,549]),
      path('rug',85,[319,748],[505,748],[505,813],[1280,813],[1280,748],[1477,748]),
      path('kitchen',62,[601,548],[505,548],[505,1040]),
      path('notebook',64,[981,600],[1280,600],[1280,1040]),
      path('tea',57,[820,600],[820,1040]),
      path('rug-edge',52,[981,600],[981,813]),
      path('library',53,[601,600],[601,813])
    ]
  };
}

// A morning circuit on the peninsula with a narrow jetty out into the bay.
function seahaven(){
  const coast=[[180,245],[313,130],[584,126],[761,236],[1020,236],[1211,137],[1452,130],[1590,171],[1740,245]];
  return {
    landmarks:[
      high('light',198,421,111,138),mid('cottage',470,421,213,147),
      high('bank',799,438,261,155),mid('diner',1139,430,210,157),
      high('tower',1457,441,178,143),mid('skiff',1652,413,116,124),
      gate(1579,646,95),low('rail',1470,656,104,97),low('buoy',1671,649,77,132),
      mid('kiosk',251,638,148,94),mid('beach',220,913,141,98),
      low('lightbox',615,907,137,110),mid('boat',1127,929,196,104),
      mid('gazebo',1448,924,134,124)
    ],
    flow:lap(island,coast,1,2,4,5,7),
    sites:[site('A',180,245,'Sentier du phare','Lighthouse path'),site('B',1740,812,'Quai des départs','Departure pier')],
    paths:[
      path('coast',69,...coast),
      path('sand',63,[180,245],[76,354],[76,943],[173,1040],[1740,1040],[1740,245]),
      path('loop',92,[622,543],[1210,543],[1313,606],[1313,742],[1200,803],[588,803],[419,717],[419,607],[622,543]),
      path('ice-cream',65,[419,607],[336,534],[76,534]),
      path('light',61,[336,534],[313,370],[313,130]),
      path('bridge',70,[622,543],[622,273],[584,126]),
      path('awning',58,[990,543],[990,326],[1020,236]),
      path('station',59,[1313,606],[1313,268],[1211,137]),
      path('pier',62,[1313,606],[1439,552],[1579,552],[1579,245],[1590,171]),
      path('ferry',72,[1579,552],[1579,739],[1448,812],[1313,742]),
      path('dock',67,[1579,552],[1740,552]),
      path('boardwalk',79,[1448,812],[1740,812]),
      path('beach',70,[76,743],[419,717],[385,834],[385,1040]),
      path('lifeguard',56,[799,543],[799,742],[851,824],[851,1040]),
      path('jetty',61,[1200,803],[1308,907],[1308,1040])
    ]
  };
}

function stacks(){
  const gallery=[[180,245],[362,245],[480,127],[748,127],[857,236],[1084,236],[1202,116],[1466,116],[1595,245],[1740,245]];
  return {
    landmarks:[
      high('cage',198,419,163,167),high('folklore',468,420,163,169),
      high('window',822,434,322,151),high('archives',1148,432,157,140),
      high('locker',1436,421,142,161),mid('graphs',1645,422,132,147),
      mid('news',221,646,212,109),low('study',1519,642,244,113),
      low('globe',175,902,109,119),gate(292,921,104),low('record',414,907,127,99),
      low('scroll',671,915,131,111),low('chest',1096,924,155,122),mid('case',1434,932,173,104)
    ],
    flow:lap(school,gallery,1,2,4,6,8),
    sites:[site('A',292,1040,'Retour des emprunts','Book return'),site('B',1466,116,'Passerelle des réserves','Stack gallery')],
    paths:[
      path('gallery',63,...gallery),
      path('guard',60,[180,245],[68,347],[68,1040],[1740,1040],[1740,245]),
      path('octagon',70,[628,549],[1036,549],[1194,614],[1194,734],[1036,805],[628,805],[467,734],[467,614],[628,549]),
      path('stacks',62,[362,245],[337,298],[337,552],[467,614]),
      path('west',65,[68,552],[337,552]),
      path('return',65,[68,782],[292,782],[467,734]),
      path('store',62,[292,782],[292,1040]),
      path('school',62,[467,734],[549,859],[549,1040]),
      path('register',78,[628,549],[602,507],[602,272],[480,127]),
      path('study',66,[1036,549],[1036,311],[1084,236]),
      path('club',69,[1194,614],[1283,539],[1283,197],[1202,116]),
      path('faculty',60,[1283,539],[1558,539],[1558,283],[1595,245]),
      path('classroom',55,[1558,539],[1740,539]),
      path('class',64,[1194,734],[1395,785],[1577,785],[1740,812]),
      path('porch',55,[1194,734],[1261,827],[1261,1040]),
      path('study-table',78,[830,549],[830,1040]),
      path('monitor',55,[1577,785],[1603,880],[1603,1040])
    ]
  };
}

// A triangle of galleries under the rafters, with a central aisle to the book.
function attic(){
  const rafters=[[180,245],[319,106],[496,106],[638,248],[821,110],[979,110],[1167,246],[1352,112],[1518,112],[1650,244],[1740,245]];
  return {
    landmarks:[
      mid('trunk',234,432,170,135),high('queen',521,423,239,177),
      high('grimoire',839,442,207,144),high('rose',1150,428,220,170),
      high('mirror',1414,420,132,155),high('stairs',1642,426,132,157),
      mid('cauldron',239,632,190,103),low('jars',436,651,85,87),
      low('tea',302,923,221,117),low('herbs',642,922,125,94),
      low('chest',1136,918,158,121),gate(1285,922,113),low('screen',1445,914,183,108),
      mid('candles',1616,633,126,112),low('boxes',679,103,116,71)
    ],
    flow:lap(manor,rafters,1,3,4,6,8),
    sites:[site('A',180,245,'Poutraison du grenier','Attic beams'),site('B',1285,1040,'Escalier des potions','Potion stairs')],
    paths:[
      path('rafters',57,...rafters),
      path('walls',55,[180,245],[74,349],[74,944],[170,1040],[1740,1040],[1740,245]),
      path('ridge',59,[74,540],[368,540],[368,238],[319,106]),
      path('wardrobe',57,[368,540],[663,540],[690,513],[690,300],[638,248]),
      path('landing',63,[663,540],[839,582],[1010,541],[980,511],[980,262],[979,110]),
      path('glass',56,[1010,541],[1317,541],[1317,244],[1352,112]),
      path('hall',58,[1317,541],[1526,541],[1526,317],[1650,244]),
      path('gallery',64,[1526,541],[1740,541]),
      path('triangle',74,[839,582],[510,802],[1162,802],[839,582]),
      path('book',56,[839,582],[839,799],[856,898],[856,1040]),
      path('western',60,[74,750],[393,750],[510,802],[510,1040]),
      path('elixirs',57,[663,540],[510,651],[510,802]),
      path('velvet',59,[1162,802],[1285,748],[1512,748],[1740,812]),
      path('chain',63,[1317,541],[1285,748],[1285,1040]),
      path('east',51,[1512,748],[1609,845],[1609,1040])
    ]
  };
}

function warehouse(){
  const gantry=[[180,245],[289,245],[289,129],[619,129],[619,253],[1078,253],[1078,123],[1388,123],[1528,263],[1651,263],[1740,174],[1740,245]];
  return {
    landmarks:[
      mid('truck',236,429,225,164),high('machine',511,417,178,164),
      high('tunnel',856,436,342,153),high('factory',1186,431,151,154),
      high('sign',1425,424,125,157),mid('crate',1642,433,134,144),
      low('tank',189,648,135,91),gate(327,647,112),low('box',453,654,111,94),
      mid('mallet',1564,645,171,122),mid('barrels',244,918,184,123),
      low('anvil',617,922,188,113),low('splat',1098,923,147,89),mid('spring',1451,917,169,112)
    ],
    flow:lap(studio,gantry,1,3,4,6,8),
    sites:[site('A',289,129,'Passerelle des machines','Machine catwalk'),site('B',1740,812,'Hangar des couleurs','Colour warehouse')],
    paths:[
      path('gantry',63,...gantry),
      path('entry',58,[180,245],[58,368],[58,1040],[1740,1040],[1740,245]),
      path('vault',59,[289,245],[396,324],[396,560],[327,560],[327,754],[58,754]),
      path('pressor',58,[619,253],[643,276],[643,560],[396,560]),
      path('tunnel',73,[643,560],[1069,560],[1069,262],[1078,253]),
      path('dream',73,[1069,560],[1174,593],[1336,531],[1336,275],[1388,123]),
      path('fork',61,[1336,531],[1440,552],[1540,552],[1540,263]),
      path('toys',60,[1540,552],[1740,552]),
      path('drag',88,[327,754],[578,754],[662,808],[982,808],[1100,738],[1353,738],[1467,812],[1740,812]),
      path('line',68,[856,560],[933,637],[933,719],[787,869],[787,1040]),
      path('lift',67,[643,560],[600,603],[578,754],[433,899],[433,1040]),
      path('rivet',57,[1174,593],[1100,738],[1295,898],[1295,1040]),
      path('press',63,[1440,552],[1440,642],[1353,738]),
      path('bounce',61,[1467,812],[1598,812],[1598,1040]),
      path('cart',54,[58,536],[146,536],[146,560],[327,560])
    ]
  };
}

const white='#fffcde', blue='#5ac9e6', ice='#ccf6ff', teal='#20736b', slate='#3d4562';
const red='#ca3441', wine='#73223b', jade='#4baf6c', lemon='#ffdd67', violet='#8352a6';
// Field, lowlight, walkway, inlay. Keep each field darker than its paths.
const paint={
  [holiday]:['#89afcf','#34618c','#bdeafb','#f6fcff'],
  [exam]:['#996343','#4a3041','#ca9164','#ffe4ad'],
  [yard]:['#82975c','#4d5941','#c4ab70','#eadca2'],
  [flat]:['#804a40','#462a3d','#ab6551','#f4be83'],
  [island]:['#4ba2b0','#374774','#e1b688','#fff1c8'],
  [school]:['#59393e','#2f2031','#8d3249','#daa457'],
  [manor]:['#48354a','#211931','#654579','#f3b75b'],
  [studio]:['#61727f','#2b2949','#8098a2','#f9d074']
};

function seed(n) {
  let bits=n;
  return ()=>((bits=Math.imul(bits,1664525)+1013904223>>>0)/4294967296);
}

function sparkle(c,x,y,size,color) {
  rect(c,x-size,y-1,size*2,3,color);
  rect(c,x-1,y-size,3,size*2,color);
  rect(c,x-2,y-2,5,5,white);
}

function planks(c,x,y,w,h,base,shade,row=21) {
  rect(c,x,y,w,h,shade);
  const roll=seed(402);
  for(let j=0;j<h;j+=row) {
    for(let i=0;i<w;){
      const size=Math.min(w-i,67+Math.floor(85*roll())),H=Math.min(row,h-j),X=x+i,Y=y+j;
      if(size>2&&H>2){
        rect(c,X,Y,size-2,H-2,base);
        rect(c,X,Y,size-2,H-2,roll()>.5?'#ffcd910d':'#40173816');
        rect(c,X,Y,size-2,2,'#ffd9a727');
        for(let l=0;l<3;l++)rect(c,X+size*.16,Y+5+roll()*(H-9),size*(.32+.41*roll()),1,'#481c3624');
        for(const z of [4,size-9])rect(c,X+z,Y+H/2-2,2,2,'#28193458');
      }
      i+=size;
    }
  }
}

function tile(c,x,y,w,h,col,trim,d=44) {
  floor(c,x,y,w,h,trim);
  for(let i=0;i<w;i+=d)for(let j=0;j<h;j+=d){
    const W=Math.min(w-i,d),H=Math.min(h-j,d);
    rect(c,x+i,y+j,W-2,H-2,col);
    rect(c,x+i+2,y+j,W-5,3,'#ffecbc33');
    if((i+j)%(2*d))rect(c,x+i,y+j,W-2,H-2,'#160d3114');
  }
}

function field(c,world) {
  const [col,dark]=paint[world],roll=seed(9303);
  const w=1855,h=1072;
  rect(c,17,10,w,h,col);
  if(world===holiday){
    for(let i=0;i<80;i++){
      const x=52+roll()*1760,y=40+roll()*990;
      glow(c,x,y,55+roll()*50,i%3?'#ccfcffa9':'#4b6db196');
    }
    for(let i=0;i<720;i++) {
      const x=32+roll()*1810,y=25+roll()*1030;
      line(c,[[x-7,y+3],[x+2,y-3],[x+9,y-3]],i%2?'#ceeeff78':'#42649355',2);
    }
  } else if(world===yard) {
    for(let i=0;i<130;i++) {
      glow(c,65+roll()*1750,70+roll()*930,60+roll()*56,i%3?'#abb64bbb':'#695836de');
    }
    for(let i=0;i<2600;i++) {
      const x=30+1810*roll(),y=21+1030*roll();
      line(c,[[x,y],[x+roll()*4,y-5]],i%2?'#4b5c3a9c':'#ccd76d9b',2);
      if(i%47===0)oval(c,x,y-6,3,3,cream);
    }
  } else if(world===island){
    for(let i=0;i<840;i++) {
      const x=24+1820*roll(),y=25+1030*roll();
      line(c,[[x-19,y],[x-8,y+3],[x+13,y-1]],i%2?'#a1f2de8a':'#2f6f9649',3);
    }
    const cliff=[[285,112],[562,87],[781,181],[986,183],[1203,101],[1499,63],[1684,133],[1740,229],
      [1582,312],[1556,537],[1352,563],[1370,735],[1216,866],[583,866],[344,756],[132,707],[100,360],[167,234]];
    for(const [color,width] of [[ice,43],['#508aa1',34],['#74617a',24],[cream,14]])poly(c,cliff,'#86b784',color,width);
    for(let i=0;i<52;i++)glow(c,384+roll()*830,265+roll()*493,72,i%2?'#50846999':'#f9ea7589');
    for(let x=360;x<1300;x+=39)rect(c,x,298,19,460,'#4a7c4521');
  } else if(world===studio) {
    tile(c,17,10,w,h,col,dark,90);
    for(let i=0;i<90;i++) {
      const x=59+i%20*90,y=38+Math.floor(i/20)*180;
      for(const d of [-27,27])rect(c,x+d,y,6,6,dark);
    }
    for(const y of [327,525,851]){
      rect(c,20,y,1829,8,dark);rect(c,20,y+4,1829,2,white);
    }
  } else {
    planks(c,17,10,w,h,col,dark,world===school?16:24);
    if(world===exam) {
      for(const x of [126,405,701,974,1331,1590])for(let y=62;y<1011;y+=37)rect(c,x,y,5,13,'#fff9daa0');
    }
    if(world===flat)tile(c,168,823,288,179,'#658583',ink,36);
    if(world===manor) {
      for(let x=38;x<1860;x+=204){
        rect(c,x,10,26,1072,'#26163075');
        rect(c,x+3,10,3,1072,'#c895634e');
        for(let y=37;y<1055;y+=93)rect(c,x+11,y,5,5,'#ffb46766');
      }
    }
  }
}

function roads(c,world,layout){
  const paths=layout.paths.filter(p=>!p.id.startsWith('outer-')||p.id==='outer-entrance'||p.id==='outer-market-road'||p.id.startsWith('outer-link-'));
  const [,edge,surface,trim]=paint[world];
  const rough=world===holiday||world===yard;
  c.lineCap=rough?'round':'square';
  c.lineJoin=rough?'round':'bevel';
  for(const [tint,delta] of [[edge+'96',12],[edge,7],[trim,4],[edge,-2],[surface,-6]]){
    for(const p of paths)line(c,p.points,tint,p.width+delta);
  }
  for(const {points,width,id} of paths) {
    const loop=id==='loop'&&world===island,rail=world===studio&&['line','tunnel','gantry'].includes(id);
    const iceTrack=world===holiday&&['fork','ice','sled'].includes(id);
    if(loop)line(c,points,'#586e87',width-9);
    const step=loop?52:rough?19:rail?12:world===island?13:world===manor?24:31;
    for(let n=1;n<points.length;n++){
      const [x,y]=points[n-1],[X,Y]=points[n],length=Math.hypot(X-x,Y-y),r=width/2-6;
      at(c,x,y,()=>{
        c.rotate(Math.atan2(Y-y,X-x));
        for(let i=step/2;i<length;i+=step) {
          if(loop)rect(c,i-14,-2,28,4,white);
          else if(rough) {
            if(iceTrack)for(const d of [-1,1]) {
              rect(c,i-10,d*r*.5,20,5,edge+'84');rect(c,i-10,d*r*.5+3,20,2,white);
            }
            else {
              const offset=r*.81*Math.sin(i);
              rect(c,i,offset,5,3,edge+'75');
              rect(c,i+4,offset+4,8,2,trim);
            }
          }else if(world===manor||world===school) {
            for(const sign of [-1,1]) {
              rect(c,i-2,sign*(r-5)-2,5,5,trim);
              line(c,[[i-6,sign*(r-7)],[i,sign*(r-12)],[i+6,sign*(r-7)]],trim+'84');
            }
          }else{
            rect(c,i,-r,rail?6:2,r*2,edge+(rail?'':'5a'));
            rect(c,i+2,-r,rail?3:2,r*2,trim+'5f');
          }
        }
        if(rail) for(const d of [-1,1]){
          rect(c,0,d*r*.64,length,7,ink);
          rect(c,0,d*r*.64,length,3,white);
        }
      });
    }
  }
}

function puddle(c,x,y,r,tint){
  at(c,x,y,()=>{
    const points=[];
    for(let i=0;i<48;i++){
      const a=i/48*TAU,s=r*(.71+.1*Math.sin(5*a)+.14*Math.sin(9*a));
      points.push([Math.cos(a)*s,Math.sin(a)*s*.63]);
    }
    poly(c,points,tint,ink,2);
    oval(c,-r*.25,-r*.17,r*.1,r*.04,white);
    for(let i=0;i<8;i++){
      oval(c,r*Math.cos(i*1.41),r*.57*Math.sin(i*1.41),3+i%5,3+i%3,tint,ink);
    }
  });
}

function crossing(c,world) {
  if(world===holiday){
    for(let j=0;j<7;j++){
      const y=520+12*j,w=108+12*j;
      floor(c,838-w/2,y,w,11,j%2?'#6caddc':'#9ed0ef','#38588d');
      rect(c,838-w/2,y,w,3,white);
    }
    for(const s of [-1,1])for(let i=0;i<8;i++){
      const x=838+s*(105+11*i),y=578+i*23;
      oval(c,x,y,13,7,'#5a91b7');oval(c,x,y-3,11,6,ice);
      rect(c,x-3,y-9,6,7,red);
    }
    for(const [x,y] of [[666,563],[872,731],[892,647],[1018,587],[525,771]])sparkle(c,x,y,10,white);
  } else if(world===exam){
    puddle(c,967,705,72,'#393674');
    at(c,861,623,()=>{
      c.rotate(-.43);
      floor(c,-81,-11,110,20,'#253254');floor(c,20,-11,12,20,gold);
      rect(c,-76,-8,94,5,ice);
      poly(c,[[34,-10],[58,-14],[99,0],[58,14],[34,10]],gold,ink,3);
      oval(c,58,0,4,4,ink);rect(c,59,-1,37,3,ink);
    });
    for(let i=0;i<11;i++)oval(c,966+14*i,709+28*Math.cos(.51*i),8-i*.44,5-i*.32,'#252459');
    for(let i=0;i<6;i++)at(c,541+123*i,776,()=>{
      c.rotate(.2*Math.cos(i));
      floor(c,-23,-10,46,26,cream,chestnut);
      for(let j=0;j<3;j++)rect(c,-18,-5+6*j,35-4*j,2,slate);
    });
  } else if(world===yard){
    const stripe='#feefbcac';
    line(c,[[592,570],[1155,570],[1242,826],[500,826],[592,570]],stripe,5);
    line(c,[[699,570],[674,630],[1021,630],[1011,570]],stripe,4);
    oval(c,848,822,153,86,null,stripe,5);
    rect(c,845,761,7,56,stripe);
    for(let i=0;i<27;i++) {
      const x=702+i*16,y=590+Math.sin(i*.731)*10+i*8;
      oval(c,x,y,9,4,'#653e326c');
    }
    ball(c,935,684,33);
  } else if(world===flat) {
    floor(c,628,576,420,206,teal);floor(c,635,583,406,192,'#337b80',gold);
    floor(c,646,593,384,172,'#254864','#73bbc1');
    for(let i=-1;i<2;i++)at(c,838,679,()=>{
      c.rotate(.53*i);oval(c,0,0,129,32,null,'#8bcfdb',4);
      oval(c,i?98:-99,20,8,8,lemon,ink);
    });
    oval(c,838,679,14,14,'#de7046',gold,4);
    for(const x of [663,1013])for(let y=608;y<770;y+=33)poly(c,[[x-6,y],[x,y-8],[x+6,y],[x,y+8]],gold);
  } else if(world===island){
    for(const x of [535,1160])for(let i=0;i<6;i++)rect(c,x,767+13*i,48,8,white);
    const walk=[[634,643],[779,643],[836,596],[900,643],[1063,643],[1063,709],[870,709],[842,748],[799,709],[634,709]];
    poly(c,walk,'#f0d7b1',slate,6);poly(c,walk,'#f0d7b1',cream,3);
    for(const [x,y] of [[691,677],[993,677]]) for(let i=0;i<8;i++){
      at(c,x,y,()=>{c.rotate(i*TAU/8);poly(c,[[0,-31],[9,0],[-9,0]],i%2?jade:teal,cream);});
    }
    oval(c,838,673,61,36,teal,slate,3);oval(c,838,673,55,31,blue,cream,3);
    for(let i=-2;i<=2;i++)rect(c,818+7*i,671+8*i,36,3,ice);
  } else if(world===school){
    const seal=[[665,606],[749,571],[911,571],[995,606],[995,730],[911,769],[749,769],[665,730]];
    poly(c,seal,'#703240',ink,15);poly(c,seal,'#703240',gold,6);
    for(let i=1;i<5;i++){
      const scale=1-i*.1;
      at(c,830,670,()=>poly(c,seal.map(([x,y])=>[x-830,y-670]),'#42263b',i%2?'#b98054':'#864456',4),scale);
    }
    for(const p of [
      [[693,598],[764,649],[806,638],[836,672],[875,653],[900,708],[980,748]],
      [[836,672],[803,700],[797,750],[753,785]],[[900,708],[925,686],[938,633],[982,587]]
    ]){
      line(c,p,ink,21);line(c,p,'#aa3538',11);line(c,p,'#ff8b3c',5);
    }
    glow(c,836,673,84,'#ff743484');
  } else if(world===manor) {
    for(const [x,y] of [[839,582],[553,783],[1116,783]]){
      oval(c,x,y,42,29,ink,gold,4);sparkle(c,x,y,14,lemon);
    }
    at(c,839,689,()=>{
      c.scale(1,.73);
      for(let i=0;i<3;i++){
        c.rotate(TAU/3);
        const ring=[[0,-113],[36,-46],[32,-10],[0,41],[-32,-10],[-36,-46],[0,-113]];
        line(c,ring,ink,17);line(c,ring,gold,10);line(c,ring,cream,4);
      }
      oval(c,0,0,74,74,null,cream,3);
    });
  } else {
    for(const [x,y,size,tone] of [[854,536,64,'#ffd82e'],[957,581,56,'#ff4752'],[1000,632,41,'#53e1e9'],[942,725,64,'#ae51ea'],[841,810,43,'#ff5932']])puddle(c,x,y,size,tone);
    for(const sign of [-1,1]) {
      const x=751+158*sign;
      for(let i=0;i<5;i++)line(c,[[x-5+i*19,658],[x+14+i*19,634]],gold,9);
    }
  }
}

function ground(c,room,layout) {
  drawBiomeGround(c,room,layout);
  c.save();
  c.translate(0,FOOT);
  c.beginPath();c.rect(17,10,1855,1072);c.clip();
  field(c,room.universe);
  roads(c,room.universe,layout);
  crossing(c,room.universe);
  for(const b of layout.landmarks) {
    if(b.id==='pass'||b.id.startsWith('outer-'))continue;
    oval(c,b.x+6,b.y+b.h*.34,b.w*.54,b.h*.26,'#150f2e55');
  }
  c.restore();
}

// Architectural pieces use a local baseline at y = 0. The sprite exporter
// and the live renderer can therefore share the same drawing functions.
function roof(c,x,y,w,h,tile,trim,hip=0) {
  const r=w/2;
  poly(c,[[x-r,y],[x-r*hip,y-h],[x+r*hip,y-h],[x+r,y]],tile,ink,4);
  for(let j=7;j<h;j+=8){
    const l=Math.max(0,r-4-r*(1-hip)*j/h);
    rect(c,x-l,y-j,l*2,3,'#2016375e');
  }
  line(c,[[x-r,y],[x-r*hip,y-h],[x+r*hip,y-h],[x+r,y]],trim,4);
  floor(c,x-r-1,y,w+2,6,trim);
}
function pillar(c,x,y,h,color=cream){
  floor(c,x-7,y-h,14,h,color);rect(c,x+2,y-h+1,4,h-1,'#6f3c4e6f');
  for(const yy of [y-h,y-7])floor(c,x-11,yy,22,7,color);
}
function casement(c,x,y,trim,lit=false) {
  for(const s of [-1,1]){
    floor(c,x+s*20-5,y-39,10,40,trim);
    for(let i=0;i<5;i++)rect(c,x+s*20-4,y-35+i*6,7,2,ink+'5e');
  }
  at(c,x,y,()=>windowPane(c,0,0,lit),1.25);
}
function entrance(c,x,y,w,h,color,trim) {
  floor(c,x-w/2-5,y-h-5,w+10,h+5,trim);
  floor(c,x-w/2,y-h,w,h,color);
  for(let i=0;i<2;i++)for(let j=0;j<2;j++){
    const sx=x-w/2+5+(w/2-1)*i, sy=y-h+5+(h/2-4)*j;
    rect(c,sx,sy,w/2-9,h/2-9,'#2d173353');rect(c,sx,sy,w/2-9,2,'#fff5b34d');
  }
  oval(c,x+w*.31,y-h*.39,4,4,gold,ink);
}
function stairs(c,x,y,width,n,col){
  for(let i=0;i<n;i++) {
    const w=width+8*i;
    floor(c,x-w/2,y-7*(n-i),w,7,col);
    rect(c,x-w/2,y-7*(n-i),w,2,white);
  }
}
function clapboard(c,w,h,tint) {
  floor(c,-w/2,-h,w,h,tint);
  for(let y=5-h;y<-1;y+=8) {
    rect(c,-w/2,y,w,2,'#54303b4d');
    rect(c,-w/2,y+2,w,1,'#fffbd553');
  }
}
function garage(c,w,h,tint,snowy) {
  const r=w/2;
  clapboard(c,w,h,tint);
  roof(c,0,-h,w+6,30,snowy?slate:'#85544a',snowy?ice:cream,.43);
  floor(c,-r+9,-h+16,w-18,h-20,snowy?cream:'#b8b898');
  for(let y=-h+40;y<-5;y+=11)rect(c,-r+10,y,w-20,3,'#6b4c56a5');
  for(let j=-2;j<3;j++)floor(c,j*(w-23)/5-12,-h+22,24,12,slate);
  rect(c,-10,-15,20,5,ink);
}
function wheel(c,x,y,r){
  oval(c,x,y,r,r,ink);
  oval(c,x,y,r*.65,r*.65,slate,cream);
  oval(c,x,y,r*.25,r*.25,cream,ink);
}
function wagon(c,b,tint,top) {
  const r=b.w/2-5;
  poly(c,[[-r,-16],[-r,-92],[8-r,-110],[r-59,-110],[r-28,-71],[r,-64],[r,-16]],tint,ink,4);
  floor(c,-r,-111,2*r-56,8,top);
  rect(c,-r,-60,2*r,10,top);
  const window=(r*2-42)/4;
  for(let i=0;i<3;i++) {
    const x=-r+12+i*window;
    floor(c,x,-94,window-8,25,'#4d7193');rect(c,x+3,-90,window-15,6,ice);
  }
  poly(c,[[r-50,-93],[r-34,-69],[r-50,-69]],ice);
  for(let i=0;i<4;i++)rect(c,r-19,-45+6*i,17,3,ink);
  floor(c,-r,-29,2*r,10,slate);
  floor(c,r-14,-61,15,12,lemon);
  for(const x of [-r*.63,r*.63])wheel(c,x,-22,22);
}
function crate(c,x,y,w,h,col=chestnut) {
  floor(c,x-w/2,y-h,w,h,col);
  for(let i=1;i<5;i++)rect(c,x-w/2,y-h*i/5,w,2,ink+'7e');
  for(const s of [-1,1]){
    line(c,[[x-s*(w/2-4),y-6],[x+s*(w/2-4),y-h+7]],ink,8);
    line(c,[[x-s*(w/2-4),y-6],[x+s*(w/2-4),y-h+7]],'#d59b63',5);
    floor(c,x+s*(w/2-6)-4,y-h,8,h,'#bd794f');
  }
}

function bulbs(c,x,y,w,count,drop=0) {
  const wire=[];
  for(let i=0;i<=count;i++)wire.push([x+w*i/count,y+drop*Math.abs(Math.sin(i*TAU/count))]);
  line(c,wire,ink,3);
  for(const [i,[u,v]] of wire.entries()) {
    const col=['#f64854','#ffd04f','#67eeb4',ice][i%4];
    glow(c,u,v+5,14,col+'9a');oval(c,u,v+5,4,6,col,ink,1);rect(c,u-1,v+2,2,3,white);
  }
}
function wreath(c,x,y,r) {
  oval(c,x,y,r,r,null,ink,10);
  for(let i=0;i<18;i++) {
    const a=TAU*i/18;
    oval(c,x+r*Math.cos(a),y+r*Math.sin(a),6,6,i%2?teal:jade);
    if(!(i%3))oval(c,x+r*Math.cos(a),y+r*Math.sin(a),3,3,red);
  }
  for(const s of [-1,1])poly(c,[[x,y-r],[x+s*13,y-r-6],[x+s*13,y-r+8]],red,ink,1);
}
function present(c,x,y,w,h,tint,ribbon){
  floor(c,x-w/2,y-h,w,h,tint);floor(c,x-w/2-3,y-h,w+6,9,tint);
  rect(c,x-w*.1,y-h,w*.2,h,ribbon);rect(c,x-w/2,y-h*.56,w,7,ribbon);
  for(const d of [-1,1])oval(c,x+d*8,y-h-7,7,6,null,ribbon,4);
}
function pine(c,b,dressed){
  const r=b.w/2-4,h=dressed?193:b.id==='pine'?114:141;
  floor(c,-11,-35,22,35,chestnut);
  for(let j=0;j<4;j++) {
    const w=r*(1-j*.16),y=-23-j*h*.21;
    const tips=[[-w,y],[-w*.33,y-h*.25],[0,y-h*.41],[w*.37,y-h*.25],[w,y],[w*.39,y-4],[0,y+6],[-w*.41,y-4]];
    poly(c,tips,j%2?'#307365':'#15535c',ink,3);
    line(c,tips.slice(4).concat([tips[0]]),ice,6);
    if(dressed)bulbs(c,-w*.75,y-16,w*1.5,Math.round(w*.12),6);
  }
  if(dressed){
    const yy=-21-h*1.04;
    glow(c,0,yy,34,'#ffd344bd');
    const star=[];
    for(let i=0;i<10;i++){
      const angle=TAU*i/10-Math.PI/2,d=i%2?9:21;
      star.push([d*Math.cos(angle),yy+d*Math.sin(angle)]);
    }
    poly(c,star,lemon,white,2);
    present(c,-r*.55,0,42,37,red,cream);present(c,12,0,48,33,slate,lemon);
  }
}
function winter(c,b){
  const r=b.w/2,id=b.id;
  if(id==='house'){
    for(const s of [-1,1]){
      stone(c,s*129-16,-207,32,62,wine,'#c45b42');
      floor(c,s*129-19,-217,38,12,white);
    }
    stone(c,-r,-154,b.w,151,'#803547','#b74e3c');
    roof(c,0,-156,b.w+10,46,slate,ice,.61);
    for(const x of [-81,0,81]){
      floor(c,x-17,-189,34,32,'#b87662');
      roof(c,x,-193,36,17,'#90534c',ice);
      windowPane(c,x,-154,true);
    }
    bulbs(c,-r,-151,b.w,24);
    for(const x of [-133,-69,0,69,133]) {
      casement(c,x,-97,teal,true);
      if(x)casement(c,x,-31,teal,true);
    }
    rect(c,-r,-16,b.w,13,'#e1ad96');
    entrance(c,0,-10,49,61,wine,white);
    for(const x of [-39,39])pillar(c,x,-4,69,white);
    roof(c,0,-80,98,27,cream,ice);
    wreath(c,0,-54,17);
    for(const x of [-67,67])wreath(c,x,-47,13);
    for(const s of [-1,1]) {
      for(let j=0;j<5;j++){
        const x=s*(76+j*19);
        oval(c,x,-11,15,11,teal,ink);oval(c,x,-18,14,6,white);
      }
    }
    stairs(c,0,1,87,3,'#94bfda');
  } else if(['fir','pine','tree'].includes(id))pine(c,b,id==='tree');
  else if(id==='garage'){garage(c,b.w-6,106,'#a75238',true);bulbs(c,-r,-91,b.w,13,8);}
  else if(id==='van')wagon(c,b,'#657585','#d9af67');
  else if(id==='gifts'||id==='parcels'){
    present(c,2,-45,r,53,id==='gifts'?jade:slate,gold);
    present(c,-r*.48,-2,r*.92,52,red,cream);
    present(c,r*.52,-1,r*.84,40,id==='gifts'?gold:teal,red);
  } else if(id==='bush'){
    for(const s of [-1,1])oval(c,s*16,-24,24,26,teal,ink);
    oval(c,0,-46,26,25,jade,ink);oval(c,0,-61,27,13,ice);bulbs(c,-37,-41,74,6,10);
  }else if(id==='train'){
    for(let i=0;i<3;i++){
      const x=-73+i*73;
      floor(c,x-33,-50,64,34,[red,jade,slate][i]);
      rect(c,x-28,-38,55,7,gold);
      for(const d of [-18,18])wheel(c,x+d,-14,12);
      if(i<2)present(c,x,-49,48,25,i?gold:jade,cream);
      else {
        floor(c,x-29,-92,34,43,red);floor(c,x-25,-84,26,24,ice);
        floor(c,x-34,-99,44,7,slate);floor(c,x+14,-74,12,24,ink);
        floor(c,x+10,-80,20,6,gold);
      }
    }
  }else if(id==='sled'){
    for(const y of [-7,-24])line(c,[[-r+9,y],[r-11,y],[r,y-11],[r-8,y-21]],red,7);
    for(const x of [-34,34])floor(c,x-3,-41,6,27,chestnut);
    for(let j=0;j<4;j++)floor(c,-r+10,-68+j*8,b.w-25,7,'#db9247');
    line(c,[[r-17,-39],[r+19,-68],[r+12,-80],[r-2,-72]],chestnut,3);
  }else{
    clapboard(c,b.w-10,87,id==='hut'?'#906460':'#d3916b');
    roof(c,0,-89,b.w,47,slate,ice);
    if(id==='hut') {
      floor(c,-r+12,-63,b.w-24,42,teal);bulbs(c,-r,-79,b.w,12,7);
      for(const x of [-42,4,43])present(c,x,-12,28,30,x?red:jade,gold);
    }else{
      entrance(c,0,-2,32,54,teal,cream);windowPane(c,-48,-34,true);windowPane(c,48,-34,true);
    }
  }
}

function paper(c,x,y,tint=white) {
  floor(c,x-18,y-13,36,27,tint);
  for(let i=-1;i<=1;i++)rect(c,x-12,y+6*i-1,24-i*3,2,slate);
}
function pencil(c,x,y,a,scale=1){
  at(c,x,y,()=>{
    c.rotate(a);
    floor(c,-5,-55,10,54,gold);
    poly(c,[[-5,-55],[0,-69],[5,-55]],cream);rect(c,-1,-70,3,6,ink);
    rect(c,-5,-7,10,7,red);
  },scale);
}
function clock(c,x,y,r) {
  oval(c,x,y,r,r,chestnut,ink,4);oval(c,x,y,r-7,r-7,cream,ink);
  for(let i=0;i<12;i++)at(c,x,y,()=>{c.rotate(i*TAU/12);rect(c,-2,10-r,4,i%3?5:12,ink);});
  line(c,[[x-r*.47,y-8],[x,y],[x+r*.15,y-r*.61]],ink,5);
  line(c,[[x,y],[x+r*.58,y+r*.44]],red,3);oval(c,x,y,4,4,ink);
}
function seat(c,x,y,w,tint) {
  for(const s of [-1,1])floor(c,x+s*(w/2-8)-3,y-65,6,65,slate);
  floor(c,x-w/2,y-81,w,31,tint);floor(c,x-w/2,y-40,w,15,tint);
  rect(c,x-w/2+4,y-77,w-8,4,cream);
}
function classroom(c,b){
  const r=b.w/2-4,id=b.id;
  if(id==='board'){
    for(const s of [-1,1]){
      floor(c,s*85-6,-135,12,133,chestnut);
      floor(c,s*85-25,-8,50,8,slate);
    }
    floor(c,-r,-174,2*r,134,'#bb7744');
    floor(c,8-r,-166,b.w-24,117,'#245644');
    line(c,[[-107,-139],[-97,-110],[-75,-153],[-9,-153]],white,3);
    for(let i=0;i<2;i++){
      const y=-134+i*18;
      line(c,[[-66,y-7],[-52,y+4]],white,3);line(c,[[-66,y+4],[-52,y-7]],white,3);
      rect(c,-43,y-4,17,2,white);
      if(!i)rect(c,-36,y-11,2,17,white);
      oval(c,-16,y-3,6,7,null,white,2);
    }
    line(c,[[25,-85],[25,-150],[103,-85],[25,-85]],ice,3);
    line(c,[[25,-98],[38,-98],[38,-85]],white,2);
    oval(c,75,-130,15,15,null,lemon,2);
    for(const [x,w] of [[-110,28],[-73,46],[-11,22],[21,49],[76,16]])rect(c,x,-66,w,3,white);
    floor(c,-r,-49,2*r,11,chestnut);
    floor(c,-87,-58,42,9,red);rect(c,62,-55,27,6,white);rect(c,93,-55,16,6,lemon);
  } else if(id==='clock'){
    floor(c,-r+9,-140,2*r-18,136,'#794138');
    floor(c,-33,-84,66,74,slate);rect(c,-3,-80,6,47,gold);oval(c,0,-31,16,16,gold,ink);
    clock(c,0,-150,r);
  } else if(id==='chair')seat(c,0,0,61,'#bf7347');
  else if(id==='bin'){
    poly(c,[[-r,-76],[r,-76],[r-6,-4],[6-r,-4]],slate);
    for(let i=-2;i<3;i++)oval(c,i*9,-71+Math.sin(i)*10,11,11,cream,ink);
    floor(c,-r,-65,2*r,9,'#959e9e');
  } else if(id==='envelopes'||id==='scripts'){
    for(let i=0;i<5;i++){
      const x=(i%2?6:-6),y=-36-i*11;
      floor(c,x-r+7,y,2*r-14,32,i%2?cream:white);
      line(c,[[x-r+8,y],[x,y+18],[x+r-8,y]],'#a56b44');
    }
    if(id==='envelopes')oval(c,-6,-58,8,8,red,ink);
    else rect(c,-17,-80,15,77,red);
  } else if(id==='rack'){
    for(const s of [-1,1])floor(c,s*(r-8)-5,-113,10,111,chestnut);
    floor(c,-r,-109,r*2,11,'#cc8950');
    for(let i=-1;i<2;i++) {
      const x=i*45;
      line(c,[[x,-105],[x,-85],[x-21,-73],[x+21,-73],[x,-85]],ink,3);
      poly(c,[[x-19,-75],[x,-70],[x+19,-75],[x+23,-16],[x-21,-16]],i?slate:teal);
      rect(c,x-1,-65,2,43,cream);
    }
  } else if(id==='pencils'){
    for(let i=-2;i<=2;i++)pencil(c,i*8,-29,i*.1,1.52);
    floor(c,-r+6,-71,2*r-12,69,slate);floor(c,-r,-75,r*2,9,teal);
    rect(c,14-r,-60,12,53,'#98c4d6');
  } else if(id==='bags'){
    for(const s of [-1,1]){
      const x=s*28;
      floor(c,x-11,-68,22,25,chestnut);
      floor(c,x-26,-54,52,54,s<0?teal:slate);
      floor(c,x-23,-41,46,18,'#875647');
      floor(c,x-5,-31,10,13,gold);
    }
  } else {
    seat(c,0,-34,r,teal);
    for(const s of [-1,1])floor(c,s*(r-14)-5,-59,10,58,chestnut);
    floor(c,-r,-84,2*r,53,'#d58d54');
    floor(c,-r,-45,2*r,15,'#875444');
    paper(c,0,-64);
    if(id==='papers')for(const s of [-1,1])paper(c,51*s,-65,cream);
    else if(id==='seat')paper(c,49,-73,ice);
    else if(id==='ink'){
      floor(c,38,-96,33,45,slate);floor(c,33,-99,43,8,blue);
      oval(c,-41,-68,17,11,'#3b3062');pencil(c,47,-94,.31);
    }else if(id==='desk')for(let i=0;i<4;i++)pencil(c,36+i*11,-54,.12,.43);
    else oval(c,44,-62,13,11,red,ink);
  }
}

function ball(c,x,y,r) {
  oval(c,x,y,r,r,'#edd5a1',ink,3);
  const sides=[];
  for(let i=0;i<5;i++){
    const a=TAU*i/5;
    sides.push([x+r*.34*Math.sin(a),y-r*.34*Math.cos(a)]);
    at(c,x,y,()=>{
      c.rotate(a);
      poly(c,[[-r*.37,-r*.87],[0,-r],[r*.37,-r*.87],[r*.23,-r*.65],[-r*.23,-r*.65]],slate);
      rect(c,-1,-r*.75,3,r*.53,ink);
    });
  }
  poly(c,sides,slate);
}
function bikes(c,b){
  const r=b.w/2-36;
  for(const s of [-1,1]){
    oval(c,s*r,-30,30,30,null,ink,6);
    for(let i=0;i<8;i++)at(c,s*r,-30,()=>{c.rotate(i*TAU/8);rect(c,-1,-28,2,28,slate);});
  }
  const p=[[-r,-30],[-23,-73],[r*.61,-78],[r,-30],[r*.55,-98]];
  for(const [color,width] of [[ink,10],[red,6]]) {
    line(c,p,color,width);line(c,[[-r,-30],[0,-30],[-24,-83]],color,width);line(c,[[0,-30],[r*.61,-78]],color,width);
  }
  for(const [x,y] of [[-25,-86],[r*.54,-98]])floor(c,x-13,y-4,26,8,teal);
  oval(c,0,-30,10,10,slate,ink);
}
function garden(c,b) {
  const id=b.id,r=b.w/2;
  if(id==='ranch'){
    clapboard(c,2*r-12,112,'#dbc191');
    rect(c,-r+6,-21,2*r-12,21,'#ad7458');
    stone(c,73,-151,37,96,'#914133','#bb6845');
    floor(c,68,-161,47,10,slate);
    roof(c,0,-113,b.w,36,'#885340','#eca76e',.27);
    roof(c,-69,-104,182,32,'#af6542',cream);
    entrance(c,-49,-4,40,61,'#926545',cream);
    for(const x of [36,91,-110])casement(c,x,-35,'#668b75');
    floor(c,8,-86,117,6,teal);
    for(let j=0;j<3;j++)line(c,[[97,-66+j*7],[96,-50+j*7]],cream,4);
    for(let i=0;i<6;i++)oval(c,111+6*i,-10,11,8,i%2?jade:teal,ink);
    stairs(c,-49,0,45,2,'#ac8c76');
    // Wayward football on the gutter.
    ball(c,-107,-132,18);
    line(c,[[40,-142],[40,-193],[9,-187],[74,-201]],ink,5);
    for(const x of [19,35,52,68])line(c,[[x,-203],[x+9,-180]],ink,4);
  }else if(id==='workshop'){
    garage(c,b.w-6,106,'#bfaa87',false);
    floor(c,-28,-99,56,41,'#ebe2ba');floor(c,-13,-82,26,17,red);
    for(let i=-1;i<=1;i++)line(c,[[i*17,-69],[i*9,-45],[-i*17,-69]],cream);
    floor(c,-22,-71,44,6,red);
  }else if(id==='washing'){
    for(const s of [-1,1])floor(c,s*(r-8)-4,-142,8,142,'#aa8a6b');
    for(let j=0;j<2;j++){
      const y=-126+j*63;
      line(c,[[6-r,y],[0,y+11],[r-6,y]],ink,4);
      for(let i=-1;i<=1;i++){
        const x=i*56,t=y+11-8*Math.abs(i);
        const col=[ice,red,lemon,blue,cream,jade][i+1+j*3];
        if(!j)poly(c,[[x-15,t],[x+15,t],[x+26,t+11],[x+17,t+22],[x+14,t+17],[x+14,t+46],[x-14,t+46],[x-14,t+17],[x-20,t+21],[x-27,t+10]],col);
        else for(const s of [-1,1])poly(c,[[x+2*s,t],[x+17*s,t],[x+17*s,t+26],[x+24*s,t+29],[x+23*s,t+39],[x+3*s,t+39]],col);
        for(const s of [-1,1])rect(c,x+s*11,t-6,5,12,'#cc9153');
      }
    }
  }else if(id==='camper')wagon(c,b,'#f1d599',teal);
  else if(id==='ash'){
    poly(c,[[-29,-4],[-11,-48],[-35,-118],[29,-118],[15,-52],[33,-3]],chestnut);
    for(let i=0;i<12;i++){
      const x=Math.sin(i*1.72)*42,y=-153+Math.cos(i*1.91)*32;
      oval(c,x,y,32,31,[teal,'#50954e','#85af4a'][i%3],ink);
      oval(c,x-11,y-13,12,7,'#abbe58');
    }
    for(const x of [23,50])line(c,[[x,-131],[x,-50]],cream,3);
    oval(c,36,-39,23,25,null,ink,10);
  }else if(id==='pool'){
    oval(c,0,-35,r-2,33,'#318aa5',ink,4);
    for(const y of [-51,-69,-83])oval(c,0,y,r,34,y===-69?lemon:red,ink,3);
    oval(c,0,-81,r-12,25,blue,ink);ball(c,-22,-92,17);rect(c,15,-78,37,5,ice);
  }else if(id==='tyres'){
    for(let i=0;i<3;i++) {
      const x=i%2?-4:4,y=-21-i*24;
      oval(c,x,y,r-4,18,slate,ink,4);oval(c,x,y-5,r*.5,9,ink);
    }
  }else if(id==='bike')bikes(c,b);
  else if(id==='cooler'){
    floor(c,-r,-60,2*r,59,red);floor(c,-r-3,-74,2*r+6,21,cream);
    for(let i=0;i<5;i++)floor(c,i*27-66,-97,22,23,i%2?slate:teal);
    floor(c,-36,-46,72,16,white);
  }else if(id==='goalmouth'){
    floor(c,-r,-98,2*r,94,'#608057a9');
    for(let i=0;i<10;i++)rect(c,-r+i*r*.21,-97,2,94,white);
    for(let i=0;i<6;i++)rect(c,-r,-95+i*15,2*r,2,white);
    line(c,[[-r,-1],[-r,-98],[r,-98],[r,-1]],ink,12);
    line(c,[[-r,-1],[-r,-98],[r,-98],[r,-1]],cream,7);
    ball(c,37,-20,19);
  }else if(id==='tubs') {
    for(const s of [-1,1]) {
      const x=s*34;
      floor(c,x-27,-96,54,94,s<0?teal:slate);floor(c,x-31,-102,62,14,ink);
      for(let i=0;i<4;i++)rect(c,x-20+i*11,-79,5,63,ice+'6c');
    }
  }else if(id==='fence'){
    floor(c,-r,-80,2*r,11,chestnut);floor(c,-r,-37,2*r,11,chestnut);
    for(let i=-3;i<4;i++)if(i!==2)at(c,i*18,-2,()=>{
      c.rotate(i===1?.15:i/36);
      poly(c,[[-7,0],[-7,-87],[0,-98],[8,-87],[8,0]],'#c88452');
    });
  }else{
    crate(c,-37,-2,70,53);crate(c,33,-7,68,61);crate(c,10,-67,66,35,'#926251');
  }
}

function books(c,x,y,n,h,lit=false) {
  const colors=lit?['#5984a0','#ec7037','#da3936',gold,jade,violet]:['#7c5546',wine,teal,'#97673e','#75527a',slate];
  for(let i=0;i<n;i++){
    const X=x+i*10,H=h-i*3%13;
    rect(c,X,y-H,9,H,colors[(i+Math.abs(Math.floor(y)))%6]);
    rect(c,X+1,y-H+4,7,3,lit?white:gold);rect(c,X,y-5,8,2,cream);
  }
}
function shelves(c,b,bright=false) {
  const r=b.w/2-3,h=bright?183:176;
  floor(c,-r,-h,2*r,h-4,bright?'#955642':'#774233');
  floor(c,9-r,7-h,2*r-18,h-20,ink);
  for(let j=0;j<4;j++){
    const y=-17-j*39;
    books(c,12-r,y,Math.floor((2*r-20)/10),35,bright);
    floor(c,6-r,y,2*r-12,6,'#a46c48');
  }
  floor(c,-r-3,-h-8,2*r+6,13,'#c28754');
  if(bright) {
    for(let i=0;i<5;i++)oval(c,-38+19*i,-h-22,9,9,i%2?lemon:blue,ink);
  }else {
    for(const x of [-r+2,r-2])pillar(c,x,-8,h,'#cb9556');
  }
}
function board(c,b) {
  const r=b.w/2;
  for(const d of [-1,1]){
    floor(c,r*d*.6-5,-60,10,56,slate);floor(c,r*d*.6-22,-10,44,9,ink);
  }
  floor(c,-r,-167,2*r,124,slate);
  floor(c,-r+6,-161,2*r-12,111,'#e1eadf');
  // Axes, a wave and hand-drawn annotations, independent of system fonts.
  const wave=[];
  for(let i=0;i<91;i++)wave.push([i-72,-119-18*Math.sin(i*.155)]);
  line(c,[[-75,-119],[20,-119]],slate);line(c,[[-33,-145],[-33,-96]],slate);
  line(c,wave,teal,3);
  for(let i=0;i<3;i++)at(c,50,-119,()=>{
    c.rotate(i*TAU/6);oval(c,0,0,27,9,null,red,2);
  });
  line(c,[[-70,-87],[-50,-87],[-64,-75],[-49,-62],[-70,-62]],ink,3);
  for(let i=0;i<2;i++)rect(c,-35,-78+6*i,17,2,red);
  line(c,[[-2,-82],[10,-64],[28,-86],[70,-86]],slate,3);
  for(let i=0;i<3;i++)rect(c,31+14*i,-79,9,4,teal);
  floor(c,35,-52,26,6,red);
}
function den(c,b){
  const r=b.w/2-4,id=b.id;
  if(id==='shelf')shelves(c,b,true);
  else if(id==='equations')board(c,b);
  else if(id==='sofa'){
    for(const s of [-1,1])floor(c,s*(r-27)-6,-25,12,25,chestnut);
    floor(c,-r,-132,r*2,117,'#713e33');
    for(let i=-1;i<2;i++){
      const x=i*83;
      poly(c,[[x-41,-62],[x-41,-123],[x-32,-138],[x+33,-138],[x+40,-123],[x+40,-62]],'#a56848',ink,4);
      line(c,[[x-37,-71],[x-34,-124],[x+32,-124]],'#e09f5b',3);
      floor(c,x-41,-60,82,33,'#c27c4a');
      rect(c,x-40,-54,79,6,'#e89c53');
      rect(c,x-40,-35,79,8,'#89503e');
    }
    for(const s of [-1,1]){
      const x=(r-9)*s;
      floor(c,x-14,-83,28,61,'#9b573d');
      oval(c,x,-83,18,14,'#dc8448',ink,3);
      at(c,87*s,-90,()=>{
        c.rotate(s*.23);
        floor(c,-26,-28,52,57,s>0?red:teal);
        for(let i=-1;i<=1;i++)rect(c,-26,i*14,52,6,s>0?gold:ice);
        rect(c,-3,-28,5,54,s>0?cream:lemon);
      });
    }
    floor(c,-r,-26,2*r,14,'#65332c');
    // Reading lamp over the reserved cushion.
    floor(c,-r+6,-193,7,100,'#b97648');
    poly(c,[[6-r,-211],[24-r,-211],[44-r,-164],[-15-r,-164]],lemon,ink,4);
    glow(c,15-r,-165,45,'#ffd44e96');
  } else if(id==='lens'){
    for(const x of [-r+4,0,r-4])line(c,[[0,-96],[x,-5]],ink,11);
    for(const x of [-r+4,0,r-4])line(c,[[0,-96],[x,-5]],'#b9804c',5);
    at(c,0,-115,()=>{
      c.rotate(.57);
      floor(c,-74,-22,116,44,ice);floor(c,-82,-27,25,54,slate);
      floor(c,41,-14,32,28,slate);floor(c,69,-8,15,16,ink);
      for(const x of [-32,4])floor(c,x,-25,11,50,teal);
    });
    oval(c,0,-86,16,16,gold,ink);
  }else if(id==='lift'){
    floor(c,-r,-161,2*r,157,slate);
    for(const d of [-1,1])floor(c,r*d*.46-r*.41,-138,r*.82,134,'#87837f');
    floor(c,-14,-177,28,16,ink);rect(c,-8,-172,16,6,red);
    for(const s of [-1,1])at(c,0,-85,()=>{
      c.rotate(s*.65);
      floor(c,-r-5,-9,b.w+2,18,'#ffb62e');
      for(let i=-4;i<5;i++)line(c,[[i*12-4,7],[i*12+4,-7]],ink,5);
    });
  }else if(id==='door'){
    entrance(c,0,-1,b.w-24,149,'#955639','#ecbf79');
    floor(c,-27,-112,54,34,slate);
    line(c,[[-16,-105],[-16,-95],[-6,-95],[-6,-105],[-6,-83]],gold,3);
    line(c,[[4,-84],[11,-106],[19,-84]],gold,3);rect(c,8,-94,8,3,gold);
    oval(c,0,-69,4,4,ink,gold);
  }else if(id==='stairs'){
    stairs(c,0,-2,71,16,'#a57a55');
    for(const s of [-1,1])line(c,[[s*34,-129],[s*73,-11]],slate,7);
  }else if(id==='mail'){
    floor(c,-r,-119,2*r,113,'#9c724d');
    for(let i=0;i<2;i++)for(let j=0;j<4;j++){
      const x=6-r+i*46,y=-109+j*25;
      floor(c,x,y,38,19,slate);rect(c,x+3,y+3,22,6,cream);
      oval(c,x+31,y+10,3,3,gold);
    }
  }else if(id==='kitchen'){
    floor(c,-r,-91,r*2,89,'#aaa275');
    for(let i=0;i<4;i++){
      const x=7-r+i*57;
      floor(c,x,-70,50,64,'#ac6b45');rect(c,x+15,-63,20,5,cream);
    }
    floor(c,-r-6,-90,2*r+12,14,teal);
    for(let i=0;i<3;i++)floor(c,39+i*21,-121,17,28,[ice,gold,red][i]);
    floor(c,-r+9,-144,92,53,'#959e9f');floor(c,-r+15,-138,58,40,ink);
    rect(c,-r+81,-133,14,13,jade);
  }else if(id==='television'){
    floor(c,-r,-68,2*r,66,'#7c4934');
    floor(c,-r+23,-137,2*r-46,99,slate);
    floor(c,-r+31,-131,2*r-62,82,'#1c344b');
    poly(c,[[31-r,-130],[83-r,-130],[38-r,-51],[31-r,-51]],'#497594');
    rect(c,-28,-25,55,6,ink);rect(c,r-28,-25,9,6,jade);
  }else if(id==='mugs'){
    for(let i=-1;i<2;i++){
      oval(c,i*36+14,-26,9,11,null,ink,4);
      floor(c,i*36-14,-42,27,38,[red,teal,blue][i+1]);oval(c,i*36,-42,14,7,chestnut,cream);
    }
  }else if(id==='cushions'){
    for(let i=-1;i<2;i++)at(c,i*58,-41,()=>{
      c.rotate(i*.2);floor(c,-31,-32,62,67,[gold,teal,wine][i+1]);rect(c,-29,-6,57,15,cream);
    });
  }else {
    floor(c,-r,-57,2*r,56,chestnut);
    if(id==='comics')books(c,6-r,-56,14,56,true);
    else for(let j=0;j<4;j++){
      floor(c,-60+j*4,-68-j*16,122,15,[blue,jade,red,gold][j]);rect(c,-47,-63-j*16,63,4,cream);
    }
  }
}

function rail(c,x,y,w,color){
  for(let i=0;i<9;i++)floor(c,x-w/2+w*i/8-3,y-38,6,38,color);
  for(const yy of [-41,-8])floor(c,x-w/2-5,y+yy,w+10,7,color);
}
function seafront(c,b){
  const r=b.w/2-4,id=b.id;
  if(id==='bank'){
    clapboard(c,r*2,139,'#f1cb98');
    roof(c,0,-147,r*2+10,63,'#fedb98',white);
    for(let i=-2;i<3;i++)if(i)windowPane(c,i*43,-75,false);
    for(let i=0;i<6;i++)pillar(c,-108+i*43,-26,112,white);
    entrance(c,0,-24,24,64,teal,cream);
    clock(c,0,-167,29);
    rect(c,-r,-118,r*2,6,white);
    stairs(c,0,1,r*2-18,4,'#c6866d');
  } else if(id==='diner'||id==='cottage'){
    clapboard(c,b.w-12,112,id==='diner'?'#ff8b67':'#67cdbc');
    roof(c,0,-112,b.w,37,id==='diner'?teal:'#cc6048',white,.35);
    entrance(c,0,-9,34,69,id==='diner'?teal:red,white);stairs(c,0,-1,50,2,cream);
    for(const s of [-1,1])casement(c,s*61,-41,teal);
    if(id==='diner')for(let i=0;i<14;i++){
      const x=-r+i*r/7,tint=i%2?white:red;
      rect(c,x,-109,r/7+1,23,tint);oval(c,x+r/14,-86,r/14,7,tint,ink);
    }
    else for(const s of [-1,1]){pillar(c,s*91,-8,104);rail(c,s*61,-7,57,white);}
  } else if(id==='light'||id==='tower'){
    if(id==='light'){
      poly(c,[[-r,0],[-r*.49,-166],[r*.49,-166],[r,0]],white,ink,4);
      for(let j=0;j<3;j++){
        const w=r-6-j*8,y=-27-j*50;
        poly(c,[[-w,y],[3-w,y-24],[w-3,y-24],[w,y]],red,ink);
      }
    }else{
      clapboard(c,117,166,'#82cbd9');
      clock(c,0,-103,43);rail(c,0,-54,108,white);
    }
    entrance(c,0,-2,20,36,teal,white);
    floor(c,-r*.78,-172,r*1.56,13,slate);
    floor(c,-r*.48,-209,.96*r,36,lemon);
    for(const s of [-1,1])rect(c,s*r*.23,-209,4,36,ink);
    roof(c,0,-214,r*1.3,36,red,cream);
    if(id==='light')glow(c,0,-192,57,'#ffec88c9');
  } else if(id==='boat'||id==='skiff'){
    floor(c,-4,-153,8,121,chestnut);
    poly(c,[[-9,-148],[-9,-43],[8-r,-43]],white,ink,3);
    poly(c,[[8,-123],[r-9,-43],[8,-43]],id==='boat'?red:lemon,ink,3);
    poly(c,[[-r,-35],[r,-35],[r-28,-5],[27-r,-5]],teal,ink,4);
    rect(c,-r,-35,2*r,8,white);
    for(let x=33-r;x<r-20;x+=26)oval(c,x,-18,5,5,cream,ink);
  } else if(id==='buoy'){
    floor(c,-9,-124,18,119,red);floor(c,-9,-94,18,23,white);
    oval(c,0,-32,37,29,null,ink,16);oval(c,0,-32,37,29,null,red,11);
    for(const s of [-1,1])rect(c,34*s-5,-40,11,16,white);
  } else if(id==='rail')rail(c,0,-3,b.w-12,white);
  else if(id==='lightbox'){
    at(c,0,-49,()=>{
      c.rotate(-.43);
      floor(c,-r,-33,2*r-26,65,slate);
      for(let i=0;i<6;i++)rect(c,-r+6+i*10,-24,5,46,ink);
      oval(c,r-22,0,24,46,ink);oval(c,r-20,0,18,38,lemon,ice,3);
      glow(c,r-17,0,50,'#fff6a1a1');
    });
    line(c,[[-38,-28],[-70,-15],[-61,-8],[-46,-9],[-30,-14],[17,-3]],ink,5);
  } else if(id==='beach'){
    floor(c,-5,-130,9,130,chestnut);
    for(let i=-3;i<4;i++){
      const x=i*18;
      poly(c,[[0,-138],[x+10,-80],[x-10,-80]],i%2?red:cream);
      oval(c,x,-80,10,7,i%2?red:cream,ink);
    }
    floor(c,-r+6,-31,47,25,teal);rect(c,-r+6,-31,47,8,cream);
  } else {
    for(const x of [-r+14,r-14])pillar(c,x,-7,87,white);
    roof(c,0,-102,b.w+6,53,id==='gazebo'?teal:red,cream);
    if(id==='gazebo')rail(c,0,-6,111,cream);
    else {
      floor(c,7-r,-52,2*r-14,50,teal);
      for(let x=-42;x<50;x+=30)paper(c,x,-61);
    }
  }
}

function rosette(c,x,y,r){
  oval(c,x,y,r,r,'#312a5a',ink,4);
  for(let i=0;i<12;i++){
    at(c,x,y,()=>{
      c.rotate(i*TAU/12);
      poly(c,[[0,-r+5],[r*.22,-r*.61],[0,-r*.23],[-r*.22,-r*.61]],i%2?blue:'#c16bae',gold);
    });
  }
  oval(c,x,y,r*.2,r*.2,lemon,gold,2);sparkle(c,x,y,r*.19,white);
}
function codex(c,x,y,w){
  at(c,x,y,()=>{
    for(const s of [-1,1]){
      poly(c,[[0,-19],[54*s,-35],[75*s,-27],[75*s,27],[0,38]],teal,ink,5);
      for(let i=0;i<3;i++) {
        const d=i*4;
        poly(c,[[0,-11-d],[47*s,-24-d],[67*s,-17-d],[67*s,19-d],[48*s,15-d],[0,28-d]],cream,chestnut,2);
      }
      for(let i=0;i<4;i++)line(c,[[s*11,-15+i*7],[s*45,-25+i*7],[s*58,-22+i*7]],i?chestnut:red,2);
    }
    line(c,[[0,-22],[0,20],[-11,43]],red,5);
  },w/150);
}
function candle(c,x,y,h) {
  floor(c,x-6,y-h,12,h,cream);
  rect(c,x-5,y-h+5,3,h-6,'#cc854f');
  glow(c,x,y-h-8,20,'#ffc540a8');
  poly(c,[[x-5,y-h-6],[x+2,y-h-21],[x+6,y-h-6],[x,y-h]],gold,white);
}
function archive(c,b){
  const id=b.id,r=b.w/2-5;
  if(id==='window'){
    stone(c,-r,-165,2*r,154,'#6d3239','#985849');
    for(let i=-2;i<=2;i++){
      const x=i*56;
      poly(c,[[x-22,-52],[x-22,-141],[x,-167],[x+22,-141],[x+22,-52]],'#287087',ink,4);
      for(let j=-1;j<2;j++) {
        rect(c,x-2,-143,4,90,ink);
        line(c,[[x-22,-102+j*28],[x,-121+j*28],[x+22,-102+j*28]],gold);
      }
    }
    for(const s of [-1,1])pillar(c,s*(r-5),-15,166,'#edc07c');
    roof(c,0,-173,b.w,50,wine,gold,.17);
    rosette(c,0,-146,53);
    rail(c,0,-36,b.w-25,'#c28a49');
    stairs(c,0,0,183,5,'#8e4834');
    codex(c,0,-69,95);
    for(const x of [-82,82])candle(c,x,-38,42);
  } else if(id==='folklore'||id==='archives')shelves(c,b);
  else if(id==='locker'){
    for(let i=-1;i<2;i++){
      const x=i*45;
      floor(c,x-21,-145,42,144,i?teal:'#417d7d');
      for(let j=0;j<4;j++)rect(c,x-13,-136+6*j,27,3,ink);
      floor(c,x-13,-84,6,20,slate);rect(c,x-9,-98,21,6,cream);
    }
  } else if(id==='cage'){
    floor(c,-r,-166,2*r,160,slate);
    for(let i=-4;i<=4;i++)floor(c,i*15-4,-161,8,155,'#919cad');
    for(const y of [-150,-30])floor(c,-r-5,y,2*r+10,7,'#8797ad');
    floor(c,-18,-90,36,30,gold);oval(c,0,-75,6,6,ink);
  } else if(id==='globe'){
    floor(c,-8,-65,16,56,chestnut);floor(c,-35,-10,70,10,chestnut);
    oval(c,0,-79,r,r,slate,gold,4);
    for(let j=-1;j<2;j++)oval(c,0,-79,r*(.53+j*.25),r,null,'#91baa9',2);
    poly(c,[[-r*.66,-92],[-8,-105],[2,-93],[-7,-87],[11,-75],[-13,-49]],jade);
    line(c,[[-25,-132],[24,-27]],gold,3);
  } else if(id==='case'||id==='chest'){
    crate(c,0,-4,2*r,67,'#692b37');
    for(const x of [-r*.59,r*.59])floor(c,x-6,-72,12,71,gold);
    floor(c,-13,-50,26,21,slate);
    if(id==='case')for(const s of [-1,1])line(c,[[s*54,-71],[-s*41,-118]],cream,6);
  } else if(id==='graphs'){
    floor(c,-r,-129,r*2,125,chestnut);
    paper(c,0,-101);paper(c,26,-67,ice);paper(c,-30,-57);
    line(c,[[2,-103],[-27,-57],[26,-63],[2,-103]],red,3);
  } else{
    for(const s of [-1,1])pillar(c,s*(r-16),-3,63,'#b2744b');
    floor(c,-r,-83,r*2,36,'#a8613e');
    floor(c,-r-4,-53,2*r+8,15,'#65302d');
    if(id==='study'){
      codex(c,0,-86,115);
      for(const x of [-91,91])candle(c,x,-67,44);
    }else if(id==='news'){
      for(const x of [-64,-21,22,65])paper(c,x,-67);
      for(const x of [-43,11])paper(c,x,-92,cream);
    }else if(id==='record')for(let j=0;j<4;j++)floor(c,-28+j*4,-83-j*12,68,11,j%2?teal:wine);
    else for(const x of [-31,0,31]){
      floor(c,x-10,-119,20,52,cream);
      oval(c,x,-120,10,7,chestnut,gold);rect(c,x-9,-90,18,6,red);
    }
  }
}

function houseOfMagic(c,b){
  const id=b.id,r=b.w/2-4;
  if(id==='queen'){
    clapboard(c,2*r,147,'#bc606c');
    roof(c,0,-151,b.w,53,wine,cream,.28);
    roof(c,29,-149,112,82,wine,cream);
    for(const x of [-13,27,68])windowPane(c,x,-94,true);
    rosette(c,28,-172,21);
    entrance(c,24,-14,44,55,'#267265',cream);
    roof(c,27,-80,131,25,wine,cream);
    for(const x of [-29,82])pillar(c,x,-16,62);
    stairs(c,27,0,75,3,'#c28576');
    // Polygonal bay with a tall, sharply tapered turret over the parlour.
    const a=38-r;
    floor(c,a-43,-158,86,151,'#d68989');
    for(const x of [a-36,a+36])pillar(c,x,-8,152,cream);
    for(const y of [-38,-116])for(const x of [a-18,a+18])windowPane(c,x,y,true);
    for(const y of [-84,-160])floor(c,a-48,y,96,7,cream);
    roof(c,a,-163,105,82,slate,cream);
    rect(c,a-2,-262,4,19,gold);oval(c,a,-263,4,4,gold);
  }else if(id==='grimoire'){
    floor(c,-65,-24,130,21,'#8f5446');
    pillar(c,0,-23,76,'#ad7049');
    for(const s of [-1,1])candle(c,s*83,-12,s>0?66:50);
    glow(c,0,-113,110,'#72ffcc88');
    codex(c,0,-117,187);
    for(let i=0;i<3;i++)at(c,0,-68,()=>{c.rotate(i*TAU/3);oval(c,0,-9,5,11,teal,gold,2);});
  }else if(id==='rose'){
    clapboard(c,r*2,149,'#864e52');
    roof(c,0,-152,b.w,68,'#39243e','#d6a467');
    rosette(c,0,-112,82);rail(c,0,-3,r*2-6,'#df9d61');
  }else if(id==='mirror'){
    for(const s of [-1,1])pillar(c,s*47,-5,90,'#ac793e');
    oval(c,0,-93,r,89,teal,ink,5);
    oval(c,0,-93,r-6,81,'#7fa9bf',gold,5);
    line(c,[[-37,-85],[12,-151]],ice,9);line(c,[[-29,-57],[26,-133]],ice,5);
    for(const y of [-174,-12])oval(c,0,y,14,9,violet,gold);
  }else if(id==='stairs'){
    stairs(c,0,-3,52,18,'#8e4d3e');
    for(const s of [-1,1])line(c,[[s*29,-164],[s*62,-46],[s*62,-5]],gold,6);
  }else if(id==='cauldron'){
    for(const s of [-1,1])floor(c,s*46-6,-31,12,29,slate);
    oval(c,0,-62,r-5,53,slate,ink,5);oval(c,0,-88,r,24,ink);
    oval(c,0,-86,r-7,17,'#5bf8b5',teal,3);
    for(const x of [-47,-30,39,55])oval(c,x,-99+13*Math.cos(x),5,6,ice,teal);
    rect(c,38,-149,8,64,chestnut);glow(c,0,-86,62,'#55ffb4a1');
  }else if(id==='candles'){
    for(let i=-2;i<=2;i++)candle(c,24*i,-3,53+(2-Math.abs(i))*25);
  }else if(id==='screen'){
    for(let i=-1;i<=1;i++){
      const x=58*i;
      floor(c,x-28,-131,56,126,wine);
      floor(c,x-21,-122,42,110,violet,gold);
      rosette(c,x,-88,19);sparkle(c,x,-36,10,cream);
    }
  }else if(id==='jars'||id==='tea'){
    floor(c,-r,-46,2*r,41,chestnut);
    for(let i=-1;i<2;i++) {
      const x=i*r*.66;
      floor(c,x-6,-91,12,42,gold);
      oval(c,x,-61,13,18,[blue,red,jade][i+1],ink);
      rect(c,x-7,-69,5,11,ice);
    }
    if(id==='tea')codex(c,0,-39,78);
  }else if(id==='herbs'){
    floor(c,-r,-114,2*r,11,chestnut);
    for(const x of [3-r,r-3])floor(c,x-3,-110,6,109,chestnut);
    for(let i=-2;i<=2;i++) {
      const x=i*22;line(c,[[x,-105],[x,-51]],cream,3);
      for(let j=0;j<4;j++)oval(c,x+12*Math.sin(j),-60+j*13,8,15,i%2?jade:teal,ink);
    }
  } else {
    crate(c,0,0,b.w-7,id==='boxes'?56:90,id==='trunk'?wine:'#6f493e');
    if(id!=='boxes'){
      for(const d of [-1,1])floor(c,r*d*.6-5,-95,10,91,gold);
      floor(c,-14,-62,28,21,teal);
      if(id==='chest')candle(c,-12,-94,26);
    }
  }
}

function paintTin(c,x,y,r,tint){
  floor(c,x-r,y-r*1.6,2*r,r*1.6,'#a4aaa8');
  floor(c,x-r,y-r*1.41,2*r,r*.88,tint);
  oval(c,x,y-r*1.6,r,r*.35,tint,ink,4);
  rect(c,x-r+7,y-r*1.55,5,r*1.38,white);
  for(let i=0;i<3;i++)oval(c,x+r*.49-i*11,y-r*.56,6,6+i*5,tint);
}
function toons(c,b){
  const r=b.w/2-4,id=b.id;
  if(id==='tunnel'){
    stone(c,-r,-149,2*r,142,'#47384d','#976556');
    c.save();c.beginPath();c.rect(-147,-245,294,239);c.clip();
    for(const [w,col] of [[144,ink],[135,'#cc8459'],[114,ink],[108,'#56d2e5']]) {
      oval(c,0,-94,w,w,col);rect(c,-w,-95,2*w,90,col);
    }
    c.restore();
    for(let i=0;i<11;i++)at(c,0,-94,()=>{c.rotate(-1.48+i*.296);rect(c,-3,-139,6,23,ink);});
    oval(c,42,-153,29,29,lemon,ink,3);
    for(const x of [-72,-43,-15,14])oval(c,x,-156,24,10,white);
    for(const d of [-1,1]){
      poly(c,[[d*105,-23],[d*105,-99],[d*76,-141],[d*67,-102],[d*40,-94],[d*21,-38]],d>0?red:violet,ink,3);
      for(let j=0;j<3;j++)floor(c,d*77-7,-87+j*21,14,12,lemon);
    }
    poly(c,[[-106,-79],[-61,-85],[0,-68],[105,-92],[105,-6],[-105,-6]],jade,ink,3);
    poly(c,[[-3,-78],[34,-82],[17,-56],[71,-5],[-78,-5],[-6,-52]],gold,ink,4);
    for(const s of [-1,1]) {
      pillar(c,s*121,-8,92,'#e1a563');
      sparkle(c,s*65,-114,13,white);
    }
    floor(c,-r,-21,2*r,17,'#91503c');puddle(c,-18,-13,36,'#ffec29');
  } else if(id==='truck')wagon(c,b,'#677983',gold);
  else if(id==='machine'||id==='factory'){
    floor(c,-r,-142,2*r,136,slate);
    for(const s of [-1,1])pillar(c,s*(r-8),0,146,'#839298');
    if(id==='factory'){
      for(const x of [-24,21]) {
        floor(c,x-11,-208,22,64,red);
        for(let i=0;i<3;i++)rect(c,x-10,-205+19*i,20,7,white);
      }
      paintTin(c,0,-14,44,'#e53346');
    }else{
      floor(c,-33,-192,66,79,'#a1aab2');floor(c,-58,-115,116,21,red);
      floor(c,-55,-51,110,18,'#8e98ab');
      for(let i=-2;i<3;i++)line(c,[[i*20-5,-99],[i*20+5,-109]],lemon,8);
      oval(c,0,-151,21,21,cream,ink);line(c,[[0,-151],[13,-162]],red,4);
    }
    floor(c,-r,-17,2*r,15,'#505363');
  }else if(id==='tank'||id==='barrels'||id==='splat'){
    if(id==='barrels')paintTin(c,0,-66,40,blue);
    if(id==='tank')paintTin(c,0,-4,52,'#aeff22');
    else{
      paintTin(c,-r*.49,-2,r*.46,id==='splat'?violet:'#51995b');
      paintTin(c,r*.49,-1,r*.46,id==='splat'?red:gold);
    }
  }else if(id==='anvil'){
    poly(c,[[-r,-104],[r-15,-104],[r,-77],[r-48,-70],[r-53,-29],[r-26,-11],[r-26,-1],[27-r,-1],[27-r,-16],[-16,-37],[-20,-68],[-55,-70]],slate,ink,5);
    rect(c,-r+6,-101,2*r-25,10,ice);rect(c,-17,-62,45,11,'#8997a4');
  }else if(id==='mallet'){
    at(c,0,-66,()=>{
      c.rotate(.52);floor(c,-13,-43,26,122,'#d49138');
      floor(c,-65,-92,130,81,red);
      for(const s of [-1,1])floor(c,s*51-9,-95,18,87,gold);
      rect(c,-35,-82,70,7,cream);
    });
  }else if(id==='spring'){
    crate(c,0,-2,2*r,64,violet);
    for(let i=0;i<4;i++)oval(c,0,-75-18*i,35,14,null,gold,6);
    floor(c,-56,-166,112,29,red);rect(c,-44,-160,88,7,white);
  }else if(id==='sign'){
    floor(c,-7,-172,14,170,chestnut);
    poly(c,[[-r,-146],[10,-146],[10,-173],[r,-114],[10,-58],[10,-83],[-r,-83]],red,ink,4);
    for(const x of [-43,-17,9,35])oval(c,x,-115,7,7,lemon,ink);
  }else {
    crate(c,0,-1,2*r,77);crate(c,-14,-78,r,41,id==='box'?wine:teal);
  }
}

function passage(c,b,world){
  const r=b.w/2,beam=world===manor||world===school;
  const col=({[holiday]:red,[exam]:teal,[yard]:chestnut,[flat]:gold,[island]:white,[school]:wine,[manor]:violet,[studio]:red})[world];
  for(const s of [-1,1]){
    floor(c,s*r-8,-75,16,75,col);
    floor(c,s*r-12,-10,24,10,slate);
    oval(c,s*r,-75,11,11,b.opened?'#71fda7':gold,ink);
    if(beam)candle(c,s*r,-81,23);
  }
  if(b.opened)return;
  if(world===holiday||world===island||world===yard) {
    rail(c,0,-7,b.w-15,col);
    if(world===holiday)bulbs(c,-r,-53,2*r,7,8);
  } else if(beam) {
    for(let j=0;j<2;j++)line(c,[[-r,-63+j*21],[0,-37+j*21],[r,-63+j*21]],gold,5);
    oval(c,0,-38,17,17,col,gold);sparkle(c,0,-38,11,white);
  }else {
    floor(c,-r,-61,2*r,33,col);
    if(world===exam)for(let i=-1;i<2;i++)paper(c,i*29,-42);
    else for(let i=-2;i<=2;i++)line(c,[[i*19-7,-31],[i*19+7,-57]],ink,8);
  }
}

const drawings={
  [holiday]:winter,[exam]:classroom,[yard]:garden,[flat]:den,
  [island]:seafront,[school]:archive,[manor]:houseOfMagic,[studio]:toons
};
const layers=new WeakMap();
function prop(c,room,b,time,{player}={}) {
  const world=room.universe,x=b.x,base=b.y+b.h/2;
  const draw=b.id==='pass'?passage:drawings[world];
  c.save();
  c.translate(x,base+FOOT);
  const height=b.kind==='tower'?270:b.kind==='gate'?97:171;
  if(player&&player.y<base&&player.y>base-height&&Math.abs(player.x-x)<=b.w/2+12)c.globalAlpha*=.38;
  let cache=layers.get(c);
  if(!cache){cache=new Map();layers.set(c,cache);}
  const key=world+'-'+b.id+(b.opened?'-open':'');
  let layer=cache.get(key);
  const mid=Math.ceil(b.w/2)+65;
  if(!layer&&c.canvas?.ownerDocument) {
    layer=c.canvas.ownerDocument.createElement('canvas');
    layer.width=2*mid;layer.height=340;
    const brush=layer.getContext('2d');
    brush.translate(mid,305);draw(brush,b,world);cache.set(key,layer);
  }
  if(layer)c.drawImage(layer,-mid,-305);
  else draw(c,b,world);
  c.restore();
}

function air(c,room,layout,time,{reducedMotion=false}={}){
  const world=room.universe,t=reducedMotion?0:time;
  c.save();c.translate(0,FOOT);
  const frost=world===holiday,magic=world===school||world===manor;
  for(let i=0;i<(frost?160:65);i++){
    const x=27+(i*551+t*11+23*Math.sin(t+i))%1810,y=24+(i*147+1048+(frost?37:-14)*t%1048)%1048;
    if(frost)oval(c,x,y,1+i%4,1+i%4,'#e6ffffdb');
    else if(world===island) {
      if(x>1355||y>845)line(c,[[x-9,y],[x,y+3],[x+10,y-2]],ice,2);
    }else if(magic){
      glow(c,x,y,13,world===school?'#ff8b3599':'#71eeffa0');
      sparkle(c,x,y,3+i%3,world===school?gold:ice);
    }else rect(c,x,y,2+i%3,2,i%2?cream+'90':'#cfeaff70');
  }
  if(world===flat)for(let i=-1;i<2;i++){
    at(c,838,679,()=>{c.rotate(i*.53);oval(c,129*Math.cos(t+2*i),32*Math.sin(t+2*i),6,6,gold,white);});
  }
  if(world===studio)for(let i=0;i<14;i++){
    oval(c,863+72*Math.sin(i+3*t),539+((i*97+53*t)%246),3+i%4,4+i%4,[red,blue,lemon][i%3],ink,1);
  }
  c.restore();
}

function centre(world,plan,brief,sprites) {
  return [world,{plan,ground,prop,air,sprites,brief}];
}
export default Object.fromEntries([
  centre(holiday,snow,
    'Sur le parvis enneigé, deux traces de luge se séparent au pied du perron bleu. La guirlande du garage signale la branche ouest et le grand sapin marque celle de l’est. La barrière du traîneau se contourne par la cour des cadeaux.', {
      fir:'Sapin de l’allée. Quatre étages de branches vert bouteille à liseré de neige et tronc de bois brun.',
      garage:'Garage sous la neige. Porte ivoire à cinq hublots, caisson brique et guirlande suspendue sous la corniche givrée.',
      house:'Maison des McCallister. Deux cheminées de brique, trois lucarnes, grande frise d’ampoules. Volets vert sapin, fenêtres ambrées et couronne rouge et verte sous un porche blanc encadré de buis enneigés.',
      tree:'Sapin de Noël. Grande flèche verte à quatre rangées de lumières, étoile d’or découpée et paquets noués au pied.',
      cabin:'Cabane du jardin. Toit pentu coiffé de neige, murs de pin chaud et deux fenêtres éclairées de part et d’autre de la porte verte.',
      pine:'Petit conifère du fond du jardin. Superposer les arêtes blanches sur un feuillage bleu sombre étroit.',
      sled:'Luge en bois. Lattes fauves, double patin rouge recourbé à droite et corde pendante.',
      pass:'Portillon des guirlandes. Grille rouge à petits barreaux et guirlande à ampoules colorées. À l’ouverture ne garder que les deux piliers éclairés.',
      bush:'Buis de Noël. Trois lobes à sommet enneigé, petites ampoules sous la partie claire.',
      train:'Petit train des cadeaux. Locomotive bleu nuit à cabine rouge et deux wagons lestés de paquets, trois paires de roues claires.',
      parcels:'Colis du traîneau. Pile pyramidale de cadeaux bleu ardoise, rouges et vert sapin avec de larges boucles dorées.',
      van:'Fourgon garé dans la neige. Longue caisse gris bleu à bande ocre, galerie et pare-brise incliné, roues sombres.',
      gifts:'Cadeaux au croisement. Boîte verte au-dessus d’un grand paquet rouge et d’un plus petit jaune. Croiser les rubans.',
      hut:'Abri des cadeaux. Échoppe au toit enneigé, arrière vert sombre, comptoir de petits paquets et guirlande lumineuse.'
    }),
  centre(exam,hall,
    'Une bande de craie serpente devant les rangées de pupitres sur un parquet brun clair. Tracer les allées entre le tableau de géométrie, le stylo égaré et la tache d’encre. Le portillon des enveloppes raccourcit le trajet du surveillant.', {
      scripts:'Paquet de copies. Cinq liasses de papier ivoire décalées, trait brun sur chaque pli et sangle verticale rouge.',
      desk:'Pupitre aux crayons. Banc vert, plateau de chêne à rebord sombre, copie au centre et quatre crayons bien alignés côté droit.',
      board:'Tableau de l’épreuve. Grande ardoise vert bouteille sur pieds de bois. Radicaux, triangle et cercle tracés à la craie claire, gomme et bâtons de craie sur le rebord.',
      ink:'Pupitre de l’encrier. Plateau taché de bleu nuit, récipient ouvert sur le côté droit et crayon en biais au-dessus de la feuille.',
      clock:'Pendule de la salle. Cadran crème cerclé d’acajou, aiguille des secondes rouge et balancier d’or derrière la vitre sombre.',
      chair:'Siège de l’examinateur. Haut dossier en bois clair sur deux montants fins en acier, barreau de lumière sur la tranche.',
      rack:'Vestiaire. Tringle de bois entre deux montants, trois vestes bleu gris et vertes sur cintres visibles.',
      envelopes:'Enveloppes de secours. Cinq grands plis pâles superposés, cachet de cire écarlate au sommet.',
      pencils:'Pot de crayons. Cinq crayons jaunes à pointe graphite en éventail sur un pot d’acier bleu à large bord vert.',
      pass:'Contrôle des copies. Trois copies de papier sur une barre de bois verte entre deux bornes. Retirer la barre et les feuilles à l’ouverture.',
      bin:'Corbeille à boulettes. Panier d’acier bleu évasé à grosse lèvre d’où débordent des feuilles froissées couleur crème.',
      front:'Premier rang. Chaise verte devant un bureau de bois à plateau ocre, pomme rouge à droite de la copie.',
      papers:'Table des sujets. Trois copies couleur papier rangées de front sur un pupitre large à deux pieds.',
      seat:'Place du fond. Enveloppe bleutée décalée à droite d’une feuille blanche, chaise à dossier bas et pupitre de chêne.',
      bags:'Cartables. Paire de sacs rigides vert et ardoise aux poignées brunes et aux rabats à boucle de cuivre.'
    }),
  centre(yard,suburb,
    'Entre le linge qui sèche et le garage au panier de basket, la pelouse usée laisse voir des marques de terrain à la craie. Suivre la piste du ballon vers les deux pneus, puis passer derrière le vélo ou par la clôture du camping-car.', {
      camper:'Camping-car de la cour. Silhouette trapue, carrosserie vanille avec bande turquoise, trois grandes baies et roues épaisses.',
      washing:'Linge de la famille. Deux cordes un peu lâches entre piquets, trois tee-shirts vifs et trois paires de chaussettes suspendues.',
      ranch:'Maison du jardin. Pavillon crème de plain-pied, toiture rousse à deux pignons, cheminée en briques, antenne penchée. Ballon coincé sur la gouttière et haie courte au pied du mur.',
      workshop:'Garage du terrain. Porte à lames kaki, toit de bardeaux et panier rouge à filet blanc devant le panneau de basket.',
      ash:'Arbre de la cour. Tronc fourchu, canopée verte irrégulière et pneu noir suspendu à deux cordes claires.',
      fence:'Palissade abîmée. Six planches rousses en pointe, une de travers et une manquante sur les deux traverses.',
      pool:'Pataugeoire. Trois boudins de plastique rouge et jaune, eau turquoise et petit ballon au bord.',
      tyres:'Vieux pneus. Trois anneaux noirs décalés l’un sur l’autre, flancs gris et ouverture sombre au milieu.',
      pass:'Clôture du fond. Portillon à petites lattes brunes verticales sur deux traverses. Écarter le vantail et garder les deux poteaux à l’ouverture.',
      boxes:'Caisses du jardin. Trois caisses de bois aux renforts en croix, la plus petite décalée sur les deux grandes.',
      bike:'Vélo oublié. Cadre rouge, roues à fins rayons, selle et guidon vert sombre et pédalier à l’aplomb du centre.',
      cooler:'Glacière. Boîte rouge à couvercle blanc épais surmontée de cinq canettes multicolores.',
      goalmouth:'But de fortune. Cage de foot au cadre blanc et au filet à grandes mailles, ballon dans le coin droit.',
      tubs:'Bacs du garage. Deux poubelles cannelées, une verte et une bleue, couvercles sombres en saillie.'
    }),
  centre(flat,apartment,
    'Au quatrième, contourner l’ascenseur condamné par l’escalier, puis passer du palier au tapis à motif atomique. Un canapé, la bibliothèque et le tableau d’équations encadrent le salon. Une seconde boucle rejoint le balcon derrière la lunette.', {
      lift:'Ascenseur en panne. Deux portes métalliques fermées, témoin rouge et larges rubans de chantier noirs et jaunes en croix.',
      shelf:'Bibliothèque du salon. Quatre étages de livres très colorés et cinq petites sphères de bureau en équilibre sur la corniche.',
      sofa:'Canapé réservé. Trois places de cuir brun aux assises couleur caramel et accoudoirs rembourrés. Coussins écossais rouge et vert, lampadaire à abat-jour jaune derrière l’angle gauche.',
      equations:'Tableau du salon. Surface blanche sur pied à roulettes. Dessiner une sinusoïde verte, trois orbites rouges et des symboles géométriques en bas.',
      lens:'Lunette de balcon. Long tube blanc sur trépied ocre, bagues turquoise et objectif bleu nuit tourné vers l’angle haut gauche.',
      door:'Porte du 4A. Bois verni roux à quatre panneaux, œilleton doré et plaque bleue portant le numéro de l’appartement en or.',
      stairs:'Escalier de Pasadena. Seize marches de bois beige qui s’élargissent en descendant, deux rampes bleu ardoise.',
      pass:'Accès du palier. Traverse jaune à hachures noires entre deux potelets. En position ouverte laisser les lampes vertes sur les potelets seuls.',
      mail:'Boîtes aux lettres. Huit casiers bleu gris à petites étiquettes blanches et serrures dorées, cadre brun clair.',
      comics:'Collection de bandes dessinées. Quatorze tranches colorées de hauteurs variées sur un meuble bas en bois foncé.',
      kitchen:'Comptoir de cuisine. Plan de travail vert, quatre portes rousses, petit four à gauche et trois verres colorés à droite.',
      games:'Pile de jeux. Quatre grandes boîtes plates décalées de couleur turquoise, verte, rouge et jaune sur un support brun.',
      television:'Téléviseur du salon. Grand écran bleu nuit à reflet oblique sur un meuble bas en bois et voyant vert.',
      cushions:'Coussins de rechange. Trois gros carrés de tissu jaune, vert et bordeaux à rayure centrale crème, posés en biais.',
      mugs:'Tasses de la cuisine. Trio rouge, vert et bleu aux anses saillantes. Boisson sombre visible à travers le liseré blanc de porcelaine.'
    }),
  centre(island,seahaven,
    'Le circuit du matin forme une boucle autour de la place à fontaine. Passer devant les colonnes du bâtiment municipal, traverser les bandes blanches et suivre les pontons jusqu’au bateau. Au sud, un projecteur échoué trahit le décor.', {
      light:'Phare de l’entrée. Tour conique blanche à trois bandes rouges et lanterne jaune éclatante sous une coiffe rouge.',
      cottage:'Maison de Seahaven. Bardage turquoise et toit de tuile impeccable, porte rouge et deux petites balustrades blanches.',
      bank:'Bâtiment municipal. Six colonnes claires, fronton triangulaire à pendule et escalier sur toute la largeur de la façade couleur pêche.',
      diner:'Café côtier. Devanture rose corail, store festonné à rayures rouges et blanches, porte vert d’eau.',
      tower:'Horloge du port. Tour carrée bleu ciel à cadran crème, galerie protégée d’une balustrade et petit toit rouge en pointe.',
      skiff:'Petit voilier. Voiles triangulaires en toile jaune et ivoire, mât de bois et coque verte à hublots dorés.',
      pass:'Accès au bac. Barrière blanche à barreaux et deux balises aux extrémités. Retirer la grille et garder les balises vertes à l’ouverture.',
      rail:'Balustrade du ponton. Neuf montants blancs réguliers pris entre deux traverses fines au ras des planches.',
      buoy:'Bouée de quai. Anneau rouge à deux marques blanches suspendu à un haut poteau rayé.',
      kiosk:'Kiosque du matin. Toit pyramidal rouge, montants de bois blanc, quatre journaux ouverts sur un comptoir turquoise.',
      beach:'Parasol du rivage. Sept pans rouges et crème à bord arrondi, petite glacière verte contre le mât.',
      lightbox:'Projecteur du plateau. Carter métallique sombre à ailettes, lentille jaune lumineuse et câble débranché dans la baie.',
      boat:'Voilier du large. Grande voile blanche et foc rouge tendus sur un mât sombre, coque basse turquoise à hublots éclairés.',
      gazebo:'Belvédère du rivage. Toit en pin vert, deux poteaux crème et petit garde-corps blanc face à la mer.'
    }),
  centre(school,stacks,
    'Le tapis de la bibliothèque de Sunnydale forme un octogone autour du parquet fendu. La lueur de la Bouche de l’Enfer remonte entre les planches. Viser le grand vitrail entre les rayonnages pour gagner la galerie haute puis descendre au retour des emprunts.', {
      cage:'Réserve fermée. Neuf barreaux d’acier bleui derrière une double traverse et un important cadenas de laiton.',
      folklore:'Rayon du folklore. Quatre rangées de dos sombres, filets d’or patinés et deux montants de bois miel.',
      window:'Galerie de la bibliothèque. Cinq baies ogivales traversées de plomb doré. Rosace bleue et prune, livre ouvert et deux cierges sur la tribune de bois rouge.',
      archives:'Archives du lycée. Étagère de chêne à corniche débordante, quatre tablettes garnies de livres reliés vert et bordeaux.',
      locker:'Casiers du couloir. Trois portes vertes et grises à fentes d’aération et petites plaques nominatives couleur crème.',
      graphs:'Tableau de recherches. Feuillets blancs et bleus reliés par trois fils rouges sur un fond de liège sombre.',
      news:'Revues de la bibliothèque. Six journaux de papier ivoire disposés en éventail sur un meuble à deux pieds.',
      study:'Table de lecture. Grand ouvrage à couverture verte et signet rouge entre deux bougies sur un plateau d’acajou.',
      globe:'Globe d’étude. Sphère ardoise à méridiens turquoise et continents verts sur un axe de laiton penché.',
      pass:'Entrée du retour des prêts. Deux chaînes de cuivre et sceau rouge entre des chandeliers. À l’ouverture seuls les deux chandeliers restent debout.',
      record:'Registres des prêts. Quatre volumes de couleur bordeaux et vert décalés sur un bureau de bois sombre.',
      scroll:'Collection de manuscrits. Trois hauts parchemins enroulés, chacun retenu par un ruban rouge sur une tablette brune.',
      chest:'Coffre des réserves. Planches en croix, sangles de laiton épaisses et serrure d’acier au centre.',
      case:'Caisse de la collection. Deux tiges pâles croisées au-dessus d’une caisse cerclée de deux bandes dorées.'
    }),
  centre(manor,attic,
    'Au-dessus du salon des Halliwell, les poutres du grenier encadrent une galerie triangulaire aux trois nœuds de lumière. Le sommet du triangle mène au Livre des Ombres. Les deux autres branches desservent le chaudron et l’escalier des potions.', {
      trunk:'Malle de voyage. Coffre bordeaux aux arêtes de bois roux, deux ferrures d’or et grand fermoir vert.',
      queen:'Manoir Halliwell. Pignons victoriens, bardage couleur vieux rose et galerie crème. Une tourelle polygonale à coiffe bleu nuit s’élève à gauche des fenêtres éclairées.',
      grimoire:'Pupitre du grenier. Grand grimoire ouvert à reliure verte, tranche ocre et ruban rouge, halo turquoise sur un lutrin de bois encadré de bougies.',
      rose:'Vitrail du grenier. Douze pétales alternés turquoise et rose autour d’une étoile d’or. Pignon violet et balustrade de bois blond.',
      mirror:'Psyché du grenier. Grand miroir ovale bleu à double filet vert et doré, deux pierres violettes et reflets en diagonale.',
      stairs:'Escalier du manoir. Volée étroite de marches brun rouge et double rampe de laiton évasée vers le bas.',
      cauldron:'Chaudron. Fonte bleu sombre sur pieds, bulles d’eau menthe et cuillère de bois décalée vers la droite.',
      jars:'Flacons du grenier. Trois fioles à panse ronde bleue, écarlate et verte, bouchons cuivrés et rebord brun.',
      tea:'Table des recettes. Petit livre vert ouvert devant trois fioles rondes espacées sur un meuble d’acajou.',
      herbs:'Herbier suspendu. Cinq bouquets d’herbes vert émeraude attachés à un séchoir en bois par de longues ficelles pâles.',
      chest:'Coffre à la chandelle. Malle de bois croisé avec fermoir vert et deux courroies dorées, petite bougie sur le couvercle.',
      pass:'Fermeture de la galerie. Un sceau violet retient deux chaînes d’or tendues entre les cierges. Après ouverture garder les cierges sur les piliers.',
      screen:'Paravent du grenier. Trois vantaux prune à bord doré, trois rosaces colorées et petites étoiles pâles en bas.',
      candles:'Cinq bougies. Disposer les cierges ivoire en gradins autour d’une longue bougie centrale, lumière miel près des mèches.',
      boxes:'Petite caisse de rangement. Madriers bruns à double diagonale de bois clair au fond du grenier.'
    }),
  centre(studio,warehouse,
    'Des rails partent de la presse en acier gris et plongent dans un tunnel de brique derrière lequel apparaît Toonville. Suivre les éclaboussures jaunes et mauves entre les traverses. Une voie de service contourne la fermeture du secteur des cuves.', {
      truck:'Camion de livraison. Cabine gris bleu, galerie et bande jaune, haute vitre latérale et deux grands pneumatiques.',
      machine:'Presse de l’entrepôt. Tôle grise et bras d’acier. Mâchoire rouge hachurée de jaune, cadran rond et deux piliers épais.',
      tunnel:'Seuil de Toonville. Arche de briques fauves sur piliers dorés. Par l’ouverture, chemin jaune en zigzag, collines vertes et maisons penchées sur un ciel cyan. Une goutte jaune déborde du seuil.',
      factory:'Machine à couleurs. Deux cheminées rayées blanc et rouge derrière une cuve de peinture écarlate encadrée de deux colonnes grises.',
      sign:'Flèche du hangar. Grande flèche rouge tournée vers la droite sur un poteau brun et quatre ampoules jaunes.',
      crate:'Stock de Toonville. Petite caisse verte sur une grande caisse brune, tasseaux croisés sur les planches.',
      tank:'Cuve du dépôt. Bidon vert acide cerclé d’acier avec coulures épaisses et reflet blanc sur la gauche.',
      pass:'Barrière de la presse. Traverse rouge rayée de noir sur deux plots à lampe. Enlever la traverse pour dégager le couloir entre les plots.',
      box:'Caisses du contrôle. Cubes de bois aux renforts en croix avec un petit colis bordeaux posé sur la gauche.',
      mallet:'Maillet de théâtre. Grosse tête de bois peinte en rouge à deux bagues d’or, manche de bois clair incliné.',
      barrels:'Réserve de peinture. Trois pots métalliques cyan, jaune et vert empilés, coulures de couleur sur le bord.',
      anvil:'Enclume. Long bec au côté gauche et socle évasé à chaque extrémité. Acier bleu pâle sur l’arête de frappe.',
      splat:'Pots ouverts. Deux récipients de métal côte à côte couverts de peinture rouge et violette qui goutte sur la base.',
      spring:'Boîte à ressort. Large caisse violette, quatre spires de laiton étirées et plaque rouge suspendue au sommet.'
    })
]);
