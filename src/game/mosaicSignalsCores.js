// Approaches to the grandstands, bay, apartment, racing pits, rooftops,
// bunker and ruins. The first path is also the five-ring crossing.
import { TAU, cream, gold, ink, rect, line, poly, oval, glow, at, floor, flag } from './mosaicFacadeBrushes.js';
import { path, block, run, site } from './mosaicStreetPlans.js';
import { STREET_ROUTES } from './mosaicStreetRoutes.js';
import { MOSAIC_PERSON_FOOT_OFFSET as FOOT } from './mosaicCityRuntime.js';
import { drawBiomeGround } from './mosaicBiomeGround.js';

const ward='Deadman Wonderland', coast='Elfen Lied', flat='Gantz', pits='Gunnm';
const city='Inuyashiki', lake='Invincible', copper='Murder Drones', sand='Sword Art Online: Gun Gale Online';

const tower=(id,...args)=>block(id,'tower',...args);
const motor=(id,...args)=>block(id,'turbine',...args);
const low=(id,...args)=>block(id,'plinth',...args);
const booth=(id,...args)=>block(id,'kiosk',...args);
const pass=(x,y,w=98)=>block('pass','gate',x,y,w,42);
const crossing=(world,road,...steps)=>run(...STREET_ROUTES[world].slice(3),...steps.map(i=>road[i]));

// Backstage stairs beside the prison meet the oval outside the turnstiles.
function arena(){
  const ring=[[155,567],[155,434],[292,244],[498,179],[793,179],[932,254],[1146,179],[1407,179],[1600,302],[1637,479],[1480,569],[1036,569],[820,725],[553,569],[155,567]];
  return {
    landmarks:[
      tower('stand',837,434,396,136),booth('striped',470,403,203,139),booth('stripedEast',1213,450,132,123),
      tower('watch',188,132,161,146),low('bunting',728,80,303,62),booth('barred',1267,82,199,70),
      tower('wheel',1589,116,132,123),pass(1090,416),motor('drum',1457,384,146,101),
      low('lanes',268,661,235,74),booth('tickets',1575,682,170,95),
      booth('carriage',319,939,234,103),low('rail',673,914,184,78),low('turns',1131,928,218,77),tower('lights',1466,912,84,108)
    ],
    sites:[site('A',292,244,'Entrée du quartier G','G Ward entrance'),site('B',1637,479,'Pied des projecteurs','Floodlight base')],
    flow:crossing(ward,ring,1,2,4,5,7),
    paths:[
      path('oval',88,...ring),
      path('rim',67,[155,567],[78,646],[78,969],[166,1040],[1740,1040],[1740,245],[1600,302]),
      path('aisle',68,[292,244],[337,295],[588,295],[586,554],[553,569]),
      path('alley',59,[588,295],[793,179]),
      path('chute',60,[932,254],[1090,280],[1090,569]),
      path('boxes',54,[1090,280],[1366,280],[1366,569]),
      path('lamp',56,[1366,280],[1520,251]),
      path('parade',86,[78,796],[402,796],[553,716],[820,725],[1150,770],[1470,770],[1740,812]),
      path('red',65,[553,569],[553,716],[513,858],[513,1040]),
      path('exit',75,[820,725],[820,1040]),
      path('green',58,[1036,569],[1150,770],[1352,897],[1352,1040]),
      path('tunnel',60,[1470,770],[1407,666],[1480,569]),
      path('stalls',57,[1740,812],[1575,881],[1575,1040]),
      path('lane',58,[1637,479],[1740,571])
    ]
  };
}

// A coastal promenade wrapped around a glass bay, with two offset piers.
function breakwater(){
  const quay=[[119,1040],[119,721],[245,586],[245,289],[445,188],[684,188],[684,274],[956,274],[1212,131],[1468,131],[1582,245],[1740,245]];
  return {
    landmarks:[
      tower('tank',854,437,223,147),motor('compressors',592,424,148,117),booth('glass',1172,442,207,129),
      tower('beacon',110,442,90,179),low('sea',171,146,194,88),low('pipes',541,93,191,67),
      booth('discharge',877,123,238,93),motor('rotor',1645,113,144,99),pass(1444,418,103),
      tower('lock',1597,472,118,184),low('pier',377,415,150,185),motor('jets',401,683,164,92),
      low('rings',342,899,253,89),booth('cabin',687,931,145,111),low('reef',1278,932,351,100)
    ],
    sites:[site('A',119,721,'Pointe du phare','Beacon point'),site('B',1212,131,'Jetée des alarmes','Alarm jetty')],
    flow:crossing(coast,quay,2,3,5,7,8),
    paths:[
      path('spray',73,...quay),
      path('steps',76,[119,1040],[1740,1040],[1740,245]),
      path('dam',76,[245,586],[561,586],[721,550],[1019,550],[1170,626],[1444,626],[1592,723],[1740,723]),
      path('breakers',57,[245,289],[470,289],[470,586]),
      path('quarantine',67,[684,274],[704,334],[704,550]),
      path('observation',62,[956,274],[1019,354],[1019,550],[1019,795]),
      path('locks',60,[1582,245],[1444,245],[1444,626]),
      path('office',61,[1019,312],[1444,312]),
      path('beach',61,[119,721],[263,805],[564,805],[818,731],[1019,795],[1563,795],[1740,812]),
      path('stair',62,[561,586],[564,805],[564,1040]),
      path('visitor',56,[818,731],[818,1040]),
      path('gatehouse',60,[1019,795],[1019,1040]),
      path('ramp',60,[1563,795],[1563,1040]),
      path('helicopter',61,[1300,626],[1300,795])
    ]
  };
}

// The wandering reflections in the dark glass follow a rectangular switchback.
function apartment(){
  const gallery=[[110,567],[110,217],[323,217],[323,89],[762,89],[762,234],[1120,234],[1120,85],[1380,85],[1380,245],[1740,245]];
  return {
    landmarks:[
      tower('sphere',860,445,161,142),tower('window',551,391,297,181),tower('windowEast',1179,426,191,133),
      booth('cabinet',219,363,126,207),low('mat',214,110,147,105),booth('rack',523,190,228,86),
      booth('intercom',948,116,139,92),low('screen',1590,113,118,120),pass(1415,499,100),
      booth('wardrobe',1587,461,128,222),booth('door',235,638,118,110),low('shoes',1585,694,152,100),
      low('couch',452,918,309,120),low('bench',1157,896,232,86),tower('mirror',1410,932,114,108)
    ],
    sites:[site('A',323,89,'Palier des transferts','Transfer landing'),site('B',1585,814,'Couloir de sortie','Exit hallway')],
    flow:crossing(flat,gallery,1,2,4,5,6),
    paths:[
      path('mirror',67,...gallery),
      path('service',55,[110,567],[110,1040],[1740,1040],[1740,245]),
      path('front',82,[110,540],[335,540],[335,592],[725,592],[725,811],[996,811],[996,577],[1415,577],[1415,814],[1740,814]),
      path('stairs',66,[323,217],[335,278],[335,540]),
      path('sync',60,[335,278],[743,278],[743,592]),
      path('balcony',63,[743,278],[1007,278],[1007,577]),
      path('seam',63,[1007,577],[725,577]),
      path('panel',61,[1007,293],[1415,293],[1415,577]),
      path('turn',56,[1380,245],[1415,293]),
      path('arrival',68,[110,789],[725,789],[996,789],[1415,789]),
      path('carpet',66,[820,590],[820,1040]),
      path('lift',66,[221,789],[221,1040]),
      path('right',59,[1585,814],[1585,1040]),
      path('left',55,[996,789],[996,1040])
    ]
  };
}

// An outside banking, a long straight, then a short return behind the pits.
function circuit(){
  const bend=[[127,716],[127,352],[316,163],[563,92],[742,246],[1010,246],[1193,91],[1488,91],[1622,224],[1660,444],[1340,717],[1052,717],[814,589],[381,589],[127,716]];
  return {
    landmarks:[
      motor('service',819,442,321,142),tower('scoreboard',453,391,192,137),booth('pit',1185,435,172,121),
      motor('spindle',195,128,112,106),low('grille',531,224,121,83),low('shell',875,99,181,80),
      motor('lift',1289,223,122,103),pass(1034,449,88),tower('lights',1447,407,125,122),
      low('scrap',358,700,140,71),motor('fans',1578,699,144,82),
      booth('depot',443,911,232,106),low('motor',715,905,125,124),booth('cashier',1321,916,165,119),low('medals',1557,899,99,94)
    ],
    sites:[site('A',127,352,'Virage relevé','Banked turn'),site('B',1660,444,'Aire des mécaniciens','Mechanics’ bay')],
    flow:crossing(pits,bend,1,2,3,4,6),
    paths:[
      path('velodrome',95,...bend),
      path('perimeter',76,[127,716],[292,1040],[1740,1040],[1740,245],[1622,224]),
      path('left',57,[127,352],[322,298],[322,563],[381,589]),
      path('grid',61,[322,298],[601,298],[601,589]),
      path('entry',58,[742,246],[601,298]),
      path('cut',62,[1010,246],[1034,312],[1034,717]),
      path('rack',57,[1034,312],[1342,312],[1342,551],[1034,551]),
      path('transit',68,[1342,551],[1543,544]),
      path('inside',60,[1543,544],[1660,640],[1740,640]),
      path('pit-lane',64,[127,716],[330,803],[625,803],[810,734],[1067,807],[1630,807],[1740,812]),
      path('pit-entry',54,[625,803],[625,1040]),
      path('podium',66,[810,734],[839,1040]),
      path('merge',57,[1127,807],[1175,1040]),
      path('tyres',54,[1469,807],[1469,1040])
    ]
  };
}

// A maintenance stair wraps the antenna mast. A fan of lifts and airbridges
// converges on a rooftop mosaic looking down over night traffic.
function terrace(){
  const span=[[116,381],[319,175],[521,175],[700,310],[888,174],[1144,174],[1270,289],[1461,289],[1604,166],[1740,245]];
  return {
    landmarks:[
      tower('antenna',823,445,171,150),tower('billboard',535,417,216,157),tower('billboardEast',1170,434,181,146),
      motor('condenser',220,132,103,103),low('lamps',749,123,128,95),low('rain',1050,77,222,70),
      booth('loft',1365,160,119,124),pass(989,427,101),
      motor('dish',221,487,155,168),tower('rail',1518,446,215,119),motor('hoist',1583,680,131,109),
      booth('stair',392,934,222,135),low('lights',693,941,114,80),motor('cables',1240,928,189,111),low('crane',1430,929,104,121)
    ],
    sites:[site('A',319,175,'Nacelle du couchant','Sunset gondola'),site('B',1604,166,'Surplomb des voies','Railway overlook')],
    flow:crossing(city,span,1,3,4,6,8),
    paths:[
      path('night',73,...span),
      path('border',62,[116,381],[77,478],[77,915],[198,1040],[1740,1040],[1740,245]),
      path('roof',86,[77,699],[254,699],[400,587],[665,587],[820,730],[991,561],[1358,561],[1640,561],[1740,465]),
      path('apron',62,[400,587],[357,544],[357,175]),
      path('catwalk',61,[357,308],[700,310],[692,586]),
      path('slant',55,[700,310],[895,310],[989,223],[1144,174]),
      path('mast',61,[989,223],[989,561]),
      path('step',57,[989,311],[1351,311],[1358,561]),
      path('rim',70,[77,890],[267,778],[577,778],[820,730],[1126,787],[1467,787],[1740,812]),
      path('west',59,[577,778],[545,1040]),
      path('pool',75,[820,730],[820,1040]),
      path('tower',66,[1126,787],[1040,911],[1040,1040]),
      path('east',55,[1358,561],[1467,787],[1600,927],[1600,1040]),
      path('signal',55,[991,561],[1126,787])
    ]
  };
}

// A downtown block cut by a diagonal flight path and the elevated railway.
function towers(){
  const rails=[[103,284],[281,284],[451,110],[628,110],[760,228],[1090,228],[1247,83],[1419,83],[1540,245],[1740,245]];
  return {
    landmarks:[
      tower('skyscraper',814,435,243,156),tower('lofts',518,414,174,146),tower('water',1148,411,173,153),
      low('parking',224,122,189,131),booth('platform',928,95,247,90),motor('fans',1304,235,111,125),
      tower('west',223,445,179,156),pass(1377,461,100),tower('clock',1590,423,162,183),
      low('pool',256,630,167,84),booth('rooftop',1605,700,140,123),
      tower('brick',259,914,181,107),booth('diner',550,915,191,110),low('garden',1142,921,166,116),tower('twin',1388,933,152,112)
    ],
    sites:[site('A',103,284,'Passerelle du métro','Rail bridge'),site('B',1540,245,'Toit de la vieille horloge','Old clock roof')],
    flow:crossing(lake,rails,1,2,4,5,7),
    paths:[
      path('train',76,...rails),
      path('river',63,[103,284],[103,1040],[1740,1040],[1740,245]),
      path('wacker',82,[103,781],[381,781],[1382,563],[1740,563]),
      path('grid',62,[103,561],[1377,561]),
      path('michigan',60,[381,179],[381,1040]),
      path('flatiron',60,[647,126],[647,722],[738,810],[738,1040]),
      path('flyby',80,[1470,149],[1470,310],[1377,333],[1377,563]),
      path('gables',62,[102,284],[988,284],[988,671]),
      path('view',66,[760,228],[760,284]),
      path('street',66,[988,284],[1090,228]),
      path('green',65,[988,671],[1032,813],[1740,812]),
      path('plaza',66,[381,781],[738,810],[1032,813],[1032,1040]),
      path('court',58,[1271,590],[1271,813]),
      path('escape',61,[1542,813],[1542,1040]),
      path('west-end',56,[823,568],[823,1040])
    ]
  };
}

