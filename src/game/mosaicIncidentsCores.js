// Original district maps. Place and route references are indexed by universe
// in scripts/bibleCite/references.json. Path coordinates are actor centres.
import { path, block, run, site } from './mosaicStreetPlans.js';
import { STREET_ROUTES } from './mosaicStreetRoutes.js';
import { MOSAIC_PERSON_FOOT_OFFSET as FOOT } from './mosaicCityRuntime.js';

const MANOR='House of the Dead', CANAL='House of the Dead 2', EFI='House of the Dead 3';
const MALL='Dead Rising', ISLAND='Dino Crisis', STAGE='Parasite Eve', LAB='Stranger Things';

function curien() {
  // Approach through the graveyard, then switch sides at the divided stairs.
  const west=[[180,245],[298,245],[442,101],[664,101],[810,247],[960,247],
    [1116,153],[1391,153],[1497,259],[1740,259]];
  return {
    landmarks:[
      block('hedge','plinth',905,23,1810,46),
      block('stones','kiosk',569,193,90,65),
      block('oak','stacks',331,382,158,210),
      block('chapel','stacks',522,431,111,154),
      block('house','stacks',821,441,388,148),
      block('tower','stacks',1101,411,144,191),
      block('tombs','kiosk',1444,448,205,121),
      block('wall','plinth',181,637,107,117),
      block('pass','gate',297,637,122,50),
      block('lamp','stacks',407,637,93,124),
      block('coach','kiosk',971,669,172,78),
      block('graves','kiosk',1598,693,164,103),
      block('iron','stacks',410,909,244,98),
      block('garden','plinth',683,921,128,105),
      block('cypress','planter',1335,917,169,121)
    ],
    paths:[
      path('west',64,...west),
      path('cloister',76,[74,551],[509,551],[648,617],[721,617],[821,550],[1017,550],[1198,608],[1491,608],[1740,524]),
      path('front',100,[821,550],[821,1040]),
      path('tower',66,[1391,153],[1238,306],[1238,608],[1063,783],[821,783]),
      path('ivy',64,[180,245],[74,351],[74,1040],[1740,1040],[1740,259]),
      path('gate',61,[297,551],[297,740],[270,740],[182,828],[182,1040]),
      path('chapel',52,[664,101],[664,267],[439,267],[439,551]),
      path('stone',45,[664,267],[600,324],[600,388],[600,551]),
      path('return',79,[74,815],[1740,815]),
      path('gallery',53,[1116,153],[1075,190],[976,289],[821,289]),
      path('vault',52,[1497,259],[1620,382],[1620,565]),
      path('steps',76,[721,617],[550,788],[550,815]),
      path('walk',59,[297,740],[499,740],[593,834],[593,1040]),
      path('pond',62,[1161,815],[1161,1040]),
      path('tree',55,[1479,608],[1479,1040])
    ],
    sites:[site('A',74,1040,'Portail des cyprès','Cypress gate'),site('B',1740,259,'Sortie du caveau','Vault exit')],
    flow:run(...STREET_ROUTES[MANOR].slice(3),west[2],west[3],west[4],west[6],west[7])
  };
}

function goldman() {
  // Two stepped banks face the central canal. Three narrow bridges
  // connect them and the south lock has a second exit behind the inn.
  const water=[[180,245],[345,129],[472,207],[620,207],[725,102],
    [960,212],[1175,212],[1388,328],[1608,220],[1740,220]];
  return {
    landmarks:[
      block('lagoon','plinth',1363,47,994,94),
      block('wall','plinth',327,46,621,92),
      block('villa','stacks',243,402,149,186),
      block('campanile','stacks',489,417,123,189),
      block('cafe','stacks',722,458,258,122),
      block('channel','plinth',1032,442,225,164),
      block('palazzo','stacks',1337,458,240,123),
      block('dock','kiosk',1625,432,93,154),
      block('bow','kiosk',232,635,196,93),
      block('gondola','kiosk',960,669,168,74),
      block('inn','stacks',1643,670,125,166),
      block('buoy','kiosk',367,911,86,111),
      block('pass','gate',477,911,129,42),
      block('poles','kiosk',593,911,99,124),
      block('quay','plinth',1125,929,236,143),
      block('market','stacks',1434,910,189,94)
    ],
    paths:[
      path('tide',66,...water),
      path('low',63,[180,245],[72,353],[72,830],[282,1040],[1740,1040],[1740,220]),
      path('fish',62,[345,129],[373,157],[373,558],[373,740],[270,740],[132,878]),
      path('north-bank',79,[72,558],[693,558],[773,592],[1120,592],[1195,558],[1740,558]),
      path('south-bank',74,[270,740],[491,740],[615,801],[820,801],[928,759],[1356,759],[1494,818],[1740,818]),
      path('bridge',78,[773,592],[773,801]),
      path('opera',56,[1175,212],[1175,558],[1120,592],[1120,759]),
      path('market',71,[1608,220],[1513,315],[1513,558],[1513,818]),
      path('bell',54,[620,207],[573,254],[573,558]),
      path('stairs',66,[960,212],[884,288],[884,592]),
      path('cut',53,[1388,328],[1175,328]),
      path('lock',64,[477,740],[477,1040]),
      path('orange',58,[820,801],[739,882],[739,1040]),
      path('slip',47,[1294,759],[1294,1040]),
      path('southern',52,[1608,818],[1608,1040]),
      path('boats',59,[373,740],[615,740],[692,663],[773,663])
    ],
    sites:[site('A',1740,220,'Quai des cloches','Belfry quay'),site('B',282,1040,'Ponton des écluses','Lock pier')],
    flow:run(...STREET_ROUTES[CANAL].slice(3),water[1],water[3],water[5],water[6],water[7])
  };
}

function research() {
  // Three spokes lead away from the access hall towards computing,
  // genomics and L3. A narrow turn in the rear lane bypasses the plant.
  const sector=[[180,245],[302,245],[302,104],[665,104],[795,234],
    [1055,234],[1158,131],[1397,131],[1397,254],[1740,254]];
  return {
    landmarks:[
      block('flood','plinth',938,24,1876,48),
      block('servers','stacks',248,409,192,197),
      block('storage','kiosk',461,420,163,182),
      block('vents','turbine',632,431,142,154),
      block('graft','stacks',926,437,268,168),
      block('vat','stacks',1198,428,143,171),
      block('grill','stacks',1425,436,118,152),
      block('pass','gate',1548,436,125,54),
      block('rack','stacks',1664,436,103,153),
      block('vent','turbine',194,649,129,132),
      block('tanks','stacks',682,652,114,102),
      block('waste','plinth',1553,680,168,113),
      block('coil','kiosk',407,904,185,124),
      block('pool','plinth',1134,923,250,103),
      block('well','turbine',1372,919,171,128)
    ],
    paths:[
      path('sector',60,...sector),
      path('basement',54,[180,245],[77,348],[77,1040],[1805,1040],[1805,254],[1740,254]),
      path('servers',56,[302,245],[364,245],[364,554],[364,767]),
      path('rear',62,[665,104],[748,187],[748,554]),
      path('genome',72,[1055,234],[1091,270],[1091,554]),
      path('level',57,[1397,254],[1315,254],[1315,554]),
      path('hatch',75,[1548,254],[1548,554]),
      path('lab',69,[77,554],[526,554],[526,575],[1091,575],[1091,554],[1805,554]),
      path('computing',70,[77,767],[431,767],[526,672],[526,554]),
      path('trunk',92,[820,575],[820,1040]),
      path('green',66,[820,755],[1000,575],[1091,575]),
      path('red',65,[820,755],[1166,755],[1315,606],[1315,554]),
      path('bottom',56,[431,767],[488,824],[1805,824]),
      path('duct',53,[1399,554],[1399,824]),
      path('check',49,[220,767],[220,1040]),
      path('drop',50,[636,824],[636,1040]),
      path('east',64,[1712,554],[1712,1040])
    ],
    sites:[site('A',77,1040,'Informatique ouest','West computing'),site('B',1740,254,'Couloir de L3','L3 corridor')],
    flow:run(...STREET_ROUTES[EFI].slice(3),sector[2],sector[3],sector[4],sector[5],sector[7])
  };
}

function willamette() {
  const stores=[[180,245],[278,147],[447,147],[576,276],[812,276],[960,128],[1152,128],[1289,265],[1480,265],[1597,148],[1740,148]];
  return {
    landmarks:[
      block('skylight','plinth',937,29,1818,58),
      block('toys','stacks',205,425,191,163),
      block('boutique','stacks',444,410,191,181),
      block('escalator','stacks',733,442,246,144),
      block('diner','stacks',1082,443,274,153),
      block('music','stacks',1493,440,267,154),
      block('seat','planter',311,646,214,119),
      block('palm','planter',975,674,166,81),
      block('desk','kiosk',1571,669,114,142),
      block('bed','plinth',229,923,145,129),
      block('map','kiosk',511,912,126,123),
      block('pass','gate',640,912,122,53),
      block('cart','kiosk',751,912,96,123),
      block('fountain','plinth',1094,932,232,133),
      block('food','kiosk',1465,915,191,99)
    ],
    paths:[
      path('stores',77,...stores),
      path('walk',87,[62,545],[526,545],[647,608],[738,608],[880,555],[1212,555],[1329,603],[1502,553],[1740,553]),
      path('front',81,[180,245],[62,245],[62,1040],[1740,1040],[1740,148]),
      path('salon',53,[278,147],[322,191],[322,545]),
      path('balcony',63,[576,276],[576,579],[434,721],[434,833]),
      path('rise',72,[812,276],[901,365],[901,555]),
      path('return',74,[1289,265],[1289,562],[1145,706],[1145,806]),
      path('east',60,[1597,148],[1688,239],[1688,553]),
      path('tree',68,[738,608],[738,735],[647,826],[62,826]),
      path('mall',82,[647,826],[903,826],[971,778],[1415,778],[1516,820],[1740,820]),
      path('pass',70,[640,826],[640,1040]),
      path('sale',58,[1329,603],[1415,689],[1415,778]),
      path('corner',65,[270,740],[434,740],[434,826],[344,916],[344,1040]),
      path('dash',76,[820,581],[820,826]),
      path('pool',54,[1282,778],[1282,1040]),
      path('north',50,[1688,553],[1688,1040])
    ],
    sites:[site('A',62,1040,'Galerie des jouets','Toy arcade'),site('B',1740,148,'Balcon des disques','Record balcony')],
    flow:run(...STREET_ROUTES[MALL].slice(3),stores[2],stores[3],stores[4],stores[6],stores[7])
  };
}

