// Seven City walks, each drawn around its own horizon and playable shortcut.
// Landmarks are centred on the collision rectangles. The foot offset applies
// to the art and streets only, leaving the actor paths and map in agreement.
import { path, block, run, site } from './mosaicStreetPlans.js';
import { STREET_ROUTES } from './mosaicStreetRoutes.js';
import { MOSAIC_PERSON_FOOT_OFFSET as FOOT } from './mosaicCityRuntime.js';

function preserve() {
  const rim=[[180,245],[253,172],[374,172],[435,233],[620,233],[760,93],[873,93],[1028,248],[1344,248],[1500,92],[1711,92],[1740,245]];
  return {
    landmarks:[
      block('sky','plinth',326,51,630,102),
      block('blind','planter',216,413,168,173),
      block('rack','stacks',467,412,179,174),
      block('suns','stacks',850,440,397,143),
      block('pyre','fountain',1200,423,146,153),
      block('snare','turbine',1454,410,113,139),
      block('relay','kiosk',1700,391,146,119),
      block('tar','plinth',303,656,214,105),
      block('cage','stacks',1593,662,94,152),
      block('pass','gate',1700,662,110,45),
      block('spine','stacks',1807,662,94,152),
      block('fringe','planter',287,937,247,101),
      block('shelter','kiosk',610,918,154,100),
      block('veil','planter',1242,937,180,95),
      block('pool','plinth',1526,911,166,86),
      block('kiln','turbine',1781,927,123,93)
    ],
    paths:[
      path('star',65,...rim),
      path('creep',53,[180,245],[76,349],[76,486],[154,564],[339,564],[470,537],[757,537],[845,588],[938,588],[1074,543],[1502,543],[1555,490],[1865,490],[1865,370],[1740,245]),
      path('ash',55,[374,172],[337,209],[337,564]),
      path('ramp',60,[620,233],[605,248],[605,537]),
      path('mess',59,[1028,248],[1086,306],[1086,543]),
      path('track',53,[1344,248],[1344,543]),
      path('brace',61,[1500,92],[1570,162],[1570,490]),
      path('grate',64,[1700,490],[1700,812]),
      path('red',67,[76,486],[76,755],[133,812],[532,812],[683,757],[820,760],[933,821],[1471,821],[1646,812],[1740,812],[1890,812],[1890,515],[1865,490]),
      path('pitch',57,[470,537],[470,657],[531,718],[531,812]),
      path('tusks',63,[757,537],[757,668],[820,760]),
      path('claw',66,[820,760],[1006,668],[1006,565]),
      path('ritual',54,[1502,543],[1502,724],[1405,821]),
      path('reed',60,[133,812],[69,876],[69,970],[139,1040],[1608,1040],[1681,967],[1681,812]),
      path('roof',57,[532,812],[464,880],[464,1040]),
      path('bones',63,[820,760],[761,819],[761,1040]),
      path('ivory',60,[933,821],[1055,943],[1055,1040]),
      path('hoof',55,[1405,821],[1405,1040])
    ],
    flow:run(...STREET_ROUTES.Predators.slice(3),rim[1],rim[4],rim[6],rim[8],rim[10]),
    sites:[site('A',180,245,'Rive des soleils','Shore of suns'),site('B',1740,812,'Enclos du camp','Camp enclosure')]
  };
}

function prairie() {
  const marks=[[180,245],[338,245],[454,129],[580,129],[715,264],[804,264],[989,162],[1199,162],[1313,276],[1482,276],[1597,161],[1740,245]];
  return {
    landmarks:[
      block('flint','stacks',163,366,99,137),
      block('pass','gate',276,389,114,52),
      block('fork','planter',394,398,107,141),
      block('firewood','stacks',562,411,118,180),
      block('camp','kiosk',877,434,353,152),
      block('char','planter',1202,416,128,192),
      block('hide','kiosk',1414,431,115,157),
      block('grass','planter',1672,422,238,156),
      block('creek','plinth',292,658,217,119),
      block('ford','plinth',1643,678,213,122),
      block('stone','stacks',243,917,131,117),
      block('brush','planter',615,931,229,97),
      block('dry','kiosk',1218,919,211,91),
      block('stump','planter',1525,916,135,94),
      block('tips','planter',1763,931,103,92)
    ],
    paths:[
      path('trail',67,...marks),
      path('sinew',53,[276,245],[276,528]),
      path('crest',60,[180,245],[65,245],[65,441],[152,528],[331,528],[411,581],[680,581],[813,557],[1373,557],[1508,590],[1768,556],[1860,464],[1860,365],[1740,245]),
      path('buffalo',52,[454,129],[477,152],[477,581]),
      path('embers',58,[715,264],[663,316],[663,581]),
      path('hide',60,[1199,162],[1103,258],[1103,557]),
      path('draw',55,[1313,276],[1313,557]),
      path('flint',53,[1482,276],[1514,308],[1514,589]),
      path('bend',66,[152,528],[81,599],[81,718],[175,812],[451,812],[639,774],[820,760],[953,804],[1289,804],[1458,826],[1740,812],[1845,707],[1845,479]),
      path('willow',52,[451,812],[451,581]),
      path('print',76,[680,581],[750,651],[820,760],[958,622],[958,557]),
      path('river',60,[1508,590],[1449,649],[1449,826]),
      path('prairie',70,[175,812],[101,886],[101,1040],[1805,1040],[1861,984],[1861,691]),
      path('cross',56,[451,812],[405,858],[405,1040]),
      path('torch',62,[820,760],[820,1040]),
      path('crow',60,[953,804],[1051,902],[1051,1040]),
      path('wind',53,[1458,826],[1394,890],[1394,1040]),
      path('blade',55,[1740,812],[1657,895],[1657,1040])
    ],
    flow:run(...STREET_ROUTES.Prey.slice(3),marks[1],marks[3],marks[5],marks[7],marks[10]),
    sites:[site('A',180,245,'Lisière calcinée','Charred treeline'),site('B',1740,812,'Gué des herbes','Grassland ford')]
  };
}

function genna() {
  const spine=[[180,245],[294,131],[478,131],[595,248],[708,248],[823,133],[954,133],[1079,258],[1350,258],[1454,154],[1649,154],[1740,245]];
  return {
    landmarks:[
      block('haze','plinth',946,34,1856,68),
      block('stack','stacks',260,392,186,143),
      block('claw','planter',520,409,144,167),
      block('hull','stacks',865,440,343,137),
      block('coil','turbine',1184,422,145,159),
      block('orchid','planter',1429,401,104,144),
      block('drive','stacks',1628,399,157,166),
      block('salt','plinth',304,653,196,129),
      block('needle','planter',1628,660,89,158),
      block('tent','kiosk',1771,664,116,137),
      block('wind','turbine',316,921,116,95),
      block('cable','stacks',539,926,75,95),
      block('pass','gate',646,925,120,40),
      block('cage','stacks',745,926,69,101),
      block('pit','plinth',1182,931,201,97),
      block('spine','stacks',1583,913,265,90)
    ],
    paths:[
      path('ridge',60,...spine),
      path('badland',63,[180,245],[102,323],[102,456],[212,566],[430,566],[642,548],[823,548],[940,574],[1193,574],[1378,533],[1719,533],[1834,418],[1834,339],[1740,245]),
      path('rim',56,[478,131],[400,209],[400,566]),
      path('flare',57,[595,248],[644,297],[644,548]),
      path('dune',54,[1079,258],[1079,574]),
      path('spring',61,[1350,258],[1312,296],[1312,548]),
      path('skirt',48,[1454,154],[1515,215],[1515,533]),
      path('gap',66,[1719,533],[1869,533],[1869,757],[1814,812],[1740,812],[1098,812],[957,741],[820,760],[646,812],[231,812],[104,685],[104,456]),
      path('well',55,[430,566],[459,595],[459,812]),
      path('thorns',64,[642,548],[707,613],[707,691],[820,760]),
      path('girders',55,[940,574],[986,620],[986,756]),
      path('grit',52,[1515,533],[1515,708],[1411,812]),
      path('dust',71,[231,812],[99,944],[99,1040],[1740,1040],[1824,956],[1824,802]),
      path('coil',58,[459,812],[419,852],[419,1040]),
      path('shutter',64,[646,812],[646,1040]),
      path('field',63,[820,760],[866,806],[866,1040]),
      path('spill',61,[1098,812],[1022,888],[1022,1040]),
      path('fan',59,[1411,812],[1350,873],[1350,1040])
    ],
    flow:run(...STREET_ROUTES['Predator: Badlands'].slice(3),spine[1],spine[3],spine[5],spine[8],spine[10]),
    sites:[site('A',180,245,'Arête battue','Windswept ridge'),site('B',1740,812,'Bassin du moteur','Engine basin')]
  };
}

function bay() {
  const treeline=[[180,245],[180,145],[374,145],[474,245],[668,245],[744,169],[1014,169],[1121,276],[1276,276],[1374,178],[1538,178],[1605,245],[1740,245]];
  return {
    landmarks:[
      block('reef','plinth',208,45,414,90),
      block('outcrop','stacks',285,405,180,146),
      block('dish','turbine',545,409,132,169),
      block('hangar','stacks',860,441,326,145),
      block('relay','kiosk',1180,414,153,181),
      block('bird','planter',1452,403,99,149),
      block('jetty','stacks',1697,408,182,155),
      block('hold','stacks',173,639,92,122),
      block('pass','gate',286,648,118,54),
      block('crane','turbine',402,657,97,135),
      block('surf','plinth',1659,668,226,137),
      block('skiff','kiosk',253,917,171,94),
      block('chutes','planter',622,917,198,103),
      block('cargo','stacks',1251,915,228,86),
      block('gunwale','stacks',1558,910,152,82),
      block('palms','planter',1812,933,101,102)
    ],
    paths:[
      path('jungle',65,...treeline),
      path('beach',73,[180,245],[90,335],[90,450],[165,525],[458,525],[528,595],[680,595],[760,556],[984,556],[1072,592],[1220,592],[1399,544],[1615,544],[1828,544],[1866,506],[1866,371],[1740,245]),
      path('hangar',61,[374,145],[426,197],[426,525]),
      path('pump',61,[668,245],[656,257],[656,595]),
      path('spill',52,[1121,276],[1062,335],[1062,588]),
      path('chute',60,[1374,178],[1336,216],[1336,561]),
      path('beacon',55,[1605,245],[1555,295],[1555,544]),
      path('lift',63,[286,525],[286,790]),
      path('supply',71,[90,450],[70,470],[70,707],[153,790],[405,790],[493,809],[689,809],[820,760],[984,760],[1094,815],[1489,815],[1740,812],[1828,724],[1828,544]),
      path('bridge',58,[493,809],[493,560]),
      path('oblique',75,[680,595],[820,735],[820,760],[984,596],[984,556]),
      path('huts',61,[1399,544],[1489,634],[1489,815]),
      path('lagoon',66,[153,790],[82,861],[82,959],[163,1040],[617,1040],[833,1040],[1078,1040],[1440,1040],[1708,1040],[1708,812]),
      path('skiffs',62,[405,790],[405,1040]),
      path('jetty',66,[820,760],[820,1040]),
      path('dock',53,[1094,815],[1094,1040]),
      path('salt',54,[1489,815],[1420,884],[1420,1040])
    ],
    flow:run(...STREET_ROUTES.Crysis.slice(3),treeline[2],treeline[4],treeline[6],treeline[8],treeline[10]),
    sites:[site('A',180,245,'Observatoire du récif','Reef watch'),site('B',1740,812,'Pontons de la baie','Bay docks')]
  };
}

function fileIsland() {
  const rings=[[180,245],[247,178],[399,178],[464,243],[684,243],[749,178],[885,178],[950,243],[1125,243],[1190,178],[1354,178],[1450,274],[1598,274],[1740,245]];
  return {
    landmarks:[
      block('rainbow','plinth',870,63,760,126),
      block('gear','turbine',238,399,176,139),
      block('fruit','planter',511,432,124,151),
      block('booths','stacks',853,442,353,136),
      block('keypad','kiosk',1190,406,172,173),
      block('post','stacks',1394,425,65,136),
      block('pass','gate',1494,426,110,46),
      block('tree','planter',1606,431,89,140),
      block('disk','plinth',285,655,198,124),
      block('screen','kiosk',1702,651,167,151),
      block('garden','planter',225,934,137,94),
      block('wire','stacks',586,930,223,105),
      block('wave','turbine',1188,914,136,83),
      block('bridge','stacks',1519,910,216,85),
      block('bush','planter',1805,920,100,103)
    ],
    paths:[
      path('call',66,...rings),
      path('circuit',63,[180,245],[68,357],[68,454],[182,568],[429,568],[501,543],[703,543],[820,599],[965,543],[1216,543],[1321,586],[1456,586],[1659,543],[1776,543],[1857,462],[1857,362],[1740,245]),
      path('access',58,[399,178],[399,568]),
      path('plugs',62,[684,243],[625,302],[625,543]),
      path('chips',53,[1125,243],[1062,306],[1062,543]),
      path('port',51,[1354,178],[1324,208],[1324,586]),
      path('signal',62,[1494,274],[1494,578]),
      path('switch',59,[1740,245],[1740,543]),
      path('echo',68,[182,568],[99,651],[99,758],[153,812],[498,812],[649,762],[820,760],[959,811],[1437,811],[1557,798],[1740,812],[1857,695],[1857,462]),
      path('hollow',61,[429,568],[429,674],[498,743],[498,812]),
      path('pulse',55,[703,543],[703,616],[649,670],[649,762]),
      path('dial',72,[820,760],[959,621],[959,546]),
      path('out',63,[1456,586],[1511,641],[1511,804]),
      path('cascade',60,[153,812],[79,886],[79,972],[147,1040],[1740,1040],[1740,812]),
      path('garden',59,[498,812],[384,926],[384,1040]),
      path('spot',64,[820,760],[820,1040]),
      path('reverse',58,[959,811],[1056,908],[1056,1040]),
      path('lake',61,[1437,811],[1347,901],[1347,1040])
    ],
    flow:run(...STREET_ROUTES.Digimon.slice(3),rings[1],rings[4],rings[7],rings[9],rings[12]),
    sites:[site('A',180,245,'Relais des appels','Call relay'),site('B',1740,812,'Terminal des bois','Woodland terminal')]
  };
}

