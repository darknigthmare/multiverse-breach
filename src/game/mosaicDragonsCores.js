// Nine hand-drawn quarters. All paths refer to actor centres, including the
// crossings that lead to the perimeter. The art plane is offset to the feet.
import { path, block, run, site } from './mosaicStreetPlans.js';
import { STREET_ROUTES } from './mosaicStreetRoutes.js';
import { MOSAIC_PERSON_FOOT_OFFSET as FOOT } from './mosaicCityRuntime.js';
import { drawBiomeGround } from './mosaicBiomeGround.js';
import { TAU, ink, cream, gold, rect, line, poly, oval, glow, at, floor, stone } from './mosaicFacadeBrushes.js';

const CELLS='Cells at Work!', HOTEL='Chainsaw Man', TUNNEL='Dandadan';
const DEPOT='Death Note', KITCHEN='Dungeon Meshi', CITY='One Punch Man';
const OFFICE='Psycho-Pass', AIRSHIP='Yu-Gi-Oh', HALL='Parasyte';
const gate=(x,y,w)=>block('pass','gate',x,y,w,42);
const high=(id,x,y,w,h)=>block(id,'tower',x,y,w,h);
const low=(id,x,y,w,h)=>block(id,'stacks',x,y,w,h);
const pit=(id,x,y,w,h)=>block(id,'plinth',x,y,w,h);
function course(world,lane,...indices) {
  return run(...STREET_ROUTES[world].slice(3),...indices.map(i=>lane[i]));
}

function marrow() {
  // The crossing has an outer venous return and two arterial branches.
  const canal=[[180,245],[355,99],[572,99],[688,215],[862,255],[1075,221],
    [1206,90],[1420,90],[1565,235],[1740,245]];
  return {
    flow:course(CELLS,canal,1,3,5,7,9),
    sites:[site('A',355,99,'Collecte du plasma','Plasma collection'),site('B',1740,812,'Tri de l’oxygène','Oxygen dispatch')],
    landmarks:[
      high('bladder',231,401,179,156),low('bubbles',462,420,121,174),
      high('pump',794,436,330,162),high('lab',1139,433,201,156),
      low('plates',1418,435,130,161),high('valve',1619,408,125,155),
      low('stack',211,622,150,89),low('gas',391,633,101,103),
      gate(1548,650,118),low('bags',1670,637,107,117),
      pit('pool',317,912,280,104),high('tank',680,916,145,111),
      low('packs',1092,929,152,100),pit('hollow',1401,911,232,133)
    ],
    paths:[
      path('wall',69,...canal),
      path('vein',67,[180,245],[78,347],[78,784],[136,842],[136,1040],[1740,1040],[1740,245]),
      path('joint',66,[355,99],[365,236],[365,500],[315,550],[78,550]),
      path('white',54,[572,99],[572,519],[483,552],[315,550]),
      path('artery',109,[572,519],[719,599],[822,760],[1064,819],[1256,778],[1548,778],[1740,812]),
      path('supply',71,[1075,221],[991,305],[991,561],[719,599]),
      path('exchange',83,[991,561],[1142,589],[1292,539],[1292,233],[1206,90]),
      path('oxygen',61,[1292,539],[1548,539],[1548,778]),
      path('loop',49,[1565,235],[1520,280],[1520,539],[1740,539]),
      path('influx',72,[483,552],[513,682],[675,790],[822,760],[1142,589]),
      path('divide',67,[78,784],[305,770],[513,682],[560,844],[560,1040]),
      path('home',57,[822,760],[818,922],[859,1040]),
      path('sink',58,[1256,778],[1218,849],[1218,1040]),
      path('return',62,[1548,778],[1588,911],[1588,1040])
    ]
  };
}

function eighth() {
  // Two rectangular galleries share a landing. Opposite staircases return
  // to the same carpet. Follow the runner into the recesses on each side.
  const corridor=[[180,245],[310,245],[310,110],[685,110],[685,245],[1099,245],
    [1099,147],[1428,147],[1428,245],[1740,245]];
  return {
    flow:course(HOTEL,corridor,1,3,4,6,8),
    sites:[site('A',180,245,'Palier du huitième','Eighth-floor landing'),site('B',1698,1040,'Escalier de secours','Emergency stairs')],
    landmarks:[
      high('down',217,423,162,183),gate(373,408,114),
      high('roomA',539,433,190,154),high('elevator',814,438,225,158),
      high('roomB',1093,431,190,154),high('up',1455,411,235,174),
      low('laundry',237,633,201,110),low('vase',736,637,80,108),
      low('roomService',1587,647,138,117),high('cabinet',282,905,237,104),
      low('sofa',689,914,184,102),low('cases',1143,919,204,82),
      high('machine',1453,922,130,119)
    ],
    paths:[
      path('bend',67,...corridor),
      path('west',65,[180,245],[76,245],[76,1040],[1740,1040],[1740,245]),
      path('shaft',64,[373,110],[373,784],[76,784]),
      path('wing',82,[76,550],[1740,550]),
      path('roomA',54,[673,110],[673,550]),
      path('roomB',54,[960,245],[960,550]),
      path('east',64,[1267,147],[1267,764],[1740,764]),
      path('steps',54,[1633,245],[1633,550]),
      path('lobby',86,[373,784],[523,784],[523,723],[941,723],[941,764],[1267,764]),
      path('alcove',55,[523,550],[523,1040]),
      path('luggage',60,[941,550],[941,723]),
      path('mirror',60,[941,764],[894,811],[894,1040]),
      path('roomC',54,[1267,764],[1315,812],[1315,1040]),
      path('roomD',54,[1469,550],[1469,764]),
      path('service',55,[1600,764],[1600,976],[1698,976],[1698,1040])
    ]
  };
}

function shono() {
  const mountain=[[180,245],[286,139],[469,139],[548,218],[743,218],[887,74],[1080,74],
    [1245,239],[1471,239],[1578,132],[1673,178],[1740,245]];
  return {
    flow:course(TUNNEL,mountain,1,3,5,7,9),
    sites:[site('A',286,139,'Talus du tunnel','Tunnel embankment'),site('B',1390,1040,'Allée du sanctuaire','Shrine path')],
    landmarks:[
      pit('ridge',214,416,164,170),high('shrine',504,414,188,132),
      high('portal',858,437,342,153),high('cedar',1162,434,162,159),
      high('torii',1462,410,191,167),high('pole',1654,441,72,139),
      low('arch',196,636,154,124),gate(338,649,112),low('drums',447,652,86,99),
      low('rail',1614,657,148,122),low('stone',306,920,149,134),pit('bank',622,927,218,101),
      low('cones',1142,934,211,89),high('lamp',1492,926,83,98)
    ],
    paths:[
      path('slope',67,...mountain),
      path('ring',57,[180,245],[65,360],[65,776],[155,866],[155,1040],[1740,1040],[1740,245]),
      path('opening',65,[286,139],[338,256],[338,776],[65,776]),
      path('offering',57,[65,551],[338,551],[548,551],[650,509],[650,279],[548,218]),
      path('mouth',107,[878,550],[857,729],[798,880],[798,1040]),
      path('climb',70,[548,551],[705,586],[878,550],[1048,574],[1289,541],[1289,283],[1245,239]),
      path('bend',54,[1080,74],[1058,262],[1058,574]),
      path('rope',56,[1289,541],[1591,541],[1591,221],[1578,132]),
      path('hermit',53,[1591,541],[1740,541]),
      path('road',85,[338,776],[531,824],[738,753],[857,729],[1057,799],[1303,799],[1458,753],[1740,812]),
      path('bell',57,[548,551],[531,824],[442,913],[442,1040]),
      path('lanterns',75,[1289,541],[1225,605],[1225,697],[1303,799],[1390,886],[1390,1040]),
      path('red',56,[1458,541],[1458,753],[1613,909],[1613,1040])
    ]
  };
}

function yellowBox() {
  const cranes=[[180,245],[339,87],[617,87],[617,204],[741,204],[741,104],[1153,104],
    [1293,244],[1507,244],[1635,116],[1740,221],[1740,245]];
  return {
    flow:course(DEPOT,cranes,1,3,5,7,9),
    sites:[site('A',180,245,'Quai des conteneurs','Container wharf'),site('B',1740,812,'Porte de déchargement','Loading bay')],
    landmarks:[
      high('crane',235,419,113,154),low('bins',469,447,182,144),
      high('shed',862,445,434,149),high('bay',1195,451,128,136),
      low('drums',1429,427,145,143),low('cargo',1636,411,118,173),
      low('truck',204,646,183,120),low('crate',430,654,102,96),
      gate(1543,645,129),low('post',1659,641,84,108),low('cage',225,926,162,112),
      low('dock',625,923,248,112),low('safe',1146,912,143,122),
      low('boxes',1439,911,161,113)
    ],
    paths:[
      path('jib',57,...cranes),
      path('service',63,[180,245],[72,353],[72,1040],[1740,1040],[1740,245]),
      path('rail',63,[339,87],[339,1040]),
      path('siding',61,[617,204],[604,277],[604,536],[477,566],[72,566]),
      path('entry',86,[604,536],[657,589],[1020,589],[1110,544],[1110,104]),
      path('shutter',60,[1110,544],[1314,544],[1314,244]),
      path('dock',66,[1314,544],[1543,544],[1543,812]),
      path('back',59,[1507,244],[1543,280],[1543,544],[1740,544]),
      path('transport',73,[72,758],[339,758],[536,758],[661,819],[1209,819],[1344,761],[1543,812],[1740,812]),
      path('turn',62,[536,758],[536,675],[657,589]),
      path('fork',58,[661,819],[789,691],[1020,691],[1020,589]),
      path('motor',87,[860,589],[860,1040]),
      path('barge',64,[1344,761],[1294,843],[1294,1040]),
      path('lift',52,[1543,812],[1627,896],[1627,1040])
    ]
  };
}

function cauldron() {
  // A stepped outer stair wraps around the pantry. The low door gives
  // a direct connection from the mushroom gallery to the cooking fire.
  const steps=[[180,245],[180,143],[409,143],[496,230],[665,230],[665,125],[858,125],[968,235],
    [1166,235],[1292,109],[1406,109],[1542,245],[1740,245]];
  return {
    flow:course(KITCHEN,steps,1,3,5,7,9),
    sites:[site('A',180,143,'Escalier des profondeurs','Stairs to the depths'),site('B',1740,812,'Garde-manger voûté','Vaulted pantry')],
    landmarks:[
      high('nest',219,422,146,153),high('arches',530,419,188,171),
      high('soup',820,438,216,153),high('archesB',1122,431,198,154),
      high('ruins',1419,422,141,168),high('fern',1640,435,92,139),
      low('wine',218,652,159,115),gate(357,641,108),
      low('knife',465,649,87,81),low('oven',1603,636,172,111),
      low('loaf',280,928,197,116),pit('well',688,913,122,115),
      low('meat',1100,935,137,112),high('cap',1456,907,162,94)
    ],
    paths:[
      path('stairs',63,...steps),
      path('descent',64,[180,245],[66,245],[66,810],[139,883],[139,1040],[1740,1040],[1740,245]),
      path('cellar',52,[180,245],[357,245],[357,773],[265,810],[66,810]),
      path('north',58,[665,230],[665,532],[536,562],[357,562],[66,562]),
      path('fire',80,[665,532],[752,601],[905,601],[984,522],[984,235]),
      path('spout',55,[984,522],[1060,563],[1283,563],[1283,281],[1166,235]),
      path('lantern',56,[1283,563],[1499,563],[1544,518],[1544,245]),
      path('pantry',52,[1499,563],[1740,563]),
      path('moat',69,[357,773],[537,773],[649,815],[826,728],[1002,811],[1228,811],[1369,734],[1459,734],[1578,812],[1740,812]),
      path('supper',69,[826,601],[826,728],[826,1040]),
      path('spice',51,[536,562],[537,773],[453,857],[453,1040]),
      path('plate',48,[1283,563],[1369,649],[1369,734]),
      path('mushrooms',61,[1228,811],[1282,865],[1282,1040]),
      path('fruit',54,[1578,812],[1634,868],[1634,1040])
    ]
  };
}

function cityA() {
  const avenue=[[180,245],[297,128],[470,128],[610,268],[798,268],[953,113],[1106,113],
    [1261,268],[1490,268],[1650,108],[1740,198],[1740,245]];
  return {
    flow:course(CITY,avenue,1,3,5,7,9),
    sites:[site('A',297,128,'Accès des secours','Emergency access'),site('B',1740,812,'Rocade des héros','Heroes’ bypass')],
    landmarks:[
      pit('hole',226,440,187,154),high('slab',467,420,163,168),
      high('heroes',817,430,330,160),high('hospital',1145,433,192,145),
      high('ruin',1454,439,180,156),low('stone',1653,453,91,128),
      low('van',213,664,188,96),low('bars',438,660,112,102),
      low('lift',1455,634,114,95),gate(1583,640,124),low('siren',1673,636,48,90),
      low('works',301,905,213,101),low('tank',669,927,123,110),
      pit('impact',1111,923,194,111),low('trees',1472,906,194,109)
    ],
    paths:[
      path('ring',89,...avenue),
      path('side',67,[180,245],[70,355],[70,755],[153,839],[153,1040],[1740,1040],[1740,245]),
      path('west',65,[297,128],[350,286],[350,781]),
      path('east',64,[1490,268],[1583,361],[1583,783]),
      path('relay',67,[610,268],[610,496],[543,563]),
      path('tower',66,[953,113],[1017,258],[1017,565]),
      path('ward',68,[1261,268],[1306,313],[1306,557]),
      path('passage',79,[70,563],[543,563],[682,592],[963,592],[1017,565],[1306,557],[1740,557]),
      path('splay',94,[543,563],[782,773],[1073,773],[1306,557]),
      path('trunk',112,[817,592],[817,1040]),
      path('main',79,[70,755],[350,781],[612,781],[817,735],[1073,773],[1313,811],[1583,783],[1740,812]),
      path('tools',55,[612,781],[531,862],[531,1040]),
      path('quake',70,[1313,811],[1313,1040]),
      path('park',60,[1583,783],[1659,859],[1659,1040])
    ]
  };
}