function ibis() {
  const east=[[180,245],[373,245],[513,105],[731,105],[862,236],[1116,236],[1252,100],[1465,100],[1605,240],[1740,240]];
  return {
    landmarks:[
      block('trees','plinth',940,24,1880,48),
      block('road','plinth',313,429,248,184),
      block('jeep','kiosk',562,454,181,125),
      block('mast','stacks',790,432,126,165),
      block('lab','stacks',1069,436,312,166),
      block('coil','turbine',1450,416,164,188),
      block('left','stacks',157,641,84,143),
      block('pass','gate',268,641,133,48),
      block('right','stacks',381,641,89,143),
      block('fence','stacks',952,650,157,79),
      block('wreck','kiosk',1628,681,148,121),
      block('brush','plinth',369,922,295,136),
      block('gear','kiosk',693,910,115,141),
      block('power','stacks',1099,915,181,115),
      block('jungle','plinth',1421,901,175,126)
    ],
    paths:[
      path('jungle',60,...east),
      path('cage',53,[180,245],[61,364],[61,945],[156,1040],[1740,1040],[1740,240]),
      path('crane',55,[373,245],[455,327],[455,541]),
      path('jeep',55,[731,105],[686,150],[686,541],[523,704],[523,812]),
      path('station',54,[862,236],[881,255],[881,564]),
      path('rear',55,[1252,100],[1296,144],[1296,616],[1146,766],[1146,812]),
      path('arrival',74,[61,541],[810,541],[895,575],[1354,575],[1499,541],[1740,541]),
      path('beams',65,[268,541],[268,812]),
      path('alarm',70,[61,812],[771,812],[893,747],[1416,747],[1481,812],[1740,812]),
      path('return',61,[686,541],[820,675],[820,1040]),
      path('gates',51,[455,541],[455,747],[268,747]),
      path('ramp',51,[523,704],[546,727],[820,727]),
      path('cliff',66,[1611,240],[1611,541],[1499,541],[1499,812]),
      path('garage',49,[1228,747],[1228,1040]),
      path('south',54,[611,812],[611,1040])
    ],
    sites:[site('A',1740,240,'Poste de la clôture','Fence station'),site('B',156,1040,'Ponton du ravin','Ravine pier')],
    flow:run(...STREET_ROUTES[ISLAND].slice(3),east[1],east[2],east[4],east[5],east[6])
  };
}

function carnegie() {
  // A fan of aisles from the orchestra splits below the two boxes.
  const arc=[[180,245],[359,148],[582,111],[806,177],[960,271],[1124,177],[1308,111],[1516,148],[1740,245]];
  return {
    landmarks:[
      block('pit','plinth',934,28,1868,56),
      block('organ','stacks',243,446,187,146),
      block('loge','stacks',461,436,166,150),
      block('curtain','stacks',849,443,423,152),
      block('balcony','stacks',1210,447,126,145),
      block('west','stacks',1434,416,86,180),
      block('pass','gate',1543,416,127,44),
      block('east','stacks',1656,416,92,180),
      block('chairs','stacks',307,657,167,101),
      block('piano','kiosk',698,664,151,87),
      block('cello','kiosk',1613,682,109,155),
      block('front','stacks',440,917,228,124),
      block('seat','stacks',693,955,177,73),
      block('orch','stacks',1064,937,126,112),
      block('boxes','stacks',1285,917,216,110),
      block('rail','stacks',1478,900,117,106)
    ],
    paths:[
      path('arc',61,...arc),
      path('foyer',79,[180,245],[67,358],[67,789],[318,1040],[1494,1040],[1740,794],[1740,245]),
      path('balcony',60,[359,148],[359,541],[510,541],[510,705],[510,816]),
      path('left',72,[582,111],[582,553],[67,553]),
      path('right',62,[1124,177],[1101,250],[1101,554],[1377,554],[1488,541],[1740,541]),
      path('trap',61,[1543,160],[1543,541]),
      path('gold',60,[1308,111],[1352,155],[1352,554],[1476,678],[1476,794]),
      path('footlights',93,[582,553],[1101,553]),
      path('stairs',66,[582,553],[529,606],[529,688],[647,806],[820,869],[1078,806],[1187,697],[1187,640],[1101,554]),
      path('aisle',86,[820,553],[820,1040]),
      path('pit',71,[67,789],[270,740],[579,740],[666,827],[820,827],[992,757],[1406,757],[1516,794],[1740,794]),
      path('side',56,[510,816],[250,816],[250,972]),
      path('ramp',54,[1377,554],[1281,650],[1281,757],[1190,848],[1147,848],[1147,1040]),
      path('wings',48,[1101,250],[960,271],[820,271],[582,177])
    ],
    sites:[site('A',318,1040,'Entrée du parterre','Stalls entrance'),site('B',1740,245,'Coulisse du cintre','Fly loft wing')],
    flow:run(...STREET_ROUTES[STAGE].slice(3),...arc.slice(2,7))
  };
}

function hawkins() {
  // The split follows the old cabling from the lab into the parking lot.
  const lights=[[180,245],[256,245],[256,138],[517,138],[517,233],[723,233],[723,131],
    [999,131],[999,267],[1247,267],[1379,135],[1597,135],[1597,245],[1740,245]];
  return {
    landmarks:[
      block('forest','plinth',974,33,1882,66),
      block('antenna','stacks',236,429,167,158),
      block('lab','stacks',523,411,297,182),
      block('booth','stacks',814,424,146,153),
      block('rift','stacks',1104,443,255,143),
      block('roots','stacks',1447,441,223,136),
      block('car','kiosk',320,633,199,115),
      block('monitor','kiosk',681,662,91,92),
      block('van','kiosk',1622,677,188,119),
      block('wire','stacks',358,921,204,120),
      block('bikes','kiosk',624,915,181,111),
      block('rope','stacks',1054,919,120,136),
      block('pass','gate',1180,919,129,54),
      block('guard','stacks',1308,919,122,136),
      block('vines','plinth',1530,911,223,110)
    ],
    paths:[
      path('lights',63,...lights),
      path('checkpoint',74,[180,245],[85,245],[85,1040],[1740,1040],[1740,245]),
      path('park',75,[85,542],[747,542],[747,596],[1209,596],[1209,552],[1740,552]),
      path('escape',56,[256,245],[345,245],[345,542]),
      path('lift',62,[723,233],[702,233],[702,542],[552,542],[552,692],[552,811]),
      path('containment',68,[999,267],[934,267],[934,596],[820,710],[820,1040]),
      path('power',57,[1247,267],[1271,291],[1271,552],[1087,736],[1087,811]),
      path('room',53,[1597,245],[1657,305],[1657,552],[1479,552],[1479,811]),
      path('lot',92,[85,811],[1740,811]),
      path('gate',71,[1180,811],[1180,1040]),
      path('west',52,[270,740],[552,740],[552,811],[497,866],[497,1040]),
      path('crack',70,[820,710],[890,780],[1179,780],[1407,552]),
      path('torch',49,[85,740],[270,740],[270,811],[176,905],[176,1040]),
      path('clean',62,[1395,811],[1395,1040]),
      path('passage',58,[820,596],[820,710],[719,811]),
      path('bridge',51,[497,542],[497,740])
    ],
    sites:[site('A',85,1040,'Sortie du sous-bois','Woodland exit'),site('B',1740,245,'Station de mesure','Monitoring station')],
    flow:run(...STREET_ROUTES[LAB].slice(3),lights[3],lights[5],lights[7],lights[9],lights[10])
  };
}

const tau=2*Math.PI;
const black='#090c15', white='#f9ffff', honey='#ffde8e', cyan='#75fcff', red='#ff3928', go='#73f3af';
const ink='#1a2028',gray='#7c8694',sand='#c0ac91',wheat='#f9e3b1',orange='#ff722b',wine='#79233c';
const rust='#9b4c39',copper='#af6037',bronze='#cd8334',gold='#ffd76f',ruby='#bc2545',mist='#b7d2d6';
const lavender='#88699e',glacier='#7fbede',navy='#122335',aqua='#438d90',jade='#579372',pine='#173536';
const zinc='#abb6b3',army='#555d45',coal='#232027',rose='#ff87ae',acid='#c7f65d',tin='#57635e';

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

// Fixed-width labels in the material itself, independent of browser fonts.
const glyphs={
 A:'010101111101101',B:'110101110101110',C:'111100100100111',D:'110101101101110',
 E:'111100110100111',F:'111100110100100',G:'111100101101111',H:'101101111101101',
 I:'111010010010111',J:'011001001101111',K:'101101110101101',L:'100100100100111',
 M:'101111111101101',N:'101111111111101',O:'111101101101111',P:'111101111100100',
 Q:'111101101111001',R:'110101110101101',S:'111100111001111',T:'111010010010010',
 U:'101101101101111',V:'101101101101010',W:'101101111111101',X:'101101010101101',
 Y:'101101010010010',Z:'111001010100111'
};
function label(c,x,y,text,size,fill) {
  let left=x-(text.length*4-1)*size/2;
  for(const ch of text) {
    for(let i=0;i<15;i++) if(glyphs[ch][i]==='1') rect(c,left+(i%3)*size,y+Math.floor(i/3)*size,size,size,fill);
    left+=size*4;
  }
}

function stairs(c,x,y,w,n,clr,shine) {
  for(let i=0;i<n;i++) plate(c,x-w/2-3*i,y+(i-n)*7,w+6*i,8,clr,shine);
}

function foliage(c,x,y,w,h,rand,shade) {
  const tones=shade?[black,'#101c31','#1c2847','#2f4560']:[black,'#0e2423','#1c4140','#2f6150','#719358'];
  for(let i=0;i<w*h/94;i++) {
    const u=x+rand()*w,v=y+rand()*h;
    const k=rand()*(tones.length-1)|0;
    polygon(c,[[u-11,v],[u,v-14],[u+12,v-3],[u+6,v+7],[u-7,v+8]],tones[k],tones[k+1]);
    rect(c,u-5,v-6,9,3,tones[k+1]);
  }
}

function walkway(c,w,h,rand,world) {
  if(world===MANOR) {
    blocks(c,0,0,w,h,49,['#091427','#202640','#191a30','#1f2640','#212e45'],rand);
    for(let j=0;j<320;j++){
      const x=rand()*w,y=rand()*h;
      stroke(c,[[x,y],[x+36,y-14],[x+62,y-37],[x+53,y-49]],black,2);
      stroke(c,[[x+36,y-14],[x+31,y-27],[x+13,y-35]],black,2);
    }
    for(const x of [295,930,1470]) light(c,x,683,366,'#6d78bb6f');
  } else if(world===CANAL) {
    blocks(c,0,0,w,h,51,['#4a4952','#7d7472','#777076','#807574','#867b78'],rand);
    for(let i=0;i<2400;i++) rect(c,rand()*w,rand()*h,11,2,'#2b1d0f44');
  } else if(world===EFI) {
    wash(c,0,0,w,h,['#101916','#314134','#24302c']);
    for(let x=0;x<w;x+=105) for(let y=0;y<h;y+=74) {
      plate(c,x,y,104,72,rand()<.4?'#21312b':'#1c2b28','#385046');
      for(const i of [6,91]) for(const j of [7,61]) rect(c,x+i,y+j,3,3,black);
      for(let i=0;i<4;i++) rect(c,x+26,y+19+i*8,49,4,'#101c1a');
    }
    for(let j=0;j<280;j++){
      const x=rand()*w,y=rand()*h;
      stroke(c,[[x,y],[x+54,y],[x+91,y+37],[x+199,y+37]],j%3?'#46664468':'#0e1616b8',5);
    }
  } else if(world===MALL) {
    for(let x=0;x<w;x+=62) for(let y=0;y<h;y+=62) {
      plate(c,x,y,63,63,(x+y)%124?'#83aaae':'#679599','#add1c6');
      diamond(c,x,y,9,9,navy,wheat);
    }
    for(let x=0;x<w;x+=247) light(c,x,690,223,'#e1fff93a');
  } else if(world===STAGE) {
    blocks(c,0,0,w,h,84,['#20111a','#633328','#763627','#6f3625','#743930'],rand);
    for(let i=0;i<3000;i++){
      const x=rand()*w,y=rand()*h;
      stroke(c,[[x,y],[x+29,y+2],[x+60,y]],'#26071444');
    }
    for(let j=0;j<7;j++){
      const z=11*j;
      stroke(c,[[456-z,570],[456-z,744],[641-z,854+z],[820,913+z],[1112+z,849+z],[1294+z,719],[1294+z,525]],'#2a091a87',8);
    }
  } else if(world===ISLAND) {
    wash(c,0,0,w,h,['#182426','#443c31','#262b25']);
    for(let i=0;i<4200;i++) {
      const x=rand()*w,y=rand()*h;
      polygon(c,[[x,y],[x+50,y-10],[x+104,y+12],[x+32,y+23]],i%2?'#7d7a5528':'#0a1a1d59');
      stroke(c,[[x,y],[x+26,y-3],[x+51,y-10]],'#82867339');
    }
  } else {
    blocks(c,0,0,w,h,108,['#0f1323','#142238','#18283d','#1b2b44','#222c44'],rand);
    for(let x=0;x<w;x+=188) {
      rect(c,x,623,4,92,'#96c9ea4c');
      rect(c,x,710,123,5,'#96c9ea4c');
    }
    light(c,399,509,504,'#3985f56a');
    light(c,1289,499,596,'#be1e287a');
  }
}

