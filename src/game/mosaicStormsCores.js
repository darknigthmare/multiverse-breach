// Eight original walking plans. Coordinates track the actor centre. Each
// threshold interrupts exactly one road, leaving the neighbouring loop open.
import { TAU, rect, poly, line, oval, glow, floor, at, stone } from './mosaicFacadeBrushes.js';
import { path, block, run, site } from './mosaicStreetPlans.js';
import { STREET_ROUTES } from './mosaicStreetRoutes.js';
import { MOSAIC_PERSON_FOOT_OFFSET as FOOT } from './mosaicCityRuntime.js';
import { drawBiomeGround } from './mosaicBiomeGround.js';

const lab='Daikatana', office='F.E.A.R.', scan='GTFO', crypt='Hexen';
const dune='Metal Slug', court='Serious Sam', fern='Turok', keep='Wolfenstein';
const high=(id,...dimensions)=>block(id,'tower',...dimensions);
const low=(id,...dimensions)=>block(id,'stacks',...dimensions);
const gate=(x,y,w=100)=>block('pass','gate',x,y,w,42);
const race=(world,...p)=>run(...STREET_ROUTES[world].slice(3),...p);

// Supercooled coolant crosses the gallery through opposing bends. The
// laboratory deck branches from the race at the two sample wells.
function icelab(){
  const upper=[[170,245],[312,103],[538,103],[677,242],[862,242],[1018,86],[1270,86],[1439,255],[1558,255],[1740,245]];
  return {
    landmarks:[
      high('tank',194,394,151,134),low('bottles',458,421,196,149),
      high('glass',840,441,334,154),high('coil',1163,412,158,179),
      high('mask',1438,434,179,164),low('duct',1642,414,109,168),
      low('meter',179,637,74,87),gate(294,640,123),low('valve',411,637,103,88),
      high('gauge',1615,677,131,84),low('vent',342,899,160,103),
      high('pod',671,933,117,131),low('relay',1098,895,180,90),
      low('canisters',1506,898,210,90),low('cooler',1181,214,178,81)
    ],
    sites:[site('A',1018,86,'Conduite d’azote','Nitrogen pipe'),site('B',1740,812,'Quai des prélèvements','Sampling dock')],
    flow:race(lab,upper[1],upper[2],upper[4],upper[5],upper[7]),
    paths:[
      path('collector',66,...upper),
      path('gallery',82,[75,550],[599,550],[776,727],[918,727],[1095,550],[1740,550]),
      path('ledge',58,[170,245],[75,340],[75,785],[173,883],[173,1040],[1740,1040],[1740,245]),
      path('junction',48,[312,103],[312,550]),path('door',64,[294,550],[294,742]),
      path('transfer',70,[677,242],[599,320],[599,550]),
      path('split',56,[1018,86],[1048,116],[1048,503],[1095,550]),
      path('control',58,[1270,86],[1298,114],[1298,550]),
      path('return',50,[1558,255],[1558,550]),
      path('inner',64,[75,742],[431,742],[545,628],[677,628],[821,772],[1001,772],[1145,628],[1391,628],[1528,765],[1740,765]),
      path('cold',50,[545,628],[545,1040]),path('samples',56,[821,772],[821,1040]),
      path('seal',52,[1391,628],[1268,751],[1268,1040]),
      path('outer',48,[1740,812],[1575,812],[1528,765])
    ]
  };
}

function offices(){
  const halls=[[180,245],[180,122],[622,122],[622,257],[851,257],[851,150],[1206,150],[1206,244],[1595,244],[1595,109],[1740,109],[1740,245]];
  return {
    landmarks:[
      high('archive',188,433,206,151),low('desks',496,411,217,139),
      high('lifts',854,425,260,131),high('glass',1150,405,194,163),
      low('board',1420,421,174,164),high('vent',1631,422,125,159),
      low('boxes',201,620,148,72),low('shred',1447,653,66,74),
      gate(1548,647,105),low('drain',1651,640,74,91),
      low('bench',365,920,288,108),low('locker',667,931,153,119),
      low('cart',1098,911,188,121),low('lobby',1447,905,176,120),
      low('cooler',716,152,86,87)
    ],
    sites:[site('A',1595,109,'Dossiers scellés','Sealed records'),site('B',180,1040,'Hall d’accueil','Reception lobby')],
    flow:race(office,halls[1],halls[3],halls[5],halls[7],halls[9]),
    paths:[
      path('suites',59,...halls),path('emergency',60,[180,245],[52,245],[52,1040],[1740,1040],[1740,245]),
      path('service',78,[52,557],[1740,557]),path('hall',102,[52,736],[1740,736]),
      path('filing',51,[344,122],[344,736]),path('print',49,[622,257],[664,257],[664,557]),
      path('water',51,[1022,150],[1022,557]),path('parts',52,[1206,244],[1294,244],[1294,736]),
      path('fire',60,[1550,244],[1550,736]),path('side',41,[1404,557],[1404,600],[1294,600]),
      path('meeting',65,[532,557],[532,1040]),path('switch',52,[823,557],[823,1040]),
      path('reception',64,[1047,736],[1047,806],[1285,806],[1285,1040]),
      path('night',50,[1626,736],[1626,1040]),
      path('benches',46,[823,860],[969,860],[969,806],[1047,806])
    ]
  };
}

// A closed polygon collars the scanner. Two extension corridors start
// at right angles to the ring while the sealed bay sits on its west rim.
function airlock(){
  const loop=[[160,245],[282,123],[462,123],[608,269],[857,269],[1010,116],[1204,116],[1361,273],[1582,273],[1740,116],[1740,245]];
  const oct=[[689,546],[968,546],[1077,655],[1077,730],[984,823],[655,823],[573,741],[573,662],[689,546]];
  return {
    landmarks:[
      high('fan',198,418,183,146),high('racks',455,418,190,173),
      high('iris',826,432,309,155),low('bunks',1156,415,206,146),
      high('tubes',1414,441,178,143),low('drum',1634,443,133,132),
      low('bollard',164,649,70,83),gate(267,650,95),low('panel',384,645,104,75),
      low('crate',1574,670,156,113),low('skid',312,905,266,121),
      low('cell',616,930,176,109),low('pump',1107,929,163,104),high('lift',1500,918,245,98)
    ],
    sites:[site('A',462,123,'Cellule de remontée','Ascent pod'),site('B',1297,1040,'Chambre étanche','Sealed chamber')],
    flow:race(scan,loop[1],loop[3],loop[5],loop[7],loop[9]),
    paths:[
      path('spine',63,...loop),path('seal',76,...oct),
      path('ring',57,[160,245],[65,340],[65,1040],[1740,1040],[1740,116]),
      path('clean',62,[65,553],[516,553],[573,610],[573,662]),
      path('lift',57,[608,269],[608,544],[653,589]),
      path('pipe',45,[282,123],[324,165],[324,553]),path('latch',66,[267,553],[267,758]),
      path('pod',44,[1010,116],[1010,325],[1019,334],[1019,546],[968,546]),
      path('supply',55,[1361,273],[1297,337],[1297,1040]),
      path('red',65,[1740,553],[1180,553],[1077,655]),
      path('flow',66,[1740,812],[1473,812],[1391,730],[1077,730]),
      path('blue',57,[65,758],[455,758],[505,708],[573,708]),
      path('lower',53,[505,708],[505,1040]),path('compass',65,[819,823],[819,1040]),
      path('radial',42,[819,546],[819,823]),path('cross',43,[573,687],[1077,687])
    ]
  };
}

// Seven arches stand at the ends of the cloister's branches. The central
// rosette and the little arches all use the same seven pieces of glass.
function portals(){
  const rim=[[180,245],[313,245],[456,102],[637,102],[825,290],[991,290],[1162,119],[1364,119],[1517,272],[1740,272],[1740,245]];
  return {
    landmarks:[
      high('sun',205,426,149,164),high('moon',482,411,164,162),
      high('star',841,436,247,146),high('storm',1155,427,150,163),
      high('river',1457,441,160,143),high('ember',401,903,166,110),
      high('thorn',1176,925,169,131),low('book',181,637,130,132),
      low('sconce',1450,661,79,122),gate(1549,662,91),low('flame',1654,662,97,128),
      low('altar',637,933,143,109),low('well',1482,912,177,106),low('relic',903,126,150,90)
    ],
    sites:[site('A',1162,119,'Tribune des éclairs','Lightning gallery'),site('B',180,1040,'Cloître des braises','Ember cloister')],
    flow:race(crypt,rim[1],rim[3],rim[4],rim[6],rim[8]),
    paths:[
      path('cloister',68,...rim),path('borders',57,[180,245],[61,364],[61,942],[159,1040],[1740,1040],[1740,245]),
      path('glass',58,[61,539],[658,539],[837,704],[1014,539],[1740,539]),
      path('apse',70,[313,245],[340,272],[340,539],[511,710],[837,704]),
      path('arch',55,[637,102],[637,518],[658,539]),
      path('eye',54,[991,290],[1014,313],[1014,539]),
      path('font',48,[1364,119],[1315,168],[1315,539],[1165,689],[837,704]),
      path('central',97,[837,539],[837,1040]),
      path('steps',61,[61,787],[434,787],[511,710]),
      path('ember',41,[210,787],[210,1040]),path('tome',54,[658,539],[837,539],[1014,539]),
      path('green',49,[837,704],[1006,873],[1006,1040]),
      path('red',51,[837,704],[670,777],[511,849],[511,1040]),
      path('exit',57,[1165,689],[1384,791],[1740,791]),
      path('portcullis',50,[1549,539],[1549,791]),path('tower',43,[1384,791],[1324,851],[1324,1040])
    ]
  };
}

function convoy(){
  const dunes=[[180,245],[352,121],[549,181],[721,123],[971,267],[1158,246],[1272,97],[1469,146],[1589,244],[1740,245]];
  return {
    landmarks:[
      high('tower',171,437,140,186),low('tent',426,429,235,139),
      high('hauler',835,433,371,168),low('fuel',1173,433,163,159),
      high('hangar',1465,447,222,152),low('light',1681,423,65,112),
      low('sandbags',160,665,129,79),gate(302,635,126),low('wheel',409,633,62,86),
      low('rations',1613,676,140,82),low('buggy',364,929,218,101),
      low('radio',628,904,122,98),low('barrels',1073,921,147,107),
      high('jeep',1386,921,208,116),low('signal',815,271,80,68)
    ],
    sites:[site('A',352,121,'Butte du phare','Beacon ridge'),site('B',1740,812,'Piste du ravitaillement','Supply trail')],
    flow:race(dune,dunes[1],dunes[2],dunes[4],dunes[6],dunes[8]),
    paths:[
      path('ridge',75,...dunes),path('bypass',62,[180,245],[66,325],[43,599],[90,816],[215,1040],[1740,1040],[1740,245]),
      path('tracks',115,[90,816],[315,741],[523,752],[790,640],[974,640],[1229,747],[1538,799],[1740,812]),
      path('ledge',58,[43,599],[300,555],[601,555],[790,640]),
      path('treads',56,[302,555],[302,745]),
      path('repair',54,[352,121],[278,321],[278,558]),
      path('cab',61,[549,181],[573,325],[601,555]),
      path('tent',57,[601,555],[534,768],[533,1040]),
      path('depot',60,[1158,246],[1054,321],[1054,540],[974,640]),
      path('pump',42,[1054,540],[1295,570],[1642,554],[1740,573]),
      path('vane',53,[1272,97],[1308,252],[1295,570],[1229,747],[1190,1040]),
      path('sand',41,[1589,244],[1610,357],[1610,555]),
      path('lorry',62,[1295,570],[1457,674],[1538,799],[1609,1040]),
      path('remains',68,[790,640],[824,783],[824,1040]),
      path('axle',40,[523,752],[824,783],[1229,747])
    ]
  };
}

