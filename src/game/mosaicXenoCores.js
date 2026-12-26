// Seven original City walks based on the district catalogue and place notes
// in scripts/bibleCite/references.json. The path points are actor centres.
import { path, block, run, site } from './mosaicStreetPlans.js';
import { STREET_ROUTES } from './mosaicStreetRoutes.js';
import { MOSAIC_PERSON_FOOT_OFFSET as FOOT } from './mosaicCityRuntime.js';

const ICE='Alien vs Predator', ASH='Alien: Covenant', URNS='Prometheus';
const HUNT='Predator: Killer of Killers', HULL='The Predator', GRAVITY='Prey (2006)', SITE='SCP Foundation';

function pyramid() {
  // A folded path reaches the upper slab. The pressure doors shortcut the
  // long return along the western edge of the ice. The main stair stays open.
  const maze=[[180,245],[289,245],[289,139],[506,139],[506,235],[672,235],
    [672,152],[883,152],[883,212],[1062,212],[1062,294],[1258,294],[1258,172],
    [1410,172],[1410,245],[1740,245]];
  return {
    landmarks:[
      block('glacier','plinth',947,34,1894,68),
      block('press','stacks',204,435,81,161),
      block('pass','gate',301,435,108,52),
      block('lock','stacks',394,435,77,161),
      block('drum','turbine',553,442,134,142),
      block('temple','stacks',826,438,304,154),
      block('glyph','stacks',1149,439,171,162),
      block('spine','stacks',1549,440,185,158),
      block('cap','kiosk',1155,178,101,103),
      block('seal','kiosk',812,267,66,79),
      block('rift','plinth',244,637,171,117),
      block('statue','kiosk',1588,674,105,124),
      block('pool','plinth',341,923,309,94),
      block('step','stacks',671,915,138,85),
      block('ring','turbine',1220,926,112,97),
      block('fault','plinth',1514,915,222,101)
    ],
    paths:[
      path('maze',54,...maze),
      path('ice',59,[180,245],[94,245],[94,1040],[1740,1040],[1740,245]),
      path('press',59,[301,139],[301,555]),
      path('west',52,[94,555],[459,555],[459,235],[506,235]),
      path('upper',77,[459,555],[1327,555],[1327,245],[1410,245]),
      path('split',53,[1327,555],[1740,555]),
      path('north',53,[672,235],[638,235],[638,688],[820,688]),
      path('east',54,[1062,294],[1027,294],[1027,555],[1027,749],[820,749]),
      path('sacrifice',84,[820,555],[820,1040]),
      path('fast',76,[94,812],[1740,812]),
      path('west-rim',57,[94,740],[486,740],[486,555]),
      path('pool',49,[486,740],[556,740],[556,1040]),
      path('hold',59,[1100,555],[1100,1040]),
      path('elevator',53,[1327,555],[1327,675],[1476,675],[1476,812],[1345,812],[1345,1040]),
      path('fissure',43,[1690,812],[1690,1040])
    ],
    sites:[site('A',1740,245,'Chambre des glissières','Slider chamber'),site('B',94,1040,'Corniche de glace','Ice ledge')],
    flow:run(...STREET_ROUTES[ICE].slice(3),maze[3],maze[5],maze[7],maze[9],maze[11])
  };
}

function necropolis() {
  // The funeral way passes under the vaulted galleries. A diagonal climb
  // from the low forum leads past two broken arcades to the northern court.
  const ashes=[[180,245],[322,318],[531,177],[759,119],[960,212],
    [1180,124],[1384,217],[1520,276],[1740,245]];
  return {
    landmarks:[
      block('crags','plinth',900,31,1800,62),
      block('garden','planter',216,464,112,100),
      block('arcade','stacks',523,411,196,193),
      block('nave','stacks',840,441,259,155),
      block('shrine','stacks',1163,439,185,150),
      block('tower','stacks',1510,420,147,180),
      block('court','plinth',603,255,66,79),
      block('column','kiosk',1112,248,81,120),
      block('grave','kiosk',370,659,66,87),
      block('basin','plinth',1641,670,141,148),
      block('gap','plinth',342,919,231,124),
      block('urn','kiosk',675,923,149,106),
      block('bust','stacks',1128,924,93,131),
      block('pass','gate',1238,924,122,52),
      block('stele','stacks',1344,924,90,131),
      block('copse','planter',1587,897,100,129)
    ],
    paths:[
      path('ashes',68,...ashes),
      path('pilgrims',80,[103,559],[410,559],[575,608],[957,608],[1100,559],[1740,559]),
      path('fields',62,[180,245],[103,322],[103,876],[170,1040],[1740,1040],[1740,245]),
      path('trees',49,[322,318],[352,348],[352,559],[170,741],[170,1040]),
      path('colonnade',65,[759,119],[666,217],[666,390],[666,608],[820,762]),
      path('dust',60,[960,212],[1019,271],[1019,545],[820,762]),
      path('crypt',63,[1384,217],[1357,319],[1357,559],[1108,808],[973,808],[820,762]),
      path('return',61,[1740,245],[1662,329],[1662,559],[1480,559],[1480,741],[1480,1040]),
      path('hearth',93,[820,608],[820,1040]),
      path('pool',72,[103,812],[1740,812]),
      path('votive',51,[270,740],[437,740],[569,608]),
      path('pier',52,[437,740],[506,809],[506,1040]),
      path('apse',43,[1019,812],[1019,1040]),
      path('gate',70,[1238,812],[1238,1040]),
      path('buttress',49,[1282,559],[1120,721],[958,721])
    ],
    sites:[site('A',170,1040,'Promontoire effondré','Fallen overlook'),site('B',1740,245,'Aile des offrandes','Offering wing')],
    flow:run(...STREET_ROUTES[ASH].slice(3),...ashes.slice(1,6))
  };
}

function cavern() {
  // Two lobes of an underground chamber enclosing a group of isolated
  // islands. The western entrance overlooks the black stream.
  const urns=[[180,245],[295,169],[466,189],[597,303],[798,303],[960,212],
    [1128,166],[1274,274],[1436,330],[1591,270],[1740,245]];
  return {
    landmarks:[
      block('cave','plinth',925,39,1850,78),
      block('pods','stacks',220,434,183,148),
      block('jars','kiosk',526,442,148,132),
      block('idol','stacks',855,442,269,159),
      block('stacks','stacks',1161,437,164,159),
      block('ribs','stacks',1502,445,204,136),
      block('mouth','plinth',705,173,218,87),
      block('oils','plinth',1087,265,76,80),
      block('bowl','kiosk',217,642,121,108),
      block('ledge','stacks',1533,672,76,131),
      block('pass','gate',1629,672,110,48),
      block('jaw','stacks',1726,672,76,131),
      block('river','plinth',392,925,267,115),
      block('eggs','kiosk',679,917,146,91),
      block('void','plinth',1222,925,270,113),
      block('probe','kiosk',1598,903,115,105)
    ],
    paths:[
      path('urns',65,...urns),
      path('rim',69,[180,245],[84,341],[84,731],[204,851],[204,1040],[1740,1040],[1740,812]),
      path('west',51,[295,169],[376,250],[376,550],[376,714],[474,812]),
      path('curve',91,[84,550],[690,550],[820,680],[950,550],[1740,550]),
      path('nodes',49,[597,303],[657,363],[657,550],[531,676],[376,676]),
      path('spire',58,[960,212],[1031,283],[1031,550],[1156,675],[1287,675],[1424,812]),
      path('east',58,[1274,274],[1322,322],[1322,550],[1467,695],[1467,812]),
      path('upper',59,[1740,245],[1740,550],[1850,660],[1850,812],[1740,812]),
      path('lantern',68,[1629,550],[1629,812]),
      path('vault',81,[820,609],[820,1040]),
      path('pool',70,[165,812],[1740,812]),
      path('cross',50,[531,676],[661,676],[820,762],[987,686],[1156,675]),
      path('drops',57,[571,812],[571,1040]),
      path('sample',45,[1007,812],[1007,1040]),
      path('altar',53,[1467,812],[1467,1040]),
      path('witness',50,[96,740],[270,740],[376,676])
    ],
    sites:[site('A',204,1040,'Bassin des dépôts','Sediment basin'),site('B',1740,245,'Entrée du puits','Shaft entrance')],
    flow:run(...STREET_ROUTES[URNS].slice(3),urns[2],urns[3],urns[5],urns[6],urns[7])
  };
}

function arena() {
  // Three commemorative bays flank a sunken arena. Two mirrored fan stairs
  // feed the lower balconies and a side passage cuts past the western lifts.
  const tiers=[[180,245],[302,245],[423,153],[620,153],[789,248],[960,248],
    [1127,153],[1325,153],[1440,245],[1740,245]];
  return {
    landmarks:[
      block('space','plinth',880,38,1760,76),
      block('west','stacks',209,423,93,159),
      block('pass','gate',318,423,120,52),
      block('shield','stacks',504,427,242,179),
      block('blade','stacks',832,446,240,143),
      block('flight','stacks',1178,434,200,162),
      block('gallery','stacks',1522,449,199,129),
      block('balcony','kiosk',581,262,94,83),
      block('pod','kiosk',1212,256,99,87),
      block('rails','plinth',239,653,178,129),
      block('brazier','turbine',1647,659,106,135),
      block('flame','turbine',387,929,127,98),
      block('steps','stacks',636,934,123,107),
      block('south','plinth',1241,928,317,106),
      block('seat','stacks',1569,921,156,100)
    ],
    paths:[
      path('tiers',64,...tiers),
      path('spear',90,[93,557],[1740,557]),
      path('dais',66,[180,245],[93,332],[93,903],[230,1040],[1740,1040],[1740,245]),
      path('quick',62,[318,233],[318,557]),
      path('shield',53,[620,153],[672,205],[672,557],[515,714],[515,1040]),
      path('wing',54,[960,248],[1016,304],[1016,557],[1173,714],[1300,714],[1441,573]),
      path('drum',57,[1325,153],[1363,191],[1363,557],[1518,712],[1518,812]),
      path('pit',75,[820,557],[820,1040]),
      path('seats',72,[93,812],[1740,812]),
      path('ring',57,[446,557],[638,749],[1005,749],[1197,557]),
      path('ring-rim',56,[564,557],[708,701],[955,701],[1099,557]),
      path('ramp',45,[270,740],[442,740],[515,667],[515,557]),
      path('bridge',52,[93,812],[270,812],[270,740]),
      path('guard',53,[993,812],[993,1040]),
      path('lift',47,[1449,812],[1449,1040])
    ],
    sites:[site('A',1740,245,'Tribune des chasseurs','Hunters’ stand'),site('B',230,1040,'Gradin des cendres','Ash terrace')],
    flow:run(...STREET_ROUTES[HUNT].slice(3),tiers[2],tiers[3],tiers[4],tiers[6],tiers[7])
  };
}

function stargazer() {
  // The hangar crane travels east-west across two maintenance trenches.
  // The return taxiway passes behind the doors of the sealed launch shed.
  const beam=[[180,245],[331,245],[331,139],[518,139],[628,249],[813,249],
    [960,212],[1162,212],[1237,137],[1450,137],[1581,245],[1740,245]];
  return {
    landmarks:[
      block('trees','plinth',944,25,1888,50),
      block('van','kiosk',222,463,163,111),
      block('hoist','stacks',496,430,119,164),
      block('hull','stacks',851,446,346,146),
      block('gantry','stacks',1183,431,125,155),
      block('store','kiosk',1451,432,151,154),
      block('latch','stacks',1633,436,93,152),
      block('pass','gate',1740,436,117,43),
      block('post','stacks',1841,436,78,152),
      block('truck','kiosk',885,131,178,72),
      block('vent','turbine',302,658,125,94),
      block('plating','plinth',1567,681,148,128),
      block('trench','plinth',399,926,279,99),
      block('case','kiosk',655,915,103,114),
      block('rack','stacks',1244,920,189,111),
      block('pit','plinth',1537,908,198,98)
    ],
    paths:[
      path('beam',66,...beam),
      path('lift',87,[80,558],[1740,558]),
      path('runway',99,[80,812],[1740,812]),
      path('external',68,[180,245],[80,245],[80,1040],[1740,1040],[1740,245]),
      path('storage',56,[331,245],[371,285],[371,558],[185,558],[185,812]),
      path('tether',53,[628,249],[628,558],[478,708],[478,812]),
      path('rail',55,[1162,212],[1071,303],[1071,558],[1221,708],[1221,812]),
      path('workshop',58,[1450,137],[1310,277],[1310,558],[1406,654],[1406,1040]),
      path('gatehouse',50,[1581,245],[1561,265],[1561,558]),
      path('span',108,[820,558],[820,1040]),
      path('jet',49,[185,740],[820,740],[1221,740],[1406,740]),
      path('beam-east',50,[1071,558],[1071,1040]),
      path('beam-west',46,[573,812],[573,1040]),
      path('loading',46,[208,812],[208,1040]),
      path('airlock',48,[1683,812],[1683,1040])
    ],
    sites:[site('A',80,1040,'Aire du convoi','Convoy apron'),site('B',1740,245,'Cabine du pont roulant','Crane cab')],
    flow:run(...STREET_ROUTES[HULL].slice(3),beam[3],beam[4],beam[5],beam[6],beam[7])
  };
}

