// Original City outposts based on the location briefs in the district
// catalogue. The old atlases keep their coordinates, labels and run keys.
import { path, block, run, site } from './mosaicStreetPlans.js';
import { STREET_ROUTES } from './mosaicStreetRoutes.js';
import { MOSAIC_PERSON_FOOT_OFFSET as FOOT } from './mosaicCityRuntime.js';

const COLONY='Aliens', HOSPITAL='Aliens vs Predator: Requiem', MILL='Alien 3';
const STATION='Alien: Romulus', LAB='Alien Resurrection', CAMP='The Thing';

function operations() {
  // The pressurised connector runs the length of the base. From the
  // windows, either take the windbreak or descend by the ventilation towers.
  const wind=[[180,245],[312,125],[513,125],[667,279],[868,279],[997,150],
    [1184,150],[1234,200],[1350,200],[1628,200],[1740,245]];
  return {
    landmarks:[
      block('horizon','plinth',952,26,1904,52),
      block('west','stacks',204,424,181,160),
      block('tower','turbine',494,430,208,170),
      block('control','stacks',835,442,307,154),
      block('exhaust','turbine',1171,428,160,172),
      block('habitat','stacks',1480,425,247,165),
      block('coolant','plinth',823,156,174,90),
      block('roof','kiosk',1150,265,117,99),
      block('locks','stacks',1652,656,69,141),
      block('pass','gate',1740,656,105,47),
      block('lockers','stacks',1829,656,71,141),
      block('drill','turbine',285,673,130,140),
      block('ravine','plinth',361,926,370,102),
      block('crate','kiosk',660,920,102,85),
      block('crawler','kiosk',1285,920,235,114),
      block('east','plinth',1604,912,143,72)
    ],
    paths:[
      path('wind',66,...wind),
      path('pressurised',101,[71,560],[1740,560]),
      path('rescue',72,[180,245],[71,354],[71,932],[179,1040],[1740,1040],[1740,812]),
      path('louvres',47,[312,125],[346,159],[346,560],[173,560],[173,812]),
      path('settlers',61,[667,279],[640,306],[640,560],[640,700],[752,812]),
      path('plant',64,[997,150],[1042,195],[1042,560],[1042,729],[959,812]),
      path('field',63,[1350,200],[1311,239],[1311,560],[1475,724],[1475,812]),
      path('short',58,[1740,245],[1740,812]),
      path('stair',60,[1628,200],[1665,237],[1665,560],[1561,560],[1561,664],[1561,812]),
      path('evac',83,[71,812],[1740,812]),
      path('landing',104,[820,560],[820,1040]),
      path('trolley',61,[438,560],[438,812],[583,812],[583,1040]),
      path('miner',51,[1093,812],[1093,1040]),
      path('housing',48,[1475,720],[1475,1040]),
      path('jet',56,[640,700],[820,700],[1042,700])
    ],
    sites:[site('A',180,245,'Abri de la balise','Beacon shelter'),site('B',1740,1040,'Terminal des rovers','Rover terminal')],
    flow:run(...STREET_ROUTES[COLONY].slice(3),wind[2],wind[3],wind[4],wind[5],wind[7])
  };
}

function hospital() {
  // The helipad occupies the centre of a one-way ambulance loop. The
  // western service ramps bypass the locked top-floor fire doors.
  const terrace=[[180,245],[388,245],[472,161],[679,161],[803,285],
    [920,285],[1056,285],[1174,167],[1371,167],[1449,245],[1740,245]];
  return {
    landmarks:[
      block('hills','plinth',952,41,1904,82),
      block('pass','gate',348,433,102,46),
      block('stair','stacks',249,433,91,157),
      block('ward','stacks',513,437,224,153),
      block('trauma','stacks',893,442,313,154),
      block('icu','stacks',1203,450,141,137),
      block('pharmacy','kiosk',1503,455,209,121),
      block('chiller','turbine',928,163,116,100),
      block('atrium','plinth',237,678,185,142),
      block('van','kiosk',1569,674,141,111),
      block('parking','plinth',252,923,280,99),
      block('boiler','turbine',602,926,152,90),
      block('truck','kiosk',1176,925,184,106),
      block('grove','planter',1506,917,137,91),
      block('pine','planter',1671,404,58,160)
    ],
    paths:[
      path('roof',63,...terrace),
      path('porch',83,[127,558],[1740,558]),
      path('bay',60,[1740,245],[1740,1040],[96,1040],[96,329],[180,245]),
      path('emergency',56,[348,245],[348,558],[96,558]),
      path('north',53,[679,161],[679,558]),
      path('clinic',61,[1056,285],[1098,327],[1098,558]),
      path('terrace',53,[1371,167],[1348,190],[1348,558]),
      path('loop',72,[445,703],[445,635],[522,558],[1339,558],[1420,639],
        [1420,742],[1350,812],[515,812],[445,742],[445,703]),
      path('straight',86,[820,558],[820,1040]),
      path('fire',58,[96,812],[515,812],[445,882],[445,1040]),
      path('ambulance',71,[1350,812],[1740,812]),
      path('o2',49,[1378,812],[1378,1040]),
      path('drain',52,[1654,812],[1654,1040]),
      path('beds',44,[1098,558],[1098,721],[1007,812],[1007,1040]),
      path('bus',53,[445,703],[662,703],[738,779],[820,779])
    ],
    sites:[site('A',96,1040,'Rampe des urgences','Emergency ramp'),site('B',1740,245,'Toit du dispensaire','Clinic roof')],
    flow:run(...STREET_ROUTES[HOSPITAL].slice(3),terrace[2],terrace[3],terrace[4],terrace[6],terrace[7])
  };
}

function leadworks() {
  // A lead channel divides the two lower galleries. Service walks wrap
  // round the moulds and the upper furnace, meeting at the overhead crane.
  const pouring=[[180,245],[333,245],[420,332],[630,332],[750,212],
    [960,212],[1080,332],[1225,332],[1351,206],[1587,206],[1740,245]];
  return {
    landmarks:[
      block('flow','plinth',896,44,1792,88),
      block('bellows','stacks',252,444,187,154),
      block('kiln','stacks',532,454,156,113),
      block('crucible','turbine',836,440,301,156),
      block('moulds','kiosk',1168,449,161,124),
      block('chimney','stacks',1488,430,221,157),
      block('pit','plinth',568,201,97,96),
      block('fork','plinth',1178,188,139,112),
      block('pull','turbine',1611,695,133,126),
      block('trough','plinth',299,913,300,98),
      block('pool','plinth',1338,921,352,101),
      block('drum','kiosk',597,929,129,74),
      block('stand','stacks',1664,443,77,136),
      block('pass','gate',1756,443,102,55),
      block('chain','stacks',1844,443,74,136),
      block('barrel','kiosk',220,640,102,76)
    ],
    paths:[
      path('pouring',57,...pouring),
      path('crane',78,[95,560],[1775,560]),
      path('west',58,[333,245],[402,314],[402,560],[402,678],[270,810]),
      path('bypass',62,[180,245],[95,330],[95,1040],[1740,1040],[1740,812]),
      path('stop',56,[1740,245],[1756,261],[1756,759],[1703,812]),
      path('operator',61,[1351,206],[1314,243],[1314,560],[1491,737],[1491,812]),
      path('kiln',51,[630,332],[646,348],[646,560],[646,721],[737,812]),
      path('ladle',45,[1080,332],[1031,381],[1031,560],[1031,672],[891,812]),
      path('lift',78,[820,560],[820,1040]),
      path('waste',64,[95,812],[1740,812]),
      path('quench',55,[270,812],[270,740],[680,740],[820,737],[1207,737],[1384,560]),
      path('west-pit',47,[496,812],[496,1040]),
      path('east-pit',54,[1075,812],[1075,1040]),
      path('tail',53,[1580,812],[1580,1040]),
      path('channel',44,[270,740],[95,740])
    ],
    sites:[site('A',95,1040,'Talus du laitier','Slag bank'),site('B',1740,245,'Treuil du gueulard','Furnace hoist')],
    flow:run(...STREET_ROUTES[MILL].slice(3),...pouring.slice(2,7))
  };
}

function renaissance() {
  // Separate outer and inner docking rings. Two radial gangways and the
  // luggage conveyor give the cargo shaft three exits with its shutter down.
  const modules=[[180,245],[313,245],[397,329],[606,329],[736,199],
    [960,199],[1178,199],[1311,332],[1453,332],[1540,245],[1740,245]];
  return {
    landmarks:[
      block('orbit','plinth',939,36,1878,72),
      block('intake','stacks',246,437,176,141),
      block('reel','turbine',558,443,164,119),
      block('dock','stacks',826,432,192,170),
      block('strap','stacks',1106,433,183,161),
      block('bay','stacks',1473,447,159,115),
      block('roof','kiosk',524,197,143,124),
      block('hub','plinth',1076,296,105,80),
      block('chute','plinth',289,640,131,118),
      block('cargo','kiosk',1616,686,132,142),
      block('outer','stacks',176,923,77,125),
      block('pass','gate',274,923,112,51),
      block('inner','stacks',376,923,88,125),
      block('belt','plinth',639,924,243,92),
      block('pump','turbine',1178,919,135,111),
      block('clamp','kiosk',1452,917,142,98)
    ],
    paths:[
      path('modules',63,...modules),
      path('backbone',67,[180,245],[93,332],[93,1002],[182,1040],[1652,1040],[1740,952],[1740,245]),
      path('station',81,[93,548],[462,548],[531,617],[1116,617],[1185,548],[1740,548]),
      path('cradle',54,[397,329],[397,548],[397,709],[500,812]),
      path('cabins',57,[736,199],[689,246],[689,617],[820,748],[951,617],[951,199]),
      path('shaft',64,[1178,199],[1250,271],[1250,548],[1413,711],[1413,812]),
      path('transfer',70,[93,812],[1740,812]),
      path('spine',93,[820,617],[820,1040]),
      path('cargo',58,[270,740],[397,740],[469,812],[469,1040]),
      path('lock',62,[270,740],[274,812],[274,1040]),
      path('disc',50,[397,709],[485,621],[689,621]),
      path('truss',54,[951,617],[1127,793],[1270,793],[1413,650],[1600,548]),
      path('vent',60,[1540,245],[1620,325],[1620,548],[1481,548],[1481,687],[1481,812]),
      path('pump',54,[1014,812],[1014,1040]),
      path('east',48,[1310,812],[1310,1040]),
      path('stanchion',46,[1616,812],[1616,1040])
    ],
    sites:[site('A',1740,245,'Rampe d’amarrage','Mooring ramp'),site('B',182,1040,'Point de reprise','Recovery point')],
    flow:run(...STREET_ROUTES[STATION].slice(3),...modules.slice(2,7))
  };
}

function auriga() {
  // Sterile upper gallery, descending in a sawtooth to the flooded tier.
  // The inspection islands leave a winding dry route between the tanks.
  const lenses=[[180,245],[333,245],[493,115],[651,273],[790,134],
    [960,212],[1115,123],[1274,282],[1410,224],[1740,245]];
  return {
    landmarks:[
      block('shadow','plinth',942,27,1884,54),
      block('deck','kiosk',282,429,139,145),
      block('rack','turbine',514,447,152,128),
      block('specimens','turbine',888,437,269,158),
      block('console','kiosk',1190,454,137,124),
      block('serum','stacks',1532,442,194,149),
      block('tank','kiosk',749,279,63,60),
      block('pool','plinth',1190,899,218,101),
      block('deep','plinth',634,927,196,92),
      block('pass','gate',144,431,105,46),
      block('bolt','stacks',60,431,59,131),
      block('case','turbine',1613,672,97,145),
      block('freezer','stacks',301,924,202,99),
      block('bench','kiosk',1469,916,161,101),
      block('spill','plinth',254,643,164,119),
      block('tube','kiosk',1692,408,54,143)
    ],
    paths:[
      path('lenses',61,...lenses),
      path('clean',88,[144,562],[653,562],[720,629],[997,629],[1064,562],[1740,562]),
      path('flow',66,[180,245],[144,281],[144,742],[214,812],[1740,812],[1740,245]),
      path('door',58,[333,245],[394,306],[394,562],[394,701],[283,812]),
      path('tanks',49,[651,273],[651,562],[778,689],[778,812]),
      path('ward',54,[960,212],[1062,314],[1062,562],[958,666],[958,812]),
      path('walk',61,[1410,224],[1360,274],[1360,562],[1471,673],[1471,812]),
      path('pond',52,[144,740],[364,740],[510,594],[653,594]),
      path('decon',86,[820,629],[820,1040]),
      path('hatch',72,[214,812],[109,917],[109,1040],[1740,1040],[1740,812]),
      path('lab',56,[394,701],[820,701],[958,701],[1471,701]),
      path('sterile',44,[457,812],[457,1040]),
      path('filter',51,[993,812],[993,1040]),
      path('slides',43,[1344,812],[1344,1040]),
      path('vapour',51,[1613,812],[1613,1040])
    ],
    sites:[site('A',180,245,'Poste de quarantaine','Quarantine station'),site('B',1740,1040,'Puisard des analyses','Analysis sump')],
    flow:run(...STREET_ROUTES[LAB].slice(3),...lenses.slice(2,7))
  };
}