function colonnade(){
  const north=[[180,245],[290,245],[290,92],[631,92],[631,209],[1061,209],[1061,99],[1405,99],[1405,246],[1740,246],[1740,245]];
  return {
    landmarks:[
      high('needle',185,401,108,197),high('lotus',449,433,153,146),
      high('west',674,439,114,142),high('east',1000,439,114,142),
      high('reed',1223,430,105,156),high('pylon',1485,412,204,176),
      high('vase',188,630,74,89),gate(292,630,96),high('urn',401,630,96,101),
      low('statue',1603,637,171,122),high('column',342,924,134,139),
      low('pool',613,913,165,116),low('table',1104,918,164,115),
      high('obelisk',1475,919,120,110),low('cairn',833,90,201,71)
    ],
    sites:[site('A',1405,99,'Reposoir des barques','Bark shrine'),site('B',833,1040,'Parvis des offrandes','Offering court')],
    flow:race(court,north[2],north[4],north[5],north[7],north[9]),
    paths:[
      path('hypostyle',86,...north),path('procession',148,[833,209],[833,1040]),
      path('sun',85,[70,245],[180,245]),path('enclosure',65,[70,245],[70,1040],[1740,1040],[1740,245]),
      path('north',65,[70,550],[1740,550]),path('south',63,[70,792],[1740,792]),
      path('pillar',50,[290,245],[290,792]),path('west',47,[570,92],[570,792]),
      path('east',48,[1110,99],[1110,792]),path('clay',55,[1344,99],[1344,792]),
      path('court',58,[570,550],[833,715],[1110,550]),
      path('statues',57,[570,792],[833,627],[1110,792]),
      path('crypt',50,[472,792],[472,1040]),path('table',46,[1268,792],[1268,1040]),
      path('bowl',43,[207,792],[207,1040]),path('boxes',39,[1634,792],[1634,1040])
    ]
  };
}

function canopy(){
  const trail=[[180,245],[282,202],[363,89],[599,150],[715,261],[844,212],[924,96],[1114,140],[1205,263],[1433,244],[1569,111],[1740,245]];
  return {
    landmarks:[
      high('cedar',194,427,168,173),high('arch',485,437,212,159),
      high('portal',839,449,289,138),high('palm',1153,426,161,161),
      high('stone',1468,431,198,150),low('root',1630,430,83,114),
      low('fern',159,651,133,101),low('boulder',1452,642,76,108),
      gate(1557,647,104),low('fang',1662,646,73,109),
      low('log',351,910,219,108),high('shelter',621,926,151,108),
      low('slab',1105,915,191,106),high('tree',1455,916,212,108),
      low('marker',1282,114,110,101)
    ],
    sites:[site('A',363,89,'Tête de la piste','Trailhead'),site('B',1740,812,'Gué des racines','Root ford')],
    flow:race(fern,trail[2],trail[4],trail[6],trail[8],trail[10]),
    paths:[
      path('treeline',65,...trail),path('rim',48,[180,245],[48,333],[48,837],[211,1040],[1740,1040],[1740,245]),
      path('brook',74,[48,794],[269,737],[445,744],[676,555],[850,621],[1017,551],[1391,767],[1740,812]),
      path('trail',61,[48,545],[343,596],[679,735],[860,804],[1104,691],[1337,557],[1740,551]),
      path('rope',56,[282,202],[330,329],[343,596],[269,737],[192,862],[211,1040]),
      path('foliage',52,[715,261],[645,369],[676,555]),
      path('roots',62,[1114,140],[1017,299],[1017,551]),
      path('shade',48,[1433,244],[1306,331],[1337,557]),
      path('edge',58,[1557,554],[1557,785]),
      path('log',46,[445,744],[507,812],[507,917],[507,1040]),
      path('camp',65,[850,621],[860,804],[809,920],[791,1040]),
      path('bones',59,[1391,767],[1284,858],[1264,1040]),
      path('leaf',39,[507,812],[679,735]),
      path('cairn',44,[860,804],[1205,804],[1284,858])
    ]
  };
}

function citadel(){
  const north=[[180,245],[316,245],[437,124],[671,124],[778,231],[935,231],[1070,96],[1280,96],[1280,223],[1584,223],[1740,245]];
  return {
    landmarks:[
      high('turret',181,411,177,197),high('stable',463,431,223,153),
      high('bailey',833,439,303,165),high('tower',1162,437,145,163),
      high('wall',1453,425,191,163),low('chimney',1654,414,91,181),
      low('guard',154,658,109,91),gate(281,660,113),low('stock',392,660,86,111),
      low('box',1601,654,147,120),low('truck',330,905,222,97),
      low('cart',652,933,150,129),low('bench',1111,923,176,112),
      high('lab',1489,903,217,99),low('bell',267,119,145,74)
    ],
    sites:[site('A',1280,96,'Chemin de ronde','Rampart walk'),site('B',1740,1040,'Remise des moteurs','Motor pool')],
    flow:race(keep,north[1],north[3],north[5],north[7],north[9]),
    paths:[
      path('rampart',65,...north),path('perimeter',67,[180,245],[52,245],[52,1040],[1740,1040],[1740,245]),
      path('steps',54,[316,245],[316,562],[52,562]),
      path('turret',56,[316,562],[534,562],[534,800],[52,800]),
      path('arch',50,[281,562],[281,800]),
      path('bridge',60,[671,124],[671,262],[629,304],[629,562],[534,562]),
      path('arcade',88,[629,562],[726,659],[938,659],[1047,550],[1301,550]),
      path('cross',56,[1070,96],[1047,221],[1047,550]),path('battery',53,[1280,223],[1301,550],[1740,550]),
      path('ramp',60,[1740,808],[1319,808],[1210,699],[1092,699],[938,795],[738,795],[534,800]),
      path('underpass',55,[1301,550],[1425,674],[1319,808],[1285,1040]),
      path('square',73,[834,552],[834,1040]),
      path('wagon',55,[534,800],[534,1040]),
      path('guardhouse',40,[726,659],[738,795],[938,659],[938,795],[726,659]),
      path('belfry',47,[1656,808],[1656,1040])
    ]
  };
}

const layouts=new Map([[lab,icelab],[office,offices],[scan,airlock],[crypt,portals],
  [dune,convoy],[court,colonnade],[fern,canopy],[keep,citadel]]);