function sphere() {
  // Reversed optical ribs and upside-down machinery flank the inside
  // curves. The player tangent stays continuous through the three bends.
  const bend=[[180,245],[284,138],[473,185],[609,307],[776,307],
    [960,212],[1152,117],[1328,175],[1432,298],[1590,298],[1740,245]];
  return {
    landmarks:[
      block('stars','plinth',911,30,1822,60),
      block('mouth','stacks',239,432,167,163),
      block('pulse','turbine',496,429,150,159),
      block('gate','stacks',817,443,297,151),
      block('reverse','turbine',1150,428,169,180),
      block('bays','stacks',1530,461,190,115),
      block('wall','stacks',755,188,167,92),
      block('gravity','plinth',1167,250,116,91),
      block('edge','plinth',1637,669,153,132),
      block('cap','stacks',159,668,89,137),
      block('pass','gate',263,668,109,49),
      block('end','stacks',364,668,84,137),
      block('drop','plinth',372,917,296,105),
      block('shell','kiosk',643,940,127,100),
      block('eye','turbine',1217,926,139,112),
      block('spit','plinth',1553,915,177,92)
    ],
    paths:[
      path('bend',66,...bend),
      path('arc',69,[180,245],[86,339],[86,798],[188,900],[188,1040],[1740,1040],[1740,245]),
      path('hub',82,[86,562],[516,562],[665,608],[919,608],[1082,562],[1740,562]),
      path('link',65,[86,798],[381,768],[684,808],[820,760],[1006,811],[1217,765],[1452,812],[1740,812]),
      path('flip',63,[263,562],[263,775]),
      path('lower',52,[284,138],[371,225],[371,562],[482,562],[482,748],[381,768]),
      path('body',48,[609,307],[628,415],[628,562],[820,760],[1018,562],[1018,212]),
      path('inner',53,[1328,175],[1336,365],[1336,562],[1174,724],[820,760]),
      path('warp',61,[1590,298],[1693,401],[1693,562],[1512,562],[1492,763],[1412,843],[1412,1040]),
      path('rim',79,[820,608],[820,1040]),
      path('anchor',48,[334,773],[547,773],[547,1040]),
      path('aperture',49,[1006,811],[1006,1040]),
      path('split',55,[1174,724],[1253,803],[1487,803]),
      path('shell',50,[1678,812],[1678,1040]),
      path('axis',44,[628,562],[628,808],[820,760])
    ],
    sites:[site('A',1740,245,'Nœud de gravité','Gravity hub'),site('B',188,1040,'Ponton inversé','Reversed pier')],
    flow:run(...STREET_ROUTES[GRAVITY].slice(3),bend[2],bend[3],bend[5],bend[6],bend[7])
  };
}

function containment() {
  // Quarantine cells sit in two staggered groups. A staff-only loop returns
  // via decontamination while the numbered checkpoint shortens the circuit.
  const cells=[[180,245],[333,245],[333,148],[578,148],[578,254],
    [808,254],[808,212],[1025,212],[1025,126],[1258,126],[1258,247],[1740,245]];
  return {
    landmarks:[
      block('service','plinth',958,33,1916,66),
      block('power','turbine',209,425,136,157),
      block('intake','stacks',499,427,173,153),
      block('airlock','stacks',846,443,268,146),
      block('archive','stacks',1167,448,154,145),
      block('vault','stacks',1559,418,174,157),
      block('pass','gate',1397,418,119,42),
      block('camera','kiosk',1302,457,67,103),
      block('logs','kiosk',1185,262,77,144),
      block('desk','kiosk',196,638,144,99),
      block('guard','kiosk',1604,668,114,131),
      block('atrium','plinth',333,919,283,117),
      block('crate','kiosk',642,917,177,101),
      block('store','stacks',1252,919,251,109),
      block('pool','plinth',1599,916,148,93)
    ],
    paths:[
      path('cells',62,...cells),
      path('wing',81,[73,551],[674,551],[674,592],[1249,592],[1249,551],[1740,551]),
      path('inspection',59,[180,245],[73,245],[73,1040],[1740,1040],[1740,245]),
      path('annex',58,[333,245],[333,551],[333,812]),
      path('supervision',53,[578,254],[645,254],[645,551],[645,745],[820,745]),
      path('camera',58,[1025,212],[1045,212],[1045,592],[1045,742],[975,812]),
      path('quarantine',71,[1397,247],[1397,812]),
      path('south',79,[73,812],[1740,812]),
      path('decontamination',91,[820,592],[820,1040]),
      path('storage',48,[73,740],[333,740],[514,740],[514,1040]),
      path('escape',61,[1380,812],[1380,836],[1457,913],[1457,1040]),
      path('service',47,[1045,742],[1397,742],[1498,742],[1498,551]),
      path('air',50,[1074,812],[1074,1040]),
      path('white',47,[1697,812],[1697,1040]),
      path('lockers',45,[820,745],[1045,745])
    ],
    sites:[site('A',73,1040,'Retour des infirmiers','Orderlies’ return'),site('B',1740,245,'Sortie de contrôle','Inspection exit')],
    flow:run(...STREET_ROUTES[SITE].slice(3),cells[3],cells[5],cells[7],cells[9],cells[10])
  };
}

const tau=2*Math.PI;
const black='#090c15', white='#f9ffff', honey='#ffde8e', cyan='#75fcff', red='#ff3928', go='#73f3af';
const frost='#8ed6e7', slate='#1f2c42', mineral='#485571', sand='#c0ac91', wheat='#f9e3b1';
const fog='#bdd0d6', ocean='#263840', umber='#331826', orange='#ff722b', copper='#af6037';
const olive='#515a3c', metal='#707b78', zinc='#b8c2bb', plum='#391d45', lilac='#cb85ff', wine='#79233c';
const chalk='#d0d5d9', ink='#1a2028', signal='#d1392b', gray='#7c8694';

function noise(n) {
  let s=n|0;
  return ()=>((s=Math.imul(s,1664525)+1013904223|0)>>>0)/4294967296;
}

function rect(c,x,y,w,h,fill) {
  c.fillStyle=fill;
  c.fillRect(Math.floor(x),Math.floor(y),Math.ceil(w),Math.ceil(h));
}

function plate(c,x,y,w,h,face,edge,shadow=black) {
  rect(c,x,y,w,h,shadow);
  rect(c,x,y,w-2,h-2,face);
  rect(c,x,y,2,h-2,edge);
  rect(c,x,y,w-2,2,edge);
}

function paint(c,tint,edge,width) {
  if(tint){ c.fillStyle=tint;c.fill(); }
  if(edge){ c.strokeStyle=edge;c.lineWidth=width;c.stroke(); }
}

function polygon(c,points,tint,edge,width=2) {
  c.beginPath();
  for(const [x,y] of points) c.lineTo(x,y);
  c.closePath();
  paint(c,tint,edge,width);
}

function stroke(c,points,tint,width=2) {
  c.beginPath();
  for(const [x,y] of points) c.lineTo(x,y);
  paint(c,null,tint,width);
}

function disc(c,x,y,rx,ry,tint,edge,width=2) {
  c.beginPath();
  c.ellipse(x,y,rx,ry,0,0,tau);
  paint(c,tint,edge,width);
}

function cut(c,x,y,w,h,r,tint,edge,width=2) {
  polygon(c,[[x+r,y],[x+w-r,y],[x+w,y+r],[x+w,y+h-r],[x+w-r,y+h],
    [x+r,y+h],[x,y+h-r],[x,y+r]],tint,edge,width);
}

function diamond(c,x,y,r,h,fill,edge,width=2) {
  polygon(c,[[x-r,y],[x,y-h],[x+r,y],[x,y+h]],fill,edge,width);
}

function light(c,x,y,r,tint) {
  const sh=c.createRadialGradient(x,y,0,x,y,r);
  sh.addColorStop(0,tint);
  sh.addColorStop(1,tint.slice(0,7)+'00');
  rect(c,x-r,y-r,2*r,2*r,sh);
}

function glow(c,x,y,r,tint) {
  light(c,x,y,r*6,tint+'72');
  rect(c,x-r,y-r,r*2,r*2,tint);
  rect(c,x-r*.45,y-r*.45,r*.9,r*.9,white);
}

function wash(c,x,y,w,h,colors) {
  const g=c.createLinearGradient(x,y,x,y+h);
  colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));
  rect(c,x,y,w,h,g);
}

function numbers(c,x,y,text,size,fill) {
  const bits=['111101101101111','010110010010111','111001111100111','111001111001111','101101111001001',
    '111100111001111','111100111101111','111001001001001','111101111101111','111101111001111'];
  const str=String(text);
  let u=x-(str.length*4-1)*size/2;
  for(const ch of str) {
    for(let i=0;i<15;i++) if(bits[ch][i]==='1') rect(c,u+(i%3)*size,y+Math.floor(i/3)*size,size,size,fill);
    u+=size*4;
  }
}

function hazards(c,x,y,w,tint=honey) {
  plate(c,x,y,w,13,tint,white);
  for(let i=0;i<w-14;i+=14)
    polygon(c,[[x+i,y+10],[x+i+6,y+1],[x+i+13,y+1],[x+i+7,y+10]],black);
}

function louvers(c,x,y,w,h,n,shine=gray) {
  plate(c,x,y,w,h,ink,shine);
  for(let i=1;i<=n;i++) {
    const v=y+h*i/(n+1);
    rect(c,x+3,v,w-6,3,black);
    rect(c,x+4,v-1,w-8,1,shine);
  }
}

const rubble=['#282329','#61564d','#5f5a4f','#676359','#716253','#63574b'];
const basalt=['#12191f','#31434d','#3a4b53','#324052','#374457','#45515a'];
const dark=['#101223','#2b3146','#33394d','#404555','#343a4b','#252d3b'];

function blocks(c,x,y,w,h,size,colors,rand) {
  const dh=Math.round(size*.58);
  rect(c,x,y,w,h,colors[0]);
  for(let row=0;row*dh<h;row++) for(let i=-size*.5*(row%2);i<w;i+=size) {
    const left=Math.max(i,0),bw=Math.min(w,i+size)-left-1,bh=Math.min(dh,h-row*dh)-1;
    if(bw<3||bh<3) continue;
    const u=x+left,v=y+row*dh;
    rect(c,u,v,bw,bh,colors[1+Math.floor(rand()*(colors.length-1))]);
    rect(c,u,v,bw,2,'#d7e4f326');
    rect(c,u,v+bh-2,bw,2,'#1b141d43');
    if(rand()<.4) rect(c,u+rand()*bw*.5,v+rand()*bh,bw*.36,2,'#1407204b');
  }
}

function angularIce(c,w,h,rand) {
  wash(c,0,0,w,h,['#83a1ba','#4b7093','#87bcd0']);
  for(let j=0;j<1700;j++) {
    const x=rand()*w,y=rand()*h,r=rand()*89;
    polygon(c,[[x-r,y],[x+r*.5,y-r*.7],[x+r,y+5],[x-r*.2,y+r*.24]],j%3?'#1a4a6c34':'#afffff3e');
    stroke(c,[[x-r,y],[x+r*.5,y-r*.7],[x+r,y+5]],'#e4ffff32');
  }
  for(let i=0;i<58;i++) {
    const u=w*rand(),v=h*rand();
    const line=[[u,v],[u+56,v+22],[u+37,v+47],[u+112,v+75]];
    stroke(c,line,'#3058789f',6);
    stroke(c,line,'#b9faed70',2);
  }
}

function ashCourt(c,w,h,rand) {
  blocks(c,0,0,w,h,47,rubble,rand);
  for(let i=0;i<410;i++) {
    const x=rand()*w,y=rand()*h;
    light(c,x,y,62+rand()*126,i%2?'#27251dbc':'#6767446d');
    for(let j=0;j<18;j++) {
      const u=x+rand()*95-48,v=y+rand()*57-24;
      rect(c,u,v,3+rand()*11,3+rand()*5,j%3?'#35382073':'#97956f55');
    }
  }
}

function passages(c,w,h,rand) {
  rect(c,0,0,w,h,'#101d27');
  for(let i=0;i<w;i+=48) {
    rect(c,i+4,0,41,h,'#223542');
    rect(c,i+7,0,6,h,'#475967');
    for(let y=0;y<h;y+=74) {
      cut(c,i+1,y+1,45,68,13,'#273b48',black,3);
      cut(c,i+6,y+4,35,60,11,null,'#506370');
      for(const x of [i+12,i+20,i+28]) rect(c,x,y+14,4,36,black+'81');
    }
  }
  // Jets of oil weave through the ribs of the underground structure.
  for(let i=0;i<70;i++) {
    const x=w*rand(),y=h*rand();
    const path=[];
    for(let j=0;j<36;j++) path.push([x+j*7+Math.sin(j*.5)*7,y+j*4+Math.cos(j*.35)*24]);
    stroke(c,path,'#10121f91',13);stroke(c,path,'#0806169b',7);
  }
}