function peninsula() {
  const ring=[[180,245],[286,139],[509,139],[624,254],[808,254],[956,106],[1088,106],[1212,230],[1468,230],[1588,110],[1740,110],[1740,245]];
  return {
    landmarks:[
      block('forest','plinth',450,43,900,86),
      block('tail','stacks',273,401,183,146),
      block('store','kiosk',524,402,145,176),
      block('fort','stacks',866,437,342,153),
      block('pine','planter',1175,412,136,160),
      block('scout','turbine',1450,407,112,118),
      block('cave','stacks',1656,424,136,160),
      block('water','plinth',285,652,228,104),
      block('raft','kiosk',1687,632,199,155),
      block('jerky','stacks',279,927,137,109),
      block('box','stacks',622,925,198,89),
      block('storage','stacks',1141,930,95,96),
      block('pass','gate',1254,930,115,46),
      block('hedge','stacks',1369,930,95,96),
      block('rock','stacks',1672,922,145,98)
    ],
    paths:[
      path('stockade',54,...ring),
      path('bound',64,[180,245],[85,340],[85,862],[85,964],[161,1040],[1770,1040],[1861,949],[1861,366],[1740,245]),
      path('bush',69,[85,448],[190,553],[618,553],[798,584],[994,584],[1106,535],[1511,535],[1821,535],[1861,495]),
      path('signal',54,[509,139],[409,239],[409,553]),
      path('yard',62,[624,254],[650,280],[650,559]),
      path('wheel',52,[1088,106],[1068,126],[1068,552]),
      path('high',59,[1468,230],[1329,369],[1329,535]),
      path('rock',54,[1588,110],[1547,151],[1547,535]),
      path('trail',67,[85,862],[145,802],[405,802],[517,773],[688,773],[820,760],[935,826],[1600,826],[1740,812],[1861,691]),
      path('smoke',63,[618,553],[477,694],[477,784]),
      path('spear',58,[688,773],[740,721],[740,574]),
      path('wall',76,[820,760],[976,760],[976,584]),
      path('raft',58,[1511,535],[1511,759],[1578,826]),
      path('hunt',61,[405,802],[455,852],[455,1040]),
      path('logs',61,[820,760],[820,1040]),
      path('guard',60,[935,826],[1025,916],[1025,1040]),
      path('postern',62,[1254,826],[1254,1040]),
      path('brine',57,[1600,826],[1496,930],[1496,1040])
    ],
    flow:run(...STREET_ROUTES['The Forest'].slice(3),ring[1],ring[3],ring[5],ring[7],ring[9]),
    sites:[site('A',180,245,'Ravine des pins','Pine ravine'),site('B',1740,812,'Quai des survivants','Survivors’ jetty')]
  };
}

function memorialTrail() {
  const rise=[[180,245],[269,156],[414,156],[560,246],[759,246],[888,117],[1070,117],[1215,262],[1418,262],[1552,128],[1668,128],[1740,245]];
  return {
    landmarks:[
      block('summit','plinth',535,45,995,90),
      block('hut','kiosk',254,420,163,148),
      block('bells','stacks',510,422,132,175),
      block('memorial','stacks',846,440,366,147),
      block('arch','stacks',1182,410,158,183),
      block('copse','planter',1453,409,114,141),
      block('pines','planter',1671,379,190,154),
      block('left','stacks',196,659,92,111),
      block('pass','gate',306,660,113,44),
      block('right','stacks',416,659,93,121),
      block('pool','plinth',1660,675,187,115),
      block('bench','kiosk',248,913,167,107),
      block('violets','planter',629,917,209,94),
      block('mill','turbine',1217,948,176,97),
      block('moss','planter',1514,919,186,95),
      block('marker','stacks',1793,919,117,110)
    ],
    paths:[
      path('flowers',69,...rise),
      path('rise',72,[180,245],[89,336],[89,449],[201,561],[586,561],[657,589],[802,589],[905,547],[1194,547],[1368,576],[1542,521],[1774,521],[1862,433],[1862,367],[1740,245]),
      path('tower',52,[414,156],[383,187],[383,561]),
      path('aisle',55,[759,246],[619,322],[619,574]),
      path('rift',58,[1070,117],[1070,547]),
      path('vale',53,[1418,262],[1326,354],[1326,569]),
      path('fir',53,[1552,128],[1540,140],[1540,522]),
      path('slope',66,[89,449],[62,476],[62,722],[160,820],[432,820],[642,757],[820,760],[958,824],[1080,824],[1245,868],[1439,812],[1740,812],[1852,700],[1852,443]),
      path('passage',62,[306,561],[306,820]),
      path('stone',58,[586,561],[514,633],[514,795]),
      path('return',62,[657,589],[707,639],[707,757]),
      path('statue',67,[820,760],[953,627],[953,547]),
      path('spring',58,[1542,521],[1489,574],[1489,812]),
      path('ridge',64,[160,820],[91,889],[91,977],[154,1040],[1708,1040],[1708,812]),
      path('seat',58,[432,820],[432,1040]),
      path('flock',60,[820,760],[820,1040]),
      path('farmer',53,[1080,824],[1080,1040]),
      path('lake',57,[1439,812],[1350,901],[1350,1040])
    ],
    flow:run(...STREET_ROUTES['Frieren: Beyond Journeys End'].slice(3),rise[1],rise[3],rise[5],rise[8],rise[10]),
    sites:[site('A',180,245,'Relais du col','Pass shelter'),site('B',1740,812,'Rive du plateau','Plateau bank')]
  };
}

const TAU=Math.PI*2;
const light='#ffefb0', gold='#ffc043', moon='#abfeff';
const round=Math.round;
function noise(seed) {
  let n=seed;
  return ()=>((n=(Math.imul(n,1664525)+1013904223)>>>0)/4294967296);
}
function box(c,x,y,w,h,tint) {
  c.fillStyle=tint;
  c.fillRect(round(x),round(y),round(w),round(h));
}
function oval(c,x,y,w,h,color,edge,size=2) {
  c.beginPath();c.ellipse(x,y,w,h,0,0,TAU);
  if(color) { c.fillStyle=color;c.fill(); }
  if(edge) {c.strokeStyle=edge;c.lineWidth=size;c.stroke();}
}
function shape(c,points,color,weight=0) {
  c.beginPath();
  for(const [x,y] of points)c.lineTo(x,y);
  if(weight){ c.strokeStyle=color;c.lineWidth=weight;c.stroke(); }
  else {c.closePath();c.fillStyle=color;c.fill();}
}
function fade(c,x,y,r,tint) {
  const g=c.createRadialGradient(x,y,0,x,y,r);
  g.addColorStop(0,tint);g.addColorStop(1,tint.slice(0,7)+'00');
  box(c,x-r,y-r,2*r,2*r,g);
}
function vertical(c,y,h,top,bottom) {
  const g=c.createLinearGradient(0,y,0,y+h);
  g.addColorStop(0,top);g.addColorStop(1,bottom);return g;
}
function lozenge(c,x,y,r,color) {
  shape(c,[[x-r,y],[x,y-r*.6],[x+r,y],[x,y+r*.6]],color);
}
function sunburst(c,x,y,r,tint) {
  shape(c,[[x-r,y],[x-1,y-2],[x,y-r],[x+2,y-2],[x+r,y],[x+2,y+2],[x,y+r],[x-1,y+2]],tint);
}

// Bake high-detail architecture once per rendering surface. The two gate
// states have separate images. Transparent occlusion still tracks the walker.
function painter(draw,skip,animate) {
  const sheets=new WeakMap();
  return (c,room,b,time=0,{player,reducedMotion}={})=>{
    if(skip.includes(b.id))return;
    c.save();c.translate(b.x,b.y+FOOT+b.h/2);
    if(player&&player.y<b.y&&player.y>b.y-235&&Math.abs(player.x-b.x)<b.w/2+22)c.globalAlpha*=.35;
    const doc=c.canvas?.ownerDocument;
    if(doc?.createElement) {
      if(!sheets.has(c))sheets.set(c,new Map());
      const sheet=sheets.get(c),key=b.opened?b.id+'-open':b.id;
      let tile=sheet.get(key);
      if(!tile) {
        tile=doc.createElement('canvas');
        tile.width=2*(Math.ceil(b.w/2)+65);tile.height=376;
        const g=tile.getContext('2d');
        g.translate(tile.width/2,342);draw(g,b);
        sheet.set(key,tile);
      }
      c.drawImage(tile,-tile.width/2,-342);
    } else draw(c,b);
    animate?.(c,b,reducedMotion?0:time);
    c.restore();
  };
}
function weather(draw) {
  return (c,room,layout,time=0,{reducedMotion}={})=>{
    c.save();c.translate(0,FOOT);draw(c,room,layout,reducedMotion?0:time);c.restore();
  };
}
function groundPlane(base) {
  return (c,d,l)=>{
    c.save();c.translate(0,FOOT);base(c,d.worldW,d.worldH,l);c.restore();
  };
}
function floor(c,w,h,top,bottom) {
  box(c,0,-FOOT,w,h,vertical(c,0,h,top,bottom));
}
function borders(c,paths,layers,corner='round') {
  c.save();c.lineJoin=corner;c.lineCap=corner==='round'?'round':'square';
  for(const [delta,tint] of layers)for(const p of paths)shape(c,p.points,tint,p.width+delta);
  c.restore();
}
// Align steps, planks and stones to actual walking segments. Only the
// interior of a span carries transverse decoration, leaving its forks clear.
function spans(c,paths,detail) {
  for(const p of paths) {
    for(let i=1;i<p.points.length;i++){
      const [x,y]=p.points[i-1],[u,v]=p.points[i],len=Math.hypot(u-x,v-y);
      const angle=Math.atan2(v-y,u-x);
      c.save();c.translate(x,y);c.rotate(angle);
      detail(c,p.id,len,p.width,angle);c.restore();
    }
  }
}
function baseShadow(c,w) {
  for(const [f,y,tint] of [[.61,3,'#0c102342'],[.53,1,'#0b0c1e7a']])oval(c,0,y,w*f,Math.min(15,4+w*.05),tint);
}
function bands(c,x,y,w,stripes) {
  for(const [height,tint] of stripes){box(c,x,y,w,height,tint);y+=height;}
}

function arcLine(c,x,y,u,v,a,b,tint,width) {
  c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(u,v,a,b);
  c.strokeStyle=tint;c.lineWidth=width;c.stroke();
}
function starDisk(c,x,y,r,n,inner,color) {
  const edge=[];
  for(let i=0;i<2*n;i++) {
    const a=TAU*i/(2*n),d=i%2?r*inner:r;
    edge.push([x+d*Math.sin(a),y-d*Math.cos(a)]);
  }
  shape(c,edge,color);
}
function rocky(c,x,y,w,h,unit,palette,seed) {
  const rnd=noise(seed);
  box(c,x,y,w,h,palette[0]);
  for(let i=0;i<h/unit;i++){
    const v=y+i*unit,dy=Math.min(unit,h-i*unit);
    for(let j=-(i%2)*unit;j<w;j+=2*unit){
      const u=x+Math.max(0,j),a=Math.min(w,j+2*unit)-Math.max(0,j)-2;
      if(a<3||dy<3)continue;
      box(c,u,v,a,dy-1,palette[1+Math.floor(rnd()*(palette.length-1))]);
      box(c,u+1,v,a-2,2,'#ffffcd50');
      if(dy>8&&rnd()<.6)box(c,u+2,v+6,a*.33,3,'#291c3239');
    }
  }
}
function blade(c,x,y,u,v,k,colors) {
  const dx=u-x,dy=v-y,len=Math.hypot(dx,dy);
  if(!len)return;
  const a=-dy*k/len,b=dx*k/len;
  shape(c,[[x,y],[x+dx*.44+a,y+dy*.44+b],[u,v]],colors[0]);
  shape(c,[[x,y],[x+dx*.52-a,y+dy*.52-b],[u,v]],colors[1]);
}
function misty(c,w,h,seed,tints,n) {
  const rnd=noise(seed);
  for(let i=0;i<n;i++)fade(c,rnd()*w,rnd()*h,51+215*rnd(),tints[i%tints.length]);
}

function plank(c,x,y,w,h,body,edge,glint) {
  box(c,x,y,w,h,edge);box(c,x+2,y+2,w-4,h-4,body);box(c,x+2,y+2,w-4,2,glint);
}
function reed(c,x,y,r,palette) {
  for(let i=-4;i<=4;i++)blade(c,x,y,x+i*r*.24,y-r*(1-Math.abs(i)*.13)-(i%2)*4,r*.086,palette);
}
function flecks(c,d,t,rate,n,tints) {
  for(let j=0;j<n;j++){
    const x=(j*237+rate*t)%d.worldW,y=(j*131+t*11)%d.worldH;
    box(c,x,y+Math.sin(j+t)*6,3+j%3,2+j%2,tints[j%tints.length]);
  }
}
function debris(c,w,h,seed,tints,n) {
  const rand=noise(seed);
  for(let i=0;i<n;i++)box(c,rand()*w,rand()*h,4+rand()*12,2+rand()*4,tints[i%tints.length]);
}

