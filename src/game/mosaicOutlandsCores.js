// Port, distillery, desert, capital, railway, two stations and a survey field.
// Street centrelines use actor positions. The paving is translated to foot level.
import { TAU, ink, cream, gold, rect, line, poly, oval, glow, at, floor } from './mosaicFacadeBrushes.js';
import { path, block, run, site } from './mosaicStreetPlans.js';
import { STREET_ROUTES } from './mosaicStreetRoutes.js';
import { MOSAIC_PERSON_FOOT_OFFSET as FOOT } from './mosaicCityRuntime.js';
import { drawBiomeGround } from './mosaicBiomeGround.js';

const ark='BRINK', shear='Evolve', illal='HAWKEN', pyrrhus='Killzone';
const edn='Lost Planet 2', ship='Marathon', tram='Natural Selection 2', wild="No Man's Sky";
const gate=(x,y,w=98)=>block('pass','gate',x,y,w,42);
const high=(id,...box)=>block(id,'tower',...box);
const low=(id,...box)=>block(id,'stacks',...box);
const mound=(id,...box)=>block(id,'planter',...box);
const course=(world,...points)=>run(...STREET_ROUTES[world].slice(3),...points);

// The cargo bridge is broad enough to read as a deck. Locking the narrow
// hoist between the red boxes sends travellers round the eastern dock.
function port(){
  const sea=[[180,245],[292,133],[568,133],[568,251],[854,251],[943,162],[1244,162],[1340,258],[1600,258],[1740,245]];
  return {
    landmarks:[
      high('crane',210,401,147,141),low('bunk',482,423,229,145),
      high('bridge',845,436,310,147),high('stack',1152,412,135,174),
      high('fan',1414,404,138,178),low('blue',1640,415,155,135),
      low('anchor',230,630,167,90),low('lock',1429,637,46,87),gate(1510,651,112),
      low('freight',1634,651,127,99),low('boat',331,896,218,101),
      high('pilot',622,916,168,109),low('coil',1120,924,126,104),
      low('orange',1455,911,227,111),low('drums',700,108,119,87)
    ],
    sites:[site('A',292,133,'Treuil de coque','Hull winch'),site('B',1740,812,'Ponton des douanes','Customs pier')],
    flow:course(ark,sea[1],sea[3],sea[5],sea[6],sea[8]),
    paths:[
      path('locks',72,...sea),
      path('hull',73,[180,245],[70,355],[70,768],[160,858],[160,1040],[1740,1040],[1740,245]),
      path('hatch',49,[292,133],[329,244],[329,524],[70,524]),
      path('bunks',61,[568,251],[644,327],[644,574],[379,574],[329,524]),
      path('crates',58,[943,162],[1040,259],[1040,574],[644,574]),
      path('awning',56,[1244,162],[1276,260],[1276,574],[1040,574]),
      path('hoist',52,[1600,258],[1523,335],[1523,533],[1510,546],[1510,785]),
      path('berth',62,[1276,574],[1317,533],[1740,533]),
      path('pier',85,[70,768],[442,768],[552,658],[690,658],[800,768],[1040,768],[1192,616],[1276,660],[1445,785],[1740,785]),
      path('gangway',101,[644,574],[800,730],[1040,574]),
      path('lower',52,[442,768],[484,810],[484,1040]),
      path('aft',64,[800,730],[800,1040]),
      path('fork',54,[1040,768],[1254,768],[1254,1040]),
      path('ferry',61,[379,574],[442,637],[442,768]),
      path('flat',59,[1276,574],[1276,660],[1254,768])
    ]
  };
}

function vats(){
  const gully=[[180,245],[317,244],[448,113],[723,113],[860,250],[1064,250],[1231,83],[1432,112],[1573,253],[1740,245]];
  return {
    landmarks:[
      mound('spine',236,453,159,208),high('small',481,415,185,158),
      high('tuns',846,436,346,151),low('pump',1184,430,129,130),
      high('jack',1432,408,133,173),mound('teeth',1694,452,152,214),
      mound('eggs',219,661,91,92),gate(320,659,103),low('duct',412,662,72,93),
      mound('pit',1548,681,160,91),low('pipe',305,920,193,101),
      mound('pollen',602,904,157,116),low('rack',1121,920,190,126),
      high('smokestack',1462,917,135,96),mound('rocks',932,99,186,98)
    ],
    sites:[site('A',448,113,'Passage des pisteurs','Tracker pass'),site('B',1740,1040,'Déversoir','Spillway')],
    flow:course(shear,gully[2],gully[3],gully[4],gully[6],gully[8]),
    paths:[
      path('highland',60,...gully),
      path('bluff',61,[180,245],[67,401],[77,738],[147,868],[147,1040],[1740,1040],[1740,812]),
      path('ledge',63,[1740,245],[1831,346],[1831,707],[1740,812]),
      path('weir',56,[317,244],[344,411],[344,561],[320,585],[320,768]),
      path('tank',73,[723,113],[620,268],[620,498],[536,582],[344,561]),
      path('syrup',57,[1064,250],[1064,509],[999,574],[683,561],[620,498]),
      path('reefs',59,[1432,112],[1322,270],[1322,536],[1184,584],[1064,509]),
      path('flue',61,[1573,253],[1544,407],[1544,546],[1322,536]),
      path('mud',81,[77,738],[320,768],[471,731],[536,582],[706,713],[837,772],[962,739],[1184,584],[1409,772],[1740,812]),
      path('service',59,[1544,546],[1653,622],[1740,812]),
      path('path',58,[471,731],[465,1040]),
      path('outfall',65,[683,561],[766,639],[837,772],[815,1040]),
      path('cable',54,[999,574],[911,627],[837,772]),
      path('ford',62,[962,739],[1051,796],[1254,776],[1409,772]),
      path('coolant',53,[1322,536],[1254,776],[1311,1040])
    ]
  };
}

// A stair market lies between two converging sand ridges. The lower arcade
// opens into the eastern bend once the awning shutters have been pulled up.
function bazaar(){
  const ridge=[[180,245],[267,141],[521,219],[711,97],[829,224],[1082,224],[1209,97],[1358,231],[1551,146],[1740,245]];
  return {
    landmarks:[
      mound('west',209,463,163,219),high('dish',476,419,136,157),
      high('terrace',837,431,343,148),low('tent',1172,418,174,177),
      high('mast',1422,412,156,169),mound('east',1670,471,161,219),
      low('pots',283,666,183,68),low('rugs',1605,675,146,91),
      low('stall',261,902,109,128),gate(378,909,110),low('bales',508,902,131,117),
      high('mill',684,904,104,121),low('potsherd',1125,915,178,132),
      mound('sandstone',1464,914,240,98),low('kiosk',922,97,128,92)
    ],
    sites:[site('A',711,97,'Belvédère des dunes','Dune lookout'),site('B',1740,812,'Marché aux tissus','Cloth market')],
    flow:course(illal,ridge[1],ridge[2],ridge[3],ridge[5],ridge[7]),
    paths:[
      path('ridge',59,...ridge),
      path('spur',63,[180,245],[81,379],[81,754],[158,863],[158,1040],[1740,1040],[1740,812]),
      path('shelter',53,[1740,245],[1822,347],[1822,733],[1740,812]),
      path('stairs',66,[267,141],[349,278],[349,549],[471,671],[378,764],[378,1040]),
      path('pilots',65,[521,219],[600,298],[600,549],[349,549]),
      path('towers',58,[1082,224],[1053,320],[1053,549],[600,549]),
      path('steps',64,[1358,231],[1305,325],[1305,549],[1053,549]),
      path('fence',55,[1551,146],[1551,549],[1305,549]),
      path('foot',63,[81,754],[212,777],[378,764],[599,787],[819,707],[1053,795],[1245,749],[1493,790],[1740,812]),
      path('left',55,[471,671],[600,549],[819,707],[1053,549],[1245,749],[1305,549]),
      path('dunes',63,[1551,549],[1457,643],[1493,790]),
      path('shops',55,[600,549],[599,787],[606,1040]),
      path('turn',57,[819,707],[819,1040]),
      path('tents',60,[1245,749],[1286,849],[1286,1040]),
      path('shade',62,[1053,549],[1053,795])
    ]
  };
}

function boulevard(){
  const ridge=[[180,245],[301,245],[391,155],[592,155],[670,233],[982,233],[1134,81],[1305,81],[1488,264],[1740,245]];
  return {
    landmarks:[
      high('chimney',228,427,165,200),high('ministry',483,422,146,154),
      high('pad',821,441,396,145),high('siren',1187,435,148,169),
      low('ruin',1419,421,144,167),high('block',1661,431,127,194),
      low('rail',216,662,136,91),mound('blast',1638,675,165,129),
      low('wreck',324,921,202,97),low('gun',627,918,166,107),
      low('lights',1118,920,195,111),low('wall',1384,912,143,109),
      gate(1512,913,104),low('fort',1653,913,140,96),high('spire',807,111,126,117)
    ],
    sites:[site('A',391,155,'Abri de la place','Plaza shelter'),site('B',1740,812,'Rampe est','East ramp')],
    flow:course(pyrrhus,ridge[2],ridge[4],ridge[5],ridge[6],ridge[8]),
    paths:[
      path('rim',70,...ridge),
      path('side',62,[180,245],[86,339],[86,852],[171,937],[171,1040],[1740,1040],[1740,812]),
      path('smoke',68,[1740,245],[1812,317],[1812,740],[1740,812]),
      path('tower',52,[301,245],[362,306],[362,565],[86,565]),
      path('ministry',65,[592,155],[592,565],[362,565]),
      path('pad',76,[982,233],[1066,317],[1066,565],[592,565]),
      path('ash',55,[1305,81],[1305,565],[1066,565]),
      path('rubble',66,[1488,264],[1546,322],[1546,565],[1305,565]),
      path('depot',60,[1546,565],[1812,565]),
      path('avenue',117,[86,798],[404,798],[638,706],[1045,706],[1279,798],[1740,798]),
      path('landing',94,[820,565],[820,1040]),
      path('ramps',58,[362,565],[488,691],[488,1040]),
      path('east',58,[1305,565],[1264,735],[1264,1040]),
      path('cross',56,[592,565],[638,706],[820,788],[1045,706],[1066,565]),
      path('shelter',55,[1546,565],[1512,654],[1512,1040])
    ]
  };
}

function railhead(){
  const trestle=[[180,245],[326,117],[532,167],[641,276],[814,208],[962,117],[1127,117],[1271,261],[1457,232],[1558,131],[1740,245]];
  return {
    landmarks:[
      mound('jungle',238,420,179,156),high('hoist',477,425,131,149),
      low('train',840,437,420,148),low('lorry',1186,432,156,136),
      high('mine',1425,416,147,154),mound('palm',1670,437,153,167),
      low('crate',223,646,120,99),gate(349,646,118),mound('pods',451,655,81,91),
      high('lever',1553,682,114,106),mound('ferns',367,911,194,103),
      low('cable',608,914,122,120),mound('ore',1100,920,134,137),
      low('car',1443,907,225,96),mound('peak',796,90,153,96)
    ],
    sites:[site('A',326,117,'Chute de minerai','Ore chute'),site('B',1740,812,'Pesage du convoi','Convoy scale')],
    flow:course(edn,trestle[1],trestle[3],trestle[5],trestle[7],trestle[9]),
    paths:[
      path('trestle',66,...trestle),
      path('ravine',57,[180,245],[83,342],[83,812],[178,907],[178,1040],[1740,1040],[1740,812]),
      path('roots',66,[1740,245],[1826,375],[1826,729],[1740,812]),
      path('jungle',56,[326,117],[370,273],[370,544],[349,565],[349,784]),
      path('hanger',66,[532,167],[583,278],[583,544]),
      path('upper',82,[83,544],[1826,544]),
      path('mine',56,[962,117],[1080,235],[1080,544]),
      path('carriage',57,[1271,261],[1327,317],[1327,544],[1453,670],[1453,784]),
      path('cave',55,[1558,131],[1558,544],[1703,689],[1740,812]),
      path('spur',77,[349,784],[540,784],[954,544]),
      path('south',76,[83,812],[349,784],[1453,784],[1740,812]),
      path('turntable',77,[817,544],[1231,784],[1231,1040]),
      path('underpass',58,[583,544],[529,695],[529,784],[503,1040]),
      path('yard',57,[817,544],[817,1040]),
      path('camp',59,[1080,544],[1171,655],[1327,544])
    ]
  };
}