// A chain of heated pads and trenches leads out of the mine colony.
function colony(){
  const tram=[[83,548],[182,418],[182,218],[368,218],[483,95],[660,95],[800,228],[1098,228],[1240,97],[1372,97],[1511,245],[1740,245]];
  return {
    landmarks:[
      motor('lock',850,438,304,139),tower('pylon',549,422,163,130),motor('battery',1210,417,151,154),
      low('ice',301,94,105,117),low('heap',541,227,118,73),booth('car',926,106,210,119),tower('vane',1613,111,135,118),
      pass(358,418,107),motor('pump',1468,390,174,136),low('wires',256,636,142,107),low('trench',1574,645,178,143),
      booth('shelter',261,899,201,158),low('barrels',674,917,160,119),motor('crusher',1167,920,163,112),low('crate',1417,928,194,107)
    ],
    sites:[site('A',182,418,'Poste de dégivrage','De-icing station'),site('B',1372,97,'Tour des bourrasques','Gale tower')],
    flow:crossing(copper,tram,1,3,5,7,9),
    paths:[
      path('mine',72,...tram),
      path('boots',67,[83,548],[83,1040],[1740,1040],[1740,245]),
      path('vein',78,[83,548],[499,548],[690,725],[982,725],[1172,543],[1740,543]),
      path('decontamination',68,[368,218],[358,335],[358,548]),
      path('heater',56,[358,305],[655,305],[655,546],[499,548]),
      path('frost',60,[800,228],[655,305]),
      path('depot',58,[655,305],[1084,305],[1084,626]),
      path('search',59,[1098,228],[1295,228],[1333,284],[1333,543]),
      path('shaft',71,[1740,445],[1633,339],[1511,245]),
      path('snow',75,[83,781],[499,781],[690,725],[826,781],[982,725],[1232,782],[1600,782],[1740,812]),
      path('track',59,[499,548],[499,1040]),
      path('forge',60,[826,781],[826,1040]),
      path('trench',65,[982,725],[1034,845],[1034,1040]),
      path('sled',57,[1333,543],[1465,782],[1621,920],[1621,1040])
    ]
  };
}

// Only the broken viaduct keeps its original heading. The receding avenue
// funnels walkers past the collapsed roof, then into a switchback in the sand.
function bypass(){
  const dunes=[[155,595],[255,373],[448,200],[678,130],[790,274],[1014,274],[1259,157],[1439,226],[1656,191],[1740,245]];
  return {
    landmarks:[
      tower('overpass',794,436,371,127),tower('broken',418,440,167,137),booth('awning',1220,432,126,150),
      low('scree',238,157,152,178),low('track',897,119,212,105),tower('sandTower',1393,94,131,108),
      pass(1052,422,99),low('taxi',1513,397,189,114),booth('wall',327,660,169,96),motor('scope',1599,693,122,129),
      low('pipe',224,916,171,105),tower('sign',678,939,169,93),low('crater',1179,932,152,90),booth('rust',1444,929,129,119)
    ],
    sites:[site('A',448,200,'Poste des guetteurs','Lookout post'),site('B',1656,191,'Passage des dunes','Dune passage')],
    flow:crossing(sand,dunes,1,2,4,6,8),
    paths:[
      path('ridge',78,...dunes),
      path('edge',68,[155,595],[99,795],[99,1040],[1740,1040],[1740,245]),
      path('avenue',108,[426,1040],[426,873],[540,760],[908,568],[1230,568],[1490,502],[1740,502]),
      path('supports',58,[448,200],[550,299],[550,549],[426,585],[155,595]),
      path('tunnels',65,[550,299],[790,274]),
      path('alley',64,[550,549],[908,568]),
      path('ramp',60,[1014,274],[1052,346],[1052,654],[966,779]),
      path('bridge',62,[1052,325],[1358,325],[1358,536]),
      path('sand',65,[1439,226],[1358,325]),
      path('shells',71,[99,795],[274,795],[540,760],[825,804],[966,779],[1248,811],[1517,811],[1740,812]),
      path('slip',61,[825,804],[825,1040]),
      path('worn',64,[966,779],[1043,884],[1043,1040]),
      path('grill',64,[1230,568],[1248,811],[1351,907],[1351,1040]),
      path('market',64,[1517,811],[1610,920],[1610,1040])
    ]
  };
}

// Pavement, road, curb, reflective edge, colour of the machinery and lamps.
const pigments={
  [ward]:['#472743','#af374c','#572343','#ffb96a','#932347','#ffef73'],
  [coast]:['#68bfc3','#bbe4dd','#21657b','#f7feec','#34788b','#7bffe2'],
  [flat]:['#58443d','#836455','#3a2f3a','#c3a484','#19223d','#89e8ff'],
  [pits]:['#824733','#375065','#292739','#ffa33b','#bc5d36','#ffe764'],
  [city]:['#152b4c','#38617e','#0f202d','#89dfff','#335482','#ff4e70'],
  [lake]:['#a05940','#536580','#2b2940','#ffde93','#3474a2','#feda68'],
  [copper]:['#7c98ca','#414664','#1a203a','#f7f6ff','#4b4c75','#ffdd4c'],
  [sand]:['#d59956','#756058','#633f36','#f6cc83','#bd6e3c','#71f4cc']
};
const bright='#f7fcff', night='#17182b', gunmetal='#363957', shadow='#0d0f2880';
const sides=[-1,1];
const dash=(c,points,tint,width,pattern)=>{
  c.setLineDash(pattern);
  line(c,points,tint,width);
  c.setLineDash([]);
};
function pavement(c,x,y,w,h,step,grout,edge) {
  for(let i=x;i<x+w;i+=step) {
    rect(c,i,y,2,h,grout);
    rect(c,i+3,y,2,h,edge);
  }
  for(let j=y;j<y+h;j+=step){
    rect(c,x,j,w,2,grout);
    rect(c,x,j+2,w,2,edge);
  }
}
function scratches(c,total,lo,hi) {
  for(let i=1;i<=total;i++){
    const x=(i*373%1729)+14, y=i*1987%1043;
    rect(c,x,y,2+i%8,i%4+1,i%3===0?hi:lo);
  }
}
function terrain(c,world) {
  const [base]=pigments[world];
  rect(c,0,-FOOT,1777,1067+FOOT,base);
  if(world===ward) {
    // The carnival paint is wearing off. Bars return beyond the oval.
    for(let i=0;i<27;i++) {
      const corners=[];
      for(let j=i;j<=i+1;j++)corners.push([859+1160*Math.sin(j*TAU/27),547+886*Math.cos(j*TAU/27)]);
      if(i%2)poly(c,[[859,547],...corners],'#852941',null);
    }
    for(let x=28;x<1775;x+=58)for(let y=44;y<1072;y+=58){
      const offset=y%116===44?0:30;
      poly(c,[[x+offset,y-9],[x+offset+6,y],[x+offset,y+9],[x+offset-6,y]],'#d79a5c4d',null);
    }
    oval(c,871,431,473,223,'#74213a','#e47b5c',8);
    oval(c,871,431,446,202,'#3f243a','#f6ba65',4);
    for(let i=0;i<19;i++)rect(c,398+i*52,835,5,205,'#140c2c66');
    scratches(c,700,'#17132647','#fda06a40');
  } else if(world===coast) {
    // High foam at the edge of a crescent-shaped sea wall.
    const beach=[[16,-30],[580,-30],[463,176],[329,342],[327,558],[396,771],[723,854],[1104,865],[1432,761],[1788,651],[1788,1095],[2,1095]];
    const g=c.createLinearGradient(0,249,0,1107);
    g.addColorStop(0,'#2c81a1');g.addColorStop(.63,'#57bbcd');g.addColorStop(1,'#197493');
    rect(c,0,-FOOT,1780,1094,g);
    for(let i=0;i<208;i++){
      const x=31+i*47%1720,y=24+i*239%1030;
      line(c,[[x-15,y],[x-8,y+3],[x+2,y-2],[x+10,y]],'#cefff25a',2);
    }
    line(c,beach.slice(1,10),'#8fdfd4',93);
    dash(c,beach.slice(1,10),'#e7ffea',69,[21,5,31,9]);
    line(c,beach.slice(1,10),'#d0b694',45);
    poly(c,[...beach.slice(1,10),[1788,-31]],'#5098a8','#245669',8);
    c.save();c.clip();pavement(c,0,0,1770,987,48,'#18586b69','#b0ecee71');c.restore();
    for(let x=516;x<=1740;x+=214)rect(c,x,0,4,753,'#8dc6c89c');
    scratches(c,510,'#12637752','#f4fdf78a');
  } else if(world===flat) {
    for(let j=0;j<52;j++){
      const y=j*22-24;
      rect(c,0,y,1778,20,['#5a4342','#5e4940','#634c42','#725042'][(j*83)%4]);
      rect(c,0,y,1778,1,'#ffd7af4c');
      for(let x=32+j*83%173;x<1778;x+=173) {
        rect(c,x,y,2,20,'#25182489');
        rect(c,x+8,y+6,30+j%18,1,'#a678586f');
      }
    }
    for(const [x,y,w,h] of [[121,215,608,312],[1012,254,671,360],[610,312,465,470],[87,794,660,236]]) {
      rect(c,x,y,w,h,'#343045');
      rect(c,x+7,y+7,w-14,h-14,'#5e525a');
      rect(c,x+17,y+17,w-34,h-34,'#393442');
      for(let j=x+26;j<x+w-22;j+=15)rect(c,j,y+21,3,h-42,'#17152357');
    }
    for(const x of [430,487,544,601,660,1113,1165,1220,1280])
      poly(c,[[x,470],[x+37,470],[x-45,855],[x-104,855]],'#7dc5e459',null);
  } else if(world===pits) {
    // The great shadow cuts across the pit apron and the southern scrap yards.
    pavement(c,0,-20,1778,1080,107,'#572537','#ffca713b');
    for(let i=0;i<242;i++){
      const x=24+i*133%1720,y=16+i*279%1040;
      rect(c,x,y,7,5,'#4e2834');
      rect(c,x+2,y,4,2,'#eea254');
    }
    for(let x=400;x<=1660;x+=206) {
      floor(c,x,255,42,567,'#452e37');
      for(let i=261;i<810;i+=14)rect(c,x+4,i,34,4,'#291d31');
    }
    oval(c,551,273,774,449,'#221b3569');
    for(let i=0;i<3;i++)line(c,[[319+i*321,92],[441+i*342,1050]],'#16142c47',24);
    scratches(c,730,'#3e213a6f','#ffa45260');
  } else if(world===city) {
    // The streets below are seen only through the gaps between roof slabs.
    for(let i=0;i<11;i++)for(let j=0;j<7;j++){
      const x=i*165+5,y=2+j*157;
      rect(c,x,y,137,123,(i+j)%3?'#1f3554':'#254769');
      for(let k=0;k<8;k++)rect(c,x+5+16*k,y+118,9,4,(i*j+k)%4?'#203655':'#ffe79699');
      rect(c,x+7,y+27,62,58,'#162745');
      for(let k=0;k<4;k++)rect(c,x+16,y+33+k*10,44,5,'#395577');
    }
    for(let j=0;j<7;j++){
      dash(c,[[0,133+157*j],[1776,133+157*j]],'#ff6e918a',4,[3,49,12,30,3,7]);
      dash(c,[[0,146+157*j],[1776,146+157*j]],'#fffcd689',4,[12,29,6,9,6,61]);
    }
    for(const [x,y,w,h] of [[401,267,302,310],[671,288,461,522],[1047,314,322,243],[1077,732,578,286]]){
      floor(c,x,y,w,h,'#234765');
      pavement(c,x,y,w,h,65,'#08162c84','#91e0ff35');
      rect(c,x,y+h-5,w,5,'#7590a8');
    }
  } else if(world===lake) {
    // Terracotta brick, bright print halftones and blue rooftop tar.
    pavement(c,0,0,1777,1076,96,'#43263799','#efa76f9d');
    for(let y=14;y<1064;y+=19)for(let x=7+(y%3)*7;x<1771;x+=28)
      oval(c,x,y,x%4+1,x%4+1,'#3c22372d');
    for(const [x,y,w,h] of [[403,300,526,231],[1061,334,216,215],[119,819,550,182],[1046,860,488,144]]){
      rect(c,x,y,w,h,'#31486c');
      rect(c,x+7,y+7,w-14,h-14,'#3d547b');
      for(let j=x+24;j<x+w;j+=27)rect(c,j,y,3,h,'#1221415f');
    }
    for(let j=0;j<4;j++)poly(c,[[100+j*411,0],[198+j*411,0],[401+j*411,1064],[302+j*411,1064]],'#ffdc8135',null);
  } else if(world===copper) {
    for(let j=0;j<80;j++){
      const x=j*327%1770,y=j*173%1058;
      poly(c,[[x-113,y],[x-59,y-38],[x+59,y-52],[x+106,y-18],[x+77,y-6],[x+7,y+35]],
        ['#8aaade','#809ed4','#b0c7f1','#9ab6e8'][j%4],null);
    }
    for(const [x,y] of [[370,479],[911,526],[1140,817],[530,176],[1629,779]]){
      line(c,[[x,y],[x-51,y+49],[x-54,y+95],[x-94,y+119],[x-128,y+193]],'#526794',7);
      line(c,[[x,y],[x-49,y+49],[x-52,y+95],[x-92,y+119],[x-126,y+193]],'#e4faff',3);
      line(c,[[x-55,y+93],[x+6,y+113],[x+35,y+169]],'#627caf',3);
    }
    scratches(c,950,'#3349747d','#ecfdffb8');
  } else {
    for(let i=0;i<11;i++){
      const y=i*111;
      const ridge=Array.from({length:31},(_,j)=>[j*60,y+28*Math.sin(j*.55+i*3)+8*Math.cos(j*1.1)]);
      poly(c,[...ridge,[1780,y+147],[0,y+123]],i%2?'#ce8952':'#c37f51',null);
      line(c,ridge,'#fec372',8);
      line(c,ridge.map(([x,h])=>[x,h+12]),'#ffe49c7a',2);
    }
    for(let i=0;i<202;i++){
      const x=24+i*237%1731,y=i*181%1060;
      rect(c,x,y,16,6,'#a46648');
      rect(c,x+4,y-3,9,4,'#fdd183');
    }
    scratches(c,810,'#7f423151','#fae0937f');
  }
}