function outpost() {
  // The tracked route hugs the wind-scoured rock, while flags mark a
  // footpath through the antenna field and a lower cut across the drifts.
  const ridge=[[180,245],[342,204],[486,252],[598,188],[766,216],[960,212],
    [1134,143],[1299,206],[1437,280],[1596,232],[1740,245]];
  return {
    landmarks:[
      block('ridge','plinth',956,51,1912,102),
      block('shed','stacks',232,411,157,138),
      block('mast','stacks',534,443,147,141),
      block('main','stacks',847,454,288,139),
      block('heat','turbine',1176,425,138,169),
      block('lab','stacks',1488,440,206,140),
      block('dish','turbine',673,288,62,81),
      block('ice','plinth',954,290,143,51),
      block('dog','kiosk',246,628,144,106),
      block('fuel','kiosk',1631,669,105,149),
      block('cat','kiosk',538,921,201,101),
      block('rift','plinth',1237,920,246,101),
      block('stores','kiosk',1511,920,94,93),
      block('pass','gate',1740,433,107,48),
      block('wind','stacks',1643,433,83,142),
      block('post','stacks',1836,433,81,142)
    ],
    paths:[
      path('ridge',64,...ridge),
      path('run',79,[180,245],[96,346],[109,574],[87,767],[178,950],[313,1040],[1740,1040],[1740,812]),
      path('rope',61,[342,204],[392,310],[393,494],[360,583],[368,736],[283,812]),
      path('flags',68,[109,552],[328,533],[433,559],[627,545],[788,587],[1060,553],[1224,586],[1411,542],[1740,564]),
      path('trail',50,[598,188],[610,314],[657,412],[627,545],[646,679],[820,760]),
      path('beacon',56,[1134,143],[1066,243],[1048,447],[1060,553],[1000,705],[820,760]),
      path('supply',64,[1299,206],[1334,328],[1317,498],[1224,586],[1193,698],[1298,812]),
      path('hangar',61,[1740,245],[1740,812]),
      path('bridge',71,[87,767],[270,740],[484,811],[728,801],[820,760],[983,813],[1740,812]),
      path('base',78,[820,564],[820,760],[874,827],[879,1040]),
      path('diesel',53,[1411,542],[1520,623],[1527,756],[1421,812],[1421,1040]),
      path('tunnel',56,[1740,812],[1650,891],[1650,1040]),
      path('clinic',51,[983,813],[1040,873],[1052,1040]),
      path('sleigh',49,[728,801],[714,975],[630,1040]),
      path('southern',52,[283,812],[327,899],[313,1040]),
      path('mess',41,[368,736],[527,710],[646,679])
    ],
    sites:[site('A',180,245,'Mât du col','Ridge mast'),site('B',1740,1040,'Réserve de secours','Emergency store')],
    flow:run(...STREET_ROUTES[CAMP].slice(3),ridge[2],ridge[4],ridge[5],ridge[7],ridge[9])
  };
}

const circle=2*Math.PI;
const black='#090e17', night='#111723', gray='#78818b', ivory='#e0dbce', white='#f7fbff';
const sun='#ffce62', amber='#fb8b2f', red='#f74635', ice='#77deff', green='#71ecac';
const rust='#804636', char='#210e14', iron='#494b4e', lead='#ffad39', glass='#57ecd6';

// Rendering helpers use local units relative to the centre of a footprint.
function dice(n) {
  let s=n|0;
  return ()=>((s=Math.imul(s,1664525)+1013904223|0)>>>0)/4294967296;
}

function box(c,x,y,w,h,tint) {
  c.fillStyle=tint;
  c.fillRect(Math.floor(x),Math.floor(y),Math.ceil(w),Math.ceil(h));
}

function plate(c,x,y,w,h,body,edge,shadow=black) {
  box(c,x,y,w,h,shadow);
  box(c,x,y,w-2,h-2,body);
  box(c,x,y,w-2,2,edge);
  box(c,x,y,2,h-2,edge);
}

function finish(c,tint,edge,width) {
  if(tint){ c.fillStyle=tint;c.fill(); }
  if(edge){ c.strokeStyle=edge;c.lineWidth=width;c.stroke(); }
}

function polygon(c,points,tint,edge,width=2) {
  c.beginPath();
  for(const [x,y] of points) c.lineTo(x,y);
  c.closePath();
  finish(c,tint,edge,width);
}

function trace(c,points,tint,width=2) {
  c.beginPath();
  for(const [x,y] of points) c.lineTo(x,y);
  finish(c,null,tint,width);
}

function bevel(c,x,y,w,h,k,tint,edge,width=2) {
  polygon(c,[[x+k,y],[x+w-k,y],[x+w,y+k],[x+w,y+h-k],[x+w-k,y+h],
    [x+k,y+h],[x,y+h-k],[x,y+k]],tint,edge,width);
}

function oval(c,x,y,r,h,fill,edge,width=2) {
  c.beginPath();c.ellipse(x,y,r,h,0,0,circle);
  finish(c,fill,edge,width);
}

function bloom(c,x,y,r,tint) {
  const sh=c.createRadialGradient(x,y,0,x,y,r);
  sh.addColorStop(0,tint);
  sh.addColorStop(1,tint.slice(0,7)+'00');
  box(c,x-r,y-r,2*r,2*r,sh);
}

function wash(c,x,y,w,h,colors) {
  const g=c.createLinearGradient(x,y,x,y+h);
  colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));
  box(c,x,y,w,h,g);
}

function bulb(c,x,y,color,size=5) {
  bloom(c,x,y,size*6,color+'70');
  box(c,x-size,y-size,size*2,size*2,color);
  box(c,x-size*.5,y-size*.5,size,size,white);
}

function stencil(c,x,y,text,size,color) {
  const marks={
    0:'111101101101111',1:'010110010010111',2:'111001111100111',3:'111001111001111',
    4:'101101111001001',5:'111100111001111',6:'111100111101111',7:'111001001001001',
    8:'111101111101111',9:'111101111001111', H:'101101111101101', A:'010101111101101',
    B:'110101110101110', L:'100100100100111', V:'101101101101010'
  };
  let u=x-(text.length*4-1)*size/2;
  for(const ch of text) {
    for(let i=0;i<15;i++) if(marks[ch][i]==='1') box(c,u+i%3*size,y+Math.floor(i/3)*size,size,size,color);
    u+=4*size;
  }
}

function caution(c,x,y,w,paint=sun) {
  plate(c,x,y,w,12,paint,ivory);
  for(let i=0;i<w-14;i+=14)
    polygon(c,[[x+i,y+10],[x+i+6,y+1],[x+i+13,y+1],[x+i+7,y+10]],black);
}

function grille(c,x,y,w,h,n,shine=gray,dark=night) {
  plate(c,x,y,w,h,dark,shine);
  for(let i=1;i<=n;i++) {
    const v=y+h*i/(n+1);
    box(c,x+3,v,w-6,3,black);
    box(c,x+4,v-1,w-8,1,shine);
  }
}

function reflections(c,x,y,w,h,rand,color) {
  for(let i=0;i<w*h/74;i++) {
    const u=rand()*w,v=rand()*h;
    box(c,x+u,y+v,Math.min(w-u,4+rand()*22),i%4?1:2,i%5?color+'63':white+'7a');
  }
}

function strata(c,x,y,w,h,cell,colors,rand) {
  const dh=Math.round(cell*.56);
  box(c,x,y,w,h,colors[0]);
  for(let row=0;row*dh<h;row++) for(let i=-cell*.5*(row%2);i<w;i+=cell) {
    const left=Math.max(i,0),bw=Math.min(w,i+cell)-left-1,bh=Math.min(dh,h-row*dh)-1;
    if(bw<3||bh<3) continue;
    const u=x+left,v=y+row*dh;
    box(c,u,v,bw,bh,colors[1+Math.floor(rand()*(colors.length-1))]);
    box(c,u,v,bw,2,'#dcd1be22');
    box(c,u,v+bh-2,bw,2,'#14051539');
    if(rand()<.24) box(c,u+rand()*bw*.5,v+rand()*bh,bw*.36,2,'#1c102048');
  }
}

const shale=['#140d15','#39282a','#30191a','#2e1d1e','#472324','#392126'];
const firebrick=['#220f13','#593233','#5c3025','#774131','#6c4033','#4f2c26'];

function rockField(c,w,h,rand) {
  box(c,0,0,w,h,'#233243');
  for(let j=0;j<950;j++) {
    const x=rand()*w,y=rand()*h;
    bloom(c,x,y,rand()*112+32,j%3?'#131a27b3':'#58627a73');
    for(let p=0;p<14;p++) {
      const u=x+rand()*112-56,v=y+rand()*57-29,b=rand()*12+2;
      polygon(c,[[u-b,v+1],[u-4,v-b*.5],[u+b,v],[u,v+b*.52]],'#0c162968');
      box(c,u-b*.51,v-b*.39,b*.79,1.5,'#7588996b');
    }
  }
}

function concrete(c,w,h,rand) {
  box(c,0,0,w,h,'#131822');
  for(let x=0;x<w;x+=78) for(let y=0;y<h;y+=83) {
    box(c,x+1,y+1,76,81,rand()<.5?'#202934':'#222c35');
    box(c,x+1,y+2,74,1,'#85838238');
    if(rand()<.2) reflections(c,x+7,y+22,61,24,rand,'#324153');
  }
  for(let i=0;i<155;i++) {
    const u=w*rand(),v=h*rand();
    bloom(c,u,v,78+65*rand(),i%2?'#11121bbb':'#293e549a');
    oval(c,u,v,19+58*rand(),4+rand()*15,'#1020388d','#4371954a');
  }
}

function industrial(c,w,h,rand) {
  strata(c,0,0,w,h,46,shale,rand);
  for(let j=0;j<140;j++) {
    const x=w*rand(),y=h*rand();
    bloom(c,x,y,100+rand()*75,j%2?'#a8371535':'#13060d86');
    for(let k=0;k<8;k++) box(c,x+rand()*83,y+rand()*62,rand()*21,2,'#f9582251');
  }
}

function modules(c,w,h,rand) {
  box(c,0,0,w,h,'#15141c');
  for(let j=0;j<h;j+=88) for(let i=0;i<w;i+=96) {
    const light=i<960;
    const hue=light?'#71767b':'#513539', edge=light?'#a9aca5':'#a94e41';
    bevel(c,i+3,j+3,90,82,13,hue,black);
    bevel(c,i+9,j+9,78,70,12,null,edge);
    for(const x of [i+19,i+73]) box(c,x,j+16,4,4,black);
    if(rand()<.36) grille(c,i+19,j+40,57,27,3,edge,light?'#434650':'#382128');
    else box(c,i+18,j+61,23,3,light?'#f0e2c34d':'#e46f4c60');
  }
}

function poolDeck(c,w,h,rand) {
  box(c,0,0,w,h,'#08151e');
  for(let y=0;y<h;y+=73) for(let x=0;x<w;x+=111) {
    const base=rand()<.48?'#14353c':'#18313b';
    plate(c,x,y,111,73,base,'#395958');
    for(const u of [x+6,x+101]) for(const v of [y+8,y+62]) box(c,u,v,3,3,black);
    if(rand()<.7) {
      const r=rand()*23;
      oval(c,x+54,y+33,18+r,5+r*.5,'#103b48','#44838868');
      reflections(c,x+28,y+28,44,12,rand,'#60a8aa');
    }
  }
  for(let k=0;k<82;k++) bloom(c,rand()*w,rand()*h,86+rand()*70,k%2?'#008c9373':'#03111791');
}