// Reserve — a terraced clearing of tusks, scorched wood and copper suns.
const brass='#e4974b',soot='#22191f',bone='#efd699',fern=['#7b7234','#354023'];
function thorn(c,x,y,h,s) {
  c.save();c.translate(x,y);c.scale(s*h/98,h/98);
  shape(c,[[-11,0],[-10,-38],[2,-71],[29,-98],[15,-66],[9,-30],[12,0]],'#79533a');
  shape(c,[[-9,-5],[-8,-37],[4,-72],[28,-97],[5,-42],[0,-3]],bone);
  shape(c,[[-9,-4],[-3,-46],[9,-75]],'#ffefbb',3);
  for(let j=0;j<3;j++)box(c,-11,-7-6*j,22,4,'#653328');
  c.restore();
}
function totem(c,x,h,r) {
  const rng=noise(h+x);
  box(c,x-r,-h,r*2,h,soot);
  for(let j=-r+3;j<r-1;j+=4){
    box(c,x+j,-h,3,h,rng()>.5?'#5c3223':'#78472a');
    box(c,x+j,-h*rng(),1,15,'#af7647');
  }
  for(const v of [-h+6,-50,-25]){
    bands(c,x-r-3,v,r*2+6,[[3,brass],[4,'#372029'],[2,bone]]);
  }
  for(let i=0;i<3;i++)lozenge(c,x,-h+28+17*i,r*.83,i%2?brass:'#c44329');
  thorn(c,x,-h+7,r*2.7,x<0?-1:1);
}
function planet(c,x,y,r,sun,shade) {
  fade(c,x,y,r*1.6,sun+'9e');
  oval(c,x,y,r,r,vertical(c,y-r,r*2,sun,shade),sun,3);
  c.save();c.beginPath();c.arc(x,y,r-2,0,TAU);c.clip();
  const rnd=noise(x+r);
  for(let i=0;i<27;i++)box(c,x-r+rnd()*r,y-r+2*r*rnd(),r*.73,2+i%4,'#64212557');
  oval(c,x+r*.6,y+r*.25,r*.8,r,'#371d4066');
  c.restore();
}
function campSuns(c) {
  for(let i=0;i<5;i++){
    const x=(i-2)*55;
    shape(c,[[x-38,-41],[x-11,-138],[x+38,-91],[x+29,-9]],'#371f22');
    shape(c,[[x-35,-41],[x-10,-131],[x+11,-86]],'#925034');
  }
  planet(c,-12,-119,69,'#ffb154','#b53e2e');
  planet(c,66,-146,35,'#ffd77c','#86293f');
  planet(c,-82,-107,29,'#80dcc8','#527791');
  for(const s of [-1,1]) {
    totem(c,s*137,138,20);thorn(c,s*100,-15,75,-s);
    reed(c,s*151,-9,58,fern);reed(c,s*77,-6,42,fern);
    arcLine(c,s*133,-121,s*77,-35,0,-66,soot,3);
    for(let i=1;i<6;i++) {
      const x=s*22*i,y=-58-i*i*1.66;
      box(c,x,y,2,23,soot);lozenge(c,x,y+23,6,i%2?bone:brass);
    }
  }
  for(let j=-2;j<=2;j++){
    const x=j*22,y=-46+Math.abs(j)*8;
    plank(c,x-11,y,22,-y,'#623730',soot,brass);
    shape(c,[[x-7,y+6],[x,y+14],[x+7,y+6]],brass,3);
  }
  for(let i=-1;i<=1;i++)oval(c,7*i,-34+Math.abs(i)*8,3,3,'#ff6745');
}
function jungleRack(c,w,h) {
  for(const s of [-1,1]) {
    shape(c,[[s*w*.42,0],[s*w*.32,-h]],soot,11);
    shape(c,[[s*w*.42-2,0],[s*w*.32-2,-h]],'#92502a',3);
  }
  plank(c,-w*.49,-h+8,w*.98,13,'#6e3d24',soot,brass);
  for(let i=-2;i<=2;i++){
    const x=i*w*.14,v=-h+40+Math.abs(i)*12;
    box(c,x,-h+21,2,h+v-18,soot);
    shape(c,[[x-7,v],[x+8,v-3],[x+4,v+21],[x-4,v+32]],bone);
    lozenge(c,x,v+9,4,soot);
  }
  reed(c,-w*.32,0,h*.38,fern);
}
function preservePiece(c,b) {
  const {id,w}=b;
  if(id==='pass'){
    for(const s of [-1,1]){
      totem(c,s*47,67,8);lozenge(c,s*47,-33,9,b.opened?moon:gold);
    }
    if(!b.opened){
      for(let j=-2;j<=2;j++)thorn(c,j*15,-5,51,1);
      plank(c,-44,-22,88,11,'#8f4028',soot,brass);
    }
    return;
  }
  baseShadow(c,w);
  if(id==='suns')return campSuns(c);
  if(['blind','veil'].includes(id)){
    for(let i=-2;i<=2;i++) {
      const x=i*w*.14;
      arcLine(c,x,-4,x-26,-85,x,-154,soot,12);
      for(let j=0;j<5;j++)reed(c,x+j*4,-47-j*17,38+j*7,fern);
    }
    reed(c,0,-4,40,['#939143','#675026']);
  } else if(id==='rack'||id==='cage')jungleRack(c,w,id==='rack'?142:101);
  else if(id==='fringe'||id==='spine'){
    for(let j=-2;j<=2;j++)thorn(c,j*w*.17,0,95-18*Math.abs(j),j<0?-1:1);
    reed(c,0,-2,36,fern);
  } else if(id==='pyre'||id==='kiln'){
    for(const s of [-1,1])totem(c,s*41,86,10);
    for(let j=-2;j<=2;j++){
      const x=13*j;
      box(c,x-9,-38,18,34,soot);
      shape(c,[[x-10,-40],[x+j*5,-130+22*Math.abs(j)],[x+9,-40]],'#fc5427');
      shape(c,[[x-8,-40],[x,-85+9*Math.abs(j)],[x+6,-40]],gold);
    }
    bands(c,-43,-39,86,[[5,bone],[6,'#733223'],[4,soot]]);
  } else if(id==='snare') {
    totem(c,0,121,19);
    oval(c,0,-83,37,37,soot,brass,5);
    for(let j=0;j<12;j++){
      const a=j*TAU/12;
      lozenge(c,27*Math.sin(a),-83+27*Math.cos(a),4,bone);
    }
    starDisk(c,0,-83,23,3,.44,'#e45335');
  } else {
    for(let j=0;j<8;j++){
      const x=-w*.47+j*w*.134;
      shape(c,[[x,-1],[x*.69,-95],[0,-125]],j%2?'#78452a':soot,13);
    }
    shape(c,[[-w*.49,-52],[0,-142],[w*.48,-46],[0,-69]],'#714531');
    shape(c,[[-25,0],[0,-67],[28,0]],soot);
    for(const s of [-1,1])thorn(c,s*34,-3,81,s);
    reed(c,w*.35,-2,39,fern);
  }
}
function preserveFloor(c,w,h,l){
  floor(c,w,h,'#33252a','#564126');
  const rnd=noise(327);
  misty(c,w,h,93,['#9c572d5e','#122b20ed','#61201850'],162);
  for(let j=0;j<1200;j++){
    const x=rnd()*w,y=rnd()*h;
    oval(c,x,y,8+rnd()*36,5+7*rnd(),j%2?'#201a2058':'#8c733026');
    if(j%6===0)reed(c,x,y,14+rnd()*23,fern);
  }
  for(const b of l.landmarks) {
    if(b.id==='sky'){
      box(c,11,-FOOT,630,126,vertical(c,0,103,'#773d52','#d57739'));
      for(let j=0;j<24;j++)reed(c,22+j*26,101,28+32*rnd(),fern);
    }else if(['tar','pool'].includes(b.id)){
      oval(c,b.x,b.y,b.w*.5,b.h*.48,b.id==='pool'?'#34504b':'#261d1e','#865331',7);
      for(let j=0;j<14;j++)oval(c,b.x+Math.sin(j)*51,b.y+Math.cos(j*11)*24,11,3,null,'#edc78663',1);
    }
  }
  borders(c,l.paths,[[16,'#292119'],[8,'#76612a'],[1,'#482221'],[-5,'#995334'],[-15,'#ac6742']]);
  spans(c,l.paths,(g,id,len,width)=>{
    for(let i=9;i<len-7;i+=8){
      box(g,i,(rnd()-.5)*(width-19),6+rnd()*6,3,i%3?'#5c2a2756':'#f3a05b73');
      if(['star','tusks','ritual'].includes(id)&&i%32===9)shape(g,[[i-4,-10],[i+3,0],[i-4,10]],bone,3);
    }
  });
  for(const [x,y,r] of [[820,760,71],[757,537,45],[1700,490,38],[531,812,39]]){
    oval(c,x,y,r,r*.67,'#492327',brass,5);
    for(const j of [-1,0,1])oval(c,x+j*r*.32,y+r*(j?-.14:.23),r*.17,r*.13,j===0?'#62bfbb':'#e66939',bone);
  }
}
function preserveMotion(c,b,t) {
  if(b.id==='kiln'||b.id==='pyre')fade(c,0,-59,51+7*Math.sin(t*7),'#ff8339c4');
  if(b.id==='suns') {
    const a=t*.3;
    sunburst(c,-12+69*Math.cos(a),-119+68*Math.sin(a),10,light);
  }
}
function preserveAir(c,d,l,t){flecks(c,d,t,33,83,['#ffbd576f','#f4be90ac']);}

// Plains — swathes of ochre grass give way to a cold creek. Small
// stretched hides, tripods and fire-scarred pines frame the lodges.
const rawhide='#dab37a',cedar='#54352d',slate='#3d5160',grassland=['#b5762c','#f6ca5a'];
function hideLodge(c,x,h,r,flip) {
  c.save();c.translate(x,0);c.scale(flip,1);
  for(const s of [-1,1]){
    shape(c,[[s*r*.87,0],[-s*r*.16,-h-24]],cedar,5);
    shape(c,[[s*r*.87,0],[-s*r*.16,-h-24]],rawhide,2);
  }
  shape(c,[[-r,0],[-3,-h],[6,-h],[r,0]],cedar);
  shape(c,[[-r+4,-3],[2,-h+6],[r-4,-3]],'#b77c50');
  shape(c,[[-r+4,-3],[2,-h+6],[r*.24,-5]],'#ffe0a2');
  shape(c,[[r*.42,-4],[2,-h+6],[r*.86,-4]],'#a5684b');
  shape(c,[[-2,-h+5],[-r*.37,-h+22],[-r*.22,-h+50]],rawhide);
  shape(c,[[4,-h+5],[r*.32,-h+11],[r*.25,-h+41]],'#925138');
  for(let i=1;i<5;i++)box(c,-3,-h+35+i*6,7,3,cedar);
  for(let j=0;j<2;j++){
    const y=-18-j*13,a=r*(1+y/h);
    shape(c,[[-a,y],[-a*.55,y+4],[a*.31,y+4],[a,y]],j?'#99533d':slate,6);
  }
  for(const s of [-1,1]){
    lozenge(c,s*r*.46,-h*.34,r*.12,'#974730');
    lozenge(c,s*r*.46,-h*.34,r*.062,rawhide);
  }
  oval(c,0,-h*.18,r*.19,h*.18,'#382527','#895735',3);
  box(c,-r*.19,-h*.15,r*.38,h*.15,'#352623');
  shape(c,[[0,-h*.36],[r*.3,-7],[r*.13,-12]],'#eec68e');
  c.restore();
}
function dryRack(c,w,h) {
  for(const s of [-1,1]) {
    shape(c,[[s*w*.49,0],[s*w*.31,-h],[s*w*.18,0]],cedar,7);
    shape(c,[[s*w*.49,0],[s*w*.31,-h]],rawhide,2);
  }
  plank(c,-w*.46,-h+13,w*.92,9,'#895132',cedar,'#c19958');
  for(let j=-2;j<=2;j++){
    const x=j*w*.11;
    box(c,x,-h+16,2,h*.2,cedar);
    const v=-h*.8+10;
    shape(c,[[x-7,v],[x+5,v-9],[x+9,v+24],[x+2,v+30+j%2*13],[x-8,v+35]],j%2?'#ac492a':'#853f2b');
    box(c,x-4,v+3,3,17,'#e19752');
  }
}
function charred(c,x,h,s) {
  c.save();c.translate(x,0);c.scale(s,1);
  shape(c,[[-27,0],[-9,-h*.54],[-5,-h],[4,-h*.94],[5,-h*.52],[18,0]],'#322727');
  shape(c,[[-20,-1],[-5,-h*.7],[-8,-5]],'#985630');
  for(let j=0;j<5;j++){
    const y=-h*(.27+j*.119),dx=j%2?34:-42;
    shape(c,[[0,y],[dx*.7,y-14],[dx,y-42]],'#31252a',6-j*.68);
    shape(c,[[dx*.61,y-14],[dx*.56,y-28]],cedar,3);
  }
  reed(c,-11,-4,34,grassland);c.restore();
}
function stone(c,x,y,r) {
  const edge=[[x-r,y],[x-r*.83,y-r*.61],[x+r*.17,y-r*.82],[x+r*.81,y-r*.55],[x+r,y]];
  shape(c,edge,slate);
  shape(c,[edge[0],edge[1],edge[2],[x+r*.37,y-7]],'#a89176');
  shape(c,[edge[1],edge[2],edge[3],[x-r*.14,y-r*.42]],'#d2b391');
}
function plainsPiece(c,b) {
  const {w,id}=b;
  if(id==='pass'){
    for(const s of [-1,1]) {
      shape(c,[[s*46,1],[s*43,-72]],cedar,9);
      box(c,s*43-5,-58,11,14,b.opened?'#7ddfc9':rawhide);
    }
    if(!b.opened){
      for(const s of [-1,1])shape(c,[[s*44,-47],[-s*45,-13]],'#543528',8);
      box(c,-5,-43,10,26,rawhide);
    }
    return;
  }
  baseShadow(c,w);
  if(id==='camp'){
    hideLodge(c,-104,106,65,1);
    hideLodge(c,100,121,73,-1);
    hideLodge(c,-8,169,94,1);
    for(const s of [-1,1])reed(c,112*s,-5,36,grassland);
    for(let i=-1;i<=1;i++)stone(c,64+i*16,-2,11);
  } else if(id==='char'||id==='stump'||id==='fork'){
    charred(c,-22,id==='char'?161:93,-1);
    charred(c,24,id==='char'?126:78,1);
    stone(c,7,0,22);reed(c,0,0,29,grassland);
  } else if(id==='flint'||id==='stone'){
    stone(c,0,0,w*.5);stone(c,-28,-8,w*.24);
    stone(c,0,-w*.37,w*.31);stone(c,3,-w*.59,w*.19);
    reed(c,28,0,32,grassland);
  } else if(id==='dry')dryRack(c,w,101);
  else if(id==='hide'){
    for(const s of [-1,1])plank(c,s*44-4,-104,9,106,'#a27444',cedar,rawhide);
    for(let i=0;i<2;i++)box(c,-54,-99+i*76,108,5,cedar);
    for(let j=0;j<8;j++){
      const v=-91+9*j;
      box(c,-44,v,88,2,'#947045');
    }
    shape(c,[[-37,-89],[-13,-81],[21,-87],[39,-93],[26,-57],[36,-29],[0,-37],[-32,-25],[-23,-59]],rawhide);
    shape(c,[[-14,-78],[15,-80],[25,-41],[-20,-37]],'#b57847');
  } else if(id==='firewood'){
    for(let j=0;j<4;j++){
      const y=-15-j*14;
      plank(c,-50,y,98,17,'#915834',cedar,'#ca854e');
      oval(c,43,y+8,8,7,rawhide,cedar);
    }
    for(const s of [-1,1])box(c,s*26,-58,4,58,'#402624');
    reed(c,-38,-2,41,grassland);
  } else {
    const rnd=noise(w);
    for(let j=0;j<21;j++){
      const x=(rnd()-.5)*(w-42),r=18+rnd()*46;
      reed(c,x,-3,r,grassland);
      blade(c,x,-3,x+11,-r*1.52,3,['#86712c','#efa43a']);
      oval(c,x+10,-r*1.42,3,8,id==='grass'?'#f0d483':'#9b412c');
    }
  }
}
function trackMark(c,x,y,r) {
  oval(c,x-r*.21,y,r*.58,r*.46,'#59331f8f');
  for(let j=-1;j<2;j++){
    const u=x+r*(.79-Math.abs(j)*.22),v=y+j*r*.53;
    oval(c,u,v,r*.26,r*.19,'#5e3a23ad');
    shape(c,[[u+r*.2,v-r*.09],[u+r*.66,v],[u+r*.18,v+r*.08]],'#56331d99');
  }
}
function prairieFloor(c,w,h,l) {
  floor(c,w,h,'#8e6533','#b6953f');
  const rnd=noise(345);
  misty(c,w,h,34,['#edbd5b72','#96503198','#93944272'],190);
  for(let i=0;i<2360;i++){
    const x=rnd()*w,y=rnd()*h;
    blade(c,x,y,x+13,y-rnd()*22,3,grassland);
    if(i%14===0)reed(c,x,y,18+rnd()*14,grassland);
  }
  for(const b of l.landmarks)if(['ford','creek'].includes(b.id)){
    oval(c,b.x,b.y,b.w*.51,b.h*.48,'#678e89',cedar,7);
    for(let j=0;j<28;j++)box(c,b.x-6+Math.cos(j)*b.w*.36,b.y+Math.sin(j*19)*b.h*.33,13,2,'#add9c5');
    for(let j=0;j<7;j++)stone(c,b.x-70+j*25,b.y+b.h*.4,9+j%3*3);
  }
  borders(c,l.paths,[[14,'#74542f'],[7,'#d7ad4c'],[1,'#87512b'],[-7,'#b5763d'],[-19,'#ca8744']]);
  spans(c,l.paths,(g,id,len,width)=>{
    for(let x=6;x<len-6;x+=8)box(g,x,(rnd()-.5)*(width-19),7,3,x%3?'#7146264b':'#f9d5775c');
    if(['print','trail','bend'].includes(id))for(let x=24;x<len-18;x+=32)trackMark(g,x,Math.floor(x/32)%2?6:-6,8);
  });
  for(const [x,y,r] of [[820,760,58],[680,581,36],[1458,826,33],[451,812,38]]){
    oval(c,x,y,r,r*.75,'#bf8354','#8d5832',5);
    c.save();c.translate(x,y);c.rotate(-1.26);trackMark(c,0,0,r*.58);c.restore();
  }
}
function prairieAir(c,d,l,t) {
  for(const b of l.landmarks)if(b.id==='camp'||b.id==='char'){
    const height=b.id==='camp'?169:148;
    for(let i=0;i<10;i++){
      const p=(t*12+9*i)%84;
      oval(c,b.x-10+p*.52,b.y+b.h*.5-height-p,4+p*.12,5+p*.08,'#eedfc331');
    }
  }
  flecks(c,d,t,67,62,['#fff3c799','#d9af67b0']);
}