// A narrow range of floor values leaves room for luminous survey icons.
// Paving, footpaths and friezes stay flat. All raised volumes are sprites.
const black='#171527',iron='#313c4b',steel='#5b7485',zinc='#8facb4',ice='#d7fcff';
const clay='#995138',umber='#512c2c',sand='#e8a355',gold='#ffd158',ivory='#fff1bc';
const teal='#15ada9',cyan='#4effed',red='#e94341',moss='#487c38',lime='#a4d944';
const sides=[-1,1];
const palettes={
  [lab]:  ['#152c49','#244661','#548bac','#86e6e9','#79f9fe'],
  [office]:['#312e37','#3a4143','#565d62','#8b8b80','#aee7dc'],
  [scan]: ['#161d27','#212b38','#373e4c','#8d5838','#ffac49'],
  [crypt]:['#291c3a','#413051','#715572','#b48a72','#e6b664'],
  [dune]: ['#ce783e','#d58746','#e9a853','#b66837','#f9d377'],
  [court]:['#bd774d','#ce8b59','#fed387','#8e5536','#39b1ae'],
  [fern]: ['#163e36','#1c5641','#9d8654','#52342b','#d3e963'],
  [keep]: ['#243040','#394359','#596e83','#8194ab','#ffb467']
};
function band(c,points,width,edge,color){
  line(c,points,edge,width+5);
  line(c,points,color,width);
}
function diagonal(c,x,y,width,tint=gold){
  rect(c,x,y,width,11,black);
  for(let i=0;i<width-12;i+=15)
    poly(c,[[x+i,y+10],[x+i+6,y+1],[x+i+13,y+1],[x+i+7,y+10]],tint,null);
}
function ring(c,x,y,r,tint,fill=black){
  oval(c,x,y,r,r,fill,black,4);
  oval(c,x,y,r-4,r-4,null,tint,3);
  for(let i=0;i<8;i++){
    const a=TAU*i/8;
    oval(c,x+(r-4)*Math.cos(a),y+(r-4)*Math.sin(a),2,2,ivory);
  }
}
function blade(c,x,y,dx,dy,color,vein){
  poly(c,[[x,y],[x+dx*.42-dy*.17,y+dy*.42+dx*.17],[x+dx,y+dy],
    [x+dx*.5+dy*.17,y+dy*.5-dx*.17]],color,black,1);
  line(c,[[x,y],[x+dx*.7,y+dy*.7]],vein,1.6);
}
function foliage(c,x,y,r){
  for(let i=0;i<10;i++){
    const a=i*TAU/10;
    const size=r*(i%2?.71:1);
    blade(c,x,y,size*Math.cos(a),size*.69*Math.sin(a),i%3?'#237446':moss,'#9bca52');
  }
  for(const d of sides)blade(c,x,y,d*r*.34,-r*.45,'#78b93e',lime);
}
function bricks(c,w){
  const [base,fill]=palettes[w];
  const horizontal=w===office||w===lab;
  const tw=horizontal?103:w===court?130:60,th=w===court?57:36;
  for(let j=0;j<1100;j+=th){
    const shift=horizontal?0:(j/th)%2*tw/2;
    for(let i=-shift;i<1900;i+=tw){
      rect(c,i,j,tw-2,th-2,fill);
      rect(c,i,j,tw-3,2,'#ffffff17');
      if(((i+j)*7%11+11)%11<3)rect(c,i,j,tw-2,th-2,'#0e071427');
      if(w===lab||w===scan)rect(c,i+4,j+4,4,4,base);
      if(w===office)for(let k=3;k<th;k+=7)rect(c,i,j+k,tw-2,2,'#0f121818');
    }
  }
}
function bed(c,w){
  const [base,fill]=palettes[w];
  rect(c,0,-12,1930,1140,base);
  if(w===dune){
    for(let i=0;i<100;i++){
      const x=(i*173)%1900,y=i*311%1080;
      const dune=[[x-86,y+10],[x,y-8],[x+55,y-5],[x+95,y+10],[x,y+6]];
      poly(c,dune,fill,null);
      line(c,dune.slice(0,4),'#f8cb756b',4);
    }
    for(let i=0;i<1700;i++)rect(c,(i*499)%1895,(i*i*31+41*i)%1084,2+i%13,3,i%2?clay:'#ffc86c');
  }else if(w===fern){
    for(let i=0;i<130;i++){
      const x=i*313%1860,y=i*769%1080;
      oval(c,x,y,49+i%44,39,fill);
      foliage(c,x,y,35+i%44);
    }
    const river=[[527,-40],[551,235],[877,451],[697,688],[970,899],[970,1140]];
    c.lineJoin='round';
    band(c,river,131,'#224833','#0d7174');
    line(c,river,'#0f9291',99);
    for(let i=0;i<river.length-1;i++){
      const [x,y]=river[i],[a,b]=river[i+1];
      for(let j=0;j<12;j++){
        const f=j/12;
        rect(c,x+(a-x)*f+31*Math.cos(j*11)-12,y+(b-y)*f,10+j,3,'#9bffd7aa');
      }
    }
  }else{
    bricks(c,w);
    if(w===lab){
      for(const x of [295,613,1048,1298,1558]){
        band(c,[[x,0],[x,451],[x-195,646],[x-195,1112]],33,black,'#227e9c');
        line(c,[[x-9,0],[x-9,447],[x-204,642],[x-204,1112]],cyan,4);
      }
    }else if(w===scan){
      for(let i=8;i<1900;i+=15)for(let j=7;j<1080;j+=18)rect(c,i,j,7,9,'#0e131d');
      for(const y of [195,685,952])band(c,[[0,y],[1900,y]],21,iron,'#5e3a34');
    }else if(w===office){
      for(const x of [218,333,482,1091,1311,1522]){
        rect(c,x,0,44,1100,'#0000182e');
        rect(c,x,248,200,7,'#909e9f31');
      }
    }else if(w===keep){
      for(let i=0;i<152;i++){
        const x=i*547%1890,y=i*653%1090;
        oval(c,x,y,50+i%24,18,'#8fa6bf87');
        oval(c,x+3,y-5,49+i%24,15,'#c7e4ea97');
      }
    }
  }
}
function paving(c,w,ways){
  const [, ,road,trim,accent]=palettes[w];
  c.lineJoin=w===dune||w===fern?'round':'bevel';
  const rounded=w===fern||w===dune;
  c.lineCap=rounded?'round':'butt';
  // Draw all borders before surfaces to leave junctions open.
  for(const [offset,tint] of [[11,rounded?'#65382675':black],[7,trim],[0,road]])
    for(const p of ways)line(c,p.points,tint,p.width+offset);
  c.lineCap='butt';
  for(const {points,width} of ways){
    if(w===dune){
      for(const [n,p] of points.entries()){
        if(!n)continue;
        const [x,y]=points[n-1],a=Math.atan2(p[1]-y,p[0]-x);
        c.save();c.translate(x,y);c.rotate(a);
        for(const s of sides){
          const k=s*width*.26,span=Math.hypot(p[1]-y,p[0]-x);
          rect(c,0,k-8,span,16,'#a7633966');
          for(let j=0;j<span-6;j+=13){
            rect(c,j,k-7,7,14,'#75402dab');
            rect(c,j+6,k-7,2,14,'#ffe68f8f');
          }
        }
        c.restore();
      }
    }else if(w===lab){
      line(c,points,'#cedff52f',width-19);
      c.setLineDash([9,135,34,41]);line(c,points,ice,4);
    }else if(w===office){
      c.setLineDash([2,44]);line(c,points,'#22253b64',width-2);
      c.setLineDash([35,135]);line(c,points,'#d7efe335',width-18);
    }else if(w===scan){
      c.setLineDash([22,9]);line(c,points,'#101d2896',width-14);
      c.setLineDash([14,71]);line(c,points,accent,4);
    }else if(w===fern){
      c.setLineDash([2,14]);line(c,points,'#553c3596',width-1);
      c.setLineDash([4,25]);line(c,points,'#e5e48f92',6);
    }else{
      c.setLineDash([2,39]);line(c,points,'#21192667',width-2);
      c.setLineDash([4,27]);line(c,points,w===court?'#8f532f87':accent,4);
    }
    c.setLineDash([]);
  }
}
const glasses=['#ffaf31','#9ea9ff','#ffe677','#e576fa','#41c8f4','#ff545a','#78e662'];
function compass(c,x,y,r,col){
  at(c,x,y,()=>{
    for(let i=0;i<8;i++){
      c.rotate(TAU/8);
      poly(c,[[0,0],[-8,-r*.57],[0,-r],[8,-r*.57]],col,black,2);
    }
    oval(c,0,0,12,12,ivory,black,3);
  });
}
function ibis(c,x,y,size){
  at(c,x,y,()=>{
    for(const s of sides){
      for(let i=0;i<6;i++){
        const u=s*(25+i*14);
        poly(c,[[u-11*s,-9],[u+5*s,-12-i*4],[u+14*s,23-i*5],[u,28-i*4]],i%2?teal:'#205182',umber,3);
      }
      band(c,[[22*s,-7],[77*s,-21],[123*s,-47]],7,umber,gold);
    }
    oval(c,0,-4,30,30,clay,umber,3);oval(c,0,-4,25,25,gold,umber,3);
    oval(c,-4,-10,14,14,'#ffec93');
  },size);
}
function centres(c,w){
  if(w===lab){
    for(const x of [626,1055,1309]){
      poly(c,[[x-18,527],[x+15,527],[x-107,728],[x-145,728]],'#d5ffff23',null);
      line(c,[[x-2,527],[x-126,728]],'#ffffff50',3);
    }
    for(const s of sides)for(let j=0;j<3;j++)
      line(c,[[852+s*(82+j*23),660],[852+s*(97+j*23),675],[852+s*(82+j*23),690]],cyan,7);
    for(let j=0;j<30;j++)rect(c,542+j*23,534+(j%3)*6,6,3,'#ffffff9e');
  }else if(w===office){
    // Scattered meeting notes cross the spill from the lift.
    for(let j=0;j<26;j++){
      const x=814+144*Math.sin(j/5)+37*Math.cos(j*9),y=532+j*15;
      at(c,x,y,()=>{
        c.rotate(j*.91);
        floor(c,-11,-13,22,28,'#ccc6b5');
        for(let l=-6;l<10;l+=5)rect(c,-7,l,12,2,steel);
        rect(c,-7,-10,9,3,j%3?iron:red);
      });
    }
    for(const x of [196,437,843,1062,1478])rect(c,x,591,44,117,'#bde6d319');
    line(c,[[518,571],[618,595],[652,677],[708,703],[747,701]],black,5);
    for(const x of [690,889,1030])rect(c,x,751,59,9,'#beefe72e');
  }else if(w===scan){
    ring(c,824,680,187,'#aa6234','#17222ebd');
    for(let i=0;i<3;i++){
      c.setLineDash(i===2?[26,12]:[166,12]);
      oval(c,824,680,154-i*17,154-i*17,null,i===2?cyan:gold,8);
    }
    c.setLineDash([]);
    compass(c,824,680,63,steel);
    line(c,[[477,552],[542,551],[629,642],[654,642]],'#e67534',9);
    line(c,[[1039,735],[1214,735],[1282,666],[1410,666]],black,6);
  }else if(w===crypt){
    ring(c,837,685,149,'#ce9448','#30213f');
    at(c,837,685,()=>{
      for(let j=0;j<7;j++){
        c.rotate(TAU/7);
        poly(c,[[0,-29],[-39,-86],[0,-134],[39,-86]],'#543855',gold,3);
        poly(c,[[0,-48],[-21,-85],[0,-112],[21,-85]],glasses[j],black,4);
      }
      oval(c,0,0,23,23,'#f8dfa7',gold,4);
    });
  }else if(w===dune){
    for(let j=0;j<74;j++){
      const x=131+(j*137)%1526,y=533+(j*967)%359;
      poly(c,[[x-6,y+2],[x-3,y-3],[x+6,y-2],[x+8,y+3]],j%3?clay:'#edc06a',umber,1);
    }
  }else if(w===court){
    for(const x of [759,900]){
      rect(c,x,208,7,830,'#81502e');
      for(let y=214;y<1034;y+=17)rect(c,x+1,y,5,12,teal);
    }
    ibis(c,833,660,1.48);
    for(const x of [318,519,1170,1350])compass(c,x,708,41,'#d49a51');
  }else if(w===fern){
    for(let j=0;j<31;j++){
      const x=665+75*Math.cos(j*6),y=j*37;
      oval(c,x,y,7,3,'#fff29181');
    }
    for(const a of [[432,543],[1181,787],[620,725],[1160,306],[1580,954]])foliage(c,...a,44);
  }else if(w===keep){
    rect(c,801,553,67,481,'#813534');rect(c,804,553,61,481,'#ab4942');
    for(const x of [808,858])rect(c,x,553,3,481,gold);
    for(let j=0;j<11;j++)rect(c,801,553+j*45,67,4,'#29132d69');
    for(const x of [609,1062,1463])glow(c,x,562,104,'#ff962058');
  }
}
function ground(c,d,l){
  drawBiomeGround(c,d,l);
  const w=d.universe;
  c.save();
  c.translate(0,FOOT);
  c.beginPath();c.rect(18,4,1832,1092);c.clip();
  bed(c,w);
  const ways=l.paths.filter(p=>!p.id.startsWith('outer-') || p.id==='outer-entrance'
    || p.id==='outer-market-road'||p.id.startsWith('outer-link-'));
  paving(c,w,ways);
  centres(c,w);
  for(const p of l.landmarks){
    if(p.id==='pass'||p.id.startsWith('outer-'))continue;
    oval(c,p.x+5,p.y+p.h*.39,p.w*.53,p.h*.26,'#10112567');
    if(w===court&&p.kind==='tower'){
      const x=p.x,y=p.y+p.h/2;
      poly(c,[[x-p.w*.37,y],[x+p.w*.37,y],[x+p.w*.37+136,y+86],[x-p.w*.37+136,y+86]],'#5a291f65',null);
    }
  }
  c.restore();
}

// Elevations. The horizontal origin is the centre of the base. The last
// coordinate of each sprite is its southern contact with the playing field.
function plate(c,x,y,w,h,color,top=zinc){
  floor(c,x,y,w,h,color);
  rect(c,x+1,y+1,w-2,3,top);rect(c,x+1,y,3,h-2,top);
  rect(c,x+w-6,y+5,6,h-5,'#03092855');rect(c,x,y+h-6,w,6,'#1611236e');
  if(w>41&&h>28)for(const a of [x+6,x+w-11])for(const b of [y+6,y+h-11]){
    rect(c,a,b,5,5,black);rect(c,a,b,4,3,top);
  }
}
function lamp(c,x,y,tint=cyan,r=5){
  glow(c,x,y,r*3.7,tint+'88');oval(c,x,y,r+2,r+2,black);
  oval(c,x,y,r,r,tint);oval(c,x-r/3,y-r/3,r*.4,r*.4,ice);
}
function hatch(c,x,y,w,h,tint=iron){
  plate(c,x,y,w,h,tint);
  for(let i=8;i<h-8;i+=8){
    rect(c,x+6,y+i,w-12,5,black);rect(c,x+8,y+i+5,w-16,2,steel);
  }
}
function caseBox(c,x,y,w,h,tint=clay,trim=sand){
  plate(c,x,y,w,h,tint,trim);
  for(let i=15;i<w-7;i+=15)rect(c,x+i,y+3,2,h-7,'#250f1777');
  for(const s of sides)band(c,[[x+5,y+h/2-s*(h/2-5)],[x+w-5,y+h/2+s*(h/2-5)]],5,umber,trim);
  for(const i of [x,x+w-12])for(const j of [y,y+h-10])plate(c,i,j,12,10,iron);
}
function drum(c,x,y,r,h,base,trim){
  floor(c,x-r,y-h,r*2,h,base);
  rect(c,x-r+4,y-h+1,6,h-3,trim);rect(c,x+r-11,y-h+1,10,h-3,'#21152a55');
  for(const a of [y-h*.75,y-h*.29])floor(c,x-r-2,a,r*2+4,4,trim);
  oval(c,x,y-h,r+1,r*.33,trim,black,3);
  oval(c,x,y-h,r*.75,r*.19,base);
  oval(c,x+r*.47,y-h,3,3,black);
}
function wheel(c,x,y,r,col=steel){
  oval(c,x,y,r,r,black,black,3);
  c.save();c.setLineDash([6,3]);oval(c,x,y,r-3,r-3,null,iron,5);c.restore();
  oval(c,x,y,r*.68,r*.68,col,black,2);oval(c,x,y,r*.41,r*.41,iron,zinc,2);
  oval(c,x,y,r*.16,r*.16,ice);
}
function pane(c,x,y,w,h,tint,glass){
  floor(c,x,y,w,h,tint);rect(c,x+4,y+3,w*.26,h-5,glass);
  rect(c,x+w-9,y+3,5,h-5,'#07153183');
  poly(c,[[x+1,y+h*.38],[x+w-1,y+h*.18],[x+w-1,y+h*.29],[x+1,y+h*.49]],'#ffffff47',null);
  rect(c,x+4,y+4,2,h*.65,ice);
}
function gauge(c,x,y,r,col=red){
  ring(c,x,y,r,zinc,iron);
  oval(c,x,y,r*.65,r*.65,ivory);
  for(let i=-3;i<=3;i++){
    const a=TAU*i/12;
    oval(c,x+Math.sin(a)*r*.52,y-Math.cos(a)*r*.52,1.8,1.8,black);
  }
  line(c,[[x,y],[x+r*.41,y-r*.38]],col,3);
  oval(c,x,y,4,4,black);
}
function fan(c,x,y,r,tint){
  ring(c,x,y,r,steel,black);
  at(c,x,y,()=>{
    for(let i=0;i<8;i++){
      c.rotate(TAU/8);
      poly(c,[[2,-4],[-5,-r*.54],[1,-r*.86],[r*.34,-r*.69],[8,-r*.2]],tint);
    }
    oval(c,0,0,r*.23,r*.23,iron,zinc,3);lamp(c,0,0,gold,r*.1);
  });
}
function vial(c,x,y,r,h,tint=cyan){
  const pale=tint===cyan?ice:ivory;
  pane(c,x-r,y-h,2*r,h,'#135276','#398baa');
  rect(c,x-r+7,y-h*.65,r*2-12,h*.61,tint+'99');
  line(c,[[x-r+6,y-h*.65],[x+r-5,y-h*.65]],pale,4);
  for(let j=0;j<6;j++)oval(c,x+Math.sin(j*3.5)*r*.55,y-h*(.12+j*.09),j%3+2,j%3+2,null,pale,1);
  for(const k of [y-h-8,y-10]){
    plate(c,x-r-3,k,r*2+6,12,steel);
    rect(c,x-r+4,k+4,r*2-8,3,tint);
  }
}
function barrier(c,b,w){
  const col=palettes[w][4],ancient=[fern,crypt,court,keep].includes(w);
  const x=b.w/2-9,light=b.opened?'#74ffb2':'#ff6953';
  for(const s of sides){
    const u=s*x;
    if(ancient){
      stone(c,u-10,-49,20,50,umber,w===court?sand:steel);
      floor(c,u-13,-58,26,10,w===court?gold:iron);
      poly(c,[[u-11,-57],[u,-75],[u+11,-57]],col);
    }else{
      plate(c,u-10,-57,20,56,iron);
      plate(c,u-13,-57,26,18,palettes[w][3]);
      diagonal(c,u-7,-28,15,col);
    }
    lamp(c,u,-47,light,6);
    floor(c,u-12,-9,24,9,palettes[w][3]);
    if(b.opened)band(c,[[u,-26],[u+7*s,-76]],6,black,col);
  }
  if(b.opened)return;
  if(ancient){
    for(let a=-x+15;a<=x-15;a+=15)
      poly(c,[[a-5,-42],[a+5,-42],[a+5,-12],[a,-1],[a-5,-12]],w===fern?clay:iron);
    for(const y of [-41,-21])floor(c,-x,y,2*x,8,col);
    poly(c,[[0,-46],[13,-27],[0,-9],[-13,-27]],umber,gold,2);
    lamp(c,0,-28,light,5);
  }else{
    plate(c,-x,-40,2*x,27,steel);
    diagonal(c,-x+3,-32,2*x-5,w===lab?cyan:gold);
    lamp(c,0,-27,light,8);
  }
}

