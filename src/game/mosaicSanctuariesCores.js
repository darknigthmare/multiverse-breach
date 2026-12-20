// Ten independent neighbourhoods. Streets, solid bases and route markers are
// authored in player coordinates. Only the artwork is shifted down to the feet.
import { TAU, cream, gold, ink, rect, line, poly, oval, at, flag, glow, floor, stone } from './mosaicFacadeBrushes.js';
import { path, block, run, site } from './mosaicStreetPlans.js';
import { STREET_ROUTES } from './mosaicStreetRoutes.js';
import { MOSAIC_PERSON_FOOT_OFFSET as FOOT } from './mosaicCityRuntime.js';
import { drawBiomeGround } from './mosaicBiomeGround.js';

const hotel='Hazbin Hotel', agency='Helluva Boss', campus='Negima', station='Police Squad', college='Re-Animator';
const library='Richard au pays des livres magiques', school='Rosario + Vampire', asylum='Shadow Man', city='Spawn', castle='Spy Kids';
const mass=(id,...dimensions)=>block(id,'stacks',...dimensions);
const low=(id,...dimensions)=>block(id,'plinth',...dimensions);
const high=(id,...dimensions)=>block(id,'tower',...dimensions);
const gate=(x,y,w=98)=>block('pass','gate',x,y,w,42);
const route=(key,street,...indices)=>run(...STREET_ROUTES[key].slice(3),...indices.map(i=>street[i]));

// Nested diamonds of gold braid. Two staircases descend to the reception
// carpet. Going through the west screen avoids the longer luggage corridor.
function lobby() {
  const rail=[[81,267],[246,99],[498,99],[676,255],[861,110],[1046,255],[1227,101],[1466,101],[1621,245],[1740,245]];
  return {
    landmarks:[
      high('window',841,441,355,150),mass('desk',451,431,184,147),high('lift',1196,421,150,155),
      high('stairs',188,426,110,162),high('chandelier',1521,429,193,168),
      low('cart',224,657,126,120),low('sofa',1543,657,223,120),
      low('keys',1033,692,63,75),low('lamp',546,928,123,97),
      low('piano',1199,917,247,110),low('suitcase',1508,921,150,87),
      low('letters',241,924,164,92),low('bell',688,91,89,82),gate(596,428,75)
    ],
    sites:[site('A',246,99,'Palier des bagages','Luggage landing'),site('B',1605,806,'Salon du piano','Piano lounge')],
    flow:route(hotel,rail,1,3,4,6,8),
    paths:[
      path('rail',80,...rail),
      path('foyer',87,[81,267],[81,776],[268,808],[482,772],[820,772],[1139,772],[1605,806],[1740,806],[1740,245]),
      path('braid',79,[81,529],[288,550],[1365,550],[1740,550]),
      path('west',67,[246,99],[291,241],[291,550]),
      path('screen',65,[498,99],[596,227],[596,550]),
      path('balcony',60,[1046,255],[1087,302],[1087,550]),
      path('vault',66,[1466,101],[1365,251],[1365,550],[1211,777]),
      path('diamond',64,[482,772],[656,550],[820,772],[1087,550],[1139,772]),
      path('porters',55,[288,550],[446,660],[482,772],[398,896],[398,1040]),
      path('suite',69,[81,776],[81,1040],[1740,1040],[1740,806]),
      path('runner',73,[820,550],[820,1040]),
      path('rim',60,[1365,550],[1398,785],[1398,1040]),
      path('mail',62,[1139,772],[1010,866],[1010,1040])
    ]
  };
}

// A cramped office with an S-shaped public queue and a back way straight
// through the filing room. The power cord runs under the west desk.
function offices() {
  const walk=[[74,245],[295,245],[418,102],[663,102],[663,216],[1128,216],[1128,90],[1389,90],[1389,245],[1740,245]];
  return {
    landmarks:[
      mass('hatch',807,439,279,146),low('phone',504,418,171,140),high('files',1155,419,187,172),
      mass('map',235,417,170,159),high('copier',1553,433,181,137),
      low('bin',357,645,109,125),low('stapler',994,659,103,87),
      low('calendar',1582,655,129,117),low('tube',596,923,141,108),
      low('press',1204,926,224,91),low('fax',1478,906,131,117),
      low('chair',182,905,124,111),low('inbox',919,90,189,86),gate(1330,444,93)
    ],
    sites:[site('A',418,102,'Réserve des dossiers','File storage'),site('B',1670,785,'Quai des expéditions','Dispatch bay')],
    flow:route(agency,walk,1,3,5,7,9),
    paths:[
      path('back',79,...walk),
      path('queue',75,[74,511],[371,511],[371,565],[882,565],[882,708],[451,708],[451,794],[1154,794],[1154,541],[1740,541]),
      path('post',72,[74,245],[74,1040],[1740,1040],[1740,245]),
      path('contract',63,[1389,245],[1330,305],[1330,541],[1330,785],[1670,785],[1740,785]),
      path('door',64,[295,245],[365,245],[365,511]),
      path('file',58,[663,216],[628,275],[628,565]),
      path('counter',60,[1128,216],[997,317],[997,541],[1154,541]),
      path('wire',64,[882,565],[997,541]),
      path('exit',62,[74,794],[451,794],[451,1040]),
      path('hall',67,[820,708],[820,1040]),
      path('cart',56,[1154,794],[1032,887],[1032,1040]),
      path('press',60,[1154,794],[1330,785],[1330,1040]),
      path('calendar',55,[1670,541],[1670,1040])
    ]
  };
}

// The tree sits at the north lip of a fan-shaped assembly court. A spring
// from the east greenhouse irrigates the island between the footbridges.
function garden() {
  const arc=[[67,334],[168,199],[329,109],[548,98],[811,169],[1063,98],[1298,93],[1552,158],[1740,245]];
  return {
    landmarks:[
      high('roots',843,441,385,147),high('clock',430,414,169,180),mass('orchid',1214,451,181,98),
      high('hall',175,420,119,164),high('arch',1549,429,158,158),
      low('bridge',281,649,171,113),low('fountain',1537,654,161,128),
      low('growth',743,617,56,60),low('books',305,927,174,101),
      low('notice',591,923,159,113),low('bell',1193,916,157,99),
      low('roses',1484,919,157,96),low('sundial',827,268,114,82),gate(1394,444,87)
    ],
    sites:[site('A',168,199,'Mail des étudiants','Students’ walk'),site('B',1596,789,'Allée du bassin','Poolside path')],
    flow:route(campus,arc,1,3,4,6,8),
    paths:[
      path('bow',80,...arc),
      path('outer',74,[67,334],[67,881],[184,1040],[1740,1040],[1740,245]),
      path('circle',91,[67,549],[510,549],[851,561],[1177,550],[1740,550]),
      path('isle',64,[329,109],[281,281],[281,549]),
      path('steps',67,[548,98],[579,238],[579,550],[818,789]),
      path('avenue',60,[1063,98],[1080,244],[1080,551],[818,789]),
      path('court',92,[818,559],[818,1040]),
      path('bridge',70,[1552,158],[1394,306],[1394,550],[1346,744],[1596,789],[1740,812]),
      path('cross',64,[67,838],[260,791],[484,744],[818,789],[1123,738],[1346,744],[1371,869],[1371,1040]),
      path('water',58,[484,744],[438,550]),
      path('roots',54,[484,744],[412,871],[412,1040]),
      path('basin',62,[1123,738],[1286,550]),
      path('bench',55,[1123,738],[1016,857],[1016,1040])
    ]
  };
}

// Two adjacent interview rooms front the evidence desk. One oversized
// switchboard and a misaligned height chart break the precinct's strict grid.
function precinct() {
  const files=[[82,117],[353,117],[353,244],[559,244],[559,91],[970,91],[970,245],[1370,245],[1370,114],[1623,114],[1740,245]];
  return {
    landmarks:[
      mass('evidence',841,441,258,150),mass('switchboard',495,422,210,168),high('lineup',1188,418,146,170),
      high('shelves',223,427,139,145),mass('film',1532,428,173,149),
      low('type',308,647,167,134),low('stamp',964,641,79,108),
      low('folders',1535,643,219,114),low('seat',241,924,154,95),
      low('locker',579,917,163,112),low('donut',1172,921,151,108),
      low('radio',1465,906,144,113),low('safe',1206,107,132,88),gate(657,396,69)
    ],
    sites:[site('A',353,117,'Chambre forte','Strongroom'),site('B',1626,788,'Salle de presse','Press room')],
    flow:route(station,files,1,3,5,7,9),
    paths:[
      path('north',72,...files),
      path('lobby',82,[82,117],[82,1040],[1740,1040],[1740,245]),
      path('row',80,[82,549],[1740,549]),
      path('desk',62,[353,244],[340,244],[340,549]),
      path('safe',66,[559,244],[657,244],[657,549],[657,718],[820,718]),
      path('office',71,[970,245],[1042,245],[1042,549],[1042,788],[1370,788],[1370,245]),
      path('hall',64,[82,788],[1740,788]),
      path('holding',58,[466,549],[466,788],[415,788],[415,1040]),
      path('ladder',62,[657,718],[466,718]),
      path('intake',75,[820,549],[820,1040]),
      path('scales',61,[1227,549],[1227,788]),
      path('mail',54,[1042,788],[1042,1040]),
      path('darkroom',53,[1626,788],[1626,1040])
    ]
  };
}

// The connected sterile corridor bends around the annex; green spill light
// is a landmark, never an obstacle. A separate public passage skirts the wing.
function anatomy() {
  const north=[[86,247],[204,107],[544,107],[674,236],[830,236],[1070,98],[1265,98],[1407,245],[1740,245]];
  return {
    landmarks:[
      mass('annex',827,437,321,147),mass('monitor',455,419,146,166),low('gurney',1195,432,154,136),
      high('entry',210,430,185,145),high('office',1551,430,180,158),
      low('sink',293,659,167,127),low('lantern',964,647,87,113),
      low('screen',1564,670,178,116),low('locker',189,930,120,105),
      low('fan',559,918,143,108),low('clock',1186,913,152,119),
      low('box',1455,913,147,98),low('tray',797,111,160,103),gate(592,426,93)
    ],
    sites:[site('A',204,107,'Parvis des visites','Visitors’ entrance'),site('B',1740,812,'Sortie de garde','Staff exit')],
    flow:route(college,north,1,3,4,6,8),
    paths:[
      path('north',74,...north),
      path('public',80,[86,247],[86,1040],[1740,1040],[1740,245]),
      path('steel',79,[86,547],[515,547],[628,604],[810,604],[912,550],[1412,550],[1412,245]),
      path('entry',57,[204,107],[332,235],[332,547]),
      path('west',67,[544,107],[592,281],[592,584]),
      path('north-east',67,[1070,98],[1070,550],[1070,755],[1398,755],[1398,550]),
      path('end',62,[1412,550],[1740,550]),
      path('ramp',60,[515,547],[435,638],[435,775],[318,775],[318,1040]),
      path('ward',72,[86,775],[811,775],[1070,755],[1070,1040]),
      path('window',63,[810,604],[810,775],[810,1040]),
      path('exit',59,[1398,755],[1320,843],[1320,1040]),
      path('round',65,[1398,755],[1480,812],[1740,812]),
      path('return',57,[1610,812],[1610,1040])
    ]
  };
}

// Three coloured wings sit above the rotunda. Their reading paths curve back
// to the compass in the middle rather than running to a common back street.
function rotunda() {
  const dome=[[93,305],[212,157],[429,85],[702,197],[845,244],[1031,197],[1269,85],[1502,158],[1740,245]];
  return {
    landmarks:[
      high('sails',844,440,301,150),high('night',432,420,163,168),high('wonder',1197,429,168,158),
      high('steps',198,418,126,185),high('books',1557,426,161,156),
      low('globe',224,639,151,117),low('bottle',1559,645,147,117),
      low('compass',972,660,94,105),low('quill',516,917,155,116),low('scroll',1216,919,221,97),
      low('ink',1523,911,123,117),low('chest',224,912,149,109),low('atlas',835,104,181,96),gate(602,408,102)
    ],
    sites:[site('A',429,85,'Balcon des ombres','Shadow balcony'),site('B',1604,811,'Promontoire des rêves','Dream lookout')],
    flow:route(library,dome,1,2,4,6,8),
    paths:[
      path('dome',79,...dome),
      path('wall',65,[93,305],[93,1040],[1740,1040],[1740,245]),
      path('ring',89,[420,648],[533,549],[1160,549],[1307,642],[1178,748],[969,794],[678,794],[498,751],[420,648]),
      path('purple',71,[429,85],[310,236],[310,546],[420,648]),
      path('red',93,[845,549],[845,1040]),
      path('green',66,[1269,85],[1364,253],[1364,536],[1307,642]),
      path('screen',66,[702,197],[602,297],[602,549]),
      path('binding',62,[1031,197],[1041,354],[1041,549]),
      path('lines',61,[93,546],[310,546],[533,549]),
      path('columns',61,[1160,549],[1364,536],[1740,536]),
      path('stairs',66,[93,806],[330,806],[498,751]),
      path('landing',66,[1178,748],[1406,811],[1740,811]),
      path('return',56,[330,806],[383,906],[383,1040]),
      path('reserve',55,[969,794],[1020,864],[1020,1040]),
      path('foyer',57,[1406,811],[1406,1040])
    ]
  };
}

