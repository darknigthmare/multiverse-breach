// Approaches from the eastern and southern promenades remain available with
// the gate down. Each northern route carries its district's five race stops.
import { path, block, run, site } from './mosaicStreetPlans.js';
import { STREET_ROUTES } from './mosaicStreetRoutes.js';
import { MOSAIC_PERSON_FOOT_OFFSET as FOOT } from './mosaicCityRuntime.js';
import { drawBiomeGround } from './mosaicBiomeGround.js';
import { at, floor, glow, line, oval, poly, rect, stone, TAU } from './mosaicFacadeBrushes.js';

const BEN='Ben 10', TOKYO='Godzilla', BAY='Godzilla The Animated Series';
const BRIDGE='Cloverfield', STAR='Le Cinquième Element', MIB='Men in Black';
const TITANS='Teen Titans', DARK='The Batman Who Laughs';

const high=(id,...args)=>block(id,'tower',...args);
const low=(id,...args)=>block(id,'kiosk',...args);
const rock=(id,...args)=>block(id,'planter',...args);
const gate=(x,y,w=100)=>block('pass','gate',x,y,w,42);
const sprint=(world,road,...stops)=>run(...STREET_ROUTES[world].slice(3),...stops.map(i=>road[i]));

// Outside the campground a switchback follows the creek. Inside it, follow
// the ring round the embers, or branch off through either tent clearing.
function camp(){
  const pines=[[180,245],[289,136],[452,136],[594,278],[690,278],[838,130],[1001,130],[1132,261],[1327,261],[1475,113],[1608,113],[1740,245]];
  return {
    landmarks:[
      high('lookout',223,420,188,166),rock('pines',477,413,183,152),
      low('camper',840,436,354,167),low('tent',1170,437,196,160),
      rock('boulder',1414,412,136,135),high('tree',1649,424,96,137),
      low('picnic',241,636,205,109),low('fire',730,657,93,76),
      gate(1538,649),rock('logs',1442,637,74,55),rock('saplings',1652,651,118,123),
      rock('water',278,911,151,108),low('map',590,916,112,106),
      low('trailer',1138,929,228,129),rock('grove',1442,918,154,117)
    ],
    sites:[site('A',289,136,'Sentier des résineux','Pine trail'),site('B',1740,812,'Virage de la route','Road bend')],
    flow:sprint(BEN,pines,1,3,5,7,9),
    paths:[
      path('spruce',62,...pines),
      path('creek',65,[180,245],[76,349],[76,916],[180,1040],[1740,1040],[1740,812]),
      path('exit',91,[1740,245],[1817,322],[1817,735],[1740,812],[1575,812],[1320,733],[1044,775],[858,773],[728,809],[520,744],[415,744],[310,791],[76,791]),
      path('west',64,[289,136],[355,256],[355,535],[76,535]),
      path('shade',61,[594,278],[614,318],[614,545],[355,535]),
      path('grill',51,[355,535],[415,595],[415,1040]),
      path('hollow',66,[614,545],[754,579],[894,565],[1044,565],[1044,775]),
      path('wheels',52,[1001,130],[1044,279],[1044,565]),
      path('bonfire',59,[614,545],[555,634],[570,709],[728,809],[864,727],[894,565]),
      path('lantern',53,[728,809],[820,910],[820,1040]),
      path('camp',59,[1044,565],[1170,580],[1310,544],[1310,290],[1327,261]),
      path('east',54,[1310,544],[1538,544],[1538,291],[1475,113]),
      path('trail',56,[1310,544],[1320,733],[1320,1040]),
      path('timber',58,[1538,544],[1538,812]),
      path('edge',45,[1538,544],[1817,544]),path('bench',61,[1575,812],[1623,894],[1623,1040])
    ]
  };
}

// A giant three-toed crater breaks the intersection at the foot of the
// broadcast mast. A lane on either side keeps the evacuation routes intact.
function evacuate(){
  const bypass=[[180,245],[180,92],[605,92],[605,248],[821,248],[964,105],[1140,105],[1263,228],[1550,228],[1550,128],[1740,128],[1740,245]];
  return {
    landmarks:[
      high('offices',238,418,181,160),low('railcar',530,419,237,157),
      high('mast',808,441,218,155),high('lean',1117,443,238,141),
      high('shop',1385,432,128,173),high('hotel',1644,397,143,147),
      low('bus',263,644,192,103),low('roadwork',490,660,94,83),
      low('tanker',1670,639,119,124),
      gate(1508,423,110),rock('concrete',274,900,168,122),low('siren',652,902,91,99),
      low('wagon',1114,922,225,129),rock('wreck',1428,913,165,116),rock('glass',928,648,86,79)
    ],
    sites:[site('A',180,245,'Rocade nord','Northern bypass'),site('B',1740,1040,'Couloir de secours','Rescue corridor')],
    flow:sprint(TOKYO,bypass,2,3,5,7,9),
    paths:[
      path('bypass',76,...bypass),
      path('avenue',106,[180,245],[74,351],[74,804],[180,1040],[1740,1040],[1740,812],[1810,742],[1810,315],[1740,245]),
      path('station',64,[378,92],[378,550],[74,550]),
      path('rail',68,[605,248],[675,318],[675,550],[378,550]),
      path('radio',57,[964,105],[964,550],[675,550]),
      path('dispatch',72,[1263,228],[1278,257],[1278,550],[964,550]),
      path('tower',66,[1508,228],[1508,550],[1278,550]),
      path('refuge',60,[1508,550],[1810,550]),
      path('street',111,[74,804],[395,804],[516,759],[755,759],[820,813],[1126,813],[1300,752],[1567,752],[1740,812]),
      path('track',55,[378,550],[395,611],[395,1040]),
      path('narrow',57,[675,550],[580,645],[580,759],[552,911],[552,1040]),
      path('taxi',68,[675,550],[794,669],[794,759],[820,813],[820,1040]),
      path('arc',61,[964,550],[1026,612],[1026,709],[1126,813]),
      path('junction',78,[1278,550],[1300,752],[1300,1040]),
      path('sidestreet',57,[1508,550],[1567,609],[1567,752],[1616,801],[1616,1040])
    ]
  };
}

// Three staggered slips surround the research pier. The floating southern
// dock has a narrow section through the booms, with a way round the stern.
function inlet(){
  const slips=[[180,245],[301,245],[301,135],[537,135],[537,241],[867,241],[867,108],[1076,108],[1076,254],[1479,254],[1479,144],[1635,144],[1635,245],[1740,245]];
  return {
    landmarks:[
      low('hut',205,405,193,166),high('crane',474,418,154,184),
      low('ship',826,451,414,134),high('dish',1182,435,171,162),
      high('lab',1450,416,179,187),low('buoys',1664,439,112,126),
      low('ribs',235,632,190,103),low('skiff',1632,672,156,95),
      rock('reef',285,898,232,114),low('pilot',555,916,106,135),
      gate(686,923,110),low('capstan',771,923,54,108),
      low('sonar',1111,923,208,129),low('cargo',1409,929,170,102)
    ],
    sites:[site('A',301,135,'Quai des marées','Tide gauge'),site('B',1740,812,'Bassin des sondes','Probe basin')],
    flow:sprint(BAY,slips,2,4,6,8,10),
    paths:[
      path('slips',76,...slips),
      path('quay',83,[180,245],[62,245],[62,1040],[1740,1040],[1740,245]),
      path('seawall',65,[301,245],[353,297],[353,540],[62,540]),
      path('tender',60,[537,241],[586,290],[586,560],[353,560],[353,540]),
      path('wake',67,[586,560],[711,560],[767,616],[921,616],[977,560],[1069,560],[1069,254],[1076,254]),
      path('radar',60,[1069,560],[1322,560],[1322,254]),
      path('radio',61,[1322,560],[1576,560],[1576,245],[1635,245]),
      path('buoy',64,[1576,560],[1740,560]),
      path('seine',79,[62,738],[437,738],[510,811],[781,811],[841,751],[1128,751],[1189,812],[1740,812]),
      path('diving',48,[353,560],[437,644],[437,738],[450,822],[450,1040]),
      path('boom',64,[586,560],[686,660],[686,1040]),
      path('mooring',59,[841,751],[879,713],[879,616]),
      path('boat',54,[879,713],[879,1040]),
      path('winch',65,[1069,560],[1069,751]),
      path('samples',67,[1322,560],[1265,617],[1265,1040]),
      path('fender',52,[1576,560],[1472,664],[1472,812],[1544,884],[1544,1040])
    ]
  };
}

// The deck splits around the twin stone piers and a wrecked line of traffic.
// Use the diagonal wooden ramp to cross the median or run down the flank.
function span(){
  const cables=[[180,245],[329,96],[478,96],[620,238],[808,238],[912,134],[1051,134],[1155,238],[1380,238],[1520,98],[1593,98],[1740,245]];
  return {
    landmarks:[
      low('squad',247,403,190,178),low('van',543,423,221,157),
      high('arches',893,445,312,148),low('taxi',1197,429,165,160),
      low('truck',1461,403,194,152),high('anchor',1664,440,108,155),
      rock('debris',231,648,168,91),low('cones',492,644,83,91),
      gate(382,648,114),low('taxi-s',1601,631,219,106),
      high('post',250,903,146,153),low('sedan',570,917,247,127),
      high('lamp',1082,916,111,148),low('wreck',1390,926,218,139)
    ],
    sites:[site('A',329,96,'Attache des câbles','Cable saddle'),site('B',1740,1040,'Rampe de Brooklyn','Brooklyn ramp')],
    flow:sprint(BRIDGE,cables,1,3,5,7,9),
    paths:[
      path('rope',66,...cables),
      path('river',73,[180,245],[69,356],[69,929],[180,1040],[1740,1040],[1740,812]),
      path('rail',79,[1740,245],[1815,320],[1815,737],[1740,812]),
      path('cable-w',55,[329,96],[382,322],[382,552]),
      path('stanchion',54,[620,238],[695,313],[695,552]),
      path('tower',53,[1051,134],[1081,164],[1081,552]),
      path('support',60,[1380,238],[1325,293],[1325,552]),
      path('wire',46,[1593,98],[1593,552]),
      path('inbound',92,[69,552],[1815,552]),
      path('outbound',98,[69,759],[744,759],[804,819],[1220,819],[1280,759],[1687,759],[1740,812]),
      path('swing',57,[382,552],[382,1040]),
      path('walk',70,[695,552],[895,752],[1153,752],[1325,580],[1325,552]),
      path('switch',65,[695,552],[695,643],[579,759]),
      path('south',63,[744,759],[806,821],[806,1040]),
      path('tram',60,[1081,552],[920,713],[920,819]),
      path('run',54,[1153,752],[1220,819],[1220,1040]),
      path('ambulance',56,[1325,552],[1441,668],[1441,759],[1590,908],[1590,1040])
    ]
  };
}

// A fan of brass-edged stairways sweeps towards the upper promenade. The
// staterooms are open at both ends, with a curtain on the shorter VIP route.
function liner(){
  const wave=[[180,245],[273,152],[420,116],[561,137],[695,260],[815,260],[901,174],[1038,174],[1124,260],[1289,260],[1422,127],[1592,116],[1740,245]];
  return {
    landmarks:[
      high('cabin',225,428,161,182),low('piano',492,426,212,159),
      high('stage',814,441,313,151),high('flare',1163,433,205,158),
      high('suite',1469,414,219,179),high('vase',1677,411,89,181),
      low('chaise',222,644,181,99),low('bowl',726,649,103,87),
      low('bar',1473,645,127,116),gate(1592,645,103),low('plume',1695,636,92,120),
      low('seats',248,914,184,121),low('harp',578,913,121,125),
      low('keys',1084,920,149,154),low('table',1411,925,207,129)
    ],
    sites:[site('A',420,116,'Foyer supérieur','Upper foyer'),site('B',1740,812,'Coursive du salon','Lounge deck')],
    flow:sprint(STAR,wave,2,4,6,9,11),
    paths:[
      path('crescent',83,...wave),
      path('port',78,[180,245],[80,345],[58,565],[58,812],[98,958],[180,1040],[1740,1040],[1740,812]),
      path('balance',64,[1740,245],[1826,331],[1840,556],[1820,732],[1740,812]),
      path('wings',53,[273,152],[346,299],[346,562],[58,562]),
      path('bass',57,[561,137],[625,273],[625,542],[479,542],[346,562]),
      path('balcony',91,[625,542],[806,585],[1008,542],[1008,278],[1038,174]),
      path('curtain',64,[1008,542],[1198,563],[1325,542],[1325,224]),
      path('lounge',68,[1325,542],[1592,542],[1612,522],[1612,265],[1592,116]),
      path('window',47,[1592,542],[1840,556]),
      path('foyer',87,[58,812],[180,761],[492,761],[696,804],[821,825],[995,804],[1199,761],[1592,761],[1740,812]),
      path('plush',60,[346,562],[427,643],[427,761],[412,933],[370,1040]),
      path('lower',63,[625,542],[612,686],[696,804],[741,896],[741,1040]),
      path('carpet',97,[806,585],[868,647],[821,825],[916,920],[916,1040]),
      path('box',67,[1008,542],[1136,670],[995,804]),
      path('gold',60,[1325,542],[1199,761],[1260,822],[1260,1040]),
      path('vip',66,[1592,542],[1592,1040])
    ]
  };
}