function water(c,x,y,w,h,rand,clr) {
  wash(c,x,y,w,h,clr);
  for(let i=0;i<w*h/114;i++) {
    const u=x+rand()*(w-38),v=y+rand()*h;
    rect(c,u,v,7+rand()*25,2,i%5?'#01182367':'#eaffff65');
    if(i%11===0) rect(c,u+17,v+4,11,2,'#f8f6df5d');
  }
}

function recess(c,b,world,rand){
  const {w,h}=b,x=b.x-w/2,y=b.y-h/2;
  rect(c,x-4,y-4,w+8,h+8,black);
  if(world===CANAL) {
    water(c,x,y,w,h,rand,['#124355','#257c84','#2c9c98']);
    for(let i=0;i<2;i++) plate(c,x+i*(w-9),y,9,h,sand,wheat);
    if(b.id==='channel') for(const u of [x+58,x+103,x+146]) {
      for(let j=0;j<12;j++) rect(c,u+rand()*12,y+5+j*8,15,4,'#ffb86782');
    }
  } else if(world===EFI) {
    water(c,x,y,w,h,rand,[black,pine,'#438857']);
    hazards(c,x,y,w,acid);
    for(let i=0;i<w/7;i++) disc(c,x+rand()*w,y+rand()*h,rand()*6+2,3,null,'#93f87570');
  } else if(world===MALL) {
    water(c,x,y,w,h,rand,[navy,aqua,cyan]);
    for(let i=8;i<w-8;i+=37) {
      rect(c,x+i,y+h*.17,4,h*.58,'#b3ecf4c9');
      rect(c,x+i,y+h*.74,13,3,white);
    }
    for(let i=0;i<2;i++) plate(c,x,y+i*(h-14),w,14,rust,wheat);
  } else if(world===STAGE) {
    for(let i=0;i<w;i+=31) plate(c,x+i,y,28,h,wine,bronze);
    rect(c,x,y+h-8,w,5,gold);
  } else {
    foliage(c,x,y,w,h,rand,world===LAB||world===MANOR);
    if(world===MANOR) plate(c,x,y+h-15,w,15,'#2e2f45',lavender);
    if(world===ISLAND) for(let i=0;i<12;i++)
      polygon(c,[[x+i*16,y+h],[x+28+i*16,y+h-29],[x+i*16,y+h-12]],jade);
  }
}

// Edge layers, deck colour and repeat distance along each walkable segment.
const surfaces={
  [MANOR]:[black,'#918895','#2e2537','#655b68',35],
  [CANAL]:['#141c27','#ebcd95','#80634d','#bda27e',27],
  [EFI]:[black,'#93a86e','#1a2828','#4b5e55',48],
  [MALL]:['#163747','#e8b664','#87354c','#e4c9ae',49],
  [ISLAND]:[black,'#958d61','#1c2523','#66624e',58],
  [STAGE]:['#20091a','#ffca53','#70152b','#ac2639',54],
  [LAB]:['#0b111c','#7698b8','#0c1631','#354760',56]
};

function marking(c,x,r,world,rand) {
  if(world===MANOR||world===CANAL) {
    const stone=world===MANOR;
    const tone=stone?'#2a2435':'#78564b';
    rect(c,x,-r,2,r*2,tone);
    rect(c,x+2,-r,2,r*2,'#ffffea46');
    rect(c,x+2,0,stone?32:25,2,tone);
    if(stone) diamond(c,x,0,5,5,'#b5a2a3',tone);
  } else if(world===MALL) {
    rect(c,x,-r,2,r*2,'#764c4045');
    for(const s of [-1,1]) {
      diamond(c,x-23,s*(r-10),8,8,ruby);
      diamond(c,x-23,s*(r-10),4,4,wheat);
    }
  } else if(world===STAGE) {
    for(const s of [-1,1]) {
      const k=s*(r-7);
      stroke(c,[[x-27,k],[x-8,k],[x,k-s*6],[x+8,k],[x+27,k]],bronze);
      diamond(c,x,k,4,5,honey);
    }
  } else if(world===EFI) {
    rect(c,x-1,-r,2,r*2,'#1d2829');
    for(let s=0;s<4;s++) plate(c,x+4+s*9,-r+6,5,r*2-12,'#36443f','#798574');
  } else if(world===ISLAND) {
    for(const s of [-1,1]) rect(c,x-18,s*(r-7),35,3,'#d7c579');
    rect(c,x-21,-1,rand()*36,2,'#342b225d');
  } else {
    rect(c,x-15,-2,31,4,'#a4bfcd');
    for(const s of [-1,1]) rect(c,x,s*(r-6),6,4,'#85c9da');
  }
}