function decks(){
  const conduit=[[180,245],[180,153],[406,153],[406,246],[673,246],[673,125],[886,125],[1007,246],[1245,246],[1338,153],[1639,153],[1740,245]];
  return {
    landmarks:[
      high('lock',257,411,141,148),high('switch',508,425,157,164),
      high('terminal',827,435,249,153),low('links',1121,435,168,173),
      low('jump',1409,424,151,154),high('tube',1636,415,112,166),
      low('batteries',217,640,151,93),low('shutter',1421,634,47,83),
      gate(1501,645,104),high('airlock',1638,654,155,148),
      low('bench',301,918,206,117),high('data',644,918,129,106),
      low('pipes',1121,916,172,118),low('dock',1411,917,194,98),low('hub',525,103,116,132)
    ],
    sites:[site('A',180,153,'Régie du hangar','Hangar control'),site('B',1740,812,'Sas des navettes','Shuttle airlock')],
    flow:course(ship,conduit[2],conduit[4],conduit[6],conduit[8],conduit[10]),
    paths:[
      path('circuit',64,...conduit),
      path('void',66,[180,245],[103,245],[103,1040],[1740,1040],[1740,245]),
      path('locks',66,[406,246],[380,272],[380,554],[103,554]),
      path('access',58,[673,246],[644,275],[644,554],[380,554]),
      path('link',50,[1007,246],[993,260],[993,554],[644,554]),
      path('bridge',58,[1245,246],[1265,266],[1265,554],[993,554]),
      path('console',55,[1639,153],[1533,259],[1533,554],[1265,554]),
      path('duct',56,[1533,554],[1740,554]),
      path('short',68,[1501,554],[1501,763],[1740,763]),
      path('teleport',69,[103,763],[470,763],[470,602],[539,602],[539,763],[644,763],[644,671],[993,671],[993,763],[1265,763],[1265,674],[1324,674],[1324,763],[1501,763]),
      path('shuttle',67,[380,554],[380,763],[470,763],[470,1040]),
      path('equipment',49,[644,554],[644,671]),
      path('terminal',73,[820,554],[820,1040]),
      path('platform',52,[993,554],[993,671]),
      path('rig',50,[1265,554],[1265,1040]),
      path('loop',49,[644,763],[644,804],[993,804],[993,763])
    ]
  };
}

function station(){
  const tunnel=[[180,245],[316,109],[501,109],[650,258],[887,258],[951,194],[1144,194],[1233,105],[1437,105],[1577,245],[1740,245]];
  return {
    landmarks:[
      high('filter',231,406,146,160),mound('hive',493,419,158,168),
      low('coach',847,435,391,145),high('signals',1182,418,126,185),
      high('shack',1431,411,172,152),high('shaft',1653,407,112,139),
      mound('buds',229,657,110,93),low('cart',1623,641,133,105),
      mound('lung',322,905,172,125),gate(472,906,104),mound('nest',612,911,152,109),
      low('bench',1095,912,177,106),high('lift',1408,906,155,97),
      low('tanks',1608,910,103,96),mound('creep',733,113,151,118)
    ],
    sites:[site('A',501,109,'Dérivation de la ruche','Hive bypass'),site('B',1740,812,'Sortie du quai','Platform exit')],
    flow:course(tram,tunnel[2],tunnel[3],tunnel[5],tunnel[7],tunnel[9]),
    paths:[
      path('tunnel',64,...tunnel),
      path('belt',58,[180,245],[83,342],[83,777],[157,851],[157,1040],[1740,1040],[1740,812]),
      path('duct',56,[1740,245],[1817,322],[1817,735],[1740,812]),
      path('shaft',58,[316,109],[359,252],[359,573],[83,573]),
      path('relay',61,[650,258],[605,303],[605,573],[359,573]),
      path('line',97,[605,573],[1670,573],[1817,426]),
      path('engine',51,[1079,194],[1079,573]),
      path('booth',58,[1233,105],[1295,223],[1295,573]),
      path('cabin',53,[1577,245],[1577,573]),
      path('hose',58,[359,573],[472,686],[472,1040]),
      path('branch',53,[605,573],[605,754],[472,754]),
      path('passenger',74,[83,777],[472,777],[605,754],[780,754],[851,683],[996,683],[1067,754],[1451,754],[1518,821],[1740,821]),
      path('fork',58,[780,754],[780,1040]),
      path('ducts',57,[851,573],[851,683],[996,683],[996,573]),
      path('access',59,[1295,573],[1199,669],[1199,754],[1256,811],[1256,1040]),
      path('bay',58,[1451,573],[1451,754])
    ]
  };
}

function field(){
  const crest=[[180,245],[339,214],[490,89],[649,148],[781,246],[982,239],[1114,138],[1228,136],[1377,259],[1587,175],[1740,245]];
  return {
    landmarks:[
      mound('bloom',224,442,168,192),mound('trees',475,420,174,140),
      high('beacon',826,432,238,156),mound('crystals',1152,421,166,154),
      high('wreck',1411,428,134,152),mound('cap',1668,445,145,194),
      mound('bud',255,656,138,88),mound('needle',1426,656,51,101),
      gate(1512,652,112),mound('pillar',1650,674,152,132),mound('pool',317,908,204,120),
      low('capsule',628,914,151,93),mound('fruit',1124,910,156,96),
      mound('stems',1430,918,199,116),mound('stones',841,93,164,92)
    ],
    sites:[site('A',490,89,'Sommet du premier filon','First vein summit'),site('B',1740,1040,'Balcon du couchant','Sunset ledge')],
    flow:course(wild,crest[1],crest[3],crest[4],crest[6],crest[8]),
    paths:[
      path('crest',53,...crest),
      path('border',55,[180,245],[84,355],[64,683],[159,871],[159,1040],[1740,1040],[1740,812]),
      path('cloud',57,[1740,245],[1824,378],[1822,661],[1740,812]),
      path('jewel',53,[339,214],[344,405],[372,555],[175,587],[64,683]),
      path('flora',68,[649,148],[602,368],[662,548],[520,624],[372,555]),
      path('meadow',68,[982,239],[1001,399],[980,547],[838,569],[662,548]),
      path('seed',56,[1377,259],[1285,355],[1285,555],[1145,593],[980,547]),
      path('ore',56,[1587,175],[1544,418],[1512,550],[1285,555]),
      path('quartz',52,[1512,550],[1512,795],[1740,812]),
      path('stalk',75,[159,871],[262,765],[507,731],[762,795],[937,783],[1104,727],[1313,768],[1512,795]),
      path('pool',53,[520,624],[507,731],[462,875],[490,1040]),
      path('arch',55,[662,548],[734,706],[837,763],[937,783],[1015,628],[980,547]),
      path('beacon',57,[837,763],[793,906],[817,1040]),
      path('river',60,[1285,555],[1328,678],[1313,768],[1258,903],[1260,1040]),
      path('wind',53,[838,569],[902,668],[837,763])
    ]
  };
}
const layouts=new Map([[ark,port],[shear,vats],[illal,bazaar],[pyrrhus,boulevard],[edn,railhead],[ship,decks],[tram,station],[wild,field]]);

// Substrate, walking surface, kerb, shadow, local pigment, lamp.
const colors={
  [ark]:['#216571','#68767b','#eec99c','#182c40','#ce5033','#ffcc54'],
  [shear]:['#412f48','#756466','#dfbc79','#24192f','#e17935','#ccff73'],
  [illal]:['#ca905d','#f3be80','#784442','#492a39','#be4447','#69f6ec'],
  [pyrrhus]:['#292932','#53505a','#b48b6b','#171823','#a7382d','#ff7a47'],
  [edn]:['#184638','#997454','#e3b476','#172632','#e49c2b','#ff6844'],
  [ship]:['#152538','#424f5e','#6dcba9','#0d1728','#7376a2','#84fbc0'],
  [tram]:['#261f34','#405771','#6da0bb','#151422','#b79841','#51ffff'],
  [wild]:['#b74558','#ffae72','#ffe7a7','#6c2546','#297084','#98fff2']
};
const deep='#141b29',steel='#4e5e70',silver='#a7bcca',ice='#ccfbff',rust='#993f34',sand='#e2ab6a';
const iron='#283749',aqua='#60ffff',brass='#a37844',pea='#afda53',lava='#fd623b',bone='#ead5ae';
const both=[-1,1];

function straps(c,points,width,base,top){
  line(c,points,deep,width+4);
  line(c,points,base,width);
  line(c,points,top,Math.max(1,width/3));
}
function cables(c,points,tint){
  for(const d of [0,7])line(c,points.map(([x,y])=>[x,y+d]),tint,3);
}
function caution(c,x,y,w,tint=gold){
  rect(c,x,y,w,12,deep);
  for(let i=3;i<w-14;i+=16)poly(c,[[x+i,y+11],[x+i+6,y+1],[x+i+13,y+1],[x+i+7,y+11]],tint,null);
}
function rail(c,points,lamp){
  line(c,points,deep,47);
  line(c,points,'#84583c',39);
  c.setLineDash([6,14]);
  line(c,points,'#30262e',53);
  c.setLineDash([]);
  line(c,points,silver,33);
  line(c,points,deep,24);
  line(c,points,'#694137',16);
  c.setLineDash([20,104]);line(c,points,lamp,4);c.setLineDash([]);
}
function ring(c,x,y,r,tint){
  oval(c,x,y,r,r*.56,null,tint,3);
  for(let i=0;i<16;i++){
    const a=TAU*i/16;
    line(c,[[x+r*Math.cos(a),y+r*.56*Math.sin(a)],[x+(r+11)*Math.cos(a),y+(r+11)*.56*Math.sin(a)]],tint,4);
  }
}
function blade(c,x,y,dx,dy,col){
  poly(c,[[x,y],[x+dx*.33-3,y+dy*.6],[x+dx,y+dy],[x+dx*.68+3,y+dy*.6]],col,null);
}
function meadow(c,w){
  const dry=w===illal;
  for(let i=0;i<860;i++){
    const x=(i*321+219*Math.sin(i))%1912,y=(i*183+129*Math.cos(i*17))%1106;
    if(dry){
      const size=20+17*Math.cos(i);
      line(c,[[x-size,y+4],[x,y],[x+size,y+4]],i%2?'#f2c3858c':'#b9765266',2);
    }else{
      const tones=w===wild?['#ee8340','#f46255','#ff8a7f','#ffca53']:w===edn?
        ['#347442','#215c53','#648641','#9ca94b']:['#722d49','#8b4960','#ac7968','#b4c454'];
      for(let j=0;j<4;j++)blade(c,x+j*4,y,j*6-10,-9-(i*j)%17,tones[(i+j)%4]);
      if(i%7===0)rect(c,x+3,y-20,6,6,cream);
    }
  }
}
function substrate(c,w){
  const [base,,,shade,,lamp]=colors[w];
  rect(c,0,0,1920,1140,base);
  if(w===ark){
    for(let i=0;i<415;i++){
      const x=i*197%1871,y=i*i*113%1111;
      rect(c,x,y,18+i%61,2,i%3?'#3dc4b377':'#10293866');
      rect(c,x+17,y+6,10,3,'#77ede371');
    }
    for(const x of [372,1142,1455]){
      for(let i=0;i<1110;i+=70){
        floor(c,x,i,42,66,'#41536a');rect(c,x+18,i+7,5,45,'#a8b7b9');
      }
    }
  }else if([illal,shear,edn,wild].includes(w)){
    const patch=w===illal?'#ffe59354':w===edn?'#3767357f':w===shear?'#73476083':'#fb744e75';
    for(let i=0;i<47;i++){
      const x=89+i*293%1763,y=49+i*279%1050;
      oval(c,x,y,96+i%9*13,57+i%5*11,patch);
      oval(c,x+32,y+9,82,38,patch);
    }
    meadow(c,w);
    if(w===wild){
      const stream=[[0,812],[272,930],[542,818],[739,815],[989,618],[1194,588],[1491,309],[1910,363]];
      for(const [size,col] of [[85,'#932e4b'],[73,cream],[64,'#3accca'],[40,'#1b8caa']])line(c,stream,col,size);
    }else if(w===shear){
      for(const y of [612,982])straps(c,[[45,y],[371,y],[460,y-89],[872,y-89],[1052,y+22],[1460,y+22],[1730,y-68]],15,'#825147','#efa655');
    }
  }else{
    const panel=w===ship?94:w===tram?128:72;
    for(let x=0;x<1910;x+=panel)for(let y=0;y<1100;y+=68){
      floor(c,x,y,panel-3,65,base,shade);
      rect(c,x+1,y+1,panel-7,2,'#b7c8db24');
      if(w!==pyrrhus){
        for(const z of [x+6,x+panel-11])rect(c,z,y+55,4,4,steel);
        if((x/panel+y/68)%5===0)rect(c,x+12,y+7,30,3,lamp+'69');
      }
    }
    if(w===ship){
      for(const y of [296,604,886])for(let i=0;i<3;i++){
        straps(c,[[41,y+i*13],[558,y+i*13],[637,y-79+i*13],[1656,y-79+i*13],[1831,y+96+i*13]],7,steel,'#84bbb4');
      }
    }else if(w===pyrrhus){
      for(const [x,y] of [[554,610],[960,375],[1620,684],[252,188],[732,935],[1207,771]]){
        oval(c,x,y,124,80,'#160d174c');
        for(let i=0;i<62;i++){
          const a=i*13.4,xx=x+140*Math.sin(a),yy=y+86*Math.cos(a);
          poly(c,[[xx-7,yy],[xx+6,yy-5],[xx+12,yy+6]],i%2?'#513f3b':'#6d5851',deep,1);
        }
      }
    }else{
      const tendrils=[[101,133],[488,431],[610,555],[396,943],[727,1077]];
      line(c,tendrils,'#391d38',229);
      for(let i=0;i<8;i++){
        const tube=tendrils.map(([x,y],j)=>[x+Math.sin(j*17+i)*94,y+Math.cos(j+i)*46]);
        straps(c,tube,14,'#71304a','#bf5551');
      }
    }
  }
  for(let i=0;i<1540;i++){
    const x=i*253.71%1901,y=i*363.27%1102;
    rect(c,x,y,2+i%8,2,i%2?'#ede0cf4a':'#240c2444');
  }
}