function sibyl() {
  // A staggered two-level ring of offices linked by oblique light bridges.
  const beams=[[180,245],[358,245],[465,138],[690,138],[804,252],[1006,252],
    [1149,109],[1428,109],[1559,240],[1740,245]];
  return {
    flow:course(OFFICE,beams,1,3,5,7,9),
    sites:[site('A',465,138,'Contrôle des habilitations','Clearance desk'),site('B',1740,812,'Portique de sortie','Exit scanner')],
    landmarks:[
      high('blocks',235,426,151,154),high('glass',522,430,185,148),
      high('display',878,440,231,173),high('sensors',1172,433,206,153),
      gate(1356,415,118),high('city',1499,415,151,154),
      low('eyes',1663,421,64,158),low('desk',232,657,183,124),
      low('slate',462,663,96,91),low('monitor',1598,671,153,149),
      pit('drop',310,916,203,125),low('chair',669,915,130,131),
      low('drones',1103,931,178,98),low('lock',1475,916,128,95)
    ],
    paths:[
      path('scanners',63,...beams),
      path('circuit',62,[180,245],[71,354],[71,820],[160,909],[160,1040],[1740,1040],[1740,245]),
      path('clearance',60,[358,245],[371,291],[371,538],[311,557],[71,557]),
      path('hall',78,[311,557],[618,557],[707,494],[707,155],[690,138]),
      path('brace',65,[618,557],[771,612],[995,612],[1040,567],[1040,218]),
      path('lock',63,[1040,567],[1356,567],[1356,109]),
      path('right',59,[1356,567],[1740,567]),
      path('ocular',54,[1559,240],[1611,292],[1611,567]),
      path('inspect',67,[71,820],[355,820],[355,538]),
      path('investigate',84,[355,820],[515,758],[793,758],[905,834],[1156,834],[1356,776],[1490,776],[1740,812]),
      path('desk',62,[618,557],[572,639],[572,864],[496,940],[496,1040]),
      path('holo',71,[771,612],[771,721],[793,758],[850,882],[850,1040]),
      path('sync',54,[995,612],[995,716],[1156,834]),
      path('control',63,[1356,567],[1356,776],[1257,875],[1257,1040]),
      path('roof',54,[1490,776],[1615,901],[1615,1040])
    ]
  };
}

function battleCity() {
  const bow=[[180,245],[296,129],[472,129],[596,197],[816,197],[933,80],
    [1103,80],[1235,212],[1466,212],[1580,98],[1740,245]];
  return {
    flow:course(AIRSHIP,bow,1,3,5,7,9),
    sites:[site('A',180,245,'Nez du dirigeable','Airship nose'),site('B',1740,812,'Ligne des turbines','Turbine line')],
    landmarks:[
      high('radar',215,424,136,157),high('pod',450,437,210,157),
      high('helm',825,431,382,163),high('podB',1167,435,163,159),
      high('radarB',1411,420,163,162),low('fan',1624,400,128,156),
      low('wing',212,622,115,91),gate(337,632,113),low('cards',456,653,112,94),
      low('booth',1589,642,189,129),pit('hull',298,924,243,108),
      low('packs',728,940,112,84),low('plate',1118,911,205,108),
      high('tail',1432,912,135,105)
    ],
    paths:[
      path('deck',68,...bow),
      path('bow',67,[180,245],[62,363],[62,730],[127,795],[127,1040],[1740,1040],[1740,245]),
      path('nose',55,[296,129],[308,280],[308,542],[62,542]),
      path('duel',79,[308,542],[596,542],[693,595],[954,595],[1064,542],[1740,542]),
      path('pod',59,[596,197],[596,542]),
      path('bridge',58,[1103,80],[1064,248],[1064,542]),
      path('east',54,[1235,212],[1298,275],[1298,542]),
      path('air',54,[1466,212],[1534,280],[1534,542]),
      path('gate',70,[337,542],[337,782],[127,795]),
      path('field',88,[337,782],[585,782],[693,822],[954,822],[1079,782],[1461,782],[1740,812]),
      path('blue',76,[693,595],[693,822],[526,965],[526,1040]),
      path('red',76,[954,595],[954,822],[921,888],[921,1040]),
      path('access',57,[1298,542],[1196,644],[1196,782],[1295,881],[1295,1040]),
      path('aft',53,[1461,542],[1461,782],[1600,921],[1600,1040])
    ]
  };
}

function council() {
  const square=[[180,245],[277,148],[558,148],[700,250],[865,250],[1013,102],
    [1141,102],[1246,207],[1369,207],[1496,80],[1657,162],[1740,245]];
  return {
    flow:course(HALL,square,1,3,5,7,9),
    sites:[site('A',277,148,'Archives de la mairie','City hall archives'),site('B',1740,812,'Annexe évacuée','Evacuated annex')],
    landmarks:[
      high('archive',225,426,149,139),high('block',487,429,168,152),
      high('mayor',863,438,355,146),high('balcony',1182,436,178,161),
      high('roots',1465,432,162,165),high('bloom',1655,416,99,160),
      low('flag',220,623,110,85),low('auto',438,653,180,118),
      gate(1580,637,107),low('posts',1681,639,78,101),low('stone',281,923,156,132),
      pit('crack',699,916,144,123),low('garden',1104,918,166,109),
      high('vines',1442,917,160,119)
    ],
    paths:[
      path('square',62,...square),
      path('wall',58,[180,245],[62,363],[62,870],[148,956],[148,1040],[1740,1040],[1740,245]),
      path('archives',58,[277,148],[361,232],[361,548]),
      path('cars',68,[62,548],[559,548],[644,491],[644,209]),
      path('council',84,[559,548],[723,604],[954,604],[1066,553],[1066,102]),
      path('east',57,[1066,553],[1320,553],[1320,207]),
      path('mutations',58,[1320,553],[1580,553],[1580,258],[1657,162]),
      path('crisis',58,[1580,553],[1740,553]),
      path('checkpoint',64,[1580,553],[1580,800],[1740,812]),
      path('refuge',72,[62,773],[301,773],[548,827],[726,750],[993,750],[1155,823],[1324,732],[1580,800]),
      path('portico',72,[856,604],[856,744],[896,802],[846,929],[846,1040]),
      path('west',55,[301,548],[301,773],[475,917],[475,1040]),
      path('parking',57,[723,604],[726,750],[560,873],[560,1040]),
      path('vines',65,[1320,553],[1324,732],[1248,918],[1248,1040]),
      path('growth',55,[1580,800],[1620,869],[1620,1040])
    ]
  };
}

// Substrate, joint, raised edge, paving, road lip, highlight and signal.
const palette={
  [CELLS]:['#984260','#572444','#e77979','#e78a88','#84324c','#ffc798','#fff5dc'],
  [HOTEL]:['#503342','#2c2230','#8c4f4d','#942d43','#5a2430','#edac59','#ffe1a0'],
  [TUNNEL]:['#174042','#0a1a2e','#295753','#4b5364','#232038','#9adbd2','#f558a4'],
  [DEPOT]:['#524e51','#262937','#806d62','#797370','#413a40','#f2ca59','#f9eacf'],
  [KITCHEN]:['#365655','#101e2b','#58847b','#717d69','#344c4f','#b7b68b','#fed16b'],
  [CITY]:['#929ab1','#434b72','#b8c2c9','#444459','#63697e','#f4e3b4','#ffc832'],
  [OFFICE]:['#163046','#07192a','#325177','#245379','#1a263e','#5ab9d7','#71fff4'],
  [AIRSHIP]:['#3c5a91','#182853','#6791bf','#a7c7da','#354c7b','#effffd','#fcd270'],
  [HALL]:['#798771','#3f454a','#a4a691','#b0af97','#525968','#dedab5','#bb4753']
};
const scarlet='#c3334d',sky='#86edf9',bronze='#9e5836',pink='#f65495',pine='#20454b',slate='#405174';
const white='#fff6df',navy='#151931',mist='#a8bfd3';

function tile(c,x,y,w,h,top,face,dark=ink) {
  floor(c,x,y,w,h,face,dark);
  rect(c,x+1,y+1,w-2,3,top);rect(c,x+1,y+4,3,h-5,top);
  rect(c,x+1,y+h-5,w-1,4,'#0e112442');
  rect(c,x+w-5,y+1,4,h-1,'#0e11242d');
}
function pipe(c,points,width,metal,light) {
  c.save();
  c.lineJoin='round';c.lineCap='round';
  line(c,points,ink,width+6);line(c,points,metal,width);
  line(c,points.map(([x,y])=>[x-2,y-2]),light,Math.max(2,width*.31));
  c.restore();
}
function lozenge(c,x,y,w,h,col,edge=ink,stroke=2) {
  poly(c,[[x-w,y],[x,y-h],[x+w,y],[x,y+h]],col,edge,stroke);
}
function flare(c,x,y,col,r=17) {
  glow(c,x,y,r,col+'a9');oval(c,x,y,Math.round(r*.18),Math.round(r*.18),white);
}
function points(seed) {
  let s=seed;
  return ()=>((s=Math.imul(s,1664525)+1013904223|0)>>>0)/4294967296;
}

function substrate(c,world) {
  const [base,dark,high]=palette[world],random=points(67);
  rect(c,14,9,1870,1078,dark);
  if(world===CELLS){
    rect(c,15,10,1868,1075,base);
    for(let i=0;i<307;i++){
      const x=41+1812*random(),y=35+1025*random(),w=15+random()*35;
      oval(c,x,y,w,w*.73,'#992d4f',dark,2);
      oval(c,x-4,y-5,w*.8,w*.59,i%7?base:'#b8435c');
      oval(c,x-7,y-9,w*.51,w*.19,'#ffb19756');
    }
    for(let j=76;j<1040;j+=166){
      const bones=[];
      for(let x=14;x<1880;x+=39)bones.push([x,j+35*Math.sin(x*.014+j)]);
      line(c,bones,'#efaf7f53',22);line(c,bones,'#ffd7af55',7);
    }
    return;
  }
  if(world===TUNNEL){
    rect(c,15,10,1868,1075,base);
    for(let i=0;i<1920;i++){
      const x=31+1824*random(),y=21+1054*random(),r=3+16*random();
      oval(c,x,y,r,r*.75,i%3?high:pine,dark+'94');
      line(c,[[x-r*.6,y-r*.3],[x-r*.1,y-r*.6],[x+r*.5,y-r*.45]],'#5a8379');
      if(i%12===0)rect(c,x-3,y-4,5,4,pink);
    }
    return;
  }
  const [w,h]=({[HOTEL]:[34,17],[DEPOT]:[113,77],[KITCHEN]:[54,35],
    [CITY]:[63,41],[OFFICE]:[96,62],[AIRSHIP]:[122,37],[HALL]:[44,33]})[world];
  for(let j=0;j*h<1078;j++)for(let i=0;i*w<1870;i++){
    const x=14+i*w-(j%2&&world!==CITY&&world!==OFFICE?w*.5:0),y=9+j*h;
    rect(c,x,y,w-2,h-2,random()<.16?high:base);
    rect(c,x+1,y+1,w-5,2,'#fffada39');
    rect(c,x+1,y+h-5,w-3,3,'#2223384d');
    if(world===HOTEL) {
      lozenge(c,x+16,y+8,8,4,'#d9936535',dark+'50',1);
      continue;
    }
    if(world===AIRSHIP||world===OFFICE){
      for(const k of [6,w-12])rect(c,x+k,y+6,3,3,dark);
      if(world===OFFICE)line(c,[[x+w-34,y],[x+w-20,y+14],[x+w,y+14]],'#72d9f649');
      else rect(c,x+35,y+h-8,43,2,mist);
      continue;
    }
    if(random()<.18) {
      line(c,[[x+12,y],[x+17,y+h*.45],[x+29,y+h*.59],[x+21,y+h]],dark+'92');
      if(world===KITCHEN)for(let k=0;k<8;k++)rect(c,x+8+32*random(),y+10+15*random(),5,4,'#7c9a50');
    }
  }
  if(world===DEPOT)for(let i=0;i<425;i++){
    const x=30+1814*random(),y=22+1042*random();
    rect(c,x,y,4+random()*18,3,'#140c2063');
  }
}