function coldArt(c,id){
  if(id==='glass'){
    // Modules suspended over a glazed bridge. A frozen conduit descends
    // through the gap between two opposing broken roof lines.
    plate(c,-157,-155,314,148,iron);
    for(let i=-149;i<137;i+=34)pane(c,i,-142,30,109,'#1c697e','#389aa6');
    for(const s of sides){
      const f=s*108;
      plate(c,f-49,-168,98,22,steel);
      poly(c,[[f-59,-163],[f-17,-190],[f+17,-190],[f+59,-163]],iron);
      for(let j=-1;j<2;j++)vial(c,f+j*31,-35,12,87,j===0?gold:cyan);
      hatch(c,f-44,-27,88,23);
      lamp(c,f,-167,cyan);
      band(c,[[s*156,-138],[s*161,-53],[s*151,-36]],8,black,zinc);
    }
    plate(c,-64,-181,128,176,'#143153');
    for(const s of sides)band(c,[[s*72,-13],[s*61,-116],[s*38,-153],[s*21,-153]],8,black,teal);
    vial(c,0,-39,40,130);
    for(let i=0;i<6;i++)rect(c,-20,-83+i*6,39-i*5,3,'#e1fdffbf');
    plate(c,-67,-32,134,29,steel);
    for(let j=-2;j<3;j++)rect(c,24*j-9,-22,18,6,j?cyan:gold);
  }else if(id==='tank'){
    drum(c,0,-8,57,142,steel,zinc);gauge(c,0,-85,32,teal);
    for(const s of sides)band(c,[[s*48,-167],[s*69,-142],[s*69,-31]],8,black,cyan);
  }else if(id==='bottles'){
    plate(c,-93,-128,186,126,iron);
    hatch(c,-89,-98,178,71);
    for(const i of [-69,-23,23,69])vial(c,i,-19,17,87,Math.abs(i)===23?cyan:'#fd7bde');
    plate(c,-96,-138,192,24,'#24577b');rect(c,-76,-130,152,6,cyan);
  }else if(id==='coil'){
    plate(c,-71,-159,142,153,iron);
    for(const s of sides)hatch(c,s*53-13,-143,26,106);
    for(let j=0;j<5;j++){
      const y=-140+j*25;
      oval(c,0,y,48,13,'#225272',black,5);
      oval(c,0,y,46,12,null,cyan,4);
    }
    band(c,[[0,-162],[0,-21]],12,black,'#709bb4');
    lamp(c,0,-82,cyan,17);
    plate(c,-68,-26,136,26,steel);diagonal(c,-53,-18,102,cyan);
  }else if(id==='mask'){
    plate(c,-82,-141,164,141,steel);
    for(const x of [-65,10])pane(c,x,-109,55,97,'#134459','#087a9a');
    for(let j=0;j<3;j++)rect(c,-71,-122+j*9,141,4,cyan);
    lamp(c,0,-127,red);
  }else if(id==='duct'){
    plate(c,-48,-133,96,129,iron);
    fan(c,0,-86,39,teal);hatch(c,-38,-39,76,30);
  }else if(id==='meter'){
    plate(c,-33,-65,66,65,iron);gauge(c,0,-37,28);
  }else if(id==='valve'){
    band(c,[[-45,-30],[38,-30],[38,-79]],19,black,zinc);
    ring(c,0,-40,31,red,iron);compass(c,0,-40,19,red);
  }else if(id==='gauge'){
    plate(c,-60,-79,120,78,iron);
    gauge(c,-22,-48,23);gauge(c,26,-48,23,teal);rect(c,-48,-16,90,4,cyan);
  }else if(id==='vent'){
    hatch(c,-71,-61,142,61,steel);diagonal(c,-65,-55,130,cyan);
  }else if(id==='pod'){
    drum(c,0,-2,49,92,iron,zinc);vial(c,0,-15,28,69);
  }else if(id==='relay'){
    plate(c,-84,-68,168,67,iron);hatch(c,-78,-62,89,55);
    for(let i=0;i<4;i++)lamp(c,31+i*12,-42,cyan,4);
    rect(c,22,-28,51,9,teal);
  }else if(id==='canisters'){
    for(let i=-2;i<=2;i++)drum(c,40*i,-4,17,i%2?53:64,steel,cyan);
  }else if(id==='cooler'){
    plate(c,-77,-77,154,77,steel);
    for(const s of sides)fan(c,s*36,-39,32,zinc);
  }
}

function cabinet(c,x,y,w,h){
  plate(c,x,y-h,w,h,'#556068','#7c8a93');
  for(let i=y-31;i>y-h;i-=31){
    floor(c,x+5,i+3,w-11,26,'#404a57');
    rect(c,x+w/2-9,i+8,18,7,'#c6c2ab');rect(c,x+w/2-8,i+18,16,3,black);
  }
}
function lampStrip(c,x,y,w){
  floor(c,x,y,w,12,iron);
  rect(c,x+6,y+3,w-12,5,ice);
  for(const u of [.2,.5,.8])glow(c,x+u*w,y+6,w*.34,'#c6fff767');
}
function desk(c,x,y,tint){
  plate(c,x-49,y-29,98,30,tint);
  plate(c,x-54,y-36,108,19,'#9b7958','#ecbd85');
  floor(c,x-34,y-76,54,39,iron);rect(c,x-30,y-72,46,31,'#255452');
  for(let i=0;i<5;i++)rect(c,x-27,y-68+i*4,i%2?27:16,1,'#93e4bd');
  floor(c,x-35,y-30,55,8,zinc);
  for(let i=0;i<8;i++)rect(c,x-32+i*6,y-29,3,5,black);
  floor(c,x+28,y-54,12,17,'#e2dbbc');oval(c,x+34,y-54,6,3,black);
}
function armacham(c,id){
  const wall='#695d58',wood='#8e6241';
  if(id==='lifts'){
    plate(c,-127,-159,254,157,wall,zinc);
    for(const s of sides){
      const u=s*62;
      plate(c,u-54,-138,108,137,iron);
      for(const d of sides){
        const x=u+d*21-21;
        floor(c,x,-126,42,118,'#879095');
        rect(c,x+3,-125,4,116,zinc);rect(c,x+26,-125,10,116,'#646771');
        rect(c,x,-82,40,53,'#24243342');
      }
      floor(c,u-6,-123,s<0?5:21,114,black);
      rect(c,u+1,-121,3,109,s<0?steel:'#9c232d');
      floor(c,u-30,-150,60,15,black);
      poly(c,[[u-8,-146],[u+8,-146],[u,-137]],s<0?ice:red,null);
      lamp(c,s*7,-66,s>0?red:cyan,4);
      rect(c,u-51,-8,102,4,zinc);
    }
    lampStrip(c,-118,-167,114);
    line(c,[[12,-166],[31,-154],[97,-165]],black,5);
    c.save();c.translate(21,-155);c.rotate(-.11);lampStrip(c,0,0,87);c.restore();
    poly(c,[[73,-21],[69,-3],[49,8],[110,7],[88,0],[83,-19]],'#782532',null);
  }else if(id==='archive'){
    for(let j=-1;j<=1;j++)cabinet(c,64*j-31,-2,62,129);
    for(const j of [-63,0,63])caseBox(c,j-22,-164,44,30,wood,zinc);
    floor(c,6,-74,42,17,iron);rect(c,10,-79,30,12,ivory);
  }else if(id==='desks'){
    plate(c,-108,-109,216,106,'#4e4e53');
    for(const s of sides)desk(c,s*54,-6,wood);
    lampStrip(c,-99,-118,184);
    rect(c,3,-98,3,66,black);
  }else if(id==='glass'){
    plate(c,-94,-158,188,153,iron);
    for(let i=0;i<4;i++)pane(c,-86+i*44,-145,41,131,'#1c373c','#236263');
    for(let i=0;i<10;i++)rect(c,-85,-133+8*i,169,4,i<5?zinc:steel);
    line(c,[[14,-89],[26,-76],[12,-53],[33,-26]],ice,2);
    line(c,[[19,-61],[48,-73],[60,-51]],ice,2);
    rect(c,-91,-20,182,12,wood);
  }else if(id==='board'){
    plate(c,-81,-115,162,94,wood,sand);
    for(let j=0;j<7;j++){
      const x=-63+44*(j%3),y=-96+Math.floor(j/3)*26;
      floor(c,x,y,39,23,'#d9d4b8');rect(c,x+8,y+7,27,3,steel);rect(c,x+5,y+2,4,5,red);
    }
    line(c,[[-41,-62],[46,-82],[45,-53],[-47,-93],[4,-50]],red,2);
    for(const s of sides)floor(c,s*67-3,-20,8,21,iron);
  }else if(id==='vent'){
    plate(c,-55,-154,110,152,wall);
    hatch(c,-42,-145,84,86);lamp(c,0,-37,red);
    for(let i=0;i<3;i++)rect(c,-44,-24+i*7,88,3,iron);
  }else if(id==='boxes'){
    for(const d of sides)plate(c,d*32-29,-52,58,50,wood,sand);
    plate(c,-34,-84,68,31,clay,sand);rect(c,-13,-76,27,13,ivory);
  }else if(id==='shred'){
    plate(c,-31,-74,62,74,iron);rect(c,-24,-65,48,10,black);
    for(let j=0;j<9;j++)rect(c,-21+5*j,-54,3,23+5*Math.sin(j),ivory);
  }else if(id==='drain'){
    hatch(c,-30,-66,60,65);lamp(c,-10,-15,red,3);
  }else if(id==='bench'){
    for(const s of [-1,0,1]){
      const x=s*87;
      plate(c,x-43,-71,86,67,'#31535a');
      plate(c,x-41,-34,82,24,'#40646b');
      for(const d of sides)floor(c,x+d*41-3,-40,8,38,wood);
    }
    poly(c,[[-20,-30],[11,-35],[26,-21],[-9,-17]],ivory);
  }else if(id==='locker'){
    for(let j=-1;j<=1;j++)cabinet(c,j*46-21,-1,42,66);
  }else if(id==='cart'){
    for(const s of sides)wheel(c,s*69,-12,10);
    floor(c,-81,-28,160,10,zinc);plate(c,-65,-93,99,63,steel);
    hatch(c,-51,-79,72,41);band(c,[[79,-28],[79,-91],[69,-91]],4,black,zinc);
  }else if(id==='lobby'){
    desk(c,0,-6,clay);for(const s of sides)floor(c,s*63-6,-41,18,39,wood);
  }else if(id==='cooler'){
    plate(c,-31,-56,62,56,zinc);vial(c,0,-55,18,29);lamp(c,9,-35,red,4);
  }
}