// Genna — banded red escarpments, a split fuselage and luminous trap plants.
const steel='#34394b',alloy='#babbae',oxide='#8f3425',cobalt='#69eeeb',pitch='#21192b';
function shard(c,x,y,r,h,flip) {
  c.save();c.translate(x,y);c.scale(flip,1);
  shape(c,[[-r,0],[-r*.67,-h*.72],[r*.3,-h],[r*.8,-h*.87],[r,0]],pitch);
  shape(c,[[-r+4,-5],[-r*.6,-h*.66],[r*.3,-h+6],[r*.13,0]],'#a54931');
  shape(c,[[r*.13,0],[r*.3,-h+5],[r*.72,-h*.82],[r*.91,-3]],'#632735');
  for(let i=1;i<6;i++)shape(c,[[-r*.6,-i*h*.125],[r*.8,-i*h*.125-12]],i%2?'#4e2338':'#dd723d',3);
  c.restore();
}
function trap(c,x,y,h,s) {
  c.save();c.translate(x,y);c.scale(s*h/117,h/117);
  arcLine(c,0,0,-36,-49,14,-87,pitch,19);
  arcLine(c,0,0,-36,-49,14,-87,'#345e60',12);
  arcLine(c,0,0,-36,-49,14,-87,'#52dabc',3);
  for(let j=0;j<4;j++)blade(c,-7,-j*11-6,-37,-41-j*11,9,['#133640','#2cab99']);
  c.translate(15,-89);c.rotate(.42);
  oval(c,0,0,25,33,pitch,'#1c5f6b',6);
  for(const a of [-1,1]){
    shape(c,[[0,35],[a*24,8],[a*33,-46],[a*10,-17]],'#892355');
    shape(c,[[0,35],[a*28,0],[a*33,-46]],'#eb584f',5);
    for(let i=0;i<5;i++){
      const u=a*(16+i*2),v=8-i*8;
      shape(c,[[u,v],[u-a*12,v-12],[u+a*2,v-5]],'#ffd588');
    }
  }
  oval(c,0,0,7,10,cobalt);fade(c,0,0,25,'#4abcec87');c.restore();
}
function maw(c,x,y,r) {
  c.save();c.translate(x,y);
  oval(c,0,0,r,r,pitch,alloy,5);
  for(let i=0;i<12;i++){
    shape(c,[[0,-r*.94],[r*.4,-r*.79],[r*.25,-r*.24],[-3,-r*.2]],i%2?'#667287':'#485671');
    box(c,-3,-r,6,8,i%2?alloy:gold);
    c.rotate(TAU/12);
  }
  oval(c,0,0,r*.39,r*.39,pitch,steel,4);oval(c,0,0,r*.18,r*.18,oxide,alloy,2);
  c.restore();
}
function researchHull(c) {
  shard(c,103,-16,51,121,1);
  c.save();c.translate(2,-79);c.rotate(.13);
  shape(c,[[-137,-59],[-56,-101],[118,-78],[162,-31],[135,32],[44,58],[-116,46],[-156,1]],pitch);
  shape(c,[[-137,-55],[-56,-96],[110,-74],[152,-28],[43,-17],[-81,-17]],'#ddd3b7');
  shape(c,[[-129,-55],[-47,-86],[34,-82],[9,-42]],'#9aa5a5');
  shape(c,[[-139,-48],[-35,-13],[134,-22],[129,21],[70,48],[-124,39]],'#5a5960');
  shape(c,[[-78,-25],[-65,-49],[67,-47],[89,-21]],steel);
  for(let j=-2;j<3;j++){
    const x=j*29;
    shape(c,[[x-13,-44],[x+10,-44],[x+18,-26],[x-8,-26]],pitch);
    shape(c,[[x-8,-41],[x+2,-41],[x+9,-29]],'#59898b');
  }
  for(const x of [-120,-56,78,98]){
    plank(c,x,-16,20,45,'#adaca1',steel,'#ffdea2');
    box(c,x+3,4,14,9,oxide);
  }
  shape(c,[[-50,43],[-24,-8],[40,-11],[51,42]],pitch);
  shape(c,[[-50,43],[-24,-8],[40,-11],[51,42]],gold,4);
  for(let j=0;j<5;j++)box(c,-16+j*11,-5,7,3,cobalt);
  shape(c,[[16,-96],[6,-74],[17,-61],[6,-49]],pitch,6);
  for(let j=0;j<4;j++)arcLine(c,44+j*5,-52,39+j*11,15,37+j*3,45,j%2?oxide:steel,3);
  c.restore();
  maw(c,-99,-42,41);
  trap(c,-121,0,106,-1);trap(c,119,0,141,1);
  for(let i=0;i<4;i++)arcLine(c,-91+i*11,-5,20+i*14,-51,113,-79+i*9,i%2?'#137a6e':'#87c432',4);
}
function gennaPiece(c,b) {
  const {w,id}=b;
  if(id==='pass'){
    for(const s of [-1,1]){
      plank(c,s*52-8,-64,16,63,steel,pitch,alloy);
      box(c,s*52-5,-56,10,9,b.opened?cobalt:gold);
    }
    if(!b.opened){
      for(const s of [-1,1])shape(c,[[-44,-26-16*s],[44,-26+16*s]],'#d77732',7);
      oval(c,0,-26,14,14,pitch,alloy);lozenge(c,0,-26,9,gold);
    }
    return;
  }
  baseShadow(c,w);
  if(id==='hull')return researchHull(c);
  if(id==='stack'||id==='spine'){
    for(let i=-2;i<=2;i++)shard(c,w*i*.179,0,w*.13,152-31*Math.abs(i),i%2?-1:1);
    reed(c,0,0,41,['#238b79','#54c99a']);
  } else if(['claw','orchid','needle'].includes(id)){
    trap(c,-16,0,id==='needle'?91:146,-1);trap(c,18,-2,id==='orchid'?137:87,1);
    reed(c,0,0,46,['#25887e','#95c343']);
  } else if(id==='drive'||id==='coil'){
    const r=w*.39;
    plank(c,-w*.44,-130,w*.88,126,steel,pitch,alloy);
    for(let y=-117;y<-2;y+=16)box(c,-w*.39,y,w*.78,6,'#71777c');
    maw(c,0,-65,r);
    if(id==='drive')trap(c,-45,0,76,-1);
  } else if(id==='wind'){
    for(let j=-1;j<2;j++) {
      const x=j*28;
      plank(c,x-10,-68,21,66,steel,pitch,alloy);
      box(c,x-8,-41,17,9,oxide);
    }
    maw(c,0,-94,32);
  }else if(id==='tent'){
    shape(c,[[-54,0],[-38,-92],[17,-118],[51,-83],[56,-5]],pitch);
    shape(c,[[-51,-3],[-34,-91],[13,-111],[-3,-70],[-13,-4]],'#ac552e');
    shape(c,[[19,-105],[47,-80],[52,-9],[30,-2]],'#75382d');
    for(let i=-1;i<2;i++)box(c,-31+i*6,-74,4,25,gold);
    reed(c,39,-4,32,['#196262','#a4bb52']);
  }else{
    plank(c,-w*.39,-99,w*.78,95,steel,pitch,alloy);
    if(id==='cable')for(let j=0;j<4;j++)arcLine(c,-26+j*5,-84,5,-12,28-j*5,-75,j%2?brass:cobalt,3);
    else for(let j=-2;j<=2;j++)box(c,9*j-3,-88,6,63,pitch);
    bands(c,-w*.43,-22,w*.86,[[6,alloy],[8,oxide],[6,steel]]);
  }
}
function gennaFloor(c,w,h,l) {
  floor(c,w,h,'#693133','#ad4a2a');
  const rnd=noise(52);
  misty(c,w,h,34,['#4e1f3a77','#db823c9f'],187);
  for(let j=0;j<1290;j++) {
    const x=rnd()*w,y=rnd()*h;
    for(let i=0;i<3;i++)shape(c,[[x+9*i,y+6*i],[x+39+i*9,y+6*i-13]],j%2?'#3718323a':'#ed833f4c',3);
    if(j%15===0)reed(c,x,y,17+rnd()*14,['#20514a','#429672']);
  }
  for(const b of l.landmarks){
    if(b.id==='haze'){
      for(let j=0;j<37;j++)shard(c,39+50*j,69,38,53+rnd()*61,j%2?-1:1);
    }
    if(b.id==='pit'||b.id==='salt'){
      for(let j=0;j<4;j++)oval(c,b.x,b.y,b.w*(.54-.09*j),b.h*(.5-.087*j),b.id==='pit'?['#623140',pitch,'#8b361c','#eb8640'][j]:['#773335','#eea763','#facc8e','#cbc8a6'][j]);
    }
  }
  borders(c,l.paths,[[19,'#421e25'],[11,'#e47332'],[5,'#733634'],[1,'#c4673d'],[-14,'#de8f52']]);
  spans(c,l.paths,(g,id,len,width)=>{
    for(let i=10;i<len-14;i+=13) {
      const y=(rnd()-.5)*(width-26);
      box(g,i,y,9,3,'#7c3a326c');
      if(['ridge','girders','coil'].includes(id))for(const s of [-1,1])box(g,i,(width/2-9)*s-2,10,4,i%2?gold:steel);
    }
  });
  for(const [x,y,r] of [[820,760,58],[1270,574,39],[1515,533,32],[646,812,38]]){
    c.save();c.translate(x,y);c.scale(1,.75);maw(c,0,0,r);c.restore();
  }
}
function gennaMotion(c,b,t) {
  if(b.id==='drive'||b.id==='coil'||b.id==='wind'){
    const r=b.id==='wind'?32:b.w*.39;
    c.save();c.translate(0,b.id==='wind'?-94:-65);c.rotate(t*.83);
    for(let i=0;i<3;i++){
      box(c,-3,-r*.8,6,13,cobalt);c.rotate(TAU/3);
    }
    c.restore();
  }
  if(b.id==='hull')fade(c,16,-75,46+14*Math.cos(t*2),'#47c4cc59');
}
function gennaAir(c,d,l,t){flecks(c,d,t,82,94,['#ef8b59c0','#ffc586ab']);}