// Paint each width across the whole network before the next so that junctions
// remain continuous. Edge marks and lane markings follow the local tangent.
function roads(c,world,layout) {
  const [,,raised,paving,lip,highlight,accent]=palette[world];
  const organic=world===CELLS||world===KITCHEN;
  c.lineCap=organic?'round':'square';c.lineJoin=organic?'round':'bevel';
  const lanes=layout.paths.filter(p=>!p.id.startsWith('outer-'));
  for(const [delta,col] of [[15,ink+'a0'],[10,lip],[5,highlight],[1,lip],[-5,paving]]) {
    for(const lane of lanes)line(c,lane.points,col,lane.width+delta);
  }
  if(world===CELLS)for(const lane of lanes){
    const blue=['vein','loop','return','sink','supply','exchange'].includes(lane.id);
    line(c,lane.points,blue?'#517eb8':'#c93654',lane.width-14);
    line(c,lane.points,blue?'#74b9d1':'#ed625c',lane.width-24);
  }
  for(const lane of lanes)for(let i=1;i<lane.points.length;i++) {
    const [x,y]=lane.points[i-1],[u,v]=lane.points[i],len=Math.hypot(u-x,v-y);
    at(c,x,y,()=>{
      c.rotate(Math.atan2(v-y,u-x));
      const r=lane.width*.5-5;
      if(world===HOTEL)for(const s of [-1,1]) {
        rect(c,0,s*(r-5)-1,len,2,highlight);
        rect(c,0,s*(r-10)-1,len,2,'#e398595e');
      }
      if(world===OFFICE)rect(c,0,-1,len,2,'#4fcde8');
      if(world===AIRSHIP&&lane.id==='field'){
        rect(c,0,-r,len,2*r,'#5879ae');rect(c,0,-r+1,len,4,white);
      }
      const step=world===TUNNEL||world===CITY?52:world===KITCHEN?25:world===OFFICE?46:37;
      for(let d=step*.5;d<len;d+=step) {
        if(world===CELLS) {
          line(c,[[d-6,-8],[d+4,0],[d-6,8]],'#ffe6b391',4);
        }else if(world===HOTEL) {
          lozenge(c,d,0,13,Math.min(11,r*.34),lip,highlight,1.5);
          lozenge(c,d,0,6,4,highlight,null);
        }else if(world===TUNNEL||world===CITY) {
          rect(c,d-15,-2,30,4,lane.width>75?world===CITY?accent:gold:highlight);
          for(const s of [-1,1])rect(c,d-15,s*(r-3),8,3,white);
        }else if(world===DEPOT) {
          if(lane.id==='transport'||lane.id==='rail')for(const s of [-1,1]) {
            rect(c,d-18,s*15-4,37,8,lip);
            rect(c,d-18,s*15-3,37,2,white);
            rect(c,d-4,s*15-6,7,12,ink);
          }
          else for(const s of [-1,1])line(c,[[d-5,s*r],[d+4,s*(r-11)]],highlight,5);
        }else if(world===OFFICE){
          for(const s of [-1,1])line(c,[[d-13,s*(r-3)],[d-3,s*(r-3)],[d+5,s*(r-11)],[d+15,s*(r-11)]],accent,2);
        }else {
          rect(c,d,-r,2,r*2,lip+'ad');
          rect(c,d+2,-r,2,r*2,'#fff8dd5b');
          if(world===AIRSHIP){
            for(const s of [-1,1])rect(c,d-5,s*(r-7),10,3,lane.id==='red'?scarlet:slate);
          }else if(world===KITCHEN)rect(c,d-step,0,step,2,lip);
          else rect(c,d-6,-r,6,2*r,raised+'5d');
        }
      }
    });
  }
}
function fracture(c,x,y,r,col,seed){
  const rand=points(seed);
  for(let i=0;i<13;i++) {
    let a=TAU*i/13;
    const crack=[[x,y]];
    for(let j=1;j<=6;j++) {
      a+=(rand()-.5)*.49;
      crack.push([x+Math.cos(a)*r*j/6,y+Math.sin(a)*r*j/10]);
    }
    line(c,crack,'#1c1732ba',4);line(c,crack,col,1);
  }
}
function bud(c,x,y,r) {
  oval(c,x,y,r,r*.75,'#792241',ink,3);oval(c,x-2,y-3,r*.73,r*.5,'#ca5455');
  oval(c,x-3,y-r*.3,r*.46,r*.19,'#f28a71');
}
function pools(c,world,layout) {
  for(const b of layout.landmarks){
    if(b.kind!=='plinth'||b.id.startsWith('outer-'))continue;
    const {x,y,w,h}=b;
    at(c,x,y,()=>{
      if(world===HALL||world===CITY)fracture(c,0,0,w*.8,'#ffe9b7',84);
      oval(c,0,0,w*.51,h*.52,ink);
      oval(c,0,-1,w*.48,h*.46,palette[world][2]);
      oval(c,0,2,w*.42,h*.37,'#17243c',ink,3);
      if(world===CELLS){
        oval(c,0,4,w*.4,h*.3,'#702340');
        for(let i=-2;i<=2;i++)bud(c,i*w*.135,Math.sin(i*3)*11,13);
      }else if(world===KITCHEN){
        oval(c,0,5,w*.37,h*.29,'#148589');
        for(let i=0;i<18;i++) {
          const a=TAU*i/18;
          tile(c,Math.cos(a)*w*.45-8,Math.sin(a)*h*.44-10,16,15,'#96ac8c',pine);
        }
      }else if(world===HALL){
        for(let i=0;i<6;i++)bud(c,(i-2.5)*w*.106,10*Math.sin(i*2),12+i*2);
      }else{
        for(let i=0;i<18;i++) {
          const a=i/18*TAU;
          const u=Math.cos(a)*w*.43,v=Math.sin(a)*h*.41;
          poly(c,[[u-11,v],[u,v-14-i%3*4],[u+12,v-3],[u+6,v+7]],palette[world][2]);
        }
      }
    });
  }
}
function arrival(c,world) {
  if(world===CELLS) {
    for(const [x,y,deg] of [[900,683,.51],[935,670,-.65],[959,695,.22],[682,671,-.32],[760,818,-.65]]){
      at(c,x,y,()=>{c.rotate(deg);corpuscle(c,0,0,21);});
    }
  }else if(world===HOTEL) {
    // An endless figure of eight woven into the carpets at the landing.
    const braid=[];
    for(let j=0;j<=96;j++) {
      const t=TAU*j/96;
      braid.push([819+116*Math.cos(t),753+49*Math.sin(2*t)]);
    }
    line(c,braid,ink,28);line(c,braid,gold,23);line(c,braid,'#852338',17);
    line(c,braid,'#e47452',4);
  }else if(world===TUNNEL) {
    for(let i=0;i<5;i++){
      const y=605+i*29,x=867-4*i;
      poly(c,[[x-32,y],[x,y-14],[x+32,y],[x+32,y+8],[x,y-6],[x-32,y+8]],cream,null);
    }
    for(let j=0;j<14;j++) {
      const s=j%2?1:-1;
      line(c,[[856+53*s,566+j*4],[840+(109+j*17)*s,732+j*12]],pink+'91',2+j%3);
    }
  }else if(world===DEPOT) {
    for(let j=0;j<9;j++) {
      const x=698+33*j;
      line(c,[[x,526],[x-14,553]],ink,19);line(c,[[x,526],[x-14,553]],gold,9);
    }
    for(const x of [759,942]) {
      line(c,[[x,589],[x,767]],'#29222d9d',11);
      for(let i=0;i<19;i++)rect(c,x-6,592+i*9,13,3,'#bba68361');
    }
    for(let j=0;j<7;j++)at(c,1003-j*31,600+j*27,()=>{
      c.rotate(j*.73);floor(c,-13,-9,26,18,cream);
      for(let i=-1;i<=1;i++)rect(c,-9,i*4,16-Math.abs(i)*4,2,slate);
    });
  }else if(world===KITCHEN) {
    for(const x of [757,898])for(let i=0;i<7;i++){
      const y=652+i*17;
      tile(c,x-24,y-6,48,13,'#c2af7c','#6a7660');
      if(i%2)rect(c,x-14,y-3,24,3,gold);
    }
    glow(c,820,570,165,'#fea543b5');
    for(let i=0;i<22;i++) {
      const a=i*TAU/22;
      lozenge(c,824+57*Math.cos(a),595+35*Math.sin(a),6,4,gold,bronze);
    }
  }else if(world===CITY) {
    for(const y of [664,854])for(let i=0;i<7;i++)rect(c,772+i*13,y,8,48,white);
    fracture(c,983,659,105,'#f7cd96',156);
    for(let i=0;i<4;i++)oval(c,983,659,29-5*i,17-3*i,i%2?slate:ink);
  }else if(world===OFFICE) {
    for(let j=0;j<5;j++){
      const w=119-j*14;
      line(c,[[858-w,613+j*27],[858,641+j*27],[858+w,613+j*27]],sky+'d9',3);
    }
    for(const x of [530,1227]){
      floor(c,x,711,126,37,navy);
      for(let i=0;i<17;i++)rect(c,x+6+i*7,715+2*(i%4),3+i%3,28-4*(i%4),i===12?pink:sky);
    }
  }else if(world===AIRSHIP) {
    poly(c,[[710,579],[940,579],[1012,677],[950,818],[701,818],[638,677]],'#254b7f',white,6);
    for(let i=-2;i<=2;i++)for(const y of [649,756]) {
      const x=826+i*54;
      floor(c,x-22,y-33,44,66,y===649?'#863849':'#245ca5',gold);
      lozenge(c,x,y,14,21,navy,y===649?'#ff8b89':sky);
    }
    line(c,[[654,703],[995,703]],gold,4);
    lozenge(c,826,703,30,19,navy,white,3);
    lozenge(c,826,703,16,11,gold);
  }else{
    for(let j=0;j<5;j++){
      const tendril=[];
      for(let i=0;i<21;i++)tendril.push([891+Math.sin(i*.48+j)*18+i*(j*6-11),534+i*11]);
      pipe(c,tendril,4+j,'#863245','#d88668');
      bud(c,...tendril.at(-1),9);
    }
  }
}
function ground(c,room,layout) {
  drawBiomeGround(c,room,layout);
  c.save();c.translate(0,FOOT);
  const world=room.universe;
  c.beginPath();c.rect(14,9,1870,1078);c.clip();
  substrate(c,world);roads(c,world,layout);pools(c,world,layout);arrival(c,world);
  c.restore();
}