// Distinct markings break up long runs and point back towards the landmark.
function paving(c,w,ways){
  const [,tint,trim,shade,,lamp]=colors[w];
  const natural=[wild,shear,illal].includes(w);
  c.lineCap=natural?'round':'butt';
  c.lineJoin=natural?'round':'bevel';
  for(const [delta,col] of [[12,shade+'c2'],[8,trim],[3,shade],[-1,tint]]){
    for(const p of ways)line(c,p.points,col,p.width+delta);
  }
  for(const {points,width,id} of ways){
    if(w===edn&&['upper','south','spur','turntable'].includes(id)){
      rail(c,points,lamp);continue;
    }
    if(w===tram&&id==='line'){
      rail(c,points,lamp);continue;
    }
    if(!natural){
      c.setLineDash([2,w===ark?12:32]);
      line(c,points,'#0e12254a',width-3);
      c.setLineDash([10,42]);line(c,points,trim+'d7',3);c.setLineDash([]);
    }else{
      c.setLineDash([2,w===illal?13:18]);
      line(c,points,shade+'43',w===illal?24:4);c.setLineDash([]);
    }
  }
  c.lineCap='butt';
  for(const {points} of ways)for(let i=1;i<points.length;i++){
    const [x,y]=points[i-1],[u,v]=points[i],len=Math.hypot(u-x,v-y);
    for(let j=0;j<len/13;j++){
      rect(c,x+(u-x)*j*13/len+Math.cos(j*2.7)*21,y+(v-y)*j*13/len+Math.sin(j*3.1)*12,2+j%5,2,j%2?'#ffeddc57':'#26182b45');
    }
  }
}
function markings(c,w){
  if(w===ark){
    caution(c,636,534,437); caution(c,719,791,251);
    for(const d of both){
      const a=820+107*d;
      poly(c,[[a-23,681],[a,653],[a+23,681],[a+12,681],[a+12,710],[a-12,710],[a-12,681]],'#ffe6b799',null);
    }
    for(const x of [613,1016])for(const y of [601,731])ring(c,x,y,18,cream);
  }else if(w===shear){
    for(let i=0;i<11;i++){
      const x=537+49*i,y=725-i*13+Math.sin(i*3)*51;
      oval(c,x,y,18,14,'#29182c',sand,1.5);
      for(let j=-1;j<2;j++)poly(c,[[x-9+j*14,y-11],[x-10+j*14,y-36+Math.abs(j)*7],[x+3+j*14,y-12]],deep,sand,1);
    }
    for(const x of [310,809,1171])for(let i=0;i<23;i++){
      oval(c,x+94*Math.sin(i*4),600+70*Math.cos(i*1.7),3+i%3,2+i%3,'#c7fc718d');
    }
  }else if(w===illal){
    for(const [x,y] of [[820,707],[470,671],[1245,749],[930,227]]){
      const star=Array.from({length:16},(_,i)=>[x+(i%2?25:54)*Math.sin(i*TAU/16),y+(i%2?16:33)*Math.cos(i*TAU/16)]);
      poly(c,star,'#b95445',cream,3);oval(c,x,y,12,8,'#338e85',cream,2);
    }
    for(const x of [349,599,1053,1305])for(let i=0;i<9;i++){
      rect(c,x-27,329+16*i,54,4,'#844239a6');rect(c,x-27,333+16*i,54,3,cream);
    }
  }else if(w===pyrrhus){
    ring(c,820,684,158,'#f8e9ba88');ring(c,820,684,142,'#f8e9ba88');
    for(const x of [472,1110])for(let i=0;i<6;i++)rect(c,x+i*17,685,8,83,'#d7c6a194');
    for(const x of [766,866])for(let i=0;i<5;i++)rect(c,x,828+i*44,6,26,sand);
    for(let i=0;i<3;i++)line(c,[[720,630+i*26],[820,591+i*26],[920,630+i*26]],'#ede2bd88',10);
    cables(c,[[108,798],[404,798],[638,706],[1045,706],[1279,798],[1740,798]],'#4429329a');
  }else if(w===edn){
    for(const x of [546,924,1204]){
      oval(c,x,784,34,25,steel,deep,3);oval(c,x,784,23,16,iron,sand,2);
      line(c,[[x-16,791],[x+16,777]],gold,4);
    }
    caution(c,626,512,412);
    for(let i=0;i<50;i++){
      const x=478+i*16,y=715+Math.cos(i*.12)*66;
      blade(c,x,y,-16+i%31,-12+i%19,i%2?'#639138':'#aae762');
    }
  }else if(w===ship){
    ring(c,820,675,92,'#7ffbca');ring(c,820,675,58,'#6eafd8');
    for(let i=0;i<6;i++)rect(c,811,549+15*i,18,7,'#acfadd');
    for(const d of both){
      const x=820+192*d;
      line(c,[[x+132*d,708],[x,708],[x-35*d,672],[x-109*d,672]],aqua,3);
      oval(c,x,708,7,7,ice,steel);
    }
  }else if(w===tram){
    caution(c,620,611,555);
    for(let i=0;i<18;i++)rect(c,628+31*i,520,14,4,ice);
    // Veins grow out from two masses. Do not mask the alternate
    // corridor through the western hive or the switch on the platform.
    c.save();c.lineJoin='round';c.lineCap='round';
    for(const root of [[[472,477],[441,527],[388,567],[333,686],[299,770],[331,842],[314,929]],
                        [[709,467],[656,497],[524,512],[478,583],[504,653],[566,713],[610,878]]]){
      for(let i=0;i<6;i++){
        const tube=root.map(([x,y],j)=>[x+22*Math.sin(9*i+j*14),y+18*Math.cos(i+j*7)]);
        straps(c,tube,5+i,'#582142',i%3?'#914156':'#e68449');
        const [x,y]=tube[i+1];
        const d=i%2?-1:1;
        straps(c,[[x,y],[x+38*d,y+15],[x+65*d,y-9],[x+79*d,y-10]],4,'#582142','#c04a51');
        oval(c,x+39*d,y+15,6,6,'#ed915b',ink);
      }
    }
    c.restore();
  }else{
    for(const [x,y,a] of [[455,824,.12],[738,821,.36],[913,698,-.22],[1279,505,.15],[1519,349,.1]]){
      at(c,x,y,()=>{
        c.rotate(a);
        for(let i=-3;i<4;i++){
          rect(c,-26,i*15-6,52,13,'#c67562');
          rect(c,-26,i*15-6,52,3,bone);
        }
        for(const d of both)rect(c,24*d-2,-53,4,102,'#864052');
      });
    }
    for(let i=0;i<3;i++)ring(c,829,617,56+i*33,cream);
    for(let i=0;i<119;i++){
      const x=281+1333*(.5+.5*Math.sin(i*39)),y=676+101*Math.cos(i*1.31);
      blade(c,x,y,8,-11,i%2?'#ffe0ae':'#c22759');
    }
  }
}

function ground(c,room,layout){
  drawBiomeGround(c,room,layout);
  const w=room.universe;
  c.save();c.translate(0,FOOT);
  c.beginPath();c.rect(19,5,1850,1084);c.clip();
  c.lineJoin='round';
  substrate(c,w);
  if(w===ark){
    for(const b of layout.landmarks){
      if(b.id==='boat'||b.id.startsWith('outer-'))continue;
      const x=b.x-b.w/2-13,y=b.y-b.h/2-12;
      floor(c,x,y,b.w+26,b.h+29,'#3f505f');
      vents(c,x+3,y+1,b.w+24,b.h+26,15,'#2c3c4a');
      rect(c,x+3,y+b.h+19,b.w+20,5,sand);
    }
  }
  const ways=layout.paths.filter(p=>!p.id.startsWith('outer-'));
  for(const p of layout.paths.filter(p=>['outer-entrance','outer-market-road'].includes(p.id)||p.id.startsWith('outer-link-')))ways.push(p);
  paving(c,w,ways);
  markings(c,w);
  for(const b of layout.landmarks){
    if(b.id==='pass'||b.id.startsWith('outer-'))continue;
    oval(c,b.x+9,b.y+b.h*.39,b.w*.54,b.h*.27,'#0e102879');
  }
  c.restore();
}

// Front elevations. All attachment coordinates below are local to the
// front edge of the footprint, with a top-left key light.
function plate(c,x,y,w,h,tint,lit=silver){
  floor(c,x,y,w,h,tint);
  rect(c,x,y,w,3,lit);rect(c,x,y,4,h,'#fff8dd46');
  rect(c,x+w-5,y,5,h,'#10173355');rect(c,x,y+h-5,w,5,'#10173362');
  if(w>40)for(const u of [x+6,x+w-9]){
    rect(c,u,y+7,3,3,deep);if(h>28)rect(c,u,y+h-11,3,3,deep);
  }
}
function vents(c,x,y,w,h,gap=8,col=deep){
  for(let i=0;i<w-3;i+=gap)rect(c,x+i,y,3,h,col);
}
function lamp(c,x,y,col=gold,size=5){
  oval(c,x,y,size+3,size+3,deep);
  oval(c,x,y,size,size,col);
  glow(c,x,y,size*3,col+'83');rect(c,x-size*.5,y-size*.5,size,size*.6,cream);
}
function wheel(c,x,y,r,tint=silver){
  oval(c,x,y,r,r,deep,ink,3);oval(c,x,y,r*.79,r*.79,iron,tint,3);
  for(let i=0;i<8;i++){
    const a=TAU*i/8;
    oval(c,x+r*.55*Math.cos(a),y+r*.55*Math.sin(a),2.5,2.5,tint);
  }
  oval(c,x,y,r*.28,r*.28,tint,ink);
}
function latch(c,b,w){
  const [,tint,trim,,body,lit]=colors[w],r=b.w/2-9;
  for(const d of both){
    plate(c,d*r-9,-58,18,57,body,trim);
    plate(c,d*r-12,-19,24,18,tint,trim);
    lamp(c,d*r,-52,b.opened?'#81ff91':'#ff533d');
  }
  if(b.opened){
    for(let i=0;i<5;i++)rect(c,-3,-35+i*8,6,4,lit);
    return;
  }
  plate(c,-r+6,-39,2*r-12,31,tint,trim);
  if(w===shear||w===tram){
    for(let i=-1;i<2;i++)straps(c,[[-r+8,-21+i*7],[-12,-23-i*7],[r-8,-21+i*7]],5,body,lit);
  }else if(w===wild){
    for(let x=10-r;x<r-10;x+=12)poly(c,[[x,-10],[x+5,-39],[x+10,-10]],lit,null);
  }else if(w===illal){
    for(let i=-r+9;i<r-10;i+=13)rect(c,i,-36,6,25,body);
  }else caution(c,6-r,-28,2*r-12,lit);
  lamp(c,0,-24,lava,8);
}
function container(c,x,y,w,h,tint){
  plate(c,x,y,w,h,tint,bone);
  for(let i=x+10;i<x+w-9;i+=12){
    rect(c,i,y+6,3,h-14,'#29163366');
    rect(c,i+3,y+6,2,h-14,'#fff8dd4d');
  }
  for(const u of [x+6,x+w-10])rect(c,u,y+4,4,h-9,silver);
  floor(c,x+w-33,y+10,20,11,cream);
  rect(c,x+w-29,y+14,11,3,rust);
}
function drum(c,x,y,r,h,base,trim){
  rect(c,x-r-2,y-h,r*2+4,h,ink);
  oval(c,x,y,r,r*.28,base,ink,3);
  rect(c,x-r,y-h,r*2,h,base);
  rect(c,x-r*.64,y-h,r*.33,h,'#fdfac441');
  rect(c,x+r*.42,y-h,r*.5,h,'#17153251');
  for(const dy of [-h*.76,-h*.23]){
    rect(c,x-r,y+dy,2*r,5,ink);rect(c,x-r,y+dy,2*r,3,trim);
  }
  oval(c,x,y-h,r,r*.29,trim,ink,2);
  oval(c,x,y-h,r*.72,r*.18,base,ink,1);
}