// White concourse divided by two baggage carousels. The arrival strip
// folds back on itself beside the windows onto the launch floor.
function customs(){
  const security=[[180,245],[353,245],[353,126],[551,126],[551,222],[739,222],[739,101],[960,101],[960,222],[1171,222],[1171,126],[1461,126],[1461,245],[1740,245]];
  return {
    landmarks:[
      low('seat',202,414,194,163),high('lift',467,412,177,177),
      high('planet',720,439,168,151),high('screen',1021,439,280,162),
      high('pods',1418,409,182,161),low('kiosk',1631,420,145,185),
      low('bags',232,639,210,124),low('belt',1601,631,215,132),
      low('hatch',305,909,143,112),low('chair',639,932,166,107),
      low('camera',1080,915,137,135),low('rail',1301,915,122,109),
      gate(1428,913,123),low('scanner',1579,905,164,103)
    ],
    sites:[site('A',180,245,'Contrôle des arrivées','Arrivals check'),site('B',1740,1040,'Comptoir de transit','Transit desk')],
    flow:sprint(MIB,security,1,3,6,9,12),
    paths:[
      path('queue',69,...security),
      path('customs',87,[180,245],[74,245],[74,1040],[1740,1040],[1740,245]),
      path('seating',66,[353,245],[353,541],[74,541]),
      path('lift',64,[551,222],[596,267],[596,541],[353,541]),
      path('border',72,[739,222],[844,327],[844,541],[596,541]),
      path('track',83,[1171,222],[1236,287],[1236,541],[844,541]),
      path('pod',52,[1461,245],[1543,327],[1543,541],[1236,541]),
      path('camera',59,[1543,541],[1740,541]),
      path('bags',90,[74,758],[461,758],[524,821],[1202,821],[1258,765],[1740,765],[1740,812]),
      path('loop',58,[353,541],[420,608],[420,758],[461,758],[461,1040]),
      path('hall',61,[596,541],[705,541],[705,731],[1006,731],[1006,541]),
      path('ray',73,[844,541],[844,1040]),
      path('aisle',68,[1236,541],[1236,743],[1258,765]),
      path('transit',63,[1202,821],[1202,1040]),
      path('glass',77,[1443,541],[1443,765],[1428,821],[1428,1040])
    ]
  };
}

// The rock juts out in steps around the main tower. A broad T-shaped
// causeway leads downhill to the jetty and a second bridge to the east.
function island(){
  const highroad=[[180,245],[292,133],[478,133],[543,198],[665,198],[765,98],[1104,98],[1204,198],[1371,198],[1436,133],[1628,133],[1740,245]];
  return {
    landmarks:[
      high('antenna',214,411,162,151),low('bay',469,419,208,182),
      high('tower',830,445,332,157),high('gym',1167,429,201,172),
      low('hangar',1541,423,220,176),low('pebbles',348,641,155,102),
      low('pool',122,633,136,135),low('buoy',1652,672,113,102),
      low('rock',276,905,254,157),low('kayak',635,932,173,100),
      low('steps',1068,912,143,144),low('van',1426,923,197,135),
      gate(1367,418,116)
    ],
    sites:[site('A',180,245,'Pointe des antennes','Signal point'),site('B',1626,1040,'Jetée de Jump City','Jump City jetty')],
    flow:sprint(TITANS,highroad,1,3,5,7,9),
    paths:[
      path('summit',70,...highroad),
      path('sail',70,[180,245],[78,347],[78,512],[239,562],[239,738],[78,821],[78,967],[180,1040],[1740,1040],[1740,245]),
      path('bridge',91,[78,512],[239,562],[1438,562],[1580,590],[1740,562]),
      path('antenna',53,[292,133],[343,252],[343,562]),
      path('gym',66,[665,198],[617,246],[617,562]),
      path('tower',58,[1104,98],[1028,174],[1028,562]),
      path('hangar',73,[1371,198],[1367,321],[1367,562]),
      path('climb',114,[830,562],[830,1040]),
      path('west',67,[239,738],[487,738],[588,839],[830,839]),
      path('ledge',64,[343,562],[487,562],[487,1040]),
      path('east',74,[830,737],[1006,737],[1081,812],[1740,812]),
      path('water',51,[1028,562],[1191,725],[1191,1040]),
      path('ramp',60,[1367,562],[1234,695],[1234,812]),
      path('jetty',61,[1580,590],[1535,635],[1535,812],[1626,903],[1626,1040])
    ]
  };
}

// Dark slate roofs pierced by a ravine. Two toothed bridges and an
// elevated switchback give access to both shores of the broken skyline.
function gotham(){
  const teeth=[[180,245],[303,121],[437,258],[573,122],[706,259],[818,147],[956,285],[1110,131],[1232,253],[1374,111],[1497,234],[1613,118],[1740,245]];
  return {
    landmarks:[
      high('cage',211,411,144,167),high('needle',435,422,146,153),
      high('spire',692,435,187,172),high('clock',995,446,202,154),
      high('forge',1205,427,148,163),high('belfry',1439,429,162,158),
      high('perch',1644,421,120,168),rock('tile',1649,650,134,115),
      rock('hook',163,636,110,112),gate(297,646,145),rock('chain',417,645,85,98),
      high('roof',272,915,206,149),high('bell',616,907,170,135),
      high('thorn',1085,930,130,100),low('links',1397,908,143,139)
    ],
    sites:[site('A',303,121,'Faîte de la prison','Prison ridge'),site('B',1740,812,'Flèche du gouffre','Chasm spire')],
    flow:sprint(DARK,teeth,1,3,5,8,11),
    paths:[
      path('peaks',56,...teeth),
      path('roof',65,[180,245],[66,359],[66,926],[180,1040],[1740,1040],[1740,245]),
      path('eaves',55,[303,121],[324,266],[324,548],[66,548]),
      path('gutter',54,[573,122],[552,283],[552,537],[426,537],[324,548]),
      path('fissure',69,[818,147],[840,299],[840,578],[552,537]),
      path('forge',52,[1110,131],[1116,248],[1116,539],[840,578]),
      path('red',54,[1374,111],[1329,238],[1329,548],[1116,539]),
      path('east',54,[1613,118],[1556,248],[1556,548],[1329,548]),
      path('ledge',53,[1556,548],[1740,548]),
      path('rush',71,[66,745],[297,745],[478,812],[635,742],[828,812],[1002,742],[1135,812],[1356,742],[1490,812],[1740,812]),
      path('pass',71,[297,548],[297,745]),
      path('cut',59,[552,537],[500,641],[478,812],[461,905],[461,1040]),
      path('funnel',61,[552,537],[736,721],[635,742]),
      path('peak',72,[840,578],[748,670],[828,812],[828,1040]),
      path('bats',64,[1116,539],[962,693],[1002,742]),
      path('vault',56,[1329,548],[1197,680],[1135,812],[1265,942],[1265,1040]),
      path('chains',56,[1556,548],[1490,812],[1607,929],[1607,1040])
    ]
  };
}

const night='#14172c',snow='#fff8e4',sun='#ffcf58',flare='#fc5645',sky='#78e8fe',steel='#b9ccdc';
const pine='#1e503a',wine='#84233b',ivory='#ffecb4',brass='#de9241';
const shipBlue='#10466b',royal='#214f9b',lamp='#abfd75',plum='#412c55',peach='#ff9266';
const palette={
  // field, verge, highlight, path, trim
  [BEN]:['#578642','#464529','#c2db63','#c99652','#edc073'],
  [TOKYO]:['#3d404f','#1c2231','#e19462','#585b64','#bcaa8f'],
  [BAY]:['#17617b','#182c40','#75f9e4','#996c49','#fcbd66'],
  [BRIDGE]:['#37485b','#172636','#9facb8','#596571','#f1b668'],
  [STAR]:['#c59077','#773452','#ffe984','#9f3c4b','#fdbd68'],
  [MIB]:['#93a7b3','#233142','#acfbff','#d3dedc','#455877'],
  [TITANS]:['#208eb5','#1b406c','#b3ffd5','#85b6bf','#4b7590'],
  [DARK]:['#301e33','#120f21','#e95851','#524352','#a17d78']
};

function noise(seed){
  let n=seed;
  return ()=>((n=(Math.imul(n,1664525)+1013904223)|0)>>>0)/4294967296;
}

function bevel(c,x,y,w,h,cut,col,edge=night,t=2) {
  poly(c,[[x+cut,y],[x+w-cut,y],[x+w,y+cut],[x+w,y+h-cut],
    [x+w-cut,y+h],[x+cut,y+h],[x,y+h-cut],[x,y+cut]],col,edge,t);
}
function lens(c,x,y,r,col,edge=night){
  oval(c,x,y,r,r,col,edge,2);oval(c,x-r*.25,y-r*.28,r*.34,r*.32,snow);
}
function bar(c,pts,w,fill,rim=night){
  line(c,pts,rim,w+4);line(c,pts,fill,w);
}
function diamond(c,x,y,w,h,fill,edge=night){
  poly(c,[[x,y-h],[x+w,y],[x,y+h],[x-w,y]],fill,edge);
}
function paintSky(c,top,bottom,colors) {
  const gradient=c.createLinearGradient(0,top,0,bottom);
  colors.forEach((v,i)=>gradient.addColorStop(i/(colors.length-1),v));
  return gradient;
}

function cityHorizon(c,col,shade,light,base){
  const rand=noise(5947);
  for(let x=14;x<1880;){
    const w=17+Math.floor(rand()*52),h=22+Math.floor(rand()*(base-22));
    rect(c,x,base-h,w,h,col);rect(c,x+3,base-h+3,w*.21,h-3,shade);
    for(let i=base-h+6;i<base-4;i+=8)
      for(let j=x+5;j<x+w-4;j+=7) if(rand()<.4) rect(c,j,i,3,3,light);
    if(rand()>.74)rect(c,x+w/2,base-h-14,2,18,col);
    x+=w+1;
  }
}
function surf(c,world,rand){
  const light=world===TITANS;
  const [base,dark,shine]=palette[world];
  rect(c,14,9,1870,1079,paintSky(c,15,1080,[light?'#7cd6dc':'#368e9c',base,light?'#266699':'#15475c']));
  for(let i=0;i<3800;i++){
    const x=14+rand()*1868,y=rand()*1090;
    rect(c,x,y,3+rand()*29,1+rand()*3,i%4===0?shine+'55':dark+'2d');
    if(i%12===0)line(c,[[x,y],[x+7,y+3],[x+17,y],[x+21,y+2]],'#c0fffb70');
  }
  cityHorizon(c,dark,base,light?'#84e5ef':'#ffc45c',91);
  for(let i=0;i<244;i++)rect(c,24+rand()*1840,92+rand()*32,3+rand()*26,2,shine+'64');
}
function reef(c,landmark,col,foam){
  const {x,y,w,h}=landmark;
  const edge=[];
  for(let i=0;i<16;i++){
    const a=TAU*i/16,r=.63+.04*Math.sin(i*9);
    edge.push([x+r*w*Math.cos(a),y+r*h*Math.sin(a)]);
  }
  poly(c,edge,col,foam,10);
  line(c,edge,'#131d35',4);
  for(let i=0;i<16;i+=2){
    const [u,v]=edge[i];line(c,[[u,v],[x*.21+u*.79,y*.21+v*.79]],'#7d96ad',4);
  }
}
function paving(c,world,rand){
  const [base,dark,shine]=palette[world];
  const white=world===MIB,stage=world===STAR,gothic=world===DARK;
  const side=white?87:stage?72:gothic?57:107;
  const height=gothic?28:side;
  rect(c,12,8,1872,1082,base);
  for(let y=7,j=0;y<1090;y+=height,j++){
    for(let x=gothic&&j%2?-21:12;x<1880;x+=side){
      const size=side-2;
      if(gothic){
        rect(c,x,y,size,height-3,j%3===0?'#372a3e':'#483243');
        poly(c,[[x,y],[x+7,y+7],[x+size-7,y+7],[x+size,y]],'#c78f8e46',null);
        rect(c,x+8,y+7,size-16,12,dark+'3f');
      }else if(stage){
        poly(c,[[x,y],[x+size,y],[x+size,y+size],[x,y+size]],'#dca989',brass);
        diamond(c,x+35,y+35,35,35,'#ebc19e','#a9705d');
        diamond(c,x,y,7,7,wine,sun);
      }else if(white){
        rect(c,x,y,size,size,rand()>.42?'#b2c2ca':'#a2b7c1');
        line(c,[[x,y+size],[x,y],[x+size,y]],'#e9eded7a',3);
        rect(c,x+4,y+4,4,4,dark+'66');
      }else {
        rect(c,x,y,size,size,dark+'5e');
        rect(c,x+4,y+4,size-8,size-8,base);
        rect(c,x+8,y+9,size-16,3,shine+'45');
      }
    }
  }
  if(world===BRIDGE){
    rect(c,9,4,1877,320,'#1e3c56');cityHorizon(c,'#182435','#223248','#dcac6e',152);
    for(let i=0;i<660;i++)rect(c,rand()*1880,153+rand()*155,rand()*31,2,rand()>.3?'#335772':'#d6a86f6b');
    for(let x=24;x<1880;x+=31){
      floor(c,x,313,28,661,'#434956','#1a2734');rect(c,x,313,4,658,'#71777c');
    }
    for(const y of [327,514,719,827,968]) {
      floor(c,12,y,1874,13,'#7c7271');for(let x=15;x<1870;x+=34)rect(c,x,y+3,6,6,night);
    }
    for(const x of [342,854,1366])for(const dx of [-1,1]){
      const col='#b68f7c';
      bar(c,[[x,290],[x-150*dx,457],[x-410*dx,527]],9,col);
      for(let i=0;i<6;i++)line(c,[[x-dx*25*i,290+i*28],[x-dx*25*i,517]],'#dac5a3',3);
    }
  }
  if(gothic)for(const x of [302,551,840,1120,1329,1556]){
    poly(c,[[x,96],[x+59,343],[x-42,579],[x+61,757],[x-51,1100],[x-147,1100],[x-50,776],[x-130,571],[x-22,344]],dark,'#862632',7);
  }
}
function campFloor(c,rand){
  for(let i=0;i<230;i++){
    const x=16+rand()*1848,y=9+rand()*1056;
    oval(c,x,y,28+rand()*58,9+rand()*29,i%2?'#8fba5243':'#2e5e3a58');
  }
  for(let i=0;i<3750;i++){
    const x=16+rand()*1848,y=9+rand()*1067;
    rect(c,x,y,3+rand()*9,2,i%5?'#37533092':'#cfe965');
    if(i%6===0)line(c,[[x-4,y-4],[x,y+2],[x+2,y-6],[x+2,y+2],[x+8,y-3]],'#b2c958',2);
    if(i%17===2)oval(c,x,y,3,3,i%2?ivory:sun);
  }
  const creek=[[160,-10],[70,218],[180,393],[93,636],[199,836],[349,975],[639,1094]];
  for(const [w,col] of [[115,'#374d38'],[99,'#8e9760'],[81,'#346f7f'],[58,'#63b5b3']])line(c,creek,col,w);
  for(let i=0;i<3;i++)line(c,creek.map(([x,y],j)=>[x+20*Math.sin(i*2+j*3),y]),'#d5f7c975',3);
}