// Architecture and props. Each object is composed at its own ground pivot.
function lock(c,b,world){
  const r=b.w/2,[base,,high,,lip,trim,signal]=palette[world];
  const digital=world===OFFICE||world===AIRSHIP,wood=world===KITCHEN||world===TUNNEL;
  const post=wood?bronze:digital?slate:base;
  for(const s of [-1,1]){
    const x=s*r;
    tile(c,x-10,-90,20,90,trim,post);tile(c,x-15,-22,30,22,high,lip);
    tile(c,x-13,-98,26,12,trim,lip);
    oval(c,x,-100,9,10,b.opened?'#6bfaa3':signal,ink);
    flare(c,x,-100,b.opened?'#58fc7e':signal,22);
    if(world===TUNNEL)tile(c,x-18,-119,36,9,gold,scarlet);
  }
  if(b.opened)return;
  if(digital){
    for(let i=0;i<5;i++){
      rect(c,-r,-76+i*15,b.w,7,signal+'72');
      rect(c,-r,-74+i*15,b.w,3,white);
    }
  }else if(world===CELLS) {
    for(let i=-1;i<=1;i++)oval(c,i*r*.5,-46,r*.44,33,scarlet,ink,3);
  }else if(world===HOTEL||world===TUNNEL){
    for(let i=0;i<8;i++){
      const x=-r+i*b.w/8;
      line(c,[[x,-68],[x+b.w/16,-61],[x+b.w/8,-68]],gold,4);
      if(world===TUNNEL)poly(c,[[x+2,-65],[x+11,-65],[x+9,-30],[x-3,-32]],cream);
      else rect(c,x+3,-60,7,33,scarlet);
    }
  }else {
    for(const y of [-73,-38]) {
      tile(c,9-r,y,b.w-18,20,trim,post);
      for(let x=14-r;x<r-22;x+=18)line(c,[[x,y+18],[x+10,y+2]],wood?'#774533':ink,6);
    }
  }
  lozenge(c,0,-49,19,21,scarlet,white,3);rect(c,-10,-52,20,6,white);
}
function dial(c,x,y,r,border,col) {
  oval(c,x,y,r+5,r+5,border,ink,3);oval(c,x,y,r,r,col,ink);
  for(let i=0;i<8;i++) {
    const a=TAU*i/8;
    oval(c,x+Math.cos(a)*(r+2),y+Math.sin(a)*(r+2),1.6,1.6,cream);
  }
}
function tank(c,x,y,r,h,wall,cap){
  oval(c,x,y-9,r,11,wall,ink,3);
  rect(c,x-r,y-h,r*2,h-8,wall);
  for(const s of [-1,1])line(c,[[x+s*r,y-h],[x+s*r,y-9]],ink,3);
  rect(c,x-r+4,y-h+6,r*.19,h-20,'#ffffff82');
  rect(c,x+r*.52,y-h+6,r*.44,h-20,'#14172a54');
  for(const dy of [h-12,22])tile(c,x-r-1,y-dy,r*2+2,7,white,cap);
  oval(c,x,y-h,r+1,11,cap,ink,3);oval(c,x,y-h-2,r*.76,5,wall,ink);
}
function caseBox(c,x,y,w,h,body,cap) {
  tile(c,x,y-h,w,h,cap,body);
  tile(c,x-2,y-h-5,w+4,11,cream,cap);
  for(const dx of [7,w-14])rect(c,x+dx,y-h+8,5,h-10,ink+'96');
  floor(c,x+w*.25,y-h*.67,w*.49,h*.32,cream);
  rect(c,x+w*.31,y-h*.57,w*.32,3,slate);
}
function corpuscle(c,x,y,r){
  oval(c,x,y,r,r*.75,'#bd2846',ink,2);
  oval(c,x,y-r*.18,r*.94,r*.6,'#fa625d');
  oval(c,x,y-r*.18,r*.61,r*.31,'#af2041');
  oval(c,x-r*.35,y-r*.58,r*.32,r*.09,'#ffb17a');
}
function marrowArt(c,b){
  const r=b.w/2-5,id=b.id;
  const ice='#74becb',milk='#ffddae',cherry='#ce4258';
  if(id==='pump'){
    for(const s of [-1,1]){
      const x=s*110;
      tank(c,x,-4,45,144,milk,cherry);
      pipe(c,[[x,-136],[x,-172],[s*92,-193],[s*46,-193],[s*23,-167],[s*23,-118]],31,s<0?cherry:'#276696',s<0?'#ff8b67':ice);
      for(let i=0;i<4;i++)tile(c,x-26,-111+i*16,52,10,cream,i===1?cherry:ice);
      for(let i=0;i<3;i++)corpuscle(c,x,-25-i*7,19);
    }
    tank(c,0,-2,76,133,'#a03451',milk);
    dial(c,0,-98,68,cherry,'#722541');
    for(let i=0;i<3;i++){
      const a=i/3*TAU;
      at(c,35*Math.cos(a),-98+35*Math.sin(a),()=>{c.rotate(a+.96);corpuscle(c,0,0,27);});
    }
    dial(c,0,-98,9,gold,milk);
    tile(c,-59,-31,118,23,milk,'#633b52');
    for(let i=-3;i<=3;i++)rect(c,i*14-4,-23,8,7,i>1?cherry:ice);
  }else if(id==='bladder'||id==='lab'||id==='tank'||id==='valve'){
    const cold=id==='lab'||id==='valve';
    const hue=cold?ice:cherry;
    const h=id==='lab'?139:id==='tank'?80:112;
    tank(c,0,-3,r*.94,h,milk,hue);
    pipe(c,[[-r*.49,-h],[-r*.49,-h-29],[r*.4,-h-29],[r*.4,-h]],13,hue,cream);
    dial(c,1,-h*.54,h*.23,hue,cold?slate:bronze);
    if(id==='valve'){
      for(let i=0;i<6;i++)at(c,1,-h*.54,()=>{c.rotate(TAU*i/6);rect(c,-3,0,6,27,cream);});
      oval(c,1,-h*.54,8,8,scarlet,ink);
    }else if(cold){
      rect(c,-7,-h*.54-18,16,36,white);rect(c,-17,-h*.54-8,36,16,white);
    }else corpuscle(c,0,-h*.54,h*.2);
  }else if(id==='plates'||id==='stack') {
    for(let i=0;i<(id==='plates'?6:4);i++)corpuscle(c,(i%2?1:-1)*8,-r*.54-i*12,r*.8);
  }else if(id==='gas'||id==='bubbles'){
    for(let i=-1;i<=1;i++){
      const h=id==='gas'?72:113;
      tank(c,i*r*.61,-3,r*.32,h-i*i*18,ice,milk);
      floor(c,i*r*.61-5,-h-20+i*i*18,10,13,slate);
    }
  }else{
    for(let i=0;i<3;i++)caseBox(c,(i===2?-.5:i-1)*r,i===2?-46:-3,r,41,id==='bags'?milk:ice,cherry);
  }
}
function figureEight(c,x,y,w,col) {
  for(const i of [-1,1]){
    oval(c,x,y+w*i,w,w,null,ink,w*.75);
    oval(c,x,y+w*i,w,w,null,col,w*.45);
  }
}
function sconce(c,x,y,col=gold){
  glow(c,x,y,32,col+'b1');
  tile(c,x-9,y-14,18,29,cream,col);
  rect(c,x-5,y-10,9,20,white);
  floor(c,x-11,y-20,22,7,bronze);floor(c,x-11,y+11,22,5,bronze);
}
function hotelArt(c,b) {
  const id=b.id,r=b.w/2-6;
  const wood='#683541',panel='#993e46',brass='#d99349',beige='#ddaf85';
  if(id==='roomA'||id==='roomB'||id==='elevator'){
    const lift=id==='elevator',h=lift?182:143;
    tile(c,-r,-h,r*2,h-4,beige,wood);
    for(let i=-r+7;i<r-5;i+=11)rect(c,i,-h+6,3,h-14,panel);
    tile(c,-r-6,-h-3,2*r+12,12,cream,brass);
    const w=lift?61:42;
    tile(c,-w-9,-h+25,2*w+18,h-29,gold,bronze);
    tile(c,-w,-h+33,2*w,h-38,beige,lift?mist:wood);
    if(lift) {
      for(const s of [-1,1]){
        for(let i=0;i<3;i++)rect(c,s*(19+i*12)-2,-131,4,112,i===1?white:'#6c708a');
        poly(c,[[s*11,-111],[s*54,-89],[s*54,-61],[s*11,-83]],'#ffffff4f',null);
      }
      rect(c,-3,-149,6,142,ink);
      tile(c,-40,-188,80,40,brass,ink);
      figureEight(c,0,-167,7,gold);
      for(const s of [-1,1])poly(c,[[s*28,-173],[s*20,-163],[s*35,-163]],s>0?scarlet:sky,null);
      tile(c,r-22,-72,14,39,gold,wood);oval(c,r-15,-56,4,4,cream);
    }else{
      tile(c,-32,-102,64,53,bronze,panel);tile(c,-32,-42,64,27,bronze,panel);
      tile(c,-17,-131,34,23,gold,ink);figureEight(c,0,-119,4,cream);
      const x=id==='roomA'?29:-29;
      oval(c,x,-60,6,6,gold,ink);rect(c,x-(x>0?14:0),-62,14,4,white);
    }
    for(const s of [-1,1])sconce(c,s*(r-21),-99);
    tile(c,-w-7,-11,2*w+14,11,beige,brass);
  }else if(id==='up'||id==='down') {
    for(let i=0;i<11;i++){
      const x=i*3-r;
      tile(c,x,-152+i*14,-2*x,13,beige,bronze);
      rect(c,x+27,-152+i*14,-2*x-54,12,panel);
      rect(c,x+27,-152+i*14,-2*x-54,2,gold);
    }
    for(const s of [-1,1]) {
      for(let i=0;i<6;i++)floor(c,s*(r-6*i)-3,-185+28*i,6,39,brass);
      pipe(c,[[s*r,-192],[s*(r-30),-50]],9,wood,gold);
    }
    tile(c,-22,-197,44,35,beige,ink);
    const dy=id==='down'?-1:1;
    poly(c,[[-14,-179+dy*8],[14,-179+dy*8],[0,-179-dy*8]],cream,null);
  }else if(id==='vase'){
    tank(c,0,0,25,53,beige,brass);
    for(let i=-2;i<=2;i++){
      const x=i*13,y=-113+i*i*8;
      line(c,[[0,-59],[x,y]],pine,3);oval(c,x,y,10,9,i%2?scarlet:cream,ink);
    }
  }else if(id==='roomService'||id==='laundry'){
    for(const x of [12-r,r-12]){
      oval(c,x,-10,10,10,ink,gold);floor(c,x-2,-85,4,66,brass);
    }
    for(const y of [-30,-77])tile(c,-r,y,r*2,12,gold,wood);
    if(id==='laundry')for(let i=0;i<5;i++)tile(c,10-r,-87-i*12,2*r-20,11,white,i%2?beige:cream);
    else {oval(c,0,-88,43,29,mist,ink);floor(c,-49,-88,98,10,cream);oval(c,0,-117,7,7,gold,ink);}
  }else if(id==='sofa') {
    tile(c,-r,-82,r*2,78,brass,wood);
    for(const s of [-1,1]){
      tile(c,s*r*.42-r*.39,-49,r*.78,37,'#df845e',panel);
      tile(c,s*r-8,-61,16,61,brass,wood);
    }
  }else if(id==='cases') {
    for(let i=-1;i<=1;i++)caseBox(c,i*r*.52-r*.26,-5,r*.5,70+i*11,i%2?wood:panel,brass);
  }else{
    const ice=id==='machine';
    tile(c,-r,-141,2*r,138,beige,ice?scarlet:wood);
    for(let i=0;i<4;i++) {
      floor(c,10-r,-125+i*26,2*r-20,21,ice?slate:panel);
      if(ice)for(let j=17-r;j<r-21;j+=13)rect(c,j,-122+i*26,7,15,j%3?sky:cream);
      else floor(c,-13,-119+i*26,26,6,brass);
    }
    if(ice)floor(c,-34,-21,68,12,ink);
  }
}


function arch(c,x,y,r,h,wall,rim,inner) {
  for(const [w,col] of [[r+4,ink],[r,wall],[r-9,rim],[r-13,ink],[r-19,inner]]){
    oval(c,x,y-h,w,w,col);rect(c,x-w,y-h,w*2,h,col);
  }
  for(let i=0;i<13;i++) {
    const a=TAU*(i/24+.5);
    line(c,[[x+r*Math.cos(a),y-h+r*Math.sin(a)],[x+(r-11)*Math.cos(a),y-h+(r-11)*Math.sin(a)]],ink,2);
  }
}
function pagoda(c,x,y,w) {
  poly(c,[[x-w,y-17],[x-w*.72,y-19],[x-w*.21,y-40],[x+w*.21,y-40],[x+w*.72,y-19],[x+w,y-17],
    [x+w+8,y-28],[x+w,y-3],[x-w,y-3],[x-w-8,y-28]],pine,ink,4);
  line(c,[[x-w,y-10],[x+w,y-10]],'#8ac6a0',4);floor(c,x-w*.92,y-2,w*1.84,7,scarlet);
  for(let i=-5;i<=5;i++)line(c,[[x+i*w*.1,y-31+Math.abs(i)*2],[x+i*w*.15,y-16]],ink,2);
}
function mistArt(c,b) {
  const r=b.w/2-5,id=b.id;
  const vermilion='#e34d48',jade='#639c85';
  if(id==='portal'){
    stone(c,-r,-118,r*2,117,navy,'#325562');
    arch(c,0,-2,143,66,'#567678',cream,'#17162f');
    for(let i=0;i<6;i++) {
      const w=112-i*15,h=58-i*6;
      line(c,[[-w,0],[-w,-h],[-w*.8,-h-w*.65],[-w*.4,-h-w*.9],[w*.32,-h-w*.9],[w*.8,-h-w*.65],[w,-h],[w,0]],i%2?pink:'#76559e',5);
    }
    for(const s of [-1,1]) {
      pipe(c,[[s*18,-44],[s*111,-6]],4,navy,cream);
      for(let i=0;i<6;i++)flare(c,s*(25+i*18),-47-i*8,pink,i*3+12);
      for(let i=0;i<4;i++)stone(c,s*142-17,-129+i*32,34,32,navy,pine);
      for(let i=0;i<7;i++)at(c,s*(55+i*12),-185+i*15,()=>{
        c.rotate(s*.55);floor(c,-5,-16,11,30,cream);rect(c,-2,-11,4,13,vermilion);
      });
    }
    tile(c,-49,-223,98,35,cream,navy);
    for(let i=-2;i<=2;i++)rect(c,i*16-4,-212,8,15,i%2?pink:cream);
    glow(c,0,-54,87,'#e831873f');
  }else if(id==='shrine') {
    tile(c,-r+12,-103,r*2-24,98,cream,bronze);
    for(const s of [-1,1]) {
      tile(c,s*24-23,-89,46,75,cream,vermilion);
      for(let i=-1;i<=1;i++)rect(c,s*24+i*10-3,-85,6,40,cream);
      sconce(c,s*64,-64,vermilion);
    }
    pagoda(c,0,-105,r);pagoda(c,0,-139,r*.7);
    for(let i=0;i<3;i++)tile(c,-48-i*5,-17+i*7,96+i*10,8,cream,slate);
  }else if(id==='torii'||id==='arch'){
    for(const s of [-1,1]){
      tile(c,s*r*.68-9,-145,18,144,'#ffb979',vermilion);
      floor(c,s*r*.68-11,-29,22,28,pine);
      sconce(c,s*r*.4,-68,pink);
    }
    tile(c,-r,-121,r*2,17,'#ffb979',vermilion);
    line(c,[[-r,-166],[-r*.67,-152],[r*.67,-152],[r,-166]],ink,21);
    line(c,[[-r,-164],[-r*.67,-150],[r*.67,-150],[r,-164]],vermilion,10);
    tile(c,-13,-150,26,38,gold,navy);
  }else if(id==='cedar'){
    for(let i=-1;i<=1;i++){
      const x=i*r*.54,y=-206+i*i*41;
      floor(c,x-7,y,14,-y,bronze);
      for(let j=2;j>=0;j--){
        const w=28+j*11;
        poly(c,[[x,y+j*44-35],[x+w,y+j*44+51],[x-w,y+j*44+51]],j%2?pine:jade);
        line(c,[[x-w+8,y+j*44+46],[x,y+j*44+25],[x+w-7,y+j*44+46]],'#355f5d',5);
      }
    }
  }else if(id==='lamp'||id==='pole'){
    tile(c,-7,-172,14,171,mist,pine);stone(c,-24,-42,48,42,ink,slate);
    tile(c,-38,-166,76,11,gold,bronze);
    for(const s of [-1,1]){sconce(c,s*25,-133,pink);flare(c,s*25,-133,pink,29);}
    if(id==='lamp')pagoda(c,0,-172,r);
  }else if(id==='drums') {
    tank(c,0,-4,r,76,vermilion,cream);
    floor(c,-r*.7,-64,1.4*r,26,cream);lozenge(c,0,-51,9,10,vermilion);
  }else if(id==='stone'){
    for(let i=-1;i<=1;i++)stone(c,i*39-19,-86+i*i*30,37,85-i*i*30,navy,jade);
    for(let i=-1;i<=1;i++)tile(c,i*39-8,-74+i*i*30,16,30,gold,pine);
  }else if(id==='rail') {
    for(let i=-2;i<=2;i++)tile(c,i*32-5,-76,10,74,cream,slate);
    for(const y of [-70,-37])tile(c,-r,y,2*r,13,cream,jade);
  }else for(let i=-2;i<=2;i++) {
    const x=i*r*.37;
    poly(c,[[x-15,-9],[x,-79],[x+15,-9]],vermilion);
    rect(c,x-8,-43,16,9,white);floor(c,x-18,-9,36,9,navy);
  }
}
function stripes(c,x,y,w,h,body) {
  tile(c,x,y,w,h,gold,body);
  for(let i=x+3;i<x+w-h*.6-3;i+=19)line(c,[[i,y+h-2],[i+h*.6,y+2]],ink,8);
}
function tire(c,x,y,r) {
  oval(c,x,y,r,r,navy,ink,3);oval(c,x,y,r*.58,r*.58,mist,ink);oval(c,x,y,r*.25,r*.25,slate,ink);
}
function vehicle(c,r,col) {
  for(const s of [-1,1])tire(c,s*r*.59,-22,22);
  poly(c,[[-r,-27],[-r,-73],[-r*.7,-80],[-r*.55,-116],[r*.35,-116],[r*.7,-77],[r,-65],[r,-27]],col,ink,4);
  poly(c,[[-r*.61,-78],[-r*.47,-109],[r*.25,-109],[r*.55,-78]],slate,ink,3);
  rect(c,-r*.17,-112,7,36,col);
  rect(c,-r+3,-54,r*2-7,7,cream);
  floor(c,r-19,-64,18,12,gold);floor(c,-r,-63,13,14,scarlet);
  rect(c,1,-72,16,5,ink);
}
function depotArt(c,b) {
  const r=b.w/2-7,id=b.id,metal='#39404c',yellow='#e5b12d',shadow='#ac6b25';
  if(id==='shed'||id==='bay'){
    const main=id==='shed',h=main?157:132;
    tile(c,-r,-h,2*r,h-4,cream,shadow);
    for(let x=6-r;x<r-9;x+=12) {
      rect(c,x,6-h,9,h-14,yellow);
      rect(c,x,6-h,3,h-14,'#ffe278');
    }
    tile(c,-r-6,-h-9,r*2+12,11,mist,metal);
    if(main){
      poly(c,[[-r,-h-10],[-r*.66,-189],[r*.78,-189],[r,-h-10]],slate,ink,4);
      for(let i=-5;i<=5;i++)tile(c,i*31-13,-146,27,24,'#c7e4da',i===4?navy:metal);
      for(const s of [-1,1]){
        const x=s*143;
        floor(c,x-33,-98,66,79,metal);
        for(let i=0;i<5;i++)rect(c,x-29,-91+i*13,57,7,ink);
        stripes(c,x-29,-29,58,14,yellow);
        tile(c,x-10,-165,20,13,white,cream);glow(c,x,-155,40,'#ffda6480');
      }
    }
    const w=main?84:r-9;
    tile(c,-w,-113,w*2,111,mist,navy);
    for(let i=0;i<(main?6:9);i++)tile(c,5-w,-106+i*11,2*w-10,9,'#929297','#5a6064');
    if(main) {
      for(let i=-3;i<=3;i++)rect(c,i*19,-34,3,28,slate);
      stripes(c,-w-7,-114,2*w+14,16,yellow);
      for(const s of [-1,1])tile(c,s*w-6,-98,12,97,gold,shadow);
    }
  }else if(id==='crane'){
    for(const s of [-1,1])tile(c,s*27-6,-177,12,176,gold,shadow);
    for(let j=0;j<5;j++)line(c,[[-25,-176+j*35],[22,-142+j*35]],yellow,8);
    tile(c,-r,-178,2*r,52,gold,shadow);floor(c,-r+7,-170,r*2-14,32,metal);
    tile(c,-r,-199,r+104,16,cream,yellow);
    line(c,[[89,-187],[89,-87],[97,-79],[90,-70],[83,-76]],ink,7);
    stripes(c,-r,-27,2*r,25,yellow);
  }else if(id==='truck') {
    vehicle(c,r,shadow);
    tile(c,r-14,-155,13,147,mist,slate);tile(c,r-14,-12,56,11,mist,slate);
    stripes(c,-67,-55,90,17,yellow);
  }else if(id==='bins'||id==='cargo'||id==='dock'||id==='cage') {
    const h=id==='cage'?132:98;
    tile(c,-r,-h,2*r,h,mist,metal);
    for(let i=8-r;i<r-10;i+=15)tile(c,i,7-h,9,h-13,gold,id==='cage'?slate:shadow);
    tile(c,-r,-h-5,2*r,9,mist,metal);stripes(c,-r,-20,2*r,20,yellow);
    floor(c,11-r,12-h,34,27,cream);rect(c,17-r,17-h,20,6,ink);
  }else if(id==='drums')for(let i=-1;i<=1;i++)tank(c,i*r*.6,-4,r*.36,i===0?102:76,bronze,metal);
  else if(id==='safe'){
    tile(c,-r,-98,2*r,98,mist,metal);tile(c,8-r,-90,2*r-16,82,mist,slate);
    dial(c,0,-45,20,ink,mist);line(c,[[-12,-50],[9,-42]],ink,6);
  }else if(id==='post'){
    tile(c,-12,-89,24,88,gold,shadow);sconce(c,0,-96,scarlet);stripes(c,-r,-20,r*2,18,yellow);
  }else for(let i=0;i<3;i++)caseBox(c,(i===2?-.5:i-1)*r,i===2?-46:-3,r,41,shadow,yellow);
}