// Lingshan — turquoise reef and a chain of sandbanks. Timber causeways
// connect the outpost to the dock rather than ending at the beach.
const mint='#a4f6db',khaki='#92935c',fatigue='#475241',navy='#1b3441';
function fanPalm(c,x,y,h,s) {
  c.save();c.translate(x,y);c.scale(s*h/139,h/139);
  for(let i=0;i<14;i++){
    const u=i*i*.21;
    plank(c,u-8,-10-i*9,15,12,'#9b7956','#4f5037','#d6ae6e');
  }
  c.translate(36,-126);
  for(let j=0;j<10;j++){
    const dx=Math.cos(j*2.35),u=dx*(81+j%3*9),v=38*Math.sin(j*2.35);
    const midX=u*.39,midY=v-45;
    arcLine(c,0,0,midX,midY,u,v,'#1c5f3d',5);
    for(let i=1;i<13;i++){
      const p=i/14,a=2*p*(1-p);
      const x=midX*a+u*p*p,y=midY*a+v*p*p;
      blade(c,x,y,x+14*dx,y+24*(1-p)+6,6,j%2?['#227141','#5da945']:['#317442','#89c754']);
    }
  }
  for(const a of [-1,0,1])oval(c,8*a,2+Math.abs(a)*4,7,9,'#876943','#39442b');
  c.restore();
}
function freight(c,x,y,w,h,tint) {
  plank(c,x,y,w,h,tint,navy,'#e3cf92');
  for(let i=6;i<w-6;i+=9){
    box(c,x+i,y+5,4,h-11,'#17223068');
    box(c,x+i+4,y+5,2,h-12,'#ffffb92d');
  }
  box(c,x+9,y+8,17,9,'#d7c78e');box(c,x+12,y+11,8,2,navy);
  for(const s of [-1,1])box(c,x+w*.5+s*(w*.5-5),y,3,h,navy);
}
function radarHead(c,x,y,r) {
  c.save();c.translate(x,y);c.rotate(-.43);
  oval(c,0,0,r,r*.49,navy);
  oval(c,0,-5,r-2,r*.46,'#91a7aa','#e3e3b2',3);
  for(let j=-2;j<=2;j++) {
    arcLine(c,0,10,r*j*.34,6,r*j*.39,-17,'#617c82',2);
    if(!(j%2))shape(c,[[r*j*.38,-9],[0,-r*.93]],navy,2);
  }
  box(c,-5,-r,10,9,navy);box(c,-4,-r,8,4,'#e9733e');c.restore();
}
function landing(c,w) {
  const x=-w/2;
  for(let i=0;i<6;i++)plank(c,x+i*w/5,-42,10,42,khaki,navy,rawhide);
  plank(c,x,-35,w,15,'#895c39',navy,rawhide);
  for(let i=0;i<4;i++)box(c,x+15,-32+i*3,w-32,1,'#2d37427d');
}
function bayCommand(c) {
  fanPalm(c,-121,-11,123,-1);
  landing(c,308);
  freight(c,-109,-101,207,69,khaki);
  const x=-109;
  for(let j=-2;j<3;j++){
    const u=40*j;
    plank(c,u-16,-96,33,26,'#2a525d',navy,'#70a7a5');
    shape(c,[[u-11,-75],[u-7,-90],[u+11,-90]],'#82c9ca59');
    box(c,u-12,-85,24,2,'#345660');
  }
  plank(c,-18,-74,36,43,navy,'#172427','#617060');
  shape(c,[[x-11,-95],[x+5,-131],[96,-131],[112,-95]],navy);
  for(let i=-109;i<101;i+=8){
    shape(c,[[i,-98],[i*.87,-128]],i%3?khaki:'#b3ad77',7);
  }
  box(c,-119,-99,230,7,navy);box(c,-117,-99,226,2,'#e4cb91');
  for(let s=0;s<7;s++) {
    const y=-32+s*5;
    plank(c,-23-2*s,y,46+4*s,8,'#976443',navy,rawhide);
  }
  for(let j=0;j<2;j++){
    const u=79+22*j;
    box(c,u,-188,6,150,navy);box(c,u+1,-185,2,146,alloy);
  }
  for(let i=0;i<6;i++){
    shape(c,[[81,-62-i*19],[104,-80-i*19]],navy,3);
    shape(c,[[104,-62-i*19],[80,-80-i*19]],navy,3);
  }
  radarHead(c,89,-157,45);
  box(c,95,-196,10,10,'#fd513b');
  freight(c,-132,-65,67,43,'#a85e3a');
  reed(c,130,0,51,['#18633d','#87af36']);
}
function dockCrane(c,w,h) {
  for(const s of [-1,1]){
    shape(c,[[s*w*.3,-8],[s*7,-h]],navy,9);
    shape(c,[[s*w*.3,-8],[s*7,-h]],'#d69b3a',5);
  }
  plank(c,-w*.49,-h,w*.98,19,'#cf8a26',navy,gold);
  for(let i=0;i<5;i++){
    const u=-w*.32+i*11;
    shape(c,[[u,-h+16],[u+6,-h+4]],navy,3);
  }
  box(c,w*.36,-h+11,3,h*.51,navy);
  oval(c,w*.36+4,-h*.4,5,7,null,navy,3);
  landing(c,w-6);
}
function bayPiece(c,b) {
  const {id,w}=b;
  if(id==='pass'){
    for(const s of [-1,1]){
      plank(c,s*48-6,-65,12,65,khaki,navy,alloy);
      box(c,s*48-7,-60,14,9,b.opened?mint:'#eb6831');
    }
    if(!b.opened){
      plank(c,-43,-43,86,26,navy,pitch,alloy);
      for(let j=-2;j<=2;j++)shape(c,[[j*15-5,-21],[j*15+4,-39]],gold,7);
    }
    return;
  }
  baseShadow(c,w);
  if(id==='hangar')return bayCommand(c);
  if(id==='outcrop'||id==='palms'||id==='bird') {
    stone(c,0,0,w*.38);fanPalm(c,-9,0,id==='bird'?104:132,id==='outcrop'?-1:1);
    if(id==='outcrop')fanPalm(c,42,-5,89,1);
    reed(c,-w*.19,-4,45,['#155734','#6ebb47']);
  } else if(id==='dish') {
    landing(c,101);
    for(const s of [-1,1])shape(c,[[s*34,-19],[0,-113]],fatigue,10);
    radarHead(c,0,-99,57);freight(c,-33,-61,64,39,khaki);
  } else if(id==='relay'){
    landing(c,w*.87);
    freight(c,-58,-87,116,57,khaki);
    for(const s of [-1,1]){
      plank(c,s*27-17,-79,36,28,'#396265',navy,alloy);
      box(c,s*44,-137,3,58,navy);
    }
    for(let j=0;j<3;j++)box(c,-54,-127+j*14,28,4,navy);
    box(c,40,-141,10,9,'#e74125');
  } else if(id==='crane'||id==='jetty')dockCrane(c,w,id==='crane'?137:119);
  else if(id==='skiff'||id==='gunwale'){
    const a=w*.43;
    shape(c,[[-a,-67],[a+8,-55],[a*.72,-9],[-a*.66,-9]],navy);
    shape(c,[[-a+9,-58],[a,-51],[a*.82,-33],[-a*.75,-34]],id==='skiff'?khaki:'#b9623a');
    box(c,-39,-84,75,31,navy);box(c,-34,-78,29,17,'#59958d');box(c,3,-78,28,17,'#64a4aa');
    box(c,11,-117,4,36,navy);
    for(let j=0;j<7;j++)box(c,-58+18*j,-15+j%2*4,16,3,mint);
  } else if(id==='chutes'){
    for(let j=-2;j<=2;j++){
      const x=j*29;
      oval(c,x,-39,23,36,j%2?khaki:fatigue,navy,2);
      box(c,x-13,-67,6,60,'#2d3634');
      box(c,x+5,-67,6,60,'#2d3634');
    }
  } else{
    landing(c,w);
    freight(c,-w*.45,-68,w*.89,48,oxide);
    freight(c,-w*.35,-112,w*.68,44,khaki);
  }
}
function bayFloor(c,w,h,l) {
  floor(c,w,h,'#046e92','#22aab2');
  const rnd=noise(611);
  misty(c,w,h,7,['#05467482','#53d2b784','#2bb1c9a1'],147);
  debris(c,w,h,29,['#d5fff559','#2b778c77'],4710);
  for(let j=0;j<340;j++){
    const x=rnd()*w,y=rnd()*h;
    arcLine(c,x,y,x+21,y+5,x+43,y,'#aafbe776',2);
  }
  for(const b of l.landmarks){
    if(['reef','surf','pass'].includes(b.id))continue;
    const rx=b.w*.68,ry=b.h*.6;
    oval(c,b.x,b.y,rx+6,ry+5,mint);
    oval(c,b.x,b.y,rx,ry,'#efd59a');
    oval(c,b.x,b.y-4,rx*.83,ry*.87,b.y<540?'#549b4f':'#bd9d67');
    for(let j=0;j<22;j++){
      const a=j*TAU/22;
      box(c,b.x+Math.cos(a)*rx*.92,b.y+Math.sin(a)*ry*.89,6,3,'#a9784866');
    }
  }
  borders(c,l.paths,[[15,'#144752'],[11,'#ffecb1'],[4,'#785837'],[-3,'#d4aa66']]);
  spans(c,l.paths,(g,id,len,width)=>{
    if(['beach','jungle','pump','hangar','reef'].includes(id)){
      for(let j=7;j<len-8;j+=8)box(g,j,(rnd()-.5)*(width-26),9,3,j%3?'#93672f64':'#fff4c573');
    }else{
      for(let j=5;j<len-8;j+=10){
        box(g,j,3-width/2,9,width-6,j%3?'#8f5e40':'#b37c55');
        box(g,j+1,3-width/2,2,width-6,'#dcab6e');
        for(const s of [-1,1])box(g,j+2,(width/2-9)*s,4,3,navy);
      }
    }
  });
  for(const [x,y,r] of [[820,760,63],[1740,812,39],[286,790,38],[1399,544,42]]){
    oval(c,x,y,r,r*.71,navy,mint,4);
    for(const s of [-1,1])shape(c,[[x+s*r*.69,y],[x,y-r*.36],[x-s*r*.31,y],[x,y+r*.49]],'#6bd9dc',4);
  }
}
function bayMotion(c,b,t) {
  if(b.id==='hangar'||b.id==='relay'){
    const x=b.id==='hangar'?100:45,y=b.id==='hangar'?-191:-137;
    if(Math.sin(t*3)>.12)fade(c,x,y,17,'#ff714aba');
  }
  if(b.id==='dish')sunburst(c,-22,-151,5+Math.cos(t*2)*4,light);
}
function bayAir(c,d,l,t) {
  for(const b of l.landmarks)if(['reef','surf'].includes(b.id)){
    for(let i=0;i<17;i++){
      const x=b.x+(Math.sin(i)*.39)*b.w;
      oval(c,x,b.y+Math.cos(i*13+t*.4)*b.h*.44,17,3,null,'#adeee485');
    }
  }
}

// File Island — a clearing lined with luminous cables and ringing kiosks.
// The receiver, coin box, glass panes and handset cord are distinct layers.
const plum='#302748',aqua='#65e8ed',orange='#fa843c',lemon='#ffe46c',pine='#2d8048';
function cog(c,x,y,r,tint,angle) {
  c.save();c.translate(x,y);c.rotate(angle);
  for(let j=0;j<12;j++){
    box(c,-r*.15,-r,r*.3,r*.31,plum);box(c,-r*.1,-r+3,r*.2,r*.28,tint);c.rotate(TAU/12);
  }
  oval(c,0,0,r*.78,r*.78,tint,plum,3);
  oval(c,0,0,r*.59,r*.59,'#43508a',light,3);
  for(let j=0;j<4;j++){box(c,-r*.08,-r*.59,r*.16,r*.6,tint);c.rotate(TAU*.25);}
  oval(c,0,0,r*.27,r*.27,plum,tint,4);
  c.restore();
}
function summerTree(c,x,y,h,s) {
  c.save();c.translate(x,y);c.scale(s*h/150,h/150);
  shape(c,[[-25,0],[-13,-48],[-35,-95],[0,-108],[13,-60],[22,0]],'#884944');
  shape(c,[[-17,0],[-3,-68],[-22,-96],[2,-93],[6,-8]],'#d48451');
  for(const [u,v,r] of [[-26,-85,41],[29,-94,44],[0,-128,44]]){
    oval(c,u,v,r,r*.75,'#297552',plum,3);
    oval(c,u-2,v-5,r*.92,r*.65,'#4dae3e');
    oval(c,u-7,v-13,r*.72,r*.43,'#a5e64d');
    oval(c,u-14,v-18,r*.35,r*.18,'#d7f65d');
    for(let i=-1;i<=1;i++)oval(c,u+17*i,v+8-8*Math.abs(i),5,7,'#ff9348','#c55134');
  }
  c.restore();
}
function phone(c,x,y,h,tint) {
  c.save();c.translate(x,y);c.scale(h/166,h/166);
  plank(c,-40,-150,80,147,tint,plum,light);
  plank(c,-32,-132,64,126,vertical(c,-131,124,'#98f8ee','#588ac9'),plum,'#d7feff');
  box(c,15,-128,11,118,'#847ada');box(c,17,-128,3,118,plum);
  for(const j of [0,1,2])box(c,-31,-101+34*j,60,4,plum);
  shape(c,[[-26,-126],[-5,-126],[-26,-91]],'#effffad9');
  shape(c,[[-6,-27],[10,-57],[10,-44],[1,-28]],'#cbfcffd8');
  plank(c,-44,-163,88,31,tint,plum,light);
  plank(c,-29,-157,58,18,plum,'#463856',aqua);
  for(let j=0;j<4;j++)box(c,-16+j*9,-152,6,6,j%2?lemon:aqua);
  bands(c,-43,-9,86,[[3,light],[5,'#484f80'],[4,plum]]);
  plank(c,-21,-95,32,49,'#496396',plum,aqua);
  box(c,-14,-89,20,7,'#81f1a3');
  for(let j=0;j<3;j++)for(let k=0;k<3;k++)box(c,-12+j*6,-77+k*7,4,4,light);
  arcLine(c,-23,-61,-19,-25,0,-45,plum,3);
  arcLine(c,-20,-85,-34,-72,-19,-58,plum,9);
  for(const v of [-88,-61])plank(c,-23,v,10,9,'#fe6c53',plum,light);
  box(c,-4,-169,8,7,'#ff6763');c.restore();
}
function dataPiece(c,b){
  const {w,id}=b;
  if(id==='pass'){
    for(const s of [-1,1]){
      plank(c,46*s-7,-62,14,62,orange,plum,lemon);
      cog(c,s*46,-66,15,b.opened?aqua:lemon,0);
    }
    if(!b.opened){
      plank(c,-41,-44,82,30,plum,plum,aqua);
      for(let j=-2;j<=2;j++)box(c,j*15-5,-35,10,10,j%2?orange:lemon);
    }
    return;
  }
  baseShadow(c,w);
  if(id==='booths'){
    summerTree(c,-130,-12,134,-1);summerTree(c,126,-6,121,1);
    for(const s of [-1,1])arcLine(c,s*170,-128,s*90,-53,0,-136,plum,4);
    phone(c,-87,-6,137,'#51bf72');phone(c,89,-6,149,orange);phone(c,0,-6,178,'#ec5655');
    for(const s of [-1,1])reed(c,s*134,0,31,[pine,'#a3d449']);
  } else if(id==='screen'||id==='keypad'){
    const a=w*.39;
    for(const s of [-1,1])plank(c,s*42-7,-58,14,58,'#7882b1',plum,aqua);
    plank(c,-a,-137,2*a,103,'#43548e',plum,aqua);
    plank(c,-a+9,-128,2*a-18,76,plum,plum,'#6bc3f7');
    if(id==='screen'){
      for(let i=-3;i<=3;i++){
        const h=12+27*(Math.cos(i*1.6)+1)*.52;
        box(c,13*i-5,-69-h,10,h,i%2?lemon:aqua);
      }
    } else for(let j=-1;j<2;j++)for(let i=-1;i<2;i++){
      plank(c,i*27-12,-95+21*j,24,17,j===i?orange:aqua,'#352948',light);
    }
    box(c,-a+12,-47,24,7,lemon);box(c,a-41,-47,26,7,aqua);
  } else if(id==='fruit'||id==='tree'){
    summerTree(c,0,0,id==='tree'?104:141,id==='fruit'?1:-1);
    reed(c,0,0,31,[pine,'#bbef40']);
  }else if(id==='bush'||id==='garden'){
    for(let j=-1;j<2;j++){
      summerTree(c,j*26,-7,j?49:71,j>0?1:-1);
      reed(c,j*24,0,24,[pine,'#9dea54']);
    }
  } else if(id==='post')phone(c,0,0,115,lemon);
  else if(id==='bridge') {
    for(let j=-2;j<=2;j++){
      plank(c,j*37-8,-69,17,68,'#517982',plum,aqua);
      oval(c,j*37,-49,5,5,lemon);
    }
    for(let j=-3;j<=3;j++)plank(c,j*27-13,-85,27,24,j%2?orange:lemon,plum,light);
    for(const s of [-1,1])arcLine(c,93*s,-56,46*s,-17,0,-56,plum,4);
  }else if(id==='wire'){
    for(const x of [-85,0,85]){
      plank(c,x-7,-123,15,122,'#cc7946',plum,light);
      for(const v of [-111,-85])plank(c,x-23,v,46,9,'#b7673b',plum,light);
    }
    for(const s of [-1,1])for(let i=0;i<3;i++)arcLine(c,0,-109+i*15,s*43,-62+i*15,s*85,-109+i*15,plum,3);
    reed(c,25,0,35,[pine,'#b8e547']);
  }else{
    for(const s of [-1,1])plank(c,s*31-9,-72,18,72,'#536797',plum,aqua);
    plank(c,-w*.42,-32,w*.84,32,'#3879a7',plum,aqua);
    for(let j=-2;j<=2;j++)box(c,j*17-4,-23,10,10,j%2?lemon:orange);
  }
}
function islandFloor(c,w,h,l){
  floor(c,w,h,'#4db568','#9fcf44');
  const rnd=noise(113);
  misty(c,w,h,478,['#0d7b6296','#eef46e8b'],147);
  debris(c,w,h,321,['#7ee35780','#01794c44'],2240);
  for(let j=0;j<380;j++){
    const x=rnd()*w,y=rnd()*h;
    reed(c,x,y,13,[pine,'#b4e456']);starDisk(c,x,y-9,6,5,.49,j%2?light:'#ff9c86');
  }
  for(const b of l.landmarks){
    if(b.id==='rainbow'){
      box(c,490,-FOOT,760,144,vertical(c,0,120,'#2295d7','#a1fff1'));
      for(let j=0;j<5;j++)arcLine(c,543,94+j*7,904,-59+j*7,1208,90+j*7,['#fa795f',lemon,'#85db4a',aqua,'#a98add'][j],8);
      for(let i=0;i<26;i++)oval(c,501+i*29,105,41,20+32*rnd(),i%2?'#158771':'#64c64b');
    }
    if(b.id==='disk'){
      oval(c,b.x,b.y,b.w*.5,b.h*.5,'#476fb0',plum,6);
      c.save();c.translate(b.x,b.y);c.scale(1,.62);cog(c,0,0,72,aqua,0);c.restore();
    }
  }
  borders(c,l.paths,[[18,'#226355'],[10,'#b2e354'],[3,plum],[-3,'#ecad5d'],[-14,'#f3d48c']]);
  spans(c,l.paths,(g,id,len,width)=>{
    for(let x=12;x<len-19;x+=16){
      const y=(rnd()-.5)*(width-26);
      box(g,x,y,8,4,x%3?'#ac623983':'#fff8b6');
      if(['call','dial','ports','pulse','signal'].includes(id))for(const s of [-1,1])box(g,x,s*(width/2-9)-3,11,6,x%3?plum:orange);
    }
  });
  for(const [x,y,r] of [[820,760,72],[1494,578,45],[498,812,39],[1437,811,42]]){
    c.save();c.translate(x,y);c.scale(1,.72);cog(c,0,0,r,lemon,.23);c.restore();
  }
}
function dataMotion(c,b,t) {
  if(b.id==='gear'||b.id==='wave')cog(c,0,-82,b.w*.4,b.id==='wave'?aqua:lemon,t*.42);
  if(b.id==='booths'){
    const pulse=.5+.5*Math.sin(t*5);
    fade(c,0,-182,14+pulse*10,'#fff484c7');
    for(const s of [-1,1])for(let j=0;j<2;j++){
      const x=s*(25+j*9);
      arcLine(c,x,-185,x+s*6,-193,x+s*2,-202,pulse>.5?lemon:aqua,3);
    }
  }
}
function dataAir(c,d,l,t) {
  for(let i=0;i<71;i++){
    const x=(i*727+t*21)%d.worldW,y=(i*117+t*12)%d.worldH;
    box(c,x,y,4,4,i%2?lemon:aqua);
  }
}