// The water visible between the piers lies beneath a clear walking surface.
function panes(c,world){
  const color=world===BAY?'#437e8b':'#9ae8ff';
  for(let y=136;y<1072;y+=69)for(let x=14;x<1880;x+=111){
    rect(c,x,y,109,66,color+'16');
    line(c,[[x,y+65],[x,y],[x+109,y]],'#dfffff29',2);
    rect(c,x+3,y+3,4,4,'#dcffff61');
  }
  for(const [x,y] of [[405,812],[1460,812],[600,650],[840,650],[1080,650],[960,950]]){
    bevel(c,x-41,y-35,82,70,12,'#27586cc7','#c5f8ee',3);
    bevel(c,x-32,y-27,64,54,10,'#78bbcc8a','#072e57',2);
  }
}

function road(c,world,p,rand){
  const [,dark,light,tone,trim]=palette[world],w=p.width;
  const asphalt=world===TOKYO||world===BRIDGE;
  const boards=world===BAY||world===BRIDGE&&p.id==='walk';
  const sand=world===BEN&&p.id!=='exit',highway=world===BEN&&!sand;
  const carpet=world===STAR,glass=world===MIB,iron=world===DARK;
  const material=highway?'#625e60':boards?'#ad7957':tone;
  const gap=boards?14:asphalt||highway?43:iron?21:sand?14:31;
  line(c,p.points,material,w-6);
  for(let i=1;i<p.points.length;i++){
    const [x,y]=p.points[i-1],[u,v]=p.points[i],len=Math.hypot(u-x,v-y);
    at(c,x,y,()=>{
      c.rotate(Math.atan2(v-y,u-x));
      const r=w/2-5;
      if(carpet||glass||world===TITANS||asphalt||highway){
        for(const s of [-1,1]) {
          rect(c,0,s*(r-5)-1,len,2,glass?'#687a8c':carpet?sun:world===TITANS?'#caffee':'#dbdbbb');
        }
      }
      if(iron)for(const s of [-1,1])rect(c,0,s*(r-5),len,3,'#201929');
      for(let d=gap/2;d<len;d+=gap){
        if(boards) {
          rect(c,d-3,-r,3,r*2,dark+'b4');rect(c,d,-r,2,r*2,trim);
          for(const s of [-1,1])rect(c,d+4,s*(r-6)-1,3,3,night);
          rect(c,d+3,rand()*r-r*.74,5,8,night+'38');
        }else if(asphalt||highway) {
          rect(c,d-11,-2,23,4,w>90?sun:'#f6f1dc');
          if(rand()>.55)line(c,[[d+7,-r],[d-2,-r+6],[d+5,-r+13],[d-8,-r+24]],'#22283880',2);
        }else if(sand){
          rect(c,d,(rand()-.5)*r*1.8,rand()*7+3,3,rand()>.4?trim:dark+'8a');
          if(rand()>.75)rect(c,d+5,rand()*.4*r,8,3,'#663c2077');
        }else if(carpet){
          diamond(c,d,0,9,6,'#a8464b',brass);
          for(const s of [-1,1])oval(c,d,s*(r-5),3,3,ivory);
        }else {
          rect(c,d,-r,2,2*r,dark+'66');
          rect(c,d+2,-r,2,2*r,'#fffada49');
          if(iron)for(const s of [-1,1])rect(c,d+7,s*(r-5)-2,4,4,light);
          if(glass)rect(c,d-5,-2,11,4,trim);
          if(world===TITANS)line(c,[[d-6,-10],[d+4,0],[d-6,10]],light,3);
        }
      }
    });
  }
}

function evacuationMark(c){
  // The footprint is a depression, so that its three long claw cuts can
  // span multiple lanes without creating a second solid collision shape.
  const pad=[[-151,-58],[-111,-115],[-67,-76],[-37,-63],[-16,-149],[24,-171],[45,-100],[47,-68],
    [121,-127],[159,-119],[132,-58],[80,-18],[99,21],[70,82],[26,100],[-47,85],[-73,46],[-76,-21]];
  at(c,890,676,()=>{
    c.rotate(.23);
    for(let i=0;i<16;i++){
      const a=i*TAU/16,x=Math.cos(a),y=Math.sin(a);
      const points=[[87*x,72*y],[132*x,116*y],[155*x+21*y,136*y],[196*x,166*y]];
      bar(c,points,2,'#907e68');
    }
    for(const [k,col] of [[1.08,'#27202b'],[1,'#be7750'],[.93,'#493338'],[.85,'#29222b']]){
      poly(c,pad.map(([x,y])=>[x*k,y*k]),col,'#2c2430',3);
    }
    for(const [x,y,a] of [[-65,-36,-.59],[12,-70,.03],[78,-29,.76]])at(c,x,y,()=>{
      c.rotate(a);
      poly(c,[[-14,21],[0,-87],[10,-53],[9,9]],'#ad6446',night,4);
      line(c,[[2,-76],[-5,-2]],'#f4893c',4);
    });
    for(let j=0;j<4;j++)line(c,[[-55+j*6,7+j*15],[0,30+j*16],[71-j*9,16+j*14]],'#6c4a43',4);
  });
  for(const x of [334,1187,1378]) for(let i=0;i<6;i++)rect(c,x-36+i*13,523,8,56,'#eee8d2');
  for(const x of [386,1471]) for(let i=0;i<8;i++)rect(c,x-54+i*13,735,8,49,'#eee8d2');
}

function deckInlay(c,world){
  if(world===STAR){
    // Curved stair treads flare to meet the gilded fan carpet.
    for(let i=0;i<7;i++){
      const r=94+i*16,y=567+28*i;
      poly(c,[[822-r,y-35],[822,y-25],[822+r,y-35],[842+r,y-8],[822,y+3],[802-r,y-8]],'#e6ae80',wine);
      line(c,[[802-r,y-9],[822,y+1],[842+r,y-9]],ivory,4);
    }
    poly(c,[[773,529],[878,529],[970,760],[824,783],[675,760]],wine,sun,6);
    for(let i=0;i<8;i++){
      const r=57+10*i;
      line(c,[[824-r,536+i*31],[824,542+i*31],[824+r,536+i*31]],'#ffd87185',3);
    }
    diamond(c,824,690,33,56,brass,sun);diamond(c,824,690,19,37,plum,ivory);
  }else if(world===MIB){
    for(const [x,y] of [[628,581],[1116,577]]){
      const d=x>800?-1:1;
      poly(c,[[x,y],[x+d*32,y],[x+d*124,y+130],[x+d*54,y+130]],'#f9ffff51',null);
    }
    for(const x of [523,1133]){
      for(let i=0;i<3;i++)line(c,[[x-12,759-i*9],[x,751-i*9],[x+12,759-i*9]],'#193344',4);
    }
    for(const [w,t] of [[81,'#253142'],[64,'#647b8a'],[51,'#171c2b']]){
      line(c,[[667,827],[842,715],[1000,826]],t,w);
    }
    for(let i=0;i<11;i++)for(const d of [-1,1]){
      const x=841+d*15*i,y=719+10*i;
      line(c,[[x-10,y+13],[x+10,y-13]],'#f2f4d24c',4);
    }
  }else if(world===DARK){
    for(const s of [-1,1]) {
      const holes=[[847,702],[846+s*143,651],[847+s*262,585],[847+s*408,434]];
      line(c,holes,'#0e111a',28);
      for(let i=0;i<3;i++) {
        const [x,y]=holes[i],[u,v]=holes[i+1],n=Math.ceil(Math.hypot(u-x,v-y)/23);
        for(let j=0;j<n;j++)at(c,x+(u-x)*j/n,y+(v-y)*j/n,()=>{
          c.rotate(Math.atan2(v-y,u-x));
          oval(c,0,0,15,j%2?4:9,null,'#7b6f80',5);
          rect(c,-7,j%2?-5:-10,15,2,'#faa18d');
        });
      }
    }
    diamond(c,847,702,47,51,night,'#aa4651');diamond(c,847,702,22,32,'#ec3641',night);
  }else if(world===TITANS){
    for(let i=0;i<6;i++) {
      const w=119-i*10,y=545+i*17;
      floor(c,830-w,y,w*2,14,'#5e8498','#263456');
      rect(c,830-w,y,w*2,4,'#c7fdff');
    }
    for(let i=0;i<3;i++)line(c,[[805,666+i*20],[830,651+i*20],[855,666+i*20]],snow,6);
  }else if(world===BRIDGE){
    for(let i=-1;i<=1;i++)for(const d of [-1,1]){
      const x=893+d*(253+49*i);
      line(c,[[x,733],[x-d*41,673],[x-d*79,612]],'#f0bd578a',5);
    }
    for(let x=95;x<1820;x+=24)for(const y of [480,859]) {
      rect(c,x,y,12,10,'#c4b6a4');rect(c,x+3,y+1,6,5,'#675e61');
    }
  }else if(world===BAY){
    for(const x of [660,1001]){
      line(c,[[x,518],[x-28,554],[x,611]],'#213042',7);
      line(c,[[x,518],[x-28,554],[x,611]],ivory,3);
    }
    for(let i=0;i<5;i++){
      const y=644+i*19;
      line(c,[[738,y-9],[783,y],[854,y-7],[906,y]],'#e3ffed99',4);
      line(c,[[917,y+3],[978,y-7],[1017,y-1]],'#9ae9ddcc',3);
    }
  }else if(world===BEN){
    for(let x=79;x<1790;x+=109){
      for(const y of [296,1010]){
        const u=x+Math.sin(x)*32;
        for(let j=-1;j<=1;j++)oval(c,u+j*9,y+Math.sin(x*3)*6,6,5,'#5b6351','#344939');
      }
    }
    for(let i=0;i<8;i++){
      const a=TAU*i/8;
      oval(c,728+74*Math.cos(a),662+47*Math.sin(a),11,7,'#95917a','#3e392e');
    }
  }
}

function ground(c,district,layout){
  drawBiomeGround(c,district,layout);
  c.save();
  c.translate(0,FOOT);c.beginPath();c.rect(13,7,1872,1081);c.clip();
  const world=district.universe,rand=noise(14426);
  const [base,edge,light,,lip]=palette[world];
  const paths=layout.paths.filter(p=>!p.id.startsWith('outer-'));
  const landmarks=layout.landmarks.filter(b=>!b.id.startsWith('outer-'));
  rect(c,13,7,1872,1081,base);
  c.lineCap=c.lineJoin='round';
  if(world===BEN)campFloor(c,rand);
  else if(world===BAY||world===TITANS){
    surf(c,world,rand);panes(c,world);
    for(const b of landmarks)if(b.id!=='pass') {
      if(world===TITANS)reef(c,b,'#486584','#d0f7e975');
      else if(!['ship','ribs','pilot','skiff','buoys','reef'].includes(b.id)){
        const w=b.w+21,h=b.h+34;
        bevel(c,b.x-w/2,b.y-h/2,w,h,10,'#506571',edge,6);
      }
    }
  }else paving(c,world,rand);
  c.lineJoin=world===DARK?'miter':'bevel';
  for(const [delta,col] of [[16,edge+'b8'],[12,edge],[8,lip],[3,edge],[-1,light]]){
    for(const p of paths)line(c,p.points,col,p.width+delta);
  }
  for(const p of paths)road(c,world,p,rand);
  if(world===TOKYO)evacuationMark(c);
  else deckInlay(c,world);
  for(const {id,x,y,w,h} of landmarks){
    if(id==='pass')continue;
    oval(c,x,y+h*.32,w*.59,h*.32,'#0d101e59');
    oval(c,x+3,y+h*.41,w*.49,h*.17,'#12142372');
  }
  c.restore();
}