function roads(c,layout,world,rand) {
  const [edge,rim,dark,fill,gap]=surfaces[world];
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

function crack(c,x,y,dx,dy,k,n,rand,dusk=false) {
  const zig=[];
  for(let i=0;i<8;i++){
    const u=x+dx*i/7+rand()*12,v=y+dy*i/7+rand()*12;
    zig.push([u,v]);
    if(n&&i%3===2) crack(c,u,v,(rand()-.45)*141,dy*.36,Math.max(3,k*.42),n-1,rand,dusk);
  }
  stroke(c,zig,black,k+5);
  stroke(c,zig,dusk?'#59607c':'#632334',k);
  stroke(c,zig,dusk?'#232441':'#dd5133',2);
}

function feature(c,world,rand){
  if(world===MANOR){
    for(let i=0;i<11;i++) plate(c,758-i*4,522+i*9,126+8*i,9,'#514758','#a89ba6');
    rect(c,777,518,87,172,wine);
    for(const x of [782,856]) rect(c,x,518,3,170,bronze);
    for(let i=0;i<55;i++) rect(c,733+rand()*186,601+rand()*184,4,4,'#b52e44');
  } else if(world===CANAL){
    water(c,831,623,221,92,rand,['#14394b','#227a82','#288487']);
    water(c,131,588,197,101,rand,['#17455e','#257a82','#3a9297']);
    for(const x of [373,773,1120,1513]) for(let i=0;i<11;i++)
      plate(c,x-31,600+i*10,62,10,i===5?rust:'#ae806b','#f2d89d');
  } else if(world===EFI){
    cut(c,754,686,132,90,16,'#314439',zinc,4);
    label(c,820,707,'EFI',9,acid);
    for(const [x,y,t] of [[505,599,cyan],[855,623,acid],[1182,635,orange]]) {
      for(let j=0;j<3;j++) stroke(c,[[x-9,y+j*13],[x,y-8+j*13],[x+9,y+j*13]],t,4);
    }
  } else if(world===MALL){
    for(let i=0;i<5;i++) {
      const x=185+i*305;
      polygon(c,[[x,473],[x+137,473],[x+366,872],[x+220,872]],'#f6ffff28');
      stroke(c,[[x+67,473],[x+297,872]],'#fff9ef40',5);
    }
    for(let i=0;i<3;i++) {
      const x=752+i*65;
      diamond(c,x,774,34,27,i%2?ruby:aqua,wheat,4);
      diamond(c,x,774,16,12,wheat);
    }
  } else if(world===ISLAND){
    // Three diverging toe impressions and a deep heel in the grit.
    for(let i=0;i<6;i++) {
      c.save();c.translate(520+i*139,773-i*43+49*(i%2));c.rotate(.82);
      disc(c,0,5,13,16,'#241e19',sand);
      for(let s=-1;s<2;s++){
        const d=42-8*Math.abs(s);
        polygon(c,[[s*6-7,1],[s*18-6,-23],[s*24,-d],[s*18+6,-21],[s*6+5,1]],'#201913',sand);
      }
      c.restore();
    }
  } else if(world===STAGE){
    for(let i=0;i<11;i++) {
      const x=614+i*42;
      glow(c,x,533,4,gold);
      polygon(c,[[x-16,534],[x+16,534],[x+39,587],[x-39,587]],'#ffc14b3d');
    }
    for(let s=0;s<3;s++)
      polygon(c,[[815,548],[705+s*34,886],[843+s*29,893],[876,548]],'#ffe6ad17');
    for(let i=0;i<93;i++) rect(c,860+rand()*320,561+rand()*233,rand()*8+2,4,'#391827c9');
  } else {
    crack(c,1104,513,-197,324,21,3,rand);
    crack(c,1104,513,288,208,15,2,rand);
    crack(c,1289,354,337,575,10,2,rand,true);
    for(let j=0;j<11;j++) {
      const x=65+64*j;
      plate(c,x,706,37,8,j%2?honey:black,gray);
    }
  }
}

function terrain(world) {
  return (c,d,layout)=>{
    const rand=noise(3324);
    c.save();
    walkway(c,d.worldW,d.worldH,rand,world);
    c.translate(0,FOOT);
    for(const b of layout.landmarks) {
      if(b.kind==='plinth'&&!b.id.startsWith('outer-')) recess(c,b,world,rand);
      else light(c,b.x,b.y,Math.min(243,b.w+61),'#02010fe8');
    }
    roads(c,layout,world,rand);
    feature(c,world,rand);
    for(let j=0;j<14700;j++) rect(c,rand()*d.worldW,rand()*d.worldH-FOOT,2+rand()*6,2,j%2?'#00011122':'#ffffeb17');
    c.restore();
  };
}

function posts(c,b,w,h,body,edge) {
  for(const s of [-1,1]) {
    const x=(b.w-w)*s/2;
    plate(c,x-w/2,-h,w,h,body,edge);
    plate(c,x-w/2-3,-h-7,w+6,10,edge,white);
    glow(c,x,-h+16,5,b.opened?go:red);
  }
}

// Curien estate. Dormer windows echo the steep gables. Stone crosses,
// wrought iron and the coach wheels break up the long rows of windows.
const dusk=['#100f1c','#3d3749','#40384b','#464059','#4b4457'];
function lancet(c,x,y,w,h,tint) {
  polygon(c,[[x-w,y],[x-w,y-h*.7],[x,y-h],[x+w,y-h*.7],[x+w,y]],tint,black,5);
  rect(c,x-2,y-h+5,4,h-4,black);
  rect(c,x-w,y-h*.51,w*2,4,black);
  plate(c,x-w-4,y,w*2+8,7,gray,mist);
}

function spire(c,x,y,w,h,rand) {
  blocks(c,x-w,y-h,w*2,h,20,dusk,rand);
  polygon(c,[[x-w-10,y-h],[x,y-h-84],[x+w+10,y-h]],'#17162c',black,5);
  polygon(c,[[x-w-6,y-h-4],[x,y-h-84],[x-6,y-h-4]],'#434461');
  for(let j=0;j<5;j++) rect(c,x-6-j*7,y-h-65+j*14,13+j*14,3,black);
  rect(c,x-2,y-h-103,4,33,black);
  plate(c,x-w-5,y-h,w*2+10,9,gray,mist);
  for(let k=0;k<2;k++) lancet(c,x,y-19-63*k,w*.49,53,k?ruby:gold);
}

function ironwork(c,w,h) {
  for(let i=6;i<w;i+=14) {
    const x=i-w/2;
    plate(c,x-3,-h,6,h,black,gray);
    diamond(c,x,-h,5,11,gray,black);
  }
  for(const y of [-h+19,-27]) plate(c,-w/2,y,w,8,black,gray);
}

function manorArt(c,b) {
  const r=b.w/2,rand=noise(79),id=b.id;
  if(id==='house') {
    blocks(c,-r,-158,b.w,158,24,dusk,rand);
    polygon(c,[[-r,-157],[-137,-216],[136,-216],[r,-157]],'#202438',black,7);
    for(let j=0;j<9;j++) rect(c,-143-4*j,-215+6*j,286+8*j,2,'#414057');
    for(const s of [-1,1]) {
      spire(c,156*s,0,38,191,rand);
      for(const x of [75,102]) for(const y of [-30,-99]) lancet(c,x*s,y,11,49,x===75?orange:wine);
    }
    polygon(c,[[-80,-154],[0,-258],[80,-154]],'#463b48',black,9);
    lancet(c,0,-164,23,70,ruby);
    lancet(c,0,-32,41,113,'#492034');
    for(const s of [-1,1]) {
      plate(c,s*52-8,-158,16,145,gray,mist);
      glow(c,s*51,-69,5,gold);
    }
    stairs(c,0,0,99,5,gray,mist);
  } else if(id==='tower'||id==='chapel') {
    spire(c,0,0,r-10,id==='tower'?190:151,rand);
    if(id==='chapel') rect(c,-16,-239,32,5,black);
  } else if(id==='lamp') {
    plate(c,-25,-57,50,57,tin,gray);
    plate(c,-8,-166,16,118,black,gray);
    for(const s of [-1,0,1]) {
      stroke(c,[[0,-92],[32*s,-127],[32*s,-158]],black,7);
      lantern(c,32*s,-143-27*(1-s*s),gold);
    }
  } else if(id==='pass'||id==='iron'){
    if(!b.opened) ironwork(c,b.w,id==='iron'?69:110);
    if(id==='pass') posts(c,b,22,123,'#40384b',mist);
  } else if(id==='oak') {
    for(let i=0;i<3;i++) crack(c,-16,0,97*i-101,-157-rand()*45,21,3,rand,true);
    for(let i=0;i<8;i++) polygon(c,[[0,-93],[-73+rand()*155,0],[12,-12]],'#100f1d');
  } else if(id==='coach') {
    polygon(c,[[-70,-123],[37,-123],[57,-31],[-62,-31]],wine,black,6);
    plate(c,-81,-131,124,11,black,gray);
    for(const i of [-44,-3]) plate(c,i,-111,30,45,black,bronze);
    plate(c,-80,-49,165,14,black,gray);
    for(const x of [-49,54]) {
      disc(c,x,-27,28,28,black,bronze,4);
      for(let i=0;i<8;i++) stroke(c,[[x,-27],[x+24*Math.cos(i*tau/8),-27+24*Math.sin(i*tau/8)]],gray,2);
    }
    lantern(c,67,-59,orange);
  } else if(id==='cypress') {
    for(const i of [-1,0,1]) polygon(c,[[i*51-30,-6],[i*51,-181+i*i*56],[i*51+14,-89],[i*51+25,-6]],pine,black,4);
  } else for(let i=-1;i<2;i++) {
    const x=r*i*.65,h=i?56:91;
    plate(c,x-8,-h,16,h,gray,mist);
    plate(c,x-19,-h+16,38,10,gray,mist);
    plate(c,x-18,-20,36,19,'#403f55',gray);
  }
}
function lantern(c,x,y,color) {
  plate(c,x-10,y-26,20,26,color,black);
  polygon(c,[[x-17,y-25],[x,y-43],[x+17,y-25]],black);
  glow(c,x,y-13,6,color);
}

// A narrow belfry and ochre waterfront. Blinds project from the upper
// windows while arches open onto the quays at street level.
function arcade(c,x,y,w,h,tint,trim) {
  c.beginPath();
  c.moveTo(x-w,y);
  c.arc(x,y-h+w,w,Math.PI,tau);
  c.lineTo(x+w,y);
  paint(c,tint,trim,5);
}

function awning(c,x,y,w,color) {
  const size=w/10;
  for(let i=0;i<10;i++){
    const u=x+i*size,clr=i%2?white:color;
    polygon(c,[[u+6,y],[u+size-5,y],[u+size,y+22],[u,y+22]],clr);
    rect(c,u,y+22,size,8,clr);
    disc(c,u+size/2,y+29,size/2,6,clr);
  }
  rect(c,x,y+20,w,4,'#26061255');
}

function dolphin(c,x,h) {
  plate(c,x-9,-h,19,h,ruby,black);
  for(let i=0;i<h-13;i+=22) polygon(c,[[x-7,-h+i],[x+8,-h+i+8],[x+8,-h+i+18],[x-7,-h+i+10]],white);
  disc(c,x,-h,11,5,gold,black);
  rect(c,x-13,-15,26,8,navy);
}

function canalArt(c,b) {
  const r=b.w/2,id=b.id;
  if(id==='campanile'){
    plate(c,-44,-156,88,155,rust,wheat);
    for(let i=0;i<6;i++) rect(c,-41,-151+i*24,80,2,'#b86c51');
    for(let i=-1;i<2;i++) arcade(c,i*27,-60,7,66,black,sand);
    plate(c,-52,-221,104,75,wheat,white);
    for(let i=-1;i<2;i++) arcade(c,32*i,-154,12,56,navy,sand);
    for(const y of [-226,-147,-25]) plate(c,-58,y,116,14,sand,wheat);
    polygon(c,[[-57,-226],[0,-301],[57,-226]],aqua,navy,4);
    polygon(c,[[-51,-229],[0,-296],[-9,-229]],mist);
    rect(c,-3,-314,6,29,gold);
    rect(c,-10,-307,20,5,gold);
  } else if(id==='bow'||id==='gondola') {
    disc(c,0,-12,r,13,'#183852a8');
    polygon(c,[[-r,-60],[27-r,-38],[r-42,-34],[r,-64],[r-17,-19],[r-53,-8],[35-r,-8]],black,navy,3);
    stroke(c,[[-r,-59],[27-r,-38],[r-42,-34],[r,-64]],gold,4);
    for(let i=0;i<3;i++) plate(c,i*35-58,-57,23,24,ruby,bronze);
    stroke(c,[[r-26,-36],[r-11,-86],[r-2,-89]],mist,7);
    for(let j=0;j<5;j++) rect(c,r-19,-76+5*j,21,3,mist);
    stroke(c,[[-67,-76],[47,-6]],sand,6);
  } else if(id==='pass'){
    for(const s of [-1,1]) {
      dolphin(c,s*(r-10),93);
      glow(c,s*(r-10),-90,7,b.opened?go:red);
    }
    if(!b.opened) {
      for(let j=0;j<3;j++) plate(c,9-r,-71+21*j,b.w-18,19,copper,sand);
      stroke(c,[[-r,-71],[r,-9]],black,6);
    }
  } else if(id==='poles'||id==='buoy'||id==='dock') {
    for(let i=-1;i<2;i++) dolphin(c,i*r*.68,78+i*17);
    if(id==='buoy'||id==='dock') lantern(c,0,-79,gold);
  } else {
    const wide=id==='palazzo',h=wide?216:id==='inn'?186:id==='market'?98:153;
    const clr=wide?'#d57a59':id==='inn'?'#d19358':id==='villa'?'#cf916a':'#dda864';
    plate(c,-r,-h,b.w,h,clr,wheat);
    polygon(c,[[-r-9,-h],[18-r,-h-28],[r-28,-h-28],[r+9,-h]],rust,coal,3);
    for(let x=10-r;x<r-10;x+=12) stroke(c,[[x,-h-27],[x*1.1,-h]],'#d37652',5);
    plate(c,-r-6,-h,b.w+12,10,sand,wheat);
    const count=Math.floor(b.w/47),s=b.w/count;
    for(let i=0;i<count;i++){
      const x=-r+(i+.5)*s;
      arcade(c,x,-5,s*.4,72,navy,wheat);
      rect(c,x-3,-64,6,54,copper);
      for(let y=-88;y>-h+42;y-=61){
        arcade(c,x,y,12,43,i%2?navy:gold,wheat);
        for(const z of [-1,1]) plate(c,x+z*18-4,y-34,9,38,pine,aqua);
        plate(c,x-18,y,36,6,sand,wheat);
      }
    }
    if(id==='market'||id==='cafe') awning(c,-r,-89,b.w,id==='market'?aqua:ruby);
    if(wide) {
      ironwork(c,b.w,98);
      plate(c,-r,-71,b.w,11,sand,wheat);
    }
    for(const z of [-1,1]) lantern(c,z*(r-8),-38,gold);
  }
}

// EFI plant. Oxygenators grow from the broken concrete housing. The
// three wings are differentiated by server lights, glass and foliage.
function vat(c,x,y,r,h,clr) {
  rect(c,x-r,y-h,2*r,h,black);
  wash(c,x-r+4,y-h+7,2*r-8,h-12,[pine,clr,pine,black]);
  for(let j=0;j<9;j++) {
    const u=x+Math.sin(j*17.3)*(r-8),v=y-h*j/9;
    disc(c,u,v,3,4,null,white);
  }
  rect(c,x-r+8,y-h,5,h,white);
  for(const v of [y-h,y-17]) {
    plate(c,x-r-3,v,2*r+6,21,tin,zinc);
    rect(c,x-r+3,v+8,r*2-6,5,coal);
  }
}

function cabinet(c,x,y,w,h,color) {
  plate(c,x,y,w,h,tin,zinc);
  for(let i=7;i<h-13;i+=15) {
    plate(c,x+5,y+i,w-10,15,ink,tin);
    rect(c,x+12,y+i+4,w-37,5,black);
    rect(c,x+w-19,y+i+4,7,5,i%2?color:white);
  }
}

function efiArt(c,b) {
  const id=b.id,r=b.w/2,rand=noise(614);
  if(id==='graft') {
    cut(c,-125,-160,250,146,23,tin,zinc,6);
    cut(c,-111,-146,222,130,21,black,pine,6);
    for(let i=-1;i<2;i++) vat(c,67*i,-27,28,115,i?jade:acid);
    for(let i=0;i<12;i++){
      const x=rand()*207-104;
      const pts=[[x,-7],[x*.45,-48],[x*.25,-102],[x*.7,-173],[x*1.08,-211-rand()*45]];
      stroke(c,pts,black,17);
      stroke(c,pts,i%2?'#49462c':'#725335',10);
      stroke(c,pts,'#8e9255',3);
    }
    foliage(c,-103,-251,211,79,rand,false);
    for(const x of [-101,101]) plate(c,x-12,-169,24,164,tin,zinc);
    plate(c,-129,-35,258,35,coal,gray);
    hazards(c,-119,-26,238,acid);
    plate(c,-51,-188,103,54,pine,tin);
    label(c,0,-179,'EFI',7,acid);
  } else if(id==='servers'||id==='storage'||id==='rack') {
    const n=id==='servers'?3:2;
    for(let i=0;i<n;i++) {
      const h=155+17*(i%2);
      cabinet(c,i*b.w/n-r,-h,b.w/n,h,id==='servers'?cyan:orange);
    }
  } else if(id==='pass'){
    if(!b.opened) {
      louvers(c,-r,-114,b.w,114,10);
      hazards(c,-r,-63,b.w,acid);
    }
    posts(c,b,23,134,pine,tin);
  } else if(id==='vat'||id==='tanks'||id==='coil'){
    const n=id==='coil'?4:2;
    for(let i=0;i<n;i++) vat(c,(i+.5)*b.w/n-r,-6,r/n-4,id==='tanks'?110:170,id==='coil'?orange:acid);
  } else {
    plate(c,-r,-148,b.w,148,'#344e43',zinc);
    for(let i=-1;i<=1;i++) {
      const x=i*b.w*.29;
      louvers(c,x-r*.23,-133,r*.46,95,11,gray);
      glow(c,x,-23,4,i?acid:orange);
    }
    for(let i=0;i<4;i++) stroke(c,[[i*17-35,-155],[i*17-35,-122],[r-7,-61+i*7]],black,8);
  }
}

// Willamette. The escalator has a glass balustrade on the near side,
// leaving the visible treads free for the motion pass.
function palm(c,x,y,h) {
  stroke(c,[[x,y],[x-8,y-h*.52],[x,y-h]],'#754e37',13);
  const a=y-h;
  for(let i=0;i<9;i++){
    const u=Math.cos(i*tau/9)*61,v=Math.sin(i*tau/9)*51;
    polygon(c,[[x,a],[x+u*.36-11,a+v*.49-14],[x+u*.8,a+v-18],[x+u,a+v+19],[x+u*.54,a+v*.5+3]],i%2?jade:'#77a85d',pine,3);
    stroke(c,[[x,a],[x+u*.69,a+v*.67-7]],'#a6cb65',2);
  }
  for(const z of [-1,1]) disc(c,x+z*6,a+10,7,9,copper,coal);
}

function shopping(c,x,y,r) {
  stroke(c,[[x-r,y-60],[x-r*.58,y-56],[x-r*.43,y-15],[x+r*.7,y-15]],navy,5);
  for(const dx of [-.3,.54]) disc(c,x+r*dx,y-6,6,6,black,gray);
  polygon(c,[[x-r*.6,y-51],[x+r*.91,y-51],[x+r*.62,y-24],[x-r*.46,y-24]],'#526a79',white,3);
  for(let j=0;j<6;j++) rect(c,x-r*.41+r*.18*j,y-49,3,22,mist);
  rect(c,x-r*.72,y-61,19,6,ruby);
}

function mallArt(c,b) {
  const id=b.id,r=b.w/2;
  if(id==='escalator') {
    polygon(c,[[-121,-7],[-121,-53],[-73,-53],[63,-187],[119,-187],[119,-7]],navy,black,4);
    polygon(c,[[-106,-22],[-71,-54],[68,-185],[119,-185],[-52,-21]],gray,mist,6);
    for(let i=0;i<15;i++) plate(c,-99+i*11,-38-i*10,50,12,tin,zinc);
    polygon(c,[[-75,-6],[-75,-54],[-33,-54],[82,-163],[124,-164],[124,-6]],'#5a949d',navy,6);
    polygon(c,[[-46,-9],[54,-110],[87,-110],[3,-9]],'#b4ebec6e');
    stroke(c,[[-71,-16],[-68,-46],[-33,-46],[83,-155],[118,-155]],cyan,4);
    stroke(c,[[-121,-30],[-117,-79],[-85,-79],[48,-205],[116,-205]],navy,8);
    plate(c,57,-56,46,41,navy,white);
    stroke(c,[[67,-27],[92,-48],[92,-32],[92,-48],[76,-48]],go,5);
  } else if(id==='seat'||id==='palm'){
    palm(c,-49,-28,id==='seat'?110:134);
    palm(c,47,-28,id==='seat'?94:90);
    for(let i=0;i<3;i++) plate(c,-r,-44+i*12,b.w,14,rust,wheat);
    plate(c,-r-3,-13,b.w+6,13,pine,mist);
  } else if(id==='cart') {
    shopping(c,2,-44,45);
    shopping(c,-3,0,45);
  } else if(id==='map'||id==='desk'){
    plate(c,-12,-45,24,44,navy,mist);
    plate(c,-r,-166,b.w,127,navy,white);
    label(c,0,-153,'MAP',5,honey);
    plate(c,8-r,-121,b.w-16,68,mist,white);
    for(let i=0;i<4;i++) for(let j=0;j<2;j++)
      rect(c,16-r+i*(b.w-26)/4,-110+j*25,(b.w-38)/5,17,(j+i)%2?aqua:ruby);
    glow(c,8,-76,5,rose);
  } else if(id==='pass'){
    if(!b.opened){
      plate(c,-r,-68,b.w,50,wheat,white);
      for(let x=6-r;x<r-17;x+=23) polygon(c,[[x,-26],[x+17,-61],[x+27,-61],[x+12,-26]],orange);
    }
    posts(c,b,18,81,aqua,white);
  } else {
    const diner=id==='diner'||id==='food';
    const color=diner?ruby:id==='boutique'?lavender:id==='toys'?'#23ae94':'#5263aa';
    const name=diner?'DINER':id==='toys'?'TOYS':id==='music'?'MUSIC':'STYLE';
    const h=id==='food'?131:174;
    plate(c,-r,-h,b.w,h,color,navy);
    plate(c,6-r,56-h,b.w-12,h-68,navy,wheat);
    const n=diner?4:3,s=(b.w-20)/n;
    for(let i=0;i<n;i++){
      const x=10-r+s*i;
      wash(c,x,63-h,s-6,h-85,['#162b40',color,navy]);
      polygon(c,[[x,103-h],[x+s-6,65-h],[x+s-6,89-h],[x,127-h]],'#e7ffff4d');
      if(diner) {
        plate(c,x,-41,s,13,zinc,white);
        disc(c,x+s/2,-48,14,9,orange,honey);
      } else if(id==='music') {
        disc(c,x+s*.47,-60,28,28,coal,white);
        disc(c,x+s*.47,-60,10,10,rose);
      } else if(id==='toys') {
        plate(c,x+5,-46,27,26,ruby,honey);
        plate(c,x+15,-69,25,25,gold,white);
      } else polygon(c,[[x+2,-70],[x+13,-90],[x+30,-90],[x+43,-70],[x+31,-63],[x+33,-35],[x+11,-35],[x+13,-63]],i%2?cyan:rose,navy,3);
    }
    plate(c,-r,-h,b.w,50,color,white);
    label(c,0,8-h,name,7,white);
    for(let x=10-r;x<r;x+=14) glow(c,x,49-h,3,honey);
    if(diner) {
      awning(c,-r,55-h,b.w,ruby);
      for(let i=0;i<Math.floor(b.w/13)-1;i++) rect(c,i*13+3-r,-16,13,11,i%2?white:navy);
    }
  }
}

function wheel(c,x,y,r) {
  disc(c,x,y,r,r,black,ink,3);
  disc(c,x,y,r*.54,r*.54,tin,gray);
  disc(c,x,y,r*.23,r*.23,black);
}

function utility(c,b,clr,truck) {
  const r=b.w/2;
  if(truck) plate(c,-r,-115,r*1.25,85,clr,zinc);
  else polygon(c,[[10-r,-46],[35-r,-89],[18,-89],[r-15,-46]],clr,black,4);
  polygon(c,[[13,-45],[13,-90],[r-35,-90],[r-13,-45]],clr,black,3);
  plate(c,16,-85,r-48,42,navy,mist);
  if(!truck) plate(c,37-r,-83,r-26,38,navy,mist);
  plate(c,-r,-58,b.w,42,clr,zinc);
  rect(c,-r+5,-48,b.w-8,6,truck?rust:army);
  rect(c,r-14,-46,12,10,honey);
  for(const s of [-1,1]) wheel(c,s*(r-37),-19,20);
  if(clr===army) {
    for(let i=0;i<3;i++) stroke(c,[[r-85+i*12,-80],[r-58+i*12,-29]],black,5);
  } else if(!truck) {
    plate(c,-29,-99,52,13,black,gray);
    glow(c,-12,-98,6,red);
    glow(c,7,-98,6,glacier);
  }
}

// Ibis Island. The directional fan is built up as a set of pitched vanes.
function fan(c,x,y,r){
  disc(c,x,y,r,r,black,tin,7);
  for(let i=0;i<7;i++){
    c.save();c.translate(x,y);c.rotate(i*tau/7);
    polygon(c,[[0,-6],[-r*.37,-r*.55],[-r*.24,-r*.87],[r*.3,-r*.84],[7,-14]],tin,zinc);
    c.restore();
  }
  disc(c,x,y,r*.27,r*.27,army,black,4);
}
function ibisArt(c,b) {
  const id=b.id,r=b.w/2,rand=noise(91);
  if(id==='lab'){
    polygon(c,[[-r,0],[-r+36,-147],[-88,-177],[139,-177],[r,0]],'#77816c',black,5);
    for(let i=0;i<8;i++) rect(c,19-r,-145+i*17,b.w-33,3,'#2126236d');
    for(let i=0;i<6;i++) plate(c,-102+i*40,-139,38,32,navy,zinc);
    plate(c,-92,-102,183,102,ink,army);
    louvers(c,-65,-91,126,91,9,zinc);
    hazards(c,-67,-28,130);
    plate(c,-37,-149,71,42,army,zinc);
    numbers(c,0,-143,'03',6,honey);
    for(const s of [-1,1]) {
      glow(c,s*81,-84,6,red);
      foliage(c,s*127-20,-81,36,72,rand,false);
    }
    foliage(c,-112,-181,239,24,rand,false);
    for(let j=0;j<3;j++) stroke(c,[[-110+j*14,-143],[-85+j*18,-105],[-78+j*21,-63]],black,6);
  } else if(id==='mast'){
    for(let i=0;i<5;i++){
      const v=-52*i;
      stroke(c,[[-37,v],[37,v-52],[37,v],[-37,v-52],[-37,v]],zinc,6);
      rect(c,-42,v-51,84,6,army);
    }
    plate(c,-5,-297,10,50,gray,mist);
    glow(c,0,-296,5,red);
    polygon(c,[[-69,-227],[35,-154],[-18,-148],[-55,-174]],zinc,ink,5);
    stroke(c,[[-21,-166],[12,-228],[22,-236]],navy,6);
    glow(c,19,-234,4,cyan);
  } else if(id==='jeep'||id==='wreck') utility(c,b,army,id==='wreck');
  else if(id==='pass'||id==='fence') {
    if(!b.opened) for(let j=0;j<5;j++){
      rect(c,-r,-111+j*20,b.w,9,'#fe151650');
      rect(c,-r,-108+j*20,b.w,4,'#ff453d');
      rect(c,-r,-107+j*20,b.w,2,'#ffebcc');
    }
    posts(c,b,20,131,army,zinc);
  } else if(id==='left'||id==='right'||id==='gear') {
    plate(c,-r,-158,b.w,158,army,zinc);
    hazards(c,2-r,-45,b.w-4);
    louvers(c,7-r,-138,b.w-14,71,6);
    rect(c,-19,-25,38,8,id==='gear'?honey:red);
    if(id==='right') glow(c,0,-152,6,red);
  } else {
    plate(c,-r,-144,b.w,144,army,zinc);
    fan(c,0,-83,59);
    hazards(c,7-r,-22,b.w-14);
    for(const s of [-1,1]) plate(c,s*(r-12)-8,-128,16,92,tin,zinc);
  }
}

// Carnegie Hall. The gold shell recedes behind two pairs of wing curtains.
const plum='#440f24',mahogany='#45151b',velvet='#92132d';
function drape(c,x,y,w,h){
  const n=Math.floor(w/11);
  for(let i=0;i<n;i++) {
    const u=x+i*w/n,depth=h-i%3*3;
    plate(c,u,y,w/n+2,depth,i%2?velvet:ruby,i%2?ruby:'#ea5265',plum);
    disc(c,u+w/n/2,y+depth-3,w/n/2+1,7,bronze,gold);
  }
}
function column(c,x,h){
  plate(c,x-12,-h,24,h,sand,honey);
  for(let i=-1;i<=1;i++) rect(c,x-7+i*6,-h,4,h,bronze);
  for(const z of [-30,-h]) {
    plate(c,x-18,z,36,25,bronze,wheat);
    rect(c,x-15,z+12,30,4,gold);
  }
}
function chandelier(c,x,y) {
  rect(c,x-2,y-55,4,70,bronze);
  for(let i=-3;i<=3;i++){
    const u=x+i*15,v=y+38-i*i*3;
    stroke(c,[[x,y-9],[u,v],[u,v-14]],gold,3);
    glow(c,u,v-21,4,honey);
    diamond(c,u,v+13,5,11,white,bronze);
  }
}
function concertArt(c,b) {
  const id=b.id,r=b.w/2;
  if(id==='curtain'){
    plate(c,-r,-212,b.w,199,mahogany,black);
    arcade(c,0,-29,161,247,plum,gold);
    arcade(c,0,-29,133,227,'#1c1120',bronze);
    light(c,10,-129,95,'#fb8b3648');
    for(const s of [-1,1]) {
      column(c,188*s,224);
      column(c,152*s,210);
      drape(c,115*s-30,-187,60,154);
      stroke(c,[[s*81,-196],[s*126,-104],[s*149,-54]],'#f26666',5);
      plate(c,115*s-31,-93,62,16,bronze,gold);
    }
    for(let i=-5;i<6;i++) {
      const y=-204+i*i*1.52;
      disc(c,i*27,y,31,34,velvet,gold,4);
      diamond(c,i*27,y+37,6,9,bronze,gold);
    }
    drape(c,-153,-218,306,39);
    chandelier(c,0,-125);
    stairs(c,0,0,288,5,copper,honey);
    for(let i=-6;i<7;i++) glow(c,i*23,-34,3,gold);
  } else if(id==='piano') {
    for(const x of [-55,42,61]) plate(c,x,-72,9,68,black,gray);
    polygon(c,[[-70,-69],[-67,-131],[-11,-155],[53,-150],[73,-110],[45,-70]],black,gray,4);
    polygon(c,[[-70,-100],[-64,-130],[12,-152],[61,-133],[69,-99],[-28,-86]],bronze,black);
    for(let i=-7;i<7;i++) stroke(c,[[-26+i*6,-88],[i*6,-128]],gold);
    polygon(c,[[-75,-116],[-75,-186],[-43,-196],[37,-183],[65,-147],[44,-129]],black,gray,4);
    plate(c,-71,-97,139,52,black,gray);
    for(let i=0;i<16;i++){
      rect(c,-64+i*8,-66,7,16,white);
      if(i%4) rect(c,-61+i*8,-66,5,9,black);
    }
  } else if(id==='pass'){
    if(!b.opened) drape(c,-r,-144,b.w,131);
    posts(c,b,22,157,bronze,gold);
  } else if(id==='loge'||id==='balcony') {
    plate(c,-r,-159,b.w,159,mahogany,honey);
    arcade(c,0,-65,r-9,131,plum,gold);
    drape(c,11-r,-137,28,69);
    drape(c,r-39,-137,28,69);
    for(let x=14-r;x<r-9;x+=32) {
      disc(c,x,-62,15,19,velvet,gold);
      diamond(c,x,-21,8,13,gold,bronze);
    }
    plate(c,-r,-52,b.w,14,bronze,honey);
    plate(c,-r,-12,b.w,12,bronze,wheat);
  } else if(id==='organ'){
    for(let i=-6;i<7;i++) {
      const h=161+12*Math.abs(i);
      plate(c,i*14-6,-h,12,h,bronze,honey);
      rect(c,i*14-3,-h+23,7,6,black);
    }
    plate(c,-r,-79,b.w,79,mahogany,gold);
    for(let i=0;i<18;i++) rect(c,i*8-71,-56,6,26,wheat);
  } else if(id==='west'||id==='east') {
    column(c,-21,174);column(c,21,174);
    drape(c,-19,-157,38,141);
  } else if(id==='cello'){
    for(const s of [-1,1]) {
      disc(c,19*s,-29,22,27,copper,mahogany,3);
      disc(c,15*s,-67,17,21,copper,mahogany,3);
    }
    rect(c,-17,-79,34,61,copper);
    plate(c,-9,-163,18,141,mahogany,black);
    for(let i=-1;i<=1;i++) rect(c,i*4,-158,2,133,gold);
    disc(c,0,-165,13,16,bronze,mahogany);
    stroke(c,[[46,0],[31,-149]],wheat,5);
  } else {
    const n=Math.floor(b.w/36);
    for(let j=2;j>=0;j--) for(let i=0;i<n;i++){
      const x=(i+.5)*b.w/n-r,y=-16-j*31;
      cut(c,x-15,y-35,31,34,8,velvet,mahogany,4);
      rect(c,x-12,y-29,23,4,ruby);
      plate(c,x-16,y-7,35,13,ruby,black);
      for(const s of [-1,1]) plate(c,x+s*16-3,y-17,6,24,bronze,gold);
    }
  }
}

// Hawkins. The tear in the concrete follows forked, irregular paint lines.
// Wiring remains rectilinear on the unaffected side.
function television(c,x,y,w,h) {
  plate(c,x,y,w,h,'#524335',sand);
  cut(c,x+6,y+5,w-21,h-16,6,pine,black,4);
  for(let j=0;j<h-23;j+=5) rect(c,x+10,y+9+j,w-28,2,aqua);
  stroke(c,[[x+9,y+h*.54],[x+w*.31,y+h*.54],[x+w*.42,y+9],[x+w*.5,y+h*.65],[x+w*.64,y+h*.54],[x+w-21,y+h*.54]],go,2);
  for(const v of [13,26]) disc(c,x+w-8,y+v,4,4,gray,black);
}
function bikes(c,x,y,r,tint) {
  for(const s of [-1,1]) disc(c,x+s*r*1.51,y-r,r,r,null,black,6);
  stroke(c,[[x+r,y-r*3],[x+1.5*r,y-r],[x+.95*r,y-2.52*r],[x-r*.7,y-2.31*r],[x-1.6*r,y-r],[x,y-r],[x+.98*r,y-r*2.52],[x,y-r],[x-.85*r,y-r*2.9]],tint,5);
  rect(c,x-1.42*r,y-r*3,r,6,black);
  rect(c,x+r*.85,y-r*3.23,r*.76,5,mist);
}

function hawkinsArt(c,b) {
  const id=b.id,r=b.w/2,rand=noise(3451);
  if(id==='lab'){
    plate(c,-r,-198,b.w,198,'#6b615b',zinc);
    const colors=['#153349','#18364b','#31526c','#2b4964',honey];
    for(let j=0;j<4;j++) {
      for(let i=0;i<13;i++) {
        const x=7-r+i*22,y=-181+j*42;
        plate(c,x,y,20,31,colors[rand()*5|0],navy);
        rect(c,x,y+21,19,4,black);
      }
      plate(c,-r-6,-193+j*42,b.w+12,12,gray,mist);
    }
    for(const s of [-1,1]) {
      plate(c,s*85-7,-183,14,183,gray,zinc);
      glow(c,s*82,-38,6,honey);
    }
    plate(c,-67,-61,134,61,ink,gray);
    for(let i=-1;i<2;i++) plate(c,i*32-15,-44,31,44,'#345675',mist);
    plate(c,-87,-81,174,34,navy,mist);
    label(c,0,-75,'HAWKINS',4,white);
    stairs(c,0,0,103,2,gray,mist);
  } else if(id==='rift'){
    blocks(c,-r,-171,b.w,171,47,['#1a1d2b','#464452','#493e53','#534c52','#3a414f'],rand);
    for(let i=0;i<17;i++) {
      const v=i*tau/17;
      crack(c,0,-109,102*Math.cos(v),90*Math.sin(v),14,2,rand,!!(i%2));
    }
    const edge=[[-25,-6],[-37,-48],[-68,-99],[-21,-141],[-14,-190],[32,-221],[28,-148],[61,-103],[43,-75],[26,-20],[10,0]];
    polygon(c,edge,black,'#79132c',23);
    polygon(c,edge,'#470c26','#ff5826',8);
    polygon(c,[[-15,-24],[-42,-103],[-2,-122],[14,-173],[14,-132],[37,-100],[12,-42]],black,ruby,6);
    stroke(c,[[0,-26],[8,-62],[-16,-103],[8,-142]],orange,4);
    light(c,0,-98,101,'#ff44006f');
  } else if(id==='roots'){
    foliage(c,-r+25,-172,b.w-49,160,rand,true);
    for(let i=0;i<10;i++) crack(c,rand()*93-46,-5,rand()*153-69,-117-rand()*64,13,2,rand,true);
    for(let i=0;i<4;i++) glow(c,rand()*135-69,-120+rand()*65,4,red);
  } else if(id==='booth') {
    cabinet(c,-r,-152,r,149,go);
    cabinet(c,0,-152,r,149,red);
    for(const x of [-r,0]) television(c,x,-181,r,67);
    for(let j=0;j<4;j++) stroke(c,[[37+j*8,-91],[8+j*4,-18],[-71-j*6,-6]],black,4);
  } else if(id==='monitor'){
    plate(c,-r,-37,b.w,37,'#836653',sand);
    television(c,-r,-103,b.w,71);
    for(const s of [-1,1]) stroke(c,[[4,-103],[36*s,-146]],zinc,4);
  } else if(id==='antenna') {
    for(const s of [-1,1]) {
      stroke(c,[[s*46,-2],[0,-237],[s*24,-22]],gray,7);
      for(let i=0;i<6;i++) stroke(c,[[s*(42-i*6),-27-i*32],[-s*(36-i*6),-62-i*32]],mist,4);
      stroke(c,[[s*66,-161],[0,-161],[0,-265]],mist,6);
    }
    glow(c,0,-269,6,red);
    for(let i=-1;i<2;i++) rect(c,-4,-223+i*38,9,20,ruby);
  } else if(id==='bikes'){
    bikes(c,-28,-29,22,ruby);
    bikes(c,36,-4,20,honey);
  } else if(id==='van'||id==='car') utility(c,b,id==='van'?mist:'#7e8d95',id==='van');
  else if(id==='pass'){
    posts(c,b,20,115,navy,gray);
    if(!b.opened) for(const y of [-87,-45]){
      plate(c,-r,y,b.w,20,white,zinc);
      for(let i=0;i<4;i++) polygon(c,[[8-r+i*30,y+1],[24-r+i*30,y+1],[14-r+i*30,y+18],[i*30-r,y+18]],ruby);
    }
  } else {
    plate(c,-r,-99,b.w,99,navy,black);
    for(let i=0;i<b.w;i+=16){
      stroke(c,[[i-r,-4],[Math.min(i+32,b.w)-r,-90]],gray);
      stroke(c,[[i-r,-90],[Math.min(i+32,b.w)-r,-4]],gray);
    }
    for(const s of [-1,1]) plate(c,s*(r-5)-5,-142,10,142,gray,mist);
    for(let i=0;i<3;i++) rect(c,-r,-133+i*11,b.w,3,gray);
    if(id==='guard') lantern(c,0,-90,orange);
  }
}

function detail(c,id,t) {
  if(id==='house') {
    light(c,0,-203,57,'#ff432894');
    for(let i=0;i<2;i++) light(c,102*i-51,-68,34+9*Math.sin(i+t*2),'#ff802478');
  } else if(id==='gondola') {
    for(let i=0;i<7;i++) rect(c,22*i-84+8*Math.sin(i+t),-4+i%2*4,17,2,'#83eced99');
  } else if(id==='graft') {
    light(c,0,-127,101+31*Math.cos(t*2),'#b2ff286e');
  } else if(id==='escalator') {
    for(let i=0;i<12;i++){
      const n=(t*4+i)%12;
      rect(c,-93+n*11,-37-n*10,13,3,honey);
    }
  } else if(id==='mast') {
    light(c,0,-296,17+11*Math.sin(t*5),'#ff3a22cf');
  } else if(id==='curtain') {
    light(c,0,-119,85+13*Math.cos(t*3),'#ffae4366');
  } else if(id==='rift'){
    light(c,0,-95,99+37*Math.sin(t*2),'#ff461f6a');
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
      surface.width=Math.ceil(b.w*.5)+106;
      surface.height=198;
      const brush=surface.getContext('2d');
      if(brush) {
        brush.scale(.5,.5);
        brush.translate(surface.width,350);
        paintSprite(brush,b);
        layer=surface;
        cache.set(key,layer);
      }
    }
    if(layer) {
      ctx.imageSmoothingEnabled=false;
      ctx.drawImage(layer,-layer.width,-350,2*layer.width,2*layer.height);
    } else paintSprite(ctx,b);
    detail(ctx,b.id,reducedMotion?0:time);
    ctx.restore();
  };
}