// A single carriageway snakes past the shelter. Staggered footpaths cut
// through the school grounds to a separate circular drop-off in the east.
function mist() {
  const hills=[[80,248],[264,95],[505,95],[741,244],[956,244],[1167,105],[1417,105],[1601,245],[1740,245]];
  return {
    landmarks:[
      mass('stop',837,437,206,149),mass('bus',501,436,288,145),high('tower',1154,425,182,156),
      high('tree',177,401,147,182),high('gatehouse',1507,410,228,175),
      low('bench',292,650,175,101),low('fern',1585,658,132,108),
      low('bell',937,654,87,85),low('pond',563,922,249,97),
      low('satchel',1171,911,143,108),low('rose',1486,919,171,94),
      low('pole',192,917,100,124),low('kite',878,105,143,114),gate(1321,442,90)
    ],
    sites:[site('A',264,95,'Col des brumes','Mist pass'),site('B',1626,788,'Terminus de l’académie','Academy terminus')],
    flow:route(school,hills,1,3,5,6,8),
    paths:[
      path('hills',82,...hills),
      path('road',98,[80,248],[80,536],[336,536],[573,564],[987,564],[1321,543],[1522,543],[1707,591],[1740,641]),
      path('loop',93,[1522,543],[1385,602],[1374,717],[1442,788],[1626,788],[1740,726],[1740,245]),
      path('drop',62,[264,95],[302,258],[302,536]),
      path('west',65,[741,244],[690,305],[690,564],[557,755],[340,788],[340,1040]),
      path('east',64,[956,244],[1006,306],[1006,564],[1114,777],[1374,717]),
      path('bell',66,[1417,105],[1321,277],[1321,543]),
      path('path',68,[80,783],[340,788],[557,755],[820,798],[1114,777]),
      path('door',68,[820,564],[820,1040]),
      path('mist',72,[80,536],[80,1040],[1740,1040],[1740,726]),
      path('track',59,[1114,777],[1033,888],[1033,1040]),
      path('pond',59,[1374,717],[1332,899],[1332,1040])
    ]
  };
}

// Massive iron ribs channel the walk into a central nave. The side chapels
// open onto narrow aisles leading to the choir rather than a street grid.
function crossing() {
  const choir=[[86,312],[201,192],[367,82],[623,82],[805,263],[1049,82],[1318,82],[1525,245],[1740,245]];
  return {
    landmarks:[
      high('nave',841,441,255,158),high('organ',480,424,130,172),high('chain',1209,424,133,156),
      mass('crypt',222,416,178,180),high('bell',1546,417,155,176),
      low('pool',257,658,186,112),low('forge',1566,656,156,141),
      low('flame',980,645,77,105),low('pillar',242,921,127,99),
      low('wheel',625,924,148,106),low('altar',1217,919,223,105),
      low('cage',1486,920,141,96),low('seal',830,88,133,81),gate(1045,440,98)
    ],
    sites:[site('A',367,82,'Tribune des orgues','Organ loft'),site('B',1660,796,'Chemin du bourdon','Great bell walk')],
    flow:route(asylum,choir,1,3,4,6,7),
    paths:[
      path('choir',72,...choir),
      path('choir-return',73,[86,312],[86,1040],[1740,1040],[1740,245]),
      path('chapels',74,[86,551],[1740,551]),
      path('nave',113,[820,551],[820,1040]),
      path('choir-door',74,[1049,82],[1045,551],[1125,776],[1025,895],[1025,1040]),
      path('lectern',68,[623,82],[623,551],[494,787],[437,912],[437,1040]),
      path('bridge',69,[367,82],[367,551]),
      path('belfry',62,[1318,82],[1365,217],[1365,551]),
      path('north-west',59,[367,551],[494,787],[820,787],[1125,776],[1365,551]),
      path('north-east',62,[1125,776],[1420,796],[1387,904],[1387,1040]),
      path('rung',59,[86,787],[494,787]),
      path('ring',67,[1420,796],[1740,796]),
      path('rib',60,[820,665],[623,551])
    ]
  };
}

// Narrow doglegs in the brick courtyards. The alley behind the church and
// the loading square are linked by a covered east cut.
function alley() {
  const skyline=[[79,236],[216,236],[216,92],[573,92],[573,247],[982,247],[982,96],[1289,96],[1441,245],[1740,245]];
  return {
    landmarks:[
      high('church',819,442,264,151),high('fire',503,417,173,165),high('tank',1188,411,143,161),
      high('shop',231,411,195,182),mass('garage',1527,427,185,158),
      low('vent',342,649,116,110),low('grate',1512,682,160,84),
      low('bin',983,656,110,93),low('lamp',203,923,121,119),
      low('sign',534,918,128,112),low('stairs',1181,918,183,99),
      low('cloth',1456,921,141,97),low('tyres',767,111,137,123),gate(1342,421,95)
    ],
    sites:[site('A',216,92,'Toits de brique','Brick rooftops'),site('B',1740,812,'Quai des livraisons','Loading bay')],
    flow:route(city,skyline,1,3,5,7,9),
    paths:[
      path('rear',71,...skyline),
      path('street',70,[79,236],[79,1040],[1740,1040],[1740,245]),
      path('alley',81,[79,558],[487,558],[580,600],[853,600],[928,548],[1211,548],[1211,610],[1740,610]),
      path('exit',60,[216,236],[373,236],[373,558]),
      path('porch',59,[573,247],[632,247],[632,600]),
      path('corner',61,[982,247],[1031,291],[1031,548],[1211,548]),
      path('door',65,[1441,245],[1342,245],[1342,610],[1342,790],[1740,790]),
      path('city',72,[79,790],[443,790],[484,742],[845,742],[845,790],[1342,790]),
      path('drive',60,[1342,790],[1342,1040]),
      path('wire',64,[1740,506],[1674,506],[1674,790],[1674,1040]),
      path('rear-shop',62,[443,558],[443,790],[365,857],[365,1040]),
      path('back',59,[1211,610],[1100,610],[1100,790],[1037,851],[1037,1040]),
      path('return',60,[812,600],[812,742],[788,742],[788,1040])
    ]
  };
}

// A pair of lobes in the courtyard, like interlocking eccentric gears.
// Each workshop has an independent way back to the southern parapet.
function folly() {
  const battlements=[[83,243],[297,90],[434,139],[599,243],[790,91],[970,91],[1161,243],[1360,243],[1542,100],[1740,245]];
  return {
    landmarks:[
      high('shop',835,440,272,153),mass('sub',453,439,193,137),high('rocket',1196,419,144,167),
      high('turret',194,411,147,194),high('glass',1543,432,185,152),
      low('bell',271,639,127,112),low('coil',1554,659,122,126),
      low('wheel',960,663,99,110),low('box',231,919,136,102),
      low('arm',569,918,182,102),low('glider',1207,914,213,103),
      low('lamp',1507,916,142,107),low('dial',604,89,80,89),gate(612,404,76)
    ],
    sites:[site('A',297,90,'Pignon des remparts','Rampart gear'),site('B',1586,786,'Quai des essais','Test dock')],
    flow:route(castle,battlements,1,3,5,7,8),
    paths:[
      path('hull',83,...battlements),
      path('ring',71,[83,243],[83,1040],[1740,1040],[1740,245]),
      path('sub',84,[83,553],[440,553],[570,603],[670,777],[487,777],[370,695],[440,553]),
      path('rocket',85,[1740,550],[1360,550],[1200,644],[1119,770],[1311,770],[1414,678],[1360,550]),
      path('bridge',65,[570,603],[681,551],[1053,551],[1200,644]),
      path('hall',77,[670,777],[820,728],[1119,770]),
      path('arch',65,[297,90],[307,319],[307,553]),
      path('gate',61,[599,243],[612,283],[612,583]),
      path('lens',63,[1161,243],[1053,318],[1053,551]),
      path('fins',59,[1360,243],[1360,550]),
      path('corner',68,[83,778],[487,777],[387,888],[387,1040]),
      path('pivot',69,[820,551],[820,1040]),
      path('fall',60,[1119,770],[1010,853],[1010,1040]),
      path('dock',62,[1311,770],[1586,786],[1740,786]),
      path('jet',56,[1311,770],[1401,867],[1401,1040])
    ]
  };
}
const plans=new Map([
  [hotel,lobby],[agency,offices],[campus,garden],[station,precinct],[college,anatomy],
  [library,rotunda],[school,mist],[asylum,crossing],[city,alley],[castle,folly]
]);

const white='#fbfbfa', navy='#101930', black='#0d0e19', steel='#61738f', zinc='#b6cadb', cyan='#5ae8f0';
const ruby='#dc3c5a', amber='#f6883d', pine='#21545a', mint='#7ff9bf', violet='#875dce', pink='#ff8cd3';
const blue='#3976ce', copper='#c6753d', cherry='#8b3147', walnut='#613328', tan='#d89862';
const sides=[-1,1];
function fades(c,y,h,top,bottom) {
  const gradient=c.createLinearGradient(0,y,0,y+h);
  gradient.addColorStop(0,top);gradient.addColorStop(1,bottom);
  return gradient;
}
function disc(c,x,y,r,col,edge=ink,width=2) {
  oval(c,x,y,r,r,col,edge,width);
}
function star(c,x,y,r,count,tint,step=.56,edge=ink,width=2){
  const vertices=[];
  for(let i=0;i<2*count;i++){
    const t=TAU*i/(count*2),length=i%2?r*step:r;
    vertices.push([x+length*Math.sin(t),y-length*Math.cos(t)]);
  }
  poly(c,vertices,tint,edge,width);
}
function studs(c,x,y,w,n,col=gold,size=3){
  for(let i=0;i<n;i++)disc(c,x+w*i/(n-1),y,size,col,ink,1);
}
function beam(c,x,y,w,h,tint=steel,shine=zinc){
  floor(c,x,y,w,h,tint);
  rect(c,x+1,y+1,w-2,3,shine);
  rect(c,x+1,y+3,3,h-4,'#fffffe39');
  rect(c,x+2,y+h-4,w-2,4,'#0b0a2444');
  if(w>28)studs(c,x+7,y+h/2,w-14,2,ink,2);
}
function grille(c,x,y,w,h,tint=steel,n=5){
  floor(c,x,y,w,h,black);
  for(let i=0;i<n;i++)rect(c,x+3,y+3+i*(h-5)/n,w-6,(h-5)/n*.48,tint);
}
function brace(c,x,y,w,h,col=zinc){
  const n=Math.max(1,Math.round(w/h)),d=w/n;
  floor(c,x,y,w,h,navy);
  for(let i=0;i<n;i++){
    const u=x+i*d;
    line(c,[[u,y],[u+d,y+h]],col,3);
    line(c,[[u+d,y],[u,y+h]],col,3);
  }
  for(const v of [y,y+h])rect(c,x,v-2,w,4,col);
}
function glass(c,x,y,w,h,col='#326690',top='#57ccdc') {
  floor(c,x,y,w,h,fades(c,y,h,top,col));
  for(const [a,b] of [[.18,.34],[.39,.45],[.8,.85]]){
    poly(c,[[x+a*w,y+2],[x+b*w,y+2],[x+(b-.15)*w,y+h-2],[x+(a-.15)*w,y+h-2]],'#f5fcff31',null);
  }
  rect(c,x+1,y+1,w-2,3,'#bdfaffb7');
  rect(c,x+1,y+h-5,w-2,4,'#0a1a304f');
}
function slashes(c,x,y,w,base=gold){
  floor(c,x,y,w,12,base);
  for(let u=x;u<x+w-14;u+=17)poly(c,[[u,y+12],[u+8,y],[u+15,y],[u+7,y+12]],ink,null);
}
function wheel(c,x,y,r,col=zinc){
  disc(c,x,y,r,'#312943',black,4);
  disc(c,x,y,r*.68,col,navy,3);
  disc(c,x,y,r*.34,navy);
  rect(c,x-2,y-2,4,4,cream);
}
function gear(c,x,y,r,col=copper){
  star(c,x,y,r,14,col,.81,black,3);
  disc(c,x,y,r*.63,navy,col,3);
  for(let i=0;i<3;i++)at(c,x,y,()=>{c.rotate(i*TAU/6);rect(c,-r*.68,-3,r*1.36,6,col);});
  disc(c,x,y,r*.25,ink,cream,2);
}
function hazardLight(c,x,y,col,r=5){
  glow(c,x,y,r*3.5,col+'85');
  disc(c,x,y,r+2,ink);
  disc(c,x,y,r,col,null);
  disc(c,x-r*.22,y-r*.24,r*.4,white,null);
}
function panels(c,x,y,w,h,col=steel,detail=navy){
  floor(c,x,y,w,h,detail);
  const a=Math.round(w/76),b=Math.round(h/63);
  for(let i=0;i<a;i++)for(let j=0;j<b;j++){
    const u=x+w*i/a,v=y+h*j/b;
    rect(c,u+1,v+1,w/a-3,h/b-3,col);
    rect(c,u+3,v+3,w/a-7,3,'#fffae522');
    rect(c,u+4,v+5,3,3,detail);
    rect(c,u+w/a-10,v+h/b-10,3,3,detail);
  }
}