function leaves(c,x,y,w,h,tint) {
  for(let i=-3;i<=3;i++){
    const u=x+i*w/3.5,v=y-h*(1-.067*i*i);
    poly(c,[[x,y],[u-w*.22,v+h*.41],[u,v],[u+w*.24,v+h*.54]],i%2?tint:pine);
    line(c,[[x,y],[u,v+8]],'#adcd79',2);
  }
}
function campfire(c,x,y,w) {
  glow(c,x,y-20,w*1.41,'#ffc03896');
  for(const s of [-1,1])line(c,[[x-w*s,y],[x+w*s,y-15]],bronze,11);
  for(let j=-2;j<=2;j++){
    const a=x+j*w*.34,h=(2-j%2)*12;
    poly(c,[[a-12,y-11],[a-9,y-h],[a+6,y-2*h],[a+14,y-h],[a+6,y-7]],'#ed6a29',null);
    oval(c,a,y-17,6,h*.5,gold);
  }
}
function cap(c,x,y,r,top) {
  tile(c,x-r*.23,y-r*1.43,r*.46,r*1.43,cream,'#cf9866');
  oval(c,x,y-r,r,r*.49,bronze,ink,3);oval(c,x,y-r*1.23,r,r*.6,top,ink,3);
  for(let i=-1;i<=1;i++)oval(c,x+r*.54*i,y-r*(1.46-i*i*.28),r*.17,r*.1,cream);
}
function kitchenArt(c,b) {
  const r=b.w/2-5,id=b.id,grey='#537575',pale='#9fb190';
  if(id==='soup') {
    for(let i=-4;i<=4;i++)stone(c,i*21-10,-24+Math.abs(i)*2,21,21,slate,pale);
    campfire(c,0,-12,56);
    for(const s of [-1,1]) {
      pipe(c,[[s*91,-9],[s*75,-182],[s*57,-211]],10,bronze,'#c6753f');
      line(c,[[s*68,-105],[s*21,-177]],ink,8);
      oval(c,s*74,-98,21,11,null,ink,7);
    }
    pipe(c,[[-98,-189],[98,-189]],11,bronze,'#e88d4b');
    oval(c,0,-87,74,55,slate,ink,4);
    oval(c,-24,-65,31,9,'#667281');oval(c,0,-107,76,29,pale,ink,5);
    oval(c,0,-106,68,22,'#d96936',ink,3);
    for(let i=-2;i<=2;i++) {
      const x=i*23,y=-109+8*Math.sin(i*4);
      oval(c,x,y,10,7,i%2?gold:'#8bba4a',bronze,2);rect(c,x-4,y-4,9,3,cream);
    }
    pipe(c,[[28,-107],[58,-169]],7,bronze,gold);
    for(let i=-1;i<=1;i++) {
      const x=18*i;
      line(c,[[x,-121],[x-8,-144],[x+5,-163],[x-2,-185]],'#ffe6b0a5',5);
    }
    glow(c,0,-28,64,'#ffb34182');
  }else if(id==='arches'||id==='archesB'||id==='oven') {
    const oven=id==='oven';
    stone(c,-r,oven?-74:-156,r*2,oven?72:154,navy,grey);
    if(!oven) {
      for(let i=-2;i<=2;i++)stone(c,i*34-16,-175+3*Math.abs(i),33,29,slate,pale);
      leaves(c,id==='arches'?r*.66:-r*.66,-134,35,72,'#719653');
    }
    arch(c,0,-4,oven?60:69,oven?23:62,grey,pale,navy);
    if(oven)campfire(c,0,-5,35);
    else {
      for(let i=0;i<5;i++)tile(c,i*4-45,-48+i*9,90-i*8,9,pale,pine);
      for(const s of [-1,1])sconce(c,s*(r-8),-105,scarlet);
    }
  }else if(id==='fern'||id==='ruins'){
    for(let i=-1;i<=1;i++) {
      const x=i*r*.59,w=r*.56,h=id==='fern'?61:126+32*i;
      stone(c,x-w*.5,-h,w,h-4,navy,grey);tile(c,x-w*.61,-h-9,w*1.22,14,pale,grey);
    }
    leaves(c,0,-33,r,91,'#7f9d61');
  }else if(id==='cap'||id==='nest') {
    for(const i of [0,-1,1])cap(c,i*r*.58,-8,r*(i?.46:.81),i?id==='cap'?pink:gold:scarlet);
    leaves(c,0,-6,39,34,'#7c934d');
  }else if(id==='wine'){
    for(let i=-1;i<=1;i++)tank(c,i*r*.64,-6,r*.34,i?67:104,bronze,navy);
  }else if(id==='loaf'){
    tile(c,-r,-60,2*r,58,'#bb7f50',bronze);
    for(let i=-2;i<=2;i++) {
      oval(c,i*31,-67,16,30,gold,bronze,3);
      for(let j=0;j<3;j++)line(c,[[i*31-9,-84+j*12],[i*31+8,-79+j*12]],bronze,3);
    }
  }else if(id==='knife'){
    tank(c,0,-3,r,48,bronze,gold);
    poly(c,[[-20,-123],[6,-142],[6,-54],[-21,-54]],mist,ink,3);
    floor(c,7,-96,11,45,bronze);
  }else {
    for(const s of [-1,1])tile(c,s*(r-8)-5,-102,11,101,gold,bronze);
    tile(c,-r,-109,r*2,13,gold,bronze);
    for(let i=-1;i<=1;i++){
      floor(c,i*34-3,-92,6,36,cream);
      oval(c,i*34,-47,15,28,i?bronze:scarlet,ink,3);
    }
  }
}

function windows(c,x,y,w,h,panes,rows,tint,cold) {
  const dx=w/panes,dy=h/rows;
  for(let i=0;i<panes;i++)for(let j=0;j<rows;j++) {
    const u=x+dx*i,v=y+dy*j;
    rect(c,u,v,dx-3,dy-4,ink);
    rect(c,u+1,v+2,dx-5,dy-8,(i+j*7)%5?tint:cold);
    rect(c,u+1,v+2,dx-5,2,'#fffcdd66');
  }
}
function towerArt(c,b) {
  const r=b.w/2-4,id=b.id;
  const glass='#506590',silver='#aeb8bf',charcoal='#32354b';
  if(id==='heroes'){
    for(const s of [-1,1]) {
      const x=s*110;
      tank(c,x,-6,49,139,glass,silver);
      for(let j=0;j<5;j++)tile(c,x-47,-118+j*17,94,8,white,mist);
      for(let k=0;k<4;k++)rect(c,x-35+k*21,-125,5,111,charcoal);
      pipe(c,[[x,-145],[x,-190]],6,navy,silver);
      flare(c,x,-196,scarlet);
    }
    tile(c,-56,-252,112,189,white,glass);
    for(let j=0;j<7;j++){
      const y=-251+22*j,w=58+j*4;
      tile(c,-w,y,w*2,22,mist,charcoal);
      for(let i=-3;i<=3;i++)rect(c,i*(w-10)/3-3,y+6,7,10,i%2?mist:sky);
    }
    poly(c,[[-61,-251],[-46,-276],[46,-276],[61,-251]],silver,ink,3);
    for(let i=-2;i<=2;i++)line(c,[[i*17,-276],[i*17,-314+Math.abs(i)*9]],navy,5);
    for(const s of [-1,1]) {
      poly(c,[[s*46,-202],[s*86,-167],[s*121,-39],[s*59,-52]],silver,ink,3);
      line(c,[[s*52,-182],[s*76,-148],[s*97,-59]],white,6);
    }
    tile(c,-132,-99,264,95,white,charcoal);
    windows(c,-120,-82,240,73,14,3,glass,sky);
    tile(c,-48,-76,96,70,gold,navy);
    for(let i=-2;i<=2;i++)rect(c,i*16-3,-56,6,44,silver);
    poly(c,[[-50,-91],[-36,-122],[0,-148],[36,-122],[50,-91],[0,-67]],gold,ink,5);
    poly(c,[[-18,-100],[-18,-116],[0,-132],[18,-116],[18,-100],[0,-87]],charcoal,ink,3);
    for(let i=-3;i<=3;i++)tile(c,i*39-19,-12,37,12,white,mist);
  }else if(id==='slab'||id==='ruin'||id==='hospital') {
    const h=id==='slab'?205:143;
    tile(c,-r,-h,2*r,h-4,white,silver);
    windows(c,7-r,8-h,2*r-10,h-32,6,6,glass,sky);
    for(let i=0;i<4;i++)rect(c,-r,-h+6+Math.round(i*(h-35)/3),2*r,6,white);
    tile(c,-r-3,-38,2*r+6,34,mist,charcoal);
    if(id==='hospital'){
      tile(c,-30,-173,60,56,white,cream);
      rect(c,-7,-166,14,42,scarlet);rect(c,-21,-152,42,14,scarlet);
    }else if(id==='ruin'){
      poly(c,[[-r,-h-5],[-40,-104],[-30,-121],[0,-88],[9,-57],[52,-35],[26,-93],[34,-111],[-6,-h-6]],charcoal);
      for(const i of [0,1,2])line(c,[[-62+21*i,-104],[-41+21*i,-164],[21*i,-177]],ink,4);
    }else tile(c,-r*.6,-h-19,r*1.2,19,white,slate);
  }else if(id==='van'){
    vehicle(c,r,cream);rect(c,-14,-122,28,8,scarlet);
    rect(c,-8,-69,14,35,scarlet);rect(c,-19,-58,36,14,scarlet);
  }else if(id==='trees'){
    for(let i=-1;i<=1;i++){
      const x=i*57;tile(c,x-6,-72,12,70,bronze,ink);
      oval(c,x,-69,32,42,pine,navy,3);oval(c,x-7,-80,24,27,'#88bd70');oval(c,x-11,-85,14,9,'#bad78c');
    }
  }else if(id==='stone'||id==='works'){
    for(let i=-1;i<=1;i++) {
      const x=i*r*.62;
      poly(c,[[x-r*.37,-2],[x-r*.33,-58],[x+6,-84+i*26],[x+r*.34,-39],[x+r*.4,-6]],slate,ink,3);
      poly(c,[[x-r*.37,-2],[x-r*.33,-58],[x+6,-84+i*26],[x-1,-31]],mist,null);
    }
  }else if(id==='tank'){
    tank(c,0,-3,r,94,silver,slate);stripes(c,-r,-71,2*r,22,gold);
  }else if(id==='siren'){
    tile(c,-9,-90,18,89,silver,slate);sconce(c,0,-99,scarlet);
  }else{
    for(const s of [-1,1])tile(c,s*(r-9)-6,-86,12,85,mist,glass);
    for(const y of [-83,-46])stripes(c,-r,y,2*r,22,gold);
    if(id==='lift')tile(c,-r,-16,2*r,11,mist,slate);
  }
}