function portArt(c,{id}){
  const coral='#d45139',white='#e5dcc7',sea='#2f96a1';
  if(id==='bridge'){
    for(const d of both){
      container(c,89*d-53,-174,106,65,d<0?sea:coral);
      container(c,90*d-59,-104,118,98,d<0?coral:sea);
      lamp(c,d*130,-189,lava);
      straps(c,[[123*d,-14],[123*d,-166],[65*d,-166],[65*d,-43]],12,steel,silver);
    }
    plate(c,-153,-124,306,25,white,gold);
    for(let i=0;i<8;i++){
      const x=-150+i*37;
      line(c,[[x,-103],[x+18,-121],[x+37,-103]],iron,5);
    }
    plate(c,-50,-97,100,75,deep,steel);
    for(let i=0;i<7;i++)rect(c,-39,-92+i*9,78,3,iron);
    for(let i=0;i<5;i++)plate(c,-33-i*5,-39+i*8,66+i*10,6,steel,bone);
    caution(c,-52,-95,104);
    for(const d of both)lamp(c,d*52,-93,gold);
  }else if(id==='crane'){
    for(const d of both)straps(c,[[d*54,-6],[d*21,-140],[0,-179]],12,brass,gold);
    plate(c,-41,-56,78,52,coral);plate(c,-36,-51,67,22,deep,ice);
    plate(c,-71,-178,143,17,brass,gold);
    cables(c,[[63,-159],[63,-91]],deep);
    wheel(c,63,-85,11);
    line(c,[[63,-81],[63,-64],[51,-64],[51,-72]],silver,5);
  }else if(id==='bunk'){
    container(c,-109,-68,219,65,coral);container(c,-89,-134,163,61,white);
    for(let i=0;i<4;i++)plate(c,-69+i*32,-119,25,28,iron,aqua);
    poly(c,[[-114,-78],[44,-78],[71,-54],[-107,-54]],sea);
    for(let i=0;i<5;i++)rect(c,-94+34*i,-76,11,20,white);
    line(c,[[-89,-6],[-89,-56],[52,-56],[52,-6]],iron,6);
  }else if(id==='fan'){
    plate(c,-49,-77,98,73,sea);vents(c,-40,-67,80,54);
    for(let i=0;i<6;i++)at(c,0,-126,()=>{
      c.rotate(i*TAU/6);
      poly(c,[[-3,-7],[-22,-49],[5,-57],[13,-31],[3,-7]],white);
    });
    wheel(c,0,-126,15,coral);
  }else if(id==='boat'){
    poly(c,[[-101,-44],[-67,-76],[81,-76],[107,-50],[64,-6],[-72,-6]],white,ink,4);
    poly(c,[[-100,-46],[106,-50],[74,-19],[-79,-19]],coral);
    plate(c,-41,-100,72,48,sea,bone);rect(c,-35,-93,57,23,iron);
    for(const d of both)wheel(c,63*d,-31,17);
  }else if(id==='pilot'){
    plate(c,-73,-84,146,80,iron);plate(c,-80,-128,160,63,white);
    for(let i=0;i<5;i++)plate(c,-75+i*31,-120,26,38,sea,ice);
    plate(c,-62,-63,37,59,coral);vents(c,1,-45,60,27,6,silver);
    straps(c,[[54,-128],[54,-166]],3,silver,white);lamp(c,54,-168,lava);
  }else if(id==='coil'){
    plate(c,-59,-31,119,28,sea);
    for(let i=-1;i<2;i++)wheel(c,33*i,-45-Math.abs(i)*5,29,sand);
  }else if(id==='anchor'){
    plate(c,-74,-61,148,55,iron);caution(c,-72,-23,144);
    line(c,[[-51,-61],[-21,-42],[0,-61],[21,-42],[51,-61]],white,8);
    line(c,[[0,-46],[0,-99]],white,9);oval(c,0,-101,10,10,iron,white,6);
  }else if(id==='drums'){
    for(const d of both)drum(c,23*d,-8,22,69,d<0?coral:sea,silver);
  }else if(id==='lock'){
    plate(c,-19,-85,38,80,iron);wheel(c,0,-59,17,coral);caution(c,-16,-24,32);
  }else if(id==='stack'){
    container(c,-60,-63,120,59,white);container(c,-56,-123,114,56,sea);
    container(c,-67,-183,116,56,coral);
  }else if(id==='freight')container(c,-61,-81,122,78,coral);
  else if(id==='orange'){
    container(c,-107,-86,214,82,'#e48b36');wheel(c,44,-31,24);wheel(c,83,-27,21);
  }else{
    container(c,-76,-85,152,82,sea);caution(c,-58,-29,102);
  }
}

// Botanical colonies on Shear grow in fives. Tram growth has a segmented
// shell and extends a network of raised veins over the platform.
function sacs(c,x,y,r,alien){
  for(let i=-2;i<3;i++){
    const u=x+i*r*.53,t=y-Math.abs(i%2)*r*.58;
    oval(c,u,t,r*.47,r*.76,alien?'#ad405b':'#6d4669',deep,3);
    oval(c,u,t-r*.16,r*.33,r*.46,alien?'#ff8b38':'#bfda4c',deep);
    oval(c,u-3,t-r*.4,r*.15,r*.2,cream);
  }
}
function stone(c,x,y,r,h,base,light){
  poly(c,[[x-r,y],[x-r*.79,y-h*.69],[x-r*.29,y-h],[x+r*.69,y-h*.83],[x+r,y-h*.41],[x+r*.83,y]],base,deep,3);
  poly(c,[[x-r*.79,y-h*.69],[x-r*.29,y-h],[x+r*.69,y-h*.83],[x+r*.12,y-h*.51]],light,null);
  poly(c,[[x+r*.12,y-h*.51],[x+r*.69,y-h*.83],[x+r,y-h*.41],[x+r*.83,y],[x+r*.29,y]],'#150b2d53',null);
}
function vatsArt(c,{id}){
  const violet='#703351',chartreuse='#c0f54d',copper='#cb7334';
  if(id==='tuns'){
    for(const d of both){
      const x=105*d;
      drum(c,x,-17,53,134,steel,copper);
      plate(c,x-27,-130,54,94,deep,brass);
      for(let j=0;j<5;j++)rect(c,x-22,-52-14*j,43,9,j<4?chartreuse:'#439360');
      straps(c,[[x,-149],[x,-179],[d*36,-179],[d*36,-92]],15,iron,bone);
      for(let i=0;i<3;i++)oval(c,x-11+i*12,-104+i*17,4,4,cream,pea);
    }
    drum(c,0,-18,55,105,copper,gold);
    wheel(c,0,-70,33,bone);
    line(c,[[0,-70],[12,-81]],gold,4);
    straps(c,[[-158,-22],[-47,-22],[-35,-10],[35,-10],[47,-22],[158,-22]],9,iron,bone);
    lamp(c,0,-114,chartreuse);
  }else if(id==='small'){
    drum(c,-33,-17,53,95,copper,gold);drum(c,46,-12,39,132,iron,sand);
    straps(c,[[-37,-117],[-37,-139],[46,-139]],12,iron,silver);
    wheel(c,-34,-60,25,pea);caution(c,11,-39,70);
  }else if(id==='pump'){
    plate(c,-59,-72,118,67,'#705361',copper);wheel(c,-13,-52,39,sand);
    straps(c,[[49,-8],[49,-108],[-36,-108],[-36,-85]],14,copper,gold);
    lamp(c,47,-78,chartreuse);
  }else if(id==='jack'){
    for(const d of both){
      straps(c,[[d*49,-9],[0,-140]],11,iron,bone);
      line(c,[[d*35,-63],[-d*22,-109]],steel,7);
    }
    poly(c,[[-68,-161],[50,-134],[64,-101],[47,-91],[37,-116],[-68,-137]],copper,ink,4);
    wheel(c,0,-133,19,bone);plate(c,-67,-144,25,57,steel);
    rect(c,50,-95,5,88,iron);
  }else if(id==='spine'||id==='teeth'||id==='rocks'){
    const h=id==='rocks'?64:id==='spine'?176:142;
    for(let i=-1;i<2;i++){
      const size=h*(1-Math.abs(i)*.45);
      stone(c,45*i,-8,35,size,id==='teeth'?'#764359':violet,'#bf7769');
      if(id!=='rocks')blade(c,45*i,-10,28,-size*.71,chartreuse);
    }
    if(id==='teeth')sacs(c,0,-27,23,false);
  }else if(id==='eggs')sacs(c,0,-36,30,false);
  else if(id==='pollen'){
    for(let i=-4;i<=4;i++)blade(c,3*i,-1,i*15,-109+Math.abs(i)*15,pea);
    sacs(c,0,-21,24,false);
  }else if(id==='pit'){
    oval(c,0,-37,74,35,violet,deep,4);
    oval(c,0,-33,58,25,deep,chartreuse,4);
    for(let i=0;i<8;i++)oval(c,39*Math.cos(i),-32+17*Math.sin(i),5,4,chartreuse);
  }else if(id==='duct'){
    drum(c,0,-10,34,72,copper,silver);wheel(c,0,-48,19);
  }else if(id==='pipe'){
    for(let i=0;i<3;i++)straps(c,[[-85,-12-i*14],[-85,-64-i*14],[76,-64-i*14],[76,-10]],10,steel,copper);
    wheel(c,38,-41,30);
  }else if(id==='rack'){
    plate(c,-91,-80,182,76,iron);
    for(let i=0;i<5;i++)drum(c,-70+35*i,-14,16,108,i%2?steel:brass,chartreuse);
  }else{
    for(let i=-1;i<2;i++)drum(c,i*39,-9,18,114+(i===0?36:0),rust,copper);
    straps(c,[[-62,-23],[62,-23]],12,iron,sand);
  }
}

function canopy(c,x,y,width,tint){
  const w=width/10;
  for(let i=0;i<10;i++){
    const col=i%2?tint:cream;
    const u=x+i*w;
    poly(c,[[u+8,y-42],[u+w+8,y-42],[u+w,y],[u,y]],col,ink,1.5);
    oval(c,u+w/2,y,w*.5,8,col,ink,1.6);
  }
  rect(c,x+8,y-46,width,5,iron);
}
function radar(c,x,y,r){
  plate(c,x-4,y,8,47,steel);
  poly(c,[[x-r,y+r*.25],[x+r*.69,y-r*.79],[x+r*.65,y],[x+r*.31,y+r*.34],[x-r*.47,y+r*.47]],silver,ink,3);
  line(c,[[x-r*.21,y+r*.19],[x-r*.42,y-r*.55]],iron,5);
  lamp(c,x-r*.42,y-r*.55,aqua);
}
function jars(c,x,y,r,col){
  oval(c,x,y-r,r,r,col,ink,3);
  floor(c,x-r*.62,y-r*2.08,r*1.24,r*.54,col);
  oval(c,x,y-r*2.09,r*.8,r*.21,ink,sand,3);
  rect(c,x-r*.87,y-r*1.15,r*1.74,5,cream);
}
function marketArt(c,{id}){
  const cherry='#c54a3e',lime='#43958e',ochre='#a96042',lapis='#42628c';
  if(id==='terrace'){
    plate(c,-164,-136,328,128,ochre,sand);
    plate(c,-156,-169,312,35,sand,cream);
    for(let i=0;i<7;i++)plate(c,-148+i*45,-182,25,24,bone,cream);
    for(const d of both){
      const x=101*d;
      plate(c,x-48,-100,96,79,iron,sand);canopy(c,x-55,-79,110,d<0?cherry:lime);
      for(let j=-1;j<2;j++)jars(c,x+j*27,-20,12,j===0?lime:sand);
      floor(c,x-51,-21,102,19,brass);
    }
    const arch=[[-41,-8],[-41,-98],[-30,-121],[0,-142],[30,-121],[41,-98],[41,-8]];
    poly(c,arch,iron,deep,8);line(c,arch,cream,4);
    for(let i=0;i<8;i++)plate(c,-32-i*2,-74+i*10,64+i*4,7,ochre,sand);
    poly(c,[[-14,-153],[0,-167],[14,-153],[0,-139]],aqua,deep,3);
  }else if(id==='mast'){
    plate(c,-50,-67,100,66,ochre,sand);
    for(const d of both)plate(c,d*34-14,-195,28,139,steel,bone);
    plate(c,-11,-226,22,188,iron);
    for(const y of [-177,-121,-89])plate(c,-66,y,132,15,brass,sand);
    for(let i=0;i<4;i++)rect(c,-4,-209+i*20,8,11,aqua);
    lamp(c,0,-227,aqua,7);
    vents(c,-34,-48,68,31,9);
  }else if(id==='dish'){
    plate(c,-62,-95,124,91,ochre,cream);
    for(let i=-1;i<2;i++)plate(c,36*i-11,-78,22,52,iron,bone);
    radar(c,0,-146,59);
    plate(c,-64,-99,128,16,sand);
  }else if(id==='tent'){
    plate(c,-77,-101,154,95,brass,sand);
    poly(c,[[-83,-96],[-31,-131],[23,-159],[54,-114],[83,-96]],lapis,ink,3);
    plate(c,-46,-94,92,87,deep,sand);
    canopy(c,-83,-64,164,lapis);
    for(let i=-2;i<3;i++)jars(c,i*28,-6,13,i%2?ochre:lime);
  }else if(id==='west'||id==='east'||id==='sandstone'){
    const high=id==='sandstone'?62:id==='west'?168:117;
    const spread=id==='sandstone'?68:46;
    for(let i=-1;i<2;i++){
      const size=high*(1-.28*Math.abs(i));
      stone(c,spread*i,-3,spread*.72,size,ochre,sand);
      for(let j=1;j<=3;j++)rect(c,spread*(i-.46),-size*j/5,spread*.96,3,'#5528317c');
    }
    if(id!=='sandstone')line(c,[[-49,-high*.61],[2,-high*.42],[55,-high*.57]],cream,4);
  }else if(id==='pots'){
    for(let i=-1;i<2;i++)jars(c,i*53,-6,i===0?29:22,i===0?lime:ochre);
  }else if(id==='rugs'){
    plate(c,-69,-104,138,101,brass,sand);
    for(let i=-1;i<2;i++){
      const x=44*i;
      floor(c,x-18,-94,36,81,i===0?cherry:lapis);
      poly(c,[[x,-78],[x+13,-55],[x,-32],[x-13,-55]],sand,cream,2);
      vents(c,x-15,-22,31,13,6,cream);
    }
  }else if(id==='stall'){
    plate(c,-45,-85,90,81,iron,sand);
    canopy(c,-53,-55,104,cherry);
    floor(c,-51,-25,102,23,ochre);
  }else if(id==='bales'){
    for(let i=-1;i<2;i++){
      plate(c,i*39-18,-68,36,63,i===0?lime:sand);
      rect(c,i*39-18,-38,36,8,iron);rect(c,i*39-3,-68,6,63,iron);
    }
  }else if(id==='mill'){
    drum(c,0,-15,43,82,ochre,sand);
    for(let i=0;i<5;i++)at(c,0,-89,()=>{
      c.rotate(i*TAU/5);plate(c,-7,-45,15,37,bone,sand);
    });
    wheel(c,0,-89,11,lime);
  }else if(id==='potsherd'){
    for(let i=-1;i<2;i++)plate(c,-82,-55+i*20,164,16,i===0?cherry:ochre,sand);
    jars(c,-31,-16,26,lapis);jars(c,44,-12,21,sand);
  }else{
    plate(c,-59,-91,118,86,brass,sand);
    canopy(c,-62,-58,124,lime);vents(c,-49,-44,99,36,10,iron);
  }
}