function trim(c,world,primary,w,len) {
  const [, ,edge,light]=pigments[world];
  const r=w/2-5;
  for(const s of sides) {
    if(world===ward && primary) {
      dash(c,[[0,s*r],[len,s*r]],cream,7,[17,13]);
      rect(c,0,s*r/2,len,2,'#ffd38e');
    } else if(world===pits && primary) {
      dash(c,[[0,s*r],[len,s*r]],'#ffa847',11,[20,16]);
      dash(c,[[0,s*(r-8)],[len,s*(r-8)]],bright,5,[18,18]);
    } else if(world===coast) {
      rect(c,0,s*r,len,3,'#569699');
      dash(c,[[0,s*(r-6)],[len,s*(r-6)]],'#358287',3,[4,10]);
    } else if(world===lake && primary) {
      rect(c,0,s*13,len,4,ink);
      rect(c,0,s*12,len,2,cream);
    } else if(world===city) {
      dash(c,[[0,s*r],[len,s*r]],'#b1f5ff',3,[16,4,2,25]);
    } else if(world===sand) {
      dash(c,[[0,s*r],[len,s*r]],light+'91',4,[42,6,10,5]);
    } else if(world===copper) {
      dash(c,[[0,s*r],[len,s*r]],'#ffcf5f',5,[10,18]);
    }
  }
  for(let d=19;d<len-11;d+=world===flat?18:32){
    if(world===ward) {
      if(!primary)poly(c,[[d,0],[d+6,-7],[d+12,0],[d+6,7]],'#ffc557',edge);
    } else if(world===coast){
      rect(c,d,-r,2,r*2,'#257d895a');
      if(d%96===19)rect(c,d+9,-5,13,8,'#75b9bc');
    } else if(world===flat) {
      rect(c,d,-r-4,2,w,edge+'95');
      rect(c,d+3,-r-4,1,w,light);
      for(const s of sides)rect(c,d+8,(r-4)*s,3,3,edge);
    } else if(world===pits) {
      if(primary&&d%96===19)line(c,[[d,-13],[d+12,0],[d,13]],cream,5);
      if(!primary)rect(c,d,-r,4,2*r,'#1014275f');
    } else if(world===city) {
      rect(c,d,-r-1,2,w-5,'#152c49a0');
      if(d%96===19)rect(c,d+7,-2,15,4,'#8ce9f8');
    } else if(world===lake){
      if(primary)rect(c,d,-24,8,48,'#2e2f45b0');
      else rect(c,d,-2,14,4,'#ffecb9');
    } else if(world===copper) {
      rect(c,d,-r+4,3,w-17,edge);
      for(const s of sides)rect(c,d+6,s*(r-11),15,4,'#202139');
    } else {
      if(w>75)rect(c,d,-2,16,4,'#ffe7b0');
      if(d%96===19)line(c,[[d,-r],[d-3,-8],[d+8,2],[d-6,r]],'#5a3736',2);
    }
  }
}
function ground(c,room,layout) {
  drawBiomeGround(c,room,layout);
  const world=room.universe,[,road,edge,light]=pigments[world];
  const paths=layout.paths.filter(p=>!p.id.startsWith('outer-'));
  c.save();
  c.translate(0,FOOT);
  c.save();
  c.beginPath();c.rect(0,-FOOT,1778,1089);c.clip();
  terrain(c,world);
  c.restore();
  c.lineCap=c.lineJoin='round';
  for(const [margin,color] of [[20,shadow],[12,edge],[5,light],[0,road]]) {
    for(const p of paths)line(c,p.points,color,p.width+margin);
  }
  c.lineCap='butt';
  for(const p of paths) {
    for(let i=1;i<p.points.length;i++){
      const [x,y]=p.points[i-1],[u,v]=p.points[i];
      at(c,x,y,()=>{
        c.rotate(Math.atan2(v-y,u-x));
        trim(c,world,p===paths[0],p.width,Math.hypot(u-x,v-y));
      });
    }
  }
  if(world===ward){
    for(let i=0;i<5;i++)for(let j=0;j<4;j++)rect(c,771+i*13,699+j*13,13,13,(i+j)%2?night:cream);
  } else if(world===coast){
    for(const x of [430,683,991,1227,1430]){
      rect(c,x,787,32,8,'#ec7568');rect(c,x+12,775,8,32,'#ec7568');
    }
  } else if(world===flat){
    oval(c,859,623,122,59,'#11183161');
    for(let i=0;i<3;i++)oval(c,859,616,96+i*10,45+i*6,null,'#8aacc782',2);
  } else if(world===pits){
    at(c,842,732,()=>{
      oval(c,0,0,80,40,ink,gold,5);
      for(let i=0;i<3;i++)line(c,[[-45+i*31,-15],[-26+i*31,0],[-45+i*31,15]],gold,10);
    });
  } else if(world===city) {
    for(const [x,y] of [[820,730],[400,587],[1358,561],[700,310]]){
      oval(c,x,y,68,48,'#315470',night,4);
      oval(c,x,y,57,38,null,'#69dfed',3);
      for(const s of sides)floor(c,x+s*18-4,y-20,8,40,'#ddeafb');
      floor(c,x-13,y-4,26,8,'#ddeafb');
    }
  } else if(world===lake) {
    for(const x of [381,823,1271])for(let i=0;i<7;i++)rect(c,x-26+i*8,753,5,28,'#fffac9');
  } else if(world===copper){
    for(const [x,y] of [[499,548],[690,725],[982,725],[1172,543]]) {
      oval(c,x,y,53,45,night,'#b1daff',4);
      for(const s of sides)poly(c,[[x+7*s,y],[x+27*s,y-19],[x+27*s,y+19]],gold,null);
    }
  } else {
    for(const [x,y] of [[520,793],[765,637],[1285,592],[1016,916]]){
      poly(c,[[x-74,y-6],[x+18,y-20],[x+57,y-14],[x+105,y+13],[x-51,y+29]],'#e5b16b',null);
      line(c,[[x-74,y-6],[x+18,y-20],[x+57,y-14],[x+105,y+13]],'#fbe092',4);
    }
  }
  c.restore();
}