function glacier(c,w,h,rand) {
  wash(c,0,0,w,h,['#6f90ae','#9ab5d3','#617faf']);
  for(let i=0;i<420;i++) {
    const x=rand()*w,y=rand()*h;
    bloom(c,x,y,50+rand()*182,i%2?'#ebffff87':'#27406470');
    for(let j=0;j<30;j++) {
      const u=x+rand()*131-66,v=y+rand()*45-23;
      box(c,u,v,3+rand()*22,j%6?2:4,j%3?'#dff9ff5b':'#2e51793b');
    }
  }
  for(let j=0;j<61;j++) {
    const x=rand()*w,y=rand()*h;
    trace(c,[[x,y],[x+56,y+14],[x+73,y+31],[x+128,y+38]],'#627ca018',20);
  }
}

function rift(c,b,world,rand) {
  const {w,h,x,y}=b;
  c.save();
  c.translate(x-w/2,y-h/2);c.beginPath();c.rect(0,0,w,h);c.clip();
  if(world===COLONY||world===HOSPITAL||world===CAMP) {
    const snow=world===CAMP,town=world===HOSPITAL;
    wash(c,0,0,w,h,snow?['#a8defa','#34517c']:['#111722','#395174']);
    for(let i=0;i<w;i+=12) {
      const depth=rand()*.5*h, shade=snow?'#223c62':town?'#121b2c':'#0a1422';
      if(town) {
        box(c,i,h*.26+depth,21,h,shade);
        if(rand()<.64) box(c,i+5,h*.28+depth,4,4,rand()<.6?sun:ice);
      } else {
        const col=h*.79-depth;
        polygon(c,[[i-12,h],[i+3,col],[i+14,col+12],[i+27,h]],shade);
        polygon(c,[[i-8,h],[i+3,col],[i+8,col+6],[i+4,h]],snow?'#74b9dd':'#26354c');
        if(snow) box(c,i,col-2,10,5,white);
      }
    }
  } else if(world===STATION) {
    wash(c,0,0,w,h,['#090815','#22111b','#120e18']);
    for(let i=0;i<h*w/172;i++) box(c,rand()*w,rand()*h,2,2,i%3?ivory:red);
    if(b.id==='belt'||b.id==='hub') {
      for(let x=0;x<w;x+=23) {
        plate(c,x+2,7,18,h-14,'#291d25','#724348');
        box(c,x+4,10,3,h-18,black);
      }
    }
  } else if(world===LAB) {
    wash(c,0,0,w,h,['#06131e','#084857','#33a49e']);
    reflections(c,0,0,w,h,rand,glass);
    for(let i=24;i<w;i+=41) {
      for(let j=0;j<13;j++) box(c,i+Math.sin(j)*4,h*.3+j*3,rand()*15,2,'#9bffef8a');
    }
  } else {
    wash(c,0,0,w,h,['#391318','#cc3718','#ff881e','#ffd475']);
    for(let j=0;j<h*w/71;j++) box(c,w*rand(),h*rand(),3+rand()*25,2,j%2?'#ffcd607c':'#ff421c86');
    for(let i=0;i<w;i+=18) {
      const depth=rand()*h*.44;
      plate(c,i,0,18,depth,'#3f2326','#7f523e',char);
      box(c,i,depth,16,2,lead);
    }
  }
  if(world!==CAMP) {
    const edge=world===LAB?glass:world===MILL?lead:gray;
    for(const y of [0,h-8]) {
      plate(c,0,y,w,9,night,edge);
      for(let i=4;i<w;i+=19) box(c,i,y+2,3,4,edge);
    }
    for(const x of [0,w-5]) box(c,x,0,6,h,black);
  }
  c.restore();
}

const surfaces={
  [COLONY]:[rockField,black,'#738e98','#1b2b3b','#435b6c'],
  [HOSPITAL]:[concrete,'#060d16','#848580','#282e38','#303f4b'],
  [MILL]:[industrial,char,'#813925','#21181c','#684136'],
  [STATION]:[modules,'#12101a','#cab39a','#25212c','#827472'],
  [LAB]:[poolDeck,'#051013','#508a86','#102c33','#39605f'],
  [CAMP]:[glacier,'#557398','#748daf','#b5cede','#d7ecf7']
};

function marking(c,x,r,world,rand) {
  if(world===COLONY) {
    for(const v of [4-r,r-7]) box(c,x-11,v,18,4,'#c7af68');
    box(c,x-12,-r,2,r*2,'#121b27');
    box(c,x-10,-r,2,r*2,'#94aec4');
    for(let i=11-r;i<r-14;i+=6) box(c,x-7,i,14,3,'#2b3843');
  } else if(world===HOSPITAL) {
    for(const v of [3-r,r-5]) box(c,x-14,v,28,2,'#d9d3be99');
    if(x%56===14) box(c,x-12,-1,25,3,'#deddb59a');
    if(rand()<.4) box(c,x-11,(rand()-.5)*r,24,2,'#bfd9f11e');
  } else if(world===MILL) {
    for(let i=-11;i<10;i+=6) box(c,x+i,7-r,3,r*2-14,'#201015');
    for(let i=11-r;i<r-9;i+=9) box(c,x-12,i,24,2,'#c67043');
    for(const v of [2-r,r-6]) {
      box(c,x-12,v,24,5,'#402222');box(c,x-10,v,6,3,'#f78a49');
    }
  } else if(world===STATION) {
    box(c,x-16,-r,2,r*2,'#282125');
    box(c,x-14,-r,1,r*2,'#efe5dc');
    for(const v of [3-r,r-7]) box(c,x-16,v,32,5,'#302d39');
    for(const v of [4-r,r-6]) box(c,x-11,v,21,3,ivory);
    if(rand()<.48) box(c,x-10,-3,19,4,'#42333769');
  } else if(world===LAB) {
    box(c,x-14,-r,28,r*2,'#12474638');
    for(const v of [1-r,r-4]) {
      box(c,x-14,v,28,4,'#142d33');
      box(c,x-11,v+1,22,2,'#91dfdb');
    }
    if(x%56===14) {
      box(c,x,-r,2,r*2,'#163c44');
      box(c,x+2,-r,1,r*2,'#bdebd08d');
    }
  } else {
    for(const v of [-r*.48,r*.48]) {
      box(c,x-10,v,20,7,'#a2bbcc');
      for(let i=-6;i<10;i+=6) box(c,x+i,v,3,6,'#7899b8');
      box(c,x-10,v+7,20,2,white);
    }
    if(rand()<.55) box(c,x-4,-4+rand()*8,8,4,'#95acc2');
  }
}

function paths(c,layout,world,rand) {
  const [,edge,rim,dark,fill]=surfaces[world];
  c.lineCap=c.lineJoin='round';
  for(const [color,padding] of [[edge,13],[rim,9],[dark,4],[fill,-4]])
    for(const lane of layout.paths) trace(c,lane.points,color,lane.width+padding);
  const gap=world===CAMP?20:world===STATION?32:world===MILL||world===COLONY?24:28;
  // Keep the crossing free of rivets wherever a branch meets the road.
  const spans=[];
  for(const {points,width} of layout.paths) for(let i=1;i<points.length;i++) {
    const [x,y]=points[i-1],[u,v]=points[i],len=Math.hypot(u-x,v-y);
    if(len>0) spans.push({x,y,len,width,dx:(u-x)/len,dy:(v-y)/len});
  }
  for(const seg of spans) {
    const {x,y,len,width,dx,dy}=seg;
    c.save();c.translate(x,y);c.rotate(Math.atan2(dy,dx));
    c.beginPath();c.rect(0,3-width/2,len,width-6);c.clip();
    for(let p=gap/2;p<len;p+=gap) {
      const tx=x+dx*p,ty=y+dy*p;
      if(spans.some(s=>{
        if(s===seg) return false;
        const u=tx-s.x,v=ty-s.y,q=Math.max(0,Math.min(s.len,u*s.dx+v*s.dy));
        return (u-q*s.dx)**2+(v-q*s.dy)**2<(s.width*.5+gap*.36)**2;
      })) continue;
      marking(c,p,width/2-4,world,rand);
    }
    c.restore();
  }
}

function arrival(c,world) {
  c.save();c.translate(820,760);
  if(world===HOSPITAL) {
    c.scale(1,.7);
    oval(c,0,0,150,150,'#202e39',black,9);
    oval(c,0,0,141,141,null,'#d3b04d',6);
    oval(c,0,0,105,105,null,ivory,4);
    stencil(c,0,-55,'H',22,ivory);
    for(let i=0;i<16;i++) {
      box(c,-4,-153,8,13,black);
      bulb(c,0,-148,i%4?sun:red,4);
      c.rotate(circle/16);
    }
    c.restore();c.save();
    for(const x of [445,1420]) for(let i=0;i<6;i++) box(c,x-30,649+i*12,60,7,'#d9dccf95');
  } else if(world===COLONY) {
    bevel(c,-140,-82,280,164,45,'#2b3f53',black,8);
    bevel(c,-130,-72,260,144,36,null,sun,3);
    stencil(c,0,-25,'426',10,'#b6beba');
    for(const s of [-1,1]) {
      caution(c,-76,s*54-6,152,'#dbad54');
      for(let i=-1;i<=1;i++) plate(c,104*s-11,i*20-7,22,14,'#162334',gray);
    }
  } else if(world===MILL) {
    c.scale(1,.67);
    oval(c,0,0,145,145,'#3f211c',char,11);
    for(const r of [142,117,107,74]) oval(c,0,0,r,r,null,'#ba6e3c',4);
    for(let j=0;j<24;j++) {
      box(c,-5,119,10,18,char);
      box(c,-3,125,6,7,lead);
      trace(c,[[0,78],[0,105]],char,4);
      c.rotate(circle/24);
    }
    oval(c,0,0,70,70,'#ad2c14',char,4);
    bloom(c,0,0,110,'#ffb22ace');
    for(let i=-5;i<=5;i++) {
      const r=Math.sqrt(69**2-(i*12)**2);
      plate(c,i*12-4,-r,8,r*2,'#582b1a','#db8446',char);
    }
    for(const y of [-27,22]) plate(c,-69,y,138,10,'#642f1b','#9c6347');
  } else if(world===STATION) {
    for(const side of [-1,1]) {
      const u=side<0?-134:3;
      bevel(c,u,-78,131,156,15,side<0?'#ada593':'#743b35',black,5);
      bevel(c,u+9,-68,113,136,9,null,side<0?white:'#ef8d5f',3);
      stencil(c,u+65,-25,side<0?'A':'B',10,side<0?'#3d4050':'#ffbc93');
      for(const v of [-59,48]) box(c,u+23,v,82,12,'#24151d');
      for(const v of [-56,51]) box(c,u+32,v,62,5,side<0?ice:red);
    }
  } else if(world===LAB) {
    for(const s of [-1,1]) oval(c,89*s,0,74,71,'#14303b',black,6);
    box(c,-90,-71,180,142,'#14303b');
    for(const s of [-1,1]) {
      box(c,-94,65*s,188,2,glass);
      oval(c,93*s,0,60,59,'#238c86',glass,2);
      for(let i=0;i<8;i++) box(c,93*s-29,-34+i*9,58,5,'#193b48');
    }
    stencil(c,0,-14,'08',6,'#b3dccb');
  } else {
    oval(c,0,0,135,81,'#d3eaf5','#8ba8c7',6);
    for(let i=0;i<38;i++) {
      const a=i/38*circle,x=118*Math.cos(a),y=66*Math.sin(a);
      box(c,x-3,y-2,7,4,'#7595b8');
    }
    box(c,-43,-35,86,68,'#b7d2e7');stencil(c,0,-25,'31',10,'#4e6f93');
    for(const [x,y] of [[-144,-48],[144,-48],[-144,55],[144,55]]) {
      box(c,x-2,y-35,4,38,'#4a4250');
      polygon(c,[[x,y-38],[x+25,y-33],[x+4,y-22]],'#c73728');
    }
  }
  c.restore();
}