function cityArt(c,{id}){
  const brick='#65444b',charcoal='#35303d',amber='#ff8d32',red='#a0352d';
  if(id==='pad'){
    // A ribbed landing skid, with a folded wing on each side.
    plate(c,-190,-57,380,51,charcoal,silver);
    for(const d of both){
      at(c,0,0,()=>{
        c.scale(d,1);
        poly(c,[[51,-69],[106,-129],[151,-111],[185,-166],[194,-166],[183,-31],[71,-26]],steel,deep,5);
        poly(c,[[64,-66],[160,-123],[181,-83],[128,-41]],iron);
        line(c,[[94,-57],[156,-83],[161,-70],[112,-49]],silver,6);
        wheel(c,126,-106,42,silver);
        oval(c,126,-106,24,24,deep,amber,5);
        for(let i=0;i<6;i++)line(c,[[126,-106],[126+19*Math.sin(i*TAU/6),-106+19*Math.cos(i*TAU/6)]],rust,4);
        lamp(c,175,-45,amber,7);
      });
    }
    poly(c,[[-66,-76],[-44,-144],[44,-144],[66,-76],[39,-27],[-39,-27]],iron,deep,5);
    poly(c,[[-53,-77],[-33,-125],[33,-125],[53,-77],[35,-54],[-35,-54]],'#699299',deep,4);
    rect(c,-5,-127,10,86,deep);
    poly(c,[[-59,-56],[0,-35],[59,-56],[38,-14],[-38,-14]],steel,deep,3);
    for(const d of both)lamp(c,d*35,-36,amber,6);
    for(const x of [-178,77])caution(c,x,-24,101,bone);
  }else if(id==='chimney'||id==='spire'){
    const h=id==='chimney'?169:117;
    for(const i of both){
      drum(c,28*i,-13,27,h+i*13,brick,red);
      lamp(c,27*i,-h-i*13-13,amber);
    }
    plate(c,-62,-63,124,61,iron);
    vents(c,-53,-49,106,38,10,steel);
  }else if(id==='ministry'||id==='block'){
    const h=id==='ministry'?158:119;
    plate(c,-61,-h,122,h-4,charcoal,steel);
    for(let i=0;i<4;i++)for(let j=0;j<3;j++)
      floor(c,-49+28*i,-h+16+j*26,15,18,(i+2*j)%3===1?amber:iron);
    for(const d of both){
      plate(c,d*57-7,-h-11,14,h+9,steel,bone);
      poly(c,[[d*20,-h+8],[d*44,-h+8],[d*44,-52],[d*32,-60],[d*20,-52]],red);
    }
    plate(c,-22,-48,44,47,deep);caution(c,-21,-44,44,amber);
  }else if(id==='siren'){
    plate(c,-54,-67,108,63,brick);
    for(const d of both){
      straps(c,[[d*36,-52],[d*11,-180]],13,iron,silver);
      poly(c,[[d*16,-138],[d*55,-171],[d*61,-103],[d*17,-117]],steel,deep,4);
      oval(c,d*57,-136,9,32,charcoal,amber,3);
      lamp(c,d*31,-35,amber,7);
    }
    lamp(c,0,-185,lava,9);
    caution(c,-52,-20,105,amber);
  }else if(id==='ruin'){
    for(let i=-2;i<=2;i++){
      const h=65+Math.abs(i)*34;
      plate(c,27*i-11,-h,23,h-3,brick,sand);
      floor(c,i*27-5,-h+12,10,28,iron);
    }
    stone(c,-25,-7,42,52,steel,silver);stone(c,33,-7,27,42,brick,sand);
  }else if(id==='blast'){
    for(let i=0;i<12;i++){
      const a=i/12*TAU;
      stone(c,56*Math.cos(a),-48+36*Math.sin(a),23,24+i%3*7,brick,steel);
    }
    oval(c,0,-59,52,29,deep,rust,3);glow(c,0,-64,53,'#ff6303a0');
  }else if(id==='wreck'){
    for(const d of both)wheel(c,57*d,-24,25);
    poly(c,[[-99,-30],[-85,-75],[-33,-87],[-19,-103],[40,-103],[69,-68],[98,-62],[96,-29]],steel,deep,4);
    plate(c,-16,-98,50,25,iron);lamp(c,-81,-47,lava);vents(c,-48,-54,73,18);
  }else if(id==='gun'){
    plate(c,-77,-42,154,37,iron);
    for(const x of [-37,-13])straps(c,[[x,-42],[x+66,-116]],15,steel,silver);
    wheel(c,-15,-44,32,brass);caution(c,26,-32,45,amber);
  }else if(id==='lights'){
    plate(c,-94,-37,188,33,brick);
    for(let i=-2;i<=2;i++){
      plate(c,36*i-14,-72,28,42,iron);lamp(c,36*i,-53,amber,8);
    }
  }else{
    const w=id==='fort'?131:120;
    plate(c,-w/2,-72,w,69,id==='wall'?brick:steel);
    vents(c,-w/2+12,-54,w-24,32,11);caution(c,-w/2+3,-24,w-6,amber);
    if(id==='fort')for(const d of both)lamp(c,42*d,-61,amber);
    else if(id==='rail')straps(c,[[-55,-71],[55,-71]],8,iron,silver);
  }
}

function palms(c,x,y,size){
  at(c,x,y,()=>{
    straps(c,[[0,-2],[-8,-53],[0,-110]],13,'#6e5637',sand);
    for(let i=-3;i<4;i++){
      const dx=23*i;
      poly(c,[[0,-108],[dx*.31-6,-154],[dx,-140+Math.abs(i)*16],[dx*.53+7,-117]],i%2?'#68a63e':'#299350',deep,2);
      line(c,[[0,-110],[dx*.49,-131],[dx,-140+Math.abs(i)*16]],pea,2);
    }
    for(let i=-2;i<3;i++)blade(c,0,-1,22*i,-57+Math.abs(i)*14,'#5d9c46');
  },size);
}
function vine(c,x,y,length){
  const pts=Array.from({length:10},(_,i)=>[x+8*Math.sin(i),y+i*length/9]);
  line(c,pts,deep,8);line(c,pts,'#4e8d39',5);
  for(const [i,[u,v]] of pts.entries())blade(c,u,v,i%2?16:-16,12,pea);
}
function jungleArt(c,{id}){
  const sun='#e29728',verde='#397c3f',brown='#80552c';
  if(id==='train'){
    plate(c,-200,-48,400,29,deep);
    for(let i=0;i<8;i++)wheel(c,-171+49*i,-24,20);
    plate(c,-199,-135,108,95,sun);
    for(let i=-1;i<2;i++)plate(c,-156+i*34,-124,27,42,iron,ice);
    plate(c,-206,-151,130,19,iron);
    plate(c,-95,-115,201,74,brown,sand);
    vents(c,-82,-107,180,52,10,iron);
    plate(c,9,-143,62,27,iron);vents(c,17,-135,50,14,9,lava);
    poly(c,[[98,-46],[98,-143],[150,-143],[183,-99],[206,-51]],sun,deep,4);
    poly(c,[[109,-95],[109,-131],[148,-131],[174,-95]],iron,ink,3);
    rect(c,125,-128,5,31,silver);
    lamp(c,168,-74,cream,8);caution(c,-193,-67,104);
    for(const x of [-157,-119,-27,46])vine(c,x,x<-90?-152:-121,54+Math.abs(x)%34);
  }else if(id==='mine'){
    for(const d of both)plate(c,d*57-14,-126,28,119,brown,sand);
    plate(c,-71,-154,142,36,sun);
    plate(c,-42,-114,84,108,deep);
    for(let i=0;i<5;i++)rect(c,-39,-98+17*i,78,6,iron);
    lamp(c,0,-128,lava,6);vine(c,47,-147,92);vine(c,-46,-150,51);
  }else if(id==='jungle'||id==='palm'){
    if(id==='jungle'){palms(c,-30,-7,.89);palms(c,30,-21,.72);}
    else palms(c,0,-7,1.08);
  }else if(id==='hoist'){
    plate(c,-51,-61,102,57,brown);
    for(const d of both)straps(c,[[49*d,-37],[0,-175]],10,sun,gold);
    wheel(c,0,-143,34);cables(c,[[33,-142],[33,-67]],deep);
    plate(c,-62,-82,124,22,sun);
    vine(c,-27,-81,62);
  }else if(id==='lorry'){
    plate(c,-72,-66,144,43,brown);
    poly(c,[[-70,-64],[-60,-97],[33,-97],[69,-68]],sun,ink,4);
    vents(c,-63,-57,124,21);
    for(const d of both)wheel(c,44*d,-24,22);
    lamp(c,51,-71,lava);
  }else if(id==='crate'){
    container(c,-57,-77,114,71,verde);caution(c,-53,-31,104);
  }else if(id==='pods'){
    for(let i=-1;i<2;i++){
      oval(c,21*i,-36+16*Math.abs(i),15,32,lava,deep,3);
      oval(c,21*i,-48+16*Math.abs(i),6,9,cream);
      blade(c,18*i,-2,7*i,-34,pea);
    }
  }else if(id==='lever'){
    plate(c,-50,-43,100,39,steel);
    straps(c,[[0,-37],[0,-103]],11,sun,gold);
    plate(c,-21,-131,42,58,deep);lamp(c,0,-117,lava,10);lamp(c,0,-89,gold,9);
    straps(c,[[9,-18],[43,-54]],8,iron,silver);lamp(c,43,-55,lava);
  }else if(id==='ferns'){
    for(let i=-7;i<8;i++){
      const dx=i*13,dy=-81+Math.abs(i)*6;
      line(c,[[0,-7],[dx,dy]],verde,4);
      for(let j=2;j<=6;j++)for(const d of both)blade(c,dx*j/6,dy*j/6,16*d,-13,j%2?pea:verde);
    }
  }else if(id==='cable'){
    plate(c,-52,-44,104,41,sun);wheel(c,0,-64,50,silver);wheel(c,0,-64,28,brass);
  }else if(id==='ore'||id==='peak'){
    stone(c,0,-7,58,id==='peak'?103:81,brown,sand);
    if(id==='peak')vine(c,-16,-98,72);
    else for(const i of [-1,0,1])lamp(c,i*29,-36-16*Math.cos(i),lava,8);
  }else{
    poly(c,[[-79,-34],[-109,-103],[109,-103],[79,-34]],brown,deep,4);
    plate(c,-112,-106,224,17,sun);
    for(const i of [-1,0,1])wheel(c,69*i,-24,22);
    vine(c,42,-99,57);
  }
}