// Draw each isolated piece against its own 200-unit baseline. Models are
// scaled to the footprint at the end, never to the screen or map zoom.
function casing(c,x,y,w,h,tint,trim=cream) {
  floor(c,x,y,w,h,tint);
  rect(c,x+2,y+2,w-4,4,trim);
  rect(c,x+w-9,y+7,7,h-8,'#080f2b66');
  rect(c,x+1,y+8,4,h-11,'#fff4bf54');
  rect(c,x+3,y+h-9,w-6,7,'#080d2256');
}
function windows(c,x,y,count,rows,dx,dy,pane,bars=night) {
  for(let i=0;i<count;i++)for(let j=0;j<rows;j++){
    const u=x+i*dx,v=y+j*dy;
    rect(c,u,v,dx-3,dy-3,bars);
    rect(c,u+2,v+2,dx-7,dy-8,(i+j*2)%5?pane:'#7589a6');
    rect(c,u+2,v+2,dx-8,2,'#fffae39f');
  }
}
function bolts(c,x,y,w,count,tint=cream) {
  for(let i=0;i<count;i++) {
    const u=x+w*i/(count-1);
    oval(c,u,y,3,3,tint,ink,1);
    rect(c,u-1,y-2,2,2,bright);
  }
}
function dial(c,x,y,r,tint,arm=false) {
  at(c,x,y,()=>{
    oval(c,0,0,30,30,night,ink,3);
    oval(c,0,0,25,25,arm?'#e7eada':'#19293e',tint,4);
    for(let i=0;i<12;i++){
      c.rotate(TAU/12);
      rect(c,-1,-21,3,i%3?4:6,arm?night:tint);
    }
    if(arm){
      line(c,[[-8,-10],[0,0],[16,-6]],'#b1403c',4);
      oval(c,0,0,4,4,ink);
    }else{
      oval(c,0,0,12,12,gunmetal,tint,2);
      oval(c,0,0,6,6,tint);
    }
  },r/30);
}
function fan(c,x,y,r) {
  at(c,x,y,()=>{
    oval(c,0,0,30,30,'#19283a',ink,4);
    oval(c,0,0,26,26,null,'#7f98a2',2);
    for(let j=0;j<7;j++){
      poly(c,[[-4,-3],[-13,-14],[-7,-23],[5,-24],[3,-5]],'#7b8698',ink,1);
      c.rotate(TAU/7);
    }
    oval(c,0,0,7,7,'#bccad1',ink);
  },r/30);
}
function grille(c,x,y,w,h,light='#6d8799'){
  floor(c,x,y,w,h,night);
  for(let j=y+2;j<y+h-4;j+=8){
    rect(c,x+2,j,w-4,4,light);
    rect(c,x+3,j,w-6,1,bright);
  }
}
function hazard(c,x,y,w,h,tint=gold) {
  floor(c,x,y,w,h,night);
  for(let i=x+1;i<=x+w-16;i+=16)
    poly(c,[[i,y+h-1],[i+8,y+1],[i+15,y+1],[i+7,y+h-1]],tint,null);
}
function conduit(c,points,width,metal,glint=cream) {
  line(c,points,ink,width+5);
  line(c,points,metal,width);
  line(c,points.map(([x,y])=>[x-2,y-2]),glint,width/5);
}
function blockhouse(c,col,light,width=186,height=110) {
  const x=-width/2,y=-height;
  casing(c,x,y,width,height,col,light);
  poly(c,[[x,y],[x+13,y-17],[-x-12,y-17],[-x,y]],'#b3bfca');
  rect(c,x+4,y-4,width-8,3,light);
  floor(c,x-4,y+2,width+8,8,ink);
  rect(c,x+1,y+4,width-2,3,light);
  rect(c,x+2,-12,width-4,5,night);
  bolts(c,x+6,-9,width-12,7,light);
}
function cylinder(c,x,y,r,h,body,band) {
  oval(c,x,y,r,r*.28,body,night,3);
  floor(c,x-r,y-h,2*r,h,body);
  rect(c,x-r,y-3,2*r,5,body);
  rect(c,x-r*.71,y-h,r*.33,h+2,'#fff2bb5e');
  rect(c,x+r*.49,y-h,r*.29,h+2,shadow);
  for(const yy of [y-h*.75,y-h*.28]) {
    floor(c,x-r-1,yy,r*2+2,6,band);
    rect(c,x-r*.72,yy,r*.54,3,cream);
  }
  oval(c,x,y-h,r,r*.29,band,ink,3);
  oval(c,x,y-h,r*.76,r*.20,body,ink,1);
}
function spike(c,x,y,h,color) {
  line(c,[[x,y],[x,y-h]],night,8);
  line(c,[[x-1,y],[x-1,y-h]],cream,2);
  oval(c,x,y-h,7,7,color,ink);
  oval(c,x-1,y-h-1,3,3,bright);
}
function flood(c,x,y,color) {
  for(const side of sides)floor(c,x+side*9-4,y-83,8,83,'#8e98ac');
  for(let i=1;i<5;i++)line(c,[[x-8,y-i*16],[x+8,y-i*16-14]],night,4);
  casing(c,x-42,y-130,84,54,gunmetal,color);
  for(const i of [-26,0,26])for(const j of [-114,-92]){
    oval(c,x+i,y+j,10,9,color,ink);
    oval(c,x+i-2,y+j-2,6,5,bright);
  }
  casing(c,x-27,y-9,54,12,gunmetal,color);
}
function storefront(c,y,col,bulb=gold) {
  floor(c,-76,y+2,152,18,'#8e415a');
  for(let i=0;i<8;i++){
    const x=-80+i*20, tint=i%2?col:cream;
    poly(c,[[x+2,y-19],[x+18,y-19],[x+20,y+6],[x,y+6]],tint,ink,1);
    oval(c,x+10,y+6,10,7,tint,ink,1);
    oval(c,x+10,y+14,3,3,bulb,ink,1);
  }
}
function carnival(c,id) {
  const plum='#832744',red='#e43d50',scarlet='#c12840',blue='#6fc5d2';
  if(id==='stand'){
    poly(c,[[-97,-105],[-66,-130],[65,-130],[97,-105],[86,-32],[-86,-32]],plum);
    for(let j=0;j<4;j++){
      const left=-79+j*5;
      rect(c,left,-103+j*15,-2*left,13,night);
      for(let x=left+2;x<-left-4;x+=8){
        if(Math.abs(x)<12)continue;
        rect(c,x,-100+j*15,6,9,(x+j)%3?red:gold);
        rect(c,x,-100+j*15,6,2,cream);
      }
    }
    for(let i=0;i<9;i++)rect(c,-9,-103+i*7,18,4,cream);
    for(let i=0;i<9;i++){
      const x=-94+21*i;
      poly(c,[[x,-105],[x+8,-137],[x+25,-137],[x+21,-105]],i%2?red:cream);
      oval(c,x+10,-104,10,5,i%2?scarlet:'#ecba68',ink,1);
    }
    floor(c,-91,-51,182,50,plum);
    for(let x=-85;x<=85;x+=18){
      floor(c,x,-39,12,36,night);
      for(let i=x+2;i<x+11;i+=4)rect(c,i,-39,2,36,'#98a3b9');
    }
    casing(c,-94,-54,188,11,scarlet,gold);
    bolts(c,-88,-48,176,15);
    for(const s of sides)flag(c,s*74,-136,red);
    dial(c,0,-123,28,gold,true);
    floor(c,-17,-36,34,36,night);
    hazard(c,-17,-36,34,8);
  } else if(id==='wheel'){
    for(const s of sides)line(c,[[s*62,0],[0,-87]],plum,11);
    for(const r of [62,70])oval(c,0,-88,r,r,null,cream,4);
    for(let i=0;i<10;i++){
      const x=68*Math.cos(i*TAU/10),y=-88+68*Math.sin(i*TAU/10);
      line(c,[[0,-88],[x,y]],gold,3);
      floor(c,x-12,y,24,17,i%2?red:blue);
      rect(c,x-9,y+2,18,5,cream);
    }
    oval(c,0,-88,15,15,red,gold,5);
    floor(c,-80,-12,160,14,plum);
    bolts(c,-75,-5,150,9);
  } else if(id==='striped'||id==='stripedEast'||id==='tickets'){
    const color=id==='stripedEast'?blue:red;
    blockhouse(c,plum,gold,158,96);
    windows(c,-64,-73,5,1,26,42,blue);
    storefront(c,-82,color);
    if(id==='tickets'){
      for(const x of [-36,26])casing(c,x,-36,33,18,gold,cream);
    }else {
      poly(c,[[-83,-99],[0,-157],[83,-99]],cream);
      for(const s of sides)poly(c,[[s*40,-99],[0,-157],[s*70,-99]],color);
      floor(c,-12,-146,24,25,plum);
      oval(c,0,-133,7,7,gold);
      rect(c,-73,-28,146,7,gold);
      bolts(c,-58,-17,116,8,bright);
    }
  } else if(id==='watch'||id==='barred'){
    blockhouse(c,'#615068',blue,185,id==='watch'?125:96);
    for(const side of sides) {
      floor(c,side*46-36,-80,72,65,night);
      for(let k=-26;k<34;k+=13)rect(c,side*46+k,-80,5,64,'#8293ab');
    }
    if(id==='watch'){
      windows(c,-71,-111,6,1,24,29,gold);
      spike(c,0,-138,15,red);
    } else hazard(c,-74,-95,148,11);
  } else if(id==='drum'){
    cylinder(c,0,-22,65,84,scarlet,cream);
    for(const x of [-48,-16,16])poly(c,[[x,-76],[x+16,-40],[x+32,-76]],gold);
    for(const s of sides)conduit(c,[[s*35,-107],[s*71,-148]],7,gold);
  } else if(id==='carriage'){
    for(let i=-1;i<=1;i++)at(c,i*66,0,()=>{
      floor(c,-30,-66,60,48,i?red:blue);
      floor(c,-33,-74,66,12,gold);
      dial(c,-17,-12,11,cream);
      dial(c,17,-12,11,cream);
      poly(c,[[-9,-43],[0,-53],[9,-43],[0,-33]],cream);
    });
  } else if(id==='lights') flood(c,0,-4,cream);
  else if(id==='turns'){
    for(const x of [-67,0,67]) {
      casing(c,x-15,-93,30,91,'#516079',blue);
      dial(c,x,-55,16,gold);
      for(let i=0;i<3;i++)line(c,[[x,-55],[x+32*Math.cos(i*TAU/3),-55+32*Math.sin(i*TAU/3)]],cream,4);
      rect(c,x-8,-85,16,6,red);
    }
  } else if(id==='bunting'){
    for(const s of sides)spike(c,s*90,-6,105,red);
    line(c,[[-90,-104],[0,-64],[90,-104]],cream,4);
    for(let i=-4;i<=4;i++){
      const x=i*19,y=-64-Math.abs(x)*.45;
      poly(c,[[x-8,y],[x+8,y],[x,y+36]],i%2?red:blue);
    }
  } else {
    for(let i=0;i<7;i++)casing(c,-87+i*26,-95,12,95,plum,cream);
    for(const y of [-81,-26]) {
      floor(c,-94,y,188,15,red);
      if(id==='lanes')hazard(c,-94,y,188,12,gold);
      else bolts(c,-87,y+6,174,10);
    }
  }
}

function laboratory(c,id){
  const sea='#25687c',fog='#aad9db',brightSea='#5ff4de',coral='#f8776e';
  if(id==='tank'){
    blockhouse(c,sea,fog,172,137);
    for(const s of sides){
      cylinder(c,s*80,-20,13,92,'#81aebf',bright);
      conduit(c,[[s*80,-82],[s*80,-132],[s*33,-132]],10,gunmetal,bright);
    }
    floor(c,-60,-148,120,143,'#253c58');
    poly(c,[[-54,-55],[-54,-116],[-34,-139],[34,-139],[54,-116],[54,-55],[33,-30],[-33,-30]],'#24afbf',brightSea,5);
    for(const x of [-43,-34,29])rect(c,x,-110,6,61,'#cdfaf5b0');
    oval(c,0,-79,38,38,null,'#caf9f1',3);
    oval(c,0,-79,25,25,'#4fcfd4','#1c7586',4);
    for(const s of sides) {
      line(c,[[s*17,-122],[s*7,-100],[s*19,-90]],night,6);
      line(c,[[s*30,-61],[s*18,-58],[s*12,-43]],sea,4);
    }
    casing(c,-69,-27,138,26,fog,bright);
    for(const x of [-51,-34,-17,0,17,34,51])rect(c,x-5,-16,10,6,x===0?coral:sea);
    spike(c,0,-145,12,coral);
  } else if(id==='beacon'){
    poly(c,[[-66,0],[-46,-117],[46,-117],[66,0]],bright);
    for(const y of [-96,-47])rect(c,-52,y,104,19,coral);
    casing(c,-60,-165,120,54,sea,fog);
    windows(c,-48,-156,3,1,33,37,gold);
    poly(c,[[-65,-165],[0,-190],[65,-165]],'#cb5365');
    floor(c,-13,-31,26,31,night);
  } else if(id==='compressors'||id==='rotor') {
    blockhouse(c,sea,brightSea,180,111);
    if(id==='rotor') {
      fan(c,0,-65,44);
      for(const s of sides)hazard(c,s*70-9,-95,18,66,coral);
    } else {
      for(const s of sides)fan(c,s*43,-57,37);
      for(const x of [-57,-17,23])casing(c,x,-144,22,33,fog,bright);
    }
  } else if(id==='glass'||id==='cabin'){
    blockhouse(c,sea,fog,189,125);
    windows(c,-86,-97,5,2,35,34,brightSea);
    floor(c,-84,-29,171,13,fog);
    if(id==='glass') {
      for(const x of [-66,48])poly(c,[[x,-92],[x+16,-92],[x+5,-36],[x-12,-36]],'#ffffff8f',null);
    } else {
      floor(c,-24,-65,48,65,night);
      rect(c,-16,-55,32,55,sea);
      rect(c,-12,-47,24,12,fog);
    }
    spike(c,48,-141,12,coral);
  } else if(id==='lock'){
    blockhouse(c,sea,fog,158,135);
    floor(c,-58,-114,116,112,night);
    for(const s of sides){
      casing(c,s*27-25,-100,50,100,fog,bright);
      oval(c,s*27,-71,16,12,sea,ink,3);
    }
    hazard(c,-65,-29,130,13,coral);
    rect(c,-58,-112,116,7,brightSea);
  } else if(id==='discharge'){
    for(const x of [-61,0,61]){
      cylinder(c,x,-14,28,102,sea,fog);
      rect(c,x-18,-76,36,28,coral);
      rect(c,x-3,-72,6,20,bright);
      rect(c,x-13,-65,26,6,bright);
    }
  } else if(id==='pipes'||id==='jets') {
    casing(c,-90,-54,180,52,sea,fog);
    for(const x of [-57,-1,55]){
      if(id==='pipes')conduit(c,[[x-9,-55],[x-9,-116],[x+21,-116]],15,sea,bright);
      else oval(c,x,-58,23,23,night,fog,5);
    }
    grille(c,-76,-38,152,29,'#80a1b3');
  } else if(id==='sea'||id==='reef'){
    for(let i=0;i<6;i++)at(c,-81+i*32,-15-(i%2)*30,()=>{
      poly(c,[[-21,-4],[-14,-38],[-7,-78],[14,-89],[24,-34],[12,-2]],sea);
      poly(c,[[-15,-47],[-7,-78],[14,-89],[22,-56]],'#98c4bd');
      oval(c,-10,5,26,5,fog);
    });
  } else {
    const posts=id==='rings'?3:4;
    for(let i=0;i<posts;i++) {
      const x=-72+i*144/(posts-1);
      cylinder(c,x,-14,69/posts,96,'#446774',fog);
      if(id==='rings'){
        oval(c,x,-51,26,27,null,coral,11);
        for(const s of sides)rect(c,x-5,-55+s*25,10,9,bright);
      }
    }
    if(id==='pier')for(const y of [-36,-78])line(c,[[-88,y],[88,y]],cream,5);
  }
}