function terrain(world) {
  return (c,d,layout)=>{
    const rand=dice(666);
    c.save();
    surfaces[world][0](c,d.worldW,d.worldH,rand);
    c.translate(0,FOOT);
    for(const b of layout.landmarks) {
      if(b.kind==='plinth'&&!b.id.startsWith('outer-')) rift(c,b,world,rand);
      else bloom(c,b.x,b.y,Math.min(230,b.w+48),world===CAMP?'#395d91aa':'#03070ff8');
    }
    paths(c,layout,world,rand);
    arrival(c,world);
    for(let i=0;i<12600;i++)
      box(c,rand()*d.worldW,rand()*d.worldH-FOOT,3+rand()*8,2,i%2?'#0c001322':'#fff9ec13');
    c.restore();
  };
}

// LV-426. Low trapezoidal pressure cabins are set against the much taller
// drum units. Painted seams, wind screens and a sheltered antenna platform.
const steel='#566878', zinc='#9daeb1', ocean='#243749';

function drum(c,x,y,w,h,body,edge,shadow=black) {
  const lip=Math.min(11,w*.16);
  oval(c,x,y,w/2,lip,body,shadow,3);
  box(c,x-w/2,y-h,w,h,body);
  box(c,x-w*.4,y-h,w*.13,h,edge);
  box(c,x+w*.16,y-h,w*.29,h,'#03091254');
  for(const s of [-1,1]) box(c,x+s*w/2-1,y-h,3,h,shadow);
  oval(c,x,y-h,w/2,lip,shadow,edge,3);
}

function antenna(c,x,y,h,light) {
  plate(c,x-4,y-h,8,h,iron,ivory);
  for(let i=0;i<3;i++) plate(c,x-8-i*4,y-h+11+i*14,16+i*8,5,gray,ivory);
  bulb(c,x,y-h,light,4);
}

function rotor(c,x,y,r) {
  c.save();c.translate(x,y);
  oval(c,0,0,r,r,'#0e1926',black,5);
  oval(c,0,0,r-4,r-4,null,zinc,3);
  for(let i=0;i<10;i++) {
    polygon(c,[[0,0],[r*.75,-r*.36],[r*.81,-r*.1],[r*.6,r*.19]],'#405766',night);
    box(c,r-7,-3,4,4,sun);
    c.rotate(circle/10);
  }
  oval(c,0,0,r*.3,r*.3,'#33485e',zinc,3);
  oval(c,0,0,r*.13,r*.13,black);
  c.restore();
}

function container(c,x,y,w,h,tint,edge) {
  plate(c,x,y-h,w,h,tint,edge);
  for(let u=x+9;u<x+w-7;u+=10) {
    box(c,u,y-h+5,4,h-11,'#08101a74');
    box(c,u+4,y-h+5,2,h-11,edge);
  }
  for(const s of [x+5,x+w-14]) plate(c,s,y-h,10,h,iron,edge);
  for(const v of [y-h,y-9]) plate(c,x-3,v,w+6,10,iron,edge);
  box(c,x+w*.5-10,y-h*.51,20,10,black);
  box(c,x+w*.5-8,y-h*.51+2,16,3,ivory);
}

function colonyArt(c,b) {
  const r=b.w/2;
  if(b.id==='pass') {
    for(const s of [-1,1]) {
      bevel(c,s*(r-8)-9,-79,18,79,6,steel,black,4);
      bulb(c,s*(r-8),-61,b.opened?green:amber);
    }
    if(!b.opened) {
      bevel(c,-r+11,-67,b.w-22,65,11,ocean,black,4);
      grille(c,-32,-53,64,26,3);
      caution(c,-r+13,-24,b.w-26);
      plate(c,-5,-65,11,62,steel,ivory);
    }
  } else if(b.id==='crawler') {
    for(const x of [-84,-35,31,80]) {
      oval(c,x,-25,24,24,black,iron,4);
      oval(c,x,-25,12,12,gray,black);
    }
    polygon(c,[[-115,-35],[-112,-69],[-70,-103],[55,-103],[109,-75],[114,-36]],steel,black,6);
    plate(c,-55,-119,119,22,ocean,zinc);
    polygon(c,[[-104,-68],[-68,-98],[-44,-98],[-55,-68]],'#204263',zinc);
    box(c,-84,-77,23,4,ice);
    grille(c,28,-85,63,38,5);
    plate(c,-32,-96,45,57,iron,zinc);
    stencil(c,-10,-80,'04',4,ivory);
    for(const x of [-102,96]) bulb(c,x,-51,x<0?sun:red);
  } else if(['tower','exhaust','drill'].includes(b.id)) {
    const h=b.id==='tower'?209:b.id==='exhaust'?173:142;
    for(const s of [-1,1]) {
      const x=s*(r-28);
      drum(c,x,-11,48,h-18,steel,zinc);
      for(const u of [17-h,52-h,-51]) plate(c,x-27,u,54,10,ocean,zinc);
      for(let i=-1;i<=1;i++) box(c,x+i*11-3,28-h,6,16,ice);
    }
    bevel(c,12-r,-h+62,b.w-24,h-64,11,'#3b5365',black,5);
    const radius=Math.min(56,r*.48);
    rotor(c,0,-radius-24,radius);
    caution(c,16-r,-16,b.w-32);
    if(b.id==='tower') {
      plate(c,-r+13,-h-8,b.w-26,33,ocean,zinc);
      grille(c,-r+20,-h-5,b.w-40,25,3);
      for(const s of [-1,1]) bulb(c,s*(r-13),-h,red);
    }
  } else if(b.id==='control'||b.id==='habitat'||b.id==='west') {
    const primary=b.id==='control',h=primary?161:120;
    const trim=primary?'#809499':'#566271';
    const panels=primary?7:5, width=(b.w-67)/panels;
    if(primary) {
      antenna(c,-79,-h,86,red);antenna(c,93,-h,65,sun);
      bevel(c,-62,-h-40,124,44,12,steel,black,5);
      grille(c,-52,-h-32,104,23,3);
    }
    polygon(c,[[-r,0],[25-r,-h],[r-25,-h],[r,0]],ocean,black,5);
    for(const s of [-1,1]) {
      const path=[[s*(r-35),-h+6],[s*(r-15),-11]];
      trace(c,path,black,31);trace(c,path,trim,23);trace(c,path,'#475461',12);
      plate(c,s*(r-16)-18,-26,36,22,ocean,zinc);
      bulb(c,s*(r-28),-h+12,primary?sun:ice,4);
    }
    plate(c,15-r,-h,b.w-30,15,steel,zinc);
    for(let i=0;i<panels;i++) {
      const x=34-r+i*width,y=23-h,k=primary?38:29;
      polygon(c,[[x,y],[x+width-4,y],[x+width-7,y+k],[x+2,y+k]],'#17344b',black,4);
      box(c,x+3,y+3,width-11,7,i%3?ice:'#a1beb2');
      box(c,x+4,y+12,4,k-17,'#5795ac');
      box(c,x+6,y+k-6,width-15,4,i%2?sun:gray);
    }
    plate(c,24-r,-h+68,b.w-48,11,steel,zinc);
    if(primary) {
      for(const s of [-1,1]) {
        grille(c,s*83-31,-70,62,47,5,zinc);
        caution(c,s*85-33,-20,66);
      }
      bevel(c,-47,-76,94,76,15,'#566370',black,5);
      for(const s of [-1,1]) plate(c,s*18-15,-61,30,58,ocean,zinc);
      stencil(c,0,-51,'426',4,sun);
      for(let j=0;j<3;j++) plate(c,-36-j*6,-15+j*6,72+j*12,7,steel,zinc);
    } else grille(c,38-r,-39,b.w-76,32,4);
    bloom(c,0,-h+36,r*.79,'#55ccff3d');
  } else if(b.id==='crate'||b.id==='roof') {
    container(c,3-r,-4,b.w-6,75,b.id==='crate'?'#9e7148':ocean,zinc);
  } else {
    bevel(c,3-r,-149,b.w-6,148,13,'#364755',black,5);
    grille(c,10-r,-132,b.w-20,59,7);
    caution(c,7-r,-52,b.w-14);
    plate(c,9-r,-28,b.w-18,20,steel,zinc);
    antenna(c,0,-145,63,b.id==='locks'?red:ice);
  }
}

// Gunnison. Wet masonry, a glazed emergency canopy, ambulance markings,
// the roof beacon and lit wards distinguish this block from the stations.
const brick=['#281e27','#583435','#633b3c','#733e3f','#673b39','#74453c'];
function pulseCross(c,x,y,r,shade) {
  box(c,x-r,y-r*.29,2*r,.58*r,shade);
  box(c,x-r*.29,y-r,r*.58,2*r,shade);
}

function van(c,b) {
  const r=b.w/2;
  for(const s of [-1,1]) {
    oval(c,s*r*.61,-20,17,17,black,iron,4);
    oval(c,s*r*.61,-20,8,8,gray);
  }
  bevel(c,2-r,-101,b.w-4,75,8,ivory,black,5);
  plate(c,7-r,-93,b.w-14,31,'#193247',gray);
  for(let u=14-r;u<r-22;u+=30) {
    box(c,u,-87,19,3,'#67acdc');
    box(c,u+21,-92,5,30,ivory);
  }
  box(c,5-r,-53,b.w-10,10,'#bb3430');
  box(c,0,-70,35,37,ivory);
  pulseCross(c,17,-52,14,'#115c54');
  for(const s of [-1,1]) {
    plate(c,s*(r-16)-8,-44,16,10,s===1?red:sun,white);
    plate(c,s*18-16,-112,32,12,s===1?red:'#447bf1',white);
  }
  bulb(c,-19,-107,'#5188ff',6);bulb(c,20,-107,red,6);
}

function spruce(c,x,y,w,h,rand) {
  box(c,x-6,y-h*.72,12,h*.72,'#30252d');
  for(let j=0;j<5;j++) {
    const span=w*(.5-j*.06),v=y-14-j*h*.16;
    polygon(c,[[x-span,v],[x,v-h*.34],[x+span,v],[x,v-7]],j%2?'#15332f':'#1c4139',night);
    for(let k=0;k<8;k++) {
      const u=(rand()-.5)*span*1.6;
      box(c,x+u,v-4-rand()*12,6,3,'#397564');
    }
  }
}

function hospitalArt(c,b) {
  const r=b.w*.5,rand=dice(b.x+b.y);
  if(b.id==='pass') {
    for(const s of [-1,1]) {
      plate(c,s*(r-6)-7,-72,14,72,gray,ivory);
      bulb(c,s*(r-6),-65,b.opened?green:red,5);
      if(!b.opened) {
        const x=s<0?11-r:0;
        plate(c,x,-65,r-11,64,'#ac3a34',ivory);
        plate(c,x+10,-54,18,24,'#163548',gray);
        box(c,x+4,-28,r-22,5,ivory);
      }
    }
  } else if(b.id==='truck'||b.id==='van') van(c,b);
  else if(b.kind==='planter') {
    if(b.id==='grove') {
      for(const x of [-42,37]) spruce(c,x,-23,54,82,rand);
      spruce(c,0,-11,74,114,rand);
    } else spruce(c,0,-4,60,159,rand);
  } else if(b.kind==='turbine') {
    plate(c,-r,-75,b.w,75,gray,zinc);
    grille(c,9-r,-55,b.w-18,41,5);
    for(const s of [-1,1]) {
      const x=r*s*.45;
      drum(c,x,-69,b.w*.38,b.id==='boiler'?40:57,iron,gray);
      for(let i=0;i<3;i++) box(c,x-11+i*8,-90,4,16,black);
    }
  } else {
    const trauma=b.id==='trauma';
    const floors=trauma?4:b.id==='pharmacy'?2:3;
    const h=32+floors*39;
    const columns=Math.max(2,Math.floor((b.w-16)/32));
    const gap=(b.w-18)/columns;
    strata(c,-r,-h,b.w,h,13,brick,rand);
    plate(c,6-r,-h-11,b.w-12,16,iron,zinc);
    if(trauma||b.id==='stair') antenna(c,16-r,-h,64,red);
    for(let j=0;j<floors;j++) {
      const y=-h+14+j*39;
      for(let i=0;i<columns;i++) {
        const u=12-r+i*gap;
        const tint=rand()<.26?'#e1c276':rand()<.58?'#6992ad':'#254360';
        plate(c,u-2,y-2,gap-4,26,tint,'#393036');
        box(c,u,y+1,gap-8,3,tint==='#e1c276'?sun:ice);
        box(c,u+gap*.44-2,y,3,24,night);
        box(c,u-2,y+22,gap-5,3,'#a99690');
        if(rand()<.4) box(c,u,y+6,gap-9,11,'#242f42ad');
      }
      box(c,1-r,y+29,b.w-2,5,'#392b33');
      box(c,1-r,y+29,b.w-2,1,'#926161');
    }
    if(trauma) {
      // The white cross on a green lightbox is the rooftop medical sign.
      plate(c,-42,-h-24,84,h+23,'#425059','#a8b7ae');
      plate(c,-31,-h-12,62,55,'#135a55','#78b8b4');
      pulseCross(c,0,-h+15,20,white);
      bloom(c,0,-h+15,59,'#44e9bea3');
      for(let j=0;j<2;j++) grille(c,-29,46-h+j*39,58,33,4);
      for(const s of [-1,1]) {
        plate(c,s*21-20,-66,40,65,'#8dc6c7',ivory);
        box(c,s*21-15,-16,30,14,iron);
        plate(c,s*90-5,-65,10,61,gray,white);
      }
      polygon(c,[[-116,-49],[-86,-84],[86,-84],[116,-49]],'#245971',black,4);
      for(let i=-4;i<=4;i++) trace(c,[[i*18,-82],[i*24,-50]],'#81a7b3',3);
      plate(c,-117,-54,234,13,'#30687a',ice);
      for(const s of [-1,1]) bulb(c,s*94,-48,s===1?red:'#338dff',5);
    } else {
      plate(c,2-r,-24,b.w-4,24,iron,gray);
      if(b.id==='pharmacy') {
        plate(c,-63,-52,126,37,'#145752',glass);
        pulseCross(c,0,-34,14,white);
      } else {
        for(let i=-r+11;i<r-11;i+=28) box(c,i,-20,19,12,night);
      }
    }
  }
}