function tyre(c,x,y,r){
  oval(c,x,y,r,r,'#343040',night,4);
  oval(c,x,y,r*.61,r*.61,steel,night);
  oval(c,x,y,r*.37,r*.37,'#61667c',night);
  for(let i=0;i<5;i++){
    const a=TAU*i/5;oval(c,x+Math.cos(a)*r*.44,y+Math.sin(a)*r*.44,2,2,snow);
  }
}
function glass(c,x,y,w,h,tint=sky){
  floor(c,x,y,w,h,'#233a55');
  rect(c,x+3,y+3,w-6,h-6,tint);
  poly(c,[[x+3,y+h-4],[x+w-3,y+6],[x+w-3,y+h-4]],'#15284260',null);
  line(c,[[x+4,y+h*.54],[x+w*.43,y+4]],'#ffffff90',3);
}
function grill(c,x,y,w,h,n){
  floor(c,x,y,w,h,'#526273');
  for(let i=0;i<n;i++)rect(c,x+3,y+3+(h-4)*i/n,w-6,Math.max(3,(h-4)/n-3),night);
}
function panel(c,x,y,w,h,col,lit,cut=5){
  bevel(c,x,y,w,h,cut,col,night,3);
  rect(c,x+cut,y+2,w-cut*2,4,lit);
  rect(c,x+cut,y+h-6,w-cut*2,5,'#090d214a');
}
function windows(c,x,y,w,h,n,m,wall,lit,tint){
  const cell=w/n,row=h/m;
  floor(c,x,y,w,h,wall);
  for(let i=0;i<n;i++)for(let j=0;j<m;j++){
    const a=x+4+i*cell,b=y+4+j*row;
    const on=(i*17+j*11+23)%7<3;
    rect(c,a,b,cell-7,row-8,on?lit:tint);
    rect(c,a,b,cell-7,3,on?ivory:'#52708c');
    if(row>20)rect(c,a,b+row*.43,cell-7,2,wall);
  }
}
function vehicle(c,b,body,kind='car'){
  const r=b.w/2-4,heavy=kind==='truck'||kind==='bus';
  const h=heavy?111:76;
  if(heavy){
    panel(c,-r+3,-h,2*r-6,h-33,body,ivory,12);
    if(kind==='bus'){
      for(let i=0;i<5;i++)glass(c,10-r+i*(r*2-12)/5,-h+13,(r*2-20)/5-5,33,'#6589a0');
      rect(c,8-r,-54,2*r-16,9,ivory);
    }else{
      for(let x=14-r;x<r-47;x+=13)rect(c,x,-h+10,4,h-61,'#19152f63');
      glass(c,r-43,-h+11,33,40,steel);rect(c,r-51,-h+4,4,h-27,night);
    }
  }else{
    poly(c,[[-r,-35],[-r+8,-49],[-r*.67,-51],[-r*.41,-h],[r*.24,-h],[r*.51,-57],[r-15,-52],[r,-37]],body,night,4);
    poly(c,[[-r*.58,-53],[-r*.38,-h+6],[r*.2,-h+6],[r*.42,-55]],'#799bb1',night);
    rect(c,-7,-h+6,5,21,night);
  }
  panel(c,-r,-48,r*2,31,body,snow);
  for(const s of [-1,1]){
    tyre(c,r*.61*s,-18,17);
    floor(c,s*(r-8)-6,-42,12,10,s>0?sun:flare);
  }
  floor(c,-r-6,-24,14,9,steel);floor(c,r-8,-24,14,9,steel);
  if(kind==='taxi'){
    floor(c,-21,-88,36,13,sun);
    for(let i=-3;i<=3;i++)rect(c,i*9,i%2?-44:-36,8,7,night);
  }
  if(kind==='patrol'){
    floor(c,-23,-89,20,11,flare);floor(c,-3,-89,20,11,sky);
    diamond(c,0,-36,11,12,sun);
  }
}

function tree(c,x,y,r,h,light='#6d9a41'){
  floor(c,x-7,y-h*.51,14,h*.51,'#72431f');
  for(let j=0;j<3;j++){
    const w=r-j*r*.2,b=y-h*(.18+j*.2),top=y-h*(.61+j*.195);
    poly(c,[[x-w,b],[x,top],[x+w,b],[x+w*.48,b-5],[x+w*.58,b+6],[x,b-3],[x-w*.44,b+8],[x-w*.39,b-4]],pine,night,3);
    poly(c,[[x-w*.81,b-7],[x,top+7],[x+w*.3,b-15],[x-w*.1,b-20]],light,null);
    line(c,[[x-w*.4,(b+top)/2],[x,top+4],[x+w*.27,(b+top)/2]],'#b6d665',2);
  }
}
function rocks(c,b,col,light){
  const r=b.w*.34;
  for(let j=0;j<5;j++){
    const x=(j%3-1)*r*.92+(j>=3?r*.5:0),y=j>=3?-8:-b.h*.26;
    const h=b.h*(j===1?.71:j>=3?.28:.49);
    poly(c,[[x-r*.5,y],[x-r*.57,y-h*.6],[x-r*.09,y-h],[x+r*.34,y-h*.9],[x+r*.59,y-h*.23],[x+r*.38,y]],col,night,3);
    poly(c,[[x-r*.5,y-h*.6],[x-r*.09,y-h],[x+r*.34,y-h*.9],[x+r*.1,y-h*.58]],light,null);
    poly(c,[[x+r*.1,y-h*.58],[x+r*.34,y-h*.9],[x+r*.59,y-h*.23],[x+r*.38,y]],'#0b122c4d',null);
  }
}
function campArt(c,b){
  const {id,w}=b,r=w/2-4;
  if(id==='camper'||id==='trailer'){
    const main=id==='camper',h=main?157:113;
    if(main){
      panel(c,-71,-h-21,63,29,'#c2af90',snow);
      grill(c,-64,-h-14,51,13,2);
      bar(c,[[84,-h],[84,-h-34]],4,steel);
      for(let x=53;x<109;x+=17)rect(c,x,-h-32,11,4,night);
      rect(c,20,-h-13,52,15,'#997349');
    }
    bevel(c,-r,-h,w-8,h-31,15,'#fff0c1',night,5);
    rect(c,4-r,9-h,w-16,7,snow);
    rect(c,4-r,-73,w-16,36,'#aa4129');
    rect(c,4-r,-63,w-16,6,'#ea7444');
    if(main){
      for(let i=0;i<3;i++)glass(c,16-r+i*61,-h+27,52,44,'#4e8d92');
      floor(c,42,-h+19,50,h-55,'#d7c495');
      glass(c,49,-h+27,36,43,'#4da7a3');
      rect(c,49,-72,37,8,'#a7462e');rect(c,77,-59,7,12,night);
      glass(c,r-60,-h+23,50,59,'#5d9998');
      bar(c,[[r-4,-126],[r+9,-126],[r+9,-99]],5,'#aa4129');
      grill(c,10-r,-58,51,19,3);
      floor(c,40,-37,55,15,steel);
      for(let j=0;j<3;j++)rect(c,44+j*15,-34,10,7,night);
      for(const x of [-r+14,0,r-22])floor(c,x,-h+3,14,6,'#dd5b29');
      for(const x of [-r+31,-r+62])rect(c,x,-101,12,6,ivory);
    }else{
      for(let i=-1;i<=1;i++)glass(c,i*64-24,-93,48,38,'#5d9998');
      bar(c,[[r,-40],[r+28,-40],[r+28,-25]],6,steel);
    }
    for(const s of [-1,1]) {
      tyre(c,r*.67*s,-23,23);
      panel(c,s*r-8,-43,18,14,steel,snow);
      floor(c,s*(r-12)-8,-75,16,13,s<0?flare:sun);
    }

  }else if(id==='tent'){
    poly(c,[[-r,0],[-45,-122],[r-30,-122],[r,0]],'#bb5c2d',night,4);
    poly(c,[[-r,0],[-45,-122],[29,0]],'#f3933f',night,3);
    poly(c,[[7-r,-5],[-45,-104],[14,-6]],night);
    poly(c,[[-45,-106],[14,-6],[-29,-15]],'#ffd366');
    for(let j=0;j<2;j++)line(c,[[-45+j*92,-127],[26+j*64,-10],[46+j*62,-1]],ivory,3);
    line(c,[[-46,-118],[r-31,-118],[r-11,-38]],sun,5);
  }else if(id==='pines'||id==='tree'||id==='saplings'||id==='grove'){
    for(let i=0;i<3;i++)tree(c,(i-1)*r*.63,-28-i%2*13,r*.47,123+i%2*57);
    tree(c,r*.2,-3,r*.59,113,'#88b54a');
  }else if(id==='water'){
    oval(c,0,-47,r,50,'#386d75',night,3);oval(c,0,-52,r-10,38,'#65b6ad',pine);
    for(let i=0;i<7;i++)rect(c,-54+i*12,-58+18*Math.cos(i),26,3,'#b4ecd4');
    for(const x of [-r+18,r-18])for(let i=-1;i<=1;i++)bar(c,[[x,-28],[x+11*i,-63-10*i]],5,'#87a631');
  }else if(id==='fire'){
    for(let i=0;i<6;i++)oval(c,Math.cos(i)*39,-15+Math.sin(i)*10,10,8,'#a68662',night);
    for(const s of [-1,1])bar(c,[[s*34,-12],[-s*31,-39]],12,'#713e26');
    glow(c,0,-47,59,'#ffb937b3');
    poly(c,[[-21,-23],[-36,-65],[-18,-57],[-8,-105],[6,-75],[20,-89],[18,-60],[32,-66],[22,-21]],'#e35e25',night,3);
    poly(c,[[-17,-24],[-15,-54],[-8,-45],[4,-72],[17,-27]],sun,null);
  }else if(id==='lookout'){
    for(const s of [-1,1])bar(c,[[r*.8*s,-2],[r*.45*s,-154]],13,'#956738');
    for(let j=0;j<2;j++)bar(c,[[-r*.6,-96+j*67],[r*.6,-34-j*67]],8,'#ad773f');
    floor(c,-r+11,-194,w-30,71,'#a97640');
    for(let i=-1;i<=1;i++)glass(c,i*45-19,-182,37,38,sun);
    poly(c,[[-r,-192],[0,-235],[r,-192]],'#823621',night,4);
    for(let i=0;i<7;i++)floor(c,-17,-117+i*17,34,6,'#f1cb85');
  }else if(id==='map'){
    for(const s of [-1,1])floor(c,s*33-4,-115,8,115,'#8e5c33');
    floor(c,-r,-111,2*r,73,'#754a2c');floor(c,7-r,-105,w-22,61,'#edcd89');
    line(c,[[-38,-54],[-22,-73],[9,-61],[36,-90]],'#2a7f75',6);
    tree(c,-13,-66,10,30);diamond(c,25,-67,6,8,flare);
  }else if(id==='picnic'){
    for(const x of [-62,62])for(const s of [-1,1])bar(c,[[x+23*s,-66],[x-23*s,-2]],8,'#9b592d');
    for(let j=0;j<4;j++)floor(c,-r,-93+j*9,2*r,8,'#cd8144');
    floor(c,-r+12,-39,w-32,11,'#974d29');
    panel(c,-62,-125,56,45,'#2d8e86',ivory);
    rect(c,-62,-117,56,9,snow);floor(c,26,-100,24,16,'#c34425');
  }else if(id==='logs'){
    for(let i=0;i<3;i++) {
      const x=i===2?0:i===1?17:-17,y=i===2?-46:-17;
      oval(c,x,y,17,17,'#dcb775',night,3);oval(c,x,y,9,9,null,'#925832',3);
    }
  }else rocks(c,b,'#70695d','#bbb08d');
}

function truss(c,x,y,w,h,tint){
  floor(c,x,y,w,h,'#233047');
  for(let i=0;i<4;i++){
    const u=x+i*w/4;
    line(c,[[u,y+h],[u+w/8,y],[u+w/4,y+h]],tint,5);
  }
  for(const j of [y,y+h])floor(c,x,j,w,5,tint);
}
function tokyoArt(c,b){
  const {w,id}=b,r=w/2-5;
  if(id==='mast'){
    c.scale(1,.72);
    for(let i=0;i<6;i++) {
      const t=i/6,a=80*(1-t)**2+11,d=80*(1-t-1/6)**2+11,y=-33-i*33;
      for(const s of [-1,1]){
        bar(c,[[a*s,y],[d*s,y-35]],10,i%3===1?ivory:flare);
        line(c,[[a*s,y],[-d*s,y-33]],i%2?ivory:flare,5);
      }
      bar(c,[[-a,y],[a,y]],6,flare);
    }
    for(const [w,y] of [[85,-130],[52,-220]]){
      windows(c,-w/2,y,w,24,5,1,night,sun,'#e87136');floor(c,-w/2-5,y-5,w+10,7,flare);
    }
    bar(c,[[0,-220],[0,-271]],7,ivory);
    for(const y of [-233,-252,-268])rect(c,-4,y,8,7,flare);
    glow(c,0,-271,20,'#ff401d');lens(c,0,-271,5,flare);
    windows(c,-r,-42,2*r,42,11,1,'#443440',sun,'#a85e3b');
  }else if(id==='offices'||id==='hotel'||id==='lean'||id==='shop'){
    const tilt=id==='lean',h=id==='shop'?119:tilt?201:172;
    at(c,0,-4,()=>{
      if(tilt)c.rotate(.21);
      const side=r*(tilt?.68:.88);
      floor(c,-side,-h,2*side,h,'#606775');
      panel(c,-side*.71,-h-24,side*.88,23,'#66616a',steel);
      windows(c,5-side,-h+6,side*2-10,h-49,Math.floor(side/10),Math.floor(h/27),'#2d364b','#fca852','#454e61');
      windows(c,2-side,-37,side*2-4,38,5,1,'#2e2f45','#ffe59d','#5f6c7f');
      if(tilt)poly(c,[[-side,-h+4],[18,-h+26],[-23,-111],[28,-85],[-side+7,-45]],'#251e29',night,4);
      if(id==='shop'||id==='hotel') {
        floor(c,side-31,-h-28,43,h*.76,'#b73334');
        for(let i=0;i<3;i++){
          const y=-h-19+i*h*.22;
          rect(c,side-23,y,26,4,ivory);rect(c,side-14,y-4,4,20,ivory);
          rect(c,side-21,y+15,21,5,ivory);
        }
      }
    });
    if(tilt)rocks(c,{w:w*.9,h:67},'#514859','#9e8a7b');
  }else if(id==='bus'||id==='wagon'||id==='railcar'||id==='tanker'){
    vehicle(c,b,id==='railcar'?'#477b78':id==='tanker'?'#a9582f':id==='wagon'?'#828999':'#b42b37',id==='tanker'?'truck':'bus');
    if(id==='railcar') {
      line(c,[[-38,-112],[0,-134],[-35,-159]],steel,4);
      floor(c,-74,-165,74,6,steel);
    }
  }else if(id==='roadwork'||id==='siren'){
    for(const s of [-1,1])bar(c,[[s*27,-62],[s*36,0]],8,'#97816e');
    floor(c,-r,-63,2*r,33,sun);
    for(let i=-1;i<=1;i++)line(c,[[i*23-9,-33],[i*23+10,-60]],night,8);
    if(id==='siren'){
      bar(c,[[0,-64],[0,-134]],8,steel);
      for(const s of [-1,1])poly(c,[[0,-120],[s*40,-143],[s*40,-96]],steel,night,4);
      lens(c,0,-140,12,flare);
    }
  }else rocks(c,b,id==='glass'?'#457288':'#696272',id==='glass'?sky:'#b39a81');
}