// A tiny skyline also appears upside down in the polished globe.
function skyline(c,x,y,w,h,summer=false){
  const g=c.createLinearGradient(0,y-h,0,y);
  g.addColorStop(0,summer?'#65cdf6':'#142554');
  g.addColorStop(1,summer?'#ffe5ac':'#f09877');
  rect(c,x,y-h,w,h,g);
  oval(c,x+w*.75,y-h*.78,9,9,cream);
  for(let i=0;i<13;i++){
    const u=x+i*w/13,t=h*(.26+i*7%13*.028);
    rect(c,u,y-t,w/13+1,t,summer?'#357497':'#242344');
    for(let j=8;j<t-2;j+=7)for(let k=3;k<w/13-2;k+=5)
      rect(c,u+k,y-j,3,3,(i+j+k)%4===0?cream:summer?'#83cff2':'#3485ae');
    if(i===4||i===9)spike(c,u+w/27,y-t,13,'#fa4545');
  }
}
function roomArt(c,id){
  const birch='#ba9164',blue='#6ddff0';
  if(id==='sphere'){
    const g=c.createRadialGradient(-32,-115,18,0,-88,86);
    g.addColorStop(0,'#2c3960');g.addColorStop(.4,'#191c36');g.addColorStop(.83,'#080818');g.addColorStop(1,'#192743');
    oval(c,0,-87,89,87,g,'#080819',6);
    c.save();
    oval(c,0,-87,83,81);c.clip();
    c.globalAlpha*=.53;
    at(c,0,-85,()=>{
      c.scale(1,-.8);skyline(c,-96,15,192,50);
    });
    c.restore();
    for(const radius of [76,79]) {
      c.beginPath();c.arc(0,-88,radius,3.54,4.87);c.strokeStyle='#daffff94';c.lineWidth=2;c.stroke();
    }
    oval(c,0,-87,13,13,night,'#647394',2);
    oval(c,0,-87,5,5,'#cee5fc');
    line(c,[[41,-26],[58,-38],[70,-55]],'#5379ac',3);
  } else if(id==='window'||id==='windowEast'){
    floor(c,-96,-138,192,138,night);
    skyline(c,-90,-10,180,118);
    for(const x of [-47,-3,44]){
      rect(c,x,-132,5,128,night);rect(c,x+1,-132,1,128,'#6b84a3');
    }
    for(const x of [-65,10,57])poly(c,[[x,-127],[x+14,-127],[x-8,-10],[x-19,-10]],'#cbd8ff38',null);
    floor(c,-99,-10,198,10,'#647b99');
    if(id==='windowEast')for(let j=0;j<6;j++)rect(c,-89,-129+j*8,178,4,'#54516c');
    else for(const s of sides)poly(c,[[s*95,-130],[s*61,-130],[s*89,-65],[s*71,-5],[s*95,-5]],'#544555');
  } else if(id==='wardrobe'||id==='cabinet'||id==='rack'){
    blockhouse(c,'#635054',birch,181,137);
    if(id==='cabinet'){
      for(const s of sides)grille(c,s*41-34,-108,68,85,birch);
    } else for(let j=0;j<3;j++){
      casing(c,-78+j*53,-110,46,95,birch,cream);
      floor(c,-48+j*53,-62,5,11,gold);
    }
    if(id==='rack')for(let i=0;i<5;i++){
      floor(c,-74+i*30,-67,22,48,gunmetal);rect(c,-69+i*30,-60,12,23,blue);
    }
  } else if(id==='door'||id==='mirror'){
    casing(c,-75,-153,150,151,'#735758',birch);
    if(id==='door'){
      floor(c,-60,-140,120,139,gunmetal);
      oval(c,0,-108,6,6,night,birch,3);
      floor(c,28,-63,24,7,cream);
    } else {
      skyline(c,-60,-12,120,124);
      poly(c,[[-60,-12],[-60,-47],[16,-134],[52,-134],[-37,-12]],'#f2edee4f',null);
    }
  } else if(id==='couch'||id==='bench'){
    casing(c,-91,-67,182,65,'#352f42',birch);
    if(id==='couch')for(const x of [-75,-24,27])casing(c,x,-107,47,63,'#735361','#c29082');
    for(let i=0;i<4;i++)casing(c,-79+i*40,-44,36,23,id==='bench'?birch:'#af7970',cream);
  } else if(id==='intercom'||id==='screen'){
    blockhouse(c,'#34364c',blue,146,128);
    floor(c,-57,-107,114,64,'#111228');
    if(id==='intercom'){
      for(const x of [-35,0,35])dial(c,x,-75,14,blue);
      grille(c,-40,-33,80,17);
    }else{
      line(c,[[-52,-62],[-25,-62],[-18,-82],[-8,-62],[8,-62],[23,-95],[32,-62],[53,-62]],blue,4);
      rect(c,30,-32,19,7,'#ef4e62');
    }
  } else {
    floor(c,-88,-79,176,77,'#8a6c58');
    for(let j=0;j<8;j++)rect(c,-82,-70+j*8,166,3,birch);
    if(id==='shoes'){
      for(const x of [-61,-24,22,62]){
        oval(c,x,-41,14,25,night,birch,3);oval(c,x,-29,9,11,'#aa8782');
      }
    }else floor(c,-27,-73,56,48,'#ede5d3');
  }
}

function motorball(c,id){
  const steel='#8395ab',rust='#a7472a',amber='#ffa13b';
  if(id==='service'){
    blockhouse(c,rust,amber,190,120);
    for(const x of [-61,0,61]){
      floor(c,x-26,-85,52,81,night);
      grille(c,x-25,-85,50,27,steel);
      dial(c,x,-36,20,x===0?amber:steel);
      rect(c,x-19,-7,38,5,amber);
    }
    hazard(c,-96,-100,192,12);
    poly(c,[[-39,-108],[0,-149],[39,-108]],night,amber,3);
    oval(c,0,-123,15,15,steel,night,2);
    rect(c,-14,-124,28,5,bright);
    for(const s of sides)flag(c,s*86,-115,rust);
  } else if(id==='pit'||id==='depot'||id==='cashier'){
    blockhouse(c,rust,amber);
    if(id==='pit') {
      floor(c,-75,-94,150,77,night);
      for(const x of [-53,0,53])dial(c,x,-52,22,amber,true);
      for(const s of sides)conduit(c,[[s*92,-16],[s*92,-134],[s*45,-134]],10,steel);
    }else if(id==='depot'){
      grille(c,-69,-94,138,76,'#4d6773');
      hazard(c,-80,-29,160,15);
    }else {
      windows(c,-74,-95,5,1,30,51,'#f8bc59');casing(c,-80,-45,160,21,steel,cream);
    }
  } else if(id==='spindle'||id==='motor'){
    for(const x of [-62,-32,1,34,65])casing(c,x-13,-97,26,92,steel,cream);
    conduit(c,[[-90,-50],[-90,-115],[91,-115],[91,-45]],18,rust,amber);
    dial(c,0,-66,46,id==='motor'?amber:steel);
    hazard(c,-82,-21,164,18);
  } else if(id==='scoreboard'){
    blockhouse(c,gunmetal,amber,194,131);
    floor(c,-86,-116,172,90,night);
    for(let i=0;i<3;i++){
      const y=-105+i*28;
      oval(c,-66,y+6,10,9,amber);
      for(let j=0;j<10-i*3;j++)rect(c,-41+j*12,y,9,11,i===0?cream:i===1?amber:'#ff6842');
    }
    for(const x of [-72,72])spike(c,x,-145,12,'#fd6048');
  } else if(id==='lights') flood(c,0,-5,amber);
  else if(id==='lift'){
    for(const x of [-53,53])casing(c,x-18,-148,36,144,steel,cream);
    casing(c,-88,-155,176,14,rust,amber);
    for(const x of [-19,19])line(c,[[x,-145],[x,-50]],night,7);
    casing(c,-72,-58,144,55,gunmetal,steel);
    hazard(c,-70,-32,140,21);
  } else if(id==='medals'){
    for(let i=-1;i<=1;i++){
      const y=i? -51:-96;
      casing(c,i*62-28,y,56,-y-5,steel,cream);
      dial(c,i*62,y-10,23,i?steel:gold);
    }
  } else if(id==='scrap'){
    for(const [x,y] of [[-60,-38],[54,-38],[-10,-41],[4,-88]])dial(c,x,y,32,rust);
    conduit(c,[[-86,-11],[-86,-101],[-41,-101]],14,steel);
  } else if(id==='shell') {
    poly(c,[[-93,-60],[-42,-94],[53,-98],[95,-62],[75,-17],[-79,-12]],steel);
    for(let i=0;i<3;i++)line(c,[[-74,-54+i*17],[69,-56+i*16]],ink,8);
    hazard(c,-40,-95,80,11);
  } else {
    casing(c,-96,-101,192,97,gunmetal,amber);
    if(id==='fans')for(const x of [-49,47])fan(c,x,-55,39);
    else grille(c,-87,-91,174,79);
  }
}

// The low-rise glass roof permits a view of Tokyo between the two masts.
function shinjuku(c,id){
  const panel='#365675',neon='#78e5fa',pink='#ff517b';
  if(id==='antenna'){
    for(const s of sides) {
      poly(c,[[s*60,-15],[s*25,-143],[s*8,-180],[s*3,-124],[s*17,-14]],'#e05154');
      line(c,[[s*53,-19],[s*34,-78],[s*6,-130]],cream,5);
    }
    for(let i=0;i<5;i++){
      const w=50-i*7;
      line(c,[[-w,-23-i*24],[w-8,-47-i*24]],bright,3);
      line(c,[[w,-23-i*24],[8-w,-47-i*24]],'#ff565a',4);
    }
    casing(c,-72,-103,144,36,panel,neon);
    windows(c,-65,-92,8,1,17,20,gold);
    spike(c,0,-166,27,pink);
    casing(c,-90,-25,180,25,panel,bright);
    for(const s of sides)oval(c,s*72,-14,6,6,pink);
  } else if(id==='billboard'||id==='billboardEast'){
    const edge=id==='billboard'?neon:pink;
    for(const s of sides)casing(c,s*63-6,-72,13,72,panel,neon);
    casing(c,-96,-125,192,103,gunmetal,edge);
    floor(c,-86,-114,172,81,night);
    if(id==='billboard')skyline(c,-81,-39,162,69);
    else {
      for(let i=0;i<4;i++)line(c,[[-68+i*36,-52],[-47+i*36,-74],[-68+i*36,-93]],i%2?neon:pink,8);
      bolts(c,-79,-34,159,13,pink);
    }
  } else if(id==='rain'||id==='rail'||id==='lights'){
    for(let i=0;i<5;i++){
      const x=-95+i*39;
      casing(c,x,-78,33,76,panel,neon);
      rect(c,x+5,-65,23,47,'#5892b4');
      poly(c,[[x+5,-26],[x+5,-42],[x+25,-64],[x+25,-52]],'#9ae8fa',null);
      if(id!=='rain')spike(c,x+15,-76,i%2?14:27,id==='lights'?pink:bright);
    }
  } else if(id==='cables'||id==='hoist'||id==='crane'){
    for(const s of sides)casing(c,s*70-12,-75,25,74,panel,neon);
    for(let i=0;i<5;i++)floor(c,-69,-61+i*8,138,6,gunmetal);
    if(id!=='cables'){
      conduit(c,[[-35,-73],[-35,-133],[86,-133]],16,'#e84455');
      line(c,[[63,-134],[63,-80],[76,-80]],bright,3);
      hazard(c,-41,-30,82,18,pink);
    }else for(const x of [-44,-8,32])dial(c,x,-40,15,neon);
  } else if(id==='dish'){
    casing(c,-57,-28,114,25,panel,neon);
    at(c,0,-77,()=>{
      c.rotate(-.53);
      oval(c,0,0,84,48,gunmetal,ink,4);
      oval(c,0,-10,78,40,'#8ebecb',ink,3);
      oval(c,0,-13,64,31,panel,neon,3);
      line(c,[[0,-6],[0,-83]],bright,5);
      oval(c,0,-83,9,9,pink,ink);
    });
  } else {
    blockhouse(c,panel,neon,175,130);
    if(id==='condenser')fan(c,0,-67,48);
    else if(id==='loft')windows(c,-74,-109,6,3,25,30,cream);
    else {
      for(let i=0;i<9;i++)floor(c,-68+i*8,-113+i*12,60,8,'#75a3b8');
      spike(c,-67,-140,15,pink);
    }
  }
}