function pressureArt(c,id){
  const furnace='#a9572d',slate='#24232d';
  if(id==='iris'){
    plate(c,-147,-162,294,158,iron);
    for(const s of sides){
      const x=s*118;
      hatch(c,x-24,-147,48,142);
      plate(c,x-20,-128,40,67,furnace,gold);
      for(const a of [-123,-113,-103])rect(c,x-14,a+5,28,5,gold);
      lamp(c,x,-72,red,6);
      band(c,[[s*148,-149],[s*117,-175],[s*59,-175],[s*39,-147]],9,black,steel);
    }
    ring(c,0,-89,93,steel,slate);
    at(c,0,-89,()=>{
      for(let j=0;j<12;j++){
        c.rotate(TAU/12);
        poly(c,[[0,-82],[38,-73],[13,-16],[-16,-16]],j%2?steel:iron);
        rect(c,-3,-81,7,9,j%3?gold:red);
      }
    });
    ring(c,0,-89,48,furnace);ring(c,0,-89,27,cyan);
    lamp(c,0,-89,cyan,9);
    plate(c,-84,-21,168,21,iron);diagonal(c,-72,-17,143);
  }else if(id==='fan'){
    plate(c,-85,-147,170,146,'#5b3b32',furnace);
    fan(c,0,-83,67,zinc);
    for(const s of sides)floor(c,s*29-2,-150,6,131,iron);
    diagonal(c,-72,-13,144);
  }else if(id==='racks'){
    plate(c,-87,-172,174,172,slate);
    for(const i of [-58,0,58]){
      plate(c,i-26,-160,52,153,iron,steel);
      pane(c,i-17,-154,34,120,'#0e2429','#415350');
      rect(c,i-14,-76,28,51,'#38d3cf66');rect(c,i-12,-28,24,5,cyan);
      lamp(c,i,-120,gold,6);
    }
    for(const j of [-134,-52])floor(c,-89,j,178,6,steel);
  }else if(id==='bunks'){
    plate(c,-95,-128,190,126,iron);
    for(const s of [-117,-59]){
      floor(c,-81,s,165,49,black);plate(c,-76,s+5,122,35,steel);
      diagonal(c,-71,s+18,108);lamp(c,66,s+24,cyan);
    }
  }else if(id==='tubes'){
    hatch(c,-81,-118,158,111);
    for(let i=0;i<4;i++){
      const x=-62+i*34;
      band(c,[[x,-7],[x,-85-i*9],[x+20,-107-i*9],[x+20,-151]],16,black,i%2?furnace:steel);
      rect(c,x-7,-87,8,66,i%2?sand:zinc);floor(c,x-12,-49,24,12,iron);
    }
  }else if(id==='drum'){
    drum(c,0,-7,54,94,furnace,sand);diagonal(c,-41,-66,82);
  }else if(id==='bollard'){
    drum(c,0,-6,26,63,steel,furnace);lamp(c,0,-69,gold);
  }else if(id==='panel'){
    plate(c,-44,-61,89,61,iron);
    pane(c,-33,-51,44,37,teal,cyan);lamp(c,28,-33,gold);
  }else if(id==='crate'){
    caseBox(c,-71,-94,142,90,iron,steel);
    for(let j=-1;j<2;j++)floor(c,j*21-5,-82,10,61,furnace);
  }else if(id==='skid'){
    plate(c,-125,-44,250,42,steel);
    for(let j=-1;j<=1;j++)caseBox(c,j*79-37,-83,74,51,furnace,sand);
    hatch(c,-107,-29,214,24);
  }else if(id==='cell'){
    plate(c,-80,-83,160,79,iron);
    for(let i=-54;i<=54;i+=36)vial(c,i,-17,13,51,'#ffb548');
  }else if(id==='pump'){
    drum(c,0,-5,59,76,furnace,zinc);gauge(c,0,-47,23);
    band(c,[[-70,-34],[-70,-86],[40,-86]],9,black,steel);
  }else if(id==='lift'){
    hatch(c,-113,-71,226,71);diagonal(c,-99,-18,198);
    for(const s of sides){plate(c,s*103-14,-101,28,100,furnace);lamp(c,s*103,-87,gold);}
  }
}

function fire(c,x,y,size){
  at(c,x,y,()=>{
    glow(c,0,-19,53,'#ff852988');
    poly(c,[[-16,-10],[-21,-42],[-12,-31],[2,-67],[9,-27],[19,-43],[15,-10],[2,0]],red,'#8e2924');
    poly(c,[[-12,-12],[-8,-31],[-3,-24],[4,-44],[11,-14],[4,-5]],gold,null);
    poly(c,[[-6,-9],[2,-27],[5,-9]],ivory,null);
  },size);
}
function rockyPillar(c,x,y,h,w,col){
  stone(c,x-w/2,y-h,w,h,'#271d36',col);
  for(const a of [y-h,y-14]){
    floor(c,x-w/2-5,a,w+10,10,col);rect(c,x-w/2-5,a+1,w+10,3,zinc);
  }
  rect(c,x+w/2-9,y-h,9,h,'#15132655');
}
const arches=['sun','moon','star','storm','river','ember','thorn'];
function gothic(c,id){
  const n=arches.indexOf(id);
  const granite='#6f526a',slate='#493553';
  if(n!==-1){
    const scale=[1,.98,1.44,.95,1,1,1][n],color=glasses[n];
    const h=n===2?179:n>=5?97:151;
    const r=46*scale;
    const crest=[[0,-h-12],[-r,-h*.64],[-r,-3],[r,-3],[r,-h*.64]];
    poly(c,crest,'#18112d',black,7);
    line(c,[[1-r,-4],[1-r,-h*.64],[0,-h-10],[r-1,-h*.64],[r-1,-4]],color,7);
    for(const s of sides){
      const x=(r+12)*s;
      rockyPillar(c,x,0,h*.66,22,granite);
      poly(c,[[x-15,-h*.66],[x,-h*.91],[x+15,-h*.66]],slate,black,3);
      band(c,[[x+s*3,-h*.63],[0,-h*1.12]],14,black,granite);
      lamp(c,x,-h*.37,color,6);
      if(n===2){
        rockyPillar(c,s*103,0,148,34,slate);
        fire(c,s*103,-149,.62);
      }
    }
    for(let i=0;i<3;i++)floor(c,-r-6*i,-16+i*6,2*r+12*i,6,granite);
    poly(c,[[0,-h*.98],[-15,-h*.79],[0,-h*.68],[15,-h*.79]],color,gold);
    at(c,0,-h*.42,()=>{
      glow(c,0,0,r*.98,color+'aa');
      for(let j=0;j<n+3;j++){
        c.rotate(TAU/(n+3));
        poly(c,[[0,-3],[-7,-h*.144],[0,-h*.223],[7,-h*.144]],color,black);
      }
      lamp(c,0,0,ivory,5);
    });
  }else if(id==='book'){
    rockyPillar(c,0,-1,88,83,slate);
    for(const s of sides){
      poly(c,[[0,-105],[s*53,-121],[s*58,-72],[0,-59]],ivory,umber,5);
      for(let j=0;j<5;j++)line(c,[[s*8,-98+j*7],[s*43,-106+j*7]],j%2?clay:umber,2);
    }
  }else if(id==='sconce'||id==='flame'){
    rockyPillar(c,0,-3,71,41,granite);
    poly(c,[[-34,-85],[-17,-61],[17,-61],[34,-85]],slate,gold,3);
    if(id==='flame')fire(c,0,-85,.85);else{ ring(c,0,-116,24,glasses[3]);lamp(c,0,-116,glasses[3],12); }
  }else if(id==='altar'){
    stone(c,-60,-56,120,56,slate,granite);
    plate(c,-67,-66,134,17,slate,sand);
    for(const i of [-46,0,46]){floor(c,i-5,-80,10,16,ivory);fire(c,i,-82,.33);}
  }else if(id==='well'){
    stone(c,-75,-48,150,44,slate,granite);
    oval(c,0,-45,82,26,slate,black,4);oval(c,0,-45,73,20,'#361740',glasses[3],3);
    oval(c,4,-43,43,9,null,glasses[1],4);
  }else if(id==='relic'){
    plate(c,-66,-44,132,44,slate,sand);
    for(let i=0;i<7;i++)lamp(c,-51+i*17,-26,glasses[i],5);
    oval(c,0,-77,36,36,slate,gold,3);compass(c,0,-77,33,gold);
  }
}

const khaki='#867745',canvas='#b49652',olive='#625837';
function dunesArt(c,id){
  if(id==='hauler'){
    // A long recovery truck, articulated suspension and a spare front wheel.
    plate(c,-159,-68,318,44,olive,sand);
    for(const n of [-136,-83,-30,87,138])wheel(c,n,-29,27,khaki);
    plate(c,-173,-132,216,78,khaki,canvas);
    poly(c,[[-172,-113],[-165,-147],[-148,-159],[25,-159],[39,-148],[42,-112]],canvas,black,4);
    for(let i=0;i<6;i++){
      const x=-163+i*34;
      rect(c,x,-109,24,46,olive);
      band(c,[[x+2,-149],[x-8,-117],[x-8,-59]],4,umber,sand);
      rect(c,x+3,-106,20,36,khaki);
      rect(c,x+14,-79,4,19,canvas);
    }
    band(c,[[-165,-112],[35,-112]],6,umber,sand);
    plate(c,54,-140,72,93,khaki,sand);
    pane(c,64,-130,50,45,'#49555c','#7e9aaa');
    plate(c,76,-76,17,6,olive,sand);
    plate(c,129,-93,41,48,khaki,sand);
    for(let i=0;i<5;i++)rect(c,134+5*i,-80,3,21,umber);
    plate(c,154,-56,26,15,olive);lamp(c,167,-85,gold,7);
    wheel(c,35,-79,27,olive);
    band(c,[[46,-125],[46,-177],[35,-177]],6,black,steel);
    floor(c,48,-150,82,12,canvas);rect(c,-154,-58,139,7,clay);
  }else if(id==='tower'){
    for(const s of sides)band(c,[[s*46,0],[s*31,-142]],11,umber,canvas);
    for(const d of sides)line(c,[[d*40,-14],[-d*34,-97]],umber,8);
    plate(c,-58,-124,116,29,khaki,sand);
    for(const s of sides)rect(c,s*42-4,-169,8,47,umber);
    poly(c,[[-66,-166],[-41,-189],[41,-189],[66,-166]],olive,umber,3);
    oval(c,0,-138,26,23,khaki,black,3);lamp(c,10,-138,ivory,14);
  }else if(id==='tent'){
    poly(c,[[-111,-2],[-102,-70],[-27,-134],[55,-134],[110,-19],[104,-2]],olive,black,4);
    poly(c,[[-103,-10],[-33,-124],[79,-10]],canvas,black,3);
    poly(c,[[-72,-5],[-31,-82],[23,-5]],black,umber,4);
    poly(c,[[-62,-5],[-31,-82],[-34,-16]],sand,umber,2);
    for(let i=0;i<3;i++)line(c,[[i*31-19,-130],[i*26+46,-19]],khaki,7);
    line(c,[[-31,-131],[-105,-25]],ivory,3);
    lamp(c,-29,-71,gold);
  }else if(id==='fuel'){
    for(let j=0;j<3;j++)drum(c,-45+j*47,-15,21,72,olive,canvas);
    for(const s of sides)drum(c,s*26,-7,22,52,clay,sand);
  }else if(id==='hangar'){
    plate(c,-96,-117,192,114,khaki,sand);
    poly(c,[[-109,-105],[-75,-143],[75,-143],[109,-105]],olive,black,4);
    floor(c,-69,-95,138,91,umber);
    for(let i=0;i<7;i++)floor(c,-69,-92+i*8,138,6,canvas);
    for(const s of sides)lamp(c,84*s,-85,ivory,7);
    diagonal(c,-80,-113,164);
  }else if(id==='light'){
    floor(c,-7,-143,14,144,olive);plate(c,-23,-17,46,15,khaki);
    for(let j=0;j<3;j++)lamp(c,0,-138+22*j,j===0?red:ivory,8);
  }else if(id==='sandbags'){
    for(let i=0;i<3;i++)for(let j=0;j<3;j++){
      const x=-46+j*41+(i%2)*8,y=-12-i*17;
      oval(c,x,y,23,12,canvas,umber,3);rect(c,x-12,y-8,20,4,sand);
    }
  }else if(id==='wheel'){
    wheel(c,0,-27,24,olive);wheel(c,6,-59,19,khaki);
  }else if(id==='rations'){
    for(const s of sides)caseBox(c,s*33-31,-49,62,46,khaki,canvas);
    caseBox(c,-33,-87,70,37,clay,canvas);
  }else if(id==='buggy'){
    plate(c,-89,-43,178,24,olive,canvas);
    for(const s of sides)wheel(c,s*61,-24,24,khaki);
    band(c,[[-63,-46],[-30,-87],[21,-87],[47,-45]],4,black,canvas);
    floor(c,-91,-51,62,13,clay);lamp(c,76,-42,ivory,6);
  }else if(id==='radio'){
    plate(c,-51,-55,102,52,khaki,canvas);
    for(let i=0;i<5;i++)rect(c,-39+6*i,-42,3,26,umber);
    band(c,[[29,-55],[29,-121]],4,black,canvas);lamp(c,29,-121,red,4);
    lamp(c,26,-32,cyan,8);
  }else if(id==='barrels'){
    for(let i=-1;i<=1;i++)drum(c,i*43,-7,20,55,i?olive:clay,sand);
  }else if(id==='jeep'){
    plate(c,-95,-69,187,42,khaki,canvas);
    pane(c,-36,-97,75,31,iron,zinc);floor(c,-42,-103,85,7,canvas);
    for(const s of sides)wheel(c,s*61,-24,23,olive);
    lamp(c,-84,-54,ivory);rect(c,-21,-57,30,4,sand);
  }else if(id==='signal'){
    floor(c,-5,-85,10,85,olive);
    poly(c,[[-35,-69],[9,-69],[9,-80],[36,-57],[9,-35],[9,-45],[-35,-45]],red,black,3);
  }
}