function arenaDeck(c,w,h,rand) {
  rect(c,0,0,w,h,'#23121d');
  for(let j=0;j<h;j+=81) for(let i=0;i<w;i+=91) {
    const x=i+(j%2?0:-45);
    cut(c,x+2,j+2,86,76,15,'#351e29','#632d26');
    for(let k=0;k<4;k++) {
      const d=k*7;
      stroke(c,[[x+8+d,j+56],[x+43,j+16+d],[x+82-d,j+56]],'#60332e',3);
    }
    diamond(c,x+43,j+56,10,16,umber,'#925033');
    if(rand()<.21) light(c,x+43,j+56,45,'#f3472659');
  }
}

function asphalt(c,w,h,rand) {
  rect(c,0,0,w,h,'#222930');
  for(let y=0;y<h;y+=98) for(let x=0;x<w;x+=120) {
    plate(c,x,y,120,98,rand()<.48?'#3c4341':'#373d3e','#57625e');
    for(const i of [7,109]) for(const j of [7,86]) rect(c,x+i,y+j,4,4,ink);
    if(rand()<.37) {
      for(let j=0;j<8;j++) rect(c,x+15+j*11,y+25,6,40,'#19252b93');
      rect(c,x+12,y+43,95,5,'#4e5551');
    }
  }
  for(let j=0;j<144;j++) {
    const x=rand()*w,y=rand()*h;
    light(c,x,y,rand()*110+46,'#12171985');
    if(j%3===0) stroke(c,[[x,y],[x+12,y+35],[x+83,y+49]],'#6b79765f',2);
  }
}

function hex(c,x,y,r,s,body,rim) {
  polygon(c,[[x-r,y],[x-r*.5,y-s],[x+r*.5,y-s],[x+r,y],[x+r*.5,y+s],[x-r*.5,y+s]],body,rim,2);
}

function membrane(c,w,h,rand) {
  rect(c,0,0,w,h,'#110e21');
  for(let j=0;j<=h;j+=28) for(let i=0;i<=w+114;i+=114) {
    const x=i-(j/28%2?57:0), y=j;
    hex(c,x,y,36,26,'#281832','#492744');
    hex(c,x,y,26,18,'#201326','#411f3d');
    if(rand()<.19) disc(c,x,y,14,9,wine+'86','#6a375a');
  }
  for(let j=0;j<140;j++) light(c,rand()*w,rand()*h,rand()*113+62,j%2?'#c73b3c33':'#6537db5d');
}

function tiles(c,w,h,rand) {
  rect(c,0,0,w,h,'#3b454f');
  for(let x=0;x<w;x+=64) for(let y=0;y<h;y+=64) {
    plate(c,x,y,64,64,rand()<.4?'#727982':'#7b8187','#b8bcc0','#394350');
    if(rand()<.11) louvers(c,x+10,y+11,44,41,6,'#9b9e9d');
    else if(rand()<.3) {
      for(let i=0;i<7;i++) rect(c,x+9+i*5,y+47,3,6,'#5d6167');
    }
  }
}

function relief(c,b,world,rand) {
  const {w,h,x,y}=b;
  c.save();c.translate(x-w/2,y-h/2);c.beginPath();c.rect(0,0,w,h);c.clip();
  if(world===ICE) {
    wash(c,0,0,w,h,['#1f374a','#19374f','#070923']);
    for(let u=0;u<w;u+=10) {
      const a=rand()*h*.56;
      polygon(c,[[u,0],[u+15,0],[u+1,a]],u%30?'#709abb':'#9ed0e2');
      rect(c,u,0,2,a*.8,frost);
      polygon(c,[[u,h],[u+12,h],[u+5,h-rand()*h*.26]],'#335375');
    }
  } else if(world===ASH||world===HULL) {
    const trees=world===HULL;
    wash(c,0,0,w,h,trees?['#6f877a','#293532']:['#bcb293','#514943']);
    for(let u=0;u<w;u+=10) {
      const a=rand()*h*.48+h*.12;
      if(trees) {
        polygon(c,[[u-18,h],[u+3,a],[u+18,h]],'#1b2b26');
        for(let j=0;j<5;j++) rect(c,u+rand()*9,a+rand()*(h-a),8,4,'#405232');
      } else {
        rect(c,u+1,a,12,h-a,'#302d29');
        rect(c,u+1,a,2,h-a,'#8d775b');
      }
    }
    if(trees&&b.id!=='trees') {
      rect(c,0,0,w,h,'#0e181d');
      for(let i=0;i<w;i+=17) {
        const a=h*.42+rand()*h*.5;
        plate(c,i,h-a,13,a,olive,metal,black);
        rect(c,i+1,h-a,9,4,honey);
      }
    }
  } else if(world===SITE) {
    wash(c,0,0,w,h,['#131c24','#516479','#1e2128']);
    for(let i=0;i<w;i+=24) {
      rect(c,i,0,9,h,black);
      rect(c,i+2,0,2,h,gray);
      if(i%96===0) rect(c,i,0,7,h,red);
    }
  } else if(world===URNS) {
    wash(c,0,0,w,h,['#091d24','#050610','#192638']);
    for(let j=0;j<w*h/109;j++) rect(c,rand()*w,rand()*h,rand()*15+2,2,j%2?'#67899c5a':'#8781c046');
  } else {
    wash(c,0,0,w,h,world===HUNT?['#100f19','#572024','#fa723c']:['#140d24','#351630','#150f18']);
    for(let j=0;j<w*h/160;j++) rect(c,rand()*w,rand()*h,2,3,j%3?white:lilac);
    if(world===HUNT) for(let i=0;i<w;i+=35) {
      const depth=rand()*h*.67;
      polygon(c,[[i,0],[i+28,0],[i+12,depth]],black);
    }
  }
  if(world!==ICE) {
    for(const y of [0,h-8]) plate(c,0,y,w,8,ink,world===HUNT?copper:gray);
    for(const x of [0,w-7]) rect(c,x,0,7,h,black);
  }
  c.restore();
}

const surfaces={
  [ICE]:[angularIce,slate,frost,'#192837','#3e516b',30],
  [ASH]:[ashCourt,'#28201d','#b5966a','#46362b','#88785f',22],
  [URNS]:[passages,'#080e16','#819ba0','#172935','#475b64',28],
  [HUNT]:[arenaDeck,black,'#bf5d28','#38151a','#6b3428',28],
  [HULL]:[asphalt,black,'#9a9564','#2e3534','#616658',32],
  [GRAVITY]:[membrane,'#130d1d','#a05e70','#37172e','#4c2444',26],
  [SITE]:[tiles,ink,'#6b2120','#24262b','#afb8bf',36]
};

function marking(c,x,r,world,rand) {
  if(world===ICE) {
    rect(c,x-15,-r,3,r*2,slate);
    rect(c,x-12,-r,1,r*2,gray);
    for(const v of [3-r,r-7]) {
      rect(c,x-9,v,18,4,black);
      rect(c,x-6,v+1,12,2,cyan);
    }
    if(x%90===15) diamond(c,x,0,6,8,'#314361',frost);
  } else if(world===ASH) {
    for(let v=-r;v<r;) {
      const h=Math.min(r-v,Math.round(13+rand()*19));
      rect(c,x-10,v,20,h-1,rand()<.5?'#938167':'#8c785a');
      rect(c,x-10,v,20,1,'#ccb691');
      rect(c,x+9,v,1,h,'#493531');
      rect(c,x-10,v+h-1,20,1,'#453932');
      v+=h;
    }
  } else if(world===URNS) {
    for(const s of [-1,1]) {
      stroke(c,[[x-11,s*r],[x-11,s*(r-8)],[x+2,s*5]],'#132b35',6);
      stroke(c,[[x-9,s*r],[x-9,s*(r-8)],[x+4,s*5]],'#94abb2',2);
    }
    rect(c,x-14,-2,28,5,ocean);
    rect(c,x-8,-1,16,2,'#759fac');
  } else if(world===HUNT) {
    for(const v of [6-r,r-8]) {
      rect(c,x-14,v,28,3,'#211624');
      rect(c,x-10,v,20,2,orange);
    }
    stroke(c,[[x-8,-r*.51],[x+3,0],[x-8,r*.51]],'#482122',5);
    stroke(c,[[x-6,-r*.51],[x+6,0],[x-6,r*.51]],'#a45636',2);
  } else if(world===HULL) {
    for(const y of [2-r,r-5]) rect(c,x-15,y,30,3,'#fff0b68a');
    rect(c,x-14,-2,20,4,'#eac160');
    if(x%96===16) rect(c,x-13,-r,1,r*2,'#24263076');
  } else if(world===GRAVITY) {
    for(const s of [-1,1]) {
      stroke(c,[[x-13,s*(r-5)],[x,s*(r-9)],[x+13,s*(r-5)]],black,7);
      stroke(c,[[x-13,s*(r-5)],[x,s*(r-9)],[x+13,s*(r-5)]],lilac,2);
    }
    disc(c,x,0,10,7,plum,'#8e5967',3);
    if(x%78===13) disc(c,x,0,6,3,honey);
  } else {
    rect(c,x-18,-r,2,r*2,'#566376');
    rect(c,x-16,-r,1,r*2,'#dee5e9');
    for(const y of [3-r,r-7]) rect(c,x-18,y,36,4,signal);
    if(x%108===18) rect(c,x-10,-3,20,5,ink);
  }
}