function aerial(c,x,y,h){
  bar(c,[[x,y],[x,y-h]],6,steel);
  for(const dy of [22,44])floor(c,x-22,y-h+dy,44,4,snow);
  lens(c,x,y-h,5,flare);
}
function buoy(c,x,y,r){
  oval(c,x,y-6,r,10,'#235978',night);
  bevel(c,x-r,-r-12+y,2*r,r+5,4,flare,night,3);
  rect(c,x-r+2,y-r+3,2*r-4,8,snow);
  floor(c,x-7,y-56-r,14,44,'#e34d30');
  lens(c,x,y-r-58,9,sun);
}
function bayArt(c,b){
  const {w,id}=b,r=w/2-4;
  if(id==='ship'||id==='skiff'||id==='ribs'){
    const big=id==='ship';
    if(big) {
      aerial(c,-45,-130,93);
      poly(c,[[-124,-41],[-98,-119],[-56,-119],[-52,-163],[34,-163],[57,-123],[78,-123],[103,-41]],snow,night,4);
      for(let i=-2;i<=1;i++)glass(c,i*21,-151,17,28,'#46b4bf');
      panel(c,-106,-115,178,65,steel,snow);
      for(let i=-3;i<=2;i++)glass(c,i*26-14,-104,20,26,'#1d6683');
      panel(c,90,-110,43,86,'#833632',flare);
      floor(c,84,-115,57,15,night);
      bar(c,[[76,-115],[76,-185],[119,-185]],6,steel);
      oval(c,118,-182,14,15,sky,night);
      floor(c,-56,-169,102,7,'#307f96');
      for(const x of [-r+27,-r+53,r-37,r-88])rect(c,x,-86,4,28,snow);
    }else{
      panel(c,-r*.51,-83,r*.9,49,ivory,snow);
      glass(c,-r*.4,-78,r*.67,28,'#358aab');
    }
    poly(c,[[-r,-72],[-r*.49,-58],[r,-58],[r-15,-14],[r-37,0],[-r*.67,0],[-r*.88,-36]],big?shipBlue:'#375366',night,4);
    poly(c,[[-r*.98,-68],[-r*.49,-54],[r-5,-54],[r-9,-43],[-r*.86,-43]],snow,null);
    rect(c,-r*.67,-17,r*1.52,10,flare);
    if(big)for(let i=-4;i<=4;i++)lens(c,i*33,-32,7,sky);
    else for(const s of [-1,1])oval(c,s*29,-32,14,14,night,sun,6);
    for(let i=0;i<7;i++)rect(c,-r+i*r*.31,-3+3*(i%2),r*.29,4,'#bcf7f6');
  }else if(id==='buoys'||id==='capstan'){
    if(id==='buoys')for(const s of [-1,1])buoy(c,s*25,-4,20);
    else{panel(c,-r,-54,2*r,54,steel,snow);oval(c,0,-51,r+4,11,'#385465',night);lens(c,0,-54,12,sun);}
  }else if(id==='reef')rocks(c,b,'#41535b','#8cabb1');
  else if(id==='crane'){
    for(const s of [-1,1])bar(c,[[s*52,-3],[s*21,-132]],12,brass);
    truss(c,-r,-185,w+29,20,sun);
    panel(c,-43,-161,77,64,brass,sun);
    glass(c,-33,-151,55,34,'#4195bc');
    bar(c,[[78,-161],[78,-71]],3,steel);
    line(c,[[78,-72],[78,-54],[61,-44],[54,-56]],sun,7);
    for(const s of [-1,1])panel(c,s*52-18,-18,36,18,shipBlue,steel);
  }else if(id==='dish'||id==='sonar'){
    panel(c,-r*.66,-45,r*1.32,45,shipBlue,steel);
    for(const s of [-1,1])bar(c,[[s*34,-43],[0,-104]],8,steel);
    at(c,0,-98,()=>{
      c.rotate(id==='dish'?-.43:.24);
      oval(c,0,0,r*.91,50,'#3c7391',night,4);
      oval(c,0,-16,r*.98,35,steel,night,4);
      oval(c,0,-15,r*.8,24,'#47729b',ivory,3);
      for(const u of [-48,0,48])line(c,[[u,-15],[0,-79]],ivory,4);
      lens(c,0,-83,9,flare);
    });
  }else if(id==='cargo'){
    for(let j=0;j<2;j++){
      panel(c,-r,-48-49*j,2*r,48,j?'#725352':shipBlue,j?peach:sky);
      for(let i=9-r;i<r-9;i+=12)rect(c,i,-39-49*j,5,31,night+'61');
      rect(c,19-r,-35-49*j,28,12,snow);
    }
  }else{
    const h=id==='lab'?133:83;
    panel(c,-r,-h,w-8,h,'#6c8c9f',steel);
    windows(c,-r+7,10-h,2*r-14,37,5,1,shipBlue,sky,'#509ab9');
    truss(c,-r,-h-11,2*r,12,'#b5bfb0');
    floor(c,-24,-48,48,48,shipBlue);
    rect(c,-22,-48,44,6,sun);aerial(c,18,-h-11,59);
    if(id==='lab')grill(c,6-r,-71,2*r-12,23,3);
  }
}
function bridgeArt(c,b){
  const {w,id}=b,r=w/2-4;
  if(id==='arches'){
    c.scale(1,.765);
    // Two pointed openings through a masonry frame.
    for(const s of [-1,1]){
      const x=s*74;
      poly(c,[[x-60,-22],[x-60,-201],[x,-237],[x+60,-201],[x+60,-22]],'#5b4747',night,5);
      for(const d of [-1,1]) {
        bar(c,[[x+57*d,-24],[x+57*d,-142],[x+42*d,-167],[x,-205]],19,'#cf9862');
        line(c,[[x+47*d,-24],[x+47*d,-136],[x+34*d,-162],[x,-196]],'#fff0be',4);
        line(c,[[x+34*d,-26],[x+34*d,-119],[x,-166]],'#efa766',3);
        line(c,[[x+25*d,-26],[x+25*d,-92],[x,-131]],'#efa766',3);
      }
      truss(c,x-51,-45,102,26,steel);
    }
    for(const x of [18-r,0,r-18]){
      stone(c,x-17,-240,34,240,'#5d4140','#aa7960');
      panel(c,x-23,-255,46,19,'#ad7a56',ivory);
      panel(c,x-25,-32,50,32,'#996949',ivory);
    }
    stone(c,-r,-239,2*r,28,'#5b4443','#bd8b63');
    for(let j=-4;j<=4;j++)rect(c,j*31,-234,10,19,'#372e3a');
    for(let i=0;i<4;i++)rect(c,-r-4+i*78,-211,80,5,'#fde3a4');
  }else if(id==='lamp'){
    for(const s of [-1,1]) {
      bar(c,[[0,-16],[0,-155],[s*39,-182]],7,steel);
      panel(c,s*39-19,-181,38,14,ivory,sun);
      glow(c,s*39,-166,36,'#ffde6e8f');
    }
    panel(c,-21,-31,42,31,'#4e6378',steel);
  }else if(id==='debris'||id==='wreck')rocks(c,b,'#6c6467','#ba9474');
  else if(id==='anchor'||id==='post'){
    stone(c,-r,-128,2*r,128,'#59403d','#a37660');
    truss(c,-r,-154,2*r,26,steel);
    for(const s of [-1,1])bar(c,[[s*27,-148],[s*r,-14]],10,steel);
    for(let i=0;i<3;i++)lens(c,0,-107+33*i,10,sun);
  }else if(id==='cones'){
    for(const s of [-1,1]){
      const x=s*21;
      poly(c,[[x-17,-6],[x,-70],[x+17,-6]],flare,night,3);
      rect(c,x-9,-35,18,10,ivory);
      floor(c,x-21,-9,42,9,'#a13e2d');
    }
  }else if(id==='squad')vehicle(c,b,snow,'patrol');
  else if(id.startsWith('taxi'))vehicle(c,b,'#f3a927','taxi');
  else if(id==='sedan')vehicle(c,b,'#733443');
  else vehicle(c,b,id==='truck'?'#8a3333':'#889dac','truck');
}

function shell(c,x,y,r){
  at(c,x,y,()=>{
    for(let i=-3;i<=3;i++)at(c,0,0,()=>{
      c.rotate(i*.35);
      oval(c,0,-r*.55,r*.18,r*.55,i%2?brass:sun,wine,2);
      line(c,[[0,-r*.95],[0,-r*.35]],ivory,3);
    });
    lens(c,0,-r*.12,r*.27,sky,wine);
  });
}
function column(c,x,y,h,col){
  floor(c,x-13,y-h,26,h,col);
  rect(c,x-8,y-h,6,h,ivory);
  for(const a of [y-h,y-14]){
    floor(c,x-19,a,38,13,brass);
    rect(c,x-15,a+3,30,4,sun);
  }
}
function velvet(c,x,y,w,h){
  for(let i=0;i<5;i++){
    const u=x+i*w/5;
    bevel(c,u,y,w/5+1,h,5,i%2?'#9e203e':'#c3344e','#5b1933');
    rect(c,u+3,y+10,3,h-18,'#ee6959');
  }
  rect(c,x,y+h-17,w,5,sun);
}
function starArt(c,b){
  const {w,id}=b,r=w/2-4;
  if(id==='stage'){
    panel(c,-r,-181,2*r,166,wine,sun,16);
    oval(c,0,-142,130,86,wine,night,4);
    oval(c,0,-142,122,78,'#dc8143',sun,6);
    oval(c,0,-142,109,66,'#255887',plum,5);
    floor(c,-108,-136,216,101,'#1c3465');
    glow(c,0,-134,106,'#4286ff');
    for(let i=-3;i<=3;i++){
      const x=i*31;
      poly(c,[[x,-176+.56*i*i],[x-24,-38],[x+24,-38]],'#8beaff32',null);
      lens(c,x,-167+i*i*2,4,sky);
    }
    for(const s of [-1,1]){
      column(c,s*130,-12,158,brass);
      velvet(c,s*104-22,-175,44,150);
      poly(c,[[s*137,-181],[0,-205],[s*48,-136],[s*81,-120]],'#b32847',sun,4);
      line(c,[[s*94,-155],[s*48,-168],[0,-199]],'#ff8264',6);
      floor(c,s*105-22,-78,44,10,brass);
      lens(c,s*105,-73,8,sky);
    }
    shell(c,0,-178,52);
    for(let j=0;j<4;j++){
      const a=98+j*18;
      panel(c,-a,-47+j*12,2*a,14,j%2?'#8f2f47':'#b8494e',sun);
      for(let x=14-a;x<a;x+=24)rect(c,x,-41+j*12,6,6,ivory);
    }
  }else if(id==='suite'||id==='cabin'||id==='flare'){
    const hot=id==='flare';
    panel(c,-r,-164,2*r,161,'#c07b5b',ivory,21);
    for(const s of [-1,1])column(c,s*(r-11),-4,164,wine);
    oval(c,0,-97,r*.68,62,'#623853',night,4);
    oval(c,0,-97,r*.61,55,hot?'#ff8b38':'#264a79',sun,4);
    if(hot){
      glow(c,0,-90,74,'#ffe73c');oval(c,0,-91,34,32,ivory,sun);
      poly(c,[[-45,-80],[-14,-128],[3,-78],[10,-115],[40,-65]],'#df672f',null);
    }else{
      oval(c,8,-101,40,25,'#4b7f99',sky);
      line(c,[[-42,-93],[45,-109]],ivory,4);
    }
    shell(c,0,-139,55);
    panel(c,4-r,-37,2*r-8,34,wine,sun);
    for(let i=-2;i<=2;i++)diamond(c,i*21,-20,7,11,ivory,brass);
  }else if(id==='vase'||id==='plume'||id==='bowl'){
    shell(c,0,-72,r*.91);
    oval(c,0,-64,r,19,brass,wine,3);
    oval(c,0,-71,r,12,ivory,brass);
    column(c,0,0,53,id==='vase'?plum:wine);
  }else if(id==='piano'||id==='keys'){
    panel(c,-r+15,-69,w-38,60,wine,brass);
    poly(c,[[-r,-82],[-r,-128],[-59,-149],[r-18,-123],[r,-88],[r,-55],[-r,-55]],'#241930',night,4);
    poly(c,[[-r,-107],[-r,-127],[-59,-145],[r-19,-119],[r,-94]],'#65415b',brass);
    const n=Math.floor(w/11),dx=(w-20)/n;
    for(let i=0;i<n;i++){
      rect(c,6-r+dx*i,-80,dx-1,21,ivory);
      if(i%3)rect(c,3-r+dx*i,-80,5,12,night);
    }
    for(const s of [-1,1])column(c,s*(r-15),0,49,wine);
  }else if(id==='harp'){
    bar(c,[[-r,-155],[r,-112],[-r,0],[-r,-155]],12,sun);
    for(let i=0;i<7;i++)line(c,[[i*13-r,-155+i*5],[i*13-r,-i*14]],ivory,3);
    shell(c,-r,-145,23);
  }else if(id==='bar'||id==='table'){
    column(c,0,0,65,plum);oval(c,0,-64,r,21,brass,wine,4);
    oval(c,0,-73,r,17,ivory,wine);
    for(const x of [-32,0,32]){
      bar(c,[[x,-77],[x,-99]],4,brass);
      poly(c,[[x-11,-112],[x+11,-112],[x,-92]],x?sky:wine,brass);
    }
  }else{
    velvet(c,-r+11,-93,w-30,73);
    panel(c,-r,-54,2*r,52,wine,peach,17);
    for(let i=-2;i<=2;i++)lens(c,i*24,-32,4,sun);
    for(const s of [-1,1])column(c,s*(r-14),0,71,plum);
  }
}