function panel(c,x,y,w,h,body,edge){
  const k=12;
  poly(c,[[x+k,y],[x+w-k,y],[x+w,y+k],[x+w,y+h-k],[x+w-k,y+h],[x+k,y+h],[x,y+h-k],[x,y+k]],body,edge,3);
  line(c,[[x+5,y+26],[x+5,y+13],[x+14,y+5],[x+w*.49,y+5]],'#f7fffd88',3);
}
function scanner(c,x,y,r) {
  for(let i=0;i<4;i++)oval(c,x,y,r-i*r*.17,r-i*r*.17,null,i===2?pink:sky,i%2?1:3);
  for(let i=0;i<18;i++) {
    const a=TAU*i/18;
    line(c,[[x+r*.86*Math.cos(a),y+r*.86*Math.sin(a)],[x+r*Math.cos(a),y+r*Math.sin(a)]],white,2);
  }
  lozenge(c,x,y,r*.26,r*.26,sky,navy);
}
function sibylArt(c,b) {
  const r=b.w/2-5,id=b.id;
  const steel='#213952',ice='#4fb7c8',laser='#64fff7';
  if(id==='display') {
    for(const s of [-1,1]){
      const x=s*(r-8);
      tile(c,x-10,-169,20,165,mist,slate);
      rect(c,x-3,-157,6,123,sky);
      tile(c,x-19,-45,38,43,steel,navy);
      rect(c,x-12,-39,24,7,laser);
      poly(c,[[x-9,-42],[x-24,-190],[x+26,-190],[x+9,-42]],'#78ecff59',null);
    }
    panel(c,-r+6,-196,r*2-12,145,'#123b53e6',sky);
    panel(c,-r-9,-181,r*2+18,146,'#14445bc6',laser);
    for(let i=0;i<16;i++)rect(c,-r,-176+i*9,r*2,1,'#73fbff56');
    scanner(c,-24,-112,53);
    for(let i=0;i<14;i++){
      const len=18+(i*37)%33;
      rect(c,42,-160+i*8,len,3,i===7||i===8?pink:sky);
    }
    panel(c,-66,-44,132,40,navy,ice);
    for(let i=0;i<16;i++)rect(c,-54+i*7,-31+(i%3)*3,5,11,i===9?pink:laser);
  }else if(id==='blocks'||id==='city'||id==='glass') {
    const h=id==='city'?192:id==='glass'?143:162;
    panel(c,-r,-h,2*r,h-4,steel,navy);
    windows(c,8-r,12-h,2*r-13,h-48,6,6,'#3977a1',sky);
    for(const s of [-1,1]) {
      const x=s*(r-17);
      rect(c,x-3,5-h,6,h-26,navy);rect(c,x-1,5-h,2,h-28,laser);
    }
    panel(c,-r+12,-42,2*r-24,33,slate,navy);
    if(id==='glass'){
      poly(c,[[-r,-127],[r-17,-163],[r,-67],[9-r,-36]],'#286d88dc',sky,3);
      for(let j=0;j<7;j++)line(c,[[-r+17,-113+j*9],[r-27-j*9,-142+j*10]],j===3?pink:laser,3);
    }else if(id==='city') {
      for(let i=-1;i<=1;i++)pipe(c,[[i*27,-189],[i*27,-227+i*i*13]],5,slate,sky);
    }
  }else if(id==='sensors'||id==='eyes'){
    for(let i=-1;i<=1;i++) {
      if(id==='eyes'&&i!==0)continue;
      const x=i*r*.66,h=i?107:151;
      panel(c,x-23,-h,46,h-5,steel,ink);
      oval(c,x,-h,25,25,navy,ice);oval(c,x,-h,15,15,i?sky:pink,ink);
      flare(c,x-4,-h-5,i?sky:pink,22);
      rect(c,x-6,29-h,12,h-53,slate);rect(c,x-2,33-h,4,h-61,laser);
    }
  }else if(id==='chair'){
    panel(c,-37,-113,74,97,slate,ink);
    panel(c,-r,-48,r*2,32,steel,sky);tile(c,-13,-18,26,12,slate,ink);
    for(const s of [-1,1])tile(c,s*41-6,-72,12,42,slate,steel);
  }else if(id==='drones') {
    for(let i=0;i<2;i++){
      const x=(i-.5)*r*.78,y=-48-i*35;
      oval(c,x,y,45,24,slate,navy,4);panel(c,x-27,y-30,54,49,mist,navy);
      for(const s of [-1,1])rect(c,x+s*36-7,y-3,14,6,sky);
      dial(c,x,y,11,slate,i?sky:pink);
      flare(c,x,y,i?sky:pink);
    }
  }else{
    const h=id==='desk'?68:id==='slate'?83:115;
    panel(c,-r,-h,2*r,h-4,steel,ink);
    panel(c,8-r,8-h,2*r-16,h-28,navy,ice);
    if(id==='monitor')scanner(c,0,-66,31);
    else for(let j=0;j<4;j++)rect(c,15-r,15-h+j*8,2*r-32-j*4,4,j===1?pink:sky);
    tile(c,-r,-21,2*r,16,mist,slate);
  }
}

function turbine(c,x,y,r) {
  dial(c,x,y,r,mist,slate);
  for(let i=0;i<8;i++)at(c,x,y,()=>{
    c.rotate(i*TAU/8);
    poly(c,[[-1,-3],[r*.14,-r*.84],[r*.52,-r*.67],[r*.17,-7]],white,ink);
  });
  oval(c,x,y,9,9,sky,ink);
}
function card(c,x,y,s,col) {
  at(c,x,y,()=>{
    tile(c,-22,-33,44,66,cream,gold);
    floor(c,-16,-26,32,38,col);
    lozenge(c,0,-8,12,13,navy,white);
    rect(c,-15,17,30,7,cream);
  },s);
}
function deckArt(c,b) {
  const r=b.w/2-5,id=b.id;
  const pearl='#cee3e9',blue='#3157a0',ridge='#788eb1';
  if(id==='helm'){
    for(const s of [-1,1]){
      const x=s*124;
      poly(c,[[s*46,-35],[s*73,-133],[s*183,-193],[s*162,-71],[s*92,-27]],pearl,navy,5);
      poly(c,[[s*84,-97],[s*165,-162],[s*138,-78],[s*101,-66]],blue,navy,3);
      line(c,[[s*92,-86],[s*149,-134]],gold,6);
      turbine(c,x,-57,34);
    }
    panel(c,-72,-144,144,139,blue,navy);
    poly(c,[[-92,-155],[-56,-195],[56,-195],[92,-155],[66,-93],[-66,-93]],pearl,navy,5);
    poly(c,[[-83,-151],[-66,-170],[65,-170],[83,-151],[61,-122],[-61,-122]],slate,ink,3);
    for(let i=-2;i<=2;i++){
      const x=27*i;
      poly(c,[[x-12,-163],[x+10,-163],[x+8,-127],[x-9,-127]],i%2?sky:'#519ada',navy,2);
      line(c,[[x-6,-131],[x+6,-159]],white,2);
    }
    for(const x of [-35,0,35])pipe(c,[[x,-198],[x,-237+Math.abs(x)*.63]],6,ridge,pearl);
    tile(c,-54,-100,108,76,white,blue);
    lozenge(c,0,-72,39,42,gold,ink,4);lozenge(c,0,-72,27,32,blue);lozenge(c,0,-72,17,19,sky);
    for(let i=0;i<3;i++)tile(c,-66-i*8,-29+i*10,132+i*16,10,white,ridge);
  }else if(id==='pod'||id==='podB') {
    const col=id==='pod'?blue:scarlet;
    poly(c,[[-r,-104],[-r*.62,-143],[r*.62,-143],[r,-104],[r*.69,-10],[-r*.69,-10]],pearl,navy,4);
    panel(c,8-r,-121,2*r-16,68,col,navy);
    for(let i=-2;i<=2;i++)card(c,i*r*.31,-84,.49,i===0?sky:col);
    tile(c,-r*.72,-42,r*1.44,36,mist,slate);rect(c,-32,-32,64,7,gold);
  }else if(id==='radar'||id==='radarB'||id==='tail'){
    panel(c,-r*.69,-62,r*1.38,58,pearl,slate);
    pipe(c,[[0,-46],[0,-147]],14,blue,white);
    if(id==='tail') {
      poly(c,[[-9,-34],[r,-179],[r,-81],[21,-43]],pearl,ink,4);
      line(c,[[14,-80],[r-8,-136]],scarlet,8);
    }else {
      at(c,0,-122,()=>{
        c.rotate(id==='radar'?.49:-.49);
        oval(c,0,0,r,33,pearl,ink,4);oval(c,0,-14,r,20,blue,ink,4);
        pipe(c,[[0,-8],[0,-58]],6,ridge,white);oval(c,0,-61,8,8,gold,navy);
      });
    }
  }else if(id==='fan'||id==='wing') {
    panel(c,-r,-114,r*2,111,pearl,ink);turbine(c,0,-60,r*.76);
  }else if(id==='booth') {
    tile(c,-r,-111,r*2,110,white,blue);
    windows(c,8-r,-101,r*2-12,56,5,1,slate,sky);
    for(let i=-2;i<=2;i++)rect(c,i*27-9,-33,18,8,gold);
  }else if(id==='plate'){
    panel(c,-r,-62,2*r,56,blue,white);
    for(let i=-2;i<=2;i++)card(c,i*36,-46,.78,i%2?blue:scarlet);
  }else if(id==='packs'){
    tile(c,-r,-111,2*r,69,pearl,navy);
    floor(c,7-r,-102,2*r-14,53,'#55233e',gold);
    for(const i of [-1,1,0])at(c,i*28,-85+Math.abs(i)*11,()=>{
      c.rotate(i*.54);card(c,0,0,1.15,i?sky:scarlet);
    });
    tile(c,-r,-57,2*r,53,gold,blue);
    for(const s of [-1,1]){
      floor(c,s*(r-10)-5,-55,10,50,pearl);
      rect(c,s*(r-10)-3,-51,6,17,white);
      oval(c,s*(r-10),-14,3,3,navy);
    }
    lozenge(c,0,-35,23,20,gold,navy,3);
    lozenge(c,0,-35,12,11,scarlet,cream);
  }else{
    caseBox(c,-r,-4,r*2,45,slate,pearl);
    for(let i=-1;i<=1;i++)at(c,i*23,-73,()=>{c.rotate(i*.36);card(c,0,0,.98,i?blue:scarlet);});
  }
}