function roads(c,layout,world,rand) {
  const [,edge,rim,dark,fill,gap]=surfaces[world];
  c.lineCap=c.lineJoin='round';
  for(const [color,padding] of [[edge,13],[rim,9],[dark,4],[fill,-4]])
    for(const lane of layout.paths) stroke(c,lane.points,color,lane.width+padding);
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

function court(c,world) {
  c.save();c.translate(820,758);
  if(world===ICE) {
    c.scale(1,.64);
    cut(c,-136,-136,272,272,23,slate,black,8);
    cut(c,-126,-126,252,252,19,null,frost,3);
    for(let j=0;j<4;j++) {
      for(let i=0;i<5;i++) {
        const u=i*43-107;
        plate(c,u,-109,40,44,mineral,frost);
        rect(c,u+6,-101,19,4,cyan);
        rect(c,u+6,-97,4,19,cyan);
      }
      c.rotate(tau/4);
    }
    diamond(c,0,0,59,59,'#101928',frost,4);
    diamond(c,0,0,30,30,slate,cyan,4);
  } else if(world===ASH) {
    c.scale(1,.62);
    disc(c,0,0,158,158,'#6d614b','#2c251f',8);
    for(const r of [152,141,111,72]) disc(c,0,0,r,r,null,sand,4);
    for(let i=0;i<24;i++) {
      stroke(c,[[0,113],[0,141]],'#362925',3);
      if(i%3===0) polygon(c,[[-14,43],[0,106],[14,43],[0,6]],'#ad8f63','#564836');
      c.rotate(tau/24);
    }
    stroke(c,[[77,-117],[48,-86],[58,-71],[21,-62],[35,-24]],'#382c26',6);
  } else if(world===URNS) {
    c.scale(1,.53);
    disc(c,0,0,167,167,'#374953',black,7);
    for(let j=0;j<30;j++) {
      polygon(c,[[0,98],[2,143],[12,157],[18,151],[16,106]],'#182636','#8d9fa3',2);
      c.rotate(tau/30);
    }
    for(const r of [78,69,53]) disc(c,0,0,r,r,ocean,'#8298a7',3);
    disc(c,0,0,44,44,black);
    light(c,11,0,46,'#51809e91');
  } else if(world===HUNT) {
    c.scale(1,.63);
    disc(c,0,0,188,188,'#331824',black,9);
    for(const r of [180,126,118]) disc(c,0,0,r,r,null,orange,3);
    for(let j=0;j<36;j++) {
      stroke(c,[[0,130],[0,178]],copper,4);
      if(j%12===0) {
        polygon(c,[[0,15],[-47,107],[0,90],[47,107]],'#7e3123','#f48226',4);
        diamond(c,0,149,10,16,honey);
      }
      c.rotate(tau/36);
    }
  } else if(world===HULL) {
    plate(c,-128,-80,256,160,'#484e49',black);
    for(let i=-1;i<=1;i++) {
      plate(c,-109,i*41-20,218,40,'#565e57',zinc);
      for(const x of [-101,94]) rect(c,x,i*41-13,6,26,black);
    }
    for(const s of [-1,1]) {
      hazards(c,-114,s*68-6,228);
      stroke(c,[[s*72,-28],[s*51,0],[s*72,28]],honey,8);
    }
    numbers(c,0,-23,'07',9,white);
  } else if(world===GRAVITY) {
    c.scale(1,.66);
    hex(c,0,0,161,131,'#491e39',black);
    for(let i=0;i<3;i++) hex(c,0,0,149-i*11,122-i*10,plum,i===2?lilac:wine);
    for(let j=0;j<6;j++) {
      stroke(c,[[-33,-78],[0,-45],[32,-78]],'#ea885f',9);
      disc(c,0,-109,7,7,white,wine);
      c.rotate(tau/6);
    }
  } else {
    cut(c,-128,-83,256,166,19,ink,black,5);
    cut(c,-118,-73,236,146,12,'#afb4b2',signal,4);
    for(const v of [-58,47]) rect(c,-91,v,182,12,signal);
    for(const u of [-100,91]) for(let j=0;j<5;j++) rect(c,u,-32+j*14,9,7,black);
    numbers(c,0,-31,19,12,ink);
  }
  c.restore();
}

function terrain(world) {
  return (c,d,layout)=>{
    const rand=noise(618);
    c.save();
    surfaces[world][0](c,d.worldW,d.worldH,rand);
    c.translate(0,FOOT);
    for(const b of layout.landmarks) {
      if(b.kind==='plinth'&&!b.id.startsWith('outer-')) relief(c,b,world,rand);
      else light(c,b.x,b.y,Math.min(235,b.w+45),'#010313e9');
    }
    roads(c,layout,world,rand);
    court(c,world);
    for(let i=0;i<14000;i++)
      rect(c,rand()*d.worldW,rand()*d.worldH-FOOT,3+rand()*7,2,i%2?'#1a00131c':'#fff9ec15');
    c.restore();
  };
}

// Bouvetøya. A stepped pressure system, each tier seated on independent
// runners. The blue inscriptions follow the direction of the stone teeth.
function frostEdge(c,x,y,w,rand) {
  rect(c,x,y,w,5,frost);
  for(let i=0;i<w-7;i+=8) {
    const h=3+rand()*12;
    polygon(c,[[x+i,y+2],[x+i+8,y+2],[x+i+2,y+h]],'#90cedf');
    rect(c,x+i,y,7,3,white);
  }
}

function glyph(c,x,y,w,accent) {
  c.save();c.translate(x,y);c.scale(w/24,w/24);
  cut(c,-12,-15,24,30,4,'#121d33',mineral,2);
  stroke(c,[[-7,1],[-7,-9],[6,-9],[6,9],[-6,9],[-6,4],[0,4],[0,-4]],accent,2.7);
  c.restore();
}

function iceWheel(c,x,y,r) {
  c.save();c.translate(x,y);
  disc(c,0,0,r,r,slate,black,4);
  disc(c,0,0,r-4,r-4,null,frost,3);
  for(let j=0;j<12;j++) {
    polygon(c,[[-4,r*.36],[-8,r*.8],[2,r*.91],[7,r*.64]],j%3===0?cyan:mineral,black);
    c.rotate(tau/12);
  }
  diamond(c,0,0,r*.42,r*.42,black,frost,3);
  diamond(c,0,0,r*.19,r*.19,cyan);
  light(c,0,0,r*.73,'#15d0f456');
  c.restore();
}

function icePost(c,x,y,w,h,rand) {
  blocks(c,x-w/2,y-h,w,h,16,dark,rand);
  for(const s of [-1,1]) plate(c,x+s*(w*.5-5)-4,y-h,8,h,slate,gray);
  polygon(c,[[x-w/2,y-h],[x,y-h-23],[x+w/2,y-h]],slate,black,3);
  for(const v of [3-h,19-h,-20]) plate(c,x-w/2-4,y+v,w+8,11,mineral,frost);
  frostEdge(c,x-w/2-3,y+3-h,w+6,rand);
  for(let i=50;i<h-24;i+=26) glyph(c,x,y-h+i,19,cyan);
}

function iceArt(c,b) {
  const r=b.w/2,rand=noise(b.x+b.y);
  if(b.id==='pass') {
    for(const s of [-1,1]) {
      const x=s*(r-8);
      plate(c,x-9,-84,18,84,slate,frost);
      glow(c,x,-67,5,b.opened?go:honey);
    }
    if(!b.opened) {
      for(let j=0;j<3;j++) {
        const x=16-r+25*j;
        plate(c,x,-75,25,74,mineral,frost);
        glyph(c,x+12,-43,17,cyan);
      }
      frostEdge(c,12-r,-77,b.w-24,rand);
    }
  } else if(b.id==='temple') {
    for(let i=0;i<6;i++) {
      const w=r-16*i;
      blocks(c,-w,-27-i*27,w*2,27,19,dark,rand);
      plate(c,-w-2,-30-i*27,w*2+4,10,mineral,frost);
      if(i%2===0) frostEdge(c,-w,-31-i*27,w*2,rand);
      for(const s of [-1,1]) for(let u=63;u<w-7;u+=24)
        glyph(c,s*u,-11-i*27,14,cyan);
    }
    for(const s of [-1,1]) icePost(c,s*48,-122,27,70,rand);
    iceWheel(c,0,-169,48);
    for(let i=0;i<12;i++) {
      const w=30+i*3;
      plate(c,-w,-119+i*10,w*2,12,mineral,'#b1d1d6');
      for(const s of [-1,1]) rect(c,s*(w-7),-118+i*10,3,7,cyan);
    }
    for(const s of [-1,1]) {
      const path=[[s*32,-119],[s*64,-5]];
      stroke(c,path,black,8);stroke(c,path,frost,4);
    }
    light(c,0,-139,79,'#35ddf14f');
  } else if(b.id==='drum'||b.id==='ring') {
    icePost(c,0,0,b.w*.75,b.id==='drum'?137:88,rand);
    iceWheel(c,0,-r-6,r-4);
  } else if(b.id==='glyph'||b.id==='spine'||b.id==='step') {
    const low=b.id==='step';
    for(let i=-1;i<=1;i++) {
      const h=low?(i?51:82):i?(b.id==='spine'?146:105):166;
      icePost(c,i*b.w*.33,-2,b.w*.29,h,rand);
    }
    if(!low) iceWheel(c,0,-59,33);
  } else icePost(c,0,-3,b.w-9,b.h+7,rand);
}

// Engineer necropolis. Low sun picks out a processional arch, a broken
// ambulatory, eroded funerary stelae and cypresses powdered with grey ash.
const ochre='#92775c', stone='#706357', shade='#2c2526';

function column(c,x,y,w,h) {
  const left=x-w/2;
  plate(c,left,y-h,w,h,stone,sand,shade);
  for(let u=left+5;u<left+w-3;u+=6) {
    rect(c,u,y-h,3,h,'#4e4442');rect(c,u-1,y-h,1,h,wheat);
  }
  for(const v of [y-h,y-h+10,y-19,y-8]) plate(c,left-6,v,w+12,9,ochre,sand,shade);
}

function vault(c,x,y,w,h,rand) {
  const r=w*.5,cy=y-h+r;
  disc(c,x,cy,r,r,shade,'#937f66',9);
  rect(c,x-r,cy,w,h-r,shade);
  for(let j=1;j<=13;j++) {
    const a=Math.PI*j/14,dx=Math.cos(a),dy=-Math.sin(a);
    stroke(c,[[x+r*dx,cy+r*dy],[x+(r+12)*dx,cy+(r+12)*dy]],j%2?sand:stone,5);
  }
  for(const s of [-1,1]) column(c,x+s*r,y,17,h-r+3);
  for(let i=0;i<15;i++) {
    const u=x+(rand()-.5)*w*.73,v=y-rand()*12-2;
    rect(c,u,v,10,5,'#52423b');
  }
}

function relic(c,x,y,w,h) {
  c.save();c.translate(x,y);c.scale(w/70,h/110);
  polygon(c,[[-32,0],[-27,-27],[-9,-39],[9,-39],[26,-26],[32,0]],stone,shade,4);
  polygon(c,[[-5,-38],[-21,-71],[-15,-101],[0,-108],[19,-93],[18,-63],[7,-37]],'#8f8271',shade,4);
  polygon(c,[[0,-108],[19,-93],[18,-63],[7,-37],[3,-69]],'#554943');
  polygon(c,[[-5,-96],[-21,-71],[0,-75]],sand);
  stroke(c,[[-16,-75],[1,-72],[14,-76]],shade,4);
  stroke(c,[[-4,-72],[-9,-56],[3,-55]],sand,3);
  stroke(c,[[5,-104],[0,-89],[6,-81],[-3,-78]],shade,2);
  for(let i=0;i<4;i++) rect(c,-21+i*12,-20,6,16,'#4e4541');
  c.restore();
}

function cypress(c,x,y,w,h,rand) {
  rect(c,x-5,y-h*.42,10,h*.42,shade);
  polygon(c,[[x,y-h],[x-w*.44,y-h*.47],[x-w*.38,y-17],[x,y-8],[x+w*.43,y-22],[x+w*.41,y-h*.63]],'#393a2a',shade,3);
  for(let j=0;j<98;j++) {
    const k=rand();
    const u=x+(rand()-.5)*w*(.15+k*.71),v=y-h+12+k*(h-35);
    rect(c,u,v,3+rand()*8,3+rand()*6,j%4?(u<x?'#75724c':'#464936'):'#a49975');
  }
}

function ashArt(c,b) {
  const r=b.w/2,rand=noise(b.x);
  if(b.id==='pass') {
    for(const s of [-1,1]) {
      column(c,s*(r-7),-2,16,87);
      diamond(c,s*(r-7),-77,6,11,b.opened?go:honey,shade);
    }
    if(!b.opened) {
      blocks(c,14-r,-72,b.w-28,72,16,rubble,rand);
      plate(c,10-r,-79,b.w-20,13,stone,sand,shade);
      disc(c,0,-34,24,24,shade,ochre,4);
      diamond(c,0,-34,9,18,stone,wheat);
    }
  } else if(b.id==='nave') {
    blocks(c,-r,-149,b.w,149,18,rubble,rand);
    polygon(c,[[4-r,-148],[-73,-212],[0,-244],[71,-214],[r-4,-148]],stone,shade,6);
    stroke(c,[[-r,-152],[-72,-214],[0,-246],[72,-214],[r,-152]],sand,4);
    for(let i=-6;i<=6;i++) {
      const h=221-9*Math.abs(i);
      rect(c,i*14-4,-h,8,h-153,shade);
      rect(c,i*14-3,-h,2,h-153,ochre);
    }
    plate(c,-r-4,-158,b.w+8,16,stone,sand,shade);
    for(const s of [-1,1]) {
      vault(c,83*s,-8,55,107,rand);
      relic(c,s*83,-10,49,91);
      column(c,s*(r-9),-5,21,s===1?150:177);
      column(c,s*52,-7,15,164);
    }
    vault(c,0,-8,68,124,rand);
    disc(c,0,-166,28,28,shade,sand,4);
    for(let j=0;j<8;j++) {
      const a=j*tau/8;
      stroke(c,[[0,-166],[24*Math.cos(a),-166+24*Math.sin(a)]],ochre,3);
    }
    disc(c,0,-166,9,9,wheat);
    for(let j=0;j<5;j++) plate(c,-32-6*j,-23+j*5,64+j*12,7,stone,sand,shade);
  } else if(b.id==='arcade'||b.id==='tower') {
    const count=b.id==='arcade'?3:2;
    for(let j=0;j<count;j++){
      const w=b.w/count,x=(j+.5)*w-r;
      const h=105+j*23;
      blocks(c,x-w/2,-h,w,h,13,rubble,rand);
      vault(c,x,-6,w-20,h-29,rand);
      plate(c,x-w/2-3,-h,w+6,10,stone,sand,shade);
      column(c,x-w*.34,-h,12,17+rand()*46);
    }
  } else if(b.id==='shrine') {
    for(const s of [-1,1]) column(c,s*(r-22),-5,28,143);
    plate(c,-r,-164,b.w,23,stone,sand,shade);
    relic(c,0,-15,86,121);
    for(let i=0;i<3;i++) plate(c,-51-6*i,-16+i*6,102+i*12,7,stone,sand,shade);
  } else if(b.kind==='planter') {
    for(const i of [-1,1,0]) cypress(c,i*r*.51,i?-24:-2,r*.95,i?100:156,rand);
  } else if(b.id==='urn'||b.id==='grave') {
    const n=b.id==='urn'?3:1;
    for(let i=0;i<n;i++) {
      const x=(i-(n-1)/2)*44;
      disc(c,x,-37,21,32,stone,shade,3);
      disc(c,x,-61,13,7,shade,sand,4);
      plate(c,x-18,-15,36,13,stone,sand,shade);
      for(const v of [-50,-43]) rect(c,x-16,v,32,4,ochre);
    }
  } else if(b.id==='column') column(c,0,0,53,124);
  else {
    column(c,0,-3,b.w-21,63);
    relic(c,0,-65,b.w*.85,b.id==='bust'?96:84);
  }
}

// LV-223. An invented angular stone head is carved into the ventilation
// dome. The urns are opaque vessels, completely separate from the oil.
function ampoule(c,x,y,r,h) {
  const colors=['#142833','#273f49','#5c747b','#2d4347','#091922'];
  disc(c,x,y-5,r*.86,7,black,'#34414a');
  polygon(c,[[x-r*.79,y-4],[x-r,y-h*.64],[x-r*.52,y-h+13],[x+r*.52,y-h+13],
    [x+r,y-h*.64],[x+r*.79,y-4]],ocean,black,4);
  for(let j=0;j<5;j++) rect(c,x-r*.79+j*r*.32,y-h*.65,r*.32+1,h*.65-8,colors[j]);
  for(let j=0;j<4;j++) {
    const w=r*(.55+j*.09);
    plate(c,x-w,y-h+11+j*5,2*w,7,ocean,'#728287');
  }
  disc(c,x,y-h+7,r*.61,6,black,fog,2);
  for(const v of [17,21]) rect(c,x-r*.74,y-v,r*1.48,2,'#80928b');
}

function head(c,x,y) {
  c.save();c.translate(x,y);
  // A chipped brow, one polished cheek and a blank ceremonial mask.
  polygon(c,[[-64,-87],[-69,-138],[-48,-190],[-22,-204],[30,-200],[61,-168],
    [67,-106],[53,-58],[24,-25],[-19,-25],[-54,-56]],'#667177',black,5);
  polygon(c,[[-63,-134],[-47,-187],[-20,-200],[17,-194],[41,-164],[21,-117]],'#959d9c');
  polygon(c,[[16,-194],[57,-167],[64,-111],[49,-69],[28,-52],[33,-109]],'#454e58');
  polygon(c,[[-61,-109],[-31,-93],[-7,-85],[-17,-54],[-52,-76]],'#91a2a1');
  polygon(c,[[1,-90],[35,-101],[52,-81],[21,-49],[1,-62]],'#555c61');
  polygon(c,[[-64,-143],[-10,-129],[34,-135],[60,-147],[44,-105],[-13,-90],[-53,-105]],'#313940');
  stroke(c,[[-51,-111],[-26,-104],[-9,-108],[12,-103],[43,-112]],black,7);
  polygon(c,[[-8,-123],[-24,-78],[-10,-71],[5,-79]],'#7d9196',ocean,3);
  polygon(c,[[-8,-123],[-13,-82],[-24,-78]],fog);
  stroke(c,[[-29,-56],[-12,-59],[21,-57]],'#252b32',5);
  stroke(c,[[-22,-49],[-3,-50],[14,-48]],'#97a5a1',3);
  stroke(c,[[18,-197],[4,-169],[18,-160],[-2,-141]],'#414945',3);
  for(const k of [-1,1]) for(let i=0;i<5;i++)
    rect(c,k*58-6,-135+i*10,12,4,'#343c42');
  c.restore();
}

function archRibs(c,w,h) {
  for(let j=0;j<6;j++) {
    const r=w*.49-j*8;
    const curve=[[-r,-5],[-r,36-h],[-r*.67,17-h],[-r*.41,6-h],[0,-h],[r*.41,6-h],[r*.67,17-h],[r,36-h],[r,-5]];
    stroke(c,curve,black,11);
    stroke(c,curve,j%3===1?'#8199a3':'#425861',6);
    stroke(c,curve,'#253239',2);
  }
}

function domeArt(c,b) {
  const r=b.w*.5,rand=noise(b.x+b.y);
  if(b.id==='pass') {
    for(const s of [-1,1]) {
      const x=s*(r-8);
      plate(c,x-9,-90,18,90,ocean,fog);
      glow(c,x,-68,4,b.opened?go:cyan);
    }
    if(!b.opened) {
      archRibs(c,90,77);
      disc(c,0,-38,15,17,black,fog);
      disc(c,0,-38,7,7,'#75a4ad');
    }
  } else if(b.id==='idol') {
    disc(c,0,-101,r-9,105,black,ocean,9);
    blocks(c,-r,-98,b.w,98,15,basalt,rand);
    archRibs(c,b.w,232);
    for(const s of [-1,1]) {
      ampoule(c,s*105,-11,19,84);
      ampoule(c,s*69,-5,13,65);
    }
    head(c,0,-4);
    for(let i=0;i<5;i++) plate(c,-37-6*i,-28+i*6,74+12*i,7,ocean,gray);
    light(c,-41,-121,109,'#749db140');
  } else if(b.id==='ribs') {
    blocks(c,-r,-94,b.w,94,13,basalt,rand);
    archRibs(c,b.w,171);
    ampoule(c,0,-6,32,114);
  } else if(b.id==='ledge'||b.id==='jaw') {
    for(let i=-2;i<3;i++) {
      const h=174-Math.abs(i)*16;
      plate(c,13*i-6,-h,13,h,ocean,fog);
      for(let k=0;k<6;k++) rect(c,13*i-4,9-h+14*k,8,7,black);
    }
    disc(c,0,-63,23,23,ocean,black,4);
    disc(c,0,-63,13,13,null,fog,2);
    if(b.id==='jaw') {
      // The lock pivots around the same axle as the five ribs.
      for(const s of [-1,1]) {
        const arm=[[s*16,-51],[s*42,-101],[s*40,-140],[s*21,-157],[s*14,-136]];
        stroke(c,arm,black,17);
        stroke(c,arm,fog,10);
        stroke(c,arm,ocean,5);
        disc(c,s*42,-101,10,10,black,fog,3);
        disc(c,s*42,-101,4,4,cyan);
        for(let i=0;i<3;i++)stroke(c,[[s*32,-111-i*9],[s*21,-113-i*9]],fog,4);
      }
      stroke(c,[[-11,-64],[0,-75],[11,-64],[0,-53],[-11,-64]],cyan,4);
    }
  } else if(b.id==='probe') {
    for(const s of [-1,1]) stroke(c,[[s*46,-2],[0,-85]],honey,6);
    stroke(c,[[0,-2],[0,-101]],orange,6);
    cut(c,-26,-123,52,47,9,'#836f47',black,4);
    disc(c,0,-101,14,14,ocean,honey,3);
    glow(c,0,-101,6,cyan);
  } else {
    const count=r>72?4:3,w=b.w/count;
    plate(c,-r,-31,b.w,31,slate,gray);
    for(let i=0;i<count;i++) {
      const x=(i+.5)*w-r;
      ampoule(c,x,-23,w*.44,Math.min(b.h,87)+rand()*41);
      if(i%2) disc(c,x,-12,w*.39,4,black);
    }
    for(let i=0;i<2;i++) stroke(c,[[9-r,-12+i*7],[7,-16+i*8],[r-5,-9+i*6]],black,3);
  }
}

// Three trophy bays. Materials distinguish a painted wooden round shield,
// a curved blade in its cradle and a salvaged aluminium propeller.
const coal='#180e19', steel='#43404a', brass='#d49148';
function talon(c,x,y,h,s) {
  c.save();c.translate(x,y);c.scale(s,1);
  polygon(c,[[-11,0],[-18,-h*.63],[8,-h],[10,-h*.62],[21,-16],[11,1]],steel,coal,4);
  polygon(c,[[-13,-h*.64],[7,4-h],[-4,-h*.6],[1,-10],[-8,-10]],copper);
  for(let i=0;i<5;i++) {
    const v=-h*.54+i*13;
    stroke(c,[[-11,v],[2,v+5],[14,v]],coal,5);
    stroke(c,[[-11,v],[2,v+5],[14,v]],i%2?orange:brass,2);
  }
  c.restore();
}

function trophyBase(c,w,h) {
  const r=w*.5;
  cut(c,7-r,24-h,w-14,h-39,19,'#351a23',coal,7);
  cut(c,18-r,35-h,w-36,h-65,17,null,copper,4);
  light(c,0,-h*.49,r,'#df442057');
  for(const s of [-1,1]) {
    talon(c,s*(r-18),-8,h,s);
    glow(c,s*(r-19),-31,5,orange);
  }
  for(let i=0;i<3;i++) {
    const u=r-22+i*9;
    plate(c,-u,-34+i*11,2*u,12,steel,i===0?orange:copper);
  }
}

function shield(c,x,y,r) {
  c.save();c.translate(x,y);
  disc(c,0,0,r,r,'#68452c',black,5);
  for(let i=-5;i<6;i++) {
    const u=r*i/6,d=Math.sqrt(r*r-u*u);
    rect(c,u,-d,3,d*2,coal);
    rect(c,u+3,-d,1,d*2,'#d58d54');
  }
  for(let j=0;j<4;j++) {
    polygon(c,[[0,-10],[-r*.67,-r*.52],[-r*.38,-r*.78],[r*.1,-r*.83]],j%2?'#8f221ccb':'#eee5c79c');
    c.rotate(tau/4);
  }
  for(let i=0;i<16;i++) {
    boxStud(c,0,-r*.88);
    c.rotate(tau/16);
  }
  disc(c,0,0,r-4,r-4,null,brass,5);
  disc(c,0,0,r*.31,r*.31,steel,coal,3);
  disc(c,-4,-5,r*.18,r*.16,zinc);
  c.restore();
}

function boxStud(c,x,y) {
  rect(c,x-4,y-4,9,9,coal);
  rect(c,x-2,y-2,5,5,honey);
}

function curvedBlade(c,x,y,direction) {
  c.save();c.translate(x,y);c.scale(direction,1);c.rotate(-.43);
  polygon(c,[[-32,-4],[29,-2],[70,-8],[91,-16],[81,-4],[51,5],[1,8],[-34,7]],zinc,black,3);
  stroke(c,[[-31,5],[14,5],[53,1],[84,-10]],white,3);
  plate(c,-74,-7,43,15,umber,brass,coal);
  for(let i=-70;i<=-40;i+=8) diamond(c,i,0,4,5,brass);
  disc(c,-31,0,5,15,copper,honey,2);
  c.restore();
}

function propeller(c,x,y,r) {
  c.save();c.translate(x,y);c.rotate(-.28);
  for(let j=0;j<3;j++) {
    polygon(c,[[0,-r+4],[13,-r+20],[14,-r*.39],[3,-4],[-7,-6],[-8,-r*.69],[-6,-r+11]],metal,black,4);
    polygon(c,[[0,9-r],[11,21-r],[10,-r*.4],[3,-14]],chalk);
    stroke(c,[[-6,-r+17],[10,-r+22]],honey,6);
    c.rotate(tau/3);
  }
  disc(c,0,0,20,20,gray,black,4);
  disc(c,0,0,12,12,signal,white,2);
  c.restore();
}

function arenaArt(c,b) {
  const r=b.w/2;
  if(b.id==='pass') {
    for(const s of [-1,1]) {
      talon(c,s*(r-9),0,100,s);
      glow(c,s*(r-9),-67,5,b.opened?go:red);
    }
    if(!b.opened) {
      for(let i=-2;i<3;i++) {
        const x=i*18;
        polygon(c,[[x-9,-60],[x,-85],[x+9,-60],[x+8,0],[x-8,0]],steel,black,3);
        rect(c,x-2,-63,4,39,orange);
      }
      plate(c,9-r,-26,b.w-18,13,umber,brass);
    }
  } else if(b.id==='blade') {
    trophyBase(c,b.w,221);
    disc(c,0,-129,71,71,coal,copper,4);
    disc(c,0,-129,62,62,null,red,2);
    for(let i=0;i<7;i++) {
      const angle=Math.PI*i/6;
      diamond(c,79*Math.cos(angle),-129-79*Math.sin(angle),5,13,brass,coal);
    }
    for(const x of [-52,52]) plate(c,x-6,-109,12,79,copper,brass);
    curvedBlade(c,0,-116,-1);
    curvedBlade(c,0,-116,1);
    diamond(c,0,-184,12,24,orange,coal,3);
    light(c,0,-185,60,'#ff40147b');
    for(let i=-2;i<3;i++) boxStud(c,23*i,-24);
  } else if(b.id==='shield'||b.id==='flight') {
    trophyBase(c,b.w,b.id==='shield'?181:186);
    if(b.id==='shield') shield(c,0,-100,66);
    else propeller(c,0,-106,71);
  } else if(b.id==='brazier'||b.id==='flame') {
    for(const s of [-1,1]) talon(c,s*(r-17),0,119,s);
    plate(c,-r,-30,b.w,29,steel,copper);
    for(let i=-2;i<=2;i++) {
      const x=i*13,h=96-Math.abs(i)*16;
      polygon(c,[[x-10,-38],[x+6,-h-21],[x+7,-37]],orange);
      diamond(c,x,-53,7,h*.29,honey);
    }
    light(c,0,-67,87,'#ff3e0ab3');
    disc(c,0,-35,r*.77,10,copper,brass,3);
  } else if(b.id==='west') {
    talon(c,-17,0,174,-1);talon(c,17,0,174,1);
    diamond(c,0,-83,30,58,coal,copper,4);
    diamond(c,0,-83,12,31,red);
  } else {
    const rows=b.id==='gallery'?6:4;
    for(let j=0;j<rows;j++) {
      const u=r-6*j,v=-19-j*19;
      plate(c,-u,v,2*u,20,steel,copper);
      for(let x=14-u;x<u-12;x+=22) {
        rect(c,x,v+5,16,12,coal);
        rect(c,x+3,v+8,10,3,j%3?brass:orange);
      }
    }
    for(const s of [-1,1]) talon(c,s*(r-14),-3,rows*23,s);
  }
}

// Stargazer. A green hangar built around an open mobile lifting frame.
// The compact foreign hull sits above the pit on movable saddles.
const army='#414c39', tarp='#767652', stripe='#d9b966', cyanLamp='#8edcf0';
function crate(c,x,y,w,h,tint) {
  plate(c,x,y-h,w,h,tint,zinc);
  for(let i=4;i<w-10;i+=9) {
    rect(c,x+i,y-h+5,5,h-10,black+'72');
    rect(c,x+i+5,y-h+5,2,h-10,zinc+'72');
  }
  for(const u of [x+5,x+w-15]) plate(c,u,y-h,10,h,army,metal);
  for(const v of [y-h,y-9]) plate(c,x-3,v,w+6,10,army,metal);
  plate(c,x+w*.5-13,y-h*.51,26,12,ink,gray);
  rect(c,x+w*.5-10,y-h*.51+3,18,4,white);
}

function truss(c,x,y,w,h) {
  plate(c,x-w/2,y-h,w,h,army,tarp);
  for(let j=0;j<h-30;j+=34) {
    const v=y-h+j,u=w*.42;
    rect(c,x-u,v+3,u*2,27,ink);
    stroke(c,[[x-u,v+2],[x+u,v+30]],zinc,3);
    stroke(c,[[x+u,v+2],[x-u,v+30]],metal,4);
  }
  plate(c,x-w/2-5,y-21,w+10,20,olive,zinc);
  hazards(c,x-w/2-4,y-15,w+8);
}

function hull(c) {
  for(const s of [-1,1]) {
    truss(c,s*149,-5,37,202);
    plate(c,s*69-24,-65,48,62,metal,zinc);
    hazards(c,s*69-22,-23,44);
  }
  plate(c,-168,-210,336,31,army,metal);
  for(let j=0;j<17;j++) {
    const u=j*19-161;
    rect(c,u,-205,16,21,ink);
    stroke(c,[[u,-205],[u+16,-184]],tarp,4);
  }
  for(const s of [-1,1]) {
    const x=s*84;
    plate(c,x-31,-191,62,17,metal,zinc);
    rect(c,x-26,-187,51,7,cyan);
    glow(c,x,-183,4,cyan);
  }
  for(const sign of [-1,1]) {
    c.save();c.scale(sign,1);
    polygon(c,[[4,-62],[34,-122],[72,-134],[131,-160],[117,-86],[75,-51]],'#192932',black,5);
    polygon(c,[[38,-104],[74,-131],[125,-153],[116,-106],[72,-71]],'#637881');
    polygon(c,[[65,-106],[116,-137],[106,-102],[72,-87]],'#28363e',black,4);
    for(let j=0;j<5;j++) {
      const x=77+j*7;
      stroke(c,[[x,-105-j*4],[x-6,-93-j*4]],'#87b1b8',3);
    }
    stroke(c,[[45,-69],[86,-81],[111,-91]],cyanLamp,3);
    for(let i=0;i<3;i++) rect(c,74+i*6,-68-3*i,4,6,red);
    c.restore();
  }
  polygon(c,[[-56,-92],[-33,-136],[0,-160],[33,-136],[56,-92],[28,-43],[0,-26],[-28,-43]],'#3e5660',black,5);
  polygon(c,[[-51,-92],[-28,-131],[0,-155],[-13,-108],[-5,-36]],'#78929a');
  polygon(c,[[0,-33],[7,-103],[43,-92],[24,-55]],'#23323c');
  polygon(c,[[-34,-99],[-21,-132],[0,-142],[21,-132],[34,-99],[0,-87]],'#111e2a',black,4);
  stroke(c,[[-23,-111],[-10,-127],[15,-129]],cyanLamp,4);
  for(let j=0;j<4;j++) stroke(c,[[-19,-74+7*j],[0,-69+7*j],[19,-74+7*j]],black,3);
  light(c,-18,-110,66,'#6be3ed63');
  for(const x of [-145,145]) glow(c,x,-208,5,orange);
}

function hangarArt(c,b) {
  const r=b.w/2;
  if(b.id==='pass') {
    for(const s of [-1,1]) {
      const x=s*(r-6);
      plate(c,x-9,-74,18,74,army,tarp);
      glow(c,x,-59,6,b.opened?go:red);
    }
    if(!b.opened) {
      for(let i=0;i<6;i++) plate(c,12-r,-73+12*i,b.w-24,12,metal,zinc);
      hazards(c,10-r,-21,b.w-20);
    }
  } else if(b.id==='hull') hull(c);
  else if(b.id==='hoist'||b.id==='gantry') {
    const s=b.id==='hoist'?1:-1;
    truss(c,-s*21,-3,51,197);
    plate(c,2-r,-201,b.w-4,31,army,zinc);
    hazards(c,4-r,-193,b.w-8);
    cut(c,-s*21-29,-165,58,52,10,olive,black,4);
    plate(c,-s*21-20,-156,40,25,'#253f51',cyanLamp);
    rect(c,s*40-2,-171,5,78,black);
    rect(c,s*44,-171,2,78,zinc);
    disc(c,s*40,-88,13,13,ink,honey,3);
    stroke(c,[[s*40,-76],[s*40,-57],[s*28,-53],[s*25,-65]],stripe,5);
    glow(c,-s*34,-204,5,red);
  } else if(b.id==='van'||b.id==='truck') {
    for(const x of [-r*.63,r*.63]) {
      disc(c,x,-19,20,20,ink,black,5);
      disc(c,x,-19,10,10,gray);
    }
    polygon(c,[[1-r,-28],[7-r,-67],[39-r,-91],[r-3,-91],[r,-28]],olive,black,5);
    polygon(c,[[12-r,-65],[39-r,-87],[68-r,-87],[68-r,-65]],'#213a4b',gray);
    rect(c,37-r,-79,19,4,cyanLamp);
    plate(c,7,-95,r-9,62,tarp,metal);
    for(let i=12;i<r-6;i+=18) rect(c,i,-90,4,53,army);
    glow(c,12-r,-47,5,honey);
  } else if(b.id==='latch'||b.id==='post') {
    truss(c,0,0,b.w-16,b.h+7);
    plate(c,8-r,-121,b.w-16,52,ink,gray);
    numbers(c,0,-108,b.id==='latch'?7:8,5,honey);
    glow(c,0,-b.h-7,5,red);
  } else if(b.id==='vent') {
    plate(c,2-r,-78,b.w-4,78,metal,zinc);
    louvers(c,12-r,-68,b.w-24,47,5);
    rect(c,21-r,-14,b.w-42,6,cyanLamp);
  } else {
    crate(c,5-r,-3,b.w-10,65,tarp);
    if(b.id!=='case') {
      crate(c,8-r,-69,r-11,62,army);
      crate(c,5,-69,r-11,62,b.id==='store'?metal:army);
    }
  }
}

// The Sphere. Bundles of tendons grow from the underside of one machine
// and from the top of its neighbour, reversing the apparent vertical.
const sinew='#994452', bone='#de9c79', seed='#ffb543', purple='#6b3684';

function bundle(c,points,width) {
  c.save();c.lineJoin=c.lineCap='round';
  stroke(c,points,black,width+5);
  stroke(c,points,wine,width);
  stroke(c,points,sinew,width*.66);
  stroke(c,points,bone,width*.18);
  c.restore();
}

function well(c,x,y,r) {
  c.save();c.translate(x,y);
  disc(c,0,0,r,r,plum,black,7);
  for(let i=0;i<18;i++) {
    polygon(c,[[-7,r*.65],[-10,r*.94],[3,r*1.12],[13,r*.72]],i%2?sinew:wine,black);
    stroke(c,[[-6,r*.8],[2,r],[5,r*.84]],bone,2);
    c.rotate(tau/18);
  }
  disc(c,0,0,r*.68,r*.68,black,lilac,3);
  disc(c,0,0,r*.55,r*.55,'#1a0d26',purple,4);
  for(let j=0;j<7;j++) {
    c.rotate(tau/7);
    disc(c,0,r*.57,3,4,cyan);
  }
  light(c,0,0,r*.83,'#b639ec9d');
  c.restore();
}

function pod(c,x,y,w,h) {
  disc(c,x,y-h*.51,w*.5,h*.51,'#52253b',black,4);
  for(const s of [-1,1]) {
    const points=[];
    for(let i=0;i<=7;i++) {
      const t=i/7;
      points.push([x+s*Math.sin(t*Math.PI)*w*.47,y-h*t]);
    }
    bundle(c,points,7);
  }
  disc(c,x,y-h*.52,w*.27,h*.32,'#cc6326',wine,4);
  disc(c,x-3,y-h*.55,w*.18,h*.21,honey);
  for(let j=0;j<3;j++)
    stroke(c,[[x-w*.28,y-h*.26-j*12],[x,y-h*.19-j*12],[x+w*.28,y-h*.26-j*12]],wine,4);
  light(c,x,y-h*.53,w,'#f6602358');
}

function vacuum(c,x,y,w,h,top) {
  c.save();c.translate(x,y);
  if(top) {c.translate(0,-h);c.scale(1,-1);}
  for(const sign of [-1,1]) {
    const side=sign*w*.41;
    bundle(c,[[side,0],[side*.61,-h*.35],[side*.87,-h*.86],[0,-h]],10);
    for(let j=0;j<4;j++) {
      const u=sign*(w*.42-j*2),v=-h*.25-j*14;
      polygon(c,[[u,v],[u+sign*10,v-12],[u-sign*19,v-4]],bone,black);
    }
  }
  pod(c,0,-h*.14,w*.41,h*.69);
  hex(c,0,-12,w*.39,13,plum,sinew);
  for(let i=-1;i<=1;i++) diamond(c,i*17,-12,6,9,top?cyan:seed,black);
  c.restore();
}

function sphereArt(c,b) {
  const r=b.w/2;
  if(b.id==='pass') {
    for(const s of [-1,1]) {
      const x=s*(r-8);
      bundle(c,[[x,0],[x-s*4,-36],[x,-85]],14);
      glow(c,x,-72,5,b.opened?go:seed);
      if(!b.opened) {
        for(let i=0;i<5;i++) {
          const y=-15-i*12;
          polygon(c,[[x,y],[x,y-13],[-s*5,y+s*4]],i%2?bone:sinew,black,3);
        }
      }
    }
  } else if(b.id==='gate') {
    for(const s of [-1,1]) {
      for(let j=0;j<3;j++){
        const w=s*(r-14-j*11);
        bundle(c,[[w,-4],[w*.73,-53],[w,-139],[w*.72,-191],[w*.44,-208]],14);
      }
      pod(c,s*121,-19,36,95);
    }
    well(c,0,-132,94);
    for(let j=0;j<4;j++){
      const u=43+j*14;
      stroke(c,[[-u,-37+j*11],[0,-45+j*11],[u,-37+j*11]],black,13);
      stroke(c,[[-u,-37+j*11],[0,-45+j*11],[u,-37+j*11]],j%2?sinew:purple,7);
    }
  } else if(b.id==='pulse'||b.id==='reverse') {
    vacuum(c,0,-9,b.w-12,186,b.id==='reverse');
  } else if(b.id==='mouth'||b.id==='bays') {
    for(const i of [-1,0,1]) pod(c,i*r*.6,(-i*i)*11-4,r*.47,118+23*(i+1));
    for(let i=0;i<3;i++) bundle(c,[[15-r,-15-i*15],[0,-8-i*11],[r-15,-22-i*18]],6);
  } else if(b.id==='wall'||b.id==='eye'||b.id==='shell') {
    hex(c,0,-36,r-2,34,wine,black);
    well(c,0,-r,r*.71);
  } else vacuum(c,0,-7,b.w-8,157,b.id==='end');
}

// Site-19. Numbered doors, a shared decontamination canopy, cameras and
// shelves of observation files. No anomaly or Foundation seal is depicted.
const darkRed='#772934', whiteMetal='#9da7a9';
function monitor(c,x,y,w,h) {
  cut(c,x,y,w,h,5,ink,black,3);
  plate(c,x+4,y+4,w-8,h-8,'#143741',metal);
  for(let j=0;j<4;j++) rect(c,x+8,y+8+j*4,w*.36+5-j*2,2,cyan);
  rect(c,x+w*.64,y+11,w*.18,h-20,go);
}

function camera(c,x,y,side) {
  c.save();c.translate(x,y);c.scale(side,1);
  stroke(c,[[0,7],[0,-13],[24,-13],[24,-25]],ink,8);
  c.rotate(.28);
  plate(c,-10,-51,58,26,whiteMetal,white);
  plate(c,37,-49,18,21,ink,zinc);
  rect(c,52,-45,6,12,black);
  glow(c,40,-32,3,red);
  c.restore();
}

function sliding(c,x,y,w,h,label) {
  const r=w/2;
  plate(c,x-r,y-h,w,h,ink,black);
  for(const s of [-1,1]) {
    const u=x+(s<0?4-r:2);
    plate(c,u,y-h+5,r-5,h-5,gray,zinc);
    rect(c,u+4,y-h*.56,r-11,7,signal);
    rect(c,u+6,y-19,r-18,8,'#566271');
    if(w>66) plate(c,u+6,y-h+16,r-17,17,'#193041',white);
  }
  plate(c,x-26,y-h*.58+3,52,30,ink,gray);
  numbers(c,x,y-h*.58+8,label,4,chalk);
}

function lockup(c,b) {
  const r=b.w/2;
  const main=b.id==='airlock',h=main?185:135;
  plate(c,-r,-h,b.w,h,chalk,ink);
  plate(c,-r,-h,b.w,18,gray,white);
  rect(c,2-r,-h+23,b.w-5,12,signal);
  for(let j=16-r;j<r-10;j+=17) {
    rect(c,j,-h+8,7,5,ink);
    rect(c,j,-h+39,2,h-44,'#4c515944');
  }
  if(main) {
    for(const s of [-1,1]) {
      const u=s*95;
      plate(c,u-32,-147,64,146,whiteMetal,gray);
      louvers(c,u-22,-136,44,41,5);
      plate(c,u-24,-85,48,62,ink,zinc);
      for(let k=0;k<4;k++) plate(c,u-19,-76+12*k,38,10,gray,chalk);
      camera(c,u,-143,-s);
      glow(c,u,-14,5,red);
    }
    cut(c,-64,-165,128,165,14,ink,black,4);
    sliding(c,0,0,103,127,'19');
    plate(c,-54,-158,108,23,darkRed,signal);
    for(let k=-2;k<=2;k++) rect(c,18*k-6,-153,12,10,k===0?red:chalk);
    hazards(c,-50,-15,100);
    plate(c,-73,-211,146,38,ink,gray);
    rect(c,-61,-201,33,12,white);
    rect(c,28,-201,33,12,white);
    numbers(c,0,-204,19,4,white);
  } else {
    sliding(c,0,0,Math.min(96,b.w-44),h-46,b.id==='intake'?'04':'12');
    for(const s of [-1,1]) {
      const u=s*(r-15);
      plate(c,u-10,9-h,20,h-11,gray,whiteMetal);
      glow(c,u,-67,4,s===1?go:red);
    }
    rect(c,-31,-107,62,7,white);
    camera(c,6-r,1-h,1);
  }
}

function siteArt(c,b) {
  const r=b.w/2;
  if(b.id==='pass') {
    for(const s of [-1,1]) {
      const x=s*(r-8);
      plate(c,x-10,-93,20,93,ink,gray);
      rect(c,x-6,-73,12,43,b.opened?go:signal);
      glow(c,x,-81,5,b.opened?go:red);
      if(!b.opened) {
        const u=s<0?14-r:0;
        plate(c,u,-83,r-14,82,whiteMetal,white);
        louvers(c,u+6,-74,r-26,32,3);
        rect(c,u+2,-39,r-17,14,signal);
        hazards(c,u,-17,r-14);
      }
    }
  } else if(b.id==='intake'||b.id==='airlock'||b.id==='vault') lockup(c,b);
  else if(b.id==='camera') {
    plate(c,5-r,-118,b.w-10,116,gray,chalk);
    plate(c,13-r,-107,b.w-26,42,ink,white);
    glow(c,0,-86,5,red);
    louvers(c,10-r,-51,b.w-20,36,5);
    camera(c,-5,-118,1);
  } else if(b.id==='desk'||b.id==='guard') {
    plate(c,3-r,-62,b.w-6,61,ink,gray);
    plate(c,1-r,-63,b.w-2,15,whiteMetal,chalk);
    for(const s of [-1,1]) {
      const x=s*r*.43;
      plate(c,x-4,-97,8,36,ink,gray);
      monitor(c,x-r*.36,-119,r*.72,39);
    }
    rect(c,10-r,-38,b.w-20,7,signal);
    louvers(c,11-r,-24,b.w-22,21,2);
  } else if(b.id==='power') {
    plate(c,-r,-141,b.w,141,metal,white);
    for(const s of [-1,1]) {
      const x=s*31;
      louvers(c,x-26,-130,52,77,8);
      plate(c,x-21,-45,42,27,ink,gray);
      glow(c,x,-32,4,s===1?red:go);
    }
    hazards(c,7-r,-16,b.w-14);
  } else {
    const count=Math.floor(b.w/48)||1;
    const h=b.id==='crate'?67:b.id==='store'?97:143;
    const cols=b.w/count;
    for(let j=0;j<count;j++) {
      const u=j*cols-r;
      plate(c,u,-h,cols,h,gray,chalk);
      for(let k=0;k<Math.floor(h/24);k++) {
        const y=k*24+5-h;
        plate(c,u+5,y,cols-9,21,'#545963',whiteMetal);
        rect(c,u+cols*.5-10,y+6,21,6,white);
        rect(c,u+cols*.5-8,y+9,13,2,ink);
      }
    }
    plate(c,-r,-h-10,b.w,14,ink,gray);
    rect(c,4-r,-h-5,b.w-10,4,signal);
  }
}

// Cache the fixed part of every landmark at two world units per sprite
// pixel. Keep lighting, debris and the open state independent of collisions.
function detail(c,id,t) {
  if(id==='temple') {
    for(let i=0;i<4;i++) {
      const a=i*tau/4+t*.23;
      glow(c,44*Math.cos(a),-169+44*Math.sin(a),3,cyan);
    }
  } else if(id==='nave') {
    light(c,0,-166,17+12*(1+Math.cos(t*1.1)),'#ffecb959');
  } else if(id==='idol') {
    light(c,0,-44,67+11*Math.sin(t),'#79d7ff32');
  } else if(id==='blade') {
    light(c,0,-184,42+21*Math.sin(t*1.7),'#ff23067b');
  } else if(id==='hull') {
    const x=83*Math.sin(t*.51);
    light(c,x,-109,31,'#defdff70');
    stroke(c,[[x-9,-95],[x+5,-123]],'#e3fffb6d',3);
  } else if(id==='gate') {
    c.save();c.translate(0,-132);c.rotate(t*.31);
    for(let i=0;i<3;i++) {
      stroke(c,[[0,-23],[21,-16],[39,-27],[38,-42]],lilac,2);
      glow(c,38,-42,4,cyan);
      c.rotate(tau/3);
    }
    c.restore();
  } else if(id==='airlock') {
    for(const s of [-1,1]) light(c,s*94,-14,24+9*Math.sin(t*2),'#ff22009d');
  }
}

function prop(paintSprite) {
  const buffers=new WeakMap();
  return (ctx,d,b,time,{player,reducedMotion}={})=>{
    if(b.kind==='plinth') return;
    ctx.save();ctx.translate(b.x,b.y+FOOT+b.h/2);
    if(player && player.y<b.y && player.y>b.y-235 && Math.abs(player.x-b.x)<b.w/2+21)
      ctx.globalAlpha*=.35;
    if(!b.opened) disc(ctx,3,-7,b.w*.54,18,'#0506158f');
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
        paintSprite(brush,b);
        layer=surface;
        cache.set(key,layer);
      }
    }
    if(layer) {
      ctx.imageSmoothingEnabled=false;
      ctx.drawImage(layer,-layer.width,-316,2*layer.width,2*layer.height);
    } else paintSprite(ctx,b);
    detail(ctx,b.id,reducedMotion?0:time);
    ctx.restore();
  };
}