// Surface, depth, road joint, border, tread and highlight.
const paints={
  [hotel]:  ['#581831','#251125','#270d1b','#ca7e3b','#8c183a','#f7c275'],
  [agency]: ['#402039','#1d142c','#171124','#ac446b','#613752','#f1a4a8'],
  [campus]: ['#77ad5d','#2d624a','#385333','#a6825a','#dbbe8e','#fff3ba'],
  [station]:['#607d82','#2e4552','#233643','#c6bd92','#65767b','#f2d579'],
  [college]:['#18434b','#0e1930','#081830','#6b9393','#34596c','#a0e9ce'],
  [library]:['#8d562d','#461f37','#31162d','#c99447','#5e2c36','#efd79b'],
  [school]: ['#635486','#2a2847','#17192c','#a095b2','#535375','#dfc8e8'],
  [asylum]: ['#19111c','#0a1021','#060b17','#974d37','#44313b','#da8750'],
  [city]:   ['#202536','#101428','#100d20','#59536a','#34354a','#a7abb9'],
  [castle]: ['#b26250','#8d4669','#4f2749','#ecbb54','#bb6252','#f8e694']
};
function paper(c,x,y,w,h,tint=cream) {
  floor(c,x,y,w,h,tint,walnut);
  for(let i=0;i<4;i++)rect(c,x+3,y+5+i*(h-8)/4,(w-5)*(i===3 ? .5 : .84),Math.max(1,h/16),'#724335a6');
}
function slit(c,x,y,w,h,tint=gold,edge=ink) {
  poly(c,[[x-w/2,y],[x-w/2,y-h*.72],[x,y-h],[x+w/2,y-h*.72],[x+w/2,y]],tint,edge,3);
  rect(c,x-1,y-h*.74,2,h*.74,edge);
  rect(c,x-w/2,y-h*.53,w,2,edge);
}
function blossom(c,x,y,r,t) {
  for(let i=0;i<5;i++)disc(c,x+Math.sin(i*TAU/5)*r*.58,y+Math.cos(i*TAU/5)*r*.58,r*.49,t,null);
  disc(c,x,y,r*.33,gold,null);
}
function chain(c,x,y,n,r,tint=copper){
  for(let i=0;i<n;i++)oval(c,x,y+i*r*1.52,i%2?r*.38:r*.72,r,null,tint,r*.38);
}
function deco(c) {
  for(let j=0;j<12;j++)for(let i=0;i<11;i++) {
    const x=i*184+(j%2?92:0),y=100*j;
    for(const [w,h,t] of [[92,100,'#341529'],[80,87,'#8e4a3c'],[77,84,'#4c1a31']]){
      poly(c,[[x,y-h],[x+w,y],[x,y+h],[x-w,y]],t,null);
    }
    for(const d of sides)line(c,[[x+d*32,y+21],[x,y-15],[x-d*32,y+21]],'#b668453b',5);
  }
  for(const d of sides){
    for(let i=0;i<3;i++){
      const x=820+d*(78+i*35);
      poly(c,[[x,407],[x+21,407],[x+323*d+96,902],[x+282*d,902]],'#ff71641a',null);
    }
  }
  glow(c,838,465,408,'#ff334844');
}
function records(c,world) {
  if(world===agency) {
    for(let i=0;i<13;i++)for(let j=0;j<12;j++){
      const x=154*i,y=101*j;
      floor(c,x+4,y+4,146,93,(j+i)%2?'#402037':'#4d2540');
      line(c,[[x+6,y+20],[x+25,y+7],[x+70,y+7]],'#d474693e',3);
    }
    for(const [x,y,t] of [[80,352,ruby],[408,430,gold],[890,218,pink],[230,920,blue]]){
      const p=[];
      for(let j=0;j<19;j++)p.push([x+j*59,y+43*Math.sin(j*1.7)]);
      line(c,p,black,13);line(c,p,t,4);
    }
  } else {
    panels(c,0,0,1844,1133,'#52676a','#374857');
    for(let i=0;i<935;i++){
      const x=i*947%1820,y=(i*i+163*i)%1112;
      rect(c,x,y,3+i%5,2,i%2?'#9ca8a3':'#344e5a');
    }
    for(let i=0;i<17;i++){
      const x=(i*179)%1700,y=384+(i*481)%620;
      oval(c,x,y,26,25,null,'#381e2b55',4);oval(c,x-6,y+6,25,24,null,'#74583855',2);
    }
    for(const x of [683,1053])rect(c,x,0,33,1111,'#efeed41a');
  }
  for(let i=0;i<38;i++)at(c,25+i*1039%1753,30+i*183%1027,()=>{
    c.rotate(i*.27);paper(c,-15,-21,30,42,i%4?cream:'#eec387');
    if(i%4===0)disc(c,6,9,6,ruby,walnut);
  });
}
function park(c,world){
  const sun=world===campus;
  const leaf=sun?'#79ba4e':'#61466e',light=sun?'#b7d758':'#9d6899',deep=sun?'#276147':'#313152';
  if(sun){
    const creek=[[-110,371],[146,420],[300,619],[357,899],[571,1107],[701,1257]];
    for(const [width,col] of [[149,'#285452'],[138,'#93d1a9'],[127,'#409996']])line(c,creek,col,width);
    for(const x of [612,842,1064]){
      const pts=[[x,406],[x+41,574],[x-76,713],[x-32,905]];
      line(c,pts,walnut,34);line(c,pts,copper,25);line(c,pts,tan,7);
    }
  } else {
    for(let i=0;i<16;i++){
      const x=131*i,y=122+i*338%903;
      line(c,[[x+118,y],[x+74,y-139],[x+78,y-233]],'#201936',14);
      line(c,[[x+83,y-106],[x-9,y-149],[x-22,y-248]],'#201936',8);
      glow(c,x,y-177,114,'#a957de63');
    }
  }
  for(let i=0;i<196;i++){
    const x=12+(577*i)%1810,y=93*i%1100;
    oval(c,x,y,12+i%14,8,deep);
    oval(c,x-3,y-6,11+i%14,8,leaf);
    rect(c,x-5,y-13,11,4,light);
    if(i%4===1)blossom(c,x+6,y-6,6,sun?white:pink);
  }
  if(sun){
    for(const [x,y] of [[1439,649],[90,115],[1244,837],[588,193]])glow(c,x,y,308,'#f3fc953d');
  } else for(let j=0;j<5;j++)for(let i=0;i<10;i++){
    oval(c,208*i,j*234+74+45*Math.cos(i),221,52,'#dac3fc16');
  }
}
function hospital(c) {
  for(let i=0;i<28;i++)for(let j=0;j<17;j++){
    const x=i*68,y=j*68;
    rect(c,x+1,y+1,66,66,(i+j)%2?'#2a4d5a':'#214354');
    rect(c,x+3,y+3,60,5,'#5d768337');
    if((7*i+j)%5===0)line(c,[[x,y+21],[x+26,y+16],[x+33,y+39],[x+52,y+37]],'#172838',2);
  }
  for(const [x,y,w,h] of [[135,317,432,215],[641,324,367,211],[1101,312,561,207],[83,830,1593,158]]){
    panels(c,x,y,w,h,'#4f6979','#0d263b');rect(c,x+7,y+6,w-14,4,mint);
  }
  for(const x of [191,504,1288,1576]) {
    const pts=[[x,0],[x,157],[x+70,157],[x+70,591],[x-4,678],[x-4,1114]];
    for(const [w,t] of [[30,'#102b42'],[22,'#425f74'],[7,'#8fb4b4']])line(c,pts,t,w);
  }
  for(const [x,y] of [[998,640],[820,272],[416,500]])glow(c,x,y,238,'#3af99044');
}
function bindings(c) {
  for(let i=0;i<34;i++)for(let j=0;j<8;j++){
    const x=57*i,y=168*j-54*(i%3);
    floor(c,x,y,54,164,i%2?'#794535':'#814837',walnut);
    line(c,[[x+11,y+17],[x+25,y+42],[x+14,y+95],[x+16,y+148]],'#aa60414f',3);
    rect(c,x+2,y,3,162,'#f6ac6c36');
  }
  for(const r of [536,502,444,356,287]){
    oval(c,845,686,r,r*.57,r===536?'#533137':null,r===356?'#8f603f':tan,5);
  }
  for(let j=0;j<40;j++){
    const a=TAU*j/40;
    const c1=j%3===0?cream:'#ad7042';
    star(c,845+Math.cos(a)*471,686+Math.sin(a)*270,12,4,c1,.55,null);
  }
  for(const [x,t] of [[486,violet],[844,ruby],[1112,mint]]){
    for(let i=0;i<6;i++)at(c,x-126+i*45,909+i%2*34,()=>{
      c.rotate(i%2 ? .15 : -.05);floor(c,-19,-41,38,81,t);rect(c,-14,-32,29,6,gold);
    });
  }
}
function ironFloor(c) {
  for(let x=112;x<1870;x+=283){
    glow(c,x,559,201,'#1a4f6b77');
    for(let i=0;i<3;i++)chain(c,x+i*27,-20,64,12,i===1?'#602e2d':'#37252a');
  }
  for(const y of [399,911]){
    for(let i=0;i<9;i++){
      const x=114+i*201;
      for(let j=0;j<5;j++){
        oval(c,x,y,112-j*14,154-j*16,'#180f1e','#573636',5);
      }
      line(c,[[x-54,y+64],[x,y-100],[x+54,y+64]],'#813c3055',17);
    }
  }
  for(const x of [541,1135]){
    const pts=[[x-20,0],[x-6,352],[x+16,746],[x-49,1120]];
    line(c,pts,'#60d4d74d',36);line(c,pts,'#54c3c863',9);
  }
}
function wetBrick(c) {
  for(const [x,y,w,h] of [[93,277,348,241],[454,273,185,253],[658,323,377,197],[1073,291,612,224],[102,842,1502,158]]){
    stone(c,x,y,w,h,'#281d32','#603442');
    rect(c,x,y+h-9,w,11,'#181d32');
    rect(c,x,y,w,5,'#996164');
  }
  for(let i=0;i<29;i++){
    const x=38+521*i%1784,y=71+337*i%999;
    oval(c,x,y,75,27,'#40658366',navy,3);
    for(let k=0;k<5;k++)rect(c,x-26+(37*k)%43,y-14+6*k,24+5*k,3,'#b6dce25f');
  }
  for(let i=0;i<7;i++){
    const points=[];
    for(let j=0;j<8;j++)points.push([i*316+j*45,302+61*Math.sin(j*.44)]);
    line(c,points,black,6);
  }
  for(const x of [410,875,1605])glow(c,x,478,235,'#4ad28e3e');
}
function candy(c) {
  for(let i=0;i<21;i++)for(let j=0;j<14;j++){
    const x=i*94-46*(j%2),y=88*j;
    rect(c,x+2,y+2,91,85,['#ad5d5c','#92395a','#b1554d'][(i+j*5)%3]);
    rect(c,x+4,y+3,87,6,'#ef9861');
    rect(c,x+5,y+77,83,9,'#7b2846');
    disc(c,x+47,y+44,10,'#7c3d56',copper);
  }
  for(const [x,y,r] of [[524,694,194],[1274,659,182],[311,897,146],[1343,285,159],[798,435,179]]){
    gear(c,x,y,r,'#cf8955');
    glow(c,x,y,r*.71,'#99543376');
  }
}
function surface(c,world) {
  const [a,b]=paints[world];
  rect(c,0,-FOOT,1824,1138,fades(c,-FOOT,1138,a,b));
  c.save();
  c.beginPath();c.rect(0,-FOOT,1824,1138);c.clip();
  switch(world){
    case hotel:deco(c);break;
    case agency:case station:records(c,world);break;
    case campus:case school:park(c,world);break;
    case college:hospital(c);break;
    case library:bindings(c);break;
    case asylum:ironFloor(c);break;
    case city:wetBrick(c);break;
    case castle:candy(c);break;
  }
  c.restore();
}
function laneTint(key,id) {
  if(key===library){
    if(['purple','stairs','lines'].includes(id))return '#5d3566';
    if(['green','landing','columns'].includes(id))return '#23605e';
    if(['red','ring'].includes(id))return '#933a3d';
  }
  if(key===school&&['road','loop'].includes(id))return '#343950';
  if(key===castle&&['sub','rocket'].includes(id))return '#306e83';
  if(key===hotel&&id==='rail')return '#621e34';
  return paints[key][4];
}
function trace(c,key,lane,len) {
  const d=lane.width/2,[, ,rim,edge, ,light]=paints[key];
  switch(key) {
    case hotel:case library:
      for(const sign of sides){
        rect(c,0,sign*(d-6)-2,len,4,light);
        for(let x=17;x<len-16;x+=32){
          const y=sign*(d-15);
          if(key===hotel)poly(c,[[x-9,y],[x,y-6],[x+9,y],[x,y+6]],gold,null);
          else line(c,[[x-9,y],[x-3,y],[x,y-6*sign],[x+3,y],[x+9,y]],light,2);
        }
      }
      break;
    case agency:
      for(let x=0;x<len-7;x+=40){
        rect(c,x,-d+3,3,lane.width-6,'#341d35');
        for(const sign of sides)rect(c,x+3,sign*(d-6)-2,Math.min(31,len-x),4,light);
      }
      for(let x=52;x<len-27;x+=109){
        line(c,[[x-6,-10],[x+5,0],[x-6,10]],pink,4);
        line(c,[[x+5,-10],[x+16,0],[x+5,10]],pink,4);
      }
      break;
    case campus:
      for(let i=0;i<2;i++)for(let x=i*21;x<len-10;x+=41){
        const w=Math.min(len-x-3,38);
        const y=-d+i*d;
        rect(c,x,y+1,w,d-4,((x+i)%3?'#e4c992':'#d7ad80'));
        rect(c,x+1,y+1,w-2,3,cream);
        rect(c,x+5,y+7,3,3,'#81604368');
      }
      break;
    case station:
      for(const sign of sides)rect(c,0,sign*(d-4)-2,len,4,light);
      for(let x=12;x<len-11;x+=35){
        rect(c,x,-d+1,2,lane.width-2,'#34486166');
        if(['row','hall'].includes(lane.id)){
          oval(c,x,Math.sin(x)*7,9,4,'#10203860');
          rect(c,x-13,Math.sin(x)*7-3,4,7,'#10203860');
        }
      }
      break;
    case college:
      for(const sign of sides)rect(c,0,sign*(d-5)-2,len,4,light);
      for(let x=0;x<len-11;x+=53){
        rect(c,x,-d+2,3,lane.width-4,rim+'98');
        if(x+37<len)poly(c,[[x+1,-d+9],[x+16,-d+9],[x+37,d-10],[x+20,d-10]],'#b2ffe511',null);
      }
      break;
    case school:
      if(['loop','road'].includes(lane.id)){
        for(let x=2;x<len-19;x+=35)rect(c,x,-2,18,4,cream);
        for(const sign of sides)rect(c,0,sign*(d-5)-2,len,4,light);
      }else for(let x=1;x<len-11;x+=27){
        rect(c,x,-d+1,3,lane.width-2,rim+'87');
        for(const sign of sides)rect(c,x+5,sign*(d-6),6,4,light);
      }
      break;
    case asylum:
      for(let x=0;x<len-9;x+=17){
        rect(c,x,-d+4,8,lane.width-8,rim+'aa');
        rect(c,x+2,-d+4,2,lane.width-8,'#b3898050');
      }
      for(const sign of sides){
        rect(c,0,sign*(d-8)-3,len,6,edge);
        for(let x=16;x<len-7;x+=31)disc(c,x,sign*(d-8),4,light,ink,1);
      }
      break;
    case city:
      for(let x=2;x<len-14;x+=29){
        for(const sign of sides)rect(c,x,sign*(d-3)-2,Math.min(len-x,25),4,light+'95');
        rect(c,x,Math.sin(x)*12,8,2,'#aacffa44');
      }
      break;
    case castle:
      for(let x=6;x<len-20;x+=26){
        line(c,[[x,-d+2],[x+7,0],[x,d-2]],'#3c152d53',3);
        for(const sign of sides)disc(c,x+6,sign*(d-6),4,light,rim,1);
      }
      break;
  }
}
function forecourt(c,key) {
  switch(key){
    case hotel:
      for(const x of [482,820,1139]){
        star(c,x,772,47,4,gold,.55);star(c,x,772,33,4,cherry,.55);star(c,x,772,18,4,cream);
      }
      break;
    case agency:
      for(let i=0;i<6;i++)at(c,483+64*i,561,()=>{c.rotate(i*.39);paper(c,-12,-15,24,30);});
      break;
    case campus:
      for(let i=0;i<4;i++){
        const pts=[[751+i*54,478],[748+i*61,533],[671+i*98,548],[648+i*113,590]];
        line(c,pts,walnut,13);line(c,pts,tan,7);
      }
      break;
    case station:
      for(const x of [566,695,931,1097]){
        poly(c,[[x-15,571],[x,539],[x+16,571]],gold,navy);
        rect(c,x-2,550,4,10,navy);rect(c,x-2,563,4,4,navy);
      }
      break;
    case college:
      for(const x of [741,835,922]){
        glow(c,x,511,119,'#00fa9a44');
        line(c,[[x,505],[x+88,641]],'#81ffca28',16);
      }
      break;
    case library:
      for(const r of [69,54])disc(c,845,794,r,r>55?gold:ink,walnut,3);
      for(let i=0;i<8;i++)at(c,845,794,()=>{
        c.rotate(i*TAU/8);poly(c,[[0,-46],[9,-8],[0,2],[-9,-8]],i%2?ruby:cream);
      });
      disc(c,845,794,11,gold);break;
    case school:
      for(let i=0;i<9;i++)rect(c,745+i*22,528,12,72,'#e1decfcc');break;
    case asylum:
      for(const x of [778,862])rect(c,x,557,5,479,'#60dadd');
      for(const y of [626,726,826,926])star(c,820,y,26,4,copper,.56);
      break;
    case city:
      for(let i=0;i<16;i++){
        const x=684+(i*53)%213,y=535+i*13;
        rect(c,x,y,39,4,'#80eab733');
      }
      break;
    case castle:
      for(const x of [565,1142])star(c,x,594,31,9,gold,.77);
      for(const y of [628,713,814,923])disc(c,820,y,14,cream,copper,4);
      break;
  }
}
function ground(c,room,layout) {
  drawBiomeGround(c,room,layout);
  const key=room.universe,lanes=layout.paths.filter(p=>!p.id.startsWith('outer-'));
  const [, ,rim,border]=paints[key];
  c.save();
  c.translate(0,FOOT);c.lineJoin='round';c.lineCap='round';
  surface(c,key);
  for(const [w,t] of [[22,'#100d225a'],[15,rim],[7,border],[0,null]]) {
    for(const lane of lanes)line(c,lane.points,t||laneTint(key,lane.id),lane.width+w);
  }
  for(const lane of lanes){
    line(c,lane.points,laneTint(key,lane.id),lane.width);
    for(let i=1;i<lane.points.length;i++){
      const [x,y]=lane.points[i-1],[u,v]=lane.points[i];
      at(c,x,y,()=>{
        c.rotate(Math.atan2(v-y,u-x));
        trace(c,key,lane,Math.hypot(u-x,v-y));
      });
    }
  }
  forecourt(c,key);
  c.restore();
}