function sprout(c,x,y,w,h,s,col) {
  const body=[];
  for(let j=0;j<8;j++){
    const t=j/7;
    body.push([x+s*w*(t*.59+Math.sin(j*.93)*.4),y-h*t]);
  }
  for(let j=1;j<body.length;j++){
    const w=17-j*1.8;
    line(c,[body[j-1],body[j]],ink,w+4);
    line(c,[body[j-1],body[j]],col,w);
    line(c,[body[j-1],body[j]],'#ef947c',w*.29);
  }
  const [u,v]=body.at(-1);
  bud(c,u,v,13);oval(c,u,v-2,6,4,cream,ink);rect(c,u-1,v-5,3,7,ink);
}
function cityHallArt(c,b) {
  const r=b.w/2-6,id=b.id;
  const wall='#c7baa5',panelGrey='#686d6b',green='#365451';
  if(id==='mayor') {
    tile(c,-r,-162,r*2,157,cream,wall);
    windows(c,11-r,-141,2*r-19,94,15,4,green,mist);
    tile(c,-r-5,-171,2*r+10,14,cream,panelGrey);
    for(const s of [-1,1]){
      tile(c,s*74-9,-156,18,150,white,wall);
      tile(c,s*145-8,-151,16,146,mist,panelGrey);
    }
    tile(c,-64,-193,128,185,cream,panelGrey);
    windows(c,-56,-143,114,128,4,3,slate,green);
    dial(c,0,-175,19,green,white);line(c,[[0,-190],[0,-175],[10,-173]],ink,3);
    tile(c,-76,-85,152,14,cream,wall);
    for(let i=0;i<3;i++)tile(c,-65-i*8,-25+i*8,130+i*16,9,cream,panelGrey);
    for(let j=0;j<5;j++)sprout(c,55+j*16,-11,75+10*j,136+j*16,j%2?-1:1,scarlet);
    for(let i=0;i<6;i++)bud(c,99+44*Math.sin(i),-43-i*17,17);
  }else if(id==='archive'||id==='block'||id==='balcony') {
    const h=id==='archive'?162:134;
    tile(c,-r,-h,2*r,h-2,cream,wall);
    tile(c,-r-3,-h-8,r*2+6,11,white,panelGrey);
    windows(c,7-r,13-h,r*2-11,h-33,5,4,green,mist);
    if(id==='balcony'){
      tile(c,-r-2,-63,2*r+4,15,mist,green);
      for(let i=0;i<10;i++)rect(c,6-r+i*15,-91,5,29,panelGrey);
      rect(c,-r,-94,r*2,6,cream);
      sprout(c,-9,-18,63,131,-1,scarlet);
    }else tile(c,-25,-68,50,67,panelGrey,green);
  }else if(id==='auto') {
    vehicle(c,r,wall);tile(c,-24,-126,48,13,cream,scarlet);
    rect(c,-48,-51,104,13,ink);
  }else if(id==='stone'||id==='flag'){
    stone(c,-r,-40,r*2,38,slate,panelGrey);
    if(id==='flag'){
      pipe(c,[[0,-35],[0,-157]],7,panelGrey,mist);
      poly(c,[[4,-147],[57,-142],[51,-89],[4,-98]],white,navy,2);
      oval(c,30,-121,14,14,scarlet);
    }else{
      tile(c,-48,-106,96,76,cream,wall);
      for(let j=0;j<4;j++)rect(c,-29,-89+j*12,60-j*7,4,green);
    }
  }else if(id==='posts'){
    for(const s of [-1,1]){
      tile(c,s*18-9,-85,18,80,cream,scarlet);
      tile(c,s*18-11,-57,22,18,white,mist);
    }
  }else{
    stone(c,-r,-39,2*r,36,green,panelGrey);
    const count=id==='garden'?1:id==='bloom'?3:5;
    leaves(c,0,-28,r,82,green);
    for(let i=0;i<count;i++){
      const x=r*((i+.5)*2/count-1);
      sprout(c,x,-16,r*.56,112+17*i,i%2?1:-1,id==='vines'?'#964059':scarlet);
    }
    if(id==='bloom')bud(c,0,-138,32);
  }
}


function sprite(world,draw) {
  const buffers=new WeakMap();
  return (ctx,room,b,time,{player}={})=>{
    if(b.kind==='plinth')return;
    const base=b.y+b.h*.5,gateOpen=b.id==='pass'&&b.opened;
    const paint=c=>b.id==='pass'?lock(c,b,world):draw(c,b);
    ctx.save();ctx.translate(b.x,base+FOOT);
    if(player && player.y<base && player.y>base-323 && Math.abs(player.x-b.x)<=b.w*.5+24)ctx.globalAlpha*=.35;
    if(!gateOpen)oval(ctx,2,-5,b.w*.54,14,'#110e219e');
    let cache=buffers.get(ctx);
    if(!cache){cache=new Map();buffers.set(ctx,cache);}
    const key=gateOpen?'open':b.id,mid=Math.ceil(b.w*.5)+80;
    let layer=cache.get(key);
    if(!layer&&ctx.canvas?.ownerDocument) {
      layer=ctx.canvas.ownerDocument.createElement('canvas');
      layer.width=2*mid;layer.height=397;
      const brush=layer.getContext('2d');
      brush.translate(mid,354);paint(brush);cache.set(key,layer);
    }
    if(layer)ctx.drawImage(layer,-mid,-354);else paint(ctx);
    ctx.restore();
  };
}

function air(c,room,layout,time,{reducedMotion=false}={}) {
  const world=room.universe,t=reducedMotion?0:time,accent=palette[world][6];
  c.save();c.translate(0,FOOT);
  if(world===CELLS){
    for(let i=0;i<17;i++){
      const u=(i/17+t*.048)%1,x=566+992*u;
      const y=x<713?519+(x-572)*.54:x<822?599+(x-719)*1.56:x<1064?760+(x-822)*.24:807-33*(x-1064)/490;
      at(c,x,y+12*Math.sin(i+t*2),()=>{c.rotate(i+t*.45);corpuscle(c,0,0,9+i%3);});
    }
  }else if(world===OFFICE){
    const y=561+(t*46)%246;
    line(c,[[648,y],[878,y+18],[1100,y]],'#72fff790',7);
    line(c,[[648,y],[878,y+18],[1100,y]],white,1);
    for(let i=0;i<5;i++)rect(c,847+i*13,y+12,4,10,sky);
  }else if(world===HALL){
    for(let i=0;i<6;i++) {
      const r=6+3*Math.sin(i+t*2);
      bud(c,857+i*21+Math.sin(i)*50,550+i*28,r);
    }
  }else if(world===HOTEL){
    for(let i=0;i<12;i++){
      const a=i/12*TAU+t*.5;
      flare(c,819+116*Math.cos(a),753+49*Math.sin(2*a),accent,8);
    }
  }else if(world===KITCHEN){
    for(let i=0;i<15;i++){
      const dy=(i*17+t*16)%126;
      glow(c,823+39*Math.sin(i+dy*.038),615-dy,18+dy*.19,'#ffb4455c');
    }
  }else if(world===TUNNEL) {
    for(let i=0;i<15;i++){
      const u=(i/15+t*.53)%1,s=i%2?1:-1;
      line(c,[[862+s*(52+u*191),564+u*249],[858+s*(59+u*210),580+u*273]],i%2?pink:sky,3);
    }
  }
  for(let i=0;i<46;i++){
    const x=25+(i*919+t*(world===AIRSHIP?76:11))%1840,y=39+(i*67+1040-(t*(world===CITY?29:15))%1040)%1040;
    if(world===AIRSHIP&&i%7===0)at(c,x,y,()=>{c.rotate(i+t);card(c,0,0,.33,i%2?slate:scarlet);});
    else if(world===DEPOT&&i%5===0)at(c,x,y,()=>{c.rotate(i+t);rect(c,-5,-3,10,7,cream);});
    else if(world!==CELLS){glow(c,x,y,8,accent+'8a');rect(c,x,y,2+i%3,2,accent);}
  }
  c.restore();
}

function district(world,plan,paint,sprites,brief) {
  return {plan,ground,air,prop:sprite(world,paint),sprites,brief};
}