function ribs(c,w,h,tint,trim){
  for(const d of both){
    plate(c,d*(w/2-13)-11,-h,22,h-4,tint,trim);
    for(let i=-h+17;i<-12;i+=24)rect(c,d*(w/2-13)-9,i,18,4,iron);
  }
}
function terminal(c,x,y,w,h,tint){
  plate(c,x,y,w,h,deep,silver);
  for(let i=0;i<5;i++)rect(c,x+10,y+12+i*7,w*(.27+(i*17%6)/16),3,tint);
  rect(c,x+10,y+h-11,12,5,tint);
  glow(c,x+w*.4,y+h*.54,h*.78,tint+'38');
}
function decksArt(c,{id}){
  const mint='#74fdb3',blue='#6a7194',indigo='#363657';
  if(id==='terminal'){
    poly(c,[[-119,-14],[-119,-119],[-76,-163],[76,-163],[119,-119],[119,-14]],indigo,deep,5);
    plate(c,-99,-128,198,94,blue);
    terminal(c,-85,-115,120,71,mint);
    plate(c,41,-115,44,71,deep);
    for(let i=0;i<3;i++)oval(c,63,-79,6+i*5,12+i*6,null,mint,2);
    rect(c,61,-106,4,53,mint);
    for(const d of both){
      plate(c,111*d-12,-113,24,106,steel);
      rect(c,111*d-4,-98,8,66,mint);
    }
    poly(c,[[-97,-32],[97,-32],[110,-4],[-110,-4]],steel,deep,3);
    for(let i=0;i<14;i++)rect(c,-89+i*13,-24,10,8,i%5?iron:mint);
    for(let i=0;i<3;i++)rect(c,-45+i*34,-149,21,6,mint);
  }else if(id==='lock'||id==='airlock'){
    plate(c,-64,-152,128,150,id==='lock'?blue:steel);
    poly(c,[[-46,-4],[-46,-98],[-31,-118],[31,-118],[46,-98],[46,-4]],iron,deep,5);
    for(const d of both)line(c,[[37*d,-11],[37*d,-86],[24*d,-104],[8*d,-104],[8*d,-11]],id==='lock'?mint:lava,3);
    lamp(c,0,-134,id==='lock'?mint:lava);
    ribs(c,133,126,steel,silver);
  }else if(id==='switch'){
    plate(c,-74,-90,148,82,blue);
    terminal(c,-66,-148,132,81,mint);
    vents(c,-48,-59,95,34,11);
    for(const d of both)lamp(c,d*57,-29,gold);
  }else if(id==='links'||id==='pipes'){
    plate(c,-78,-99,156,94,indigo);
    for(let i=-2;i<3;i++){
      const h=id==='links'?139-11*Math.abs(i):91;
      drum(c,30*i,-10,13,h,steel,id==='links'?mint:silver);
      rect(c,i*30-3,-h*.67,6,h*.37,id==='links'?aqua:blue);
    }
    straps(c,[[-70,-27],[70,-27]],7,iron,silver);
  }else if(id==='jump'){
    for(let i=0;i<4;i++)oval(c,0,-21-7*i,69-i*4,17,blue,i%2?mint:ink,3);
    for(const d of both)straps(c,[[55*d,-31],[55*d,-118],[31*d,-142]],9,iron,mint);
    for(let i=0;i<3;i++)oval(c,0,-79,14+i*10,17+i*14,null,i%2?mint:ice,3);
    glow(c,0,-79,55,'#5bfcb4a8');
  }else if(id==='tube'){
    drum(c,0,-13,49,164,blue,silver);
    plate(c,-35,-152,70,113,deep);vents(c,-29,-142,60,92,9,mint);
  }else if(id==='batteries'){
    for(let i=-1;i<2;i++){plate(c,47*i-20,-76,40,72,indigo);lamp(c,47*i,-51,mint);}
  }else if(id==='shutter'){
    plate(c,-19,-74,38,70,blue);lamp(c,0,-51,lava,7);
  }else if(id==='bench'){
    plate(c,-99,-59,198,56,steel);vents(c,-82,-48,164,32,12);
    for(let i=-1;i<2;i++)rect(c,60*i-19,-57,38,6,mint);
  }else if(id==='data'){
    plate(c,-53,-129,106,125,blue);
    for(let i=0;i<5;i++){floor(c,-44,-116+i*21,88,15,deep);rect(c,-37,-113+i*21,15,4,mint);}
  }else if(id==='dock'){
    container(c,-92,-76,184,72,blue);caution(c,-76,-26,153,mint);
  }else{
    drum(c,0,-19,52,96,indigo,mint);wheel(c,0,-64,31,silver);
  }
}

function stationArt(c,{id}){
  const ochre='#b89539',tissue='#7b3246',scarlet='#d46653';
  if(id==='coach'){
    plate(c,-182,-137,364,124,iron);
    plate(c,-189,-156,378,23,steel);
    for(const d of both){
      plate(c,d*115-67,-126,134,96,steel);
      for(let j=-1;j<2;j++)plate(c,d*115+j*42-17,-116,34,49,'#1c3749',aqua);
      rect(c,d*115-66,-58,132,15,ochre);
      lamp(c,d*168,-43,ice,6);
      plate(c,d*22-20,-128,40,112,deep);
      plate(c,d*22-14,-113,28,54,'#2b5165',ice);
      rect(c,d*22-14,-37,28,6,aqua);
    }
    caution(c,-64,-15,128,ochre);
    for(let i=0;i<6;i++)straps(c,[[-194+i*11,-10],[-184+i*17,-49],[-191+i*8,-114],[-133+i*6,-151]],6,tissue,scarlet);
    sacs(c,-149,-43,22,true);
  }else if(id==='creep'){
    // Ribbed folds leave a dark, hollow throat between two low clusters.
    oval(c,0,-45,49,43,deep,scarlet,5);
    for(let i=0;i<3;i++){
      const h=78+i*17,w=33+i*9;
      straps(c,[[-w-9,-8],[-w,-h*.67],[-19,-h+6],[7,-h],[w,-h*.58],[w+7,-7]],10,tissue,scarlet);
    }
    for(const d of both){
      straps(c,[[d*68,-7],[d*57,-31],[d*63,-64],[d*41,-83]],7,tissue,scarlet);
      sacs(c,d*35,-20,17,true);
    }
    for(const x of [-16,0,16])oval(c,x,-46+Math.abs(x)*.25,4,8,lava,deep);
  }else if(id==='hive'||id==='lung'||id==='nest'){
    const h=id==='hive'?156:id==='lung'?104:77;
    for(const d of both){
      for(let i=0;i<4;i++)straps(c,[[d*(67-i*8),-5],[d*(27+i*8),-h*.48],[d*(4+i*8),-h+11]],8,tissue,scarlet);
    }
    oval(c,0,-h*.5,42,h*.46,tissue,deep,4);
    for(let i=0;i<4;i++)line(c,[[-27,-h+i*12+19],[0,-h+i*12+34],[27,-h+i*12+19]],scarlet,5);
    sacs(c,0,-h*.32,id==='hive'?38:22,true);
    if(id==='hive')lamp(c,0,-94,gold,12);
  }else if(id==='buds'){
    sacs(c,0,-36,37,true);sacs(c,12,-19,19,true);
  }else if(id==='signals'){
    for(const d of both)plate(c,d*36-7,-159,15,155,steel);
    plate(c,-57,-155,114,87,iron);terminal(c,-49,-149,98,63,aqua);
    for(const i of [-1,0,1])lamp(c,31*i,-49,i===1?aqua:lava);
  }else if(id==='filter'){
    plate(c,-63,-128,126,124,steel);wheel(c,0,-72,54,ochre);
    for(let i=0;i<4;i++)straps(c,[[-64,-6-i*13],[-42,-56-i*11],[1,-114-i*5]],6,tissue,scarlet);
  }else if(id==='shack'){
    plate(c,-79,-124,158,121,steel);
    for(let i=-1;i<2;i++)plate(c,i*47-20,-106,41,54,iron,aqua);
    plate(c,-84,-146,168,23,ochre);vents(c,-65,-41,130,27,8);
  }else if(id==='shaft'||id==='lift'){
    const w=id==='shaft'?104:139;
    plate(c,-w/2,-127,w,124,steel);
    ribs(c,w,141,iron,silver);
    if(id==='shaft')vents(c,-26,-109,53,91,9);
    else{
      plate(c,-37,-98,74,89,iron);caution(c,-37,-93,74);rect(c,-3,-81,6,70,ochre);
    }
    lamp(c,0,-115,id==='shaft'?lava:aqua);
  }else if(id==='cart'){
    plate(c,-60,-62,120,39,ochre);for(const d of both)wheel(c,d*39,-21,18);
    drum(c,-21,-71,24,37,iron,silver);
  }else if(id==='bench'){
    plate(c,-82,-54,164,46,iron);
    for(let i=-1;i<2;i++)plate(c,55*i-24,-69,48,37,steel,aqua);
  }else{
    for(const d of both)drum(c,23*d,-9,21,94,steel,ochre);
    straps(c,[[-24,-106],[-24,-122],[24,-122],[24,-106]],8,iron,ice);
  }
}

function crystal(c,x,y,width,h,col,lit){
  const pt=[x,y-h];
  poly(c,[[x-width,y-h*.61],pt,[x+width,y-h*.67],[x+width*.67,y],[x-width*.71,y]],col,deep,3);
  poly(c,[pt,[x+width,y-h*.67],[x+width*.67,y],[x-3,y],[x-4,y-h*.65]],'#361a584d',null);
  poly(c,[[x-width,y-h*.61],pt,[x-4,y-h*.65]],lit,null);
  line(c,[[x-width*.71,y-5],[x-width+3,y-h*.59],[x-2,y-h+11]],lit,3);
}
function bulb(c,x,y,r,tint){
  oval(c,x,y,r,r*.75,tint,ink,3);
  oval(c,x-r*.28,y-r*.24,r*.47,r*.3,'#ffecb78c');
  for(let i=0;i<5;i++)oval(c,x+Math.cos(i*3)*r*.69,y+Math.sin(i*3)*r*.43,3,3,cream);
}
function fieldArt(c,{id}){
  const pink='#f05679',azure='#32879f',jade='#53e6b3',plum='#a1436c',sun='#ff8d38';
  if(id==='beacon'){
    oval(c,0,-22,112,23,iron,deep,3);oval(c,0,-32,102,21,cream,ink,3);
    oval(c,0,-36,83,16,steel,ink,3);
    for(const d of both){
      poly(c,[[d*88,-31],[d*49,-87],[d*31,-178],[d*21,-145],[d*24,-65],[d*54,-31]],cream,deep,4);
      line(c,[[d*63,-44],[d*42,-75],[d*33,-124]],sun,7);
      lamp(c,d*77,-25,aqua,4);
    }
    drum(c,0,-38,30,51,azure,ice);
    crystal(c,0,-103,18,79,jade,ice);
    oval(c,0,-145,52,15,null,ice,3);oval(c,0,-145,65,21,null,jade,2);
    glow(c,0,-145,63,'#7effeab6');
    rect(c,-3,-214,6,36,ice);
    lamp(c,0,-216,aqua,6);
  }else if(id==='crystals'||id==='needle'||id==='pillar'){
    if(id==='needle')crystal(c,0,-4,19,89,azure,aqua);
    else{
      for(let i=-1;i<=1;i++)crystal(c,i*46,-6,25,(i===0?153:88)+i*17,id==='pillar'?plum:azure,id==='pillar'?gold:ice);
      for(const d of both)crystal(c,27*d,-3,15,51,jade,cream);
    }
  }else if(id==='bloom'||id==='trees'||id==='bud'||id==='fruit'){
    const h=id==='trees'?123:id==='bloom'?102:51;
    for(let i=-1;i<2;i++){
      const dx=i*(id==='bud'?36:49),y=-h+Math.abs(i)*27;
      straps(c,[[10*i,-5],[38*i,y/2],[dx,y]],9,plum,gold);
      bulb(c,dx,y,id==='fruit'?17:29,id==='bloom'?jade:id==='trees'?pink:sun);
      blade(c,18*i,-2,49*i,-57,azure);
    }
    if(id==='trees'){
      bulb(c,-32,-154,40,pink);bulb(c,31,-153,44,plum);bulb(c,0,-169,42,sun);
    }
  }else if(id==='wreck'){
    poly(c,[[-66,-17],[-21,-141],[31,-154],[63,-66],[41,-13]],cream,deep,4);
    poly(c,[[-41,-45],[-19,-118],[24,-127],[46,-71],[26,-53]],azure);
    wheel(c,0,-64,30,sun);
    for(let i=-2;i<3;i++)blade(c,i*9,-4,22*i,-57,plum);
    lamp(c,14,-136,sun);
  }else if(id==='cap'||id==='stems'){
    for(let i=-1;i<2;i++){
      const x=(id==='cap'?38:60)*i,h=(id==='cap'?112:72)-32*Math.abs(i);
      straps(c,[[x,-6],[x+5,-h]],13,bone,cream);
      bulb(c,x,-h,id==='cap'?33:28,id==='cap'?azure:pink);
      oval(c,x,-h+13,26,8,plum,cream,3);
    }
  }else if(id==='pool'){
    oval(c,0,-46,98,43,azure,plum,5);oval(c,0,-46,76,28,jade,ice,3);
    for(let i=0;i<8;i++)oval(c,52*Math.cos(i),-46+17*Math.sin(i),8,4,ice);
    crystal(c,-65,-29,11,39,azure,cream);
  }else if(id==='capsule'){
    oval(c,0,-48,68,43,cream,ink,4);
    rect(c,-7,-88,14,81,sun);wheel(c,0,-48,32,azure);lamp(c,0,-48,aqua,12);
    for(const d of both)plate(c,d*52-9,-31,18,28,iron);
  }else{
    for(let i=-1;i<=1;i++)stone(c,46*i,-8,32,65-i*16,plum,pink);
  }
}