function glyphs(c,x,y,n,color=umber){
  for(let i=0;i<n;i++){
    const u=x+i*22;
    if(i%3===0)poly(c,[[u-7,y+6],[u,y-6],[u+7,y+6]],color,null);
    else if(i%3===1){
      oval(c,u,y-4,5,4,null,color,2);
      line(c,[[u,y],[u,y+9]],color,2);
      line(c,[[u-6,y+2],[u+6,y+2]],color,2);
    }else{
      line(c,[[u-7,y],[u,y-5],[u+7,y],[u,y+4],[u-7,y]],color,2);
      oval(c,u,y,2,2,color);
    }
  }
}
function pharaohColumn(c,h,r,flower){
  const pale='#ffdc96';
  floor(c,-r,-h,2*r,h-4,sand,umber);
  rect(c,-r+4,-h,r*.49,h-7,pale);rect(c,r*.39,-h,r*.58,h-7,'#a35237a6');
  for(const y of [-h+12,-49]){
    floor(c,-r-3,y,r*2+6,25,pale,umber);
    glyphs(c,-22,y+12,3);
    rect(c,-r-4,y-8,r*2+8,6,teal);
  }
  for(const d of [-1,0,1])line(c,[[d*r*.64,-h+39],[d*r*.64,-59]],'#74372469',3);
  floor(c,-r-16,-12,r*2+32,12,clay,umber);
  floor(c,-r-10,-22,r*2+20,10,pale,umber);
  if(flower){
    for(let i=-2;i<3;i++)
      poly(c,[[0,-h+2],[i*18-14,-h-23],[i*21,-h-37],[i*18+14,-h-23]],i%2?teal:'#215373',umber,3);
  }else{
    poly(c,[[-r,-h],[-r-20,-h-33],[r+20,-h-33],[r,-h]],teal,umber,4);
    for(let i=-2;i<3;i++)line(c,[[i*16,-h-31],[i*10,-h]],pale,5);
  }
  floor(c,-r-18,-h-43,2*r+36,11,pale,umber);
  rect(c,-r-14,-h-41,2*r+28,3,gold);
}
function nile(c,id){
  const pale='#ffdc96';
  if(id==='needle'||id==='obelisk'){
    const h=id==='needle'?184:103;
    poly(c,[[-35,-11],[-20,-h+29],[0,-h],[20,-h+29],[35,-11]],pale,umber,4);
    poly(c,[[5,-13],[5,-h+29],[20,-h+29],[35,-13]],clay,null);
    poly(c,[[-20,-h+29],[0,-h],[20,-h+29]],gold,umber,2);
    for(let j=-h+46;j<-32;j+=24)glyphs(c,-7,j,1,teal);
    for(let j=0;j<2;j++)floor(c,-38-5*j,-23+j*11,76+10*j,12,j?pale:sand,umber);
  }else if(['lotus','west','east','reed','column'].includes(id)){
    pharaohColumn(c,id==='column'?72:id==='lotus'?139:157,id==='lotus'?47:35,id!=='reed'&&id!=='column');
    if(id==='east'){
      // Sunrise disk and two sculpted wings on the eastern support.
      for(const s of sides){
        for(let i=0;i<4;i++){
          const y=-142+i*10;
          poly(c,[[s*15,y],[s*(61-i*5),y-13],[s*(55-i*5),y-2],[s*16,y+11]],i%2?teal:gold,umber,2);
        }
      }
      oval(c,0,-122,24,24,gold,umber,4);
      oval(c,0,-122,17,17,'#e7693a',pale,3);
      for(const s of sides)line(c,[[0,-93],[s*15,-76],[0,-61]],teal,6);
    }
  }else if(id==='pylon'){
    for(const s of sides){
      const x=s*56;
      poly(c,[[x-46,-5],[x-32,-147],[x+32,-147],[x+46,-5]],sand,umber,4);
      floor(c,x-45,-159,90,17,pale);
      rect(c,x-25,-137,50,30,clay);
      glyphs(c,x-11,-121,2,gold);
      rect(c,x-21,-93,42,83,pale);
    }
    floor(c,-91,-85,182,32,sand,umber);
    ibis(c,0,-67,.62);
    floor(c,-28,-48,56,46,umber);
  }else if(id==='vase'||id==='urn'){
    oval(c,0,-37,32,36,id==='vase'?clay:'#255778',umber,3);
    for(const s of sides)oval(c,s*26,-52,8,16,null,gold,4);
    floor(c,-15,-80,30,18,sand,umber);floor(c,-20,-83,40,8,pale,umber);
    rect(c,-27,-38,55,7,gold);
  }else if(id==='statue'){
    floor(c,-78,-17,156,15,pale,umber);
    poly(c,[[-72,-20],[-24,-72],[31,-99],[69,-20]],clay,umber,4);
    ibis(c,0,-41,.65);
  }else if(id==='pool'){
    plate(c,-78,-67,156,64,pale,sand);
    floor(c,-67,-55,134,41,teal,umber);
    for(let i=0;i<4;i++)rect(c,-50+i*29,-24-(i%3)*10,20,3,ice);
  }else if(id==='table'){
    stone(c,-76,-48,152,45,clay,sand);
    floor(c,-80,-63,160,20,pale,umber);
    glyphs(c,-63,-54,7);
    for(let j=-1;j<2;j++)oval(c,37*j,-78,14,15,j?clay:teal,umber,2);
  }else if(id==='cairn'){
    stone(c,-93,-51,186,47,clay,sand);
    ibis(c,0,-37,.69);
  }
}