function terminal(c,x,y,w,h){
  bevel(c,x,y,w,h,7,night,steel,4);
  for(let j=0;j<6;j++){
    const v=y+9+j*(h-12)/6;
    rect(c,x+9,v,w-18,3,'#294555');
    rect(c,x+9,v,(w-18)*(.19+(j*13%5)*.084),3,sky);
    rect(c,x+w-16,v,6,4,j%3?lamp:peach);
  }
}
function globe(c,x,y,r){
  oval(c,x,y,r,r,'#142d4f',night,6);
  oval(c,x,y,r-3,r-3,'#164477',sky,3);
  for(let i=1;i<4;i++){
    oval(c,x,y,r*i*.25,r-4,null,'#77cdee8e');
    oval(c,x,y,r-4,r*i*.25,null,'#77cdee7c');
  }
  for(const s of [-1,1])at(c,x,y,()=>{
    poly(c,[[-.7,-.34],[-.38,-.72],[-.2,-.54],[-.05,-.56],[.19,-.24],[-.18,-.21],[-.26,.14],[-.46,-.08],[-.76,-.07]].map(([u,v])=>[s*u*r,s*v*r]),'#6bddd6',null);
  });
  at(c,x,y,()=>{
    c.rotate(-.27);
    oval(c,0,0,r*1.24,r*.25,null,snow,2);
    lens(c,r*1.18,0,5,sun);
  });
}
function mibArt(c,b){
  const {w,id}=b,r=w/2-4;
  if(id==='screen'){
    panel(c,-r,-177,2*r,164,'#536374',snow,21);
    bevel(c,-r+11,-167,2*r-22,114,10,night,steel,3);
    for(let i=0;i<7;i++)rect(c,19-r,-158+i*16,w-47,1,'#36516b');
    for(let x=22-r;x<r-22;x+=11)rect(c,x,-158,1,93,'#36516b');
    for(const s of [-1,1]){
      terminal(c,s*90-31,-155,62,81);
      lens(c,s*110,-185,6,sky);
    }
    globe(c,0,-110,45);
    panel(c,-r-6,-51,2*r+12,49,'#6d8294',steel,11);
    for(let i=-5;i<=5;i++){
      floor(c,i*23-9,-42,18,22,night);
      for(let j=-1;j<=1;j++)rect(c,i*23+j*5-2,-38,4,8,(i+j)%3===0?sky:snow);
    }
  }else if(id==='planet'){
    panel(c,-r,-48,2*r,48,'#364152',snow);
    poly(c,[[-r*.49,-40],[0,-160],[r*.49,-40]],'#5aefff4a',null);
    globe(c,0,-120,r*.73);
    for(let i=-2;i<=2;i++)rect(c,i*22-4,-23,10,5,sky);
  }else if(id==='lift'||id==='pods'){
    panel(c,-r,-199,2*r,199,'#8494a2',snow,19);
    for(const s of [-1,1]){
      const x=s*r*.47;
      if(id==='lift'){
        floor(c,x-r*.41,-160,r*.82,154,steel);
        rect(c,x-r*.33,-154,12,139,snow);rect(c,x-9,-135,17,34,night);
      }else{
        bevel(c,x-36,-164,72,151,28,night,steel,6);
        oval(c,x,-94,23,56,'#103a50',sky,3);glow(c,x,-90,48,'#84ffe4b2');
        for(let i=0;i<5;i++)rect(c,x-12,-127+i*15,24,4,'#a4f5ff');
      }
    }
    terminal(c,-50,-192,100,26);
  }else if(id==='bags'||id==='belt'||id==='rail'){
    panel(c,-r,-63,2*r,63,'#7c8794',steel);
    bevel(c,5-r,-86,2*r-10,63,18,night,steel,5);
    for(let i=17-r;i<r-9;i+=12)rect(c,i,-74,4,37,'#55647d');
    for(const s of [-1,1]){
      const x=s*r*.46;
      floor(c,x-9,-110,18,14,night);
      panel(c,x-22,-101,44,43,s<0?'#7a452a':night,ivory);
      rect(c,x-12,-95,5,34,brass);
    }
  }else if(id==='chair'){
    // A slim airport bench. A scan strip and an ID reader face the queue.
    panel(c,-82,-23,164,10,steel,ivory);
    for(const s of [-1,1])floor(c,s*58-6,-12,12,10,steel);
    for(let i=-1;i<=1;i++){
      const x=i*49;
      panel(c,x-21,-94,42,55,night,steel);
      for(let j=0;j<4;j++)rect(c,x-14,-78+j*8,28,2,'#536886');
      panel(c,x-22,-42,44,16,'#354053',ivory);
    }
    panel(c,-23,-114,46,26,night,steel);
    lens(c,-9,-101,7,sky);
    for(let j=0;j<3;j++)rect(c,3,-107+j*5,12,2,ivory);
  }else if(id==='seat'){
    for(let i=-1;i<=1;i++){
      const x=i*51;
      floor(c,x-5,-51,10,45,steel);
      panel(c,x-24,-91,48,61,'#354053',steel,9);
      panel(c,x-24,-41,48,27,night,steel);
      floor(c,x-19,-7,38,7,steel);
    }
  }else if(id==='camera'){
    bar(c,[[0,-2],[0,-129]],9,steel);
    panel(c,-44,-149,88,42,'#4c5568',steel);
    lens(c,-23,-127,18,sky);lens(c,21,-128,7,flare);
    panel(c,-31,-20,62,19,night,steel);
  }else{
    panel(c,-r,-115,w-8,115,steel,snow);
    terminal(c,9-r,-102,2*r-18,58);
    bevel(c,11-r,-39,2*r-22,22,6,night);
    rect(c,16-r,-33,r,4,id==='scanner'?flare:sky);
  }
}
function titanArt(c,b){
  const {w,id}=b,r=w/2-3;
  if(id==='tower'){
    c.scale(1,.73);
    // The penthouse is cantilevered. The short approach steps are on the
    // floor layer so they stay visible while the upper floors fade out.
    for(const s of [-1,1]){
      bar(c,[[s*46,-46],[s*132,-137]],24,steel);
      bar(c,[[s*68,-67],[s*142,-136]],8,royal);
      panel(c,s*69-24,-36,48,32,royal,sky);
      aerial(c,s*104,-204,57);
    }
    bevel(c,-65,-171,130,171,15,royal,night,5);
    for(let i=0;i<5;i++){
      const y=-145+i*22;
      floor(c,-58,y,116,18,'#14315c');
      for(let j=-2;j<=2;j++)rect(c,j*21-9,y+3,18,11,j%2?'#3cc9ee':'#67edff');
    }
    for(const x of [-66,56])floor(c,x,-167,11,166,'#cee5ed');
    for(let i=0;i<3;i++)panel(c,-r+i*11,-214-i*8,2*r-22*i,63+i*12,i===2?'#3b70b5':'#84bdde',snow,10);
    for(let i=-5;i<=5;i++)glass(c,i*24-11,-216,21,44,i<2?'#29bde9':'#7deaff');
    floor(c,-r,-163,2*r,16,'#92c4e7');rect(c,-r+4,-159,2*r-8,5,snow);
    panel(c,-51,-46,102,45,steel,snow);
    for(const s of [-1,1])floor(c,s*17-15,-35,30,34,night);
    rect(c,-2,-35,4,34,sky);
    for(const x of [-90,90])glow(c,x,-183,32,'#bcf9ff6c');
  }else if(id==='antenna'){
    for(const s of [-1,1])bar(c,[[s*42,-16],[0,-193]],11,steel);
    for(let i=0;i<5;i++)bar(c,[[-40+i*6,-29-i*25],[40-i*6,-29-i*25]],6,royal);
    panel(c,-r,-38,2*r,38,royal,sky);
    aerial(c,0,-177,66);
    for(const s of [-1,1])oval(c,31*s,-154,22,33,sky,night,4);
  }else if(id==='gym'||id==='hangar'){
    panel(c,-r,-133,2*r,132,royal,steel,15);
    if(id==='hangar'){
      floor(c,15-r,-90,2*r-30,88,'#24365f');
      for(let i=0;i<6;i++)rect(c,18-r,-84+i*14,2*r-36,10,i%2?'#5c97b1':'#83c3d8');
      for(const x of [-r+9,r-9])lens(c,x,-77,6,flare);
    }else{
      for(let i=-2;i<=2;i++)glass(c,i*32-13,-91,26,75,'#68e0ed');
    }
    panel(c,-r-4,-126,2*r+8,26,steel,snow);
    for(let i=-2;i<=2;i++)rect(c,i*27-11,-119,22,10,night);
  }else if(id==='bay'){
    truss(c,-r,-57,2*r,39,'#5279ab');
    for(const x of [-68,-24,24,68]){
      panel(c,x-21,-123,42,70,steel,snow);
      glass(c,x-16,-117,32,48,'#256ba9');
      line(c,[[x-9,-72],[x+9,-109]],sky,3);
    }
    floor(c,-r,-16,2*r,14,royal);
  }else if(id==='van')vehicle(c,b,'#387aca','truck');
  else if(id==='buoy')for(const s of [-1,1])buoy(c,23*s,-5,25);
  else if(id==='pool'){
    oval(c,0,-44,r,42,steel,night,4);oval(c,0,-54,r-7,35,'#30bace',night,4);
    for(let i=0;i<5;i++)rect(c,-31+i*11,-34-i*9,22,4,'#c9ffff');
  }else if(id==='kayak'){
    for(const s of [-1,1]){
      const y=-43+s*25;
      poly(c,[[-r,y],[0,y-23],[r,y],[0,y+23]],s<0?flare:sun,night,4);
      oval(c,0,y,31,11,night,ivory);
      bar(c,[[-55,y+17],[52,y-20]],3,steel);
    }
  }else if(id==='steps') {
    for(let i=0;i<6;i++){
      const u=r-i*5;
      panel(c,-u,-19-i*18,2*u,19,royal,steel);
    }
  }else rocks(c,b,'#4d6c86','#7994a5');
}