const scenery={[ark]:portArt,[shear]:vatsArt,[illal]:marketArt,[pyrrhus]:cityArt,
  [edn]:jungleArt,[ship]:decksArt,[tram]:stationArt,[wild]:fieldArt};
const layers=new WeakMap();

// The key includes gate state. The visible scene owns the cache so that a
// portal change cannot retain detached surfaces from a previous game.
function prop(c,room,b,time,{player}={}){
  const w=room.universe,draw=b.id==='pass'?latch:scenery[w];
  const base=b.y+b.h/2;
  c.save();
  c.translate(b.x,base+FOOT);
  if(player&&player.y<base&&player.y>base-234&&Math.abs(player.x-b.x)<=b.w/2+16)c.globalAlpha*=.38;
  let cache=layers.get(c);
  if(!cache){cache=new Map();layers.set(c,cache);}
  const key=w+'-'+b.id+(b.opened?'-open':'');
  let layer=cache.get(key);
  const mid=Math.ceil(b.w/2)+34;
  if(!layer&&c.canvas?.ownerDocument){
    layer=c.canvas.ownerDocument.createElement('canvas');
    layer.width=2*mid;layer.height=281;
    const brush=layer.getContext('2d');
    brush.translate(mid,252);
    draw(brush,b,w);
    cache.set(key,layer);
  }
  if(layer)c.drawImage(layer,-mid,-252);else draw(c,b,w);
  c.restore();
}

// Animated light and airborne material never alter a prop's raster bounds.
function air(c,room,layout,time,{reducedMotion=false}={}){
  const w=room.universe,t=reducedMotion?0:time,lit=colors[w][5];
  c.save();c.translate(0,FOOT);
  for(let i=0;i<59;i++){
    const x=35+(i*239+t*(w===illal?155:23))%1770;
    const y=30+(i*193+1050-(t*(w===pyrrhus?48:13))%1050)%1050;
    if(w===illal)line(c,[[x-31,y+4],[x,y],[x+37,y+5]],'#fff9cd81',2);
    else if(w===edn)blade(c,x,y,10*Math.sin(i+t*2),9,i%2?pea:gold);
    else if(w===ark)rect(c,x,y,16,2,'#acffff88');
    else rect(c,x,y,2+i%4,2+i%3,lit+'b3');
  }
  if(w===wild){
    for(let i=0;i<3;i++){
      const radius=50+(i*77+t*45)%231;
      oval(c,829,617,radius,radius*.57,null,'#fffada8d',3);
    }
  }else if(w===ship){
    for(let i=0;i<6;i++)oval(c,820+92*Math.cos(i*TAU/6+t),675+51*Math.sin(i*TAU/6+t),5,4,cream,lit);
  }else if(w===pyrrhus){
    const x=728+Math.sin(t*.75)*213;
    poly(c,[[1482,323],[x+100,813],[x-100,813]],'#ffba6f27',null);
    oval(c,x,813,100,47,'#ffe7a82b');
  }else if(w===shear||w===tram){
    for(let i=0;i<25;i++){
      const x=(w===shear?611:383)+i*19+19*Math.sin(i+t*2);
      const y=733-(i*81+t*32)%254;
      oval(c,x,y,3+i%4,4+i%4,null,lit+'a3');
    }
  }else if(w===ark||w===edn){
    const y=w===ark?541:531;
    for(let i=0;i<5;i++)glow(c,636+(i*81+t*128)%405,y,27,lit+'9f');
  }
  c.restore();
}

const core=(world,brief,sprites)=>({plan:layouts.get(world),ground,prop,air,sprites,brief});