function rope(c,x,y,len){
  const swing=[];
  for(let i=0;i<8;i++){
    const u=x+6*Math.sin(x+i*.93),v=y+i*len/7;
    swing.push([u,v]);
    if(i>2&&i%2===1){
      blade(c,u,v,13,6,moss,lime);
      blade(c,u,v+3,-11,11,moss,lime);
    }
  }
  band(c,swing,3,black,moss);
}
function wallBlock(c,x,y,w,h,tint){
  const points=[[x,y+h-4],[x+5,y+5],[x+w-6,y],[x+w,y+h-6],[x+w-5,y+h],[x+4,y+h]];
  poly(c,points,tint,black,4);
  line(c,[[x+2,y+h-8],[x+6,y+7],[x+w-9,y+2]],'#a6b08a',4);
  rect(c,x+w-10,y+6,7,h-10,'#1123354d');
}
function stoneDoor(c,major){
  const grey='#687575';
  const w=major?95:69,h=major?197:144;
  for(const s of sides){
    const x=s*w;
    for(let i=0;i<4;i++)wallBlock(c,x-27,-(i+1)*h/5,54,h/5,i%2?grey:'#556659');
    wallBlock(c,x-39,-17,78,18,grey);
    wallBlock(c,x-34,-h*.78,68,31,grey);
  }
  const span=w+39;
  wallBlock(c,-span,-h,span*2,h*.2,grey);
  for(const s of sides)for(let k=0;k<3;k++){
    const x=s*(39+k*23),y=-h+h*.1;
    poly(c,[[x,y-8],[x+9,y],[x,y+8],[x-8,y]],k%2?lime:teal,black,2);
  }
  // The opening is light. Solidity belongs only to the base of the ruin.
  const extent=w-27;
  const g=c.createLinearGradient(0,-h*.85,0,0);
  g.addColorStop(0,'#2bfde8b0');g.addColorStop(.6,'#50de9c6f');g.addColorStop(1,'#149c893d');
  rect(c,-extent,-h*.8,extent*2,h*.8,g);
  for(const s of sides)rect(c,s*extent,-h*.73,2,h*.58,cyan);
  poly(c,[[0,-h-19],[-31,-h+18],[0,-h+51],[31,-h+18]],'#3b634e',black,4);
  lamp(c,0,-h+13,major?cyan:gold,13);
  foliage(c,-w,-h+7,major?51:31);
  foliage(c,w,-h+7,major?42:40);
  rope(c,-w+30,-h+9,major?104:80);rope(c,w-24,-h+5,58);rope(c,w+25,-h+10,89);
  for(const s of sides)foliage(c,s*w,-16,34);
}
function forestArt(c,id){
  const grey='#647765',bark='#783a24';
  if(id==='portal'||id==='arch'){
    stoneDoor(c,id==='portal');
  }else if(id==='cedar'||id==='tree'){
    poly(c,[[-73,0],[-38,-63],[-25,-153],[32,-148],[41,-49],[74,0]],bark,black,4);
    for(let i=-1;i<2;i++)line(c,[[14*i,-151],[17*i,-69],[40*i,-6]],clay,6);
    for(let j=0;j<7;j++){
      const x=Math.sin(j*3.77)*49,y=-154+22*Math.cos(j);
      oval(c,x,y,49,32,j%2?'#216748':moss,black,3);
      if(j%2===0)foliage(c,x,y,47);
    }
    rope(c,-47,-150,105);rope(c,46,-150,72);
    if(id==='tree')wallBlock(c,-26,-55,52,48,grey);
    for(const s of sides)foliage(c,s*52,-15,41);
  }else if(id==='palm'){
    band(c,[[-14,-3],[7,-52],[-5,-140]],22,black,bark);
    for(let j=0;j<10;j++)rect(c,-8,-127+j*11,13,5,sand);
    for(let i=0;i<11;i++){
      const a=i/11*TAU;
      blade(c,-4,-127,91*Math.cos(a),57*Math.sin(a),[lime,moss,'#0e633f'][i%3],'#b2d867');
    }
    for(const i of [-1,0,1])oval(c,i*14,-117+Math.abs(i)*10,10,9,clay,black,2);
    foliage(c,8,-14,50);
  }else if(id==='stone'||id==='marker'){
    const k=id==='stone'?1:.58;
    at(c,0,-3,()=>{
      for(let j=0;j<3;j++)wallBlock(c,-84+j*12,-37-j*45,168-j*24,41,grey);
      ring(c,0,-81,48,'#384b41',moss);compass(c,0,-81,41,teal);
      for(const s of sides)foliage(c,69*s,-12,29);
      blade(c,-31,-111,-17,-63,lime,ivory);
      rope(c,56,-121,73);
    },k);
  }else if(id==='root'){
    band(c,[[31,-4],[14,-59],[-25,-106]],29,black,bark);
    band(c,[[9,-51],[-24,-8]],17,black,bark);
    foliage(c,-7,-93,41);
  }else if(id==='fern'){
    foliage(c,0,-38,75);
    for(const s of sides)blade(c,0,-14,s*17,-79,'#ee6d35',gold);
  }else if(id==='boulder'||id==='fang'){
    wallBlock(c,-31,-59,62,54,grey);
    if(id==='fang')poly(c,[[-21,-42],[-12,-82],[21,-117],[6,-69],[12,-42]],ivory);
    else foliage(c,-8,-53,36);
  }else if(id==='log'){
    poly(c,[[-89,-6],[-91,-64],[86,-50],[100,-2]],bark,black,4);
    for(const i of [1,2,3])line(c,[[-74,-15*i],[75,-12*i]],umber,5);
    oval(c,84,-26,18,25,sand,black,3);
    oval(c,84,-26,9,14,clay,umber,3);
    foliage(c,-71,-41,42);
  }else if(id==='shelter'){
    for(const s of sides)floor(c,s*51-4,-75,8,74,clay);
    poly(c,[[-72,-59],[-5,-113],[68,-63]],umber,black,4);
    for(let j=-4;j<=4;j++)blade(c,-5,-112,j*17,51,moss,lime);
    floor(c,-60,-14,120,14,bark);
    rope(c,-40,-73,38);
  }else if(id==='slab'){
    wallBlock(c,-84,-57,168,54,grey);
    for(const i of [-1,0,1])poly(c,[[i*39,-42],[i*39+12,-28],[i*39,-14],[i*39-12,-28]],gold);
    foliage(c,66,-16,31);
  }
}
function battlements(c,x,y,w){
  floor(c,x,y,w,13,iron);
  for(let i=0;i<=w-22;i+=30){
    floor(c,x+i,y-21,20,20,steel);
    rect(c,x+i-1,y-22,22,6,ice);
  }
  rect(c,x,y+1,w,3,zinc);
}
function arrowSlit(c,x,y,col=gold){
  floor(c,x-8,y-42,16,42,black);
  rect(c,x-3,y-38,6,32,col);
  rect(c,x-7,y-28,14,6,col);
}
function pennant(c,x,y){
  poly(c,[[x-15,y],[x+15,y],[x+15,y+56],[x,y+70],[x-15,y+56]],'#912c36',black,3);
  poly(c,[[x,y+11],[x+9,y+24],[x,y+36],[x-9,y+24]],gold,null);
  floor(c,x-23,y,46,5,iron);
}
function castleArt(c,id){
  const rock='#52586a',limestone='#838896';
  if(id==='bailey'||id==='stable'){
    const large=id==='bailey';
    const width=large?278:194,h=large?181:146,r=large?48:38;
    stone(c,-width/2,-h,width,h,iron,rock);
    battlements(c,-width/2-3,-h,width+6);
    for(const s of sides){
      const x=s*(width/2-34);
      rockyPillar(c,x,0,h+7,47,limestone);
      arrowSlit(c,x,-h+68);
      if(large)pennant(c,x,-96);
    }
    oval(c,0,-62,r+12,r+12,black,limestone,6);rect(c,-r-10,-61,2*r+20,61,black);
    for(let i=-4;i<=4;i++){
      const x=i*r*.23;
      const level=-61-Math.sqrt(r*r-x*x);
      if(large)poly(c,[[x-3,level],[x+3,level],[x+3,-39],[x,-28],[x-3,-39]],steel,black,1);
      else floor(c,x-4,level,8,-level,'#6f422e');
    }
    for(const a of [-87,-62])floor(c,-r,a,r*2,7,iron);
    for(const s of sides){
      const x=s*(r+13);
      floor(c,x-3,-47,6,33,umber);
      fire(c,x,-37,.53);
    }
    if(large){
      poly(c,[[-23,-158],[23,-158],[18,-124],[0,-111],[-18,-124]],iron,gold,2);
      poly(c,[[0,-151],[10,-137],[0,-122],[-10,-137]],'#c04844',gold);
    }else{
      line(c,[[-r,-9],[r,-64]],iron,7);
    }
    rect(c,-r-9,-6,2*r+18,5,steel);
  }else if(id==='tower'||id==='turret'){
    const rad=id==='tower'?52:65;
    stone(c,-rad,-144,2*rad,137,iron,rock);
    battlements(c,-rad-5,-149,2*rad+10);
    for(const s of sides)arrowSlit(c,s*23,-80);
    if(id==='tower'){
      oval(c,0,-147,24,24,steel,black,4);
      lamp(c,7,-147,ivory,14);pennant(c,0,-71);
    }else{
      for(const i of [-43,-17])floor(c,-rad-3,i,rad*2+6,11,limestone);
      line(c,[[-44,-140],[0,-206],[45,-140]],iron,13);
      poly(c,[[-48,-143],[0,-205],[48,-143]],'#603441',black,4);
      line(c,[[-49,-143],[0,-205],[13,-187]],ice,5);
    }
  }else if(id==='wall'){
    stone(c,-91,-123,182,117,iron,rock);
    battlements(c,-94,-122,188);
    for(const x of [-61,0,61])arrowSlit(c,x,-50);
    rect(c,-78,-40,162,5,zinc);
  }else if(id==='chimney'){
    rockyPillar(c,0,-4,151,63,rock);
    for(const s of sides)band(c,[[s*19,-141],[s*19,-44],[s*33,-28]],9,black,steel);
    rect(c,-37,-163,74,9,zinc);
  }else if(id==='guard'){
    stone(c,-48,-91,96,88,iron,limestone);
    poly(c,[[-56,-85],[0,-121],[56,-85]],'#5a3038',black,4);
    arrowSlit(c,0,-28);
    line(c,[[-56,-85],[0,-121],[47,-93]],ice,4);
  }else if(id==='stock'){
    caseBox(c,-35,-67,70,62,umber,clay);
    rect(c,-37,-70,67,6,ice);
  }else if(id==='box'){
    cabinet(c,-63,0,59,96);hatch(c,2,-99,61,99);lamp(c,20,-82,red);
  }else if(id==='truck'){
    plate(c,-99,-67,188,42,iron);hatch(c,-85,-81,98,51);
    pane(c,16,-103,57,38,iron,zinc);rect(c,10,-109,65,6,ice);
    for(const s of sides)wheel(c,63*s,-22,21,steel);
    lamp(c,77,-52,ivory);
  }else if(id==='cart'){
    for(const s of sides)wheel(c,s*49,-16,15);
    plate(c,-61,-32,122,16,clay,sand);
    for(const s of sides)caseBox(c,s*24-23,-65,46,32,umber,clay);
  }else if(id==='bench'){
    floor(c,-81,-30,162,15,umber);
    for(const s of sides)floor(c,s*68-7,-14,14,13,steel);
    for(const x of [-53,-33,-13,7])vial(c,x,-35,7,31);
    gauge(c,49,-58,23);
  }else if(id==='lab'){
    plate(c,-95,-83,190,75,iron);
    for(const i of [-1,1])vial(c,i*62,-24,20,83);
    ring(c,0,-44,32,teal);
    compass(c,0,-44,23,cyan);
    band(c,[[-59,-102],[-8,-123],[56,-102]],5,black,steel);
  }else if(id==='bell'){
    for(const s of sides)floor(c,s*45-5,-94,10,91,umber);
    floor(c,-67,-99,134,11,clay);
    oval(c,0,-72,8,10,steel,black,3);
    poly(c,[[-30,-17],[-17,-36],[-11,-74],[11,-74],[17,-36],[30,-17]],gold,umber,3);
    oval(c,0,-14,6,7,sand,black);
  }
}

const drawings={[lab]:coldArt,[office]:armacham,[scan]:pressureArt,[crypt]:gothic,
  [dune]:dunesArt,[court]:nile,[fern]:forestArt,[keep]:castleArt};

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
  if(w===lab){
    for(let j=0;j<19;j++){
      const x=644+(j*97+t*14)%415;
      oval(c,x,516+Math.cos(j*2.7+t*.9)*17,29+j%13,14,'#b0e6ff18');
    }
  }else if(w===office){
    for(const x of [198,455,837,1203,1569]){
      const phase=t*2+x*.014;
      const p=Math.max(0,Math.sin(phase));
      c.globalAlpha=.12+.34*p**4;
      poly(c,[[x-31,511],[x+26,511],[x+68,740],[x-54,740]],'#abdccc82',null);
    }
  }else if(w===scan){
    const a=t*.78;
    c.beginPath();c.moveTo(824,680);c.arc(824,680,148,a-.58,a);c.closePath();
    c.fillStyle='#ffbb4e32';c.fill();
    line(c,[[824,680],[824+148*Math.cos(a),680+148*Math.sin(a)]],gold,3);
  }else if(w===crypt){
    for(let j=0;j<7;j++){
      const a=TAU*(j+1)/7+t*.5;
      glow(c,837+145*Math.sin(a),685-145*Math.cos(a),33,glasses[j]+'b7');
    }
  }else if(w===dune){
    for(let i=0;i<43;i++){
      const x=23+(i*193+t*156)%1750,y=40+(i*i*31+127*i)%967;
      line(c,[[x,y],[x+12+i%37,y+7]],'#ffda8a9e',2);
    }
  }else if(w===court){
    for(let i=0;i<66;i++){
      const x=160+(i*113+t*18)%1504,y=124+(i*i*517+31*i+t*7)%891;
      rect(c,x,y,6,3,'#fffada95');
    }
  }else if(w===fern){
    for(let i=0;i<33;i++){
      const x=80+(i*443)%1648+14*Math.cos(i+t),y=50+(i*237+t*23)%976;
      blade(c,x,y,12*Math.cos(i+t),11,i%2?moss:lime,lime);
    }
  }else if(w===keep){
    for(let i=0;i<124;i++){
      const x=34+(i*449)%1700+20*Math.sin(i+t*.8),y=89+(i*397+t*43)%950;
      rect(c,x,y,3+i%3,4,'#e1faffab');
    }
  }
  c.restore();
}

function district(world,brief,sprites){
  return {plan:layouts.get(world), ground, prop, air, sprites, brief};
}