function linkChain(c,x,y,u,v){
  const n=Math.max(2,Math.ceil(Math.hypot(u-x,v-y)/16));
  for(let i=0;i<=n;i++)at(c,x+(u-x)*i/n,y+(v-y)*i/n,()=>{
    c.rotate(Math.atan2(v-y,u-x));
    oval(c,0,0,13,i%2?7:4,night,'#100d17',7);
    oval(c,0,0,12,i%2?7:3,null,'#97899b',4);
    rect(c,-6,i%2?-8:-4,12,2,'#daa095');
  });
}
function gothic(c,x,y,r,h,light){
  poly(c,[[x-r,y],[x-r,y-h*.72],[x,y-h],[x+r,y-h*.72],[x+r,y]],light,night,4);
  line(c,[[x-r,y-h*.44],[x+r,y-h*.44]],night,4);
  rect(c,x-2,y-h+5,4,h-4,night);
}
function darkArt(c,b){
  const {w,id}=b,r=w/2-4,coal='#241e2e',stoneGrey='#44364e',rust='#a44543';
  if(id==='clock'){
    panel(c,-r,-177,2*r,176,coal,rust,14);
    for(const s of [-1,1]){
      const x=s*80;
      gothic(c,x,-7,14,202,'#c32e46');
      poly(c,[[x-20,-178],[x,-257],[x+22,-179]],coal,rust,3);
    }
    for(let j=-2;j<=2;j++)gothic(c,j*27,-4,11,60,'#fb4754');
    oval(c,0,-113,75,75,'#483645',night,6);
    oval(c,0,-113,61,61,'#a11d38',rust,6);
    glow(c,0,-111,74,'#ff4328');
    at(c,0,-113,()=>{
      for(let j=0;j<12;j++){c.rotate(TAU/12);rect(c,-3,-57,6,15,night);}
      line(c,[[-32,-11],[0,0],[11,-48]],night,7);
      lens(c,0,0,7,'#eb6a54');
    });
    poly(c,[[-15,-180],[4,-197],[56,-174],[24,-145],[47,-139],[25,-110],[25,-131],[4,-147],[11,-160]],coal,night);
    linkChain(c,-r,-133,r,-17);
  }else if(id==='spire'||id==='needle'||id==='belfry'||id==='perch'){
    const h=id==='perch'?112:id==='needle'?158:139;
    for(const s of [-1,1]){
      const x=s*(r-16);
      panel(c,x-16,-h+23,32,h-23,stoneGrey,rust);
      poly(c,[[x-21,-h+29],[x+s*7,-h-73],[x+21,-h+29]],coal,rust,3);
      gothic(c,x,-22,9,h-60,'#da2642');
    }
    panel(c,-r*.55,-h,r*1.1,h,'#4e4050',rust);
    poly(c,[[-r*.72,-h],[0,-h-114],[r*.72,-h]],coal,night,5);
    line(c,[[-r*.65,-h],[0,-h-110],[5,-h]],'#914252',4);
    lens(c,0,-h-110,5,flare);
    gothic(c,0,-13,r*.31,h-25,'#ea3441');
    linkChain(c,-r,-h+16,r,-26);
    floor(c,-r,-15,2*r,14,stoneGrey);
  }else if(id==='cage'||id==='forge'||id==='roof'){
    panel(c,-r,-126,2*r,124,coal,rust);
    for(let j=-2;j<=2;j++)gothic(c,j*r*.37,-16,r*.14,94,id==='forge'?peach:rust);
    for(let i=-2;i<=2;i++) {
      const x=i*r*.4;
      poly(c,[[x-15,-116],[x,-169+i%2*22],[x+15,-116]],stoneGrey,night,3);
    }
    for(const y of [-121,-65,-13])floor(c,-r-5,y,2*r+10,9,stoneGrey);
    if(id==='forge')glow(c,0,-53,73,'#ff8b316a');
  }else if(id==='chain'||id==='links'){
    for(let j=0;j<3;j++)linkChain(c,-r+5,-20-33*j,r-5,-8-33*j);
  }else if(id==='hook'){
    linkChain(c,0,-152,0,-71);
    bar(c,[[0,-63],[21,-52],[21,-21],[0,-13],[-29,-22],[-34,-59]],14,'#897887');
    poly(c,[[-48,-35],[-41,-76],[-27,-43]],rust,night);
  }else if(id==='bell'){
    panel(c,-r,-34,2*r,34,coal,rust);
    poly(c,[[-r*.84,-38],[-41,-67],[-28,-121],[0,-142],[32,-118],[45,-70],[r*.82,-38]],'#795048',night,4);
    line(c,[[-41,-67],[-28,-121],[0,-142]],'#d5997a',5);
    for(const y of [-66,-46])rect(c,-52,y,104,4,brass);
    linkChain(c,0,-188,0,-142);
  }else if(id==='thorn'){
    for(let j=-2;j<=2;j++)poly(c,[[j*23-18,-6],[j*31,-146+26*Math.abs(j)],[j*23+18,-6]],coal,rust,4);
  }else rocks(c,b,coal,'#785860');
}

function gateArt(c,b,world){
  const [,edge,light,,trim]=palette[world],r=b.w/2;
  const metal=world===MIB||world===TITANS;
  for(const s of [-1,1]){
    const x=s*(r-5);
    panel(c,x-11,-84,22,83,edge,light);
    rect(c,x-5,-64,10,43,trim);
    panel(c,x-17,-14,34,14,trim,light);
    lens(c,x,-87,9,b.opened?lamp:flare);
  }
  if(b.opened)return;
  if(world===DARK) {
    for(const s of [-1,1])linkChain(c,-r+5,-49+s*24,r-5,-49-s*24);
  }else if(world===STAR){
    velvet(c,-r+8,-93,2*r-16,86);shell(c,0,-45,25);
  }else if(metal){
    for(let y=-69;y<=-15;y+=14) {
      rect(c,8-r,y,2*r-16,6,'#54caff8c');
      rect(c,8-r,y+2,2*r-16,2,sky);
    }
  }else if(world===BEN){
    for(let j=0;j<2;j++)floor(c,-r,-62+j*32,2*r,12,'#b6733e');
    line(c,[[-r+8,-61],[r-8,-22]],'#7d4624',7);
  }else if(world===BAY){
    for(const y of [-65,-34]){
      line(c,[[8-r,y],[0,y+16],[r-8,y]],ivory,5);
      for(const x of [-28,0,28])lens(c,x,y+11,8,flare);
    }
  }else {
    floor(c,6-r,-63,2*r-12,31,sun);
    for(let x=14-r;x<r-22;x+=19)line(c,[[x,-34],[x+14,-61]],night,6);
  }
}

const drawings={
  [BEN]:campArt,[TOKYO]:tokyoArt,[BAY]:bayArt,[BRIDGE]:bridgeArt,
  [STAR]:starArt,[MIB]:mibArt,[TITANS]:titanArt,[DARK]:darkArt
};
const layers=new WeakMap();
function prop(c,district,b,time,{player}={}){
  const world=district.universe,base=b.y+b.h*.5;
  const draw=b.id==='pass'?gateArt:drawings[world];
  let cache=layers.get(c);
  if(!cache){cache=new Map();layers.set(c,cache);}
  const key=world+'-'+b.id+(b.opened?'-open':'');
  let art=cache.get(key);
  const mid=Math.ceil(b.w*.5)+69;
  if(!art&&c.canvas?.ownerDocument){
    art=c.canvas.ownerDocument.createElement('canvas');
    art.width=mid*2;art.height=340;
    const brush=art.getContext('2d');
    brush.translate(mid,299);brush.lineJoin='round';
    draw(brush,b,world);cache.set(key,art);
  }
  c.save();c.translate(b.x,base+FOOT);
  if(player&&player.y<base&&player.y>base-286&&Math.abs(player.x-b.x)<=b.w/2+16)c.globalAlpha*=.38;
  if(art)c.drawImage(art,-mid,-299);
  else draw(c,b,world);
  c.restore();
}
function air(c,district,layout,time,{reducedMotion=false}={}){
  const world=district.universe,t=reducedMotion?0:time;
  c.save();c.translate(0,FOOT);
  if(world===BAY||world===TITANS){
    for(let i=0;i<42;i++){
      const x=45+(i*599+27*t)%1730,y=125+(i*293)%857;
      line(c,[[x-8,y+1],[x,y+4*Math.sin(i+t)],[x+17,y],[x+21,y+2]],'#bdfff7a6',2);
    }
    if(world===BAY)for(let i=0;i<4;i++){
      const y=633+((i*26+t*32)%104);
      line(c,[[703,y-10],[742,y+4],[786,y+9]],'#e0fffc97',3);
    }
  }else if(world===MIB){
    for(const s of [-1,1]) {
      const x=845+s*(18+t*48%130),y=716+Math.abs(x-845)*.67;
      line(c,[[x-s*12,y-10],[x,y],[x-11*s,y+7]],sky,4);
    }
  }else if(world===STAR){
    for(const x of [784,864])glow(c,x,616,88+18*Math.sin(t*2),'#ffc76352');
  }else if(world===BRIDGE){
    for(let i=0;i<81;i++) {
      const x=18+(i*661+72*t)%1826,y=39+(i*143+119*t)%1015;
      line(c,[[x,y],[x+4,y+11]],'#beebff66');
    }
  }else{
    const forest=world===BEN;
    for(let i=0;i<58;i++){
      const x=47+(i*557+11*t)%1750,y=40+(i*221+965-(t*24)%965)%965;
      const col=forest?'#ecff8b':world===DARK?'#ff3e53':'#ffaf58';
      glow(c,x,y,12,col+'57');rect(c,x,y,4,3,col);
    }
    if(forest)glow(c,730,635,95+12*Math.sin(5*t),'#ff923f8c');
  }
  c.restore();
}