function atmosphere(world) {
  return (c,d,layout,time,{reducedMotion}={})=>{
    const t=reducedMotion?0:time;
    c.save();c.translate(0,FOOT);
    if(world===ICE||world===ASH) {
      const snow=world===ICE;
      for(let i=0;i<(snow?158:103);i++){
        const x=(i*173+t*(snow?49:18))%1900+5*Math.sin(i+t);
        const y=(i*89+t*(snow?65:23))%1100;
        rect(c,x,y,i%3+2,i%5?2:4,snow?'#ffffffba':'#dac8a89b');
      }
    } else if(world===URNS) {
      for(const b of layout.landmarks) {
        if(b.kind!=='plinth'||b.id.startsWith('outer-')) continue;
        for(let i=0;i<b.w/8;i++) {
          const u=(t*.27+i*.32)%1;
          const x=b.x+(i*61%b.w)-b.w/2,y=b.y+i*73%(b.h*.44)-b.h*.18;
          disc(c,x,y,4+12*u,1+3*u,null,'#8bd5ef62',1);
        }
      }
    } else if(world===HUNT) {
      for(let i=0;i<64;i++){
        const v=(t*.21+i*.37)%1;
        rect(c,121+i*53%1650+11*Math.sin(i+t),541+i%3*186-v*123,3,7-v*4,i%2?honey:orange);
      }
    } else if(world===HULL) {
      for(let j=0;j<7;j++) {
        const x=104+j*251;
        const y=538+18*Math.sin(t*.53+j);
        for(let i=0;i<9;i++) rect(c,x+i*4,y+i*7,4,27,'#ebfdff13');
      }
    } else if(world===GRAVITY) {
      c.translate(820,758);c.scale(1,.66);c.rotate(-t*.3);
      for(let i=0;i<6;i++) {
        glow(c,0,-96,4,lilac);
        stroke(c,[[3,-32],[14,-36],[24,-30]],honey,2);
        c.rotate(tau/6);
      }
    } else {
      for(const x of [333,645,1045,1397]) {
        const y=653+58*Math.sin(x+t*.7);
        rect(c,x-21,y,42,3,'#da201ea3');
        light(c,x,y,27,'#f721173f');
      }
    }
    c.restore();
  };
}