export default {
  [lab]:district(lab,'Laboratoires de Mishima, galerie de 2455. Des rails de fluide cyan longent deux rampes en V sous la galerie vitrée. Depuis la soupape ouest, zigzaguer entre les puits et ressortir par le quai des prélèvements.',{
    tank:'Cuve d’azote. Cylindre argenté sous pression, manomètre en façade et conduits latéraux allumés en bleu glacier.',
    bottles:'Baie de prélèvement. Quatre éprouvettes suspendues au châssis d’acier, deux roses aux extrémités et deux cyan au centre.',
    glass:'Galerie cryogénique. Grande cuve de verre turquoise au liquide ondulé entre deux ailes vitrées, trois tubes par aile, arêtes de givre.',
    coil:'Inducteur. Cinq anneaux cyan lumineux autour d’un axe poli, ailettes noires en retrait et socle hachuré.',
    mask:'Sas de décontamination. Battants vitrés à joint central, voyant rouge et cadres acier sur fond sombre.',
    duct:'Turbine de reprise. Huit pales turquoise serties dans un coffre d’acier à angles saillants.',
    meter:'Pression de ligne. Petit cadran à aiguille sur boîtier anthracite bordé de métal clair.',
    pass:'Coupe-feu du circuit froid. Traverse à bandes cyan et noires sous balises rouges, bras relevés et balises menthe à l’ouverture.',
    valve:'Soupape du retour. Volant rouge à rayons, moyeu brillant et tuyau argenté coudé.',
    gauge:'Poste de contrôle. Jumeler deux cadrans analogiques sur une tôle d’acier rivetée.',
    vent:'Extraction basse. Longue grille métallique à lamelles et témoin strié de cyan à droite.',
    pod:'Échantillon isolé. Fiole luminescente dressée sur un fût sombre entre deux arceaux.',
    relay:'Relais électrique. Caisson fendu à quatre témoins bleus alignés sur le panneau de droite.',
    canisters:'Réserve tampon. Cinq bonbonnes métalliques de hauteurs alternées, colliers turquoise réfléchissants.',
    cooler:'Refroidisseur double. Deux turbines axiales jumelées dans un seul châssis bleu acier.'
  }),
  [office]:district(office,'Dans les locaux d’Armacham, le couloir de service croise des files de bureaux sur moquette grise. Suivre la traînée des dossiers entre le hall et les ascenseurs, revenir à l’est sous les néons instables.',{
    archive:'Archives. Trois colonnes de tiroirs gris à poignées courtes, cartons empilés sur le dessus.',
    desks:'Bureaux de nuit. Deux postes en bois sous un tube fluorescent, moniteurs verdâtres et gobelets abandonnés.',
    lifts:'Batterie d’ascenseurs. Inox à reflets verticaux, cabine droite entrouverte sur une lueur rouge, néon décroché.',
    glass:'Cloison brisée. Grande baie bleu pétrole, lames de store de travers et fente étoilée en éclats blancs.',
    board:'Tableau d’enquête. Pages claires épinglées au liège, fils rouges tendus entre les punaises.',
    vent:'Retour d’air. Grille murale verticale à persiennes métalliques avec témoin rouge.',
    boxes:'Colis du service. Trois cartons montés en quinconce, ruban clair en travers des rabats.',
    shred:'Destructeur de dossiers. Corbeille sombre et gueule étroite laissant échapper des bandes de papier.',
    pass:'Verrou de service. Traverse rayée jaune et noir entre montants vert pâle, feux rouges. Bras relevés au vert pour libérer le couloir.',
    drain:'Grille de sol. Petit panneau encastré avec fentes noires et mince diode rouge.',
    bench:'Salle d’attente. Trois sièges vides vert grisé sur pieds métalliques, feuille claire sur l’assise centrale.',
    locker:'Casier bas. Meuble anthracite à trois rangées de tiroirs et étiquettes crème.',
    cart:'Chariot technique. Bloc à grille sombre, haute poignée argentée et roulettes latérales.',
    lobby:'Banque d’accueil. Comptoir en bois entre deux montants, écran de veille et gobelet en bordure.',
    cooler:'Fontaine. Bonbonne translucide bleu froid sur un distributeur clair délavé par le néon.'
  }),
  [scan]:district(scan,'Dans le sas du Complexe, les caillebotis forment un octogone autour du cercle du scanner. Un faisceau balaie les cercles ambre et turquoise sous la porte à iris. Sortie de maintenance à l’ouest.',{
    fan:'Extracteur. Énorme hélice en acier dans une cage circulaire protégée par deux traverses.',
    racks:'Colonnes de conservation. Trois capsules en verre turquoise avec reflets en biais dans un bâti noir.',
    iris:'Porte à iris. Douze secteurs d’acier sombre autour du verrou cyan, deux colonnes nervurées orange et seuil hachuré.',
    bunks:'Compartiments doubles. Deux niches superposées à traverses rayées ambre, un voyant cyan par logement.',
    tubes:'Faisceau de transfert. Quatre tuyaux coudés, alternance de métal nu et de gaines orange.',
    drum:'Réservoir industriel. Fût roux à renforts d’acier et ceinture de danger bicolore.',
    bollard:'Plot de scan. Balise courte cerclée de métal, feu orange en tête.',
    pass:'Barrage du sas. Traverse noire et jaune entre piliers orange, feux rouges. Bras repliés contre les côtés au feu vert.',
    panel:'Pupitre de scan. Petit écran de verre bleu sur façade métallique, bouton doré isolé à droite.',
    crate:'Caisse de transit. Diagonales croisées en acier sur tôle sombre, renforts d’angle orange.',
    skid:'Palette de fret. Trois caisses renforcées sur patins bas, arêtes éclairées en ambre.',
    cell:'Bloc d’énergie. Quatre fioles ambrées serrées dans un berceau d’acier court.',
    pump:'Compresseur. Cylindre rouillé muni d’un manomètre clair et d’une tubulure grise.',
    lift:'Monte-charge. Grille encadrée de deux piliers orange et d’un seuil rayé de jaune.'
  }),
  [crypt]:district(crypt,'Aux Sept Portails de Cronos, sept rayons de pierre violette quittent la rosace de verre du seuil central. Cinq voûtes dominent le nord et deux gardent le sud. Les gemmes colorées guident la traversée vers la herse orientale.',{
    sun:'Seuil solaire. Ogive de pierre aux joints mauves, cristal ambre et signe doré à trois branches.',
    moon:'Seuil lunaire. Arche à pinacle aigu, losange lavande et étoile bleue à quatre branches.',
    star:'Portail stellaire. Grande nef noire, étoile jaune à cinq branches sous un faîte doré et hautes tours à braseros.',
    storm:'Seuil de l’orage. Six pétales violets sous une améthyste sertie dans une ogive sombre.',
    river:'Seuil du fleuve. Sept éclats bleus réunis autour d’un cœur pâle, claveaux rehaussés de cyan.',
    ember:'Seuil des braises. Arche basse au cristal rouge, huit pointes incandescentes sur fond noir.',
    thorn:'Seuil épineux. Petit portail à neuf éclats verts, cabochons émeraude aux jambages.',
    book:'Livre du seuil. Parchemin ouvert à tranche dorée sur un lutrin de pierre violette.',
    sconce:'Veilleuse. Sphère violette rayonnante au sommet d’un pilier à assises étagées.',
    pass:'Herse de Cronos. Piques entre traverses de bronze et losange rouge au verrouillage. Pivots redressés sous lampes vertes au passage.',
    flame:'Vasque rituelle. Brasier jaune à pointes rouges au-dessus d’une coupe sombre cerclée de métal.',
    altar:'Autel aux cierges. Trois petites flammes orange sur bougies ivoire, table monolithe à degrés.',
    well:'Puits des reflets. Margelle ovale de pierres massives, rides violettes concentriques dans le creux.',
    relic:'Reliquaire. Dalle funéraire gravée d’un compas d’or, sept points de lumière sur le piédestal.'
  }),
  [dune]:district(dune,'Sur le front du désert, la route des véhicules divise ses ornières devant le convoi bâché. Le mirador sert de repère à l’ouest derrière les sacs, le hangar ferme la ligne des approvisionnements.',{
    tower:'Mirador. Guérite de bois à toit kaki sur hautes jambes de force et projecteur rond.',
    tent:'Tente de campagne. Toile ocre plissée autour de piquets obliques, ouverture triangulaire dans l’ombre.',
    hauler:'Porte-charge. Long camion kaki à bâche nervurée sur cinq roues, roue de secours verticale derrière la cabine vitrée.',
    fuel:'Réserve de carburant. Cinq fûts à cerclages sombres en deux rangs décalés sur un plateau.',
    hangar:'Hangar blindé. Tôle sable à joints épais au-dessus d’une porte roulante à demi levée.',
    light:'Balise de piste. Trois feux superposés dans un carter de métal au sommet d’un mât.',
    sandbags:'Barricade. Neuf sacs de jute tassés, coutures pâles et ombres brunes entre les rangées.',
    pass:'Poste de douane. Montants sable à feux rouges, traverse abaissée hachurée jaune et noir. Bras levés et signaux verts à l’ouverture.',
    wheel:'Pneus de rechange. Deux roues à gomme noire, moyeux clairs et crans en relief.',
    rations:'Caisses de vivres. Trois colis à lattes de bois croisées, coins liés de bandes foncées.',
    buggy:'Buggy du désert. Petit châssis découvert couleur sable, arceaux tubulaires et pneus à large flanc.',
    radio:'Radio de piste. Boîtier ventilé sable, voyant rouge en haut de la longue antenne et cadran allumé.',
    barrels:'Point de ravitaillement. Trois fûts de fer à double cercle, peinture rouge sur celui du centre.',
    jeep:'Tout-terrain léger. Carrosserie olive raccourcie, pare-brise bleu et phare jaune en saillie.',
    signal:'Flèche de piste. Grande pointe rouge tournée vers la droite sur panneau aux arêtes usées.'
  }),
  [court]:district(court,'Dans la grande cour de Karnak, le soleil ailé marque le croisement de la voie processionnelle turquoise et de l’allée des colonnes de grès. Les ombres des fûts strient le parvis entre les bassins et le pylône.',{
    needle:'Aiguille du nord. Haut obélisque de grès, face latérale ocre et pointe pyramidale dorée.',
    lotus:'Lotus axial. Colonne dorée à corolle évasée, pétales en éventail alternant turquoise et lapis.',
    west:'Portique occidental. Fût cannelé d’ocre sous une couronne de lotus bleu, frises de signes au chapiteau et à la base.',
    east:'Portique oriental. Haute colonne à pétales turquoise, cannelures éclairées, deux bandeaux sculptés encadrant le fût. Suspendre un disque solaire orangé à deux ailes de turquoise et d’or.',
    reed:'Colonne des roseaux. Chapiteau en cloche rayé de bleu-vert, abaque doré et socle carré.',
    pylon:'Pylône de la cour. Tours trapézoïdales couleur miel autour d’un passage noir sous un soleil ailé.',
    vase:'Amphore rouge. Deux anses dorées contre une panse de terre rouge à col étroit.',
    pass:'Grille du parvis. Deux traverses turquoise, piques et losange rouge barrent la voie. Bras relevés au vert entre les piliers.',
    urn:'Amphore bleue. Vase de faïence bleu profond à col et anses d’or, pied assombri.',
    statue:'Soleil votif. Orbe doré encadré de deux ailes bleues déployées sur une assise triangulaire.',
    column:'Colonnette. Fût court en pierre nervurée coiffé d’un large chapiteau turquoise.',
    pool:'Bassin du parvis. Rectangle d’eau turquoise à reflets blancs, margelle à liseré doré en gradins.',
    table:'Table d’offrandes. Trois disques colorés posés sur un bloc de grès à frise gravée.',
    obelisk:'Borne solaire. Petit obélisque sur piédestal massif, pyramidion clair au-dessus de deux faces contrastées.',
    cairn:'Pierre des ailes. Miniature du soleil ailé sculptée sur un bloc de grès bas.'
  }),
  [fern]:district(fern,'Dans la jungle de la Terre perdue, des passerelles de planches bifurquent au-dessus du torrent. Les gués obliques relient l’arche de lianes, le rideau lumineux des portails de pierre et la cabane sur la rive sud.',{
    cedar:'Grand cèdre. Couronne en bouquets serrés sur un large tronc rouge enveloppé de lianes.',
    arch:'Arche des lianes. Deux piles irrégulières de pierres moussues, linteau serti d’un losange à gemme jaune.',
    portal:'Porte du torrent. Hautes piles de granit envahies de lianes autour d’un voile turquoise, cristal vert bleuté au faîte.',
    palm:'Palmier à fruits. Longues palmes anguleuses au-dessus d’une grappe rousse et d’un tronc segmenté.',
    stone:'Stèle de la jungle. Trois blocs de granit à lianes pendantes, rose des vents turquoise gravée.',
    root:'Racine en fourche. Deux branches brunes sortant du sol sous un petit éventail de feuilles.',
    fern:'Fougère en fleurs. Frondes rayonnantes à nervures pâles, deux bractées orange au cœur.',
    boulder:'Rocher du gué. Bloc trapu à pans gris-vert, mousse épaisse débordant sur la tranche.',
    pass:'Palissade de la rive. Pieux bruns liés par deux traverses vertes, losange rouge au centre. Pivots levés et feux verts quand la voie est libre.',
    fang:'Croc pétrifié. Défense effilée couleur ivoire enchâssée dans un amas rocheux sombre.',
    log:'Tronc couché. Long cylindre d’écorce brune à stries claires, cernes visibles sur la coupe ocre.',
    shelter:'Abri de rive. Cabane en rondins sous une pointe de larges feuilles recouvrant l’auvent.',
    slab:'Dalle du sentier. Plaque horizontale grise à trois losanges dorés, jeunes pousses sur le bord.',
    tree:'Arbre du gué. Ramure dense d’un vert vif, souche brune prise entre des blocs de pierre.',
    marker:'Repère de pierre. Petit compas taillé en relief dans un bloc moussu aux arêtes tronquées.'
  }),
  [keep]:district(keep,'Dans la cour enneigée du château Wolfenstein, un tapis cramoisi remonte la galerie de fuite à ciel ouvert vers le châtelet. Les chemins de dalles se dédoublent entre les écuries, le glacis du projecteur et les appareils d’essai au sud.',{
    turret:'Tour d’angle. Maçonnerie froide aux meurtrières éclairées, toit d’ardoise conique enneigé à la pointe.',
    stable:'Écuries. Voûte de pierre crénelée, double porte en chêne barrée de fer et torches latérales.',
    bailey:'Châtelet. Grande arche à herse noire suspendue, mâchicoulis enneigés, fanions rouges à losanges et feux orange.',
    tower:'Tour de guet. Projecteur rond au-dessus des fentes lumineuses, fanion cramoisi sur un haut socle de pierres.',
    wall:'Courtine. Trois meurtrières taillées dans des assises gris ardoise sous des créneaux coiffés de neige.',
    chimney:'Cheminée technique. Haute souche de pierre noire, ouvertures obturées par des évents en fer.',
    guard:'Guérite. Petite loge à fenêtre chaude sous un toit pointu chargé de neige.',
    pass:'Herse de la basse-cour. Piques sur traverses ambrées à verrou rouge. Bras relevés contre les montants quand les feux passent au vert.',
    stock:'Caisse de cour. Lattes de bois brun à renforts croisés et mince couche de neige sur le couvercle.',
    box:'Armoire technique. Tiroir en tôle sombre à évent strié et voyant d’alerte rouge.',
    truck:'Fourgon de liaison. Carrosserie bleu nuit, pare-brise froid et phare allumé en proue.',
    cart:'Charrette de la cour. Deux caisses de bois sanglées sur un plateau roulant à roues de fer.',
    bench:'Paillasse. Quatre ampoules cyan sur un banc d’essai relié à un grand cadran gradué.',
    lab:'Convertisseur. Deux cuves cyan et canalisation coudée sur un caisson d’acier marqué d’une rune lumineuse.',
    bell:'Cloche d’alerte. Bronze doré suspendu à une poutre sombre, battant visible sous le bord évasé.'
  })
};