// Peninsula — split trunks and an open shelter over cold, damp earth.
// The outline of the salvaged tail and the blue tarps anchor the camp.
const timber='#815238',wood='#c18d54',bark='#37272a',tarp='#305998';
function pineTree(c,x,y,h,snow=false){
  c.save();c.translate(x,y);
  const a=h/140;c.scale(a,a);
  plank(c,-5,-112,10,112,timber,bark,rawhide);
  for(let j=0;j<6;j++){
    const v=-24-16*j,r=48-j*6;
    shape(c,[[0,v-52],[r*.83,v-21],[r*.6,v-21],[r,v],[r*.39,v-6],[r*.22,v],[0,v-4],[-r*.37,v+5],[-r,v]],snow?'#335f6b':'#16332f');
    shape(c,[[0,v-47],[-r*.77,v-6],[-r*.25,v-13],[-r*.14,v-5],[r*.21,v-17]],snow?'#6da0a0':'#355449');
    if(snow)shape(c,[[-r*.8,v-10],[0,v-44],[r*.64,v-19],[0,v-28],[-r*.36,v-14]],'#d3e2d8');
    else box(c,-r*.55,v-15,4+r*.35,2,'#597052');
  }
  c.restore();
}
function splitLogs(c,x,y,n,h) {
  const rand=noise(x+n);
  for(let j=0;j<n;j++){
    const u=x+j*13,a=h+rand()*19;
    plank(c,u,y-a,14,a,timber,bark,wood);
    box(c,u+3,y-a+5,3,a-11,'#aa7240');
    shape(c,[[u,y-a],[u+8,y-a-21],[u+14,y-a]],bark);
    shape(c,[[u+2,y-a],[u+8,y-a-17],[u+11,y-a]],wood);
    oval(c,u+6,y-a*.5,2,5,bark);
  }
  for(const a of [-26,-56]){
    plank(c,x-4,y+a,n*13+8,11,'#513028',bark,wood);
    for(let i=0;i<4;i++)box(c,x+(i+1)*n*2.6,y+a,4,10,'#c29c72');
  }
}
function campfire(c,x,y,r) {
  for(let j=0;j<10;j++){
    const a=TAU*j/10;
    oval(c,x+r*Math.cos(a),y+r*.4*Math.sin(a),r*.24,r*.18,'#8e8175','#393738',2);
  }
  for(let j=-2;j<=2;j++){
    const u=x+j*r*.25;
    shape(c,[[u-11,y],[u+j*4,y-r*1.41+16*Math.abs(j)],[u+9,y]],'#d24d26');
    shape(c,[[u-7,y],[u-3,y-r*.94+7*Math.abs(j)],[u+6,y]],gold);
  }
}
function refuge(c) {
  pineTree(c,-113,-27,154);pineTree(c,102,-9,161);
  splitLogs(c,-154,-7,7,92);splitLogs(c,62,-7,7,81);
  plank(c,-79,-111,149,106,bark,'#221b19',wood);
  for(let j=-4;j<=4;j++)plank(c,j*17-11,-112,17,115,timber,bark,'#8e6e5f');
  plank(c,-40,-87,63,90,'#141a18',bark,timber);
  for(let i=0;i<4;i++)box(c,-35,-16*i-14,51,3,'#2e3027');
  for(const s of [-1,1])shape(c,[[s*79,0],[s*70,-126]],bark,12);
  shape(c,[[-102,-95],[-14,-170],[106,-94]],bark);
  shape(c,[[-92,-102],[-12,-163],[96,-99]],'#554237');
  for(let j=0;j<4;j++)box(c,-8-j*15,-149+13*j,18+j*31,9,timber);
  shape(c,[[-106,-92],[-15,-169],[108,-94]],bark,14);
  shape(c,[[-103,-96],[-15,-168],[108,-98]],wood,4);
  shape(c,[[10,-145],[115,-101],[72,-87],[39,-101]],tarp);
  shape(c,[[10,-145],[115,-101],[66,-114]],'#6298c5');
  for(const s of [-1,1]) {
    const x=s*57;
    plank(c,x-13,-85,24,30,'#e3a655',bark,light);
    box(c,x-2,-83,3,27,bark);box(c,x-11,-74,19,3,bark);
    reed(c,s*121,0,45,['#607745','#324834']);
  }
  campfire(c,27,-11,28);
}
function peninsulaPiece(c,b){
  const {w,id}=b;
  if(id==='pass'){
    splitLogs(c,-54,0,1,63);splitLogs(c,41,0,1,63);
    if(!b.opened){
      splitLogs(c,-39,0,6,56);
      shape(c,[[-38,-15],[39,-52]],bark,9);shape(c,[[-37,-17],[37,-52]],wood,3);
    }
    return;
  }
  baseShadow(c,w);
  if(id==='fort')return refuge(c);
  if(id==='pine'){
    pineTree(c,-34,-2,121);pineTree(c,34,0,163);
    reed(c,0,0,41,['#385b3d','#757c3e']);
  }else if(id==='tail'){
    shape(c,[[-72,-14],[-26,-59],[7,-161],[30,-170],[42,-62],[86,-32],[66,-5]],navy);
    shape(c,[[-63,-14],[-20,-56],[11,-155],[26,-165],[38,-62],[75,-31],[61,-9]],'#b1bebd');
    shape(c,[[-32,-48],[7,-115],[36,-92],[42,-53]],'#305676');
    shape(c,[[-42,-35],[11,-84],[35,-69],[73,-29]],'#c5432d');
    for(let j=-2;j<=2;j++)box(c,j*19,-26,13,9,navy);
    reed(c,-60,-5,51,['#354b34','#7a843e']);
  }else if(id==='scout'){
    for(const s of [-1,1]){
      shape(c,[[s*43,-1],[s*25,-169]],bark,10);
      shape(c,[[s*43,-1],[-s*31,-119]],timber,6);
    }
    splitLogs(c,-44,-92,7,44);
    shape(c,[[-55,-151],[0,-189],[55,-151]],tarp);
    shape(c,[[-55,-151],[0,-189],[22,-151]],'#52769c');
    for(let j=0;j<7;j++)box(c,-9,-18-j*13,18,4,rawhide);
  }else if(id==='hedge'||id==='storage')splitLogs(c,-42,0,7,id==='hedge'?82:96);
  else if(id==='cave'||id==='rock'){
    stone(c,0,0,w*.51);stone(c,-14,-32,w*.29);
    if(id==='cave'){
      oval(c,0,-12,30,31,'#151c1c');box(c,-30,-16,60,17,'#151c1c');
      reed(c,-w*.31,-3,36,['#354d3f','#848348']);
    }else pineTree(c,36,-4,102);
  }else if(id==='box'){
    for(let j=-2;j<=2;j++){
      const x=j*34,v=j%2?-41:-61;
      plank(c,x-16,v,32,-v,j%3?tarp:'#af6244',navy,alloy);
      plank(c,x-7,v-8,14,9,navy,pitch,alloy);
      box(c,x-10,v+15,20,3,'#8ea695');
    }
  }else if(id==='raft'){
    for(let i=-2;i<=2;i++)plank(c,-81,-35+8*i,162,10,timber,bark,rawhide);
    box(c,-4,-123,7,84,bark);
    shape(c,[[5,-118],[59,-65],[8,-58]],tarp);
    shape(c,[[-7,-109],[-61,-63],[-8,-59]],'#5782b4');
  } else if(id==='jerky')dryRack(c,w,99);
  else{
    for(let j=0;j<5;j++){
      plank(c,-54,-16-j*13,112,17,timber,bark,wood);
      oval(c,47,-8-j*13,8,7,rawhide,bark);
    }
    for(const s of [-1,1])box(c,s*35,-86,8,84,bark);
    reed(c,17,-2,35,['#40572c','#88953d']);
  }
}
function peninsulaFloor(c,w,h,l) {
  floor(c,w,h,'#203736','#465544');
  const rnd=noise(7933);
  misty(c,w,h,128,['#6171416e','#142326bb'],201);
  debris(c,w,h,373,['#14201e31','#a1b97029'],6140);
  for(let i=0;i<417;i++)reed(c,w*rnd(),h*rnd(),9+16*rnd(),['#56633e','#839750']);
  for(const b of l.landmarks) {
    if(b.id==='forest')for(let j=0;j<26;j++)pineTree(c,12+34*j,94,83+rnd()*56);
    if(b.id==='water'||b.id==='raft'){
      oval(c,b.x,b.y,b.w*.54,b.h*.51,'#2b5964','#768173',5);
      for(let j=0;j<55;j++)box(c,b.x+Math.sin(j)*76,b.y+Math.cos(j*11)*33,11,2,'#66938f');
    }
  }
  borders(c,l.paths,[[15,'#142724'],[10,'#60703c'],[2,'#3c3429'],[-4,'#886340'],[-17,'#9b7955']]);
  spans(c,l.paths,(g,id,len,width)=>{
    for(let j=11;j<len-9;j+=9){
      if(['stockade','postern','raft','guard'].includes(id)){
        box(g,j,3-width/2,8,width-6,'#513226');
        box(g,j,4-width/2,3,width-8,'#a77742');
      }else {
        const y=(rnd()-.5)*(width-19);
        oval(g,j,y,4+rnd()*6,3,j%3?'#3f2a215e':'#c6a67475');
      }
    }
  });
  for(const [x,y,r] of [[820,760,63],[976,584,33],[1254,826,44],[1511,535,41]]){
    oval(c,x,y,r,r*.7,bark,wood,5);
    for(const s of [-1,1])shape(c,[[x+r*.41*s,y+r*.37],[x,y-r*.39],[x-r*.41*s,y+r*.37]],s>0?rawhide:tarp,7);
    box(c,x-5,y-4,10,19,wood);
  }
}
function peninsulaMotion(c,b,t) {
  if(b.id==='fort'){
    fade(c,29,-24,36+5*Math.sin(t*7),'#fa7f32bb');
    for(let j=0;j<14;j++){
      const p=(j*31+t*31)%81;
      box(c,28+p*.31+Math.sin(t*3+j)*8,-34-p,2,4,j%2?light:gold);
    }
  }
}
function peninsulaAir(c,d,l,t){flecks(c,d,t,16,56,['#b7b68a7f','#c2cc785d']);}