function chicago(c,id){
  const brick='#af543c',marine='#24689b',warm='#f9c36d';
  if(id==='skyscraper'||id==='twin'||id==='west'||id==='clock'||id==='lofts'||id==='brick'){
    const tall=id==='skyscraper'||id==='twin',color=tall?marine:brick;
    blockhouse(c,color,warm,185,tall?125:114);
    if(tall){
      casing(c,-63,-163,126,37,marine,warm);
      for(const s of sides)spike(c,42*s,-160,25,'#ea4851');
      windows(c,-56,-154,6,1,19,25,'#8eeaff');
      for(const s of sides)casing(c,77*s-9,-139,18,143,'#3985aa',bright);
    }
    windows(c,-65,-102,6,4,22,22,tall?'#8be2f7':warm);
    if(id==='clock')dial(c,0,-72,45,warm,true);
    if(id==='lofts')for(let i=0;i<3;i++)floor(c,-90,-89+i*28,180,7,cream);
    if(id==='west'||id==='brick')for(const x of [-75,75])floor(c,x-7,-100,14,91,'#ce8668');
    if(id==='twin')for(let i=0;i<4;i++)floor(c,-57+i*35,-153,9,151,'#77c8dc');
  } else if(id==='water') {
    for(const s of sides)floor(c,s*47-6,-88,12,87,gunmetal);
    for(const s of sides)line(c,[[s*50,0],[-s*48,-70]],night,5);
    cylinder(c,0,-77,64,71,'#a55b3e','#d4c1a8');
    for(let i=0;i<6;i++)rect(c,-52+i*20,-141,3,64,'#4b273876');
    poly(c,[[-72,-149],[0,-180],[72,-149]],marine);
    oval(c,0,-110,17,15,'#f0dfb6',night,3);
    poly(c,[[0,-121],[-9,-108],[-5,-101],[6,-101],[10,-108]],marine);
  } else if(id==='parking'||id==='platform'){
    for(const s of sides)casing(c,s*73-11,-58,22,58,gunmetal,cream);
    if(id==='parking'){
      for(let i=-1;i<=1;i++){
        casing(c,-25+i*60,-89,50,70,i?brick:marine,cream);
        rect(c,-20+i*60,-78,38,20,night);
        bolts(c,-16+i*60,-30,32,2);
      }
    }else {
      casing(c,-96,-112,192,86,'#9babb0',bright);
      windows(c,-86,-93,6,1,29,39,'#538ebc');
      floor(c,-95,-48,190,10,'#e55543');
    }
  } else if(id==='pool'||id==='garden'){
    casing(c,-94,-115,188,112,cream,'#fff6b8');
    floor(c,-85,-104,170,86,id==='pool'?'#38b4c9':'#5e8e62');
    if(id==='pool'){
      for(let i=0;i<4;i++)line(c,[[-81,-94+19*i],[81,-94+19*i]],'#a7f6fc',3);
      oval(c,35,-72,19,16,null,'#ffb747',7);
    }else for(let i=0;i<4;i++) {
      const x=i*41-62;
      oval(c,x,-60,20,27,'#287249',night);
      oval(c,x+5,-75,16,19,'#80ba5c',night);
      rect(c,x-10,-76,8,5,cream);
    }
  } else if(id==='fans'||id==='rooftop'){
    casing(c,-94,-101,188,97,marine,cream);
    if(id==='fans')for(const x of [-45,45])fan(c,x,-49,36);
    else {
      windows(c,-84,-84,6,1,28,44,cream);
      rect(c,-85,-36,166,14,'#dc5439');
      spike(c,56,-105,38,warm);
    }
  } else {
    blockhouse(c,marine,warm);
    windows(c,-79,-85,6,1,27,55,cream);
    storefront(c,-94,'#cc3e30');
    for(const x of [-61,61])cylinder(c,x,-6,16,25,brick,cream);
  }
}

function rime(c,x,y,width) {
  rect(c,x,y,width,5,'#c6eeff');
  for(let i=0;i<width-9;i+=12){
    const len=8+(7*i)%23;
    poly(c,[[x+i,y],[x+i+8,y],[x+i+2,y+len]],'#abe4fb',null);
    line(c,[[x+i,y],[x+i+2,y+len]],bright,2);
  }
  rect(c,x,y-2,width,4,bright);
}
function bunker(c,id){
  const ice='#a4d5fb',violet='#505776',yellow='#ffda47';
  if(id==='lock'){
    poly(c,[[-98,0],[-98,-108],[-62,-146],[61,-146],[98,-108],[98,0]],gunmetal,ink,4);
    for(const s of sides){
      at(c,0,0,()=>{
        c.scale(s,1);
        poly(c,[[30,-2],[63,-68],[63,-115],[93,-95],[93,-2]],violet);
        grille(c,70,-79,19,65,ice);
        spike(c,75,-111,23,yellow);
        line(c,[[9,-6],[65,-96],[65,-109]],ice,4);
      });
    }
    oval(c,0,-70,64,64,night,ink,4);
    oval(c,0,-70,57,57,null,yellow,9);
    at(c,0,-70,()=>{
      for(let i=0;i<24;i++){
        c.rotate(TAU/24);
        line(c,[[0,-63],[6,-51]],night,6);
      }
    });
    oval(c,0,-70,46,46,violet,ice,3);
    line(c,[[0,-115],[0,-87],[-22,-72],[0,-54],[0,-23]],night,6);
    for(const x of [-32,32]){
      grille(c,x-6,-90,12,43,gunmetal);
      rect(c,x-4,-75,8,9,yellow);
    }
    dial(c,0,-69,17,yellow);
    hazard(c,-96,-13,192,12,yellow);
    rime(c,-56,-146,114);
  } else if(id==='pylon'||id==='vane'){
    for(const s of sides){
      line(c,[[45*s,-5],[13*s,-140]],night,12);
      line(c,[[45*s,-6],[13*s,-140]],violet,6);
    }
    for(let i=0;i<5;i++){
      const x=41-i*6;
      for(const s of sides)line(c,[[s*x,-8-i*25],[-s*(x-6),-33-i*25]],gunmetal,5);
    }
    spike(c,0,-127,42,yellow);
    if(id==='pylon'){
      for(const y of [-133,-103]){
        floor(c,-76,y,152,9,violet);
        for(const x of [-68,-48,48,68])cylinder(c,x,y+21,7,13,ice,cream);
      }
    } else {
      poly(c,[[-87,-141],[-43,-162],[-43,-149],[37,-149],[73,-164],[84,-129],[39,-136],[-43,-136],[-43,-121]],yellow);
      dial(c,0,-141,21,ice);
    }
    casing(c,-65,-29,130,30,violet,ice);
    hazard(c,-51,-20,102,12);
  } else if(id==='battery'||id==='barrels'){
    if(id==='battery')conduit(c,[[-73,-15],[-73,-131],[64,-131],[64,-5]],16,violet,ice);
    for(let i=0;i<3;i++){
      const x=-59+59*i,h=id==='battery'?90+i*11:65+((i+1)%2)*17;
      cylinder(c,x,-8,27,h,i===1?violet:gunmetal,yellow);
      rect(c,x-9,-h*.7,18,19,night);
      rect(c,x-3,-h*.7+3,6,12,ice);
      rime(c,x-21,-9-h,42);
    }
  } else if(id==='pump'||id==='crusher'){
    blockhouse(c,violet,yellow,163);
    if(id==='pump'){
      for(const s of sides)conduit(c,[[s*44,-100],[s*88,-100],[s*88,-16],[s*56,-16]],14,violet,ice);
      fan(c,0,-58,42);
    }else{
      for(const x of [-37,37])dial(c,x,-61,35,ice);
      hazard(c,-75,-25,150,13);
    }
    rime(c,-74,-118,151);
  } else if(id==='ice'){
    for(let i=0;i<7;i++){
      const x=i*23-67,y=-54-23*((i*2)%5);
      poly(c,[[x-26,-8],[x-24,y+17],[x,y],[x+19,-8]],ice,'#304775');
      poly(c,[[x-11,-9],[x,y],[x+19,-8]],'#7798d2',null);
      line(c,[[x-21,-26],[x-22,y+21],[x-1,y+4]],bright,4);
    }
  } else if(id==='wires'||id==='trench'||id==='heap'){
    grille(c,-92,-83,184,78,violet);
    if(id==='heap'){
      for(let i=0;i<7;i++)at(c,-65+i*20,-8,()=>{
        c.rotate(i%2?.33:-.27);
        casing(c,-16,-56-(i*7)%41,33,46,violet,ice);
        dial(c,0,-41,18,i%2?yellow:ice);
      });
    }else if(id==='wires'){
      for(let i=0;i<3;i++)conduit(c,[[-84,-11-i*17],[-48,-25-i*31],[47,-43-i*26],[80,-20-i*23]],10,i===2?yellow:gunmetal,ice);
    }else hazard(c,-93,-24,186,20);
    rime(c,-86,-86,175);
  } else {
    if(id==='car')for(const x of [-58,58])dial(c,x,-18,18,ice);
    at(c,0,id==='car'?-22:0,()=>{
      blockhouse(c,violet,ice,183,94);
      if(id==='shelter'){
        casing(c,-35,-82,70,81,night,ice);
        for(const x of [-70,45])grille(c,x,-73,25,48);
        hazard(c,-29,-43,58,14,yellow);
      }else if(id==='car')windows(c,-81,-72,6,1,28,47,ice);
      else for(const s of sides)line(c,[[s*75,-17],[-s*75,-83]],gunmetal,13);
      hazard(c,-88,-21,176,15,yellow);
      rime(c,-90,-103,182);
    });
  }
}

function desert(c,id){
  const ochre='#b77144',sun='#ffe09b',dust='#e9a563',metal='#734244',glass='#64ebd2';
  if(id==='overpass'){
    for(const s of sides)at(c,0,0,()=>{
      c.scale(s,1);
      casing(c,37,-95,40,94,ochre,sun);
      grille(c,46,-82,15,62,metal);
      poly(c,[[14,-89],[97,-89],[86,-70],[33,-68]],ochre);
      for(const x of [18,43,68,93])floor(c,x-2,-137,5,34,metal);
      line(c,[[5,-118],[25,-133],[98,-133]],metal,5);
      line(c,[[5,-119],[25,-135],[98,-135]],sun,2);
      poly(c,[[8,-113],[97,-113],[97,-85],[10,-85],[21,-94],[9,-96]],ochre);
      line(c,[[10,-112],[96,-112]],sun,5);
      hazard(c,29,-107,67,13,dust);
      for(let i=0;i<4;i++)line(c,[[17,-100+i*4],[4,-88+i*9]],metal,2);
      line(c,[[69,-67],[61,-58],[71,-54],[63,-37]],metal,3);
    });
    line(c,[[-59,-135],[-22,-124],[1,-73],[18,-83],[34,-134]],ink,2);
    floor(c,-19,-83,32,28,metal);
    line(c,[[-13,-67],[6,-67]],glass,4);
  } else if(id==='broken'||id==='wall'){
    for(let i=0;i<5;i++){
      const x=-92+i*37,h=(id==='broken'?134:78)-i*12+((i*3)%5)*5;
      for(const j of [7,20])line(c,[[x+j,-h+6],[x+j+4,-h-15-i*5]],metal,3);
      poly(c,[[x,0],[x,-h],[x+33,-h+9],[x+36,0]],ochre);
      line(c,[[x+2,-h+2],[x+32,-h+10]],sun,4);
      if(id==='broken')windows(c,x+7,-h+15,1,2,24,28,metal);
      line(c,[[x+2,-h*.5],[x+15,-h*.4],[x+6,-h*.26]],metal,3);
    }
  }else if(id==='sandTower'||id==='scope'){
    if(id==='sandTower'){
      for(const s of sides)for(let i=0;i<3;i++){
        line(c,[[s*(48-7*i),-7-i*30],[s*(41-7*i),-37-i*30]],metal,11);
        line(c,[[s*(48-7*i),-7-i*30],[-s*(41-7*i),-37-i*30]],ochre,6);
      }
      cylinder(c,0,-98,61,52,metal,dust);
      spike(c,-42,-151,29,glass);
    }else{
      floor(c,-13,-101,26,94,metal);
      dial(c,0,-95,58,glass);
      for(const s of sides)line(c,[[s*72,-95],[s*25,-95]],glass,5);
      line(c,[[0,-161],[0,-120]],glass,4);
    }
  }else if(id==='taxi'){
    for(const x of [-52,58])dial(c,x,-25,24,metal);
    poly(c,[[-92,-23],[-92,-63],[-59,-73],[-26,-111],[32,-111],[71,-70],[95,-70],[93,-30]],ochre);
    poly(c,[[-47,-72],[-21,-104],[30,-104],[60,-69]],'#37505c');
    line(c,[[3,-107],[3,-32]],metal,5);
    for(let i=0;i<8;i++)rect(c,-58+i*15,-65+(i%2)*6,15,6,sun);
    for(const x of [-54,56])dial(c,x,-26,20,metal);
    casing(c,-10,-122,37,15,sun,dust);
  }else if(id==='awning'||id==='sign'){
    for(const x of [-68,68])floor(c,x-4,-126,9,119,metal);
    if(id==='awning'){
      casing(c,-79,-60,160,52,ochre,sun);
      storefront(c,-112,'#8e3f28',dust);
      for(const x of [-46,41])cylinder(c,x,-19,20,57,metal,dust);
    }else at(c,0,-98,()=>{
      c.rotate(.17);
      casing(c,-90,-35,180,69,metal,dust);
      for(const x of [-54,0,54])line(c,[[x-8,-18],[x+10,1],[x-8,20]],glass,8);
      bolts(c,-79,-25,157,6);
    });
  }else if(id==='track'||id==='pipe'){
    if(id==='track'){
      for(let i=0;i<6;i++)floor(c,-89+i*31,-86+(i%2)*9,16,75,ochre);
      for(const y of [-66,-26])conduit(c,[[-94,y],[15,y],[91,y+11]],9,metal,sun);
    }else{
      for(const y of [-95,-42]){
        conduit(c,[[-76,y],[8,y],[71,y+11]],38,metal,dust);
        oval(c,71,y+10,17,20,night,ochre,6);
        for(const x of [-63,-6,32])floor(c,x,y-21,8,43,ochre);
      }
    }
  }else if(id==='rust'){
    blockhouse(c,ochre,sun,168);
    grille(c,-63,-84,126,60,metal);
    dial(c,0,-53,18,glass);
  }else if(id==='crater'){
    oval(c,0,-43,87,54,ochre,metal,4);
    oval(c,0,-38,65,33,metal,night,4);
    oval(c,0,-40,42,18,night,dust,3);
  }else{
    for(let i=0;i<8;i++)at(c,-66+19*i,-15-27*(i%3),()=>{
      c.rotate(i%2?.25:-.3);
      casing(c,-23,-58,42,53,ochre,sun);
    });
  }
  for(const s of sides){
    poly(c,[[s*99,0],[s*72,-25],[s*33,-16],[s*8,0]],dust,null);
    line(c,[[s*99,0],[s*72,-25],[s*33,-16],[s*8,0]],sun,3);
    for(let i=0;i<4;i++)rect(c,s*(34+i*13),-7-i%3*3,5,4,ochre);
  }
}