// Fiorina. The casting ladle hangs from two linked chains in front of the
// furnace. Curved bricks, pouring troughs and old iron are workshop fittings.
function chain(c,x,y,len,n) {
  const h=len/n;
  for(let i=0;i<n;i++) oval(c,x,y+i*h,i%2?3:6,h*.68,char,i%2?'#b57b5c':'#84543f',3);
}

function flue(c,x,y,w,h,rand) {
  const r=w*.5;
  strata(c,x-r,y-h,w,h,14,firebrick,rand);
  box(c,x-r,y-h,5,h,'#b863393f');
  box(c,x+w*.17,y-h,w*.33,h,'#270c127a');
  for(const v of [10,23,h*.6,h-16]) {
    plate(c,x-r-3,y-h+v,w+6,10,'#4e3030','#a76d47',char);
    for(const s of [-1,1]) box(c,x+s*w*.32-2,y-h+v+4,4,4,black);
  }
  oval(c,x,y-h,r+2,8,'#3b1916','#be7346',4);
  oval(c,x,y-h,r-4,5,amber);
  bloom(c,x,y-h,42,'#ed431286');
}

function molten(c,x,y,r) {
  oval(c,x,y,r,10,char,'#ac5934',3);
  oval(c,x,y-1,r-4,7,amber,lead,2);
  box(c,x-r*.52,y-3,r*.8,4,'#ffec8c');
  bloom(c,x,y-5,r*1.93,'#ff451379');
}

function furnace(c,x,y,w,h) {
  const r=w*.5;
  c.save();c.translate(x,y);
  oval(c,0,-h+r,r,r,char,'#91442b',8);
  box(c,-r,-h+r,w,h-r,char);
  oval(c,0,-h+r,r-9,r-9,'#db340b');
  wash(c,8-r,r-h,w-16,h-r,['#d53912','#ff9017','#ffdb52']);
  for(let j=0;j<13;j++) {
    const theta=Math.PI*(j+1)/14;
    const u=Math.cos(theta),v=Math.sin(theta);
    trace(c,[[r*u,r-h-r*v],[(r+11)*u,r-h-(r+11)*v]],'#592925',7);
  }
  for(const s of [-1,1]) plate(c,s*(r+4)-6,r-h,12,h-r,rust,'#aa6549',char);
  for(let u=14-r;u<r-10;u+=10) {
    const height=h-r+Math.sqrt((r-5)**2-u*u);
    plate(c,u-3,-height,6,height,'#451916','#ce4b1f',char);
  }
  bloom(c,0,-h*.5,r*1.6,'#ff471583');
  c.restore();
}

function leadArt(c,b) {
  const r=b.w/2,rand=dice(b.x);
  if(b.id==='pass') {
    for(const s of [-1,1]) {
      plate(c,s*(r-8)-9,-79,18,79,'#633225','#e68a40',char);
      bulb(c,s*(r-8),-61,b.opened?green:amber);
    }
    if(!b.opened) {
      for(let x=18-r;x<r-13;x+=10) plate(c,x,-72,8,72,'#4a2d24','#a4654e',char);
      for(const y of [-61,-24]) plate(c,9-r,y,b.w-18,11,rust,'#e68a40',char);
      for(const x of [-21,21]) chain(c,x,-69,55,7);
    }
  } else if(b.id==='crucible') {
    for(const s of [-1,1]) {
      flue(c,s*119,-7,48,s===1?202:237,rand);
      plate(c,s*91-17,-186,34,182,'#4f2c2d','#ba5e38',char);
    }
    strata(c,-84,-174,168,173,17,firebrick,rand);
    furnace(c,0,-36,122,126);
    for(let i=0;i<3;i++) plate(c,12-r,-201+i*12,b.w-24,12,i===1?'#38171a':'#5f3325','#b5643f',char);
    for(let x=20-r;x<r-12;x+=17) box(c,x,-196,5,5,lead);
    plate(c,-35,-222,70,44,'#4d2922','#a7634b',char);
    stencil(c,0,-211,'161',4,'#eab66c');
    for(const s of [-1,1]) {
      chain(c,s*54,-171,122,13);
      plate(c,s*58-6,-65,12,23,rust,'#a55635',char);
      bulb(c,s*90,-107,red);
    }
    polygon(c,[[-62,-65],[62,-65],[49,-15],[29,-5],[-29,-5],[-49,-15]],'#6c3325',char,6);
    for(let i=0;i<4;i++) box(c,-48+i*25,-56,8,36,'#371920');
    plate(c,-49,-25,98,8,'#4a3027','#aa6434',char);
    molten(c,0,-66,61);
    for(const s of [-1,1]) plate(c,s*88-23,-26,46,19,'#432326','#a7663d',char);
  } else if(b.id==='bellows'||b.id==='kiln') {
    const h=b.id==='kiln'?115:153;
    strata(c,-r,-h,b.w,h,15,firebrick,rand);
    for(const s of [-1,1]) flue(c,s*(r-20),-4,35,h+23,rand);
    plate(c,7-r,-h,b.w-14,12,'#552824','#a86d42',char);
    furnace(c,0,-19,b.w*.45,h-41);
    plate(c,11-r,-19,b.w-22,18,'#462222','#95512a',char);
    if(b.id==='bellows') {
      for(let u=-47;u<48;u+=24) chain(c,u,-139,122,11);
    }
  } else if(b.id==='chimney'||b.id==='pull') {
    const n=b.id==='chimney'?4:2;
    for(let i=0;i<n;i++) {
      const w=b.w/n;
      flue(c,(i+.5)*w-r,-3,w-7,134+rand()*67,rand);
    }
    grille(c,2-r,-45,b.w-4,42,4,'#b86e4c','#542220');
  } else if(b.id==='moulds'||b.id==='barrel') {
    const n=b.id==='moulds'?4:2;
    for(let i=0;i<n;i++) {
      const w=b.w/n,x=(i+.5)*w-r,h=58+i*14;
      drum(c,x,-6,w-5,h,'#643527','#bd704b',char);
      molten(c,x,-h-9,w*.5);
    }
    plate(c,-r,-36,b.w,13,'#442023','#a3532c',char);
  } else {
    const h=b.id==='drum'?49:122;
    plate(c,2-r,-h,b.w-4,h,'#382021','#a56546',char);
    const radius=Math.min(31,r-5);
    oval(c,0,4-h,radius,radius,'#824324',char,5);
    oval(c,0,4-h,radius*.7,radius*.7,'#40191a','#b17949',4);
    for(const s of [-1,1]) chain(c,s*radius*.82,7-h,h-10,Math.floor(h/10));
    oval(c,0,4-h,7,7,lead,char,3);
  }
}

// Renaissance. A light passenger section meets a red service section at
// the central dock. Use soft corners and inset panels for both generations.
const eggshell='#d7cfbb', linen='#a2988c', warm='#675554', oxblood='#733536';
function modulePanel(c,x,y,w,h,day) {
  bevel(c,x,y,w,h,13,day?eggshell:oxblood,black,5);
  bevel(c,x+6,y+6,w-12,h-12,9,null,day?white:'#d56746',2);
  for(const u of [x+12,x+w-17]) for(const v of [y+13,y+h-17]) {
    box(c,u,v,5,4,night);box(c,u+1,v,2,2,gray);
  }
}

function spool(c,x,y,r,day) {
  c.save();c.translate(x,y);
  oval(c,0,0,r,r,day?linen:rust,black,5);
  oval(c,0,0,r-7,r-7,'#393139',day?ivory:'#b75434',3);
  for(let j=0;j<8;j++) {
    bevel(c,-5,7,10,r-17,4,day?eggshell:'#a5412f',black);
    c.rotate(circle/8);
  }
  oval(c,0,0,r*.34,r*.34,black,day?ivory:red,3);
  stencil(c,0,-7,day?'A':'B',3,ivory);
  c.restore();
}

function freightArt(c,b) {
  const r=b.w/2,day=b.x<960;
  if(b.id==='pass') {
    for(const s of [-1,1]) {
      bevel(c,s*(r-9)-10,-87,20,87,7,eggshell,black,4);
      bulb(c,s*(r-9),-67,b.opened?green:red);
      if(!b.opened) {
        const u=s===-1?17-r:0;
        bevel(c,u,-77,r-17,77,5,s===-1?linen:rust,black,4);
        plate(c,u+8,-65,22,32,night,gray);
        stencil(c,u+19,-57,s===-1?'A':'B',3,ivory);
      }
    }
  } else if(b.id==='dock') {
    modulePanel(c,-r,-200,b.w,199,true);
    bevel(c,5,-199,r-6,197,11,oxblood,'#985049');
    bevel(c,20-r,-169,b.w-40,160,29,warm,black,8);
    bevel(c,30-r,-160,b.w-60,147,24,'#171421',linen,6);
    bevel(c,41-r,-151,b.w-82,131,21,black,oxblood,4);
    for(const s of [-1,1]) {
      plate(c,s*46-6,-136,12,104,iron,gray);
      for(let j=0;j<4;j++) box(c,s*46-3,-130+24*j,6,13,s>0?red:ivory);
      const x=s*84;
      box(c,x-4,-152,8,113,night);
      box(c,x-3,-146,6,99,s>0?red:ice);
      bulb(c,x,-25,s>0?red:ice,4);
    }
    for(let j=0;j<5;j++) plate(c,-38-j*5,-52+9*j,76+j*10,8,iron,j%2?red:gray);
    modulePanel(c,-70,-228,140,51,true);
    stencil(c,-37,-214,'A',4,night);
    stencil(c,37,-214,'B',4,'#973129');
    for(let x=-13;x<=13;x+=12) plate(c,x,-219,7,30,night,warm);
    caution(c,-49,-14,98,'#dc7a3a');
    bloom(c,0,-103,74,'#b2222852');
  } else if(b.id==='reel'||b.id==='pump') {
    modulePanel(c,2-r,-123,b.w-4,121,day);
    for(const s of [-1,1]) {
      const x=s*r*.42;
      spool(c,x,-101,r*.43,day);
      plate(c,x-7,-62,14,49,'#7b3735',amber);
      for(let j=0;j<3;j++) box(c,x-6,-59+j*12,12,4,black);
    }
    plate(c,8-r,-20,b.w-16,16,warm,day?ivory:red);
  } else if(b.id==='cargo'||b.id==='roof'||b.id==='clamp') {
    const tall=b.id==='cargo';
    container(c,3-r,-4,b.w-6,74,day?linen:rust,day?eggshell:'#b66b4b');
    if(tall) container(c,13-r,-78,b.w-26,65,iron,red);
    for(const s of [-1,1]) plate(c,s*r*.5-5,tall?-145:-78,10,tall?140:73,'#963420',amber);
  } else if(b.id==='outer'||b.id==='inner') {
    modulePanel(c,3-r,-150,b.w-6,149,true);
    grille(c,14-r,-123,b.w-28,72,8,gray);
    spool(c,0,-43,r*.65,true);
  } else {
    const h=b.id==='strap'?177:136;
    modulePanel(c,2-r,-h,b.w-4,h-1,day);
    const glassColor=day?ice:'#ef7146';
    bevel(c,16-r,19-h,b.w-32,60,14,night,black,5);
    for(let u=27-r;u<r-30;u+=19) {
      box(c,u,28-h,13,41,day?'#3f6875':'#69232a');
      box(c,u,28-h,13,7,glassColor);
      box(c,u,53-h,13,3,gray);
    }
    if(b.id==='strap') {
      for(const x of [-58,-20,18,56]) {
        spool(c,x,-74,19,false);
        plate(c,x-7,-58,14,47,red,amber);
        for(let i=0;i<4;i++) box(c,x-4,-57+i*11,8,4,night);
      }
    } else {
      plate(c,15-r,-43,63,29,day?warm:rust,ivory);
      stencil(c,47-r,-37,day?'01':'02',3,ivory);
      grille(c,11,-45,r-26,31,3);
    }
  }
}