// Northern plateau — a ruined sanctuary over a saddle of blue flowers.
// The arch has no figure in it. The scene is carried by the standing stones,
// the small offerings and the negative space of the broken rose window.
const lilac='#988deb',snow='#ecf4e3',lavender='#4d599b',schist=['#464757','#929894','#abb4aa','#848a8f','#989d97'];
function petals(c,x,y,r,tint) {
  for(let i=0;i<5;i++){
    const a=TAU*i/5;
    oval(c,x+Math.sin(a)*r*.66,y+Math.cos(a)*r*.66,r*.49,r*.47,tint);
  }
  oval(c,x,y,r*.31,r*.29,light);
}
function flowerbed(c,x,y,w,h,seed){
  const rnd=noise(seed);
  for(let i=0;i<w*.63;i++){
    const u=x+w*(rnd()-.5),d=rnd()*h;
    blade(c,u,y,u+6,y-d-6,3,['#3d6652','#53947a']);
    petals(c,u+5,y-d-6,3+3*rnd(),[lavender,'#6886d2',snow,lilac][i%4]);
  }
}
function quarter(c,x,y,r,tint) {
  c.save();c.translate(x,y);
  for(let j=0;j<4;j++){
    shape(c,[[0,-r],[r*.24,-r*.51],[0,0],[-r*.24,-r*.51]],tint);
    c.rotate(TAU/4);
  }
  oval(c,0,0,r*.2,r*.2,snow);
  c.restore();
}
function coldStone(c,x,h,r) {
  c.save();c.translate(x,0);
  shape(c,[[-r,0],[-r,-h+22],[-r*.67,-h],[r*.66,-h],[r,-h+21],[r,0]],'#494858');
  shape(c,[[-r+4,-4],[-r+4,-h+25],[-r*.54,-h+4],[r*.3,-h+4],[r*.46,-4]],'#a8b2ad');
  box(c,-r+6,-h+22,4,h-29,'#ccd5cb');
  shape(c,[[-r*.72,-h+8],[-r*.57,-h-3],[r*.68,-h-3],[r,-h+17],[r*.49,-h+9],[r*.35,-h+15],[0,-h+4]],snow);
  quarter(c,0,-h+37,r*.59,lavender);
  for(let j=0;j<4;j++){
    const y=-h+66+9*j;
    if(y<-23)box(c,-r*.55,y,r*(j%2?.79:1.04),3,'#696a74');
  }
  rocky(c,-r-6,-23,2*r+12,23,11,schist,h);c.restore();
}
function lancet(c,x,r,h) {
  c.save();c.translate(x,-h);
  for(const s of [-1,1]) {
    const a=s*r;
    arcLine(c,a,0,a,-r*.73,0,-r*1.43,'#494c5d',19);
    arcLine(c,a,0,a,-r*.73,0,-r*1.43,'#99a5a4',13);
    arcLine(c,a,0,a,-r*.73,0,-r*1.43,snow,4);
    rocky(c,a-9,0,18,h,10,schist,31+s);
    bands(c,a-12,-6,25,[[4,snow],[5,'#949895'],[3,'#425461']]);
  }
  c.restore();
}
function roseWindow(c,x,y,r) {
  oval(c,x,y,r,r,'#60819b','#615d78',7);
  for(let j=0;j<8;j++){
    const a=TAU*j/8;
    oval(c,x+Math.cos(a)*r*.55,y+Math.sin(a)*r*.55,r*.24,r*.23,j%2?'#9ea2cd':'#88d5d5',snow,2);
  }
  oval(c,x,y,r*.36,r*.36,lavender,snow,2);
  quarter(c,x,y,r*.28,light);
}
function shrine(c,w) {
  pineTree(c,-125,-14,149,true);pineTree(c,126,-6,173,true);
  for(let i=0;i<4;i++){
    const a=w*.43-i*17;
    rocky(c,-a,-14-i*11,2*a,16,8,schist,17+i);
    box(c,-a,-14-i*11,2*a,3,snow);
  }
  c.save();c.translate(0,-38);
  lancet(c,0,52,84);roseWindow(c,0,-106,30);
  for(const s of [-1,1]){
    coldStone(c,s*91,s>0?87:104,24);
    flowerbed(c,s*101,2,70,19,51+s);
  }
  coldStone(c,0,73,29);c.restore();
  flowerbed(c,-87,-4,136,35,147);
  flowerbed(c,87,-2,121,32,175);
  for(let j=-1;j<2;j++){
    box(c,j*11-3,-26+Math.abs(j)*8,6,16,snow);
    oval(c,j*11,-29+Math.abs(j)*8,3,5,gold);
  }
}
function slateRoof(c,w,h) {
  for(let j=0;j<8;j++) {
    const r=w*(.12+j*.055),y=-h-55+7*j;
    box(c,-r,y,2*r,10,'#404052');box(c,-r,y+1,2*r,5,'#687691');
    for(let i=-r+3;i<r-6;i+=9)box(c,i,y,5,5,'#748ca5');
    if(j===0||j===7)box(c,-r,y-1,2*r,4,snow);
  }
}
function northPiece(c,b) {
  const {w,id}=b;
  if(id==='pass'){
    for(const s of [-1,1]){
      coldStone(c,s*46,64,9);
      lozenge(c,s*46,-51,9,b.opened?moon:gold);
    }
    if(!b.opened){
      for(let j=-2;j<=2;j++)plank(c,j*15-6,-43,12,43,timber,bark,rawhide);
      shape(c,[[-36,-33],[36,-11]],wood,7);quarter(c,0,-22,14,light);
    }
    return;
  }
  baseShadow(c,w);
  if(id==='memorial')return shrine(c,w);
  if(id==='arch'){
    lancet(c,0,w*.32,73);
    for(const s of [-1,1]){
      coldStone(c,s*56,94,15);flowerbed(c,s*43,-1,65,21,113+s);
    }
    roseWindow(c,0,-105,21);
  }else if(id==='bells'){
    for(const s of [-1,1])coldStone(c,s*37,142,13);
    slateRoof(c,115,137);box(c,-2,-137,4,36,bark);
    shape(c,[[-26,-59],[-14,-89],[-6,-106],[8,-106],[15,-91],[27,-59]],'#ae7937');
    box(c,-27,-62,54,5,gold);
    oval(c,0,-54,5,6,'#7f582c');
    flowerbed(c,0,0,91,22,631);
  }else if(['hut','mill'].includes(id)){
    const h=id==='mill'?115:82;
    rocky(c,-w*.4,-h,w*.8,h,12,schist,581);
    for(let j=-2;j<=2;j++)box(c,w*j*.186-3,-h,7,h,bark);
    for(const s of [-1,1]){
      plank(c,w*s*.26-10,-65,22,27,'#f9b555',bark,light);
      box(c,w*s*.26,-62,3,21,bark);box(c,w*s*.26-8,-51,18,3,bark);
    }
    plank(c,-15,-46,30,46,timber,bark,wood);
    box(c,5,-29,5,5,gold);
    rocky(c,w*.18,-h-69,17,53,8,schist,w);
    slateRoof(c,w,h);
    flowerbed(c,-w*.23,-1,w*.38,14,71);
  }else if(id==='pines'||id==='copse'){
    for(let j=-1;j<=1;j++)pineTree(c,w*j*.33,0,j?104:157,true);
    flowerbed(c,0,-1,w*.71,24,w);
  }else if(id==='moss'||id==='violets'){
    for(let j=-1;j<2;j++)stone(c,w*j*.26,-6,j?31:59);
    flowerbed(c,0,-4,w,51,id==='moss'?161:49);
  }else if(id==='bench'){
    for(const s of [-1,1])plank(c,s*51-8,-52,16,52,timber,bark,wood);
    for(let j=0;j<3;j++)plank(c,-74,-74+j*16,148,15,timber,bark,rawhide);
    box(c,-74,-75,148,5,snow);
    flowerbed(c,35,0,69,32,52);
  }else{
    coldStone(c,0,id==='marker'?126:93,w*.28);
    flowerbed(c,0,-2,w*.87,29,b.x);
  }
}
function northFloor(c,w,h,l){
  floor(c,w,h,'#80a697','#86a953');
  const rnd=noise(681);
  misty(c,w,h,46,['#dcde8c63','#26646491','#829bc95b'],179);
  debris(c,w,h,432,['#58815a4e','#bcc3819a'],4200);
  for(let j=0;j<680;j++){
    const x=rnd()*w,y=rnd()*h;
    for(let k=0;k<4;k++){
      const u=x+rnd()*47,v=y+rnd()*25;
      box(c,u,v,2,6,'#50784a');petals(c,u,v,2+1.5*rnd(),[lilac,snow,'#7b84f1','#bedaff'][k]);
    }
  }
  for(const b of l.landmarks){
    if(b.id==='summit'){
      box(c,37,-FOOT,995,114,vertical(c,0,90,'#83adc7','#dddaca'));
      for(let j=0;j<28;j++){
        const x=75+j*34,y=rnd()*74-29;
        shape(c,[[x-78,89],[x,y],[x+94,89]],'#62869d');
        shape(c,[[x-40,y+49],[x,y],[x+32,y+38],[x+5,y+25],[x-8,y+46],[x-19,y+36]],snow);
      }
    } else if(b.id==='pool'){
      oval(c,b.x,b.y,b.w*.51,b.h*.49,'#4e8daf',snow,4);
      for(let j=0;j<17;j++)box(c,b.x+Math.sin(j)*54,b.y+Math.cos(8*j)*32,13,2,'#b3e4eb');
    }
  }
  borders(c,l.paths,[[16,'#4a764d'],[10,'#b8c070'],[4,'#7e725e'],[-3,'#cab597'],[-19,'#d3c8a9']]);
  spans(c,l.paths,(g,id,len,width)=>{
    for(let j=5;j<len-12;j+=13){
      const y=(rnd()-.5)*(width-26);
      oval(g,j,y,6,3,j%3?'#af906f88':'#e9dfc2');
      if(['flowers','statue','rise'].includes(id)&&j%39===5)for(const s of [-1,1])petals(g,j,s*(width/2-3),5,s===1?lilac:snow);
    }
  });
  for(const [x,y,r] of [[820,760,64],[306,820,34],[953,547,39],[1439,812,38]]){
    c.save();c.translate(x,y);c.scale(1,.74);roseWindow(c,0,0,r);c.restore();
  }
}
function northMotion(c,b,t) {
  if(b.id==='mill'){
    c.save();c.translate(0,-109);c.rotate(t*.35);
    for(let j=0;j<4;j++){
      box(c,-12,-67,17,47,snow);box(c,3,-73,5,74,timber);
      for(let i=0;i<6;i++)box(c,-14,-65+i*8,21,3,wood);
      c.rotate(TAU/4);
    }
    oval(c,0,0,9,9,lavender,snow,2);c.restore();
  }else if(b.id==='memorial'){
    fade(c,0,-22,27+3*Math.sin(t*5),'#ffb32da8');
    for(let i=0;i<7;i++)sunburst(c,117*Math.sin(i+t*.53),-35-(35*i+t*11)%105,4,snow);
  }
}
function northAir(c,d,l,t) {
  for(let j=0;j<73;j++){
    const x=(j*439+t*37)%d.worldW,y=(j*216+t*12)%d.worldH;
    oval(c,x,y+7*Math.sin(t*1.6+j),3,2,j%2?'#dce4ff':'#bcb6fb');
  }
}
export default {
  Predators:{
    plan:preserve,ground:groundPlane(preserveFloor),
    prop:painter(preservePiece,['sky','tar','pool'],preserveMotion),air:weather(preserveAir),
    brief:'Trois astres émergent entre les totems de la réserve. Les chevrons de terre rouge mènent du carrefour aux trophées. Longer la mare de goudron pour gagner la rive ou contourner les défenses par les feux de l’enclos à l’est.',
    sprites:{
      blind:'Affût des chasseurs. Superposer des palmes vert olive en trois étages de lames étroites. Troncs sombres obliques et feuilles sèches au pied.',
      rack:'Portique des trophées. Sur deux perches évasées, une traverse de bois noirci porte cinq fragments d’os ivoire percés et suspendus en arc.',
      suns:'Totems du camp. Encadrer trois disques célestes striés de cuivre, d’or et de turquoise par des mâts à losanges rouges couronnés de défenses. Relier les mâts par une guirlande de pendeloques.',
      pyre:'Feu de la chasse. Flammes très effilées de jaune à vermillon au-dessus d’une vasque sombre surélevée. Deux petits mâts ornés d’ivoire retiennent le foyer.',
      snare:'Piège à cadran. Répartir douze éclats d’os autour d’un cercle de laiton patiné, avec un motif rouge en étoile au centre.',
      relay:'Refuge du guetteur. Haute ouverture en pointe entre deux défenses courbes. Couvrir les perches obliques d’une peau brune aux bords déchiquetés.',
      cage:'Séchoir de l’enclos. Portique resserré à montants inclinés vers l’extérieur et petites plaques d’os suspendues à un linteau couleur rouille.',
      pass:'Verrou de l’enclos. Croiser deux défenses sur la barre de bronze entre les montants à marques dorées. Dégager l’axe et éclairer les marques en cyan une fois ouvert.',
      spine:'Haie de défenses. Cinq pointes d’ivoire courbes émergeant d’une touffe de fougères sombres. Ombrer la base en brun cuivré.',
      fringe:'Clôture des chasseurs. Espacer cinq grandes dents de teinte crème sur un long soubassement sombre bordé de frondes vert olive.',
      shelter:'Abri des pistes basses. Toile de cuir roux tirée en pointe, entrée très sombre et deux arcs d’ivoire fixés aux montants par des liens de cuivre.',
      veil:'Rideau de jungle. Courber les tiges vers la piste puis étager des éventails de palmes vertes nervurées de jaune, très denses au sommet.',
      kiln:'Brasier de la ronde. Petit foyer de pierre noire sur socle large, langues de feu orangées et montants rayés couronnés de cornes.'
    }
  },
  Prey:{
    plan:prairie,ground:groundPlane(prairieFloor),
    prop:painter(plainsPiece,['creek','ford']),air:weather(prairieAir),
    brief:'Dans les Grandes Plaines de 1719, de larges empreintes dans la boue se séparent au pied des tipis. La piste suit les herbes blondes jusqu’au gué. Du côté de la lisière calcinée, une passe entre les silex et les arbres brûlés coupe le lacet.',
    sprites:{
      flint:'Éclats de silex. Dresser des lames irrégulières de roche gris bleuté. Éclairer les cassures supérieures et garder les facettes basses presque noires.',
      pass:'Passe de la lisière. Lier deux perches en croix entre des piquets de bois et de cuir. Retirer la croix et déployer deux rubans vert menthe à l’ouverture.',
      fork:'Fourches calcinées. Deux arbres tombant en sens opposés, branches cassées sans feuilles, écorce noire et herbes sèches à la base.',
      firewood:'Réserve du camp. Quatre rondins empilés à coupes de bois blond du côté droit. Cercler le bois brun avec des liens étroits.',
      camp:'Camp des Plaines. Trois tipis de peau fauve aux perches apparentes. Donner de la hauteur à la tente centrale. Ouvrir les pans au sud et peindre les bords de bandes ardoise et terre rouge.',
      char:'Bois fumant. Deux troncs noirs éclatés aux silhouettes anguleuses, branches courtes en fourche et fines volutes de cendre pâle.',
      hide:'Peau tendue. Étaler une grande peau ocre irrégulière sur un cadre de perches brunes. Bien séparer les liens de la fourrure.',
      grass:'Grandes herbes du gué. Serrer des bouquets de feuilles pointues jaune paille et blond clair autour de hautes tiges à graines rousses.',
      stone:'Pierres de la rive. Groupe bas de silex ardoise, arêtes obliques claires et plans d’ombre bleu nuit. Laisser le centre légèrement plus haut.',
      brush:'Joncs des traces. Brins dorés en éventail avec épis allongés couleur brique sur des tiges fines, larges ombres ocre sous les touffes.',
      dry:'Séchoir de la prairie. Deux fourches de bois portent une barre horizontale. Suspendre cinq bandes de viande rouge brun avec une fine tranche de lumière.',
      stump:'Arbres de la piste basse. Troncs carbonisés et branches dénudées en zigzag derrière les touffes sèches. Noir brun sur paille dorée.',
      tips:'Épis du vent. Petite gerbe de longues feuilles en pointes décalées, avec tiges de couleur miel et quelques accents roux au sommet.'
    }
  },
  'Predator: Badlands':{
    plan:genna,ground:groundPlane(gennaFloor),
    prop:painter(gennaPiece,['haze','salt','pit'],gennaMotion),air:weather(gennaAir),
    brief:'Sur Genna, les lianes traversent la coque du vaisseau de recherche. Les pistes d’ocre rayonnent entre les crêtes rouges et les plantes carnivores. Suivre les fils du terminal pour traverser le barrage au sud du bassin de sel.',
    sprites:{
      stack:'Aiguilles de Genna. Cinq éclats de roche ferrugineuse découpés en hautes lames obliques. Strier les faces éclairées de bandes orangées.',
      claw:'Griffes de la crête. Deux plantes sur tiges turquoise rayées de noir. Ouvrir les lèvres carmin autour de crochets jaunes et de deux cœurs cyan.',
      hull:'Épave de recherche. Coque blanche en biais, cassure noire au toit et verrière fumée. Placer un réacteur à gauche et tendre des lianes vertes entre les deux plantes à crochets.',
      coil:'Réacteur arraché. Rotor à douze pales d’acier bleui sur panneau strié. Placer les repères jaunes sur la jante et les reflets turquoise sur les pales.',
      orchid:'Orchidées du ravin. Deux corolles dentées magenta de hauteurs différentes avec orbes luminescents bleus, feuilles en lames à leur pied.',
      drive:'Bloc de propulsion. Turbine circulaire dans son carter gris. Enrouler des lianes devant les pales et dresser une fleur carnivore sur le côté.',
      needle:'Gorges des aiguilles. Deux mâchoires végétales rouge vif étagées sur des tiges sarcelle à chevrons. Éclairer les épines en jaune pâle.',
      tent:'Bivouac de recherche. Dôme de toile orange asymétrique sur assise sombre. Séparer les pans par des arêtes nettes et foncer l’entrée.',
      wind:'Collecteur du vent. Petite hélice grise à graduations d’or et pales bleues sur trois montants noir bleuté marqués d’une bande rouille.',
      cable:'Terminal de la faille. Borne anthracite sur socle bicolore. Laisser pendre un faisceau de fils orange et turquoise en boucle sur la façade.',
      pass:'Barrière du terminal. Deux barres orange croisées à médaillon central noir et or. Rétracter les barres et passer les voyants latéraux au cyan à l’ouverture.',
      cage:'Grille du barrage. Panneau de métal sombre à fines ouvertures verticales, pied renforcé par une bande blanche sur un socle de bronze.',
      spine:'Crête du gouffre. Longue rangée de lames de roche rouge décalées, pointes facettées et veines parallèles orange sur les flancs.'
    }
  },
  Crysis:{
    plan:bay,ground:groundPlane(bayFloor),
    prop:painter(bayPiece,['reef','surf'],bayMotion),air:weather(bayAir),
    brief:'À Lingshan, les pontons de bois forment une fourche au-dessus de l’eau turquoise. Les deux branches rejoignent les plages du poste radio. À l’ouest, le quai de grutage permet de passer entre les îlots ou de remonter par la plage extérieure.',
    sprites:{
      outcrop:'Rocher aux palmes. Deux cocotiers de tailles inégales penchés sur des blocs de granit. Découper les palmes en longues franges vertes.',
      dish:'Antenne du lagon. Parabole gris perle inclinée sur trois haubans, capteur rouge et caisse kaki sur un petit ponton sur pilotis.',
      hangar:'Poste de la baie. Bâtiment militaire en tôle kaki nervurée, verrière en bandeau, escalier de débarquement et caisse rouille. Élever un mât à parabole et feu rouge face au palmier.',
      relay:'Relais de plage. Préfabriqué olive sur pilotis avec deux vitres bleu pétrole et deux antennes dissymétriques dont une à voyant rouge.',
      bird:'Palmier du récif. Tronc segmenté couleur sable sur rocher sombre, noix brunes et couronne étalée de longues palmes échancrées.',
      jetty:'Grue de la passe. Petit portique ocre à rayures obliques noires. Laisser tomber le câble et son anneau à droite de la plateforme.',
      hold:'Fret de la passe. Deux conteneurs en tôle striée rouge et vert sur un ponton étroit, étiquettes crème et ombres sous le plancher.',
      pass:'Contrôle du quai. Lisse noire rayée de jaune entre deux bornes à voyant rouge. Dégager le ponton et allumer deux balises menthe à l’ouverture.',
      crane:'Portique de déchargement. Traverse jaune industrielle sur longues jambes obliques. Dessiner le palan suspendu à un fil sombre au-dessus du quai.',
      skiff:'Vedette de la passe. Coque militaire vert olive à proue anguleuse et bande foncée au ras de l’eau. Souligner le bord supérieur de lumière.',
      chutes:'Paquetages de largage. Cinq sacs ovales vert mousse et kaki en rang serré, sangles noires et aplats d’ombre sur les flancs.',
      cargo:'Conteneurs du débarcadère. Grande caisse de tôle rouille, seconde caisse verte en retrait, nervures verticales et traverses sur pilotis.',
      gunwale:'Vedette du large. Longue coque de patrouille à proue pointue et liseré roux. Détacher le bordage de la ligne d’ombre marine.',
      palms:'Cocotier de la jetée. Feuilles vert vif en arcs dentelés, tronc courbe à anneaux bruns et noix groupées sous les palmes.'
    }
  },
  Digimon:{
    plan:fileIsland,ground:groundPlane(islandFloor),
    prop:painter(dataPiece,['rainbow','disk'],dataMotion),air:weather(dataAir),
    brief:'Sur l’Île des Fichiers, les chemins couleur miel dessinent des circuits dans la clairière. Trois cabines sonnent au milieu du verger. Remonter le réseau des engrenages vers le passage numérique ou suivre les fils jusqu’au pont de bois.',
    sprites:{
      gear:'Roue de la clairière. Engrenage jaune à rayons clairs et moyeu indigo sur un châssis bleu. Isoler la roue pour sa rotation.',
      fruit:'Pommier du réseau. Tronc fauve et trois volumes ovales de feuillage vert citron. Grouper les fruits orangés sous les reflets de la couronne.',
      booths:'Cabines du verger. Trois cabines vitrées vert pomme, rouge et orange avec combinés, cordons et pavés de touches. Surélever la rouge et détacher ses ondes de sonnerie des deux arbres.',
      keypad:'Clavier géant. Neuf touches carrées orange et turquoise en grille sur écran violet foncé. Élever le boîtier bleu sur deux pieds fins.',
      post:'Cabine du relais. Petite cabine jaune vitrée, reflets blancs obliques, combiné bleu nuit suspendu et panneaux de chiffres lumineux.',
      pass:'Verrou numérique. Cinq carrés orangés sur une lisse indigo entre deux roues dentées. Escamoter la lisse et colorer les roues en turquoise à l’ouverture.',
      tree:'Pommier du relais. Petit arbre aux fruits orange rassemblés par trois dans les feuillages ronds. Tracer les contours en bleu prune.',
      screen:'Écran des fréquences. Sur deux pieds métalliques, panneau indigo affichant des colonnes lumineuses étagées en turquoise, jaune et orange.',
      garden:'Verger du sud. Feuillage volumineux en trois boules vertes sur tronc brun, petits fruits roux et éclats de lumière anis.',
      wire:'Ligne téléphonique. Trois poteaux de bois à doubles traverses ocre et embouts clairs. Tendre les fils noirs en arcs souples.',
      wave:'Roue des ondes. Couronne dentée cyan sur axe bleu marine, châssis à cinq témoins alternés orange et jaune. Séparer le disque mobile.',
      bridge:'Pont des données. Cinq poteaux bruns bordant un tablier de lattes alternées jaune et orange. Dessiner des joints indigo entre les planches.',
      bush:'Fruitiers du pont. Pommes orangées sur coussins de feuilles vert pomme, ombres émeraude à la base et tronc court couleur cannelle.'
    }
  },
  'The Forest':{
    plan:peninsula,ground:groundPlane(peninsulaFloor),
    prop:painter(peninsulaPiece,['forest','water'],peninsulaMotion),air:weather(peninsulaAir),
    brief:'Au camp de la péninsule, les traces de bottes ramènent au feu du refuge sous les pins. Passer par les débris de la carlingue ou longer la rive, puis descendre les marches vers la poterne entre les deux réserves de pieux.',
    sprites:{
      tail:'Empennage brisé. Aileron triangulaire gris pâle barré de rouge et de bleu sombre, rangée de hublots noirs au ras des herbes.',
      store:'Bûcher du refuge. Pile de bois brun serrée entre deux potelets foncés avec les coupes blondes visibles à droite et quelques herbes à la base.',
      fort:'Refuge des bois. Cabane en rondins entre deux ailes de palissade. Bâche bleue au pan droit du toit, fenêtres ambrées et feu de pierres au seuil. Pins noirs derrière les pieux.',
      pine:'Pins du sentier. Deux conifères dissymétriques à étages de branches dentelées. Faces éclairées vert sapin, intérieur presque noir.',
      scout:'Poste de guet. Plateforme sur longues perches entrecroisées avec une échelle en façade. Tendre une toile bleue sur les traverses du sommet.',
      cave:'Grotte de la péninsule. Blocs anguleux de granit gris en couronne autour d’une ouverture obscure. Éclairer les cassures supérieures.',
      raft:'Radeau du rivage. Rondins parallèles en bois brut assemblés au ras de l’eau, mât de fortune et voile découpée dans une bâche bleue.',
      jerky:'Séchoir du camp. Trépieds de bois portant une traverse longue. Suspendre des lanières de viande brun rouge de longueurs inégales.',
      box:'Bagages abandonnés. Cinq valises de hauteurs alternées, quatre bleues et une rousse. Ajouter les poignées carrées et des bandes gris clair.',
      storage:'Réserve de pieux. Longues perches de bois taillées en pointes décalées, deux traverses clouées et ligatures claires sur les joints.',
      pass:'Poterne du refuge. Six pieux pointus liés par une écharpe de bois oblique. Laisser uniquement les deux montants extérieurs quand elle s’ouvre.',
      hedge:'Palissade de la pente. Rondins courts à pointes blondes sur deux traverses sombres. Souligner les nœuds et les ligatures.',
      rock:'Rocher du sentier. Élever un pin sombre derrière des blocs de granit anguleux aux arêtes grises et aux flancs bleu nuit.'
    }
  },
  'Frieren: Beyond Journeys End':{
    plan:memorialTrail,ground:groundPlane(northFloor),
    prop:painter(northPiece,['summit','pool'],northMotion),air:weather(northAir),
    brief:'Sur le haut plateau du Nord, les fleurs du souvenir longent la route du moulin au mémorial des voyageurs. Les stèles jumelles balisent la traverse de l’ouest. Passer sous le clocher ou tourner dans les sapins pour rejoindre le col.',
    sprites:{
      hut:'Maison du plateau. Petite maçonnerie grise à joints irréguliers, toit d’ardoises bleues à corniche de neige et fenêtres chaudes à croisillons.',
      bells:'Cloche des voyageurs. Deux piliers de pierre gravée supportent une toiture d’ardoise. Suspendre une cloche de bronze au-dessus d’un massif violet.',
      memorial:'Mémorial des voyageurs. Trois stèles coiffées de neige sous une ogive à rosace lilas et turquoise. Disposer deux sapins en retrait et des cierges au milieu des fleurs bleues.',
      arch:'Ogive des prés. Arc de pierre grise en pointe à petite rosace bleue, piédroits gravés d’étoiles et bouquets de fleurs au ras du sol.',
      copse:'Bosquet du col. Petits sapins en quinconce, aiguilles bleu pétrole à reflets verts et enneigement blanc cassé à la cime.',
      pines:'Sapins des hauteurs. Étager de hautes silhouettes à branches triangulaires vert sombre. Casser les arêtes par des plaques de givre.',
      left:'Stèle occidentale. Monolithe de granit biseauté marqué d’une étoile claire sur losanges bleus. Ajouter des fleurs à tiges fines au pied.',
      pass:'Portillon des stèles. Cinq lames de bois, traverse oblique et étoile d’argent. Libérer le chemin à l’ouverture et éclairer les gemmes latérales en cyan.',
      right:'Stèle de la traverse. Dalle verticale en pierre à cœur étoilé, sommet enneigé et bouquet de fleurs lilas sur le côté éclairé.',
      bench:'Banc du voyageur. Long madrier sur deux pieds courts, assise de bois roux bordée de givre et petites fleurs bleues en contrebas.',
      violets:'Fleurs du souvenir. Tapis dense de corolles indigo, mauve et ivoire à centres pâles, tiges vertes devant des pierres basses.',
      mill:'Moulin du haut plateau. Tour maçonnée aux fenêtres d’ambre, toit d’ardoise givré et quatre ailes de toile écrue sur croisillons de bois. Séparer le rotor.',
      moss:'Pierres fleuries. Grouper les fleurs bleues et blanches à tiges courbes autour de petites pierres grises à demi cachées dans la mousse.',
      marker:'Borne du col. Haute stèle facettée coiffée de neige et gravée d’une étoile à quatre pointes. Placer un parterre de fleurs devant la base.'
    }
  }
};