// The workshop uses one brief per independent sprite, including the two
// states of the shortcut. Sunken areas stay on the composite terrain layer.
export default {
  [CELLS]:district(CELLS,marrow,marrowArt,{
    bladder:'Réservoir de moelle. Cuve courte de porcelaine vanille à anse rouge, cerclages rubis et globule concave sur le hublot.',
    bubbles:'Collecteur gazeux. Trois fioles turquoise avec des reflets verticaux et des bagues crème. Faire dépasser le flacon central.',
    pump:'Répartiteur des globules. Deux cuves pâles aux ouïes horizontales encadrent une pompe à trois alvéoles portant chacune un disque rouge. Deux conduites coudées vermillon et cyan alimentent le mécanisme. Petit compteur à cases à la base.',
    lab:'Infirmerie de la moelle. Épais cylindre blanc à bride bleue, anse cyan et croix ivoire sur un médaillon de tôle marine.',
    plates:'Distributeur de plaquettes. Empiler six disques en décalant la tranche rouge sombre à chaque étage. Dessiner le creux et le reflet saumon sur le dessus.',
    valve:'Vanne du retour veineux. Volant pâle à six rayons et moyeu cerise sur un boîtier rond de métal émaillé.',
    stack:'Dépôt des globules. Quatre rondelles biconcaves épaisses, ombres bordeaux et surface presque orange, empilement légèrement instable.',
    gas:'Chariot à oxygène. Groupe compact de trois petits cylindres bleus à embouts d’acier, couvercles clairs en ellipse.',
    pass:'Valvule de tri. Deux piles roses à sommets lumineux portent trois lobes rouges et un losange d’arrêt. En position ouverte, conserver seulement les piles aux voyants verts.',
    bags:'Poches scellées. Trois colis écrus à bandeaux rouges avec une fiche de tri claire sur chaque face. Empiler deux à la base et un au sommet.',
    tank:'Collecteur de la voie basse. Petite cuve à col rouge, poignée de transport et voyant rond en forme de globule sur la face bombée.',
    packs:'Réserve de transport. Trois boîtes de livraison cyan fermées par un épais joint rouge, languettes sombres de part et d’autre des étiquettes.'
  },'À la sortie de la moelle rouge, l’aller artériel en corail croise un canal bleu. Suivre les flèches entre les deux trémies de globules jusqu’à la grosse pompe aux tuyaux coudés. Longer le bassin veineux au sud pour retrouver la voie qui contourne la valvule de tri à l’est.'),

  [HOTEL]:district(HOTEL,eighth,hotelArt,{
    down:'Escalier descendant. Rampe de bois poli resserrée vers le bas, tapis grenat aux nez de marche dorés et flèche claire pointant vers le sol.',
    pass:'Cordon du huitième. Un câble d’or à glands cramoisis, marqué d’un losange au centre, tendu entre deux montants de bois sombre. Faire disparaître le cordon quand les lampes virent au vert.',
    roomA:'Chambre du palier ouest. Lambris verticaux rayés, plaque au chiffre huit et poignée à droite sur une porte de bois à deux panneaux. Deux appliques chaudes.',
    elevator:'Ascenseur sans fin. Doubles portes d’acier clair sur mur d’acajou rayé. Mettre deux flèches et un huit lumineux en laiton au-dessus du linteau, deux lampes carrées de part et d’autre et les boutons à droite.',
    roomB:'Chambre du palier est. Placer la poignée à gauche de la porte, un huit de laiton sur le linteau et une applique couleur miel sur chaque montant. Bois brun et rouge.',
    up:'Escalier remontant. Large volée couverte de moquette grenat et bordée de marches beiges. La plaque noire indique la montée par une flèche ivoire.',
    laundry:'Chariot du personnel. Deux petites roues, deux plateaux de bois et cinq draps pliés aux bandes alternativement crème et beige.',
    vase:'Bouquet du palier. Fleurs rouges et crème en éventail dans un vase beige à cercles de laiton et ouverture étroite.',
    roomService:'Desserte des chambres. Cloche d’argent à bouton doré sur un plateau de bois verni. Deux montants de métal fin et deux roulettes sombres.',
    cabinet:'Meuble de réception. Quatre tiroirs rouge sombre à poignées plates dorées sur une façade en bois verni avec liseré beige.',
    sofa:'Banquette du hall. Deux gros coussins grenat à passepoil corail, dossier rectangulaire haut et accoudoirs étroits en bois brun.',
    cases:'Bagages oubliés. Trois malles à coins bruns sanglées de métal ocre. Échelonner les hauteurs de gauche à droite.',
    machine:'Distributeur de boissons du huitième. Caisson rouge à quatre vitrines bleues, rangées de canettes claires et niche de retrait noire en bas.'
  },'Les deux ailes du huitième étage se rejoignent sur un huit de passementerie dorée. L’ascenseur aux reflets froids est pris entre deux portes presque identiques aux poignées inversées. Les escaliers indiquent des sens opposés mais redonnent sur les mêmes tapis rouges. Passer par les chariots pour éviter le cordon ouest.'),

  [TUNNEL]:district(TUNNEL,shono,mistArt,{
    shrine:'Oratoire de la famille Ayase. Deux pans de toiture vert pétrole superposés, double porte vermillon à barreaux de papier pâle, deux lanternes et trois marches de pierre.',
    portal:'Bouche de Shono. Voûte massive de pierre bleu vert enchâssée dans un mur de soutènement. Enfoncer six arches violettes et magenta en perspective vers un point de fuite noir, entre deux rampes lumineuses. Coller des bandelettes claires à traits rouges sur les claveaux.',
    cedar:'Cèdres de montagne. Trois fûts de bois sombre dont le central domine, étages de branches basses en triangles alternant deux verts froids.',
    torii:'Porche du sanctuaire. Deux grands poteaux vermillon à pieds noirs, double traverse de bois et toit incurvé sombre. Deux points de lumière rose sous le linteau.',
    pole:'Poteau de bord de route. Fût sombre sur socle de pierres, petite traverse couleur miel et deux lanternes magenta.',
    arch:'Petit porche du sentier. Portique bas à montants rouges cerclés de noir et plaque d’offrande centrale sous deux traverses relevées aux extrémités.',
    pass:'Corde de protection. Huit bandelettes crème pendent entre les montants de bois coiffés de rouge. Retirer bandelettes et corde à l’ouverture, allumer en vert les deux pointes.',
    drums:'Tambour votif. Cylindre rouge surmonté d’une peau ivoire cerclée. Large bande claire à losange rouge sur le fût.',
    rail:'Glissière de montagne. Cinq montants métalliques courts, deux rails vert grisé et arêtes pâles tout le long.',
    stone:'Bornes du chemin. Trois stèles moussues en blocs de pierre, celle du milieu plus haute, chacune avec une plaque sombre à tranche dorée.',
    cones:'Balisage du virage. Cinq cônes rouge vif à bandes réfléchissantes blanches, sur des bases épaisses bleu nuit.',
    lamp:'Lanterne du chemin sacré. Petit toit de tuiles vertes, deux lampions roses aux reflets vifs et poteau mince sur une base carrée en pierre.'
  },'À Shono, les traits roses du souffle se déploient depuis les arches emboîtées du tunnel. Les chevrons jaunes font remonter la chaussée entre les cèdres et le petit oratoire. La route en lacets du nord rejoint la descente du grand portique. À l’ouest, les talismans ferment la traverse courte au-dessus du talus.'),

  [DEPOT]:district(DEPOT,yellowBox,depotArt,{
    crane:'Grue de déchargement. Fût triangulé jaune, cabine vitrée sombre et bras horizontal avec crochet noir suspendu à droite. Signaler le pied par des bandes de sécurité.',
    bins:'Conteneur du dépôt. Profil plat de tôle plissée ocre, cadre gris, fiche pâle près du coin supérieur gauche et diagonales noires à la base.',
    shed:'Portail de Yellow Box. Large hangar de tôle jaune cannelée, toit bas en trapèze, onze impostes en bandeau et grandes ouïes noires. Laisser le rideau métallique à demi descendu. Deux lampes de quai et seuil à piquets rayés.',
    bay:'Porte secondaire. Encadrement étroit de tôle jaune, traverse d’acier gris et volet à neuf lames horizontales fermé au ras du sol.',
    drums:'Fûts du dépôt. Trois bidons de métal rouillé à cerceaux anthracite. Celui du milieu plus haut, couvercles en ellipse et lumière pâle sur la gauche.',
    cargo:'Caisse de transit. Conteneur court à côtes verticales jaunes, rebord saillant en acier, talon à bandes obliques et petite fiche d’expédition.',
    truck:'Chariot de levage. Carrosserie jaune sale et brune, roues trapues, cabine sombre et montant de fourche à droite. Bandeau de danger sur le flanc.',
    crate:'Caisses de chargement. Pile étroite de trois colis brun ocre à couvercles jaune vif, petits cartouches papier et lanières verticales.',
    pass:'Barrière d’accès au quai. Deux traverses rayées de noir entre montants gris et jaunes. Lever les traverses à l’ouverture, garder les fûts coiffés de balises vertes.',
    post:'Feu de manutention. Colonne jaune sur un petit socle aux bandes de sécurité noires et feu rouge sous capot de laiton.',
    cage:'Cage de stockage. Cadre métallique gris à hauts barreaux bleu sombre, plaque de livraison ivoire et bordure basse jaune et noire.',
    dock:'Conteneur du quai sud. Très long caisson jaune et ocre en tôle nervurée sur une plinthe bicolore. Étiquette claire à gauche.',
    safe:'Coffre du chef de quai. Boîtier gris foncé, porte en acier bleuté et large cadran de combinaison argent avec trait noir oblique.',
    boxes:'Colis du quai bas. Trois grandes caisses ocre aux couvercles jaunes débordants. Doubles sangles sombres et fiches claires à hauteur des serrures.'
  },'Au seuil de l’entrepôt Yellow Box, les stries de sécurité sur le béton mènent au rideau de fer. Des feuilles blanches traversent les empreintes des pneus dans la cour. La voie de grue coupe les rails du fret. Pour rejoindre le quai sans franchir la barrière est, longer le conteneur au nord.'),


  [KITCHEN]:district(KITCHEN,cauldron,kitchenArt,{
    nest:'Champignonnière. Un large chapeau rouge entouré de deux chapeaux jaunes plus petits, taches pâles et feuilles en éventail à la base.',
    arches:'Voûte occidentale. Mur de pierres vertes, cintre aux claveaux plus clairs et escalier qui se perd dans le noir. Feuillage à droite sur le linteau.',
    soup:'Cuisine de fortune. Grande marmite ronde en fonte suspendue à une traverse entre deux perches couleur miel. Deux poignées, une louche et des légumes jaunes et verts dans le bouillon rouge. Flammes sur un foyer de pierres et petits filets de vapeur.',
    archesB:'Voûte orientale. Arc maçonné entre deux torches, marche en retrait et claveaux clairs. Une fougère déborde du côté gauche de la corniche.',
    ruins:'Colonnes brisées. Trois piles de petits blocs vert de gris, hauteurs croissantes et éclat de feuillage sur les premiers rangs.',
    fern:'Fougères des souterrains. Longues palmes de deux tons de vert sur trois dés de pierre à corniches pâles.',
    wine:'Tonneaux des cuisines. Trois barriques de bois roussâtre à cercles foncés avec une grande hauteur au centre.',
    pass:'Porte du cellier. Deux planches de bois aux renforts obliques et losange central entre deux poteaux. Libérer le passage entre les poteaux aux voyants verts.',
    knife:'Billot. Un lourd couperet gris à lame trapézoïdale fiché dans un petit bloc de bois cerclé de cuivre.',
    oven:'Four de campagne. Voûte basse à pierres vertes. Éclairer le fond par une rangée de flammes et les bûches croisées.',
    loaf:'Panière de pain. Cinq miches dorées debout, trois entailles chacune, dans une caisse de bois sombre.',
    meat:'Séchoir de la réserve. Trois provisions suspendues en rouge et brun sous une traverse dorée soutenue par deux poteaux.',
    cap:'Champignons du garde-manger. Chapeaux fuchsia piquetés de crème, pieds courts et feuilles dressées contre le chapeau central.'
  },'Une cuisine à ciel de pierre entre deux volées de marches. Le feu du chaudron se reflète dans les dalles moussues. Descendre la galerie des provisions en passant entre le puits et le séchoir ou prendre les gradins du nord pour contourner la porte du cellier.'),

  [CITY]:district(CITY,cityA,towerArt,{
    slab:'Tour de bureaux. Façade haute aux six travées de verre bleu, lignes de béton blanc, caisson technique sur le toit.',
    heroes:'Tour de l’Association. Haut noyau fortifié à étages saillants et cinq antennes de tailles décroissantes. Deux ailes cylindriques à bandeaux blancs, contreforts inclinés et portail noir derrière un blason angulaire jaune. Large socle à vitrage bleu.',
    hospital:'Hôpital de quartier. Immeuble de béton clair et verre froid. Une haute plaque ivoire portant une croix rouge dépasse du toit.',
    ruin:'Tour fracturée. Plaie oblique de béton sombre entre les baies bleues, étage ouvert et trois fers tordus vers le haut.',
    stone:'Éboulis du carrefour. Trois éclats de béton bleuté aux arêtes coupantes avec une grande facette claire sur la gauche.',
    van:'Véhicule de secours. Carrosserie crème à croix rouge et gyrophare rectangulaire. Roues à enjoliveurs d’acier.',
    bars:'Interdiction de chantier. Deux robustes traverses jaunes rayées de noir sur deux pieds d’acier bleui.',
    lift:'Monte-charge du rempart. Deux rails de guidage verticaux, plate-forme basse et deux bandes de danger jaune et noir.',
    pass:'Portique de la rocade. Deux lisses à stries noires et un losange rouge entre deux montants de béton. Escamoter les lisses et allumer deux feux verts après déverrouillage.',
    siren:'Balise d’alerte. Mât de béton mince et feu rouge serti dans une lampe carrée au sommet.',
    works:'Démolition de la rue basse. Trois grands blocs brisés, bases irrégulières et faces claires aux ombres bleu ardoise.',
    tank:'Cuve de chantier. Réservoir d’acier clair à couvercle bleu et bandeau de signalisation jaune rayé de noir.',
    trees:'Alignement du parc. Trois petits arbres en boule aux couronnes émeraude éclairées de vert tendre, troncs courts.'
  },'Les avenues de la ville A se dédoublent autour d’un point d’impact étoilé. Les deux passages piétons encadrent la grande perspective de la tour fortifiée. Prendre la rocade derrière l’hôpital pour atteindre la sortie orientale malgré les travaux.'),

  [OFFICE]:district(OFFICE,sibyl,sibylArt,{
    blocks:'Bloc administratif. Façade bleue quadrillée de fenêtres derrière deux minces rubans cyan. Socle biseauté gris.',
    glass:'Vitrine holographique oblique. Panneau de texte flottant turquoise, ligne d’alerte rose et reflets du bâtiment de verre en arrière.',
    display:'Console de Sibyl. Deux grands écrans transparents décalés entre des colonnes lumineuses. Tracer quatre cercles gradués autour d’un losange, ajouter des barres de lecture cyan et rose à droite et un analyseur sonore à la base.',
    sensors:'Batterie de mesure. Trois lentilles sur des piliers d’acier étroits. Le capteur central rose domine les deux bleus.',
    pass:'Contrôle de sortie. Cinq faisceaux cyan entre deux piliers d’acier avec un arrêt rouge au milieu. Couper les faisceaux à l’ouverture et éclairer les extrémités en vert.',
    city:'Tour du bureau. Haut volume de fenêtres froides, fins reflets cyan verticaux et trois antennes au sommet.',
    eyes:'Capteur latéral. Une grande lentille rose à reflet blanc sur un fût étroit doté d’une fente turquoise.',
    desk:'Poste de contrôle. Large console basse carénée à écran noir, barres de diagnostic et bande lumineuse rose.',
    slate:'Terminal individuel. Petit écran de lecture à coins biseautés, quatre lignes de données et rebord bleu clair.',
    monitor:'Moniteur de sortie. Mire de cercles turquoise et magenta sur un terminal de contrôle bleu nuit.',
    chair:'Siège de supervision. Haut dossier ardoise, deux accoudoirs gris et coussin au rebord luminescent.',
    drones:'Drones de surveillance. Deux appareils lenticulaires gris à courtes ailes bleues. Décaler les hauteurs et séparer les objectifs rose et bleu.',
    lock:'Boîtier de sûreté. Console verticale à coque bleue biseautée, bandeau métallique bas et mire de lignes colorées.'
  },'Au Bureau de la Sécurité publique, une mire cyan émerge du béton entre les lentilles de lecture. Les circuits lumineux longent les façades holographiques et se brisent en biais vers la boucle de contrôle. Passer par la coursive extérieure pour contourner le portique au nord-est.'),

  [AIRSHIP]:district(AIRSHIP,battleCity,deckArt,{
    radar:'Antenne de proue. Double ellipse blanche et bleue penchée vers la droite, bras à capuchon doré et socle bleu biseauté.',
    pod:'Podium bleu. Cinq cartes à liserés dorés sur une console bleue encastrée dans un châssis blanc incliné.',
    helm:'Passerelle du dirigeable. Dessiner une cabine prismatique à cinq fenêtres turquoise sous trois antennes. Deux ailerons blancs relevés striés de bleu et d’or au-dessus de turbines argent. Grand double losange bleu au centre du portail.',
    podB:'Podium rouge. Console trapézoïdale de métal nacré avec écran carmin montrant cinq cartes debout et barre de lecture jaune.',
    radarB:'Parabole arrière. Réflecteur blanc incliné vers la gauche sur une hampe bleue, tête jaune et support d’acier.',
    fan:'Turbine du pont. Huit pales blanches et moyeu cyan dans un cadre carré aux angles coupés.',
    wing:'Prise d’air de la proue. Carter blanc resserré autour d’une hélice de métal clair sur fond ardoise.',
    pass:'Champ de protection. Cinq lignes or sur le portillon de pont, losange rouge au milieu. Éteindre le champ et garder les piliers aux sommets verts en position ouverte.',
    cards:'Boîte de cartes. Trois rectangles dorés en éventail, deux bleus et un rouge, ouverts au-dessus d’un étui de métal.',
    booth:'Cabine du pont. Cinq baies horizontales sur un mur bleu bordé de blanc et cinq voyants jaunes au pied.',
    packs:'Malle de duel. Coffre bleu ouvert à bretelles d’acier et fermoir en losange rouge. Déployer trois cartes à bord doré en éventail sur le velours du couvercle.',
    plate:'Plateau escamoté. Cinq logements occupés par des cartes bleues et rouges sur une plaque à coins biseautés.',
    tail:'Empennage. Ailette blanche à trait rouge oblique dressée sur un mât de métal bleu derrière le carénage.'
  },'Sur le dirigeable de Battle City, deux rangées de cinq emplacements se font face sur le plateau de duel. Le losange central est aligné sur la cabine aux turbines jumelles. Les coursives rouge et bleue encadrent la table puis divergent vers la coursive de service. Le passage de proue ouvre un accès court au radar.'),

  [HALL]:district(HALL,council,cityHallArt,{
    archive:'Archives municipales. Haut bloc beige à corniche grise et fenêtres vert foncé. Porte vitrée à encadrement large.',
    block:'Annexe administrative. Quatre étages de baies vertes, bandeau de béton en relief et porte basse presque noire.',
    mayor:'Mairie contaminée. Deux ailes de béton beige à fenêtres vertes et avant-corps à horloge. Au-dessus du perron, des tiges organiques cramoisies se recourbent sur les fenêtres de droite. Ajouter quelques nodules luisants entre les tiges.',
    balcony:'Bureau du conseil. Rambarde métallique aux barreaux fins et extension organique rouge grimpant devant les vitres.',
    roots:'Racines parasites. Cinq excroissances rouge sombre contournent les feuilles du massif de pierre. Pointes en bourgeons à iris clairs.',
    bloom:'Floraison de la façade. Trois tiges minces autour d’un bulbe rouge à reflets orangés, sur une courte jardinière.',
    flag:'Drapeau du parvis. Mât métallique haut sur un socle de pierre. Pavillon crème à disque rouge sur la droite.',
    auto:'Voiture de surveillance. Berline de profil aux flancs crème et noirs. Gyrophare rouge et reflets bleus sur les vitres.',
    pass:'Barrière d’évacuation. Deux traverses rayées et un panneau rouge entre deux fûts de béton clair. Ôter les traverses au déverrouillage, garder les fûts aux témoins verts.',
    posts:'Bornes de sécurité. Deux plots rouges à manchons blancs serrés contre le bord de l’allée.',
    stone:'Monument du square. Dalle verticale de grès pâle avec quatre lignes gravées sur un socle de pierre grise.',
    garden:'Jardinière isolée. Palmes vert sombre et unique pointe vermillon qui dépasse au centre d’un bac de pierres.',
    vines:'Buisson de l’annexe. Cinq lianes de couleur lie-de-vin aux segments clairs émergent entre des feuilles lancéolées.'
  },'Le parvis de la mairie descend en gradins vers une faille dans les dalles. Sous l’horloge, l’aile droite se couvre de lianes et le pavement se soulève entre les racines. Depuis le parking rejoindre le square par les allées obliques, puis les archives en contournant la barrière orientale.')
};