// Auriga. The numbered copper vessels face their reflections. No body is
// visible through the observation glass, only a drifting reaction cloud.
const jade='#2d655e', moss='#558577', copper='#a98257', dull='#4a4741';
function sample(c,x,y,w,h,number,active) {
  const r=w*.5,rand=dice(x+number);
  for(const s of [-1,1]) {
    const sx=x+s*r;
    plate(c,sx-4,y-h+5,9,h-7,dull,copper);
    for(let i=0;i<4;i++) box(c,sx-6,y-h+14+i*(h-35)/4,11,5,black);
  }
  drum(c,x,y,r*1.95,h,dull,moss);
  const a=active?'#408b69':'#266163', b=active?'#b4d771':glass;
  wash(c,x-r+4,y-h+8,w-8,h-31,['#082c38',a,b,jade]);
  oval(c,x,y-h+13,r-4,9,'#285f5f',b,3);
  oval(c,x,y-25,r-5,8,active?'#648943':'#145659',black);
  for(let j=0;j<20;j++) {
    const u=x+(rand()-.5)*(w-19),v=y-38-rand()*(h-68);
    if(j%4===0) oval(c,u,v,3,3,null,'#d3ffe6ab',1.5);
    else box(c,u,v,3,3,'#dafff693');
  }
  box(c,x-r+8,y-h+18,5,h-52,'#d0fff2b0');
  if(h>84) box(c,x-r+13,y-h+18,3,h-84,'#eaffe6a9');
  box(c,x+r-13,y-h+16,7,h-45,'#022b3669');
  for(let j=0;j<h-55;j+=12) box(c,x+r-11,y-h+27+j,j%24?5:9,2,white);
  drum(c,x,y-h+10,w+5,19,dull,copper);
  plate(c,x-18,y-h-23,36,28,'#102023',copper);
  stencil(c,x,y-h-17,String(number).padStart(2,'0'),3,b);
  drum(c,x,y-1,w+5,17,dull,moss);
  bulb(c,x,y-8,b,3);
}

function riser(c,x,y,w,h) {
  drum(c,x,y,w,h,'#32504e',copper);
  for(const v of [10-h,27-h,-36,-15]) plate(c,x-w/2-3,y+v,w+6,10,dull,copper);
  box(c,x-3,y-h+40,7,Math.max(3,h-81),glass);
}

function monitor(c,x,y,w,h) {
  bevel(c,x,y,w,h,7,dull,black,4);
  plate(c,x+6,y+6,w-12,h-12,'#032224',moss);
  for(let i=0;i<5;i++) box(c,x+11,y+10+i*(h-18)/6,w-22,1,'#306b5f');
  trace(c,[[x+9,y+h*.61],[x+w*.29,y+h*.61],[x+w*.42,y+h*.24],[x+w*.53,y+h*.81],
    [x+w*.65,y+h*.5],[x+w-9,y+h*.5]],glass,2);
  bloom(c,x+w/2,y+h/2,w*.5,'#00ffa346');
}

function labArt(c,b) {
  const r=b.w/2;
  if(b.id==='pass') {
    for(const s of [-1,1]) {
      const x=s*(r-8);
      riser(c,x,-4,14,78);
      bulb(c,x,-57,b.opened?green:red);
      if(!b.opened) {
        const u=s===-1?13-r:0;
        plate(c,u,-81,r-13,81,jade,copper);
        bevel(c,u+7,-71,r-27,46,9,'#164350',black,3);
        box(c,u+13,-65,5,32,glass);
        box(c,u+5,-20,r-24,8,copper);
      }
    }
  } else if(b.id==='specimens'||b.id==='rack') {
    const main=b.id==='specimens';
    const n=main?3:2;
    const w=main?72:54;
    for(const s of [-1,1]) {
      const tube=[[s*(r-12),-8],[s*(r-12),main?-218:-154],[s*18,main?-218:-154],[s*18,-61]];
      for(const [size,color] of [[22,black],[17,'#604b39'],[6,copper]]) trace(c,tube,color,size);
    }
    for(let i=0;i<n;i++) {
      const x=(i-(n-1)/2)*(w+5);
      sample(c,x,-21,w,main?(i===1?184:144):117,i+(main?7:4),main&&i===1);
    }
    bevel(c,-r,-32,b.w,32,9,jade,black,4);
    for(let i=16-r;i<r-17;i+=15) plate(c,i,-25,11,18,dull,moss);
    for(const s of [-1,1]) bulb(c,s*(r-16),-19,glass);
    if(main) bloom(c,0,-94,83,'#d0ff614d');
  } else if(b.id==='deck'||b.id==='console'||b.id==='bench') {
    plate(c,5-r,-78,b.w-10,74,dull,copper);
    for(const s of [-1,1]) grille(c,s*r*.46-r*.32,-45,r*.64,31,4,moss);
    polygon(c,[[1-r,-54],[15-r,-93],[r-15,-93],[r-1,-54]],'#406663',black,4);
    for(let j=0;j<3;j++) for(let i=0;i<8;i++)
      box(c,19-r+i*(b.w-43)/7,-82+j*8,6,5,i===j*3?glass:night);
    if(b.id==='deck') {
      monitor(c,9-r,-148,r-14,55);
      monitor(c,2,-148,r-13,55);
    } else if(b.id==='console') monitor(c,-42,-153,84,66);
    else for(const i of [-1,0,1]) sample(c,i*43,-86,26,81,11+i,false);
  } else if(b.id==='freezer'||b.id==='serum') {
    const h=b.id==='freezer'?103:159;
    bevel(c,1-r,-h,b.w-2,h,12,jade,black,5);
    for(let i=0;i<4;i++) {
      const u=9-r+i*(b.w-16)/4;
      plate(c,u,12-h,(b.w-25)/4,h-23,dull,moss);
      plate(c,u+7,24-h,(b.w-80)/4,h-64,'#052226',copper);
      box(c,u+12,31-h,4,h-80,i%2?glass:green);
      box(c,u+7,-31,21,5,black);
      bulb(c,u+23,-21,i===2?amber:glass,3);
    }
    grille(c,11-r,-h-16,b.w-22,20,2,moss);
  } else if(b.id==='tank') sample(c,0,-5,50,73,3,true);
  else if(b.id==='case') {
    for(const x of [-23,23]) sample(c,x,-14,34,132,x>0?14:13,x<0);
  } else {
    riser(c,0,-11,b.w-12,145);
    for(let x=-7;x<11;x+=10) box(c,x-2,-123,5,52,'#071612');
    bulb(c,0,-38,glass);
  }
}

// Outpost 31. Timber and corrugated iron buildings on low footings,
// heavy snow cornices and an open lattice rather than a solid radio tower.
const snow='#ecf8ff', haze='#aac8e1', frost='#79a3c0', plum='#442e3a', crimson='#a42e31';

function pile(c,x,y,w,rand) {
  box(c,x,y-4,w,9,snow);
  for(let i=0;i<w;i+=8) {
    const h=3+rand()*9;
    box(c,x+i,y-1,8,h,haze);
    box(c,x+i,y-1,8,h*.64,snow);
    if(rand()<.24) polygon(c,[[x+i,y+2],[x+i+8,y+2],[x+i+2,y+h+13]],haze);
  }
}

function radio(c,x,y,h,s) {
  c.save();c.translate(x,y);
  for(const side of [-1,1]) {
    trace(c,[[side*s*1.33,0],[side*4,24-h]],'#20344d',2);
    trace(c,[[side*s,0],[side*8,-h]],plum,8);
    trace(c,[[side*s,0],[side*8,-h]],'#c2533d',3);
  }
  for(let i=0;i<7;i++) {
    const d=s-(s-8)*i/7;
    const u=s-(s-8)*(i+1)/7;
    const v=-h*i/7;
    trace(c,[[-d,v],[u,v-h/7],[-u,v-h/7],[d,v]],'#27334a',4);
    box(c,-u,v-h/7,u*2,2,haze);
  }
  antenna(c,0,-h,52,red);
  plate(c,-23,-h,46,9,gray,haze);
  c.restore();
}

function dish(c,x,y,r) {
  c.save();c.translate(x,y);c.rotate(-.53);
  polygon(c,[[-r,0],[-r*.67,r*.61],[0,r*.78],[r*.71,r*.58],[r,0]],frost,night,3);
  oval(c,0,0,r,r*.39,snow,'#354763',3);
  oval(c,0,0,r*.79,r*.28,haze);
  trace(c,[[-r*.77,0],[0,-r*.88],[r*.77,0]],gray,3);
  box(c,-4,-r*.98,8,12,crimson);
  c.restore();
}

function cabin(c,b,rand) {
  const r=b.w*.5,main=b.id==='main',h=main?120:95;
  const halfRoof=main?84:57,body=main?'#a53333':b.id==='shed'?'#506071':'#a95f35';
  plate(c,-r,-h,b.w,h,body,'#da8877');
  for(let i=6-r;i<r-6;i+=9) {
    box(c,i,5-h,3,h-14,'#140f2952');
    box(c,i+3,4-h,2,h-15,'#f4ccb843');
  }
  for(let u=14-r;u<r-34;u+=39) {
    plate(c,u,31-h,32,35,'#ffd680',ivory,plum);
    box(c,u+12,31-h,4,34,plum);
    box(c,u,51-h,31,4,plum);
    bloom(c,u+12,43-h,29,'#fdac382e');
  }
  for(const s of [-1,1]) {
    const u=s*(r-29);
    plate(c,u-10,-h-70,20,85,gray,haze);
    plate(c,u-14,-h-78,28,12,night,zinc);
    box(c,u-15,-h-80,30,4,snow);
  }
  polygon(c,[[-r-9,-h],[-r*.51,-h-halfRoof],[r*.47,-h-halfRoof],[r+9,-h]],haze,night,4);
  polygon(c,[[-r-7,1-h],[-r*.49,-h-halfRoof],[r*.48,-h-halfRoof]],snow);
  for(let i=-4;i<=4;i++) trace(c,[[i*r*.1,-h-halfRoof+4],[i*r*.21,-h]],'#94b5d194',3);
  pile(c,-r-6,-h,b.w+10,rand);
  plate(c,-28,-74,56,74,'#2c3c4b',snow);
  plate(c,-19,-64,38,64,'#425774',frost);
  plate(c,-12,-56,24,20,'#ffc966',snow);
  box(c,7,-24,8,4,white);
  if(main) {
    plate(c,-40,-147,80,54,crimson,snow,plum);
    stencil(c,0,-137,'31',7,snow);
    for(const s of [-1,1]) bulb(c,s*36,-79,sun);
    for(let j=0;j<3;j++) plate(c,-37-j*6,-13+j*6,74+j*12,6,iron,ivory);
  }
  for(const s of [-1,1]) pile(c,s<0?-r:38,-9,r-38,rand);
}

function tractor(c,r) {
  bevel(c,4-r,-48,2*r-8,43,15,night,black,5);
  for(let i=24-r;i<r-13;i+=29) oval(c,i,-25,12,12,gray,iron,4);
  for(let i=15-r;i<r-15;i+=13) box(c,i,-10,8,6,black);
  polygon(c,[[-r,-45],[16-r,-108],[r-38,-108],[r,-58],[r,-45]],'#c95423',plum,5);
  bevel(c,28-r,-101,r-18,39,7,'#305572',night,4);
  for(let i=33-r;i<-13;i+=21) {
    box(c,i,-97,16,5,ice);
    box(c,i+16,-99,4,34,plum);
  }
  grille(c,19,-94,r-58,29,4,zinc);
  bulb(c,17-r,-60,sun,6);
  bulb(c,r-24,-58,red);
  plate(c,13-r,-118,r+27,15,gray,haze);
  box(c,12-r,-121,r+30,7,snow);
}