function atmosphere(world) {
  return (c,d,layout,time,{reducedMotion}={})=>{
    const t=reducedMotion?0:time;
    c.save();c.translate(0,FOOT);
    if(world===MANOR||world===ISLAND) {
      for(let i=0;i<84;i++) {
        const x=(i*163+t*41)%1868,y=(i*59+t*276)%1052;
        stroke(c,[[x,y],[x+3,y+18]],'#ccdeff5d');
      }
    } else if(world===CANAL||world===EFI||world===MALL) {
      for(const b of layout.landmarks) {
        if(b.kind!=='plinth'||b.id.startsWith('outer-')) continue;
        for(let i=0;i<b.w/9;i++){
          const x=b.x+(i*29+12*Math.sin(i+t))%(b.w-21)-b.w/2;
          const y=b.y+i*73%(b.h*.66)-b.h*.31;
          rect(c,x+3,y,13,2,world===EFI?'#c5ea695f':'#ebffff89');
        }
      }
    } else {
      for(let i=0;i<112;i++) {
        const k=(i*.217+t*.087)%1;
        const x=117+i*175%1661+15*Math.sin(t+i);
        const y=1000-k*960;
        rect(c,x,y,3,world===STAGE?6:3,world===STAGE?orange:'#def2ffbf');
      }
      if(world===LAB) light(c,1263,655,233+28*Math.cos(t*.56),'#ff322426');
    }
    c.restore();
  };
}