// Local coordinates are relative to the foot of the facade. The captions
// belong to the same IDs as the independent sprite briefs and trial points.
function screen(c,key,open,emblem){
  const [, , rim, edge, panel, lamp]=paints[key];
  for(const d of sides){
    beam(c,d*70-12,-79,24,76,panel,edge);
    beam(c,d*70-17,-18,34,16,rim,edge);
    hazardLight(c,d*70,-79,open?mint:ruby,11);
    at(c,d*70,-48,()=>{
      if(open)c.rotate(d*1.41);
      beam(c,d>0?-70:0,-9,70,18,panel,edge);
      for(let j=1;j<5;j++)rect(c,-d*j*14-3,-6,6,12,lamp);
    });
  }
  if(!open)at(c,0,-49,()=>{c.scale(1.29,1);emblem(c);});
}
function clock(c,x,y,r,tint=cream) {
  disc(c,x,y,r,tint,ink,4);
  for(let i=0;i<12;i++){
    const t=i*TAU/12;
    disc(c,x+Math.sin(t)*r*.85,y+Math.cos(t)*r*.85,r*.06,ink,null);
  }
  line(c,[[x+r*.41,y-r*.21],[x,y],[x-r*.26,y-r*.65]],ink,r*.1);
  disc(c,x,y,r*.09,ruby,null);
}
function shelves(c,x,y,w,h,tint=walnut,n=3){
  floor(c,x,y,w,h,tint);
  const books=[cherry,blue,pine,copper,violet,ruby];
  for(let j=0;j<n;j++){
    const u=h/n;
    for(let i=0;i<7;i++){
      const b=w/8,z=x+w/18+i*b;
      floor(c,z,y+j*u+5,b-3,u-9,books[(i+2*j)%6]);
      rect(c,z+1,y+j*u+9,b-5,3,gold);
    }
    rect(c,x+2,y+(j+1)*u-3,w-4,3,copper);
  }
}
function stairs(c,x,y,w,n,tint=steel,top=zinc){
  const step=-y/n;
  for(let i=0;i<n;i++)beam(c,x-i*4,y+i*step,w+i*8,step,tint,top);
}
function desk(c,col) {
  beam(c,-76,-63,152,59,col);beam(c,-84,-74,168,16,col,cream);
  for(const x of [-65,13])beam(c,x,-47,53,30,col,tan);
}
function keyring(c,x,y,s=1) {
  at(c,x,y,()=>{
    disc(c,0,-26,13,null,gold,7);
    line(c,[[0,-11],[0,29],[12,29]],gold,7);
    rect(c,1,13,14,7,gold);
  },s);
}
function chime(c,x,y,s=1,tint=gold) {
  at(c,x,y,()=>{
    disc(c,0,-14,12,copper);
    poly(c,[[-45,-21],[-30,-39],[-26,-74],[-13,-89],[14,-89],[28,-74],[31,-41],[45,-21]],tint);
    rect(c,-43,-25,86,6,cream);
    line(c,[[-17,-64],[-20,-41],[-26,-34]],cream,5);
    disc(c,0,-95,7,tint);
  },s);
}
function plant(c,x,y,s,col=copper){
  at(c,x,y,()=>{
    for(const d of sides)for(let i=0;i<3;i++){
      const u=(23+i*22)*d,v=-145+i*29;
      poly(c,[[0,-43],[u*.5,v+7],[u,v],[u*.68,v+31]],i%2?'#4f9f84':pine);
      line(c,[[0,-43],[u*.83,v+10]],mint,3);
    }
    poly(c,[[-53,-61],[53,-61],[37,-5],[-37,-5]],col);
    beam(c,-61,-70,122,16,col,white);
  },s);
}
function caseBox(c,col){
  line(c,[[-29,-83],[-29,-122],[29,-122],[29,-83]],ink,11);
  beam(c,-75,-93,150,86,col);beam(c,-79,-88,158,26,col,cream);
  for(const d of sides)beam(c,d*47-7,-87,14,38,tan,gold);
}
const pieces={
  [hotel]:{
    window:['Fenêtre sur Pentagram City. Triptyque de verre écarlate en éventail sur une ville hérissée de tours, meneaux dorés, lune ivoire et rideaux grenat.',c=>{
      const outline=[[-82,-7],[-82,-111],[-51,-99],[-28,-137],[0,-151],[29,-135],[51,-99],[82,-111],[82,-7]];
      poly(c,outline,fades(c,-136,122,'#bd194e','#ff8a59'),gold,4);
      disc(c,8,-97,21,cream,null);
      for(let i=0;i<11;i++){
        const x=-76+i*14,y=-32-i*19%43;
        rect(c,x,y,13,-8-y,navy);
        poly(c,[[x,y],[x+5,y-14],[x+13,y]],navy,null);
        for(let j=0;j<3;j++)rect(c,x+3,y+3+j*8,5,4,ruby);
      }
      for(const d of sides){
        poly(c,[[d*80,-109],[d*52,-98],[d*69,-58],[d*54,-7],[d*80,-7]],cherry);
        line(c,[[d*33,-8],[d*33,-101],[0,-144]],gold,4);
        line(c,[[0,-144],[d*67,-74]],cream,3);
      }
      beam(c,-85,-19,170,15,walnut,gold);star(c,0,-132,11,4,white);
    }],
    desk:['Réception aux clefs. Comptoir bordeaux à deux caissons laqués, casiers en noyer, trois clefs de laiton sur crochets et petite cloche à droite.',c=>{
      beam(c,-69,-143,138,76,walnut,tan);
      for(const x of [-42,0,42]){floor(c,x-18,-134,36,55,ink);keyring(c,x,-106,.6);}
      desk(c,cherry);chime(c,57,-70,.43);
    }],
    lift:['Ascenseur du hall. Cabine sombre à croisillons de cuivre, seuil d’or, cadran de palier rond et flèche rouge au-dessus des portes.',c=>{
      beam(c,-69,-124,138,119,walnut,gold);
      for(let i=0;i<3;i++)brace(c,-55,-106+30*i,110,30,copper);
      clock(c,0,-128,24);line(c,[[0,-128],[11,-141]],ruby,4);
      beam(c,-78,-17,156,12,cherry,gold);
    }],
    stairs:['Escalier ouest. Marches en bois blond qui s’élargissent vers le bas, tapis rouge et deux filets couleur miel.',c=>{
      stairs(c,-34,-146,68,10,copper,cream);rect(c,-24,-144,48,143,cherry);
      for(const x of [-23,19])rect(c,x,-144,4,143,gold);
    }],
    chandelier:['Lustre aux cinq feux. Chaîne dorée, cinq flammes d’ambre sur bras relevés et pendeloques roses en losange.',c=>{
      chain(c,0,-147,6,9,gold);line(c,[[-72,-83],[-38,-47],[0,-32],[38,-47],[72,-83]],gold,7);
      for(const x of [-72,-36,0,36,72]){
        const y=-32-Math.abs(x)*.68;
        rect(c,x-4,y-31,8,33,cream);hazardLight(c,x,y-33,amber,7);
        star(c,x,y+11,12,4,pink);
      }
    }],
    cart:['Chariot à bagages. Arche de laiton sur plateau rouge à roulettes et valise de cuir aux coins clairs.',c=>{
      line(c,[[-62,-23],[-62,-98],[-31,-136],[31,-136],[62,-98],[62,-23]],gold,8);
      at(c,0,-26,()=>caseBox(c,walnut),.65);beam(c,-80,-32,160,17,cherry);
      for(const d of sides)wheel(c,d*52,-11,11);
    }],
    sofa:['Canapé de velours. Capitons dorés sur dossier lie-de-vin, assise de deux coussins et accoudoirs arrondis.',c=>{
      beam(c,-71,-110,142,88,cherry,ruby);studs(c,-54,-83,108,5);
      for(const d of sides){beam(c,d*28-26,-59,52,43,ruby,tan);disc(c,d*68,-47,15,ruby);}
    }],
    keys:['Clef de secours. Grand anneau doré sur plaque en losange, tige verticale à deux dents.',c=>{
      star(c,0,-69,66,4,cherry,.72);keyring(c,0,-69,1.56);
    }],
    lamp:['Lampe de lecture. Abat-jour grenat plissé à frange de laiton et pied de métal chaud.',c=>{
      beam(c,-7,-96,14,90,copper);oval(c,0,-9,49,9,gold,ink);
      poly(c,[[-73,-62],[-39,-132],[39,-132],[73,-62]],cherry);
      for(let x=-32;x<=32;x+=16)line(c,[[x,-130],[x*1.8,-64]],ruby,4);
      studs(c,-62,-59,124,11);
    }],
    piano:['Piano droit. Buffet laqué noir, pupitre à feuillet crème, clavier blanc et touches noires décalées.',c=>{
      beam(c,-76,-139,152,135,black,copper);paper(c,-27,-115,54,49);
      for(let i=0;i<15;i++)rect(c,-74+i*10,-54,9,37,cream);
      for(let i=0;i<14;i++)if(i%7!==2&&i%7!==6)rect(c,-68+i*10,-54,6,23,black);
    }],
    suitcase:['Valise oubliée. Coffre de cuir prune, large poignée et deux loquets de cuivre clair.',c=>caseBox(c,cherry)],
    letters:['Courrier du hall. Trois lettres décalées à cachet rouge dans une corbeille de bois à bords dorés.',c=>{
      for(let i=0;i<3;i++)at(c,-45+i*42,-63,()=>{
        c.rotate((i-1)*.18);paper(c,-30,-44,60,78);disc(c,6,5,9,ruby);
      });
      beam(c,-81,-44,162,36,walnut,gold);
    }],
    bell:['Cloche de service. Large cloche d’or à battant cuivré, disque brun et reflets crème sur la gauche.',c=>{
      oval(c,0,-14,75,12,walnut,gold);chime(c,0,-13,1.2);
    }],
    pass:['Paravent du hall. Clef dorée au milieu des lisses en velours abaissées. Au vert, retirer la clef et relever les bras.',(c,open)=>screen(c,hotel,open,p=>keyring(p,0,3,.77))]
  },
  [agency]:{
    hatch:['Guichet des contrats. Vitrine grillagée à enseigne anguleuse rose vif, ouverture en demi-lune et contrat scellé glissé sous les barreaux.',c=>{
      beam(c,-76,-122,152,119,ink,pink);
      glass(c,-66,-114,132,90,'#452044','#9d3e60');
      for(let x=-58;x<60;x+=19)rect(c,x,-109,6,83,black);
      line(c,[[-85,-99],[-46,-138],[0,-118],[46,-138],[85,-99]],pink,6);
      disc(c,0,-36,27,black);beam(c,-86,-36,172,26,cherry,pink);
      paper(c,-18,-49,36,39);disc(c,6,-21,6,ruby);
    }],
    phone:['Téléphone des contrats. Combiné rose à extrémités rondes, cadran noir à huit trous et fil en spirale sur une pile de feuilles.',c=>{
      for(let i=0;i<4;i++)paper(c,-71+6*i,-39+i*8,126,11);
      poly(c,[[-59,-40],[-44,-98],[41,-98],[56,-40]],ruby);
      line(c,[[-58,-104],[-37,-124],[34,-124],[59,-104]],pink,17);
      for(const d of sides)disc(c,d*55,-98,16,pink);
      disc(c,0,-69,25,ink);for(let i=0;i<8;i++)disc(c,16*Math.cos(i*TAU/8),-69+16*Math.sin(i*TAU/8),4,cream);
      chain(c,71,-89,7,7,pink);
    }],
    files:['Archives des contrats. Trois tiroirs métalliques violets aux poignées argentées, dossiers jaunes émergeant du tiroir haut.',c=>{
      for(let x=-57;x<=45;x+=24)paper(c,x,-139+x%12,27,56,gold);
      for(let i=0;i<3;i++){beam(c,-72,-102+i*33,144,31,'#713e70');beam(c,-18,-91+i*33,36,9);}
    }],
    map:['Tableau des rendez-vous. Feuillets crème reliés par du fil écarlate sur liège, punaises jaunes aux croisements.',c=>{
      beam(c,-81,-133,162,127,copper);
      for(const [x,y] of [[-67,-117],[8,-79],[34,-123],[-44,-68]])paper(c,x,y,32,42);
      line(c,[[-56,-97],[26,-57],[47,-116],[-31,-58]],ruby,5);
      for(const x of [-55,37])disc(c,x,-104,6,gold);
    }],
    copier:['Photocopieur. Capot clair soulevé, voyant rose et bac de sortie débordant à gauche.',c=>{
      beam(c,-64,-99,128,95,steel);grille(c,-53,-77,74,45);
      beam(c,-82,-36,86,17,white);hazardLight(c,43,-74,pink,6);
      line(c,[[-65,-104],[54,-139]],zinc,13);
    }],
    bin:['Corbeille à papiers. Cinq boules de papier froissé au-dessus d’un panier violet quadrillé.',c=>{
      for(let i=0;i<5;i++)star(c,-49+i*24,-87-i%2*20,24,5,cream,.71);
      for(let i=0;i<3;i++)brace(c,-64,-84+i*26,128,24,violet);
    }],
    stapler:['Agrafeuse écarlate ouverte en V sur une semelle noire, charnière et ressort métalliques.',c=>{
      beam(c,-77,-38,154,33,ink);line(c,[[-60,-49],[67,-118]],ruby,32);
      disc(c,-56,-46,15,zinc);
    }],
    calendar:['Calendrier mural. Grille de notes crème sous un en-tête rose, date encerclée de rouge.',c=>{
      beam(c,-70,-132,140,126,white);rect(c,-66,-128,132,21,pink);
      for(let i=0;i<5;i++)for(let j=0;j<4;j++)rect(c,-55+i*24,-94+j*21,13,9,ink);
      disc(c,21,-48,19,null,ruby,6);
    }],
    tube:['Tube du courrier. Conduite chromée coudée au-dessus d’une enveloppe à cachet rose.',c=>{
      line(c,[[55,-132],[0,-132],[0,-70]],steel,39);beam(c,-36,-88,72,18);
      paper(c,-47,-68,94,58);disc(c,0,-37,14,pink);
    }],
    press:['Presse à cachets. Potence sombre, tampon de laiton sur plaque rouge, levier et poignée ronds.',c=>{
      line(c,[[-57,-11],[-57,-120],[9,-120],[9,-67]],ink,19);beam(c,-24,-84,68,31,copper);
      beam(c,-68,-37,139,28,ruby);line(c,[[12,-102],[68,-138]],gold,7);disc(c,68,-138,11,ruby);
    }],
    fax:['Télécopieur. Papier déroulé au-dessus du boîtier anthracite et clavier à touches turquoise.',c=>{
      paper(c,-48,-142,96,79);beam(c,-73,-93,146,86,ink);
      for(let j=0;j<3;j++)studs(c,-44,-74+j*22,88,5,mint,6);
    }],
    chair:['Chaise d’attente. Dossier violet capitonné, assise de velours et pied en étoile.',c=>{
      beam(c,-8,-76,16,67,ink);beam(c,-56,-141,112,89,violet);beam(c,-69,-69,138,33,cherry,pink);
      studs(c,-32,-106,64,3);line(c,[[-54,-5],[0,-21],[54,-5]],ink,9);
    }],
    inbox:['Corbeille d’arrivée. Trois chemises brunes en éventail derrière une grille à barres roses.',c=>{
      for(const x of [-58,-18,22])paper(c,x,-115+x%23,49,94,tan);
      brace(c,-82,-58,164,50,pink);
    }],
    pass:['Volet des contrats. Losange rose à la jonction des bras, retiré quand les bras se relèvent.',(c,open)=>screen(c,agency,open,p=>star(p,0,0,28,4,pink,.78))]
  },
  [campus]:{
    roots:['Racines de l’Arbre-Monde. Énorme tronc bifurqué en cuivre brun, canopée verte à cinq lobes et racines claires soulevant des fragments de dallage.',c=>{
      for(const x of [-65,-34,0,32,66])line(c,[[0,-59],[x*.45,-38],[x,-12]],walnut,16);
      poly(c,[[-48,-17],[-17,-61],[-40,-118],[0,-87],[38,-123],[16,-68],[36,-22],[0,-46]],copper);
      for(const x of [-69,-30,0,44,69])line(c,[[3,-74],[x*.31,-45],[x,-12]],tan,5);
      for(const [x,y,r] of [[-54,-96,33],[31,-102,39],[-17,-123,32],[56,-94,32],[-15,-87,27]]){
        disc(c,x,y,r,'#3f8850');oval(c,x-4,y-8,r*.8,r*.6,'#85bf45');blossom(c,x-7,y-12,5,cream);
      }
      for(const x of [-65,-21,20,66])poly(c,[[x-14,-4],[x-11,-15],[x+10,-12],[x+15,-4]],cream);
    }],
    clock:['Horloge du campus. Beffroi de pierre claire, clocheton bleu, deux baies étroites et cadran à aiguilles noires.',c=>{
      stone(c,-43,-113,86,111,copper,tan);
      poly(c,[[-59,-112],[0,-151],[59,-112]],blue);
      clock(c,0,-86,32);for(const x of [-20,20])slit(c,x,-12,21,42,navy);
    }],
    orchid:['Serre des orchidées. Verrière bombée vert d’eau, montants blancs et fleurs roses à travers trois vitrages.',c=>{
      oval(c,0,-65,82,74,pine,cream,4);glass(c,-82,-82,164,74,pine,mint);
      for(const x of [-55,0,55]){line(c,[[x,-13],[x,-78],[0,-138]],cream,4);blossom(c,x,-53,18,pink);}
    }],
    hall:['Pavillon des classes. Trois étages de baies bleues sur brique claire et corniche d’ardoise.',c=>{
      stone(c,-73,-133,146,128,copper,tan);beam(c,-82,-140,164,14,navy);
      for(const x of [-59,-15,29])for(let j=0;j<3;j++)glass(c,x,-116+j*39,30,30);
    }],
    arch:['Portique du jardin. Arche de pierre à festons de lierre, roses ivoire et deux socles massifs.',c=>{
      line(c,[[-62,-13],[-62,-101],[0,-142],[62,-101],[62,-13]],tan,26);
      for(const d of sides){beam(c,d*62-23,-28,46,26,copper);for(let i=0;i<4;i++)blossom(c,d*(63-i*15),-104-i*11,12,cream);}
    }],
    bridge:['Pont du ruisseau. Tablier bombé de bois verni, balustrades rouge sombre et pommeaux dorés.',c=>{
      for(let i=-4;i<=4;i++)beam(c,i*18-9,-57+i*i,18,37,copper);
      for(const d of sides)for(const x of [30,69]){beam(c,d*x-5,-109,10,89,cherry);disc(c,d*x,-110,9,gold);}
      line(c,[[-83,-80],[0,-101],[83,-80]],ruby,9);
    }],
    fountain:['Fontaine de la cour. Deux vasques en gradins, jet central bleu pâle et quatre gouttes détachées.',c=>{
      beam(c,-12,-103,24,87,tan);oval(c,0,-26,86,21,blue,cream,7);oval(c,0,-84,49,13,cyan,cream,5);
      for(const d of sides){line(c,[[0,-87],[d*9,-138],[d*40,-125],[d*49,-104]],cyan,6);disc(c,d*49,-57,8,cyan);disc(c,d*55,-34,5,white);}
    }],
    growth:['Jeune pousse. Bouquet de six feuilles vertes dans un pot de terre cuite au bord crème.',c=>plant(c,0,0,1)],
    books:['Banc de lecture. Deux lattes vernies sur pieds de fer, livre crème ouvert à gauche.',c=>{
      for(const x of [-64,52])beam(c,x,-101,12,97,navy);
      for(const y of [-95,-58])beam(c,-83,y,166,28,tan);
      for(const x of [-50,-18])paper(c,x,-77,31,37);
    }],
    notice:['Tableau des classes. Deux poteaux de pin, feuilles épinglées en biais et auvent bleu.',c=>{
      for(const d of sides)beam(c,d*57-6,-96,12,92,walnut);
      beam(c,-81,-121,162,88,pine);beam(c,-85,-140,170,20,blue);
      for(const x of [-64,-20,26])paper(c,x,-109+x%8,35,57);
    }],
    bell:['Cloche de classe. Bronze doré, battant arrondi et support de chêne à deux poteaux.',c=>{
      for(const d of sides)beam(c,d*59-6,-127,12,124,walnut);
      beam(c,-77,-131,154,18,tan);chime(c,0,-13);
    }],
    roses:['Roseraie. Trois rosettes doubles, rose, crème et corail, au-dessus d’une bordure de pierre.',c=>{
      for(const [x,t] of [[-52,pink],[0,white],[52,ruby]]){
        rect(c,x-4,-90,8,71,pine);blossom(c,x,-102+Math.abs(x)*.5,31,t);
      }
      beam(c,-81,-37,162,32,tan);
    }],
    sundial:['Cadran solaire. Plateau elliptique d’ivoire, douze marques de bronze et grande aiguille en triangle.',c=>{
      oval(c,0,-51,82,43,cream,copper,6);
      for(let i=0;i<12;i++)disc(c,64*Math.cos(TAU*i/12),-51+29*Math.sin(TAU*i/12),4,walnut);
      poly(c,[[0,-128],[-12,-51],[49,-49]],gold);
    }],
    pass:['Grille du parc. Rose de cinq pétales sur les bras de bois fermés. Fleur retirée à l’ouverture.',(c,open)=>screen(c,campus,open,p=>blossom(p,0,0,26,pink))]
  },
  [station]:{
    evidence:['Bureau des pièces à conviction. Comptoir en bois sombre, banane jaune sous une grande cloche de verre bleu, étiquette numérotée de travers et lourd socle.',c=>{
      desk(c,walnut);
      oval(c,-11,-99,49,44,'#56bbcf8f',zinc,3);rect(c,-59,-107,96,33,'#74bbce');
      poly(c,[[-41,-111],[-22,-94],[9,-101],[24,-120],[16,-92],[-8,-81],[-33,-88]],gold);
      line(c,[[-42,-125],[-51,-99]],white,4);beam(c,-65,-83,111,12,steel);
      at(c,44,-59,()=>{c.rotate(.19);paper(c,-15,-20,32,40);disc(c,3,-12,4,ruby);});
    }],
    switchboard:['Standard enseveli. Rangées de prises jaunes, trois fils croisés et pile de chemises qui masque la moitié droite.',c=>{
      beam(c,-79,-125,158,121,navy);
      for(let j=0;j<5;j++)studs(c,-62,-102+j*19,110,7,gold,5);
      for(let j=0;j<3;j++)line(c,[[-62+j*23,-99],[-47+j*6,-34],[23-j*17,-77]],[ruby,cyan,mint][j],4);
      for(let i=0;i<9;i++)paper(c,6-6*(i%3),-111+i*12,68,11);
    }],
    lineup:['Toise de travers. Planche ivoire inclinée à droite, graduations noires inégales et règle rouge horizontale.',c=>{
      at(c,0,-77,()=>{c.rotate(.14);beam(c,-58,-68,116,137,cream);
        for(let i=0;i<13;i++)rect(c,-42,-58+i*9,i%2?34:88,4,ink);});
      beam(c,-83,-62,166,9,ruby);
    }],
    shelves:['Étagère des enquêtes. Trois rangées de reliures multicolores à étiquettes dorées dans une armoire de bois.',c=>shelves(c,-74,-143,148,138)],
    film:['Visionneuse. Double bobine sur boîtier anthracite et cadre lumineux bleu pour la pellicule.',c=>{
      beam(c,-79,-104,158,99,navy);glass(c,-51,-75,102,56);for(const d of sides)wheel(c,d*36,-113,36,zinc);
    }],
    type:['Machine à écrire. Ruban noir et rouge, grande page ivoire et trois rangées de touches rondes.',c=>{
      paper(c,-47,-144,94,83);beam(c,-79,-92,158,87,steel);rect(c,-57,-83,116,9,ruby);
      for(let i=0;i<3;i++)studs(c,-62,-61+19*i,124,8,white,6);
    }],
    stamp:['Tampon géant. Poignée rouge à grosse boule montée sur une semelle de bois noirci.',c=>{
      beam(c,-14,-99,28,66,cherry);disc(c,0,-109,37,ruby);beam(c,-73,-51,146,36,walnut);
      rect(c,-60,-15,120,14,ink);
    }],
    folders:['Dossiers égarés. Deux piles déséquilibrées de papiers et chemises ocre, onglets écarlates.',c=>{
      for(const d of sides)for(let i=0;i<7;i++){
        const x=d*39-33+i%3*4;paper(c,x,-19-i*14,71,13,i%3?cream:tan);rect(c,x+3,-19-i*14,9,7,ruby);
      }
    }],
    seat:['Chaise d’interrogatoire. Assise bleue sur deux pieds de fer, dossier incliné à trois trous.',c=>{
      for(const x of [-52,39])beam(c,x,-109,13,106);
      beam(c,-69,-137,138,53,blue);studs(c,-28,-110,56,3,navy,7);beam(c,-75,-66,150,29,blue);
    }],
    locker:['Casiers jumeaux. Armoires gris vert à persiennes hautes et poignées chromées face à face.',c=>{
      for(const x of [-72,2]){beam(c,x,-144,70,139,steel);grille(c,x+9,-130,52,36);rect(c,x<0?-17:8,-76,8,36,zinc);}
    }],
    donut:['Beignet des inspecteurs. Glaçage rose parsemé de vermicelles sur un anneau doré et une assiette crème.',c=>{
      oval(c,0,-24,84,21,cream,ink);disc(c,0,-69,59,tan);disc(c,0,-74,53,pink);
      disc(c,0,-69,21,navy);for(let i=0;i<13;i++)rect(c,37*Math.cos(TAU*i/13),-74+41*Math.sin(TAU*i/13),7,4,i%2?cyan:gold);
    }],
    radio:['Radio de patrouille. Boîtier bleu nuit à grille large, antenne oblique et deux cadrans orange.',c=>{
      line(c,[[-32,-84],[32,-148]],zinc,6);beam(c,-78,-94,156,91,navy);
      grille(c,-67,-79,84,61);for(const y of [-68,-31])disc(c,48,y,13,amber);
    }],
    safe:['Coffre des scellés. Porte bleutée à molette d’acier et double gond apparent.',c=>{
      beam(c,-71,-130,142,125,steel);beam(c,-56,-113,112,89,navy);wheel(c,-13,-68,31);
      for(const y of [-108,-53])beam(c,42,y,25,26);
    }],
    pass:['Lisse des scellés. Sceau rouge sur barrière jaune, demi-bras dressés et sceau retiré au vert.',(c,open)=>screen(c,station,open,p=>disc(p,0,0,25,ruby,gold,4))]
  },
  [college]:{
    annex:['Annexe de la morgue. Façade d’acier à six tiroirs hermétiquement clos, poignées sombres et cartons de repérage. Réglette verte sous une corniche de zinc.',c=>{
      beam(c,-84,-143,168,139,navy,zinc);rect(c,-79,-133,158,8,mint);
      for(const x of [-76,4])for(let i=0;i<3;i++){
        const y=-117+37*i;
        beam(c,x,y,72,34,steel,zinc);rect(c,x+18,y+18,36,6,ink);rect(c,x+5,y+5,18,8,cream);
      }
    }],
    monitor:['Moniteur de garde. Tube cathodique vert sur pied, signal en dents de scie menthe, deux molettes et voyant orange.',c=>{
      beam(c,-8,-49,16,43);beam(c,-54,-16,108,14);
      beam(c,-75,-143,150,112,navy);glass(c,-65,-130,130,67,black,pine);
      line(c,[[-56,-97],[-31,-97],[-17,-119],[5,-74],[21,-105],[51,-105]],mint,6);
      studs(c,-23,-46,42,2,zinc,6);hazardLight(c,53,-45,amber,5);
    }],
    gurney:['Chariot vide. Plateau métallique à rebord blanc, structure en X sur deux roulettes et poignée haute à gauche.',c=>{
      for(const d of sides){line(c,[[d*58,-13],[-d*58,-77]],zinc,11);wheel(c,d*58,-14,13);}
      beam(c,-84,-86,168,25,steel,white);line(c,[[-75,-84],[-75,-119],[-48,-119]],white,7);
    }],
    entry:['Entrée de la faculté. Fronton de pierre verdâtre, deux colonnes grises et doubles portes bleu sombre.',c=>{
      poly(c,[[-88,-106],[0,-151],[88,-106]],steel);for(const d of sides)beam(c,d*65-10,-106,20,103,zinc);
      for(const x of [-46,2])beam(c,x,-96,44,92,navy);
    }],
    office:['Bureau de nuit. Fenêtre à stores gris derrière un bureau d’acier et un dossier crème ouvert.',c=>{
      glass(c,-74,-137,148,77,pine,mint);for(let y=-129;y<-78;y+=14)rect(c,-73,y,146,7,steel);
      desk(c,steel);paper(c,-33,-87,64,28);
    }],
    sink:['Lavabo d’émail. Cuvette blanche en ellipse sous un col de cygne argenté et deux robinets rouge et bleu.',c=>{
      beam(c,-55,-72,110,69,zinc);oval(c,0,-83,82,27,white,ink);
      oval(c,0,-83,59,15,steel);line(c,[[0,-98],[0,-142],[27,-142],[27,-124]],zinc,9);
      disc(c,-56,-99,9,ruby);disc(c,56,-99,9,blue);
    }],
    lantern:['Lampe de garde. Tube vert très lumineux protégé par deux montants d’acier avec tête et socle bleu nuit.',c=>{
      glow(c,0,-76,86,'#55ff9999');glass(c,-34,-119,68,101,mint,white);
      for(const x of [-48,38])beam(c,x,-122,10,109);
      for(const y of [-139,-29])beam(c,-61,y,122,23,navy);
    }],
    screen:['Paravent. Trois panneaux de toile vert sombre à plis clairs sur armature blanche articulée.',c=>{
      for(const x of [-83,-27,29]){beam(c,x,-135,53,119,pine,white);rect(c,x+5,-131,6,128,white);rect(c,x+27,-129,6,96,'#37807c');}
    }],
    locker:['Casier de garde. Porte bleu sombre à deux grilles et poignée de porcelaine blanche.',c=>{
      beam(c,-63,-148,126,144,navy);for(const y of [-133,-55])grille(c,-53,y,106,38);disc(c,39,-75,9,white);
    }],
    fan:['Extracteur mural. Hélice à cinq pales vert-de-gris dans un cadre carré en acier.',c=>{
      beam(c,-75,-142,150,136);disc(c,0,-73,57,navy);
      for(let i=0;i<5;i++)at(c,0,-73,()=>{c.rotate(i*TAU/5);oval(c,0,-27,14,26,pine,zinc);});
      disc(c,0,-73,12,mint);
    }],
    clock:['Horloge du service. Grand cadran ivoire à douze points noirs, aiguilles en V et boîtier bleu pétrole.',c=>{
      disc(c,0,-73,70,pine);clock(c,0,-73,58);
    }],
    box:['Mallette des registres. Coffre d’acier gris froid à poignée noire et fermoirs de cuivre.',c=>caseBox(c,steel)],
    tray:['Registre des admissions. Livre ouvert à pages lignées, couverture bleue et signet vert au centre.',c=>{
      beam(c,-82,-110,164,101,blue);for(const x of [-73,4])paper(c,x,-101,69,86);
      rect(c,-5,-99,10,97,mint);
    }],
    pass:['Portillon des visites. Lampe verte au centre de la lisse grise, escamotée lorsque les bras se relèvent.',(c,open)=>screen(c,college,open,p=>hazardLight(p,0,0,mint,16))]
  },
  [library]:{
    sails:['Aile des aventures. Grand livre rouge déployé en éventail autour d’un navire de papier, mât doré, foc ivoire et fanion écarlate. Plis en ombre de sépia.',c=>{
      poly(c,[[-85,-53],[-29,-49],[0,-30],[35,-48],[85,-52],[85,-17],[0,-3],[-85,-17]],ruby);
      for(const d of sides){
        poly(c,[[0,-10],[d*79,-25],[d*84,-65],[d*33,-57],[0,-35]],cream,walnut);
        for(let i=0;i<3;i++)line(c,[[d*8,-23-i*6],[d*36,-33-i*6],[d*70,-40-i*6]],tan,2);
      }
      poly(c,[[-52,-82],[-21,-52],[29,-52],[55,-82]],walnut,gold);
      rect(c,-5,-144,5,72,gold);poly(c,[[-10,-138],[-46,-89],[-10,-89]],white);
      poly(c,[[2,-138],[50,-92],[2,-84]],gold);
      poly(c,[[-4,-148],[23,-141],[-4,-135]],ruby);
    }],
    night:['Rayon de minuit. Armoire violette à pignon aigu, oculus nocturne, livres mauves et deux petites tours pointues.',c=>{
      shelves(c,-66,-96,132,88,violet,2);poly(c,[[-74,-95],[0,-149],[74,-95]],violet);
      disc(c,0,-117,14,cream);disc(c,6,-121,11,violet,null);
      for(const x of [-73,73])slit(c,x,-5,18,123,violet);
    }],
    wonder:['Rayon des sortilèges. Rayonnage vert à colonnes torses où un arbre doré se déploie au-dessus des reliures.',c=>{
      shelves(c,-72,-102,144,99,pine,2);
      for(const x of [-48,-22,0,22,48]){
        line(c,[[0,-90],[0,-113],[x,-143+Math.abs(x)*.46]],gold,5);
        blossom(c,x,-143+Math.abs(x)*.46,12,mint);
      }
    }],
    steps:['Escalier tournant. Marches de bois clair décalées autour d’un axe de laiton surmonté d’une boule.',c=>{
      beam(c,-5,-138,10,135,copper);disc(c,0,-141,11,gold);
      for(let i=0;i<8;i++)beam(c,-36+42*Math.sin(i*.8),-123+15*i,72,14,tan);
    }],
    books:['Rayon des atlas. Haut buffet en bois rouge à trois niveaux de livres dorés sur tranche.',c=>shelves(c,-80,-144,160,141,cherry)],
    globe:['Globe de lecture. Océan bleu et continents turquoise, méridien de laiton penché sur un socle de noyer.',c=>{
      disc(c,0,-82,57,blue);star(c,-19,-96,31,6,mint);star(c,24,-65,22,4,mint);
      at(c,0,-82,()=>{c.rotate(.48);oval(c,0,0,37,65,null,gold,6);});
      beam(c,-53,-20,106,17,walnut);
    }],
    bottle:['Bouteille à la mer. Grand flacon bleu-vert à bouchon de liège et petit rouleau crème ficelé à l’intérieur.',c=>{
      beam(c,-19,-142,38,53,pine,mint);disc(c,0,-61,56,pine,mint,4);
      rect(c,-22,-152,44,17,copper);paper(c,-22,-97,44,69);rect(c,-24,-71,48,8,ruby);
    }],
    compass:['Boussole de poche. Grand anneau doré, cadran nocturne et double aiguille rouge et ivoire.',c=>{
      disc(c,0,-131,18,null,gold,6);disc(c,0,-65,61,ink,gold,6);
      poly(c,[[-5,-62],[34,-111],[10,-57]],ruby);poly(c,[[-5,-62],[-34,-22],[10,-57]],cream);
    }],
    quill:['Plume dorée. Grande plume inclinée à barbes fendues sur une feuille ivoire aux bords enroulés.',c=>{
      paper(c,-79,-88,102,79);poly(c,[[-33,-39],[7,-116],[71,-147],[64,-105],[40,-84],[48,-78]],gold);
      line(c,[[-46,-19],[56,-126]],walnut,4);
    }],
    scroll:['Carte de navigation. Parchemin écru entre deux rouleaux, tracé bleu coudé terminé par une croix rouge.',c=>{
      floor(c,-72,-102,144,96,cream);for(const d of sides)beam(c,d*69-8,-117,16,112,tan);
      line(c,[[-43,-31],[-22,-73],[0,-55],[39,-76]],blue,6);
      for(const d of sides)line(c,[[39-12*d,-88],[39+12*d,-64]],ruby,6);
    }],
    ink:['Encrier violet. Flacon à épaules larges, bague cuivrée au col et reflet oblique lilas.',c=>{
      beam(c,-67,-97,134,94,ink);glass(c,-48,-81,96,55,ink,violet);
      beam(c,-38,-116,76,19,copper);beam(c,-48,-134,96,20,pine);
    }],
    chest:['Coffre des explorateurs. Bois blond, deux loquets dorés et poignée en fer forgé.',c=>caseBox(c,tan)],
    atlas:['Atlas ouvert. Deux cartes bleu pâle ponctuées d’îles vertes sur une grande reliure de cuir.',c=>{
      beam(c,-83,-112,166,107,walnut);for(const x of [-74,3]){floor(c,x,-108,71,94,cyan);star(c,x+34,-64,28,5,pine);}
    }],
    pass:['Séparation des rayons. Étoile des vents sur la rampe dorée, retirée en position ouverte.',(c,open)=>screen(c,library,open,p=>star(p,0,0,27,8,gold))]
  },
  [school]:{
    stop:['Arrêt du bus scolaire. Abribus à toiture violette en pointe, parois vitrées, banc de bois, horaires sous cadre et lampion rose accroché à droite.',c=>{
      glass(c,-73,-109,146,101,'#403056','#8a81b2');
      for(const d of sides)beam(c,d*72-6,-109,12,107,navy);
      poly(c,[[-89,-101],[-42,-125],[0,-148],[42,-125],[89,-101]],violet,ink,4);
      beam(c,-84,-110,168,13,navy,pink);paper(c,-49,-94,56,48);
      beam(c,-61,-44,122,16,tan);line(c,[[47,-99],[47,-85]],ink,4);
      hazardLight(c,47,-73,pink,12);
    }],
    bus:['Car de l’académie. Autocar bordeaux à toit d’ivoire, cinq baies bleu nuit, pare-brise en biais et grandes roues cerclées de cuivre.',c=>{
      poly(c,[[-84,-23],[-84,-107],[55,-107],[81,-71],[86,-23]],cherry);
      beam(c,-83,-111,143,12,cream);for(let i=0;i<5;i++)glass(c,-78+22*i,-94,19,38,navy,blue);
      poly(c,[[37,-95],[58,-95],[77,-57],[37,-57]],blue);
      rect(c,-81,-48,164,9,gold);for(const d of sides)wheel(c,d*49,-24,20,copper);
      hazardLight(c,74,-32,cream,6);
    }],
    tower:['Tour de l’académie. Pierre mauve à trois lancettes dorées, grand toit très effilé et lucarne ronde.',c=>{
      stone(c,-56,-94,112,92,ink,'#674665');poly(c,[[-69,-91],[0,-152],[69,-91]],violet);
      for(const x of [-34,0,34])slit(c,x,-16,26,66,gold);disc(c,0,-115,12,pink);
    }],
    tree:['Arbre tors. Tronc pourpre fendu et branches nues en zigzag, quelques fleurs roses suspendues à la cime.',c=>{
      poly(c,[[-45,-2],[-7,-68],[-22,-143],[13,-106],[24,-38],[47,-2]],walnut);
      for(const d of sides){
        line(c,[[0,-45],[57*d,-80],[46*d,-119],[67*d,-141]],ink,9);
        blossom(c,64*d,-133,16,pink);
      }
    }],
    gatehouse:['Porche de l’académie. Deux tours de brique, portails noirs à barreaux et fronton violet portant une rose.',c=>{
      for(const d of sides)stone(c,d*61-20,-121,40,118,ink,cherry);
      for(let x=-32;x<36;x+=16)slit(c,x,-7,11,101,navy);
      poly(c,[[-81,-110],[0,-150],[81,-110]],violet);blossom(c,0,-124,15,pink);
    }],
    bench:['Banc de la brume. Double latte en bois sombre sous une main courante et deux pieds en fer.',c=>{
      for(const x of [-58,45])beam(c,x,-106,13,102,ink);
      for(const y of [-109,-84,-52])beam(c,-82,y,164,21,walnut,tan);
    }],
    fern:['Fougère de nuit. Grandes feuilles vert-de-gris dans un vase violacé à rebord clair.',c=>plant(c,0,0,1,violet)],
    bell:['Dernière cloche. Cloche d’argent sur socle bordeaux, bouton de bronze et battant sombre.',c=>{
      beam(c,-63,-23,126,17,cherry);chime(c,0,-17,1.22,zinc);
    }],
    pond:['Bassin de lune. Étendue ovale violette bordée de pierre, nénuphars turquoise et grande fleur claire.',c=>{
      oval(c,0,-55,83,47,navy,violet,8);
      for(const x of [-43,17,48])oval(c,x,-52+x%19,23,11,pine,mint);
      blossom(c,18,-64,19,pink);
    }],
    satchel:['Cartable oublié. Corps bordeaux et grand rabat aux deux languettes de cuir brun.',c=>caseBox(c,cherry)],
    rose:['Rosier écarlate. Trois fleurs rouge sombre à cœur doré au-dessus de la grille du parc.',c=>{
      for(const x of [-47,0,47]){beam(c,x-4,-105,8,102,pine);blossom(c,x,-99+Math.abs(x)/2,33,ruby);}
      beam(c,-81,-40,162,20,navy);
    }],
    pole:['Poteau de ligne. Plaque ronde violette aux trois points blancs et panneau directionnel crème.',c=>{
      beam(c,-10,-110,20,106);disc(c,0,-111,39,violet);studs(c,-23,-111,46,3,cream,6);
      poly(c,[[-65,-64],[40,-64],[70,-46],[40,-28],[-65,-28]],cream);
    }],
    kite:['Cerf-volant de la colline. Losange rose à armature de bois et queue nouée de rubans violets.',c=>{
      star(c,0,-92,59,4,pink,.68);line(c,[[0,-147],[0,-42],[46,-17],[12,-5]],walnut,5);
      line(c,[[-55,-92],[55,-92]],walnut,4);star(c,39,-18,15,4,violet);
    }],
    pass:['Porte de l’académie. Rose écarlate sur clôture mauve, retirée lorsque les lisses se relèvent.',(c,open)=>screen(c,school,open,p=>blossom(p,0,0,26,ruby))]
  },
  [asylum]:{
    nave:['Nef du Monde des morts. Quatre ogives de métal rouillé emboîtées dans le noir, seuil à trois degrés, chaînes tombantes et fente de lumière bleue au fond.',c=>{
      for(let i=0;i<4;i++){
        const w=83-17*i;
        poly(c,[[-w,-9],[-w,-w-21],[0,-w-69],[w,-w-21],[w,-9]],'#0b1020',i%2?'#663c38':copper,7);
      }
      chain(c,-63,-108,8,7);chain(c,63,-108,8,7);
      glow(c,0,-58,54,'#2fbfcda6');star(c,0,-58,31,4,cyan,.22);
      stairs(c,-38,-23,76,3,walnut,copper);
    }],
    organ:['Orgue de fer. Sept tuyaux d’acier groupés en pointe, embouchures de cuivre, clavier de pierre sous un capot riveté.',c=>{
      for(let i=-3;i<=3;i++){
        const x=i*21,y=-144+Math.abs(i)*16;
        beam(c,x-9,y,18,-y-21,steel,copper);oval(c,x,y,10,5,black,gold);
      }
      beam(c,-81,-48,162,43,walnut,copper);for(let x=-62;x<64;x+=13)rect(c,x,-38,9,21,cream);
    }],
    chain:['Treuil du chœur. Grosse roue dentée de cuivre et chaîne à longs maillons entre deux montants à la base rayée.',c=>{
      for(const d of sides)beam(c,d*62-10,-131,20,127,walnut);
      gear(c,0,-104,46,copper);chain(c,0,-105,6,11,zinc);slashes(c,-78,-17,156,copper);
    }],
    crypt:['Crypte murée. Blocs anthracite, porte en ogive bleue sombre et lourde chaîne cuivrée en travers.',c=>{
      stone(c,-77,-121,154,119,ink,'#493241');slit(c,0,-8,81,104,navy,copper);
      at(c,67,-73,()=>{c.rotate(1.48);chain(c,0,0,12,8);});
    }],
    bell:['Grand bourdon. Bronze sombre sous un beffroi à croisillons, battant très clair et double pilier.',c=>{
      for(const x of [-71,52])beam(c,x,-138,19,136,walnut);
      brace(c,-85,-147,170,28,copper);chime(c,0,-7,1.08,copper);
    }],
    pool:['Bassin des échos. Deux anneaux de bronze cerclent une eau bleu nuit aux ondes turquoise concentriques.',c=>{
      oval(c,0,-58,81,48,navy,copper,8);oval(c,0,-62,68,35,null,tan,4);
      for(const r of [12,26,41])oval(c,0,-62,r,r*.49,null,cyan,3);
    }],
    forge:['Forge latérale. Gueule orangée derrière des barreaux de fer et haute cheminée de maçonnerie noire.',c=>{
      stone(c,-40,-143,80,74,black,'#614541');beam(c,-78,-94,156,91,walnut,copper);
      rect(c,-58,-77,116,53,amber);for(let x=-46;x<50;x+=23)rect(c,x,-79,8,57,ink);
    }],
    flame:['Brasier bleu. Flamme turquoise à trois langues au-dessus d’une vasque de métal rouille sur pied.',c=>{
      beam(c,-18,-71,36,68,walnut);oval(c,0,-79,73,21,copper,ink);
      poly(c,[[-31,-76],[-59,-130],[-15,-106],[0,-152],[27,-107],[53,-125],[24,-77]],cyan);
      glow(c,0,-108,55,'#56eefa8a');
    }],
    pillar:['Pile brisée. Deux tronçons de pilier ferré à arête irrégulière sur une assise de cuivre.',c=>{
      poly(c,[[-49,-24],[-49,-117],[-23,-143],[13,-105],[51,-133],[51,-24]],steel);
      for(const y of [-83,-27])beam(c,-64,y,128,22,walnut,copper);
    }],
    wheel:['Roue de chaîne. Grande roue à dents cuivrées et moyeu bleu froid sur socle noir.',c=>{
      beam(c,-75,-23,150,18,black);gear(c,0,-73,66);hazardLight(c,0,-73,cyan,10);
    }],
    altar:['Autel de fonte. Table sombre à double gradin et cinq flammes courtes au-dessus de chandelles blanches.',c=>{
      stairs(c,-67,-61,134,3,walnut,copper);
      for(let x=-52;x<54;x+=26){rect(c,x-4,-105,8,44,cream);hazardLight(c,x,-109,amber,7);}
    }],
    cage:['Cage suspendue. Barreaux de cuivre sous un anneau de fer, deux montants sombres et fond bleu nuit.',c=>{
      disc(c,0,-129,17,null,zinc,5);beam(c,-63,-117,126,104,navy);
      for(let x=-53;x<=53;x+=21)rect(c,x,-115,6,100,copper);
      beam(c,-72,-23,144,16,walnut);
    }],
    seal:['Sceau de résonance. Étoile à huit branches en cuivre enchâssée dans un disque de pierre noire.',c=>{
      disc(c,0,-73,67,navy,copper,7);star(c,0,-73,56,8,copper);disc(c,0,-73,14,cyan);
    }],
    pass:['Verrou de la nef. Rouage de cuivre entre deux poutres basses, retiré lorsque les poutres pivotent.',(c,open)=>screen(c,asylum,open,p=>gear(p,0,0,24))]
  },
  [city]:{
    church:['Église abandonnée. Fronton de briques rongées entre deux clochetons inégaux, rosace au verre vert brisé, porte en ogive barrée de planches.',c=>{
      stone(c,-70,-107,140,105,'#35253b','#783d46');
      poly(c,[[-81,-105],[0,-151],[81,-105]],'#532d3d',ink,4);
      for(const d of sides)slit(c,69*d,-6,25,127+d*15,navy);
      disc(c,0,-104,28,ink,steel,4);star(c,0,-104,25,8,mint,.61);disc(c,0,-104,8,navy);
      slit(c,0,-5,51,63,black);
      for(const d of sides)line(c,[[-31,-28+d*9],[32,-28-d*9]],tan,7);
      glow(c,0,-101,42,'#55f9a35a');
    }],
    fire:['Escalier de secours. Façade de brique, baies occultées et deux volées métalliques en Z entre les balcons.',c=>{
      stone(c,-77,-141,154,137,ink,cherry);
      for(const x of [-62,21])for(const y of [-126,-71])glass(c,x,y,39,41,black,steel);
      line(c,[[-60,-129],[56,-78],[-57,-22]],navy,14);
      line(c,[[-60,-129],[56,-78],[-57,-22]],zinc,4);
      for(const y of [-90,-30])brace(c,-82,y,164,18);
    }],
    tank:['Citerne surélevée. Cuve cerclée de rouille et toit de zinc sur croisillons, filet de fuite vert pâle à droite.',c=>{
      brace(c,-54,-55,108,49);beam(c,-67,-122,134,72,walnut,tan);
      for(let x=-55;x<66;x+=14)rect(c,x,-116,6,66,copper);
      for(const y of [-112,-73])beam(c,-71,y,142,13,steel);
      poly(c,[[-78,-125],[0,-149],[78,-125]],steel);line(c,[[55,-66],[77,-60],[77,-17]],mint,4);
    }],
    shop:['Boutique condamnée. Devanture sombre, enseigne fendue et vitrine masquée par deux lattes diagonales.',c=>{
      stone(c,-78,-128,156,125,ink,'#5d3441');glass(c,-64,-88,128,77,black,pine);
      for(const d of sides)line(c,[[-62,-48+29*d],[65,-48-29*d]],walnut,13);
      beam(c,-87,-132,174,27,cherry);
    }],
    garage:['Rideau de l’entrepôt. Lames gris bleu entre piliers de brique, feu rouge et seuil peint en jaune sale.',c=>{
      stone(c,-83,-131,166,124,ink,cherry);grille(c,-64,-106,128,92,steel,8);
      slashes(c,-72,-17,144,tan);hazardLight(c,0,-118,ruby);
    }],
    vent:['Bouche de ventilation. Conduite en équerre au-dessus d’un carter métallique rainuré.',c=>{
      line(c,[[47,-118],[-19,-118],[-19,-63]],steel,38);
      beam(c,-70,-84,140,77);grille(c,-62,-71,124,52);
    }],
    grate:['Égout de la ruelle. Grille de fonte à large cadre et mince reflet vert entre les barreaux.',c=>{
      beam(c,-81,-104,162,94,ink);grille(c,-72,-91,144,70,steel,6);rect(c,-59,-61,98,4,mint);
    }],
    bin:['Benne de la ruelle. Caisson vert sombre sur roues, couvercle nervuré incliné et poignée de métal.',c=>{
      for(const d of sides)wheel(c,47*d,-14,12);
      beam(c,-70,-109,140,84,pine);beam(c,-84,-116,168,21,navy);
      beam(c,-31,-77,62,12);
    }],
    lamp:['Lampadaire de rue. Réverbère à lanterne ambrée sur haute tige noire et base large.',c=>{
      beam(c,-10,-106,20,99,navy);beam(c,-42,-19,84,17,steel);
      glass(c,-34,-128,68,47,amber,cream);poly(c,[[-47,-128],[0,-151],[47,-128]],ink);
      glow(c,0,-99,70,'#ffc84483');
    }],
    sign:['Néon défaillant. Flèche rouge brisée sur un panneau bleu nuit, fils détachés et lueur rose.',c=>{
      beam(c,-77,-126,154,91,navy);line(c,[[-64,-84],[-23,-84]],ruby,9);
      line(c,[[-3,-84],[57,-84],[27,-105]],pink,8);line(c,[[57,-84],[27,-63]],ruby,8);
      line(c,[[-42,-34],[-28,-17],[-42,-5]],ink,6);
    }],
    stairs:['Marches du sous-sol. Six degrés en béton gris et garde-corps rouge sombre à droite.',c=>{
      stairs(c,-57,-111,114,6);line(c,[[51,-106],[54,-138],[79,-49],[79,-12]],cherry,10);
    }],
    cloth:['Auvent écarlate. Toile rouge en lambeaux suspendue entre deux piquets, pointes de longueurs inégales.',c=>{
      for(const x of [-77,63])beam(c,x,-134,14,128,ink);
      poly(c,[[-78,-123],[78,-123],[55,-36],[20,-73],[-5,-19],[-26,-59],[-56,-22]],cherry);
      line(c,[[-71,-108],[-8,-86],[66,-111]],ruby,5);
    }],
    tyres:['Pneus abandonnés. Deux roues de tailles différentes aux jantes rouillées, posées l’une contre l’autre.',c=>{
      wheel(c,-28,-81,55,copper);wheel(c,36,-48,46,steel);
    }],
    pass:['Barrage de la ruelle. Grille de métal sombre à lumière verte, dégagée à la levée des bras.',(c,open)=>screen(c,city,open,p=>hazardLight(p,0,0,mint,16))]
  },
  [castle]:{
    shop:['Atelier des inventions. Halle corail aux deux cheminées recourbées, toit d’azur et horlogerie à trois roues entre des piliers dorés. Hublots de couleurs dépareillées.',c=>{
      for(const d of sides)line(c,[[45*d,-92],[50*d,-136],[75*d,-144]],gold,12);
      beam(c,-79,-102,158,99,'#be4361',cream);
      poly(c,[[-89,-96],[-50,-113],[6,-148],[46,-111],[89,-96]],blue,ink,4);
      for(const d of sides)beam(c,70*d-6,-90,12,86,gold,white);
      disc(c,0,-53,48,navy);gear(c,-12,-56,31,gold);gear(c,26,-32,17,cyan);gear(c,26,-73,12,pink);
      for(const d of sides)disc(c,d*44,-110,9,d<0?cyan:pink);
    }],
    sub:['Submersible jaune. Coque bombée à trois hublots bleus, périscope coudé rouge, hélice orange et deux patins gris.',c=>{
      line(c,[[-5,-84],[-5,-123],[27,-123]],ruby,14);
      for(const d of sides)beam(c,d*42-13,-31,26,28);
      oval(c,0,-62,75,47,gold,ink,4);
      for(const x of [-43,0,43])disc(c,x,-62,16,blue,cream,4);
      for(const d of sides)oval(c,-80,-62+d*18,7,17,amber,ink);
    }],
    rocket:['Fusée du rempart. Fuselage ivoire de forme fuselée, ailerons bleus, hublot rond et pointe rouge.',c=>{
      poly(c,[[-72,-6],[-37,-89],[37,-89],[72,-6],[0,-43]],blue);
      poly(c,[[-21,-15],[-38,-82],[0,-154],[38,-82],[21,-15]],cream);
      poly(c,[[-22,-114],[0,-154],[22,-114]],ruby);
      disc(c,0,-78,21,cyan,blue,5);slashes(c,-27,-38,54,amber);
    }],
    turret:['Tour penchée. Tourelle de brique orange inclinée, deux fenêtres en ogive et toit turquoise à fanion.',c=>{
      at(c,0,-77,()=>{
        c.rotate(.18);stone(c,-48,-19,96,88,copper,tan);
        poly(c,[[-65,-19],[0,-65],[65,-19]],cyan);for(const x of [-22,22])slit(c,x,45,24,51,blue);
      });
      flag(c,10,-104,ruby);
    }],
    glass:['Dôme des prismes. Verrière bleue à quatre côtes de laiton sur assise rose et lentille jaune centrale.',c=>{
      disc(c,0,-70,70,blue,gold,4);
      for(const r of [22,44])oval(c,0,-70,r,68,null,cyan,4);
      beam(c,-84,-35,168,31,cherry);disc(c,0,-56,21,gold);
    }],
    bell:['Cloche des essais. Pavillon orange suspendu sur un grand arceau de cuivre, base bleue.',c=>{
      line(c,[[-61,-20],[-61,-113],[0,-141],[61,-113],[61,-20]],copper,15);
      chime(c,0,-26,1,amber);beam(c,-79,-21,158,16,blue);
    }],
    coil:['Bobine d’impulsion. Quatre anneaux dorés autour d’un axe bleu, sommet en boule turquoise.',c=>{
      beam(c,-21,-113,42,99,blue);
      for(let y=-93;y<-17;y+=22)oval(c,0,y,64,13,null,gold,7);
      disc(c,0,-120,26,cyan);beam(c,-69,-21,138,17,cherry);
    }],
    wheel:['Pignon de rechange. Couronne en métal doré, trois rayons croisés et gros noyau framboise.',c=>{
      gear(c,0,-70,68,gold);disc(c,0,-70,18,ruby);
    }],
    box:['Mallette des gadgets. Boîtier bleu à large rabat, fermoirs d’or et trois diodes roses en façade.',c=>{
      caseBox(c,blue);studs(c,-22,-36,44,3,pink,6);
    }],
    arm:['Pince d’atelier. Deux segments de cuivre et articulation ronde, pince double au-dessus d’un socle rouge.',c=>{
      beam(c,-79,-31,158,26,ruby);line(c,[[-43,-32],[-62,-111],[33,-121],[54,-74]],gold,17);
      gear(c,-61,-111,22);for(const d of sides)line(c,[[54,-74],[54+d*24,-49],[54+d*12,-39]],steel,8);
    }],
    glider:['Planeur pliant. Deux ailes triangulaires d’azur et de rose, fuselage d’or et hublot turquoise.',c=>{
      for(const d of sides)poly(c,[[0,-129],[84*d,-38],[18*d,-57],[0,-11]],d<0?pink:blue);
      oval(c,0,-74,15,67,gold,ink);disc(c,0,-93,13,cyan);
    }],
    lamp:['Lampe à signaux. Trois globes rouge, jaune et vert sur montants de cuivre à hauteurs variables.',c=>{
      for(const [x,y,t] of [[-52,-91,ruby],[0,-121,gold],[52,-81,mint]]){
        beam(c,x-5,y,10,-y-8,copper);hazardLight(c,x,y,t,16);
      }
      beam(c,-79,-18,158,15,blue);
    }],
    dial:['Cadran des tours. Aiguilles rouges sur grand disque jaune, couronne crantée orange et douze petits repères.',c=>{
      gear(c,0,-72,74,amber);clock(c,0,-72,52,gold);
    }],
    pass:['Barrière des essais. Engrenage turquoise devant les bras corail joints. Retirer la roue et lever les bras.',(c,open)=>screen(c,castle,open,p=>gear(p,0,0,24,cyan))]
  }
};