function threshold(c,world,open) {
  const [,,edge,light,trim,lamp]=pigments[world];
  for(const side of sides){
    at(c,0,0,()=>{
      c.scale(side,1);
      casing(c,69,-90,28,89,trim,light);
      grille(c,75,-55,16,37,edge);
      oval(c,83,-80,13,13,open?'#67f9aa':lamp,ink,3);
      oval(c,80,-83,5,5,bright);
      at(c,80,-66,()=>{
        if(open)c.rotate(Math.PI*.5);
        if(world===ward||world===pits||world===copper)hazard(c,-80,-7,84,20,world===ward?cream:gold);
        else {
          casing(c,-80,-10,82,28,trim,light);
          for(let j=0;j<3;j++)line(c,[[-73+j*23,-4],[-60+j*23,4],[-73+j*23,11]],lamp,4);
        }
      });
      if(world===ward)flag(c,82,-93,lamp);
      if(world===pits)dial(c,82,-67,12,light);
      if(world===copper)rime(c,64,-94,32);
    });
  }
}
const painters={
  [ward]:carnival,[coast]:laboratory,[flat]:roomArt,[pits]:motorball,
  [city]:shinjuku,[lake]:chicago,[copper]:bunker,[sand]:desert
};
function prop(c,d,b,time,{player}={}){
  const y=b.y+b.h/2;
  c.save();
  c.translate(b.x,y+FOOT);
  if(player&&player.y<y&&player.y>y-234&&Math.abs(player.x-b.x)<=b.w/2+17)c.globalAlpha*=.39;
  oval(c,0,-1,b.w*.51,9,shadow);
  c.scale(b.w/200,b.id==='sphere'?b.w/200:b.id==='pass'?.65:Math.min(1.25,(b.h+42)/145));
  c.lineJoin='round';
  if(b.id==='pass')threshold(c,d.universe,b.opened);
  else painters[d.universe](c,b.id);
  c.restore();
}
function air(c,d,layout,time,{reducedMotion=false}={}){
  const world=d.universe,t=reducedMotion?0:time, [, , ,light,,lamp]=pigments[world];
  c.save();
  c.translate(0,FOOT);
  const primary=layout.paths[0].points;
  for(let i=1;i<primary.length-1;i++){
    const [x,y]=primary[i];
    c.globalAlpha=.22+.11*Math.sin(t*2+i);
    glow(c,x,y,40,lamp);
  }
  for(let i=1;i<65;i++){
    const x=(i*127+t*(world===sand?85:world===copper?29:9))%1766;
    const y=(i*i*73+t*(world===city?195:world===copper?57:19))%1030;
    c.globalAlpha=.31+.23*Math.sin(t*3+i*7);
    if(world===city)line(c,[[x,y],[x-4,y+12]],light,2);
    else if(world===coast)line(c,[[x,y],[x+8,y+3],[x+19,y-2]],bright,2);
    else if(world===copper)oval(c,x,y,1+i%3,1+i%3,bright);
    else if(world===sand||world===pits)rect(c,x,y,15+i%3*6,2,light);
    else if(world===flat)rect(c,x,y,3,3,lamp);
    else if(world===lake)line(c,[[x,y],[x+30,y-9]],light,2);
    else at(c,x,y,()=>{c.rotate(i+t);rect(c,-3,-5,6,10,i%2?light:lamp)});
  }
  c.restore();
}
const sprites={
  [ward]:{
    stand:'Tribune de la Dog Race. Quatre travées de sièges écarlates et or, escalier crème au centre. Agripper la grande horloge au toit rayé entre deux fanions. Sous la corniche, les barreaux d’acier tranchent sur le noir des loges.',
    striped:'Chapiteau des inscriptions. Toit pointu rouge et ivoire, cinq vitres bleu pâle, frange de toile festonnée et petites ampoules alignées sous le comptoir prune.',
    stripedEast:'Chapiteau des lots. Petite tente aux panneaux turquoise et blancs serrés autour d’une broche dorée. Liseré de cuivre et rideau de vitres au rez-de-chaussée.',
    watch:'Mirador du quartier G. Masse de béton violet percée de deux grilles verticales, galerie de veille aux fenêtres jaunes sous un toit froid et feu rouge au faîte.',
    bunting:'Guirlande des départs. Neuf triangles de toile alternant écarlate et bleu sous une corde crème en V tendue entre deux mâts aux pointes rouges.',
    barred:'Loges de détention. Doubles baies aux barreaux bleutés sous un linteau noir à bandes jaunes. Béton mauve et couverture de tôle glacée.',
    wheel:'Grande roue. Deux cercles ivoire tendus de rayons dorés sur chevalet prune. Dix nacelles rouges et bleues espacées autour du moyeu écarlate.',
    pass:'Barrière de la parade. Deux fûts à fanions rouges, boîtiers grillagés. Fermée, les lisses rayées crème se rejoignent. Ouverte, les bras remontent contre les mâts et les lampes virent au vert.',
    drum:'Tambour de piste. Corps rouge à triangles jaunes, cercles crème sur la peau tendue. Deux baguettes dorées inclinées de part et d’autre.',
    lanes:'Séparateur de couloirs. Deux lisses horizontales à bandes obliques noir et jaune sur sept pieds étroits couleur prune.',
    tickets:'Billetterie de la parade. Abri bas à cinq vitres cyan, deux trappes dorées et auvent rouge festonné de petites lampes rondes.',
    carriage:'Petit train. Trois wagonnets à bords dorés et flancs frappés d’un losange pâle. Paires de roues claires, caisse turquoise entre deux caisses vermillon.',
    rail:'Garde-corps des gradins. Sept barreaux bruns traversés par deux longues plaques rouges rivetées à intervalles réguliers.',
    turns:'Tourniquets. Trois pieds d’acier, voyants rouges en tête et moyeux jaunes à trois branches de métal blanc. Espacer pour dégager les silhouettes.',
    lights:'Pylône de spectacle. Grille de six projecteurs ivoire sur un mât étroit à croisillons, pied rectangulaire à bord clair.'
  },
  [coast]:{
    tank:'Cuve de confinement. Grande façade de verre turquoise à pans coupés avec deux cercles concentriques, pinces noires et reflets verticaux. Tuyaux coudés sur deux réservoirs latéraux, voyant corail dans la console basse.',
    compressors:'Compresseurs. Deux grandes hélices métalliques à sept pales dans un caisson bleu pétrole. Trois cheminées pâles émergent du toit plat.',
    glass:'Laboratoire vitré. Deux rangs de baies vert menthe entre des cadres très sombres. Reflets blancs obliques, appui argenté et petite alarme corail.',
    beacon:'Phare de Kamakura. Tour blanche à base évasée, deux bandes corail. Trois carreaux ambrés dans une lanterne bleu profond avec chapeau rouge.',
    sea:'Premiers brisants. File serrée de six pointes de roche marine à crêtes vert gris. Une mince lèvre d’écume sous chaque arête.',
    pipes:'Prise d’eau. Trois tuyaux de fonte bleue courbés vers la droite. Souligner le côté gauche en blanc et ménager une grille longue en façade.',
    discharge:'Réserves du poste de soins. Trois fûts vert profond, frettes d’acier clair au tiers du corps et plaques corail à croix blanche.',
    rotor:'Extracteur de la jetée. Hélice centrale grise enchâssée dans un capot bleu canard entre deux bandes de danger corail verticales.',
    pass:'Sas de quarantaine. Deux lecteurs bleu pétrole, vantaux à flèches menthe joints au centre en position fermée. En position ouverte, relever les vantaux et allumer deux feux verts.',
    lock:'Chambre étanche. Battants gris perle percés de deux hublots bleu foncé. Traverse corail rayée au niveau du seuil, bande turquoise sous le toit.',
    pier:'Pieux de la petite jetée. Quatre piles d’acier bleui à colliers blancs, reliées par deux filins clairs tendus devant les fûts.',
    jets:'Conduits de rejet. Trois ouvertures circulaires sombres serties de métal pâle au-dessus d’une grille d’évacuation horizontale.',
    rings:'Bouées du ponton. Trois anneaux orange à deux bandes blanches suspendus contre les pieux gris espacés de la digue.',
    cabin:'Poste de garde. Façade vitrée vert d’eau, petite porte centrale en retrait et gyrophare rouge à l’angle droit de la terrasse.',
    reef:'Écueils de la plage. Large barrière de six blocs de schiste sombres en quinconce, faces supérieures délavées et écume rase.'
  },
  [flat]:{
    sphere:'Sphère noire. Globe sans pied, presque noir au bord. Minuscule oculus froid au centre, double arc blanc sur le quadrant supérieur gauche et reflet inversé des immeubles de Tokyo sur la moitié basse.',
    window:'Baie de Tokyo. Fenêtre à quatre panneaux pleine hauteur, rideaux prune tirés aux angles sur la ville nocturne. Radiobalises rouges et ciel abricot sous le bleu nuit.',
    windowEast:'Fenêtre des stores. Quatre vitres verticales sur les tours du soir. Six lames de store violettes filtrent la lune, reflet bleu sur le seuil.',
    cabinet:'Placard d’entrée. Armoire étroite et haute en bois sombre à deux panneaux de persiennes en bouleau, corniche grise en surplomb.',
    mat:'Tapis de palier. Natte brun chaud à fines rayures dorées avec une feuille crème décentrée vers le haut, sans inscription.',
    rack:'Meuble de charge. Buffet de bois clair à trois portes derrière cinq modules anthracite debout à voyants cyan rectangulaires.',
    intercom:'Interphone. Boîtier bleu nuit, trois commandes rondes soulignées de cyan et courte grille horizontale sous la platine.',
    screen:'Moniteur de transfert. Courbe lumineuse turquoise à deux pics sur écran noir, cadre bleu ardoise et témoin d’attente rouge.',
    pass:'Verrou de transfert. Deux lecteurs noirs encadrent des battants à chevrons froids. Fermés, les bras se touchent. Ouverts, ils remontent près des lecteurs aux témoins verts.',
    wardrobe:'Vestiaire. Façade haute couleur bouleau divisée en trois portes à petits loquets dorés, caisson brun et plinthe sombre.',
    door:'Porte palière. Cadre épais de bois bordeaux et panneau gris bleuté sans fenêtre. Petit judas cerclé de cuivre au centre et poignée ivoire à droite.',
    shoes:'Seuil déchaussé. Deux paires de chaussures sombres rangées sur un tapis de fibres brunes. Bordure beige et doublure rose grisé.',
    couch:'Canapé. Long soubassement sombre, trois coussins carrés de dossier aubergine et quatre assises fauves couturées de clair.',
    bench:'Banquette du palier. Banc très bas, quatre lattes de bouleau blond sur un piétement creux brun noir. Filet clair sur les arêtes.',
    mirror:'Miroir du couloir. Cadre vertical brun rosé à bord blond réfléchissant les lumières de la ville à travers un long éclat blanc diagonal.'
  },
  [pits]:{
    service:'Atelier de Motorball. Trois boxes à rideau métallique relevé au-dessus de grands moyeux, partie centrale orange. Fronton noir orné d’une balle d’acier, drapeaux rouille, linteau rayé et seuil lumineux.',
    scoreboard:'Tableau des scores. Afficheur noir à trois rangées de diodes décroissantes, du blanc au rouge. Deux feux au sommet et rivets sur la traverse basse.',
    pit:'Poste de chronométrage. Trois chronos blancs à aiguilles rouges dans un caisson rouille. Deux tuyaux clairs grimpent sur les côtés.',
    spindle:'Arbre de transmission. Couronne grise devant cinq cylindres verticaux, collecteur de fonte rousse en U et socle rayé de jaune.',
    grille:'Soupirail du virage. Caisson bleu sombre à lamelles horizontales de métal brossé et bande de peinture orange sur le haut.',
    shell:'Capot arraché. Coque basse en acier bleuté à pans inclinés, trois fentes parallèles et courte bande noire et jaune sur l’arête.',
    lift:'Monte-charge des stands. Cadre carré de deux rails acier et d’une poutre rouille. Cabine basse à panneau de danger suspendue à deux filins.',
    pass:'Barrière des mécaniciens. Deux poteaux rouille à pivots de métal. Fermée, les bras jaunes et noirs sont alignés. Ouverte, les bras se redressent sous les deux feux verts.',
    lights:'Éclairage du virage. Six optiques blanc et ambre disposées en deux rangs sur un mât de treillis à pied lesté.',
    scrap:'Rebuts de piste. Quatre moyeux à couronne rouillée en pile instable contre un tuyau gris coudé. Laisser voir les rainures d’usinage.',
    fans:'Ventilation du retour. Deux ventilateurs de tôle grise à noyau clair sur une façade bleu nuit à filet orange.',
    depot:'Réserve des équipes. Bâtisse en fer rouillé, grand volet roulant sombre tiré jusqu’au bandeau rayé au ras du sol.',
    motor:'Moteur de réserve. Bobines verticales sur traverse rayée, tuyau de retour rouge et grande roue centrale aux repères orange.',
    cashier:'Caisse des paris. Fenêtre à cinq guichets éclairés d’ambre au-dessus d’un comptoir en acier. Auvent plat et corps de tôle rousse.',
    medals:'Podium. Trois blocs d’acier en escalier, moyeux argentés sur les marches latérales et couronne d’or au centre.'
  },
  [city]:{
    antenna:'Antenne de Shinjuku. Treillis élancé à deux montants rouges traversés de renforts blancs, cabine panoramique à huit fenêtres jaunes. Gyrophare rose en pointe et deux balises basses sur le socle.',
    billboard:'Écran du couchant. Grand panneau sur deux pieds diffusant la silhouette de la ville à la tombée du jour. Encadrement violet et filet électrique cyan.',
    billboardEast:'Écran directionnel. Quatre grands chevrons roses et cyan alternés sur dalle noire. Rangée de diodes framboise sous les flèches.',
    condenser:'Condenseur. Grande turbine sombre à sept pales gris froid dans un abri de tôle bleu canard. Bord du toit souligné de cyan.',
    lamps:'Feux de la nacelle. Cinq panneaux de verre à reflets obliques surmontés de petites balises blanches à hauteurs alternées.',
    rain:'Verrière sous la pluie. Cinq dalles de verre bleu luisant serties séparément dans un cadre d’acier sombre, reflets turquoise coupés en biais.',
    loft:'Poste de surveillance. Abri vertical aux trois rangées de carreaux crème, corniche en saillie et mince filet cyan.',
    pass:'Portillon des terrasses. Deux potelets bleus à optiques roses. Bras aux flèches framboise réunis en position fermée, redressés sous des feux verts en position ouverte.',
    dish:'Parabole. Large ellipse de métal blanc bleuté inclinée sur un pied bas, cercle intérieur cyan et sonde rose au bout d’une fine tige.',
    rail:'Garde-corps des voies. Long parapet de cinq vitres bleues à reflets diagonaux et feux blancs espacés sur tiges fines.',
    hoist:'Treuil du toit. Bras d’acier rouge coudé vers la droite avec filin clair sur base nervurée, plaque de danger noire et rose.',
    stair:'Escalier de service. Neuf marches étroites bleu clair descendent en diagonale sur le mur sombre, balise rose au départ.',
    lights:'Feux de la terrasse basse. Cinq phares roses dressés au-dessus de panneaux réfléchissants bleu vif, alternance de mâts courts et longs.',
    cables:'Enrouleur. Cinq câbles horizontaux noirs retenus entre deux pieds d’acier bleu, trois moyeux à couronnes lumineuses cyan.',
    crane:'Potence de maintenance. Crochet blanc suspendu à un bras rouge, petit socle étroit orné de hachures roses et noires.'
  },
  [lake]:{
    skyscraper:'Tour des hauteurs. Façade bleu pétrole à deux contreforts d’acier et couronnement en retrait. Vingt-quatre fenêtres cyan, bandeau vitré en tête et paire de balises rouges.',
    lofts:'Lofts de brique. Immeuble rouge brun aux fenêtres dorées. Trois longues corniches de pierre claire devant les allèges.',
    water:'Château d’eau. Cuve brune à douelles et cercles pâles sur piliers croisés, goutte bleue dans un médaillon crème et chapeau conique bleu.',
    parking:'Parking en étage. Trois voitures vues de haut sur un tablier sombre. Carrosseries brique autour d’un modèle bleu, deux phares par capot.',
    platform:'Métro aérien. Rame d’argent à six fenêtres bleues portée par deux piliers. Longue bande rouge au-dessous des vitres.',
    fans:'Échangeur de toit. Caisson bleu à deux évents circulaires et turbines d’acier gris. Bande crème sur le dessus.',
    west:'Bâtiment du viaduc. Large façade en brique rouge, piliers saumon aux extrémités, fenêtres éclairées de jaune en grille régulière.',
    pass:'Barrière du viaduc. Piliers peints en bleu, bras ornés de flèches dorées. Fermée, les bras se rejoignent. Ouverte, les bras levés dégagent le passage et les voyants sont verts.',
    clock:'Vieille horloge. Grand cadran ivoire à aiguilles vermillon et cerclage jaune sur un immeuble de brique à fenêtres chaudes.',
    pool:'Piscine suspendue. Bassin turquoise à quatre lignes claires et bordure de pierre ivoire, bouée orange à droite.',
    rooftop:'Pavillon du toit. Petit abri bleu vif, six vitres crème, bande rouge et mât court portant un feu jaune.',
    brick:'Atelier de brique. Bâtisse basse et large à corniche saillante et pilastres cuivrés, carreaux jaunes et quelques fenêtres éteintes.',
    diner:'Café panoramique. Store rayé rouge et crème devant une façade bleue, vitres lumineuses et deux tabourets cylindriques brun rouge.',
    garden:'Jardin suspendu. Quatre buissons taillés en boules vertes sur une terrasse rectangulaire bordée de pierre jaune pâle.',
    twin:'Tour jumelle. Couronne en retrait entre deux balises rouges. Quatre grandes nervures bleu clair devant les carreaux turquoise.'
  },
  [copper]:{
    lock:'Porte de la mine. Bunker biseauté de tôle bleu noir à grilles latérales. Immense verrou circulaire à couronne jaune et noire, joint en zigzag, petit moyeu jaune au centre. Glaçons sur le rebord supérieur.',
    pylon:'Pylône de la mine. Treillis triangulaire noir, deux traverses chargées d’isolateurs bleus et balise jaune. Large semelle à bandes de danger.',
    battery:'Accumulateurs. Trois cellules cylindriques de hauteur croissante à bandes jaunes, indicateurs bleu glacier et collecteur coudé givré.',
    ice:'Éclats de glace. Sept pointes translucides en éventail à facettes pervenche. Arêtes blanches sur le côté gauche.',
    heap:'Ferraille. Sept boîtes de récupération inclinées à moyeux de cuivre et d’acier, grille noire à frange de givre.',
    car:'Navette de mine. Wagon gris mauve à six vitres bleues sur deux roues foncées, corniche enneigée et bande de sécurité jaune.',
    vane:'Girouette. Flèche jaune sur un pivot circulaire de métal bleu, support en treillis noir s’élargissant vers un pied lesté.',
    pass:'Barrière de dégivrage. Deux pivots gelés à témoins jaunes. Lisses noires et jaunes à plat en position fermée. En position ouverte, relever les bras et éclairer les feux verts.',
    pump:'Pompe du puits. Grande hélice centrale en acier gris entre deux conduits courbes. Auvent de métal violet chargé de givre.',
    wires:'Faisceau de câbles. Trois conduites dont une jaune s’arquent sur une grille sombre, reflets bleus et stalactites en bordure.',
    trench:'Tranchée de service. Grille en creux à épaisses lames violettes, bord supérieur gelé et traverse basse hachurée de jaune.',
    shelter:'Abri de secours. Porte noire en retrait entre deux bouches d’aération, lisses jaunes de sécurité et toit plat glacé.',
    barrels:'Réserves de fluide. Trois fûts bleu noir à doubles bagues jaunes et couvercles gelés, jauges verticales bleu clair.',
    crusher:'Broyeur. Deux rouleaux à moyeux dentés bleu glace sur une carcasse violette, plinthe jaune rayée et givre sur le capot.',
    crate:'Caisse de transit. Conteneur violet à grandes entretoises croisées, bande noire et jaune au pied et frange de glace sous le couvercle.'
  },
  [sand]:{
    overpass:'Viaduc éventré. Deux piles ocre fissurées portent les moitiés d’un tablier à rambardes pliées. Ferrailles nues dans la brèche, panneau turquoise suspendu à un câble et sable accumulé aux pieds.',
    broken:'Immeuble éventré. Cinq pans de murs décroissants percés de fenêtres noires, armatures tordues au sommet. Sable doré contre les fissures.',
    awning:'Étal déserté. Toit de toile rayée brun et crème entre deux pieux rouillés. Deux fûts sombres devant le comptoir ensablé.',
    scree:'Éboulis. Blocs de béton roux inclinés en tas irrégulier, tranches pâles et deux langues de sable clair à la base.',
    track:'Voie tordue. Deux rails sombres cassés vers la droite sur des traverses rouillées. Dunes basses le long des attaches.',
    sandTower:'Citerne des guetteurs. Cuve de fer brun à cerceaux orange sur un haut échafaudage croisé. Feu turquoise au bord gauche.',
    pass:'Contrôle de l’avenue. Potelets rouille à lisses ocre et flèches turquoise jointes au centre. En position ouverte, deux bras verticaux et témoins verts.',
    taxi:'Taxi ensablé. Berline ocre à vitres sombres, damier clair sur les portes et lanterne pâle sur le toit. Pneus à demi enfouis.',
    wall:'Mur de l’avenue. Cinq dalles fendues de hauteur inégale, tiges d’acier dépassant des arêtes claires et gravier au sol.',
    scope:'Viseur de la butte. Grand disque à couronne lumineuse turquoise et repères cardinaux sur un mât de métal brun foncé.',
    pipe:'Canalisations. Deux gros tuyaux cintrés aux colliers rouillés, bouches noires ouvertes à droite au-dessus du sable.',
    sign:'Panneau des dunes. Rectangle de fer brun incliné sur deux poteaux. Trois flèches turquoise lumineuses sous une ligne de rivets.',
    crater:'Cratère de l’avenue. Trois ellipses profondes concentriques, noyau noir, parois de terre brûlée et mince rebord de sable clair.',
    rust:'Relais rouillé. Petit bâtiment de tôle ocre à large grille de ventilation brune. Capteur turquoise au centre, sable contre le seuil.'
  }
};