// These are the individual art directions read by the offline atlas. Each
// passage exports both states with its posts anchored to the same position.
const plans={
  [BEN]:{
    plan:camp,
    brief:'Depuis le bitume aux bandes jaunes, contourner le foyer en suivant le sentier de terre ocre. Le grand camping-car bicolore au nord se repère entre les sapins et la tente de toile orange. Traverser le ruisseau à l’ouest ou couper par la barrière de rondins à l’est pour rejoindre les virages de la route.',
    sprites:{
      lookout:'Mirador du camp. Vitres dorées sous un toit de bardeaux rouges. Échelle en bois clair entre deux rangées de jambes de force brunes.',
      pines:'Pins serrés. Trois cimes à étages triangulaires vert sombre et un jeune arbre plus clair devant les troncs.',
      camper:'Grand camping-car de la halte. Profil horizontal crème à large bande rouge rouille, trois baies bleu fumé, porte avec marchepied, rétroviseur et antenne en râteau. Souligner les jantes épaisses, les feux de position et le caisson de toit.',
      tent:'Tente familiale à arête longue. Toile orange doré, pan roux à droite et entrée triangulaire noire avec un rabat au soleil.',
      boulder:'Amas de granit au bout de la clairière. Sommets plats éclairés en beige, pans de pierre brun gris et petits cailloux au pied.',
      tree:'Petit groupe de conifères du virage. Silhouettes hautes et serrées, touches vert anis sur les branches supérieures.',
      picnic:'Table du pique-nique. Quatre planches ambrées sur des pieds croisés, banc bas, glacière turquoise et gobelet rouge.',
      fire:'Feu de camp. Deux bûches croisées parmi les galets, flamme jaune à pointes orange, lueur chaude au niveau du sol.',
      pass:'Clôture forestière. Deux rondins à éclisse oblique entre des pieux à réflecteurs. À l’ouverture retirer le panneau et allumer les deux feux verts.',
      logs:'Réserve de bois. Trois sections de rondins en pyramide, écorce brune et cernes concentriques clairs.',
      saplings:'Bosquet de jeunes pins le long de la clôture. Houppiers imbriqués à contre-jour vert jaune, branches basses étalées.',
      water:'Bassin du ruisseau. Anneau de pierre vert de gris, eau turquoise à rides courtes, touffes de joncs de part et d’autre.',
      map:'Plan de randonnée sur deux poteaux. Dessiner un cours d’eau brisé, un pin et un losange rouge sur fond de papier jauni.',
      trailer:'Caravane compacte du stationnement. Trois fenêtres, carrosserie crème et rouge, deux roues cerclées et crochet d’attelage vers la droite.',
      grove:'Massif du sud. Étaler quatre feuillages de hauteur décalée sur des troncs résineux à l’ombre.'
    }
  },
  [TOKYO]:{
    plan:evacuate,
    brief:'À Tokyo, une immense empreinte à trois griffes fend le carrefour. Laisser ses crevasses franchissables entre la tour de télécommunications et le véhicule d’évacuation. Le verre bleu au creux de l’empreinte reste solide. Franchir les deux passages zébrés à l’est, puis contourner le barrage entre la boutique et l’hôtel.',
    sprites:{
      offices:'Bureaux du quartier ouest. Mur rideau bleu ardoise, fenêtres orange dispersées sur plusieurs étages et machinerie grise en toiture.',
      railcar:'Voiture de train urbain à l’arrêt. Bande vert pétrole sous les baies, liseré blanc et pantographe en losange couché.',
      mast:'Tour de télécommunications. Treillis évasé à six niveaux, segments rouges et ivoire, deux belvédères superposés à petites fenêtres chaudes. Aiguille rayée et feu rouge au sommet.',
      lean:'Tour éventrée inclinée vers le carrefour. Entaille irrégulière sur le côté ouest, vitres d’ambre et débris de béton accumulés à la base.',
      shop:'Boutique basse aux fenêtres éclairées. Enseigne verticale vermillon à motifs ivoire sur la droite du bâtiment.',
      hotel:'Hôtel étroit et haut, au bord du barrage. Quadrillage bleu nuit, lanterne publicitaire rouge allongée et rez-de-chaussée vitré.',
      bus:'Autobus d’évacuation rouge bordeaux. Rangée de cinq baies bleutées, large bande crème et jantes bleues.',
      roadwork:'Balise de travaux. Panneau ocre à trois diagonales noires monté sur deux tréteaux inclinés.',
      tanker:'Camion de secours orange. Caisse courte nervurée, cabine vitrée côté droit et petites roues d’acier.',
      pass:'Barrage routier noir et jaune à diagonales. Conserver les piliers et changer la teinte des feux quand la traverse est levée.',
      concrete:'Béton du viaduc écroulé. Dalles anguleuses aux têtes éclairées par les incendies, parois gris violacé.',
      siren:'Alerte d’évacuation. Deux pavillons d’acier opposés sous un gyrophare rouge, mât sur une traverse jaune et noire.',
      wagon:'Navette de réserve du sud. Grand fourgon gris bleuté à cinq glaces alignées, pare-chocs brillants et ceinture ivoire.',
      wreck:'Tas de gravats de la chaussée sud. Cinq fragments de maçonnerie, grands pans gris brun et arêtes ocre.',
      glass:'Amas de verre de façade tombé dans la trace. Faire contraster les éclats bleus translucides et les facettes cyan sur la terre brûlée.'
    }
  },
  [BAY]:{
    plan:inlet,
    brief:'Dans le bassin de Jamaica Bay, le ponton en bois contourne la vedette de recherche du H.E.A.T. Un long sillage blanc franchit les plaques de verre entre les quais. À l’ouest repérer la grue, à l’est la grande parabole. La barrière de flotteurs au sud écourte la boucle entre le poste du pilote et le cabestan.',
    sprites:{
      hut:'Bureau du quai. Module d’acier bas à fenêtres bleues et treillis horizontal, porte de marine et antenne de signalement.',
      crane:'Grue de levage au portique orange. Poutrelle horizontale ajourée, cabine à vitre cyan et crochet suspendu à droite.',
      ship:'Vedette de la mission scientifique, étrave tournée vers la gauche. Longue coque bleu pétrole, liseré blanc et quille rouge. Neuf hublots ronds sous deux étages de timonerie, cheminée courte, antenne et capteur lumineux au bout d’une potence.',
      dish:'Grande parabole du quai. Réflecteur bleu gris vu de trois quarts, incliné vers la gauche, trois tiges portant un capteur rouge.',
      lab:'Laboratoire sur pilotis. Façade bleu grisé, cinq fenêtres turquoise, extracteur sous les baies et mât radio en toiture.',
      buoys:'Deux bouées de balisage étroites. Corps corail à bande blanche et voyant jaune sur un petit mât.',
      ribs:'Canot de relevé à nez étiré, rouf blanc et gros pare-battages noirs cerclés de jaune.',
      skiff:'Embarcation de liaison du bassin est. Vitre rectangulaire bleu ciel, coque grise, défenses alignées et peinture écarlate au ras de l’eau.',
      reef:'Récif du bassin ouest. Rangée de fragments d’ardoise à surfaces lisses, reflets d’eau gris bleu.',
      pilot:'Cabine du pilote. Façade courte à toiture en treillis, montant d’antenne à pointe rouge et signal lumineux au-dessus de la porte.',
      pass:'Barrage flottant. Deux cordages crème portant six flotteurs rouges entre les mâts du quai. À l’ouverture enlever cordes et flotteurs, passer les lanternes au vert.',
      capstan:'Cabestan. Socle en acier gris, grande joue circulaire bleu nuit et bouton de laiton sur le dessus.',
      sonar:'Antenne du ponton sud. Grand disque à trois entretoises, bras de détection incliné vers la droite sur pied double bleu de Prusse.',
      cargo:'Conteneurs de matériel océanographique. Une caisse rouille au-dessus d’une caisse bleu profond, tôles verticales et plaques blanches.'
    }
  },
  [BRIDGE]:{
    plan:span,
    brief:'L’axe du pont de Brooklyn se partage en deux files de circulation sous les arcs de pierre. Monter en diagonale sur le tablier de lattes entre les véhicules, puis rejoindre la bretelle de Manhattan au nord. Le barrage près de la patrouille se contourne par la bande du fleuve. Réserver au loin une ligne d’immeubles et quelques reflets sur l’eau.',
    sprites:{
      squad:'Voiture de patrouille blanche, pare-brise sombre et rampe de gyrophares rouge et bleu. Insigne losangé jaune sur la portière.',
      van:'Fourgon gris à caisse de tôle nervurée. Pare-brise vertical, deux jantes épaisses et feux d’angle contrastés.',
      arches:'Pylône de pont en maçonnerie ocre. Trois piles massives relient deux baies à arcs brisés. Dessiner plusieurs nervures dorées dans les ouvertures, une frise ajourée sous les couronnements et une ferme métallique à la base.',
      taxi:'Taxi jaune de la chaussée nord. Toit court, enseigne rectangulaire et damier noir entre les essieux.',
      truck:'Camion rouge brun immobilisé en amont. Flanc rainuré, fenêtre en bout de caisse et pare-chocs de métal clair.',
      anchor:'Massif d’ancrage des câbles. Maçonnerie verticale renforcée par deux diagonales, trois boulons dorés et traverse ajourée.',
      debris:'Blocs arrachés au trottoir. Pierres trapues aux bords chauds avec ombres mauves au pied des cônes.',
      cones:'Deux cônes de signalisation orange hauts sur bases carrées, une large rayure blanche en travers de chaque pointe.',
      pass:'Barrage d’évacuation à traverse de métal jaune et bandes obliques noires. Laisser les deux pieds avec signaux verts après ouverture.',
      'taxi-s':'Long taxi de la bretelle sud. Damier bas, enseigne de toit ambrée et phares allumés sur la droite.',
      post:'Butée du parapet rive sud. Appareil de briques brunes, poutres en acier et trois attaches de câbles en façade.',
      sedan:'Berline grenat abandonnée. Habitacle bas aux vitres bleues, portières étirées et pare-chocs courts.',
      lamp:'Lampadaire double de la bande médiane. Deux lampes crème sur une fourche de métal bleuté. Socle rectangulaire sombre.',
      wreck:'Gravats à l’entrée de la passerelle. Long tas de dalles brisées, arêtes de pierre rouille et contre-jour violacé.'
    }
  },
  [STAR]:{
    plan:liner,
    brief:'Sur le pont du Fhloston Paradise, gravir le tapis bordeaux entre les marches en éventail. Les lumières bleues de la scène répondent au grand hublot orange. Rejoindre la galerie en croissant au nord, ou suivre la coursive pour contourner les rideaux du salon à l’est.',
    sprites:{
      cabin:'Salon côté bâbord. Deux colonnes écarlates autour d’un hublot bleu à grande planète, coquille dorée sur le linteau.',
      piano:'Piano laqué aubergine. Large caisse à bord doré, clavier blanc et pieds de bronze courts.',
      stage:'Scène du grand salon. Sept cônes de lumière bleue sous un arc doré. Drapés cramoisis, embrasses turquoise et grand coquillage à cabochon en clé de voûte. Quatre marches à rampe lumineuse.',
      flare:'Hublot en feu. Grand œil orange aux pointes dorées entre deux piliers pourpres, frise de losanges en façade.',
      suite:'Suite panoramique à moulures de cuivre, vue sur un astre annelé. Éventail d’or au-dessus de la vitre.',
      vase:'Vase aux éventails. Haute plume de métal ouvragée au-dessus d’une coupe sur colonne violette.',
      chaise:'Longue chaise à haut dossier plissé rouge, deux accoudoirs dorés et rang de cinq boutons de laiton.',
      bowl:'Coupe de parade sur piédouche carmin. Sept branches de bronze serties d’une pierre bleue au centre.',
      bar:'Bar de la salle. Comptoir elliptique en ivoire à bord doré, trois verres colorés sur longs pieds.',
      pass:'Rideau du salon à cinq pans rouges brodés et attache en coquille. Une fois ouvert, seuls les montants dorés à feux verts demeurent.',
      plume:'Petit bouquet de palmettes dorées au bord du passage. Coupe blanche, bord safran et pied rouge.',
      seats:'Banquette capitonnée de velours écarlate. Plis en alternance, cinq têtes dorées, colonnettes aux deux extrémités.',
      harp:'Harpe triangulaire d’or. Sept cordes ivoire s’élèvent sous une volute de métal en éventail.',
      keys:'Petit clavier du pont inférieur. Laque violette, touches bicolores, deux pieds courts à bagues dorées.',
      table:'Table du foyer au plateau pâle sur pied violet. Verres bleu et rouge à coupe triangulaire.'
    }
  },
  [MIB]:{
    plan:customs,
    brief:'La file des arrivées remonte en créneaux derrière la douane. Au centre, un globe en lévitation et le tableau des vols guident les arrivants vers deux tapis de bagages sur le carrelage froid. Traverser la lumière du scanner au sud ou contourner le contrôle par la coursive ouest.',
    sprites:{
      seat:'Sièges d’attente. Trois coques sombres alignées sur piétements d’acier, dossier bleu graphite et assise noire.',
      lift:'Ascenseur de la centrale. Deux portes verticales argentées avec fentes noires, afficheur au-dessus du linteau.',
      planet:'Planisphère suspendu sur un faisceau bleuté. Terre quadrillée, continents turquoise et orbite blanche oblique sur un socle lumineux.',
      screen:'Tableau des vols. Grande dalle noire quadrillée sous deux témoins bleus. Globe au centre, listes de signaux cyan de chaque côté et clavier à onze modules en saillie.',
      pods:'Deux capsules de transit aux coins très arrondis. Intérieur bleu sombre à cinq anneaux turquoise par porte.',
      kiosk:'Borne de la douane dans un boîtier argenté. Afficheur sombre à plusieurs lignes, fente horizontale éclairée.',
      bags:'Retour des valises à l’ouest. Deux mallettes sanglées de laiton se détachent sur le caoutchouc noir strié.',
      belt:'Carrousel de la salle est. Bâti en métal bleu, rouleaux gris et deux bagages à poignée courte.',
      hatch:'Guichet de réception des dossiers. Écran de conférence vert et bleu, porte-documents en retrait sous le clavier.',
      chair:'Banc de trois places compactes. Assises bleu nuit à dossier ajouré, barre d’acier au sol et lecteur de badges à lentille bleue en hauteur.',
      camera:'Caméra de sécurité sur tige blanche. Grand objectif bleu et voyant rouge logés dans un carter oblong.',
      rail:'Petit convoyeur à bagages. Rails transversaux sur plateau sombre, deux valises courtes à bande jaune.',
      pass:'Portique de détection. Quatre faisceaux de lumière froide entre deux bornes métalliques. Couper les rayons et activer les voyants verts en position ouverte.',
      scanner:'Lecteur de laissez-passer. Boîtier rectangulaire en acier poli, écran à six lignes et scanner rouge dans une niche noire.'
    }
  },
  [TITANS]:{
    plan:island,
    brief:'Sur la baie de Jump City, une chaussée en T traverse les rochers au pied de la tour. Les chevrons blancs indiquent les marches de l’entrée. La jetée orientale contourne les bouées, tandis que le pont ouest rallie le pylône radio. La barrière lumineuse donne accès au virage derrière le hangar.',
    sprites:{
      antenna:'Relais hertzien. Pyramide d’acier ajourée à deux réflecteurs turquoise, antenne fine et pied bleu roi.',
      bay:'Station d’énergie. Quatre panneaux inclinés bleu marine à éclats cyan reposent sur une poutre ajourée.',
      tower:'Tour en T face à la baie. Grand étage panoramique en porte-à-faux à onze baies de verre bleu. Contreforts argentés obliques, fenêtres lumineuses alignées et doubles portes noires au pied de la tour.',
      gym:'Salle d’entraînement à cinq grandes baies cyan sous un bandeau de métal blanc. Socle bleu profond.',
      hangar:'Grand garage des véhicules. Six lames horizontales bleu gris entre deux feux rouges, frise de grilles noires au-dessus.',
      pebbles:'Morceaux de falaise. Schiste bleu gris à pans irréguliers éclairés sur leur tranche supérieure.',
      pool:'Bassin circulaire à bord argenté. Eau turquoise à reflets blancs en escalier, cuve ovale.',
      buoy:'Deux bouées voisines. Socles flottants corail à ceinture blanche, lanternes jaunes en partie haute.',
      rock:'Éperon rocheux allongé de la jetée sud. Grosses roches anguleuses gris bleu imbriquées.',
      kayak:'Deux kayaks superposés rouge et jaune. Places ovales noires et pagaies argentées en diagonale.',
      steps:'Escalier de la cale. Six gradins évasés bleus avec nez de marches en aluminium.',
      van:'Fourgon de liaison, caisse bleu roi nervurée et cabine claire côté droit. Roues à jantes cerclées.',
      pass:'Protection du hangar. Rideau horizontal de rayons bleus entre deux potelets cobalt. Après ouverture, rayons éteints et feux verts sur les potelets.'
    }
  },
  [DARK]:{
    plan:gotham,
    brief:'Au-dessus du gouffre de Gotham, deux grandes chaînes rejoignent un fermoir rouge dans la toiture. L’horloge crevée domine les passerelles en dents de scie entre les flèches. Chercher le détour ouest autour de la grille de chaînes suspendue sous la prison.',
    sprites:{
      cage:'Cellules hautes en ardoise noire. Cinq fenêtres rouges en ogive derrière trois bandes métalliques transversales.',
      needle:'Fine flèche d’ardoise. Deux aiguilles latérales et un vitrail rouge traversé par une chaîne d’acier.',
      spire:'Clocher gothique à trois pointes. Grand vitrail carmin au milieu, toit noir rayé de rouge et chaîne basse tendue en diagonale.',
      clock:'Horloge brisée. Cadran incandescent, douze marques noires, grande entaille dans le quart supérieur droit. Deux pinacles et lourde chaîne au-dessus des fenêtres ogivales.',
      forge:'Forge des combles. Lumière orange dans cinq lancettes hautes, nervures sombres et créneaux en pointe.',
      belfry:'Beffroi oriental aux vitraux de braise. Maçonnerie prune, contre-flèches obliques et maillons de métal vieilli.',
      perch:'Petite tourelle au bout du chemin de ronde. Toit démesuré sur base étroite de schiste et vitres rouges.',
      tile:'Tas d’ardoises au bord du vide. Plaques brisées gris mauve, faces d’ombre noires.',
      hook:'Crochet de suspension. Courte chaîne verticale, griffe d’acier recourbée en pointe rouillée sur la gauche.',
      pass:'Deux chaînes en croix tendues entre les bornes. Retirer entièrement les chaînes à l’ouverture et garder les lanternes aux deux extrémités.',
      chain:'Piles de maillons. Trois petits rangs en fer clair aux reflets de cuivre, ombre très sombre au centre.',
      roof:'Pignon de la falaise sud. Frise de cinq créneaux pointus et cinq lancettes aux vitres couleur rouille.',
      bell:'Cloche tombée. Panse de bronze sur socle de pierre, deux bandes dorées et courte suspension en fer.',
      thorn:'Cinq pieux noirs en éventail. Pointes inégales bordées de rouille et pied commun très sombre.',
      links:'Chaîne de réserve. Trois longueurs de fer entrelacées dans les combles, arêtes rosies par le ciel.'
    }
  }
};
export default Object.fromEntries(Object.entries(plans).map(([key,data])=>[key,{...data,ground,air,prop}]));