export default {
  [ark]:core(ark,
    'Les quais de l’Arche flottent sur une eau bleu pétrole. Deux rampes obliques convergent au pied du pont des cargos entre les chambres empilées et les turbines. Suivre la passerelle nord depuis le treuil, doubler les piles de tôle et viser les douanes. Le treuil du couloir oriental offre un raccourci entre les conteneurs rouges.',{
      crane:'Derrick du quai. Deux jambes ocre portent une poutrelle à contrepoids. Cabine corail en bas et petit crochet suspendu à deux câbles à droite.',
      bunk:'Logements improvisés. Sur une caisse nervurée rouge, ajouter un étage en tôle ivoire à quatre fenêtres marines. Auvent bas rayé blanc et turquoise sur piquets.',
      bridge:'Pont des cargos. Empiler en quinconce deux rangées de modules rouille et bleu-vert. Franchir le vide central par un treillis ivoire, ménager un escalier sombre dessous, poser deux grands coudes en acier et deux feux rouges.',
      stack:'Colonne de fret. Trois caisses de tôle en léger décalage. Du sol vers le haut, ivoire, turquoise, rouge. Verrous d’acier et cartouches crème.',
      fan:'Turbine flottante. Moyeu rouge sur six pales trapézoïdales blanches. Le bloc de récupération turquoise a une grille verticale sombre.',
      blue:'Réserve du môle. Tôle marine bleu-vert à nervures serrées, verrous argent, petit cartouche crème et bande de sécurité jaune en bas.',
      anchor:'Bitte d’amarrage. Silhouette d’ancre ivoire dressée sur un caisson anthracite, anneau au sommet et hachures jaunes au ras du sol.',
      lock:'Treuil de contrôle. Mince boîtier de métal bleu nuit, grand volant écarlate à rivets et deux chevrons jaunes en bas.',
      pass:'Barrière de fret. Deux pieds rouge oxyde et barre biseautée gris ponton à rayures or. Le feu rouge central et la barre s’effacent pour laisser cinq diodes dorées entre les bornes vertes.',
      freight:'Module du contrôle. Caisse corail courte et haute à nervures, deux rails argentés et plaque d’inventaire pâle en haut à droite.',
      boat:'Canot de liaison. Coque blanche à pans coupés et grande ligne de flottaison corail. Deux pneus noirs pendent sous une cabine bleu-vert.',
      pilot:'Capitainerie. Large fronton clair de cinq vitrages turquoise, porte corail sous la baie, grille latérale et antenne à feu rouge sur la droite.',
      coil:'Touret du radier. Trois grandes bobines noires à jante ocre s’appuient sur une semelle métallique bleu lagon.',
      orange:'Caisse à la dérive. Long conteneur orange couvert de rainures, coins renforcés en métal et deux pneus de défense sur la droite.',
      drums:'Fûts du chenal. Deux petits tonneaux, l’un rouge oxyde et l’autre vert lagon. Couvercles elliptiques et bagues argent.',
    }),
  [shear]:core(shear,
    'À la distillerie de Shear, deux lignes de transfert cuivrées coupent le sol violacé. Les pistes plongent des crêtes vers une paire de cuves éclairées de vert acide. Des empreintes à trois griffes remontent vers la pompe. Contourner les poches végétales pour viser la cuvette est, ou ouvrir le raccourci du conduit ouest.',{
      spine:'Éperon de la distillerie. Trois pics prune aux cassures rose saumon. Longues feuilles acides contre la roche verticale, flancs droits presque noirs.',
      small:'Première chaudière. Deux cylindres accolés de hauteurs différentes, cuivre et bleu nuit. Raccord chromé au-dessus, vanne verte et bande de sécurité.',
      tuns:'Cuves de fermentation. Deux gigantesques colonnes acier à bagues orange, hublots vert acide avec bulles crème et grands retours de tube carrés. Entre elles un ballon de cuivre avec manomètre à aiguille dorée et voyant vert.',
      pump:'Pompe de transfert. Corps compact violacé à grand volant sable. Un tuyau de cuivre ressort à droite, surmonté d’une petite lampe lime.',
      jack:'Balancier de forage. Double chevalet de métal pâle avec traverse en cuivre inclinée à droite. Poulie ocre en tête, contrepoids à gauche et tige de pompe à droite.',
      teeth:'Dents de la gorge. Trois masses rocheuses rouges à pans orangés et lames végétales vert vif. Petite colonie de sacs verts au pied du pic central.',
      eggs:'Poche d’incubation. Cinq cocons dressés de tailles proches, enveloppe pourpre à bord noir et cœur lumineux jaune-vert taché de crème.',
      pass:'Vannes de décharge. Trois conduites entrecroisées en cuivre parcourues de vert acide entre deux blocs orangés. Fermer par une lentille rouge, dégager la travée en gardant les deux feux verts et le balisage lime.',
      duct:'Conduit de dérivation. Tambour cuivre vertical cerclé d’acier clair. Un volant à huit points argentés est fixé sur sa face avant.',
      pit:'Évent chimique. Cavité ovale violette à double bord. Le fond noir est entouré de vert acide et ponctué de petites bulles lumineuses.',
      pipe:'Retour de liquide. Trois conduites coudées acier et cuivre dessinent un portique emboîté. Grande vanne grise devant le coude droit.',
      pollen:'Plante de la décharge. Neuf longues feuilles pointues jaune-vert sorties d’un massif de cinq capsules prune et citron.',
      rack:'Échantillonneur. Batterie de cinq cylindres verticaux minces, métal bleu et bronze en alternance, bracelets verts. Socle commun sombre.',
      smokestack:'Échappement triple. Trois cheminées rouge brique cerclées de cuivre, le fût central plus haut, collecteur blanc cassé à la base.',
      rocks:'Éboulis du col. Trois blocs bas prune à reflets terre cuite, le central surplombe ses voisins. Fracture oblique à droite.',
    }),
  [illal]:core(illal,
    'Sur les dunes de Brosos, les pentes entre deux escarpements mènent à la terrasse du bazar. Trois roses de mosaïque marquent les changements de direction sous les antennes et les auvents. Descendre entre les stands, tourner au pied du moulin puis rejoindre le marché aux tissus. Le volet du sud-ouest raccourcit le trajet des ballots.',{
      west:'Crête au vent. Trois falaises ocre à strates horizontales et pans sable. Le pic central domine les deux autres, une corde claire traverse la pente.',
      dish:'Relais du bazar. Une parabole pâle inclinée à gauche avec récepteur cyan couronne un bâtiment de terre cuite à trois baies bleu nuit.',
      terrace:'Terrasse du marché. Long édifice orange brûlé au parapet crénelé. Dans l’axe, voûte ogivale bordée de crème, losange turquoise et grand escalier. Deux stands à bannes rayées rouge et vert d’eau présentent chacun trois jarres.',
      tent:'Tente d’Illal. Toit bleu lapis à plis géométriques, banne festonnée rayée crème et bleu. Aligner cinq pots de céramique devant la toile d’entrée sombre.',
      mast:'Pilier de communication. Trois lames verticales en acier, trois entretoises bronze, diodes et feu turquoise au point culminant. Large soubassement ocre à grille sombre.',
      east:'Butte orientale. Trois saillies de grès bas de hauteur inégale, faces éclairées sable et lacets bruns. Corde crème drapée devant.',
      pots:'Étal de grès. Jarre centrale ventrue vert de cuivre, deux récipients ocre plus petits. Col ouvert, bord jaune clair, bande ivoire au milieu.',
      rugs:'Marchand de tapis. Sur un cadre de bois, deux pans bleu lapis encadrent un lé écarlate. Sur chacun un losange sable à liseré crème et une frange claire.',
      stall:'Boutique du volet. Échoppe étroite sous un auvent à dix bandes crème et rouge, bords arrondis et comptoir ocre.',
      pass:'Volet du souk. Lames verticales carmin sur un volet sable à feu rouge. À l’ouverture les deux montants passent au vert et cinq éclats turquoise désignent la traversée.',
      bales:'Ballots ficelés. Trois colis dressés, celui du milieu turquoise et les autres sable. Lanières croisées bleu nuit.',
      mill:'Moulin du bas. Tour cylindrique en pisé, deux cercles de grès et cinq pales ivoire boulonnées sur un petit moyeu turquoise.',
      potsherd:'Barque de potier. Long tréteau inférieur en briques d’argile rouge posé derrière une grande jarre bleue et un petit pot jaune sable.',
      sandstone:'Terrasse de grès. Trois rochers larges et bas aux arêtes crème, fines marques de sédimentation brunes sur les faces avant.',
      kiosk:'Buvette haute. Comptoir de bois à façade grillagée, auvent rayé vert de cuivre et lin, frange en demi-cercles.',
    }),
  [pyrrhus]:core(pyrrhus,
    'Sous les cendres d’Helghan, le boulevard se resserre devant l’aire de débarquement. Une colonne lumineuse balaie les chevrons du parvis. Remonter vers le module de transport ou longer les deux passages rayés entre ministères et ruines. Le raccourci dans les fortifications du sud donne sur la rampe est.',{
      chimney:'Cheminées industrielles. Deux hautes colonnes brique de hauteur décalée, double cerclage rouge, feu orangé en tête et bloc ventilé à la base.',
      ministry:'Ministère. Immeuble vertical gris charbon à quatre travées et baies ambrées éparses. Deux grands étendards carmin fendus tombent entre les pilastres.',
      pad:'Zone d’arrivée. Dessiner un module de transport anguleux au repos sur un patin large. Cabine centrale facettée à vitrage bleu gris, deux turbines noires à cerclage orange, dérives obliques en acier et rangée de feux ambrés.',
      siren:'Sirène d’alerte. Deux grands pavillons métalliques opposés cerclés d’orange sur un mât en V inversé. Socle brique à deux témoins et bande rayée ambrée.',
      ruin:'Façade éventrée. Cinq piles de maçonnerie rouge sombre dont la hauteur diminue au centre. Baies noires et deux gros blocs cassés au pied.',
      block:'Annexe du boulevard. Bâtisse trapue à fenêtres rectangulaires inégalement éclairées, étendards rouge sombre dédoublés et seuil rayé.',
      rail:'Rail antichar. Renfort métallique horizontal sur une plaque d’acier à ouvertures verticales avec hachures orange au bas.',
      blast:'Impact de mortier. Couronne de douze gravats angulaires aux arêtes grises. Creux ovale noir, mince bord rouille avec lueur orangée interne.',
      wreck:'Épave urbaine. Véhicule gris blindé à pavillon court et aile enfoncée, pare-brise bleu foncé, deux grosses roues et phare rouge à gauche.',
      gun:'Tourelle abandonnée. Deux fûts parallèles d’acier pointent vers le haut à droite. Pivot bronze fixé à un socle anthracite rectangulaire.',
      lights:'Rampe de balisage. Cinq projecteurs orange sur platines noires à bord d’acier alignées sur une longue embase de briques sombres.',
      wall:'Mur de défense. Panneau de brique rouge sombre à évents noirs rapprochés. Bande inférieure de hachures orange et noir.',
      pass:'Barrage du boulevard. Traversière gris cendre avec chevrons ambrés et verrou central rouge. Une fois ouverte, laisser les piles en métal rouge à feux verts et un guidage orange au sol.',
      fort:'Blockhaus. Panneau épais gris acier, fentes de tir noires, deux voyants couleur braise et bande de danger orange.',
      spire:'Relais fumigène. Tour jumelle basse en brique sur une prise d’air sombre. Cerclages rouges et deux feux de position orange.',
    }),
  [edn]:core(edn,
    'À la halte minière d’EDN III, la jungle reprend le ballast. Deux voies parallèles se croisent par un double aiguillage sous les lianes du train. Monter près du treuil vers le minerai ou tourner au sémaphore pour la pesée. Un barrage entre la caisse verte et les gousses protège la voie ouest.',{
      jungle:'Bosquet ferroviaire. Deux palmiers inclinés de tailles différentes à feuilles pointues vertes nervurées de jaune, sous-bois clair.',
      hoist:'Treuil à minerai. Haut chevalet jaune, grande roue acier, deux câbles à droite, lianes sur le linteau.',
      train:'Convoi minier. Huit roues gris clair sous une longue grille brune. Cabine arrière jaune à trois vitres, locomotive inclinée avec phare blanc à droite. Lianes tombant du toit et prise d’air rouge.',
      lorry:'Benne motorisée. Caisse brune ventilée sur deux roues métalliques, capot minéral doré et petit feu rouge.',
      mine:'Entrée de galerie. Piliers bois, cinq traverses dans le noir, linteau ocre à lampe rouge, deux lianes asymétriques.',
      palm:'Palmier du talus. Grand tronc coudé ocre clair, sept longues feuilles vertes à nervure citron et rejets en pied.',
      crate:'Caisse minière. Conteneur court en métal vert nervuré, barre de danger noire et jaune au bas.',
      pass:'Barrière d’aiguillage. Pieds ocre, traverse de bois à stries orange et verrou rouge. Libérer le passage entre les feux verts et baliser le sol en orange.',
      pods:'Gousses thermiques. Trois capsules dressées rouge orangé, reflet crème, feuilles vert acide et capsule centrale surélevée.',
      lever:'Sémaphore. Mât jaune à double lanterne rouge et or, levier incliné à droite sur une base d’acier.',
      ferns:'Fougères des rails. Large éventail de quinze tiges basses bordées de petites feuilles pointues vertes et citron.',
      cable:'Bobine minière. Grand disque à double jante chromée et bronze, fixé à un pied bas jaune.',
      ore:'Filon incandescent. Bloc de pierre brune facetté de sable, trois inclusions orange vif sur la face avant.',
      car:'Wagon de queue. Caisse trapézoïdale brune sur trois roues cerclées, rebord jaune et liane à droite.',
      peak:'Éperon du col. Roche haute à pan ocre, pointe décentrée et brindille grimpante à feuilles claires.',
    }),
  [ship]:core(ship,
    'Les coursives du Marathon se replient à angle droit sous les baies du terminal. Suivre les contacts lumineux autour du cercle central. Les boucles basses desservent les deux côtés du téléporteur. Le sas des navettes devient accessible directement depuis la coursive de liaison par la cloison est.',{
      lock:'Porte de régie. Grand cadre bleu ardoise nervuré, deux battants à angles cassés soulignés de vert menthe.',
      switch:'Station de régulation. Écran noir à lignes vertes, meuble ventilé bleu grisé et deux témoins jaunes en bas.',
      terminal:'Terminal central. Large console indigo à épaules biseautées. Écran noir à lignes vert menthe sur la gauche, trois orbites lumineuses à droite, pupitre de quatorze touches et colonnes lumineuses latérales.',
      links:'Faisceau de transfert. Cinq tubes de taille dégradée symétrique, lignes cyan et frettes vert clair sur châssis indigo.',
      jump:'Téléporteur. Deux cornes coudées vertes encerclent trois ovales lumineux vert et blanc. Quatre marches elliptiques bleues.',
      tube:'Unité de charge. Haut cylindre bleu aux anneaux argentés, panneau noir vertical à sept tiges lumineuses menthe.',
      batteries:'Accumulateurs. Trois blocs indigo dressés côte à côte, chacun avec un voyant vert au centre.',
      shutter:'Interrupteur de sas. Boîtier très étroit bleu acier, unique grosse diode rouge en haut.',
      pass:'Cloison de transfert. Barre bleu ardoise à hachures menthe et lumière rouge entre deux montants indigo. À l’ouverture garder les deux lampes vertes et cinq tirets au sol.',
      airlock:'Sas de navette. Porte en acier à nervures, deux rails rouge vif sur les battants noirs biseautés et lampe rouge.',
      bench:'Banc de régulation. Long coffre gris acier, grille profonde, trois bandes vert clair au sommet.',
      data:'Archive de bord. Cinq tiroirs noirs empilés sur un châssis bleu avec une diode verte à gauche par tiroir.',
      pipes:'Conduites basses. Cinq cylindres de même hauteur en acier à inserts bleus, bagues et conduite horizontale argent.',
      dock:'Réserve du quai. Module rectangulaire indigo à nervures, ferrures argentées et bande oblique noire et menthe.',
      hub:'Nœud des coursives. Cylindre violet foncé à cercles vert pâle et volant central argenté.',
    }),
  [tram]:core(tram,
    'L’infestation descend de la ruche occidentale jusqu’au quai du Tram. Les veines viennent mordre le bord du wagon. Depuis les traits jaunes du quai, prendre le couloir dégagé vers les signaux, longer la voie ouest et descendre par le passage organique pour atteindre le dépôt.',{
      filter:'Ventilation contaminée. Rotor circulaire à jante ocre sur caisson d’acier, quatre grosses veines rouges en travers.',
      hive:'Ruche du quai. Haute coque pourpre striée de corail à noyau jaune. Nervures arquées sur les côtés, cinq poches orange au pied.',
      coach:'Tram immobilisé. Voiture bleu nuit sous toit d’acier avec bande ocre, six vitrages bordés de cyan, portes doubles à diodes claires. Des tendons rouges et des poches orange dévorent la cabine gauche.',
      signals:'Panneau des départs. Écran noir strié de cyan sur deux montants gris, deux feux rouges et un bleu dessous.',
      shack:'Poste de relève. Kiosque d’acier à trois fenêtres bleues, corniche ocre et grille au ras du sol.',
      shaft:'Colonne d’aération. Haute grille bleu nuit entre deux montants striés, alerte rouge au sommet.',
      buds:'Bourgeons de ruche. Deux grappes de coques violettes et corail emboîtées, bulles orange à éclats crème.',
      cart:'Chariot de quai. Petite plateforme jaune sur deux roues à jante claire, court bidon bleu nuit à gauche.',
      lung:'Poumon du dépôt. Coque rouge allongée à quatre côtes et cinq vésicules orange, pattes latérales arquées.',
      pass:'Obturateur du dépôt. Trois flexibles croisés à éclats cyan et verrou rouge. Rétracter les flexibles entre les pieds ocre, allumer deux voyants verts et le chemin bleu.',
      nest:'Nid au sol. Masse ovale bordeaux basse entre des nervures orange. Cinq petites poches lumineuses à sa base.',
      bench:'Banc du quai. Trois sièges métalliques séparés soulignés de cyan, socle unique bleu sombre.',
      lift:'Ascenseur de relève. Porte double anthracite à bande jaune et axe ocre, témoin cyan et piliers rainurés.',
      tanks:'Réserve d’air. Paire de bouteilles métalliques sombres à double ceinture ocre, tuyau de liaison au sommet.',
      creep:'Souche du tunnel. Trois voûtes de tissu rouge replié à nervures saillantes, gorge sombre, poches orange éclairées en bas et tendons latéraux.',
    }),
  [wild]:core(wild,
    'Une rivière turquoise traverse les herbes écarlates de la prairie du Voyageur. Les chemins pêche se divisent en trois au pied de la balise de relevé. Remonter le long des arbres à bulles ou viser le filon sous l’épave. Deux colonnes minérales encadrent la coupure de la piste orientale.',{
      bloom:'Bouquet lagon. Trois tiges coudées jaune et prune surmontées de fruits turquoise à éclats ivoire et feuilles bleues.',
      trees:'Arbre à bulles. Cime généreuse de sphères roses, prune et orange sur trois tiges articulées. Reflets crème sur la gauche.',
      beacon:'Balise de relevé. Deux ailes blanches effilées striées d’orange sur un socle elliptique métallique. Cristal bleu-vert en suspension, deux orbites turquoise horizontales et pointe de lumière cyan au sommet.',
      crystals:'Filon du Voyageur. Trois cristaux pointus bleus à faces turquoise pâle et deux petits cristaux vert d’eau au premier plan.',
      wreck:'Carlingue échouée. Morceau de coque blanche penché à droite, pan bleu océan et turbine à contour orange noyée dans les herbes prune.',
      cap:'Champignons du ruisseau. Trois tiges ivoire sous des cloches bleues à dessous violet, le pied central dépasse les autres.',
      bud:'Boutons de prairie. Trois fruits orange globuleux tachetés de crème, tiges courtes et feuilles bleutées.',
      needle:'Aiguille du passage. Prisme étroit bleu océan à pointe cyan, arête droite ombrée de violet.',
      pass:'Rideau de relevé. Entre deux pieds bleu pétrole, dresser des lames turquoise sur une barre pêche à noyau rouge. Éteindre le champ, allumer les vigies vertes et cinq marques cyan.',
      pillar:'Pilier du filon. Trois prismes prune à pointes or avec deux cristaux plus petits vert d’eau au premier plan.',
      pool:'Bassin fluorescent. Vasque elliptique turquoise, contour prune, huit bulles ivoire et un petit prisme bleu à gauche.',
      capsule:'Balise de secours. Capsule horizontale crème à bande orange et grand objectif bleu à pupille cyan posé sur deux patins noirs.',
      fruit:'Baies stellaires. Trois petites sphères mandarine au bout de tiges cassées couleur or, de longues feuilles océan sur les côtés.',
      stems:'Champignons roses. Trois pieds ivoire inégaux sous de larges chapeaux rosés, lamelles prune au contour crème.',
      stones:'Roches roses. Trois pierres prune décroissantes vers la droite, facettes supérieures roses et veines violettes.',
    }),
};