function prop(c,d,b,time,{player}={}) {
  if(b.id.startsWith('outer-'))return;
  const base=b.y+FOOT+b.h/2;
  const height=b.id==='pass' ? .83 : Math.min((b.h+45)/148,(base-2)/164,Math.max((b.h+7)/148,b.w/125));
  c.save();
  c.translate(b.x,base);c.scale(b.w/180,height);c.lineJoin='round';
  if(player&&player.y+FOOT<base&&player.y+FOOT>base-height*159&&Math.abs(player.x-b.x)<b.w/2+14)c.globalAlpha*=.45;
  oval(c,0,-3,88,14,'#03071f67');
  pieces[d.universe][b.id][1](c,b.opened);
  c.restore();
}
function air(c,room,layout,time,{reducedMotion=false}={}) {
  const t=reducedMotion?0:time,world=room.universe;
  c.save();
  c.globalAlpha*=.64;
  for(let i=0;i<37;i++){
    const cycle=(i*67%103/103+t*.12)%1;
    const x=35+(i*431)%1725+Math.sin(cycle*TAU)*21;
    const y=96+(i*274)%951-cycle*80;
    const r=(2+i%4)*Math.abs(Math.sin(cycle*Math.PI));
    switch(world){
      case hotel:star(c,x,y,2*r,4,gold,.42,null);break;
      case agency:rect(c,x,y,2*r,3,pink);break;
      case campus:oval(c,x,y,1.3*r,r,cream);break;
      case station:rect(c,x,y,r,r,white);break;
      case college:rect(c,x,y,3,r,mint);break;
      case library:star(c,x,y,r,6,gold,.52,null);break;
      case school:oval(c,x,y,r*15,r*3,'#e1bdff5a');break;
      case asylum:line(c,[[x,y],[x+r,y-2*r]],amber);break;
      case city:line(c,[[x,y+cycle*240],[x-r,y+cycle*240+5*r]],'#9cdef288');break;
      case castle:disc(c,x,y,r,'#ffffff2e',cyan,1);break;
    }
  }
  c.restore();
}
const briefs={
  [hotel]:'Deux escaliers bordés de galons dorés plongent dans le hall. Le tapis de losanges passe entre le comptoir aux clefs, l’ascenseur et la baie écarlate sur la ville.',
  [agency]:'Les dossiers encombrent le parcours en S du guichet des contrats. Une porte dans les archives dessert la ligne des bureaux derrière le téléphone rose.',
  [campus]:'Les racines soulèvent la cour en éventail entre la tour de l’horloge et la serre. Deux petites traversées du ruisseau desservent les chemins du parc.',
  [station]:'La toise oblique et le standard couvert de dossiers encadrent la cloche à conviction. Des traces de pas relient les deux salles rectangulaires aux guichets du commissariat.',
  [college]:'Un couloir aux dalles de céramique longe les tiroirs métalliques clos de la morgue. Les reflets verts du moniteur indiquent la bifurcation vers le chariot vide.',
  [library]:'Une rose des vents marque le centre de la rotonde. Trois tapis assortis aux reliures mènent du parquet circulaire aux rayons de minuit, des aventures et des sortilèges.',
  [school]:'La route tourne en boucle au pied des tours mauves de l’académie. Depuis l’abribus à lanterne, le passage blanc mène aux sentiers de l’étang dans la brume.',
  [asylum]:'Les tribunes de fonte et les chapelles suspendues encadrent la nef creusée dans quatre arcs de rouille. Des reflets turquoise marquent le franchissement vers le chœur.',
  [city]:'Des cours étroites reliées par des passages en chicane isolent le quai et les entrepôts de briques. La rosace de l’église laisse une traînée verte sur le bitume mouillé.',
  [castle]:'Deux circuits bleus en forme de pignons encadrent l’atelier corail. Le rempart en dents de scie rejoint la fusée à l’est et le submersible jaune à l’ouest.'
};
export default Object.fromEntries([...plans].map(([key,plan])=>[key,{
  plan,ground,prop,air,brief:briefs[key],
  sprites:Object.fromEntries(Object.entries(pieces[key]).map(([id,[text]])=>[id,text]))
}]));