const district=(world,plan,brief)=>({ground,prop,air,sprites:sprites[world],plan,brief});
export default {
  [ward]:district(ward,arena,'Contourner les gradins du quartier G par les coursives de la prison. Ovale carmin, ligne de départ à damier sur la parade sud, tribune couverte de guirlandes, cabines à auvents et mirador. Les barreaux froids coupent les lumières de fête.'),
  [coast]:district(coast,breakwater,'Baie de Kamakura à marée haute. Les digues décalées conduisent au cylindre de confinement et à ses compresseurs. Reflets verts sur les vitres des postes d’observation, repères rouges sur les pontons clairs. Le phare ferme le quai ouest.'),
  [flat]:district(flat,apartment,'Appartement de Tokyo. Depuis le seuil, les couloirs coudés du parquet mettent en regard la sphère, deux baies sur la ville nocturne et le miroir du palier. Préserver le vide silencieux au pied du globe, entre le banc et le canapé.'),
  [pits]:district(pits,circuit,'Piste de Motorball en dévers autour de l’atelier à turbines. Première montée en épingle au nord, enfilade des stands, retour par le podium et les guichets du sud. Les carters rouillés contrastent avec les chevrons orange de l’asphalte bleu.'),
  [city]:district(city,terrace,'Sur les toits de Shinjuku, la voie haute plonge vers les passerelles de l’antenne. Dalles mouillées, machineries de monte-charge et feux d’approche. La lumière froide des panneaux et les éclats roses sur les garde-corps découpent les terrasses nocturnes.'),
  [lake]:district(lake,towers,'Les hauteurs de Chicago. Traverser la trame des îlots en diagonale pour rejoindre le métro aérien. Tour bleu pétrole, château d’eau et immeubles de brique à corniches dans la lumière rasante. Dégager l’axe entre l’horloge et la terrasse végétalisée.'),
  [copper]:district(copper,colony,'Colonie de Copper 9. Les rails de mine dessinent deux ressauts derrière les installations gelées. Au centre, la porte circulaire du bunker, entourée du pylône et des accumulateurs, domine les dalles chauffantes. Métal noir bleuté, givre en dents et jaune de sécurité.'),
  [sand]:district(sand,bypass,'Gun Gale Online. Une avenue en biais remonte des dunes vers les piles du viaduc éventré. Derrière les façades rongées, les rails pliés et les ruines guident vers la cuve sur pilotis. Ocre clair et fer sombre, quelques chevrons turquoise dans la poussière.')
};