function snowArt(c,b) {
  const r=b.w/2,rand=dice(b.x+b.y);
  if(b.id==='pass') {
    for(const s of [-1,1]) {
      plate(c,s*(r-8)-8,-80,16,79,'#ad4426',haze);
      pile(c,s*(r-8)-11,-82,22,rand);
      bulb(c,s*(r-8),-61,b.opened?green:red,5);
    }
    if(!b.opened) {
      for(const y of [-27,-56]) {
        plate(c,12-r,y,b.w-24,14,'#a5352a',ivory);
        for(let x=14-r;x<r-23;x+=24) box(c,x,y+1,12,11,ivory);
      }
      pile(c,11-r,-59,b.w-24,rand);
    }
  } else if(b.id==='mast') {
    radio(c,0,-8,212,51);
    dish(c,-15,-140,49);
    for(const s of [-1,1]) {
      container(c,s*37-30,-6,57,51,'#9b4533','#cf8371');
      pile(c,s*37-31,-59,62,rand);
    }
  } else if(b.id==='dish') {
    plate(c,-8,-80,16,74,iron,haze);
    dish(c,0,-91,38);
    pile(c,-26,-8,52,rand);
  } else if(b.id==='main'||b.id==='lab'||b.id==='shed') cabin(c,b,rand);
  else if(b.id==='cat') tractor(c,r);
  else if(b.id==='dog') {
    for(const s of [-1,1]) {
      const x=34*s;
      plate(c,x-31,-75,62,71,'#744135','#a45339');
      polygon(c,[[x-41,-65],[x,-107],[x+42,-65]],snow,plum,4);
      oval(c,x,-36,15,16,black);
      box(c,x-15,-36,30,29,black);
    }
    for(let x=5-r;x<r;x+=13) box(c,x,-53,3,51,'#172a43');
    for(let y=-52;y<0;y+=14) box(c,-r,y,b.w,3,'#254060');
    pile(c,-r,-6,b.w,rand);
  } else if(b.id==='fuel'||b.id==='heat') {
    for(const s of [-1,1]) {
      const x=s*r*.47;
      drum(c,x,-11,r*.86,b.id==='heat'?137:94,b.id==='fuel'?'#be6429':'#6a7d86',haze);
      const h=b.id==='fuel'?105:148;
      oval(c,x,-h,r*.46,9,snow);
      for(const y of [14-h,-43]) plate(c,x-r*.45,y,r*.92,11,iron,haze);
      box(c,x-5,36-h,10,19,crimson);
    }
    if(b.id==='heat') {
      plate(c,-r+4,-86,b.w-8,54,iron,haze);
      grille(c,-r+12,-78,b.w-24,39,5,'#bd682f','#ffbe57');
    }
    pile(c,-r,-8,b.w,rand);
  } else if(b.id==='stores') {
    container(c,2-r,-8,b.w-4,84,'#67422c','#ad7e58');
    pile(c,1-r,-95,b.w,rand);
  } else {
    radio(c,0,-5,118,r*.64);
    if(b.id==='wind') polygon(c,[[0,-119],[-8,-92],[65,-93],[65,-104]],'#ff6321',plum,3);
    else box(c,0,-111,27,19,crimson);
    pile(c,5-r,-7,b.w-10,rand);
  }
}

// A landmark is cached once at two world units per sprite pixel. Repaint
// only its moving elements in front of it. Occlusion is based on the same
// ground anchor as walking and remains active while motion is reduced.
function movingDetail(c,b,t) {
  if(b.id==='dock') {
    for(const s of [-1,1]) {
      const sway=9*Math.sin(t*.86+s);
      const strap=[[s*31,-147],[s*22+sway,-118],[s*26+sway,-89],[s*11+sway,-78]];
      trace(c,strap,black,8);
      trace(c,strap,s<0?ivory:red,4);
      plate(c,s*11+sway-6,-82,12,10,warm,ivory);
    }
  } else if(b.id==='trauma') {
    for(const s of [-1,1]) bloom(c,s*95,-47,34+12*Math.sin(t*2.7+s),s===1?'#ff3d4185':'#437cff90');
  } else if(b.id==='specimens'||b.id==='rack') {
    const n=b.id==='specimens'?3:2;
    for(let i=0;i<12;i++) {
      const v=(t*.19+i*.29)%1;
      const x=(i%n-(n-1)/2)*(n===3?77:59)+11*Math.cos(i+t*.72);
      oval(c,x,-51-68*v,2+v*2,2+v*2,null,white+'a5',1.5);
    }
  } else if(b.id==='crucible') bloom(c,0,-66,75+10*Math.sin(t*2),'#ff781659');
  else if(b.id==='mast') bloom(c,0,-273,19+7*Math.cos(t*2),'#e91d27a0');
  else if(b.id==='control') bloom(c,-79,-247,19+6*Math.cos(t*1.5),'#ff2b21b8');
}

function prop(paint) {
  const buffers=new WeakMap();
  return (ctx,d,b,time,{player,reducedMotion}={})=>{
    if(b.kind==='plinth') return;
    ctx.save();ctx.translate(b.x,b.y+FOOT+b.h/2);
    if(player && player.y<b.y && player.y>b.y-235 && Math.abs(player.x-b.x)<b.w/2+19)
      ctx.globalAlpha*=.35;
    if(!b.opened) oval(ctx,4,-7,b.w*.54,18,'#0a0a1690');
    let cache=buffers.get(ctx);
    if(!cache) {
      cache=new Map();
      buffers.set(ctx,cache);
    }
    const key=b.opened?'open':b.id;
    let layer=cache.get(key);
    if(!layer && ctx.canvas?.ownerDocument) {
      const surface=ctx.canvas.ownerDocument.createElement('canvas');
      surface.width=Math.ceil(b.w*.5)+69;
      surface.height=179;
      const brush=surface.getContext('2d');
      if(brush) {
        brush.scale(.5,.5);
        brush.translate(surface.width,316);
        paint(brush,b);
        layer=surface;
        cache.set(key,layer);
      }
    }
    if(layer) {
      ctx.imageSmoothingEnabled=false;
      ctx.drawImage(layer,-layer.width,-316,2*layer.width,2*layer.height);
    } else paint(ctx,b);
    movingDetail(ctx,b,reducedMotion?0:time);
    ctx.restore();
  };
}

function weather(world) {
  return (c,d,layout,time,{reducedMotion}={})=>{
    const t=reducedMotion?0:time;
    c.save();c.translate(0,FOOT);
    if(world===CAMP) {
      for(let i=0;i<300;i++) {
        const x=(i*167+t*(74+i%7*9))%1900;
        const y=(i*137+t*38)%1140+Math.sin(i+t)*7;
        box(c,x,y,4+i%5,2,i%5?'#ffffffb5':'#cfefffaf');
      }
    } else if(world===COLONY) {
      for(let i=0;i<95;i++) {
        const x=(137*i+t*(115+i%11))%1896,y=(i*77)%1121+Math.sin(i+t*2)*7;
        trace(c,[[x,y],[x-24-i%16,y+3]],'#b2d8de48',1.5);
      }
    } else if(world===HOSPITAL) {
      for(let i=0;i<240;i++) {
        const x=(i*293+t*45)%1900,y=(i*47+t*(321+i%41))%1150;
        trace(c,[[x,y],[x-3,y-17]],'#96ceef58',1.5);
        if(i%11===0) oval(c,i*71%1877,i*81%1139,3+9*((t+i*.13)%1),3,null,'#8bd2ef61',1);
      }
    } else if(world===MILL) {
      for(let i=0;i<87;i++) {
        const v=(i*.39+t*(.15+i%3*.037))%1;
        const x=(i*127%1531)+130+Math.sin(i+t)*14;
        const y=(i%2?954:545)-v*157;
        box(c,x,y,2,7-v*4,i%3?amber:lead);
      }
    } else if(world===STATION) {
      for(let j=0;j<44;j++) {
        const x=j*179%1813+48+Math.sin(t*.38+j)*14,y=j*89%1100+13*Math.cos(t*.56+j);
        c.save();c.translate(x,y);c.rotate(j+t*.45);
        box(c,-3,-1,6,2,j%2?'#f4dfbb97':'#fa876382');
        box(c,-2,0,2,4,night+'88');
        c.restore();
      }
    } else {
      for(const b of layout.landmarks) {
        if(b.kind!=='plinth'||b.id.startsWith('outer-')) continue;
        for(let i=0;i<b.w/7;i++) {
          const x=b.x+(i*59+t*9)%(b.w-21)-b.w/2+5;
          const y=b.y+i*37%(b.h*.44)-b.h*.18;
          box(c,x,y,12,2,'#b4ffe896');
        }
      }
      // Upside-down tank markings refracted through the inspection channel.
      c.translate(888,563);c.scale(1,-.65);
      for(let i=-1;i<=1;i++) {
        c.save();c.globalAlpha*=.5;
        stencil(c,i*77+Math.sin(t*2+i)*3,0,'0'+(8+i),4,glass);
        for(let y=0;y<21;y+=4) box(c,i*77-16,y,33,1,'#1a4e52');
        c.restore();
      }
    }
    c.restore();
  };
}