export default {
  [ICE]: {
    plan:pyramid,ground:terrain(ICE),prop:prop(iceArt),air:atmosphere(ICE),
    sprites:{
      press:'Pilon du dédale. Grand prisme de basalte bleuté couronné de givre, signes carrés turquoise alignés sur le panneau sombre.',
      lock:'Verrou de la chambre. Fût étroit à pointe pyramidale, frise cyan profondément incisée et dents de glace sous le chapeau.',
      pass:'Dalles coulissantes. Fermées, trois tables de pierre couvertes de signes sous une corniche de glace. Ouvertes, montants givrés et deux témoins verts.',
      drum:'Tambour de la presse. Roue de pierre massive à douze crans et axe en losange sertie dans un haut bloc glacé.',
      temple:'Pyramide sous la banquise. Six terrasses de basalte à ressauts, escalier axial pris dans la glace, inscriptions lumineuses et grand rouage au sommet.',
      glyph:'Pilier des inscriptions. Trois monolithes de hauteurs différentes, flèche centrale dominante et petit cadran cranté au premier plan.',
      spine:'Contrefort de glace. Deux hautes aiguilles bordent le pilier du milieu, marques turquoise et disque en relief au pied de la travée.',
      cap:'Borne de la chambre haute. Pilier isolé à sommet biseauté et tablette de glyphes bleu clair sur fond de pierre presque noire.',
      seal:'Sceau du coude nord. Bloc court à capuchon de glace irrégulier et signes anguleux lumineux dans une niche très étroite.',
      statue:'Stèle de la corniche. Masse verticale de pierre sombre taillée en pointe, rainures turquoise et liseré blanc de neige sous le faîte.',
      step:'Contremarches du glacier. Trois piliers tronqués aux épaules givrées, deux pieds courts de part et d’autre de la marche centrale.',
      ring:'Anneau du retour. Couronne dentelée bleu glacier à noyau en losange, sur une courte borne sculptée, givre aux angles.'
    },
    brief:'Bouvetøya. Une allée de dalles sombres part du carrefour de glace vers l’escalier de la pyramide. Au nord, les décrochements du dédale serrent le pas entre les stèles. À l’ouest, rejoindre la presse ou faire le tour par la corniche. Conserver les cassures obliques de la banquise sous les angles droits des glissières.'
  },
  [ASH]: {
    plan:necropolis,ground:terrain(ASH),prop:prop(ashArt),air:atmosphere(ASH),
    sprites:{
      garden:'Jardin funéraire. Trois cyprès effilés aux facettes vert olive, poussière ocre sur les branches hautes et ombre sombre entre les troncs.',
      arcade:'Galerie des pèlerins. Trois arcades étagées en pierre couleur de sable, claveaux irréguliers et hautes colonnes usées.',
      nave:'Cathédrale de la nécropole. Grand fronton en gradins, portail voûté et rosace dorée au-dessus des marches. Deux bustes de schiste encadrent la nef.',
      shrine:'Chapelle des cendres. Masque monumental taillé dans un seul bloc gris, deux colonnes claires étroites encadrent le sanctuaire.',
      tower:'Aile des offrandes. Deux arches de hauteur inégale, parements dégradés, ombre brune profonde et chapiteaux de calcaire.',
      column:'Colonne du parvis. Fût calcaire solitaire à cannelures verticales sous un épais tailloir à ressauts.',
      grave:'Tombe de la voie basse. Amphore isolée à panse brune, épaule claire et col court, liseré de cendre autour du pied.',
      urn:'Dépôt des défunts. Trois amphores jointives sur le même socle poussiéreux, cols resserrés et reflets ocre sur les flancs.',
      bust:'Gardien du promontoire. Haute effigie minérale au front plat, grands pans gris dans l’ombre sur un piédestal cannelé.',
      pass:'Porte votive. Fermée, blocs de pierre et médaillon de bronze à centre en losange. Ouverte, deux colonnes à lumière verte encadrent la voie dégagée.',
      stele:'Stèle des défunts. Tête de pierre tassée aux joues géométriques, posée sur une colonne claire à base épaisse.',
      copse:'Bosquet du retour. Trois silhouettes fuselées de cyprès chargés de poussière, pousses hautes éclairées couleur miel.'
    },
    brief:'Nécropole des Ingénieurs. Devant la cathédrale de David, les dalles du forum s’écartent vers deux galeries ruinées. Remonter le vallon de cendre en diagonale puis suivre la voie funéraire qui serpente sur les hauteurs. Au sud, deux effigies gardent la traverse entre la ligne des amphores et les cyprès.'
  },
  [URNS]: {
    plan:cavern,ground:terrain(URNS),prop:prop(domeArt),air:atmosphere(URNS),
    sprites:{
      pods:'Réserve du couchant. Quatre grandes ampoules métalliques striées sur une longue semelle gris ardoise, résidu sombre en dessous.',
      jars:'Rangée du déversoir. Quatre récipients élancés à couvercles étagés, ombres ovales et deux filets noirs à la base.',
      idol:'Monolithe du dôme. Immense visage de pierre anguleux à arcade fissurée, joue ébréchée et voûte de côtes mécaniques. Quatre ampoules encadrent le menton.',
      stacks:'Réserve du puits. Quatre urnes aux hauteurs irrégulières et pieds étroits, métal froid humide et traces de liquide noir sur le socle.',
      ribs:'Alcôve respiratoire. Six nervures arrondies en éventail sur un fond de blocs sombres, une seule ampoule large au centre.',
      bowl:'Échantillons du bassin. Trois vases à col court en alliage gris sur une tablette bleue, écoulement huileux au premier plan.',
      ledge:'Montant du déversoir. Cinq lames bleu sombre ajourées en haut, pastille circulaire à deux anneaux sertie au tiers inférieur.',
      pass:'Opercule du puits. Fermé, arche nervurée sur un disque de métal froid. Ouvert, bords verticaux séparés à témoins verts et vide au milieu.',
      jaw:'Mâchoire du passage. Faisceau de cinq ailettes verticales échelonnées, creux rectangulaires noirs et articulation frontale ronde. Deux bras en crochet à joint cyan referment leurs dents sur les ailettes.',
      eggs:'Urnes du chenal. Quatre capsules dressées en rang serré sur la corniche, couvercles rainurés et deux coulures noires.',
      probe:'Sonde de terrain. Trépied jaune vif, mât orange et objectif turquoise saillant dans un boîtier octogonal à bords noirs.'
    },
    brief:'Dôme de LV-223. Les sentiers striés forment deux lobes autour des dépôts de liquide noir. La fourche sous le grand visage relie les réserves d’urnes à la voie basse. À l’est, une sonde jaune signale la sortie de l’opercule. Le contour du puits offre un second passage entre les parois gris-bleu.'
  },
  [HUNT]: {
    plan:arena,ground:terrain(HUNT),prop:prop(arenaArt),air:atmosphere(HUNT),
    sprites:{
      west:'Fourche du monte-charge. Deux griffes métalliques symétriques encadrent un losange rouge vertical sur le métal bruni.',
      pass:'Herse de l’arène. Fermée, cinq dents d’acier éclairées en orange. Ouverte, deux griffes latérales à témoins verts et intervalle libre.',
      shield:'Trophée du premier âge. Bouclier rond en planches peintes ivoire et rouge sombre, bosse centrale de métal et rivets sur le cerclage.',
      blade:'Berceau des lames. Deux sabres courbes croisés sur un grand disque rouge, monture de bronze à pointes et socle sombre.',
      flight:'Trophée de l’aviateur. Hélice à trois pales argentées, moyeu écarlate et fond de métal noir souligné par des bordures de bronze.',
      gallery:'Tribune des chasseurs. Six rangs étagés de sièges d’acier en retrait, filets orangés aux nez des gradins et creux noirs.',
      balcony:'Balcon du bouclier. Quatre niveaux compacts aux assises sombres, lignes d’éclairage ambrées sur les bordures.',
      pod:'Loge de l’hélice. Quatre courtes traverses en escalier, banquettes anthracite sous des rebords marqués de points orange.',
      brazier:'Feu de la tribune. Cinq langues de feu effilées du rouge au jaune entre deux griffes dressées d’acier noirci.',
      flame:'Brasier des cendres. Vasque basse à cornes recourbées, cinq flammes serrées se reflètent sur le métal chaud.',
      steps:'Gradins du parterre. Quatre rangées de places en quinconce, marches d’acier larges et balisage couleur braise.',
      seat:'Banc de la fosse. Quatre longues rangées horizontales d’assises dans l’ombre, rebords de bronze et feux orange.'
    },
    brief:'Arène du vaisseau yautja. Le disque central distribue les rampes en éventail vers trois trophées, du bois peint à l’aluminium en passant par les lames. La double courbe des balcons relie les tribunes. Derrière le bouclier, la herse donne sur le retour ouest. Garder les braises visibles sur l’acier rouge.'
  },
  [HULL]: {
    plan:stargazer,ground:terrain(HULL),prop:prop(hangarArt),air:atmosphere(HULL),
    sprites:{
      van:'Fourgon du convoi. Cabine vert militaire et caisse bâchée sur un châssis sombre, vitres teintées et roues à moyeu gris.',
      hoist:'Treuil ouest. Grue à flèche dirigée vers la coque, croisillons d’acier olive, cabine vitrée et crochet jaune suspendu au câble noir.',
      hull:'Coque de récupération. Carapace de métal bleu en pointe à deux ailes repliées, fines sources cyan sous les panneaux. Portique de manutention kaki à croisillons.',
      gantry:'Palan est. Haute poutre ajourée à contreventements diagonaux, flèche vers la gauche, vitre brillante et crochet jaune sur fil tendu.',
      store:'Stock du hangar. Deux conteneurs nervurés, l’un gris et l’autre vert, sur une longue caisse protégée sous toile.',
      latch:'Pilier sept. Tour d’acier en treillis avec chiffre sept jaune sur panneau noir et feu rouge au sommet.',
      pass:'Rideau du hangar. Fermé, tablier métallique strié et bande de danger jaune et noire. Ouvert, deux rails à lampes vertes laissent passer le convoi.',
      post:'Pilier huit. Montant étroit à diagonales métalliques, panneau anthracite à chiffre huit peint en jaune et balise rouge haute.',
      truck:'Camion de relève. Long plateau sous bâche kaki, petit pare-brise bleu et pneumatiques noirs sur une ligne basse.',
      vent:'Extraction de la fosse. Coffre rectangulaire en acier à cinq persiennes horizontales et bandeau lumineux cyan sous la grille.',
      case:'Caisse de levage. Conteneur court à couvercle renforcé, raidisseurs verticaux sur un fond vert de bâche militaire.',
      rack:'Matériel de piste. Deux caissons kaki nervurés côte à côte sur une longue malle de transport, renforts sombres aux coins.'
    },
    brief:'Hangar Stargazer. Deux ponts de levage encadrent la coque bleue au bout de l’axe 07. Entre la forêt et les tranchées de maintenance, les voies de béton portent des marques jaunes. Longer le convoi par le nord, franchir le rideau entre les pylônes sept et huit ou revenir par l’atelier devant les réserves.'
  },
  [GRAVITY]: {
    plan:sphere,ground:terrain(GRAVITY),prop:prop(sphereArt),air:atmosphere(GRAVITY),
    sprites:{
      mouth:'Grappe des coursives. Trois poches membraneuses de taille croissante, noyaux ambrés et faisceaux de tendons rouge sombre au pied.',
      pulse:'Ancre de gravité. Chambre verticale à capsule lumineuse, filaments charnus recourbés et losanges sous la poche centrale.',
      gate:'Puits de la Sphère. Grande spirale violette à trois arcs dans une couronne dentée, tresses de nerfs rouges et petites poches orange sur les flancs.',
      reverse:'Ancre inversée. Capsule suspendue tête en bas par des nerfs torsadés couleur chair, noyau lumineux et repères en losange renversés.',
      bays:'Batterie de poches. Trois membranes ovales violettes sur une large base traversée de tendons, cœurs orangés visibles en transparence.',
      wall:'Évent de la paroi. Vortex mauve sur un socle hexagonal lie-de-vin, dents radiales dans la pénombre et disque intérieur lumineux.',
      cap:'Ancrage du ponton. Appareil étroit dressé sur un pied organique, poche couleur miel et ligaments rouge sombre.',
      pass:'Diaphragme du pont. Fermé, crocs d’ivoire imbriqués dans une membrane sombre. Ouvert, deux montants organiques à points verts et passage dégagé.',
      end:'Attache renversée. Petit ancrage inversé à capsule ambrée, faisceau de nerfs au-dessus du noyau et coque violette.',
      shell:'Coquille du ponton. Petit anneau violet à bord crénelé et centre profond fixé sur une plaque à six côtés.',
      eye:'Œil de gravité. Spirale mauve lumineuse à couronne radiale, socle hexagonal bordeaux et fine bordure noire.'
    },
    brief:'Coursives de la Sphère. Un pont violet prend appui sous le grand puits. Suivre les trois changements de pente entre des machines dont les attaches passent du sol au plafond. Le diaphragme ouest relie les deux bords du ponton. Les membranes rouges suivent les dalles hexagonales au-dessus du vide étoilé.'
  },
  [SITE]: {
    plan:containment,ground:terrain(SITE),prop:prop(siteArt),air:atmosphere(SITE),
    sprites:{
      power:'Alimentation de secours. Double grille à lamelles dans une armoire d’acier, voyants vert et rouge séparés et bande de danger en bas.',
      intake:'Admission 04. Porte blindée gris clair portant deux chiffres, bande rouge horizontale et caméra sous la corniche de béton.',
      airlock:'Bloc de confinement 19. Large sas blanc, porte grise à grand numéro au pochoir, caméras jumelles, grilles latérales et alerte rouge.',
      archive:'Archives de la cellule. Trois colonnes de tiroirs gris foncé à poignées étiquetées, épaisse traverse noire à trait rouge.',
      vault:'Cellule 12. Façade de béton blanchi, caméra en surplomb et porte à glissières chiffrée derrière des joues rayées de rouge.',
      pass:'Sas de contrôle. Fermé, deux volets métalliques nervurés à trait rouge sur un seuil jaune et noir. Ouvert, deux montants avec feux verts et passage libre.',
      camera:'Surveillance de la traverse. Caméra blanche en porte-à-faux sur une colonne fine de métal, objectif sombre et voyant rouge.',
      logs:'Registre des entrées. Haute armoire étroite de cinq tiroirs en acier à étiquettes blanches, bande rouge au sommet.',
      desk:'Poste des infirmiers. Deux moniteurs noirs à lignes cyan sur une console basse, liseré de sécurité rouge et grille de ventilation.',
      guard:'Console de garde. Paire d’écrans étroits sur pieds gris et pupitre de métal sombre à façade ventilée marquée de rouge.',
      crate:'Dossiers du retour. Trois modules bas de deux tiroirs chacun, porte-étiquettes blancs et couvercle noir souligné de rouge.',
      store:'Fichier central. Cinq colonnes de quatre tiroirs métalliques gris, poignées claires et bande rouge continue en partie haute.'
    },
    brief:'Aile de confinement du Site-19. Les numéros de salle guident le trajet entre deux décrochements du couloir d’inspection. Le sas de contrôle longe les archives près de la cellule 12. La voie de décontamination file au sud entre les classeurs. Dalles claires, bandes sombres et rares signaux rouges dans le béton blanc.'
  }
};