export default {
  [MANOR]:{
    plan:curien,ground:terrain(MANOR),prop:prop(manorArt),air:atmosphere(MANOR),
    sprites:{
      stones:'Monuments de la galerie. Trois croix grises jointives sur de courts socles violets, pierre luisante sur les bords sous la pluie.',
      oak:'Chêne foudroyé. Tronc noir à racines en griffes se divisant en trois charpentières dénudées, ramures éclairées en bleu froid.',
      chapel:'Chapelle du manoir. Étroit clocher en pierre violacée, toit aigu surmonté d’une croix et deux lancettes rouge et jaune.',
      house:'Manoir Curien. Deux tours pointues encadrent la longue façade gothique, pignon central à verrière rouge et double porte aux lanternes d’or au-dessus du perron.',
      tower:'Tour de guet. Flèche d’ardoise à faîte de fer, deux fenêtres hautes superposées, appuis saillants et murs de pierre mouillée.',
      tombs:'Sépultures du caveau. Trois croix aux arêtes de pierre pâle sur des bases très espacées, grande croix au milieu.',
      pass:'Grille du domaine. Fermée, piques en fer forgé et deux traverses entre les piliers. Ouverte, deux feux verts sur les montants de pierre seuls.',
      lamp:'Réverbère du portail. Trois lanternes à chapeaux noirs et vitres orange portées par des bras divergents sur un piédestal massif.',
      coach:'Voiture du perron. Fiacre bordeaux à deux vitres noires, roues à fins rayons et jantes dorées, petite lanterne au bout du siège.',
      graves:'Croix du retour. Groupe de trois tombes en escalier, pierres grises à rebord bleu clair et pieds individuels en schiste.',
      iron:'Palissade de la serre. Longue clôture basse à pointes de lance gris acier, deux rails sombres et reflets sur les barreaux.',
      cypress:'Massif des cyprès. Trois aiguilles végétales vert pétrole au bord noir, la pointe du milieu dépasse largement ses voisines.'
    },
    brief:'Manoir Curien. Remonter le tapis taché de pétales jusqu’aux deux tours ou longer le fiacre sous la pluie. Les escaliers se séparent devant les lancettes et desservent les tombes au nord. La grille près du candélabre offre un retour direct vers les cyprès. Préserver les reflets rouges sur la pierre violette.'
  },
  [CANAL]:{
    plan:goldman,ground:terrain(CANAL),prop:prop(canalArt),air:atmosphere(CANAL),
    sprites:{
      villa:'Maison du premier quai. Façade ocre à tuiles rouges, hautes arcades sombres sous les fenêtres à volets et deux lanternes à hauteur du quai.',
      campanile:'Campanile des canaux. Haute tour de brique à deux rangs de baies en arc, chambre des cloches crème et flèche de cuivre vert couronnée d’or.',
      cafe:'Café des marches. Large store rayé rouge et blanc sous les volets verts, arches de pierre claire, toit de terre cuite et deux feux d’entrée.',
      palazzo:'Palais de la marée. Deux étages de fenêtres cintrées sur enduit corail, ferronnerie noire sur les arcades et corniche de travertin.',
      dock:'Pieux du débarcadère. Trois mâts de hauteurs croissantes à rayures rouges et blanches, lanterne d’or sur le pilier central.',
      bow:'Barque de l’ouest. Coque noire fuselée aux pointes hautes, trois coussins rouges et rame claire en diagonale sur le plat-bord.',
      gondola:'Gondole du grand quai. Longue coque d’ébène soulignée d’or, fer de proue à cinq dents d’argent, bois de rame blond et assises carmin.',
      inn:'Auberge du retour. Maison étroite de plusieurs niveaux, toit saillant à tuiles, enduit couleur miel et hautes portes bleu nuit.',
      buoy:'Balise de l’écluse. Trois poteaux étroits ornés de spirales, coiffe dorée et lanterne coiffée d’un petit toit pointu.',
      pass:'Vanne du port. Fermée, trois poutres de bois et renfort diagonal entre deux pieux rayés. Ouverte, deux balises vertes sur les pieux séparés.',
      poles:'Amarres du ponton. Trois pilotis en escalier, bandes obliques écarlates sur blanc, chapeaux de laiton et liens sombres aux pieds.',
      market:'Marché du chenal. Échoppe basse à arcades avec auvent cannelé vert d’eau et blanc, pente de tuiles rouges et lanternes jumelles.'
    },
    brief:'Canaux de la ville de Goldman. Le campanile et le café donnent sur une rive en escalier. Les ponts encadrent la gondole et rejoignent la promenade basse. Longer le palais pour retrouver la marée haute ou descendre vers la vanne entre les pieux rayés. L’eau turquoise reflète par fragments les volets et les lanternes.'
  },
  [EFI]:{
    plan:research,ground:terrain(EFI),prop:prop(efiArt),air:atmosphere(EFI),
    sprites:{
      servers:'Baie informatique ouest. Trois colonnes de serveurs gris-vert, celle du milieu surélevée, diodes cyan sur les étroites fentes noires.',
      storage:'Stockage des séquences. Deux baies profondes jumelées et décalées en hauteur, tiroirs sombres soulignés de points orange et blancs.',
      vents:'Climatisation du hall. Triple grille verticale à ailettes d’acier, gaines noires traversant la façade et petits voyants au ras du sol.',
      graft:'Serre EFI. Épais faisceau de racines brisant le cadre en béton devant trois tubes verts, canopée au sommet et panneau EFI vert acide entre les branches.',
      vat:'Génomique. Deux grands cylindres de verre à liquide phosphorescent, bulles blanches, larges frettes de métal terni aux extrémités.',
      grill:'Purge de L3. Coffre étroit à trois rainures de ventilation et câbles obliques, deux points verts encadrant un témoin ambre.',
      pass:'Sas de L3. Fermé, panneau de dix lames d’acier avec bande de danger noire et verte. Ouvert, piliers vert sombre à indicateurs allumés sur les côtés.',
      rack:'Baies du laboratoire. Deux tours étroites aux étages de métal noir décalés, poignées et diodes orange sur chaque rangée.',
      vent:'Extraction de la cave. Caisson à trois grilles hautes bordées de métal pâle sous un faisceau de câbles, voyants de contrôle en pied.',
      tanks:'Réservoirs du hall. Paire de cuves courtes et trapues, liquide vert citron et reflets francs sur les bords du verre.',
      coil:'Colonnes de traitement. Quatre éprouvettes géantes sur la même ligne, liquide ambré, bulles et cerclages d’acier gris-vert.',
      well:'Ventilation du bassin. Long bloc de tôle vert foncé aux trois entrées striées, passage de câbles en façade et témoins multicolores.'
    },
    brief:'Centre de recherche EFI. Trois branches quittent le marquage lumineux du hall vers les serveurs ouest, la serre de génomique et le sas L3. Le chemin arrière contourne les racines qui ont forcé le caisson des cultures. Les grilles au sol alternent avec des bacs de liquide vert et les tubes de traitement orange.'
  },
  [MALL]:{
    plan:willamette,ground:terrain(MALL),prop:prop(mallArt),air:atmosphere(MALL),
    sprites:{
      toys:'Jouets de la galerie. Bandeau vert à lettres TOYS blanches, trois vitrines présentant des empilements de blocs jaunes et rouges sous les ampoules.',
      boutique:'Vitrine de prêt-à-porter. Enseigne mauve STYLE, trois hauts rose et bleu ciel suspendus sous le verre sombre à reflets obliques.',
      escalator:'Escalier mécanique de Willamette. Volée montante vers la droite, nez de marche jaunes et garde-corps vitré bleu-vert à flèche blanche en bas.',
      diner:'Restaurant du mail. Enseigne DINER rouge et blanche, ampoules sous le bandeau, store festonné à rayures et assiettes devant une plinthe en damier.',
      music:'Disquaire du balcon. Trois vinyles noirs à étiquettes roses dans des baies bleues, enseigne MUSIC blanche sur bandeau indigo.',
      seat:'Banquette des jouets. Grand bac rectangulaire à trois traverses de bois blond, deux palmiers inclinés de hauteurs inégales aux extrémités.',
      palm:'Jardinière du hall. Deux palmiers en éventail avec fruits bruns, tiges à coude et courtes lames de bois sur le socle.',
      desk:'Guide des boutiques. Borne turquoise sur pied unique sombre, panneau MAP et deux files de rectangles colorés à repère rose.',
      map:'Plan de la sortie. Large panneau bleu nuit à cadre blanc, huit blocs de couleur sur fond clair et point lumineux sous le titre MAP.',
      pass:'Barrage du personnel. Fermé, panneaux ivoire à bandes orange obliques sur deux pieds bas. Ouvert, seuls les potelets turquoise à feux verts subsistent.',
      cart:'Chariots en attente. Deux paniers à claire-voie gris superposés en perspective, poignées rouges et petites roues noires indépendantes.',
      food:'Comptoir du bassin. Petit stand de restauration rouge à quatre baies vitrées, toile bicolore et rangée de carrés noirs et blancs.'
    },
    brief:'Galerie de Willamette. Les losanges du carrelage conduisent vers l’escalier mécanique entre les vêtements et le restaurant. Longer les jardinières sous les reflets de la verrière pour atteindre la mezzanine du disquaire. Au retour, le passage entre le plan et les chariots débouche sur les bassins intérieurs.'
  },
  [ISLAND]:{
    plan:ibis,ground:terrain(ISLAND),prop:prop(ibisArt),air:atmosphere(ISLAND),
    sprites:{
      jeep:'Véhicule du personnel. Petite voiture utilitaire kaki, vitres sombres barrées de trois griffures, roues noires et phare jaune pâle.',
      mast:'Relais d’Ibis Island. Pylône à cinq étages de croisillons métalliques, parabole oblique à récepteur bleu et balise rouge au bout du mât.',
      lab:'Bunker 03. Bloc de béton à pan incliné, six vitres fumées, rideau d’acier griffé entre deux témoins rouges et jungle sur le toit.',
      coil:'Turbine de refroidissement. Hélice à sept pales grises montée dans un caisson kaki sur bande de sécurité jaune et noire.',
      left:'Relais extérieur. Coffret vertical vert militaire à persiennes, bande réfléchissante en biais et témoin écarlate sous le panneau.',
      pass:'Barrière laser du ravin. Fermée, cinq faisceaux de lumière rouge à cœur blanc relient deux bornes. Ouverte, témoins verts sur les bornes dégagées.',
      right:'Commande du ravin. Grand boîtier de ventilation kaki marqué de jaune et de noir, voyant rouge lumineux sur le dessus.',
      fence:'Clôture de sécurité. Cinq lignes de lumière rouge horizontales entre deux montants d’acier à chapeau clair.',
      wreck:'Fourgon endommagé. Caisse militaire haute et compacte, avant lacéré, hublot sombre et deux pneus à moyeux gris.',
      gear:'Centrale du ponton. Armoire à large grille de six lames, bande jaune rayée et fenêtre de contrôle ambrée au pied de la façade.',
      power:'Échangeur de la cour. Large coffre d’acier olive à turbine argentée et moyeu sombre, deux renforts latéraux et plinthe zébrée.'
    },
    brief:'Complexe d’Ibis Island. Une piste d’empreintes à trois doigts coupe l’allée de service en biais, du virage du ravin au bunker 03. L’antenne sépare la voiture lacérée du volet blindé. Contourner les lasers du côté des arbres ou passer entre les coffrets pour descendre vers le ponton. Pluie fine sur le béton kaki.'
  },
  [STAGE]:{
    plan:carnegie,ground:terrain(STAGE),prop:prop(concertArt),air:atmosphere(STAGE),
    sprites:{
      organ:'Orgue de la salle. Treize tuyaux de laiton montant vers les côtés sur un coffre d’acajou, court clavier de touches ivoire.',
      loge:'Loge de gauche. Grande baie voûtée et tentures de velours encadrant une banquette rouge, garde-corps d’acajou orné de losanges en or.',
      curtain:'Scène du Carnegie Hall. Double arcade dorée, rideaux écarlates ouverts et frise drapée à festons. Lustre à pendeloques au-dessus des marches du plateau.',
      balcony:'Loge de droite. Alcôve étroite sous arc doré et rideaux bordeaux, rambarde à deux lisses protégeant la rangée de sièges.',
      west:'Pilastres du cintre. Paire de fûts crème cannelés à chapiteaux de bronze, étroite bande de velours rouge entre les deux.',
      pass:'Rideau de coulisse. Fermé, grands plis de velours à frange d’or entre deux poteaux. Ouvert, seuls les poteaux aux feux verts encadrent le vide.',
      east:'Décor de coulisse. Deux colonnes à bases et têtes moulurées autour d’une tenture rouge sombre à franges brillantes.',
      chairs:'Premiers rangs de gauche. Trois niveaux de fauteuils rouges au dossier arrondi avec fins accoudoirs dorés dans la pénombre.',
      piano:'Piano à queue. Grand couvercle noir relevé en biais sur la table dorée, cordes fines et doubles rangs de touches claires et noires sur trois pieds.',
      cello:'Violoncelle en attente. Caisse ambrée à deux lobes, long manche acajou à volute, cordes dorées et archet clair sur le côté droit.',
      front:'Parterre ouest. Longues rangées de fauteuils en velours grenat, assises écarlates et montants de bois doré entre les places.',
      seat:'Parterre central gauche. Trois rangs courts de sièges rouges soulignés de rose et séparés par des accoudoirs lumineux.',
      orch:'Orchestre. Cinq places par rang sur trois niveaux, dossiers cramoisis aux épaules coupées et court montant doré de chaque côté.',
      boxes:'Parterre central droit. Trois rangées de six fauteuils aux dossiers sombres, assises carmin éclairées par la rampe et accoudoirs en laiton.',
      rail:'Rangée latérale. Petit îlot de quatre sièges de front sur trois niveaux, velours rouge et reflets orange sur les angles du bois.'
    },
    brief:'Scène du Carnegie Hall. L’allée de velours se divise de part et d’autre du piano avant les deux escaliers des loges. Le lustre éclaire la rampe et les rideaux ouverts. La coursive arrière rejoint le rideau de service côté violoncelle. Les fauteuils suivent la courbe du parterre, quelques cendres dérivent dans la lumière.'
  },
  [LAB]:{
    plan:hawkins,ground:terrain(LAB),prop:prop(hawkinsArt),air:atmosphere(LAB),
    sprites:{
      antenna:'Mât des mesures. Antenne grise à treillis triangulaire, bras transversal à pointes relevées et feu rouge sur la tige supérieure.',
      lab:'Laboratoire national de Hawkins. Façade de béton brun à bandeaux horizontaux et fenêtres bleues ou jaunes, marquise HAWKINS et trois portes vitrées.',
      booth:'Baies de surveillance. Deux oscilloscopes à courbes vertes sur des armoires de relais rouges et verts, gros câbles noirs sur la droite.',
      rift:'Déchirure du laboratoire. Mur de blocs gris fendu sur la hauteur par une ouverture irrégulière bordée de nerfs rouges et orange sur un vide noir.',
      roots:'Fourré du Monde à l’envers. Mur de branches bleu nuit traversé de tendons ramifiés aux arêtes froides et de rares braises rouges.',
      car:'Patrouille du parking. Berline gris bleuté à vitres sombres sur roues noires, rampe de feux rouge et bleu posée sur le toit.',
      monitor:'Téléviseur de surveillance. Écran bombé à balayage vert et courbe lumineuse, deux boutons sur le côté et antenne en V sur un meuble bas.',
      van:'Fourgon du laboratoire. Utilitaire gris clair à grand coffre fermé, bande latérale rouille et petite vitre de cabine bleu noir.',
      wire:'Clôture du bois. Large panneau de grillage gris sur fond bleu nuit, fils tendus entre deux poteaux dépassant le haut du treillis.',
      bikes:'Vélos du parking. Deux bicyclettes légères décalées, cadres triangulés jaune et rouge, selles noires et fines jantes visibles dans la nuit.',
      rope:'Clôture du poste. Panneau de mailles métalliques serrées, deux montants gris et trois fils horizontaux au-dessus du grillage.',
      pass:'Barrière du parking. Fermée, deux lisses blanches à bandes rouges obliques suspendues entre les potelets. Ouverte, feux verts et passage entièrement dégagé.',
      guard:'Grille du gardien. Panneau en losanges gris à trois rangs de fil, petite lanterne orangée fixée en hauteur au centre.'
    },
    brief:'Laboratoire national de Hawkins. Le parking bleu de nuit rejoint le bloc administratif par les vélos et la berline. Un second axe remonte les câbles de surveillance jusqu’à la déchirure rouge. Suivre les branches du Monde à l’envers vers la barrière rayée ou revenir le long de la clôture du bois.'
  }
};