export default {
  [COLONY]: {
    plan:operations,ground:terrain(COLONY),prop:prop(colonyArt),air:weather(COLONY),
    sprites:{
      west:'Abri de transmission. Module bas aux flancs inclinés et baies cyan sous un lourd linteau, ventilation à lamelles entre les deux pieds de la coque.',
      tower:'Tour du processeur atmosphérique. Deux cheminées bleues à lèvres d’acier, prise d’air à dix pales et grande traverse ajourée à deux balises rouges.',
      control:'Poste des opérations. Une rangée de sept vitres obliques domine le sas portant 426, entre deux grilles de filtration. Doubles antennes en toiture, bandes de danger jaunes au pied des bracons.',
      exhaust:'Éjecteurs de purge. Deux fûts gris à fentes bleues dépassent largement du ventilateur central, colliers d’acier et base hachurée jaune.',
      habitat:'Module résidentiel. Longue coque trapézoïdale à cinq fenêtres, lueurs pâles et petites touches chaudes sous les vitres. Panneau de ventilation au ras du sol.',
      roof:'Réserve de la verrière. Caisse courte en tôle nervurée bleu ardoise, quatre traverses grises et mince cartouche blanc au centre.',
      locks:'Balise de rentrée. Mât de communication à trois barres sous un point rouge, armoire à angles coupés et grande persienne au-dessus du marquage de danger.',
      pass:'Sas coupe-vent. Fermé, panneau bleu à jalousies, barre de serrage et liseré noir et jaune. Ouvert, panneau escamoté entre deux témoins verts.',
      lockers:'Balise de sortie. Au bout de l’antenne à trois étages, un point bleu glacier surveille les ouïes de l’armoire grise et le seuil rayé.',
      drill:'Pompe du forage. Petit rotor noir en carter octogonal entre deux tubes courts, reflets d’acier et trois traits cyan sur chaque prise haute.',
      crate:'Caisse des mineurs. Conteneur d’ocre patiné à fines cannelures, poignée médiane sombre et quatre cornières de métal brossé.',
      crawler:'Rover de relève. Profil bas sur quatre roues massives, cabine blindée au pare-brise bleu, porte 04, grille du moteur et feux avant et arrière séparés.'
    },
    brief:'Poste des opérations de Hadley’s Hope. Franchir le marquage 426 pour atteindre le long couloir pressurisé bleu acier. Entre les tours du processeur et les logements bas, les raccords métalliques conduisent à la verrière et à sa ligne de crête. À l’est, le sas évite le détour par les habitations. Traînées de poussière froide au-dessus des rochers de LV-426.'
  },
  [HOSPITAL]: {
    plan:hospital,ground:terrain(HOSPITAL),prop:prop(hospitalArt),air:weather(HOSPITAL),
    sprites:{
      stair:'Cage de secours. Façade haute et étroite de briques brunes, baies doubles étagées et mât d’alerte sur une dalle grise débordante.',
      ward:'Aile des chambres. Trois lignes de fenêtres à croisillons, stores à demi baissés et carrés de lumière miel parmi les reflets bleus de la brique mouillée.',
      trauma:'Accueil des urgences. Quatre étages de brique, colonne centrale à croix blanche sur fond vert, portes vitrées et large marquise translucide. Isoler les deux reflets de gyrophares.',
      icu:'Unité de soins intensifs. Pavillon étroit de trois étages, baies à bandeau bleu et montants sombres, rangée de soupiraux sous les fenêtres éclairées.',
      pharmacy:'Dispensaire. Bâtiment bas en brique rouge à deux lignes de fenêtres et enseigne vert profond à croix blanche centrée près du trottoir.',
      chiller:'Refroidisseurs de toiture. Deux gros cylindres métalliques à ouverture noire, petites fentes verticales et socle commun à ailettes.',
      van:'Ambulance de garde. Carrosserie ivoire à bande vermillon, baie panoramique sombre, feu bleu et feu rouge sur le toit, deux pneus à moyeu gris.',
      boiler:'Extracteur de la chaufferie. Bloc bas à grille horizontale, deux grosses bouches cerclées de zinc et caisse grise dans la lumière de la cour.',
      truck:'Fourgon sanitaire. Long châssis blanc cassé à bande rouge, train de vitres bleu nuit découpé par les montants clairs et petite rampe bicolore au-dessus.',
      grove:'Massif de l’entrée. Trois sapins rainurés de vert sombre, l’arbre le plus haut devant les deux autres, touches de feuillage humide et pieds noirs.',
      pine:'Sapin du toit nord. Silhouette étroite en cinq couronnes pointues, branches vert pétrole allongées et tronc mouillé visible au ras de la terrasse.',
      pass:'Portes coupe-feu. Fermées, deux vantaux rouges avec fenêtres rectangulaires et barres blanches. Ouvertes, passage sans battant entre deux montants à feux verts.'
    },
    brief:'Hôpital de Gunnison de nuit. Centrer la terrasse sur le grand H blanc et ses balises de bord, les urgences ouvrant au nord sous une marquise bleue. La boucle des ambulances dessert la pharmacie et les deux parkings. La cage de secours permet de contourner les portes du dernier étage. Conserver la pluie oblique et les reflets dans les flaques en couches distinctes.'
  },
  [MILL]: {
    plan:leadworks,ground:terrain(MILL),prop:prop(leadArt),air:weather(MILL),
    sprites:{
      bellows:'Four des soufflets. Grande arcade incandescente à barreaux et chaînes verticales, prise entre deux cheminées fines en briques rougies.',
      kiln:'Four de reprise. Voûte basse de briques réfractaires, grilles verticales devant la lumière du foyer, deux conduits cerclés de fer et bordure de cuivre.',
      crucible:'Poche de coulée 161. Lourde cuve conique à renforts devant le grand four. Les deux chaînes aboutissent au pont roulant entre deux hautes cheminées, halo de plomb rouge à la lèvre.',
      moulds:'Moules à plomb. Quatre creusets de hauteur croissante liés par une bride brun rouge, bords sombres autour des disques de métal incandescent.',
      chimney:'Batterie de cheminées. Quatre tours de brique décalées en hauteur avec embouchures orangées, bagues de fer et prise d’air sur toute la largeur du socle.',
      pull:'Sortie des fumées. Deux courtes cheminées épaisses à couronnes rouges et boulons apparents, registre à quatre lames au pied du conduit commun.',
      drum:'Tambour de reprise. Grande poulie basse à moyeu jaune, deux tronçons de chaîne sur une plaque rectangulaire noircie par la poussière de minerai.',
      stand:'Montant du treuil. Longue plaque en fonte brune, poulie à gorge cerclée de rouille et deux brins de chaîne jusqu’au niveau du seuil ouest.',
      chain:'Contrepoids de la grille. Deux rangs de maillons cuivrés traversent une haute caisse de fonte avec un grand réa à moyeu clair en tête.',
      barrel:'Lingotières du retour. Deux petits fûts à large ouverture chargés de plomb orange, ombres sur les flancs droits et traverse commune rivetée.',
      pass:'Grille des fondeurs. Fermée, barreaux rouillés, deux traverses et chaînes pendantes devant le seuil. Ouverte, grille relevée et témoins verts sur les guides.'
    },
    brief:'Fonderie de Fiorina 161. La grille ronde en surplomb de la coulée mène aux chemins de fer ajourés. Contourner les deux bras du four central et les moules en escalier pour rejoindre la passerelle du pont roulant. La voie de l’opérateur court à l’ouest de la grille. Aux pieds des rampes, canaux d’orange incandescent, briques noircies et étincelles dérivantes.'
  },
  [STATION]: {
    plan:renaissance,ground:terrain(STATION),prop:prop(freightArt),air:weather(STATION),
    sprites:{
      intake:'Admission du module A. Coque claire aux angles doux, bande de verre bleu enchâssée dans un joint noir et plaquette 01 à côté des fentes basses.',
      reel:'Treuils de transfert. Deux bobines ivoire à huit rayons sur panneau crème, larges sangles orange à barres noires et glissière commune au pied.',
      dock:'Puits de fret. Profond encadrement octogonal partagé entre ivoire et rouge oxyde. Liseré bleu côté A, rouge côté B et marches vers la soute. Isoler les sangles flottantes et boucles.',
      strap:'Dévidoirs du module B. Quatre galets écarlates sous une baie découpée en fentes orangées. Quatre courtes sangles rayées fixées sur le panneau de service rouge.',
      bay:'Poste de contrôle 02. Boîtier rectangulaire rouge à double joint, fentes de contrôle ambre derrière une visière noire et grille d’aération en pied.',
      roof:'Palette du pont supérieur. Petit conteneur beige strié de tôles verticales, quatre cornières claires et deux sangles orange de transport.',
      cargo:'Chargement du convoyeur. Deux caissons métalliques empilés, base rouille et dessus gris fer plus étroit. Deux sangles serrent l’ensemble de haut en bas.',
      outer:'Cabestan extérieur. Coffret d’ivoire étroit monté sur chant, grande grille verticale et poulie à rayons sous le dernier volet.',
      inner:'Cabestan intérieur. Boîte de treuil crème à flanc large bordé de blanc, ouïes profondes et grosse roue de câble marquée A en bas de coque.',
      pump:'Rappel des harnais. Sur tôle rouge, deux petites roues à huit rayons bordées d’ambre, sangles rectilignes et taquet de blocage en travers du socle.',
      clamp:'Palette de retenue. Long coffre brun rouge à nervures, cornières acier sombre et harnais doubles à passepoil orange.',
      pass:'Cloison de transfert. Fermée, plaques A et B de teintes opposées avec hublots noirs verticaux. Ouverte, battants rétractés, deux montants ivoire à lampes vertes.'
    },
    brief:'Station Renaissance. Le sol bicolore du quai A-B rejoint les coursives radiales autour du puits de fret. À bâbord, habillages ivoire et rails froids. À tribord, maintenance en tôles rouges et dévidoirs apparents. Passer par la cloison basse ou longer le tapis des bagages pour retrouver la coursive extérieure. Quelques sangles et débris flottent dans le vide.'
  },
  [LAB]: {
    plan:auriga,ground:terrain(LAB),prop:prop(labArt),air:weather(LAB),
    sprites:{
      deck:'Contrôle de quarantaine. Deux écrans à courbe turquoise, pupitre incliné à trois rangées de touches et deux évents vert sombre sur un bâti de bronze.',
      rack:'Échantillons 04 et 05. Paire de cuves de verre gradué à liserés bleu-vert, reliées par des tuyaux de cuivre à angle droit et un socle à fentes.',
      specimens:'Cuves 07 à 09. Batterie de trois grands tubes à fonds bombés, le 08 central plus haut et jaune acide. Brides de cuivre, reflets sur le verre et bulles séparées.',
      console:'Poste d’analyse. Écran unique à tracé lumineux, touches en damier sur plateau trapézoïdal et deux filtres sombres sous la console.',
      serum:'Réserve de sérums. Quatre armoires verticales à étroites fentes turquoise et vert clair, témoins au pied et échangeur d’air sur le dessus.',
      tank:'Cuve témoin 03. Petit cylindre solitaire coiffé d’une étiquette noire à chiffres lumineux. Liquide jaune vert, graduations et soupape basse.',
      bolt:'Conduite du sas. Fût de métal patiné à deux colliers de part et d’autre d’une fente longitudinale, voyant turquoise au pied.',
      case:'Prélèvements 13 et 14. Deux éprouvettes hautes à couvercles numérotés et bords cerclés de bronze, fluides vert pomme et bleu pétrole.',
      freezer:'Stockage froid. Quatre portes courtes aux hublots bleutés dans une longue armoire verte, témoins bleu et orange et grille haute à deux fentes.',
      bench:'Paillasse de culture. Trois petits cylindres numérotés 10 à 12 sur un clavier incliné. Conserver les reflets de surface et les rivets des bouchons.',
      tube:'Colonne de filtration. Conduite cylindrique sombre à bagues de cuivre, lueur au travers des rainures centrales, petit voyant froid en partie basse.',
      pass:'Sas inondé. Fermé, panneaux vert bouteille à vitres hautes et plinthes de cuivre. Ouvert, deux conduites verticales seules avec voyants verts et seuil libre.'
    },
    brief:'Laboratoire de l’Auriga. La plateforme 08 entre deux filtres circulaires débouche sur la rangée de cuves numérotées. La galerie propre dessine un zigzag en hauteur. Au retour, le passage par les pupitres permet de contourner le sas ouest. Eau noire dans les dépressions, reflets inversés des numéros, cuivre terni et éclats de verre turquoise.'
  },
  [CAMP]: {
    plan:outpost,ground:terrain(CAMP),prop:prop(snowArt),air:weather(CAMP),
    sprites:{
      shed:'Hangar de relève. Baraque en tôle gris-bleu à deux cheminées, larges fenêtres jaunes, auvent couvert de neige et porte métallique au centre.',
      mast:'Antenne de la station. Grand treillis d’acier ouvert à haubans, parabole inclinée et balise rouge haute. Deux caisses givrées lestent le pied.',
      main:'Foyer de la base 31. Longue baraque rouge sous un toit blanc à deux cheminées, vitres ambrées et glaçons. Numéro blanc au-dessus de la porte et deux lampes jaunes.',
      heat:'Chaufferie du foyer. Deux réservoirs gris-vert à chapeaux blancs, marques rouges et grille orange brillante au travers d’une double paroi.',
      lab:'Annexe scientifique. Longue cabane ocre à fenêtres chaudes, porte bleue au centre, corniche de glace et deux tuyaux carrés à capuchons enneigés.',
      dish:'Récepteur du col. Petite parabole blanche tournée vers la crête, triangle d’acier autour du capteur rouge et piédestal planté dans une congère.',
      dog:'Enclos des chiens. Deux niches côte à côte aux entrées noires, toits pointus chargés de neige et grillage sombre sur le devant.',
      fuel:'Dépôt de carburant. Deux réservoirs trapus couleur orange rouille, colliers d’acier, indicateurs écarlates et monticules de neige sur les dessus.',
      cat:'Chenillette. Véhicule orange à pare-brise bleu incliné, galerie enneigée et six galets pris dans une large bande de roulement noire.',
      stores:'Caisse de secours. Bois brun et traverses gris fer, givre épais et petites pointes de glace le long du couvercle.',
      wind:'Manche à air. Court pylône rouge en treillis triangulaire, tube de toile orange tendu vers la droite et petite balise sur la pointe.',
      post:'Mât des couleurs. Ossature de métal ouverte à croisillons sur un pied givré, fanion rouge rectangulaire et antenne haute à feu de position.',
      pass:'Barrière de piste. Fermée, deux lisses rouges et blanches avec corniche de neige sur le dessus. Ouverte, poteaux à lampes vertes de chaque côté des chenilles.'
    },
    brief:'Base antarctique 31. La piste suit les cassures de la crête et les traces doubles de chenilles dans la neige. Quatre fanions à l’arrivée font face aux fenêtres du foyer. Longer la parabole puis couper vers le chenil, ou prendre la barrière près du laboratoire. Glace bleue à pic, neige soufflée horizontale et lueur de la chaufferie dans le froid.'
  }
};
