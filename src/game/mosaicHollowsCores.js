// Seven original City walks. All coordinates on the map are actor centres.
// Each road is also painted on the ground, including extensions to the outer blocks.
import { path, block, run, site } from './mosaicStreetPlans.js';
import { STREET_ROUTES } from './mosaicStreetRoutes.js';
import { MOSAIC_PERSON_FOOT_OFFSET as FOOT } from './mosaicCityRuntime.js';

const stand=(id,x,y,w,h)=>block(id,'planter',x,y,w,h);
const stock=(id,x,y,w,h)=>block(id,'stacks',x,y,w,h);
const roof=(id,x,y,w,h)=>block(id,'kiosk',x,y,w,h);
const gate=(x,y)=>block('pass','gate',x,y,116,48);

function knowby(){
  const vine=[[180,245],[291,134],[471,134],[578,241],[860,241],[981,120],[1088,120],[1219,251],[1424,251],[1584,91],[1740,245]];
  return {
    landmarks:[
      stand('elms',231,411,177,150),stock('cord',480,415,92,177),
      roof('lodge',750,436,325,145),stock('hatch',1048,456,140,106),
      stand('limb',1201,394,103,179),stock('deck',1459,393,125,124),
      stand('thorns',1693,410,158,186),stock('axle',311,649,212,97),
      stand('stump',1572,668,91,157),gate(1684,668),stock('rope',1799,668,105,154),
      stand('roots',312,920,172,111),roof('shed',647,924,206,92),
      stock('reel',1233,937,180,118),stand('black',1649,911,205,98)
    ],
    paths:[
      path('vine',64,...vine),
      path('creak',52,[180,245],[79,346],[79,496],[151,568],[488,568],[619,549],[825,549],[918,580],[1301,580],[1371,510],[1554,510],[1595,551],[1867,551],[1867,372],[1740,245]),
      path('fern',50,[471,134],[380,225],[380,568]),
      path('beam',45,[578,241],[556,298],[556,560]),
      path('latch',47,[981,120],[944,157],[944,580]),
      path('branch',53,[1424,251],[1320,355],[1320,561]),
      path('cord',54,[1584,91],[1571,527]),
      path('knock',65,[1684,551],[1684,812]),
      path('rover',73,[151,568],[96,623],[96,745],[163,812],[463,812],[662,735],[820,760],[908,848],[1265,848],[1414,812],[1740,812],[1892,812],[1892,576],[1867,551]),
      path('climb',52,[488,568],[463,812]),
      path('dip',57,[619,549],[703,633],[703,741]),
      path('split',71,[820,760],[946,634],[946,580]),
      path('creek',52,[1301,580],[1301,733],[1414,812]),
      path('under',60,[163,812],[128,847],[128,1002],[166,1040],[1861,1040],[1892,1009],[1892,812]),
      path('elm',56,[463,812],[463,1040]),
      path('slate',50,[820,760],[820,1040]),
      path('skid',47,[1010,848],[1084,922],[1084,1040]),
      path('end',63,[1414,812],[1466,864],[1466,1040])
    ],
    flow:run(...STREET_ROUTES['Evil Dead'].slice(3),vine[1],vine[3],vine[5],vine[7],vine[9]),
    sites:[site('A',180,245,'Ormes tordus','Bent elms'),site('B',1740,812,'Pont de cordes','Rope bridge')]
  };
}

function downpour(){
  const ridge=[[180,245],[355,245],[463,137],[699,137],[788,226],[925,226],[1073,78],[1274,78],[1384,188],[1546,188],[1642,284],[1740,245]];
  return {
    landmarks:[
      stock('tank',213,453,156,129),stand('birch',478,414,191,157),
      stand('fir',688,428,116,173),roof('porch',956,436,323,144),
      stock('well',1194,431,97,131),stand('copse',1440,426,149,150),
      roof('shelter',1704,450,184,146),stand('tree',177,655,94,121),
      gate(291,640),stock('gas',401,655,89,121),stock('truck',1642,682,208,135),
      stand('wood',409,910,243,92),stock('logs',691,933,117,128),
      roof('sticks',1212,933,184,96),stand('border',1607,922,245,87)
    ],
    paths:[
      path('line',56,...ridge),
      path('mist',55,[180,245],[63,362],[63,556],[462,556],[568,610],[946,610],[1011,545],[1511,545],[1547,581],[1778,581],[1862,497],[1862,367],[1740,245]),
      path('dam',67,[355,245],[336,264],[336,556]),
      path('slope',46,[699,137],[596,240],[596,610]),
      path('crown',41,[788,226],[770,244],[770,610]),
      path('arch',59,[1274,78],[1308,112],[1308,545]),
      path('ladder',51,[1546,188],[1561,203],[1561,581]),
      path('beam',65,[291,556],[291,807]),
      path('bank',84,[63,556],[63,807],[295,807],[527,739],[820,760],[1022,743],[1113,834],[1505,834],[1740,812],[1844,708],[1844,515]),
      path('runoff',71,[462,556],[508,602],[508,744]),
      path('puddle',53,[770,610],[734,646],[734,754]),
      path('slip',84,[946,610],[1022,686],[1022,743]),
      path('drop',62,[1308,545],[1439,676],[1439,834]),
      path('levee',57,[63,807],[63,925],[178,1040],[1804,1040],[1844,1000],[1844,708]),
      path('tree',64,[295,807],[228,874],[228,1040]),
      path('return',75,[820,760],[871,811],[871,1040]),
      path('look',58,[1113,834],[1033,914],[1033,1040]),
      path('ridge',54,[1439,834],[1404,869],[1404,1040])
    ],
    flow:run(...STREET_ROUTES['Evil Dead (2013)'].slice(3),ridge[1],ridge[3],ridge[5],ridge[7],ridge[9]),
    sites:[site('A',180,245,'Bassin des pluies','Rain basin'),site('B',1740,812,'Lisière inondée','Flooded woodland')]
  };
}

function camp(){
  const shore=[[180,245],[267,158],[535,158],[661,284],[885,284],[995,174],[1135,174],[1196,235],[1396,235],[1499,132],[1627,132],[1740,245]];
  return {
    landmarks:[
      roof('office',207,415,154,141),stand('reed',412,402,72,159),
      gate(517,402),stock('oars',624,408,79,148),
      roof('twins',909,441,362,140),stand('lakepine',1180,412,132,191),
      roof('mess',1435,419,158,150),roof('tent',1688,409,154,154),
      stock('canoe',307,660,207,129),stock('life',1613,633,131,123),
      roof('lookout',323,919,131,110),stock('swim',587,916,186,101),
      stock('boat',1217,930,232,114),stand('pine',1654,906,191,102)
    ],
    paths:[
      path('shore',65,...shore),
      path('flag',65,[180,245],[63,362],[63,548],[705,548],[773,616],[1170,616],[1246,540],[1808,540],[1860,488],[1860,365],[1740,245]),
      path('cup',57,[267,158],[328,219],[328,548]),
      path('key',61,[517,158],[517,548]),
      path('poles',44,[661,284],[700,323],[700,548]),
      path('needles',53,[1396,235],[1301,330],[1301,540]),
      path('bed',53,[1627,132],[1561,198],[1561,540]),
      path('lake',70,[63,548],[63,812],[564,812],[617,759],[1022,759],[1075,812],[1740,812],[1808,744],[1808,540]),
      path('steps',58,[517,548],[517,812]),
      path('board',68,[705,548],[705,759]),
      path('mast',57,[968,616],[968,759]),
      path('buoy',60,[1246,540],[1246,812]),
      path('pole',57,[1455,540],[1455,812]),
      path('night',65,[179,812],[179,1040],[1808,1040],[1808,744]),
      path('shoreline',55,[820,759],[820,1040]),
      path('sail',55,[1022,759],[1022,1040]),
      path('end',57,[1455,812],[1455,1040])
    ],
    flow:run(...STREET_ROUTES['Friday the 13th'].slice(3),shore[1],shore[3],shore[5],shore[7],shore[9]),
    sites:[site('A',180,245,'Accueil du camp','Camp office'),site('B',1740,812,'Ponton des nageurs','Swimming dock')]
  };
}

function suburb(){
  const grid=[[180,245],[339,245],[339,120],[685,120],[685,248],[1172,248],[1172,127],[1512,127],[1512,245],[1740,245]];
  return {
    landmarks:[
      roof('garage',187,410,170,176),roof('dormer',457,412,141,178),
      stand('maple',605,438,101,161),roof('gables',909,441,326,132),
      stand('orange',1095,434,45,158),stock('boxes',1225,445,43,123),
      roof('blue',1406,431,137,156),stand('hedge',1702,426,193,166),
      stock('wagon',242,659,182,118),stand('lamp',1624,670,78,160),
      stand('front',309,921,188,115),stock('bike',597,929,152,94),
      stand('jack',1137,926,84,108),gate(1245,926),stock('picket',1389,926,154,102),
      stand('oak',1734,929,168,117)
    ],
    paths:[
      path('garden',76,...grid),
      path('fall',81,[180,245],[57,245],[57,573],[1855,573],[1855,245],[1740,245]),
      path('main',95,[57,573],[57,812],[1855,812],[1855,573]),
      path('elm',59,[339,245],[339,573]),
      path('frontage',53,[685,248],[685,573]),
      path('back',59,[1172,248],[1172,573]),
      path('alley',73,[1512,245],[1540,245],[1540,573]),
      path('cross',78,[433,573],[433,812]),
      path('drive',67,[760,573],[760,751],[926,751],[926,573]),
      path('school',74,[1245,573],[1245,812]),
      path('mall',68,[1740,573],[1740,812]),
      path('home',75,[57,812],[57,1040],[1893,1040],[1893,812],[1855,812]),
      path('shed',54,[488,812],[488,1040]),
      path('spur',63,[760,751],[760,1040]),
      path('candy',58,[1011,812],[1011,1040]),
      path('lantern',69,[1245,812],[1245,1040]),
      path('schoolyard',64,[1540,812],[1540,1040])
    ],
    flow:run(...STREET_ROUTES.Halloween.slice(3),grid[1],grid[3],grid[4],grid[6],grid[8]),
    sites:[site('A',180,245,'Coin des érables','Maple corner'),site('B',1740,812,'Rue des lanternes','Lantern street')]
  };
}

function farmland(){
  const furrow=[[180,245],[270,155],[470,155],[620,73],[817,73],[917,173],[1102,173],[1186,257],[1372,257],[1544,85],[1740,245]];
  return {
    landmarks:[
      stand('rotted',224,435,205,158),stock('stones',496,411,173,165),
      roof('farm',792,428,300,169),stock('window',1051,444,150,137),
      stand('crop',1217,409,93,191),roof('silo',1554,432,152,189),
      stand('field',1715,433,133,145),stock('grave',289,640,240,127),
      stock('tractor',1659,646,199,106),stock('stack',231,940,138,88),
      stock('pole',509,916,120,93),gate(636,916),stand('fieldgate',744,916,83,120),
      roof('barn',1234,928,284,117),stand('bare',1647,892,167,109)
    ],
    paths:[
      path('furrow',68,...furrow),
      path('dirt',62,[180,245],[64,361],[64,490],[130,556],[467,556],[564,604],[1150,604],[1283,561],[1837,561],[1874,524],[1874,379],[1740,245]),
      path('pasture',52,[470,155],[366,259],[366,556]),
      path('frame',53,[620,73],[613,604]),
      path('cellar',41,[917,173],[958,214],[958,604]),
      path('chaff',57,[1372,257],[1435,320],[1435,561]),
      path('sickle',76,[130,556],[82,604],[82,711],[183,812],[679,812],[820,760],[1156,760],[1286,815],[1740,812],[1837,715],[1837,561]),
      path('plank',62,[467,556],[467,812]),
      path('pale',52,[738,604],[670,672],[670,812]),
      path('mirror',73,[820,760],[893,687],[893,604]),
      path('tilt',49,[1150,604],[1213,667],[1213,785]),
      path('shade',62,[1435,561],[1497,623],[1497,814]),
      path('dark',64,[183,812],[76,919],[76,1040],[1837,1040],[1837,715]),
      path('rear',59,[467,812],[367,912],[367,1040]),
      path('traverse',58,[636,812],[636,1040]),
      path('whistle',51,[900,760],[900,1040]),
      path('bales',65,[1497,814],[1497,1040])
    ],
    flow:run(...STREET_ROUTES['Night of the Living Dead'].slice(3),furrow[1],furrow[3],furrow[5],furrow[7],furrow[9]),
    sites:[site('A',180,245,'Cimetière de la butte','Hilltop cemetery'),site('B',1740,812,'Cour des machines','Machinery yard')]
  };
}

function colliery(){
  const rail=[[180,245],[291,245],[444,92],[729,92],[836,199],[1099,199],[1181,117],[1574,117],[1702,245],[1740,245]];
  return {
    landmarks:[
      roof('mill',225,413,194,163),stock('crane',473,418,174,157),
      stock('heap',675,447,126,126),roof('tower',946,433,306,151),
      roof('stack',1187,393,109,225),stock('switch',1429,428,118,180),
      roof('walls',1697,438,225,171),stock('winch',195,628,110,110),
      gate(316,628),stock('hook',423,650,77,110),
      stock('wagon',1650,681,172,111),stand('thorn',191,919,180,118),
      stock('pallet',547,914,203,119),stock('bank',1216,922,225,94),
      roof('lockers',1471,918,123,122),stand('ash',1751,914,115,153)
    ],
    paths:[
      path('rail',67,...rail),
      path('tunnel',63,[180,245],[60,365],[60,552],[496,552],[564,620],[730,620],[811,539],[1110,539],[1202,631],[1485,631],[1555,561],[1864,561],[1864,369],[1740,245]),
      path('cable',46,[444,92],[352,184],[352,552]),
      path('railhead',44,[729,92],[765,128],[765,585]),
      path('ladle',58,[1181,117],[1306,242],[1306,631]),
      path('furnace',62,[1574,117],[1534,157],[1534,582]),
      path('wheel',64,[316,552],[316,812]),
      path('bend',75,[60,552],[60,812],[512,812],[580,744],[898,744],[970,816],[1740,812],[1864,688],[1864,561]),
      path('dust',60,[496,552],[496,812]),
      path('lift',70,[811,539],[811,744]),
      path('ore',55,[1110,539],[991,658],[991,816]),
      path('drift',62,[1306,631],[1382,707],[1382,813]),
      path('track',71,[60,812],[60,1040],[1864,1040],[1864,688]),
      path('smith',63,[353,812],[353,1040]),
      path('slag',52,[730,744],[730,1040]),
      path('coach',61,[1030,816],[1030,1040]),
      path('log',49,[1382,813],[1367,828],[1367,1040]),
      path('swing',57,[1632,812],[1632,1040])
    ],
    flow:run(...STREET_ROUTES['Dead by Daylight'].slice(3),rail[1],rail[3],rail[5],rail[7],rail[8]),
    sites:[site('A',180,245,'Forge du puits','Pit foundry'),site('B',1740,812,'Voie de garage','Siding')]
  };
}

function ranch(){
  const heat=[[180,245],[283,142],[553,142],[659,248],[770,248],[926,92],[1147,92],[1297,242],[1426,242],[1557,111],[1740,245]];
  return {
    landmarks:[
      roof('gas',235,428,226,172),stand('cactus',471,434,105,154),
      stock('pump',639,411,122,203),roof('hall',950,433,346,146),
      stock('post',1218,451,87,123),stock('bed',1380,420,82,169),
      gate(1487,420),stand('horns',1599,420,95,162),
      stand('spike',1750,429,84,124),stock('van',299,657,271,112),
      stock('wreck',1647,678,228,124),stock('mill',215,928,134,119),
      stand('barrel',606,922,140,95),stock('tank',1224,922,224,98),
      stand('hay',1512,905,157,92),stand('desert',1772,911,127,99)
    ],
    paths:[
      path('sun',63,...heat),
      path('bend',67,[180,245],[68,357],[68,559],[444,559],[524,591],[1153,591],[1249,550],[1866,550],[1866,371],[1740,245]),
      path('spoke',50,[283,142],[384,243],[384,559]),
      path('blade',45,[553,142],[553,591]),
      path('shale',54,[770,248],[739,279],[739,591]),
      path('side',56,[1297,242],[1297,550]),
      path('cattle',61,[1487,181],[1487,550]),
      path('wire',51,[1740,245],[1683,302],[1683,550]),
      path('highway',89,[68,559],[68,812],[1866,812],[1866,550]),
      path('hitch',59,[524,591],[524,812]),
      path('lane',87,[1006,591],[820,760],[820,812]),
      path('curve',60,[739,591],[739,679],[820,760]),
      path('heat',68,[1297,550],[1420,673],[1420,812]),
      path('range',68,[68,812],[68,1040],[1866,1040],[1866,812]),
      path('dry',53,[524,812],[409,927],[409,1040]),
      path('well',70,[820,812],[820,1040]),
      path('ravine',53,[1420,812],[1380,852],[1380,1040]),
      path('prickle',48,[1651,812],[1651,1040])
    ],
    flow:run(...STREET_ROUTES['The Texas Chain Saw Massacre'].slice(3),heat[1],heat[3],heat[5],heat[7],heat[9]),
    sites:[site('A',180,245,'Station du couchant','Sunset station'),site('B',1740,812,'Bord de la nationale','Highway verge')]
  };
}

// Original two-pixel scenery. Cache only the static silhouettes. Draw rain,
// rotating blades and lights separately so a frozen clock gives a still scene.
const ink='#161825',cream='#ffe0a2',fire='#ff9341',rust='#943e26',teal='#74eac5';
const rad=Math.PI*2;
const R=Math.round;
function seeded(seed){
  let n=seed;
  return ()=>{n=Math.imul(n,1664525)+1013904223>>>0;return n/4294967296;};
}
function box(c,x,y,w,h,tint){
  c.fillStyle=tint;c.fillRect(R(x),R(y),R(w),R(h));
}
function shape(c,tint,...coords){
  c.beginPath();c.moveTo(coords[0],coords[1]);
  for(let i=2;i<coords.length;i+=2)c.lineTo(coords[i],coords[i+1]);
  c.closePath();c.fillStyle=tint;c.fill();
}
function line(c,tint,w,...coords){
  c.beginPath();c.moveTo(coords[0],coords[1]);
  for(let i=2;i<coords.length;i+=2)c.lineTo(coords[i],coords[i+1]);
  c.strokeStyle=tint;c.lineWidth=w;c.stroke();
}
function oval(c,x,y,w,h,tint){
  c.beginPath();c.ellipse(x,y,w,h,0,0,rad);c.fillStyle=tint;c.fill();
}
function panel(c,x,y,w,h,tint,edge=ink,lit){
  box(c,x,y,w,h,edge);box(c,x+2,y+2,w-4,h-4,tint);
  if(lit)box(c,x+2,y+2,w-4,2,lit);
}
function vertical(c,y,h,a,b){
  const g=c.createLinearGradient(0,y,0,y+h);g.addColorStop(0,a);g.addColorStop(1,b);return g;
}
function aura(c,x,y,r,tint){
  const g=c.createRadialGradient(x,y,0,x,y,r);
  g.addColorStop(0,tint);g.addColorStop(1,tint.slice(0,7)+'00');box(c,x-r,y-r,r*2,r*2,g);
}
function local(c,x,y,w,h,draw){
  c.save();c.translate(x,y);c.scale(w,h);draw();c.restore();
}
// Keep tall landmarks visible in full on the 1060 × 660 arrival view.
// Vertical scale applies equally to animated lights and the static surface.
const elevation={porch:.91,twins:.89,gables:.94,farm:.91,tower:.89,stack:.9,hall:.89,pump:.94};
function district(plan,floor,paint,atmosphere,action,brief,sprites){
  const surfaces=new WeakMap();
  return {
    plan,brief,sprites,
    ground(c,d,l){
      c.save();c.translate(0,FOOT);floor(c,d.worldW,d.worldH,l.paths);c.restore();
    },
    air(c,d,l,time=0,{reducedMotion}={}){
      c.save();c.translate(0,FOOT);atmosphere(c,d.worldW,d.worldH,reducedMotion?0:time);c.restore();
    },
    prop(c,d,b,time=0,{player,reducedMotion}={}){
      c.save();
      c.translate(b.x,b.y+b.h*.5+FOOT);
      c.scale(1,elevation[b.id]||1);
      if(player&&player.y<b.y&&player.y>b.y-235&&Math.abs(player.x-b.x)<b.w*.5+25)c.globalAlpha*=.32;
      const doc=c.canvas?.ownerDocument;
      if(doc?.createElement){
        if(!surfaces.has(c))surfaces.set(c,new Map());
        const sheet=surfaces.get(c),key=b.opened?b.id+'-open':b.id;
        let tile=sheet.get(key);
        if(!tile){
          tile=doc.createElement('canvas');
          tile.width=2*Math.ceil(b.w/4+29);tile.height=176;
          const g=tile.getContext('2d');
          g.translate(tile.width*.5,158);g.scale(.5,.5);
          paint(g,b);sheet.set(key,tile);
        }
        c.imageSmoothingEnabled=false;
        c.drawImage(tile,-tile.width,-316,tile.width*2,tile.height*2);
      }else paint(c,b);
      action(c,b,reducedMotion?0:time);
      c.restore();
    }
  };
}

function mineral(c,w,h,seed,colors){
  const r=seeded(seed);
  box(c,0,-80,w,h+90,vertical(c,0,h,colors[0],colors[1]));
  for(let i=0;i<130;i++){
    const x=r()*w,y=r()*h;
    oval(c,x,y,r()*110+29,r()*53+22,colors[i%2+2]);
  }
  for(let i=0;i<2100;i++){
    const x=r()*w,y=r()*h;
    box(c,x,y,4+r()*17,2+r()*4,colors[i%2+2]);
    box(c,x+10,y-4,r()*8,3,colors[4]);
  }
  return r;
}
function lanes(c,paths,outlines,inside){
  c.save();c.lineJoin='round';c.lineCap='round';
  for(const [extra,tint] of outlines)for(const {points,width} of paths)line(c,tint,width+extra,...points.flat());
  c.lineCap='butt';
  for(const {points,width,id} of paths){
    for(let i=1;i<points.length;i++){
      const [x,y]=points[i-1],[u,v]=points[i],len=Math.hypot(u-x,v-y);
      c.save();c.translate(x,y);c.rotate(Math.atan2(v-y,u-x));inside(c,len,width,id);c.restore();
    }
  }
  c.restore();
}
function gravel(c,len,w,r,tint,n=8){
  for(let i=4;i<len;i+=n)box(c,i,r()*(w-8)-w/2+4,2+r()*8,2+r()*2,tint);
}
function plankway(c,len,w,wood,light,nail){
  for(let x=0;x<len;x+=14){
    box(c,x,-w/2,Math.min(12,len-x),w,wood);box(c,x,-w/2,2,w,light);
    box(c,x+5,-w/2+6,3,3,nail);box(c,x+5,w/2-9,3,3,nail);
  }
}
function flakes(c,w,h,t,dx,dy,colors,count=92){
  for(let i=0;i<count;i++){
    const x=(i*427+t*dx)%w,y=(i*857+t*dy)%h;
    box(c,x,y,3+i%4,2+i%3,colors[i%colors.length]);
  }
}
function shade(c,w,h=13){oval(c,0,-5,w*.55,h,'#0309146b');oval(c,0,-3,w*.44,h*.65,'#03091467');}
function tuft(c,x,y,w,h,a,b){
  for(let i=-4;i<=4;i++)shape(c,i%2?a:b,x-4,y,x+w*i/8,y-h*(1-.12*Math.abs(i))-(i%3)*3,x+4,y);
}
function pine(c,x,y,h,base,shade,tip){
  local(c,x,y,h/152,h/152,()=>{
    panel(c,-6,-64,12,64,'#47342d');
    for(let i=0;i<5;i++){
      const t=-83-i*17,w=45-i*8;
      shape(c,base,0,t,-w,t+60,-w+13,t+54,-w+8,t+61,0,t+54,w-6,t+60,w-14,t+52,w,t+58);
      shape(c,shade,0,t,-w,t+58,-w+24,t+46,-w+17,t+49,0,t+39);
      shape(c,tip,-3,t+4,-w,t+57,-w+14,t+45,-w+10,t+46);
    }
  });
}
function fork(c,x,y,h,dark,lit,sign=1){
  local(c,x,y,h/150*sign,h/150,()=>{
    shape(c,dark,-31,0,-10,-14,2,-54,-20,-93,-12,-144,-10,-96,14,-62,18,-87,45,-112,24,-79,19,-49,7,-17,28,-1);
    line(c,dark,5,-12,-92,-33,-110,-42,-137);
    line(c,dark,4,-3,-69,-42,-82,-56,-102);
    line(c,dark,4,22,-84,17,-122,38,-146);
    line(c,dark,4,34,-101,57,-113,61,-140);
    line(c,dark,3,-13,-125,2,-145,8,-164);
    line(c,lit,3,-23,-4,-7,-15,6,-53,-9,-79);
    line(c,lit,3,10,-19,18,-47,18,-67);
  });
}
function glass(c,x,y,w,h,tint,edge=ink,rim='#bfa77d'){
  panel(c,x-4,y-4,w+8,h+9,rim,edge);
  panel(c,x,y,w,h,tint,edge);
  box(c,x+w/2-2,y,4,h,edge);box(c,x,y+h*.45,w,4,edge);
  box(c,x-5,y+h+1,w+10,5,rim);
}
function boards(c,x,y,w,h,a,b,lineColor=ink){
  panel(c,x,y,w,h,a,lineColor);
  for(let j=6;j<h-4;j+=10){
    box(c,x+2,y+j,w-4,2,b);box(c,x+2,y+j+2,w-4,2,'#14142455');
    box(c,x+7+(j*29)%(w-24),y+j-3,10,2,'#21162464');
  }
}
function siding(c,x,y,w,h,a,b){
  panel(c,x,y,w,h,a);
  for(let i=4;i<w-3;i+=10){
    box(c,x+i,y+2,3,h-4,b);box(c,x+i+3,y+2,2,h-4,'#17111c6e');
  }
}
function steps(c,x,y,w,tint,edge){
  for(let i=0;i<4;i++)panel(c,x-w/2-i*3,y-28+i*7,w+i*6,9,tint,edge);
}
function fence(c,x,y,w,h,wood,edge,lit,spikes=true){
  for(let i=x+3;i<x+w-9;i+=14){
    const t=y-h+i%4;
    panel(c,i,t,11,y-t,wood,edge,lit);
    if(spikes)shape(c,wood,i+1,t+2,i+5,t-7,i+10,t+2);
  }
  for(const z of [.29,.77]){
    panel(c,x,y-h*z-5,w,10,wood,edge,lit);
    for(let i=x+6;i<x+w;i+=14)box(c,i,y-h*z,2,2,edge);
  }
}
function brace(c,x,y,dx,dy,w,body,edge=ink){
  line(c,edge,w+4,x,y,x+dx,y+dy);line(c,body,w,x,y,x+dx,y+dy);
  for(const k of [.1,.9])box(c,x+dx*k-2,y+dy*k-2,4,4,edge);
}
function poles(c,opened,wood,light,h){
  for(const i of [-54,54]){
    panel(c,i-7,-h,14,h,wood,ink,light);
    panel(c,i-9,-h+6,18,14,opened?teal:light);
    box(c,i-4,-h+24,2,h-30,light);
  }
}
function tire(c,x,y,r,a,b,dark=ink){
  oval(c,x,y,r,r,dark);oval(c,x,y,r*.76,r*.76,a);
  oval(c,x,y,r*.58,r*.58,dark);oval(c,x,y,r*.41,r*.41,b);
  oval(c,x,y,r*.15,r*.15,dark);
}
function drum(c,x,y,w,h,a,b,edge){
  panel(c,x-w/2,y-h,w,h,a,edge);
  box(c,x-w/2+6,y-h+3,w*.23,h-5,b);
  for(const offset of [.17,.8])panel(c,x-w/2-2,y-h*offset-5,w+4,9,b,edge);
  oval(c,x,y-h,w/2,6,edge);oval(c,x,y-h,w/2-3,4,b);
}
function post(c,x,y,h,tint,edge=ink){
  panel(c,x-5,y-h,10,h,tint,edge);panel(c,x-21,y-h+9,42,8,tint,edge);
  for(const s of [-1,1])box(c,x+s*14-3,y-h+4,6,7,edge);
}

// Knowby clearing. The porch and its chained, half-raised cellar door make
// one broken silhouette on either side of the narrow footpath.
const bog='#142626',moss='#425b37',reed='#9cad63',cedar='#744534',ash='#c88a55';
function forestFloor(c,w,h,paths){
  const r=mineral(c,w,h,312,[bog,'#30432d','#0d19265c','#67983630','#b8c75b25']);
  for(let i=0;i<355;i++)tuft(c,r()*w,r()*h,19+r()*32,8+r()*15,'#142517',moss);
  for(let i=0;i<110;i++){
    const x=r()*w,y=r()*h;
    line(c,'#17201dd4',4,x-26,y+20,x+17,y-14,x+35,y-30);
    line(c,'#17201dd4',3,x-5,y+5,x-16,y-16);
  }
  lanes(c,paths,[[17,'#08182277'],[10,moss],[7,'#162220'],[0,'#805537'],[-9,'#a8754d']],(c,len,width,id)=>{
    if(['knock','slate','under'].includes(id))plankway(c,len,width,cedar,ash,ink);
    else{
      gravel(c,len,width,r,'#5b33276a');gravel(c,len,width,r,'#efb6786f',15);
      for(let x=14;x<len;x+=47)line(c,'#512d2361',3,x,width*.5,x+6,width*.3,x+15,width*.26);
    }
  });
  for(const [x,y] of [[855,730],[901,686],[946,625],[1005,580]]){
    box(c,x-4,y-8,6,6,'#54342a');box(c,x+3,y,6,6,'#603e30');
  }
}
function deadwood(c,x,h,s=1){
  fork(c,x,-4,h,'#10151f','#57623c',s);tuft(c,x,0,66,34,moss,reed);
  line(c,'#121e17',4,x-36*s,-h*.64,x-36*s,-h*.36);
}
function porchSwing(c,x,y,width){
  for(const s of [-1,1])line(c,'#272122',3,x+s*width*.42,y-80,x+s*width*.47,y-6);
  boards(c,x-width*.5,y-32,width,24,'#814a2b',ash);panel(c,x-width*.55,y-10,width*1.1,10,cedar,ink,ash);
}
function hatch(c){
  shape(c,ink,-70,-9,-41,-54,60,-54,72,-9);
  shape(c,'#ce7534',-60,-12,-39,-47,53,-47,62,-12);
  for(let i=0;i<4;i++)box(c,-44+i*4,-21-i*7,74,4,ink);
  local(c,8,-51,1.1,1,()=>{
    c.rotate(-.08);siding(c,-45,-59,90,62,cedar,ash);
    for(const i of [-52,-13])panel(c,-48,i,96,10,'#4e4b40',ink,'#a19a77');
    oval(c,-4,-34,11,10,ink);oval(c,-4,-34,6,6,ash);
  });
  for(let i=-5;i<=5;i++){
    const x=i*10,y=-5-2*i*i;
    oval(c,x,y,8,6,ink);oval(c,x,y,5,3,'#d0b886');oval(c,x,y,3,2,ink);
  }
  panel(c,-10,-15,21,19,ash);box(c,-2,-10,5,9,ink);
}
function logRoof(c,w){
  shape(c,ink,-w,-101,-w+49,-157,w-35,-171,w,-105);
  shape(c,'#43523a',-w+6,-107,-w+50,-152,w-38,-166,w-5,-109);
  for(let i=-w+52;i<w-40;i+=11)line(c,'#162428',4,i-26,-110,i,-153-(i+w)/23);
  panel(c,-w,-111,2*w,13,cedar,ink,ash);
}
function knowbyPiece(c,{id,w,opened}){
  if(id==='pass'){
    poles(c,opened,cedar,ash,69);
    if(!opened){
      for(const s of [1,-1])brace(c,-51,-37+s*22,102,-s*44,6,'#c29e69');
      panel(c,-12,-50,24,28,'#865b3a',ink,cream);
    }
    return;
  }
  shade(c,w);
  switch(id){
    case 'lodge':
      deadwood(c,131,176,1);deadwood(c,-134,147,-1);
      panel(c,-87,-183,34,92,'#66584c');panel(c,-91,-188,42,12,'#47332f',ink,ash);
      boards(c,-137,-121,274,104,'#56362e','#916344');
      logRoof(c,151);
      glass(c,-106,-89,40,52,'#d6843f',ink,'#845332');
      glass(c,67,-89,40,52,'#292231',ink,'#895833');
      panel(c,-23,-97,46,74,'#241625',ink,ash);box(c,-14,-89,21,61,'#431f1a');
      box(c,5,-58,6,5,cream);
      for(const x of [-129,-43,36,118])panel(c,x,-104,12,89,cedar,ink,ash);
      shape(c,ink,-65,-105,-6,-180,63,-104);
      shape(c,cedar,-55,-109,-6,-168,54,-109);
      for(let i=-2;i<=2;i++)box(c,i*11-6,-154+Math.abs(i)*16,5,48-Math.abs(i)*16,'#3b2727');
      line(c,ash,5,-64,-102,-6,-174,60,-102);
      oval(c,-6,-131,10,10,ink);box(c,-7,-138,3,14,ash);
      panel(c,-145,-25,290,15,'#573732',ink,ash);
      porchSwing(c,81,-29,71);steps(c,0,1,56,'#9b6b43',ink);
      tuft(c,-133,0,74,29,moss,reed);tuft(c,137,-3,58,24,moss,reed);break;
    case 'hatch':hatch(c);break;
    case 'axle':
      shape(c,ink,-102,-12,-102,-54,-67,-61,-50,-95,33,-95,58,-62,104,-55,99,-13);
      shape(c,'#cba15b',-99,-18,-99,-51,-64,-58,-47,-91,30,-91,55,-58,100,-51,97,-18);
      shape(c,'#27393a',-55,-62,-42,-86,25,-86,45,-62);
      box(c,-8,-87,6,27,'#cba15b');box(c,-96,-39,194,4,cedar);
      tire(c,-65,-18,19,cedar,ash);tire(c,63,-18,19,cedar,ash);break;
    case 'cord':
    case 'rope':
      for(let i=0;i<6;i++)oval(c,0,-12-i*7,w*.45,11,i%2?ash:cedar);
      for(const x of [-28,28])panel(c,x-5,-92,10,92,cedar,ink,ash);
      line(c,cream,3,-26,-68,-20,-55,21,-55,26,-66);break;
    case 'deck':
    case 'reel':
      boards(c,-w*.49,-35,w*.98,35,cedar,ash);
      panel(c,-53,-103,106,72,'#59564e',ink,cream);
      for(const x of [-23,23]){
        tire(c,x,-78,19,'#947c61','#c3ae87');box(c,x-11,-48,19,5,'#feb454');
      }
      line(c,ink,2,-23,-61,23,-61);break;
    case 'shed':
      local(c,0,0,.85,.77,()=>{boards(c,-93,-118,186,109,cedar,ash);logRoof(c,111);siding(c,-28,-83,56,80,ash,cedar);});break;
    case 'stump':
      siding(c,-23,-63,46,61,cedar,'#8e6240');oval(c,0,-60,24,10,ash);oval(c,0,-60,15,7,cedar);
      brace(c,0,-65,31,-48,5,ash);shape(c,'#97a49c',13,-100,41,-116,51,-88,23,-82);break;
    case 'limb':deadwood(c,0,179);break;
    default:
      for(let i=-1;i<=1;i++)deadwood(c,i*w*.29,105+((id.length*23+i*15)%65),i===0?1:-1);
  }
}
function knowbyAir(c,w,h,t){
  flakes(c,w,h,t,9,4,['#f8cb74af','#d0ed872a','#a4fe7965'],186);
}
function knock(c,b,t){
  if(b.id==='hatch')aura(c,-4,-30,37+Math.cos(t*9)*7,'#ffb0445b');
  if(b.id==='lodge')aura(c,-85,-65,53+7*Math.sin(t*5),'#ffbc4339');
}

// A flooded channel splits the wet cabin's boardwalk in two. The gable, not
// the midpoint of the building, is aligned to the raised eastern approach.
const shale='#142537',zinc='#8aa8a6',blood='#bb2a26',rain='#4a6870';
function wetFloor(c,w,h,paths){
  const r=mineral(c,w,h,718,[shale,'#304046','#0f17265c','#39636351','#84c7c34b']);
  for(let i=0;i<130;i++){
    const x=r()*w,y=r()*h;
    oval(c,x,y,40+r()*52,8+r()*18,'#539fa946');
    box(c,x-20,y-8,43,3,'#9bcbcf77');
  }
  shape(c,'#386770',441,-40,524,-40,687,333,880,544,949,785,617,h,255,h,672,853,730,622,473,299);
  for(let i=0;i<90;i++){
    const x=850+r()*200-100,y=485+r()*256;
    box(c,x,y,13+r()*18,3,r()<.5?'#ea483441':'#a2ece83c');
  }
  for(let j=0;j<390;j++){
    const x=r()*w,y=r()*h;
    line(c,'#061b205c',6,x,y,x+13,y-25);
    tuft(c,x,y,18+r()*15,11+r()*17,'#122425','#446159');
  }
  lanes(c,paths,[[15,'#070d1980'],[5,'#16242e'],[0,'#5c6262'],[-10,'#8e8580']],(c,len,width,id)=>{
    if(['slip','beam','puddle','return','look'].includes(id)){
      plankway(c,len,width,'#545558','#929294',shale);
      for(const s of [-1,1])box(c,0,s*(width/2-5),len,3,'#252231');
    }else{
      gravel(c,len,width,r,'#33283374');
      for(let j=17;j<len;j+=61){
        const y=(r()-.5)*width*.6;
        oval(c,j,y,22,6,'#46585d97');box(c,j-10,y-4,17,2,'#96bbc5aa');
      }
    }
  });
  for(let i=0;i<90;i++){
    const x=r()*w,y=r()*h;
    box(c,x,y,36,2,'#acd5da73');
  }
}
function wetTree(c,x,y,h,s){
  local(c,x,y,s*h/150,h/150,()=>{
    shape(c,'#0e1925',-16,0,-6,-37,-11,-165,3,-151,5,-25,19,0);
    line(c,'#517077',3,-3,-22,-9,-152);
    for(let i=1;i<6;i++){
      const d=i%2?1:-1;
      line(c,'#091625',5,0,-i*20-23,24*d,-i*20-34,30*d,-i*20-57);
      line(c,'#0b2022',3,21*d,-i*20-30,20*d,-i*20-15);
    }
    tuft(c,0,0,43,21,rain,shale);
  });
}
function porchPiece(c,{id,w,opened}){
  if(id==='pass'){
    poles(c,opened,shale,blood,80);
    if(!opened){
      panel(c,-51,-53,102,21,rust,ink,'#fc5b41');
      for(let i=-49;i<=41;i+=20)line(c,'#c4c6b7',7,i,-35,i+8,-50);
      line(c,ink,4,-49,-29,0,-13,49,-29);
    }
    return;
  }
  shade(c,w);
  switch(id){
    case 'porch':
      wetTree(c,-137,-7,154,-1);wetTree(c,142,-6,139,1);
      siding(c,-131,-115,257,93,'#45504e','#6d6960');
      panel(c,-70,-164,31,87,'#443634',ink,'#936d61');
      shape(c,ink,-155,-102,-93,-154,89,-153,146,-97);
      shape(c,'#314451',-146,-108,-88,-148,78,-148,127,-102);
      for(let i=-95;i<62;i+=10)line(c,rain,3,i,-148,i-27,-109);
      panel(c,-151,-109,286,13,'#445056',shale,zinc);
      for(const x of [-111,-71,94])glass(c,x,-86,25,43,'#383642',ink,'#3f514e');
      shape(c,ink,-49,-92,-24,-162,39,-194,98,-163,126,-92);
      shape(c,'#4e4a4b',-42,-95,-20,-158,39,-188,94,-158,117,-95);
      for(let i=-18;i<97;i+=10)box(c,i,-151,4,50,'#2c2d35');
      line(c,'#869599',7,-49,-94,-24,-161,39,-191,98,-160,124,-94);
      line(c,'#3f5662',4,-49,-94,-24,-165,39,-195,98,-164,124,-94);
      glass(c,22,-153,34,41,'#251824',ink,'#79645f');
      line(c,'#a23034',4,28,-141,31,-108,29,-98);
      panel(c,8,-99,61,83,'#171520',ink,'#775154');
      panel(c,13,-95,43,77,'#64202a',ink,'#ef613d');
      for(let i=0;i<3;i++)panel(c,17,-90+i*22,34,21,'#57222c','#2b1c21');
      box(c,45,-64,5,6,cream);
      for(const x of [-126,-36,78,120])panel(c,x,-101,10,89,'#69554e',ink,'#9a6959');
      for(const x of [-133,88])fence(c,x,-23,x<0?125:45,39,'#544446',ink,'#ab8374',false);
      panel(c,-143,-27,286,13,'#482833',ink,blood);
      steps(c,36,0,67,'#6a4242',ink);
      for(const x of [-116,-109,-45,-41,-21,81,98,122])box(c,x,-98,3,14+x%11,blood);
      break;
    case 'tank':
    case 'gas':
      drum(c,-w*.16,-4,40,67,'#983222','#a84231',ink);
      drum(c,w*.18,-1,36,51,rain,zinc,shale);break;
    case 'well':
      oval(c,0,-17,45,19,shale);
      for(let i=0;i<4;i++)panel(c,-39,-21-i*12,78,14,rain,shale,zinc);
      oval(c,0,-56,40,14,zinc);oval(c,0,-56,33,10,ink);
      for(const i of [-34,34])panel(c,i-4,-126,9,65,'#534643');
      panel(c,-41,-126,82,9,'#817467');line(c,blood,3,0,-121,3,-55);break;
    case 'shelter':
    case 'sticks':
      siding(c,-w*.43,-103,w*.86,101,'#48403e','#6b5650');
      shape(c,shale,-w*.51,-90,-w*.4,-136,w*.39,-114,w*.51,-92);
      line(c,zinc,5,-w*.41,-135,w*.42,-112);
      panel(c,-30,-79,61,80,ink);brace(c,-34,-60,69,42,10,'#8b7465');
      if(id==='sticks'){
        for(let i=0;i<3;i++) {
          const y=-13-i*18;
          for(let j=0;j<3-i;j++) {
            const x=29+i*10+j*21;
            panel(c,x,y-9,24,17,'#503536',ink,'#84564a');
            oval(c,x,y,12,11,ink);oval(c,x,y,9,8,'#ce9962');
            oval(c,x+1,y,5,5,'#805444');oval(c,x+1,y,3,3,cream);
          }
        }
        brace(c,-61,-6,9,-83,5,'#936d51');
        shape(c,zinc,-64,-80,-41,-89,-35,-69,-56,-73);
      }
      break;
    case 'truck':
      shape(c,ink,-94,-12,-94,-67,-21,-67,-17,-102,32,-102,62,-65,98,-59,98,-12);
      panel(c,-92,-68,187,52,'#53483e',ink,'#907770');
      shape(c,shale,-18,-65,-13,-98,30,-98,56,-65);
      line(c,'#98a99a',5,5,-68,28,-94);
      tire(c,-59,-18,18,rain,zinc);tire(c,63,-18,18,rain,zinc);box(c,83,-51,12,10,blood);break;
    case 'logs':
      for(let i=0;i<4;i++){
        panel(c,-51,-19-i*18,102,20,'#584134');oval(c,45,-9-i*18,8,8,'#977157');
      }
      break;
    default:
      for(let i=-1;i<=1;i++){
        const h=94+((i+2)*47+id.length*11)%69;
        if((i===0&&id!=='birch')||id==='wood'||id==='fir'&&i<0)pine(c,i*w*.29,-3,h,shale,'#264343','#4a6663');
        else wetTree(c,i*w*.29,-3,h,i===1?-1:1);
      }
      if(id==='birch')for(let j=0;j<5;j++)box(c,-5,-42-j*16,6,6,'#769396');
  }
}
function rainAir(c,w,h,t){
  for(let i=0;i<528;i++){
    const x=(i*1831+t*87)%w,y=(i*4393+t*(335+i%5*61))%h;
    line(c,i%5?'#a1cfdf5a':'#ea433759',i%2+1,x,y,x+6,y-25);
  }
  for(let i=0;i<23;i++){
    const x=466+(i*79)%746,y=513+(i*47)%289;
    box(c,x,y,(t*27+i*8)%34,2,'#b3c9cc94');
  }
}
function drip(c,b,t){
  if(b.id!=='porch')return;
  for(let j=0;j<13;j++)box(c,-121+j*21,-102+(j*32+t*184)%106,2,11,j%3?zinc:blood);
  aura(c,38,-69,44+Math.sin(t*5)*3,'#f5302245');
}

// The playable lanes change from sandy tracks to wooden piers downstream.
// Warm cabin lights scatter over the lake between the fingers of the pier.
const dusk='#101e36',spruce='#154945',lake='#228383',lemon='#ffc552',brick='#a24532';
function lakeFloor(c,w,h,paths){
  const r=mineral(c,w,h,381,[spruce,'#305633','#15978632','#0e252a64','#8fb95242']);
  for(let i=0;i<226;i++)pine(c,r()*w,r()*585,27+r()*54,dusk,'#23584a','#407b4a');
  const shore=[-30,448,205,578,405,592,652,510,990,524,1054,544,1263,469,1650,519,1970,395,w,455,w,h+40,-30,h+40];
  shape(c,'#ddb06c',...shore);
  local(c,0,16,1,1,()=>shape(c,'#73bc9c',...shore));
  local(c,0,22,1,1,()=>shape(c,vertical(c,501,737,lake,dusk),...shore));
  for(let i=0;i<1520;i++){
    const x=r()*w,y=614+r()*(h-614);
    box(c,x,y,4+r()*24,3,i%2?'#0c314d51':'#80cadd5c');
    if(i%5===0)box(c,x+6,y-5,13,2,'#b2ffe29c');
  }
  for(const x of [812,880,985,1031]){
    for(let i=0;i<88;i++){
      const y=r()*223;
      box(c,x-12+r()*(12+y*.13),561+y,5+r()*14,2,i%4?'#ffe15a85':'#ffb7476e');
    }
  }
  lanes(c,paths,[[14,'#0717275c'],[6,dusk],[0,'#70503b']],(c,len,width,id)=>{
    if(['shore','cup','key','poles','needles','bed'].includes(id)){
      box(c,0,-width/2,len,width,'#c29a66');gravel(c,len,width,r,'#69473c84');
    }else{
      plankway(c,len,width,'#926040','#e0ab69',dusk);
      for(let x=45;x<len-16;x+=84)for(const s of [-1,1]){
        const y=s*width*.5;
        box(c,x-5,y-7,10,14,dusk);oval(c,x,y-4,6,5,'#ecc480');
      }
    }
  });
}
function canoe(c,x,y,s,tint){
  local(c,x,y,s,s,()=>{
    shape(c,dusk,-91,-26,-55,-45,60,-45,93,-27,64,0,-64,0);
    shape(c,tint,-86,-26,-53,-41,58,-41,87,-26,61,-4,-61,-4);
    shape(c,'#331f25',-79,-26,-48,-37,48,-37,80,-26,48,-15,-46,-15);
    for(const i of [-40,24])panel(c,i,-39,15,28,'#b98349',dusk,cream);
    line(c,cream,3,-86,-23,-45,-11,48,-11,87,-23);
  });
}
function cabin(c,x,y,s,color){
  local(c,x,y,s,s,()=>{
    for(const i of [-62,-48,42,61])panel(c,i-5,-45,10,45,cedar);
    boards(c,-67,-97,134,85,color,ash);
    shape(c,dusk,-87,-86,-5,-158,83,-87);
    shape(c,color,-74,-90,-5,-146,70,-90);
    for(let i=1;i<6;i++)box(c,-i*10-6,-144+i*9,20*i,4,'#653323');
    line(c,'#452632',14,-86,-86,-5,-157,82,-86);
    line(c,lemon,4,-86,-91,-5,-162,82,-91);
    glass(c,-49,-76,39,41,lemon,dusk,cream);
    panel(c,16,-77,36,64,'#3e2d31',dusk,ash);
    box(c,21,-71,25,20,lemon);box(c,45,-43,4,5,cream);
    panel(c,-78,-17,156,10,cedar,dusk,ash);steps(c,33,1,36,ash,dusk);
    oval(c,-4,-115,15,13,cream);shape(c,spruce,-12,-108,-5,-126,4,-108);
  });
}
function buoy(c,x,y,r){
  oval(c,x,y,r,r,cream);oval(c,x,y,r*.58,r*.58,dusk);
  for(let i=0;i<4;i++)local(c,x,y,1,1,()=>{
    c.rotate(i*rad/4+.68);box(c,-r*.25,r*.53,r*.5,r*.46,'#e55132');
  });
}
function campPiece(c,{id,w,opened}){
  if(id==='pass'){
    poles(c,opened,cedar,lemon,74);
    if(!opened){
      panel(c,-51,-47,102,19,cedar,dusk,ash);
      line(c,cream,3,-50,-65,0,-44,50,-65);
      buoy(c,0,-35,25);
    }
    return;
  }
  shade(c,w);
  switch(id){
    case 'twins':
      pine(c,-161,-8,174,dusk,spruce,'#438951');pine(c,93,-5,201,dusk,spruce,'#398966');
      pine(c,161,-7,128,dusk,spruce,'#4a8753');
      cabin(c,-77,-11,1.04,brick);cabin(c,83,-17,.78,'#796144');
      line(c,dusk,3,-62,-143,3,-110,89,-113);
      for(let i=0;i<8;i++){
        const x=-60+i*20,y=Math.min(-110,-142+i*10);
        shape(c,[lemon,brick,cream][i%3],x,y,x+16,y+5,x+6,y+21);
      }
      break;
    case 'office':cabin(c,0,0,.96,'#74543a');break;
    case 'mess':cabin(c,0,0,1.02,'#984832');break;
    case 'reed':
      for(let i=-2;i<=2;i++){
        const x=i*12;
        box(c,x,-86+i%2*19,3,106,'#809451');box(c,x-2,-104+i%2*19,7,28,cedar);
      }
      tuft(c,0,0,64,57,spruce,'#8eac60');break;
    case 'oars':
      for(const i of [-1,0,1]){
        local(c,i*21,-6,1,1,()=>{
          c.rotate(i*.17);panel(c,-4,-89,8,90,ash);panel(c,-8,-118,16,46,lemon);box(c,-6,-96,12,8,brick);
        });
      }
      break;
    case 'tent':
      shape(c,dusk,-81,0,-31,-114,42,-97,80,0);
      shape(c,'#be6c2e',-73,-5,-29,-107,17,-5);
      shape(c,'#df9f49',-29,-107,40,-92,71,-5,21,-5);
      shape(c,dusk,-61,-5,-27,-73,0,-5);
      break;
    case 'canoe':canoe(c,0,-3,1,brick);break;
    case 'boat':canoe(c,0,-51,1.12,lemon);canoe(c,8,-2,1.12,brick);break;
    case 'life':
    case 'lookout':
      for(const s of [1,-1])brace(c,49*s,0,-22*s,-98,8,ash);
      for(let i=0;i<6;i++)panel(c,-31,-i*14-9,62,9,ash,dusk,cream);
      panel(c,-51,-117,102,37,brick,dusk,fire);buoy(c,0,-103,26);
      if(id==='lookout'){
        panel(c,40,-174,6,102,ash,dusk,cream);
        shape(c,dusk,43,-174,81,-162,54,-140,43,-143);
        shape(c,lemon,45,-171,76,-162,54,-143,45,-145);
        line(c,brick,5,47,-163,62,-154);
        line(c,cream,3,-47,-92,-56,-65,-43,-49,-29,-63,-28,-87);
      }
      break;
    case 'swim':
      for(const x of [-60,0,60])buoy(c,x,-26,26);break;
    default:
      for(const x of [-1,0,1])pine(c,x*w*.29,-3,161-45*Math.abs(x),dusk,spruce,'#448854');
  }
}
function lakeAir(c,w,h,t){
  for(let j=0;j<197;j++){
    const x=(j*311+16*t)%w,y=642+(j*163)%(h-642);
    box(c,x,y,17+11*Math.cos(j+t),2,'#83ecf16f');
  }
}
function light(c,b,t){
  if(b.id==='twins')aura(c,-110,-65,52+Math.sin(2*t)*6,'#ffd13c42');
}

// Haddonfield. Two one-way streets enclose a U-shaped walk. Small crooked
// lanes can be read from afar by their bright kerbs and fallen maple leaves.
const slate='#393451',lavender='#847895',stoop='#c3b6ad',maple='#de5328';
function leaf(c,x,y,size,color){
  local(c,x,y,size,size,()=>shape(c,color,-6,0,-4,-1,-5,-5,-2,-3,0,-8,2,-3,5,-5,4,-1,6,0,1,2,-1,6,-1,2));
}
function suburbanFloor(c,w,h,paths){
  const r=mineral(c,w,h,170,[slate,'#33243c','#93433724','#48284749','#fcbd6539']);
  for(let i=0;i<470;i++){
    const x=r()*w,y=r()*h;
    for(let j=0;j<13;j++)leaf(c,x+r()*79,y+r()*43,.5+r()*.62,[maple,'#c03422','#ec9638','#a34229'][j%4]);
  }
  lanes(c,paths,[[25,'#232338'],[19,'#aa9488'],[8,'#68546a'],[0,'#2c2841']],(c,len,width,id)=>{
    if(['main','fall','garden','home'].includes(id)){
      for(let x=14;x<len-9;x+=45)box(c,x,-2,23,4,'#e6b369');
      for(const s of [-1,1])box(c,0,s*(width*.5-5),len,3,'#ccc0ae');
      gravel(c,len,width,r,'#ada2a632',19);
    }else{
      box(c,0,-width*.5,len,width,'#807387');
      for(let j=10;j<len;j+=31)box(c,j,-width/2,2,width,'#493a49');
    }
    for(let i=12;i<len;i+=23)leaf(c,i,(i%3?-1:1)*width*.36,.8,[fire,rust,maple][i%3]);
  });
  for(const [x,y] of [[460,812],[682,573],[1010,812],[1245,573],[1740,812]]){
    box(c,x-23,y-38,46,76,'#2c2841');
    for(let i=0;i<6;i++)box(c,x-18,y-34+i*12,36,6,'#ebc8a9');
  }
  for(const [x,y] of [[602,495],[1080,524],[1135,892],[297,812]])aura(c,x,y,115,'#ff934f56');
}
function autumnTree(c,h){
  local(c,0,-3,h/155,h/155,()=>{
    fork(c,0,0,131,'#301d35','#85442f');
    const r=seeded(h);
    for(let i=0;i<63;i++){
      const x=r()*95-48,y=r()*60-149+Math.abs(x)*.39;
      const col=[rust,'#b33a29',maple,'#db6a26','#f99c39'][Math.floor(r()*5)];
      box(c,x,y,13,16,col);box(c,x-5,y+5,23,8,col);
      leaf(c,x+3,y+1,1.3,'#fdb645');
    }
  });
}
function pumpkin(c,x,y,r){
  local(c,x,y,r/16,r/16,()=>{
    box(c,-3,-35,7,13,'#6d683b');
    for(const i of [1,-1,0])oval(c,i*8,-15,10,15,i?maple:fire);
    for(const i of [-9,3])shape(c,cream,i,-16,i+2,-23,i+6,-16);
    line(c,ink,3,-10,-12,-6,-8,-2,-10,3,-7,11,-11);
  });
}
function victorian(c,s,body){
  local(c,0,0,s,s,()=>{
    panel(c,-97,-174,26,52,rust);
    boards(c,-126,-127,252,117,body,'#e3bfa4',slate);
    shape(c,ink,-143,-108,-109,-159,106,-159,145,-108);
    shape(c,slate,-132,-113,-106,-151,104,-151,133,-113);
    for(let i=-104;i<=95;i+=11)line(c,lavender,2,i,-146,i+13,-114);
    for(const [x,r] of [[62,50],[-45,70]]){
      shape(c,ink,x-r,-108,x,-115-r,x+r,-108);
      shape(c,body,x-r+7,-110,x,-105-r,x+r-7,-110);
      line(c,cream,6,x-r,-108,x,-114-r,x+r,-108);
      glass(c,x-11,-127-r*.32,22,22,'#ed9841',slate,stoop);
    }
    for(const x of [-107,-63,49,89]){
      glass(c,x,-82,26,42,'#e59848',ink,stoop);
      for(const side of [-9,29])panel(c,x+side,-84,7,49,slate);
    }
    panel(c,-14,-89,49,80,'#8e3724',ink,'#fd9b43');
    glass(c,-6,-82,32,31,lemon,ink,'#ae5428');
    box(c,23,-42,6,6,cream);
    panel(c,-133,-108,266,16,slate,ink,stoop);
    for(const x of [-117,-27,44,114]){
      panel(c,x-6,-96,12,76,stoop,slate,cream);
      panel(c,x-10,-98,20,10,cream,slate);
      panel(c,x-9,-34,18,16,cream,slate);
    }
    panel(c,-131,-25,262,16,lavender,ink,stoop);
    steps(c,10,0,56,stoop,slate);
    for(const x of [-105,-67,66,103])pumpkin(c,x,-16,13);
    pumpkin(c,-42,0,17);
  });
}
function streetLamp(c,h){
  panel(c,-6,-h,12,h,slate,ink,lavender);
  panel(c,-14,-26,28,26,slate,ink,lavender);
  panel(c,-14,-h-13,28,38,cream);
  box(c,-2,-h-10,4,34,slate);
  shape(c,ink,-19,-h-11,0,-h-33,19,-h-11);
  aura(c,0,-h+6,53,'#ffb54160');
}
function suburbPiece(c,{id,w,opened}){
  if(id==='pass'){
    poles(c,opened,stoop,fire,67);
    if(!opened){
      fence(c,-50,0,100,53,stoop,slate,cream);
      brace(c,-50,-6,99,-43,7,stoop,slate);pumpkin(c,2,-10,19);
    }
    return;
  }
  shade(c,w);
  switch(id){
    case 'gables':victorian(c,1,'#968c9b');break;
    case 'dormer':
      boards(c,-61,-104,122,102,'#994e44','#cb7855');
      shape(c,ink,-73,-94,-54,-148,53,-148,73,-94);
      shape(c,slate,-68,-98,-50,-144,50,-144,68,-98);
      for(let x=-44;x<49;x+=12)line(c,lavender,2,x,-142,x+9,-98);
      panel(c,-69,-104,138,10,stoop,ink,cream);
      glass(c,-49,-81,35,43,'#d39250',ink,stoop);
      panel(c,8,-86,43,82,slate,ink,stoop);glass(c,18,-77,23,22,fire,ink,stoop);
      panel(c,-22,-137,44,32,'#994e44',ink,stoop);glass(c,-10,-135,20,19,fire,ink,cream);
      shape(c,ink,-32,-132,0,-160,32,-132);
      line(c,cream,4,-32,-132,0,-158,32,-132);
      steps(c,28,2,43,stoop,ink);pumpkin(c,-41,0,18);break;
    case 'blue':
      boards(c,-63,-116,126,116,'#535887','#767493');
      shape(c,ink,-77,-103,0,-165,77,-103);
      line(c,stoop,5,-76,-108,0,-164,76,-108);
      glass(c,-14,-136,28,26,fire,ink,stoop);
      glass(c,-31,-80,70,44,'#e89640',ink,stoop);
      fence(c,-67,-1,134,41,stoop,ink,cream);pumpkin(c,39,-8,17);break;
    case 'garage':
      boards(c,-71,-97,142,95,lavender,stoop);boards(c,-54,-73,108,71,'#515273',lavender);
      shape(c,slate,-88,-90,0,-155,88,-90);line(c,stoop,7,-90,-88,0,-152,90,-88);break;
    case 'maple':autumnTree(c,173);break;
    case 'oak':autumnTree(c,193);break;
    case 'front':
    case 'hedge':
    case 'picket':
      fence(c,-w*.5,0,w,64,stoop,slate,cream);
      for(let x=-w*.33;x<w*.44;x+=48)pumpkin(c,x,0,15);break;
    case 'bike':
      for(const x of [-42,42])tire(c,x,-20,22,stoop,slate);
      line(c,fire,5,-42,-20,-6,-55,18,-20,-42,-20,-8,-55,25,-55,42,-20);
      line(c,stoop,4,25,-55,19,-68,30,-68);box(c,-21,-58,22,6,ink);break;
    case 'boxes':
      panel(c,-5,-74,10,74,stoop);panel(c,-27,-83,51,31,slate,ink,lavender);
      box(c,5,-95,5,29,maple);box(c,8,-95,12,10,maple);break;
    case 'wagon':
      panel(c,-88,-47,176,37,'#73424d',ink,fire);panel(c,-56,-76,95,35,slate,ink,stoop);
      for(const x of [-44,-3])panel(c,x,-72,34,28,'#605e74');
      tire(c,-50,-17,18,lavender,stoop);tire(c,53,-17,18,lavender,stoop);break;
    case 'jack':
      pumpkin(c,-16,-3,22);pumpkin(c,18,-1,14);break;
    default:streetLamp(c,id==='orange'?123:83);
  }
}
function autumnAir(c,w,h,t){
  for(let i=0;i<183;i++)leaf(c,(i*529+t*21+Math.sin(i+t)*17)%w,(i*337+t*43)%h,.72+i%3*.15,[fire,maple,'#edcb89'][i%3]);
}
function candles(c,b,t){
  if(b.id==='gables')for(const x of [-105,-67,66,103])aura(c,x,-30,29+5*Math.sin(t*5+x),'#ffaa443a');
}

// A monochrome patchwork. The diagonals of the ploughed field lead back to
// the pinned shutters, while the paired grey wheel marks turn at the cellar.
const black='#101014',coal='#26262a',tin='#67676b',dust='#ababaa',ivory='#eeeeeb';
function monoFloor(c,w,h,paths){
  const r=mineral(c,w,h,923,[coal,'#3b3b40','#05050779','#55555771','#96969954']);
  for(let i=0;i<206;i++){
    const x=r()*w,y=r()*h;
    for(let j=0;j<4;j++)line(c,'#90909455',3,x+j*12,y,x+j*12+63,y-81);
  }
  for(let i=0;i<361;i++){
    const x=r()*w,y=r()*h;
    tuft(c,x,y,17+r()*27,9+r()*12,'#08080a',tin);
  }
  lanes(c,paths,[[12,'#16161a85'],[3,black],[0,tin],[-11,'#89898a']],(c,len,width)=>{
    for(const s of [-1,1]){
      box(c,0,width*.27*s,len,8,'#636368b2');
      for(let i=0;i<len-3;i+=18)box(c,i,width*.27*s,4,8,'#49494db8');
    }
    gravel(c,len,width,r,'#dfdfdf7b',9);gravel(c,len,width,r,'#13131873',13);
  });
  for(let i=0;i<80;i++){
    const x=r()*w,y=r()*h;
    line(c,'#b3b3b63e',2,x,y,x+14,y+33,x+16,y+78);
  }
}
function corn(c,w){
  const r=seeded(w);
  for(let i=-w/2;i<w/2;i+=10){
    const y=-46-r()*67;
    box(c,i,y,3,-y,black);
    for(let j=y;j<0;j+=19){
      shape(c,r()>.6?dust:tin,i,j+8,i-16,j-9,i-4,j-6);
      shape(c,r()>.7?dust:coal,i,j+5,i+14,j-11,i+6,j-9);
    }
    box(c,i-2,y-14,6,16,dust);
  }
}
function pinned(c,x,y,w,h){
  glass(c,x,y,w,h,'#333339',black,dust);
  brace(c,x-4,y+12,w+11,h*.52,10,tin,black);
  brace(c,x-5,y+h-9,w+8,-h*.81,9,dust,black);
}
function farmPiece(c,{id,w,opened}){
  if(id==='pass'){
    for(const s of [-1,1]){
      panel(c,s*53-6,-72,12,72,tin,black,ivory);
      panel(c,s*53-8,-69,16,13,opened?ivory:coal,black);
    }
    if(!opened){
      for(const y of [-49,-12])brace(c,-49,y,98,0,9,dust,black);
      brace(c,-48,-11,97,-40,9,tin,black);
    }
    return;
  }
  shade(c,w);
  switch(id){
    case 'farm':
      fork(c,-118,-3,151,black,tin);
      panel(c,93,-167,26,72,tin,black);
      boards(c,-128,-115,257,107,tin,dust,black);
      shape(c,black,-130,-96,-95,-152,119,-152,147,-96);
      for(let i=-94;i<107;i+=13)line(c,coal,7,i,-144,i+17,-107);
      boards(c,-48,-145,113,139,dust,ivory,black);
      shape(c,black,-61,-138,7,-199,79,-138);
      shape(c,dust,-47,-139,8,-187,65,-139);
      line(c,ivory,4,-58,-139,7,-196,77,-139);
      for(let j=0;j<3;j++)box(c,-3,-168+j*7,21,4,black);
      panel(c,-10,-77,37,71,black,black,dust);
      for(const x of [-33,19])pinned(c,x,-132,32,40);
      pinned(c,-110,-85,41,54);pinned(c,78,-82,41,53);
      panel(c,-48,-82,112,12,tin,black,ivory);
      for(const x of [-41,46])panel(c,x,-78,9,65,ivory,black);
      brace(c,-11,-64,40,43,9,tin,black);steps(c,8,2,56,tin,black);
      tuft(c,-115,-1,62,28,coal,dust);tuft(c,106,-3,57,38,black,tin);break;
    case 'window':
      boards(c,-66,-96,132,90,tin,dust,black);
      panel(c,-71,-104,142,12,ivory,black);
      pinned(c,-47,-77,94,58);
      line(c,ivory,3,-39,-53,35,-46);
      for(let x=-48;x<=50;x+=23)tuft(c,x,0,37,19,black,tin);break;
    case 'grave':
    case 'stones':
      for(let i=-1;i<=1;i++){
        const x=i*w*.29,y=-68+Math.abs(i)*17;
        panel(c,x-16,y,32,-y,tin,black,ivory);
        box(c,x-10,y+17,20,4,black);box(c,x-2,y+9,4,31,black);
        panel(c,x-20,-9,40,10,dust,black);
        tuft(c,x-11,0,35,23,coal,dust);
      }
      break;
    case 'silo':
      panel(c,-45,-145,90,142,dust,black);
      for(let i=0;i<8;i++)box(c,-43,-133+i*16,86,5,tin);
      shape(c,black,-53,-138,-33,-173,0,-184,33,-173,53,-138);
      line(c,dust,5,-45,-143,-28,-169,-7,-177);
      for(let i=0;i<12;i++)panel(c,17,-128+i*10,20,10,tin,coal);
      break;
    case 'barn':
      siding(c,-120,-106,240,104,tin,coal);
      shape(c,black,-142,-91,-96,-155,0,-189,92,-155,142,-91);
      line(c,ivory,4,-143,-91,-96,-151,0,-184,96,-151,141,-91);
      panel(c,-49,-92,98,91,coal,black,dust);
      for(const i of [-1,1])brace(c,-44,-46+i*37,88,-i*74,9,dust,black);
      break;
    case 'tractor':
      panel(c,-61,-68,142,43,tin,black,dust);panel(c,-58,-116,60,55,coal,black,tin);
      panel(c,54,-109,10,57,black,black,dust);
      for(let i=0;i<5;i++)box(c,i*9+22,-60,5,21,coal);
      tire(c,-52,-36,38,tin,dust,black);tire(c,63,-21,23,dust,tin,black);break;
    case 'pole':
      post(c,0,0,137,tin,black);fence(c,-52,0,104,43,tin,black,dust,false);break;
    case 'stack':
      for(let i=0;i<4;i++)boards(c,-64,-18-i*17,121,20,tin,dust,black);break;
    case 'bare':
    case 'rotted':
      for(const i of [-1,1])fork(c,i*w*.22,-4,i===1?101:153,black,tin,i);
      break;
    default:corn(c,w);
  }
}
function film(c,w,h,t){
  flakes(c,w,h,Math.floor(t*9),247,184,['#c7c7c749','#05050563'],431);
}
function cell(c,b,t){
  if(b.id==='window')aura(c,-12,-53,40+Math.sin(3*t)*6,'#ffffff3c');
}

// Soot-stained siding. The double rail crosses a winding path between the
// empty skip and the boiler house. The mine frame is visible over the fog.
const iron='#1a2028',steel='#3e585e',ice='#8fb5b5',copper='#bb6235',ore='#805047';
function mineFloor(c,w,h,paths){
  const r=mineral(c,w,h,200,[iron,'#113137','#0c151994','#5488833a','#83b7b238']);
  for(let i=0;i<220;i++){
    const x=r()*w,y=r()*h,size=13+r()*18;
    shape(c,'#060e1a98',x-size,y,x-5,y-size,x+4,y-size+1,x+size,y-8,x+size-8,y+7);
    line(c,steel,2,x-size,y,x-6,y-size,x+6,y-size+2);
  }
  lanes(c,paths,[[13,'#14192191'],[7,'#102029'],[0,'#506066'],[-8,'#697879']],(c,len,width,id)=>{
    if(['rail','lift','bend','wheel','track','swing'].includes(id)){
      for(let j=0;j<len;j+=19)panel(c,j,-width*.48,11,width*.96,'#483430',iron);
      for(const s of [-1,1]){
        const y=s*width*.28;
        box(c,0,y-4,len,10,iron);box(c,0,y-4,len,4,ice);
        for(let x=3;x<len;x+=19)box(c,x,y,5,4,copper);
      }
    }else{
      gravel(c,len,width,r,'#17272b74',6);
      if(id==='tunnel')for(const s of [-1,1])for(let x=7;x<len;x+=32){
        const y=s*width*.38;
        line(c,'#25353c',5,x,y,x+13,y);line(c,'#dea044',5,x+13,y,x+24,y);
      }
    }
  });
  for(const [x,y] of [[789,536],[1156,507],[1571,729],[225,409]])aura(c,x,y,105,'#db6d3533');
}
function truss(c,x,y,w,h){
  for(const i of [0,1]){
    panel(c,x+i*w-6,y-h,12,h,steel,iron,ice);
    for(let k=0;k<h;k+=31)box(c,x+i*w-5,y-k-9,10,3,ore);
  }
  for(let i=0;i<h-24;i+=33){
    const y0=y-i,y1=y0-31;
    line(c,iron,6,x,y0,x+w,y1,x,y1,x+w,y0);
    line(c,steel,2,x,y0,x+w,y1,x,y1,x+w,y0);
  }
}
function masonry(c,x,y,w,h){
  panel(c,x,y,w,h,iron);
  for(let i=0;i<h-13;i+=10){
    const dx=i%20?10:1;
    for(let j=dx;j<w-15;j+=19){
      const color=[ore,'#663f37','#583939','#915349'][(i+j)%4];
      box(c,x+j,y+i+2,17,8,color);
      box(c,x+j,y+i+2,16,2,'#b27b5544');
    }
  }
}
function chute(c,x,y){
  local(c,x,y,1,1,()=>{
    c.rotate(-.63);siding(c,0,-13,149,27,'#594437','#3d3633');
    for(const i of [-16,14])panel(c,0,i,149,7,'#667579',iron,ice);
    line(c,iron,3,0,-27,146,-27);
    for(let x=3;x<=143;x+=28)box(c,x,-29,4,15,iron);
  });
}
function coalHeap(c,x,y,w){
  local(c,x,y,w/130,w/130,()=>{
    for(let i=0;i<4;i++)for(let j=i;j<8-i;j++){
      const x=-60+j*17,y=-i*12;
      shape(c,'#080e15',x-11,y,x-6,y-16,x+9,y-19,x+14,y-3);
      shape(c,'#354048',x-10,y-2,x-6,y-16,x+7,y-18,x-3,y-11);
    }
  });
}
function pitPiece(c,{id,w,opened}){
  if(id==='pass'){
    poles(c,opened,steel,fire,81);
    if(!opened){
      panel(c,-53,-54,106,38,'#262632',iron,ice);
      for(let j=-49;j<47;j+=19)line(c,fire,8,j,-19,j+14,-49);
      panel(c,-14,-56,28,44,steel,iron,ice);
      box(c,-8,-43,16,11,'#ff4328');
    }
    return;
  }
  shade(c,w);
  switch(id){
    case 'tower':
      truss(c,-119,-4,45,91);
      truss(c,-16,-7,79,132);
      masonry(c,29,-112,116,111);
      for(let x=46;x<133;x+=36)glass(c,x,-91,24,47,'#d6783b',iron,steel);
      panel(c,20,-109,130,13,iron,iron,ice);
      for(let i=0;i<5;i++)box(c,87,-70+i*9,55,4,iron);
      chute(c,-154,-54);
      shape(c,iron,-36,-146,89,-146,54,-91,-1,-91);
      shape(c,'#724339',-28,-143,79,-143,50,-98,5,-98);
      for(let i=0;i<4;i++)box(c,i*17-4,-135,6,36,steel);
      siding(c,-38,-184,129,54,'#465055','#667875');
      panel(c,-46,-140,146,12,'#42362e',iron,copper);
      for(let x=-28;x<76;x+=27)glass(c,x,-171,17,24,'#ed9840',iron,steel);
      shape(c,iron,-51,-178,-28,-199,65,-199,104,-178);
      line(c,ice,3,-49,-181,-24,-198,68,-198);
      for(let x=-73;x<99;x+=13)panel(c,x,-72,9,65,steel,iron,ice);
      panel(c,-92,-46,116,45,iron,iron,copper);
      coalHeap(c,-40,1,95);coalHeap(c,105,1,78);
      break;
    case 'stack':
      shape(c,iron,-44,0,-27,-192,26,-192,45,0);
      for(let i=0;i<19;i++){
        const w=39-i*.8;
        box(c,-w,-10-i*10,w*2,9,i%2?ore:'#553732');
        box(c,-w,-10-i*10,8,7,'#9b7156');box(c,5,-10-i*10,w-5,10,'#16192580');
      }
      for(const j of [16,76,122,173,191])panel(c,-41,-j,82,11,steel,iron,ice);
      coalHeap(c,-13,1,84);break;
    case 'crane':
      truss(c,-24,-2,49,135);panel(c,-74,-136,154,14,steel,iron,ice);
      line(c,iron,5,-66,-128,-51,-155,24,-155,64,-130);
      line(c,ice,3,60,-123,60,-51,53,-50,60,-35,70,-40);
      tire(c,-52,-127,18,ore,ice);break;
    case 'mill':
    case 'walls':
      masonry(c,-w*.45,-106,w*.9,107);
      for(const j of [-1,0,1])glass(c,j*53-17,-79,33,57,j===0?fire:iron,iron,steel);
      for(let i=-5;i<5;i++)if(i%3)panel(c,i*16,-109-i%3*13,15,22,ore);
      brace(c,-60,-24,106,-67,7,steel);break;
    case 'wagon':
      coalHeap(c,0,-46,126);
      panel(c,-80,-64,160,50,steel,iron,ice);
      for(let i=-70;i<=70;i+=35)box(c,i,-62,9,47,ore);
      tire(c,-44,-13,16,ore,ice);tire(c,44,-13,16,ore,ice);break;
    case 'pallet':
      for(let x=-w*.42;x<w*.4;x+=23)panel(c,x,-80,18,79,R(x)%2?ore:copper,iron,ash);
      brace(c,-86,-72,162,63,12,steel);brace(c,-86,-8,162,-66,10,ore);break;
    case 'hook':
      truss(c,-31,-2,29,116);panel(c,-39,-130,85,12,steel,iron,ice);
      line(c,iron,7,33,-119,33,-58,22,-46,13,-59);
      line(c,ice,3,32,-119,32,-59,22,-48,14,-58);break;
    case 'lockers':
      for(const x of [-55,1]){
        siding(c,x,-98,54,97,'#812f2c','#a84c33');
        for(let i=0;i<4;i++)box(c,x+8,-89+i*7,37,4,iron);
        box(c,x+8,-45,6,15,ice);
      }
      break;
    case 'winch':
    case 'switch':
      panel(c,-w*.44,-78,w*.88,76,steel,iron,ice);
      tire(c,0,-43,32,ore,ice);box(c,-27,-86,54,10,copper);break;
    case 'thorn':
    case 'ash':fork(c,0,-2,124,iron,steel);coalHeap(c,0,0,w*.7);break;
    default:coalHeap(c,0,0,w);
  }
}
function fog(c,w,h,t){
  for(let i=0;i<65;i++){
    const x=(i*351+t*17)%w,y=(i*471)%h;
    oval(c,x,y,100+i%7*18,16+Math.sin(t+i)*4,'#86ada911');
  }
  flakes(c,w,h,t,16,11,['#cae5da50','#14192552'],162);
}
function pitSmoke(c,b,t){
  if(b.id==='stack'){
    for(let j=0;j<7;j++){
      const r=(t*20+j*13)%82;
      oval(c,r*.68,-194-r,9+r*.4,9+r*.2,'#0e242e4f');
    }
  }
  if(b.id==='tower')aura(c,29,-153,63+4*Math.sin(5*t),'#ff7b2244');
}

// Texas. The long two-lane road has a broken centre stripe. Its dusty fork
// follows an old cattle fence to a wind-pump and an unpainted veranda.
const sand='#f4bc6c',sun='#fff2c0',aqua='#367474',hide='#68382a',clay='#9f4b24';
function texasFloor(c,w,h,paths){
  const r=mineral(c,w,h,759,[clay,'#cc823e','#893b2233','#f19e4540','#ffcc7b61']);
  for(let i=0;i<470;i++){
    const x=r()*w,y=r()*h;
    tuft(c,x,y,15+r()*29,11+r()*12,'#8e411e','#ebb54b');
    box(c,x+16,y-2,16,3,'#9b4c29');
  }
  for(let j=0;j<175;j++){
    const x=r()*w,y=r()*h;
    line(c,'#72392240',3,x,y,x+21,y-6,x+32,y-17,x+73,y-29);
    line(c,'#7c3a2544',2,x+31,y-16,x+38,y+3);
  }
  lanes(c,paths,[[13,'#75352242'],[5,'#8c4429'],[0,'#e7a65a']],(c,len,width,id)=>{
    if(['highway','sun'].includes(id)){
      box(c,0,-width/2,len,width,'#6d564f');
      gravel(c,len,width,r,'#715a51',4);
      for(const i of [-1,1])box(c,0,i*(width*.5-7),len,4,'#ecd3a7');
      for(let x=0;x<len-16;x+=39)box(c,x,-3,20,6,'#ffd66c');
    }else{
      for(const s of [-1,1])box(c,0,s*width*.24-5,len,10,'#ffd681a3');
      gravel(c,len,width,r,'#ae632d85');gravel(c,len,width,r,'#fcd58497',15);
    }
  });
  for(const s of [-1,1])for(let i=0;i<4;i++){
    const x=935+s*39-i*22,y=655+i*19+s*39;
    line(c,'#76412a68',5,x,y,x+22,y+17);
    box(c,x-4,y-10,7,17,hide);box(c,x-4,y-12,7,5,sand);
    if(i>0)line(c,hide,2,x,y-6,x+20,y-25);
  }
}
function blades(c,x,y,r,t){
  local(c,x,y,r/57,r/57,()=>{
    c.rotate(t*.61);
    oval(c,0,0,42,42,hide);oval(c,0,0,39,39,'#c58749');
    for(let i=0;i<12;i++){
      c.rotate(rad/12);
      line(c,hide,4,0,0,0,-50);
      shape(c,hide,-4,-17,-8,-57,16,-56,6,-17);
      shape(c,i%3?sun:'#b67843',-2,-20,-6,-54,12,-53,4,-21);
      box(c,1,-41,4,18,'#cda36b');
    }
    tire(c,0,0,12,cream,clay,hide);
  });
}
function windStand(c,s){
  local(c,0,0,s,s,()=>{
    for(const i of [-1,1]){
      brace(c,i*43,-1,-i*34,-126,6,ash,hide);
      brace(c,i*29,-42,-i*48,-41,4,ash,hide);
      brace(c,i*38,-6,-i*62,-42,4,ash,hide);
    }
    panel(c,-36,-53,72,8,ash,hide);panel(c,-27,-91,54,9,ash,hide);
    panel(c,-5,-132,10,75,sand,hide);
  });
}
function dryHouse(c){
  panel(c,-109,-177,22,92,clay,hide);
  boards(c,-152,-100,302,90,'#d49558',sand,hide);
  shape(c,hide,-168,-88,-128,-155,117,-141,162,-88);
  shape(c,'#85402e',-160,-95,-126,-148,115,-136,154,-95);
  for(let i=0;i<12;i++)line(c,'#662c21',3,-117+20*i,-143+i,-149+24*i,-95);
  panel(c,-155,-97,310,11,sun,hide);
  boards(c,-88,-145,121,123,'#dca460',sun,hide);
  shape(c,hide,-102,-140,-34,-201,51,-140);
  shape(c,'#e1ac6b',-91,-141,-34,-193,38,-141);
  line(c,sun,6,-102,-140,-34,-198,47,-140);
  for(let i=0;i<4;i++)box(c,-44,-170+i*6,20,3,hide);
  for(const x of [-73,-21])glass(c,x,-132,39,43,'#313b37',hide,sun);
  for(const x of [-131,55,102])glass(c,x,-72,30,39,'#402727',hide,sun);
  panel(c,-47,-79,44,65,'#352424',hide);
  box(c,-44,-75,16,54,clay);box(c,-34,-52,5,4,sand);
  for(const i of [-142,-94,-57,10,46,87,139]){
    panel(c,i-5,-87,10,72,sun,hide);
    shape(c,cream,i-17,-85,i,-70,i+17,-85);
  }
  for(const [x,w] of [[-141,83],[13,128]])fence(c,x,-17,w,34,sand,hide,sun,false);
  panel(c,-151,-20,300,10,sand,hide,sun);steps(c,-25,0,55,sand,hide);
  tuft(c,-128,0,83,27,clay,lemon);tuft(c,126,0,85,32,clay,lemon);
}
function pear(c,x,h,s){
  local(c,x,0,s*h/91,h/91,()=>{
    for(const [x,y,a] of [[1,-19,0],[-18,-38,-.7],[9,-52,.5],[21,-76,.1],[-29,-63,-.2]]){
      local(c,x,y,1,1,()=>{
        c.rotate(a);
        oval(c,0,0,13,22,hide);oval(c,0,-1,11,19,'#807738');
        for(let i=-1;i<=1;i++)box(c,i*3,-9+i*6,3,4,'#bdad4d');
        if(y<-56)oval(c,-3,-21,5,7,'#ad3924');
      });
    }
  });
}
function bone(c){
  panel(c,-6,-107,12,106,ash,hide);
  for(const s of [-1,1])shape(c,sun,0,-68,s*30,-74,s*44,-102,s*27,-90,0,-85);
  shape(c,cream,-19,-89,20,-89,12,-66,6,-38,-8,-38,-11,-64);
  for(const s of [-1,1])oval(c,9*s,-74,5,6,hide);
  shape(c,hide,-4,-47,0,-58,4,-47);
}
function ranchPiece(c,{id,w,opened}){
  if(id==='pass'){
    poles(c,opened,hide,sand,74);
    if(!opened){
      for(const y of [-12,-38,-60])panel(c,-49,y,98,10,ash,hide,sand);
      brace(c,-48,-11,97,-45,9,ash,hide);
      oval(c,0,-38,12,11,hide);oval(c,0,-38,7,6,lemon);
    }
    return;
  }
  shade(c,w);
  switch(id){
    case 'hall':dryHouse(c);break;
    case 'mill':windStand(c,.8);break;
    case 'pump':windStand(c,1);break;
    case 'gas':
      boards(c,-94,-93,177,89,'#b67745',cream,hide);
      shape(c,aqua,-115,-80,-86,-124,76,-124,106,-80);
      panel(c,-112,-88,221,12,sun,hide);
      glass(c,-83,-69,49,39,aqua,hide,sand);
      panel(c,-18,-73,47,70,'#542c22',hide);
      for(const x of [49,86]){
        panel(c,x,-59,28,58,brick,hide);
        panel(c,x,-69,28,29,sun,hide);
        box(c,x+6,-59,16,8,hide);
      }
      break;
    case 'tank':
      drum(c,-55,-2,83,98,clay,ash,hide);
      drum(c,28,-5,83,98,aqua,zinc,hide);drum(c,76,0,43,52,rust,ash,hide);break;
    case 'bed':
    case 'post':
    case 'horns':
      fence(c,-w*.49,-3,w*.98,42,ash,hide,sand,false);
      if(id==='bed')tuft(c,0,0,82,43,clay,sand);
      else bone(c);
      break;
    case 'van':
      shape(c,hide,-125,-13,-125,-84,-113,-101,70,-101,119,-60,125,-14);
      shape(c,'#cc814c',-121,-16,-121,-81,-111,-97,69,-97,115,-60,121,-16);
      box(c,-119,-83,190,7,sun);
      for(const x of [-112,-53,8])panel(c,x,-78,51,28,aqua,hide);
      shape(c,hide,64,-50,64,-81,77,-81,109,-50);
      box(c,-121,-35,241,6,sand);
      tire(c,-81,-18,20,clay,sand,hide);tire(c,78,-18,20,clay,sand,hide);break;
    case 'wreck':
      siding(c,-97,-43,199,31,clay,hide);
      brace(c,-76,-46,102,-32,7,ash,hide);tire(c,-64,-14,18,ash,sand,hide);
      tire(c,68,-13,15,ash,sand,hide);tuft(c,-13,0,102,34,clay,lemon);break;
    case 'hay':
      for(const x of [-41,36])drum(c,x,0,69,53,'#bf782b',lemon,hide);break;
    default:
      pear(c,-w*.22,84,.8);pear(c,w*.21,111,-.97);tuft(c,0,0,w,33,clay,lemon);
  }
}
function dustAir(c,w,h,t){
  for(let i=0;i<62;i++)box(c,(i*133+t*71)%w,(i*435+Math.sin(i+t)*5)%h,15+i%4*10,3,'#fff6b934');
  flakes(c,w,h,t,68,6,['#fff3b093','#ae552690'],124);
}
function breeze(c,b,t){
  if(b.id==='pump')blades(c,0,-127,56,t);
  if(b.id==='mill')blades(c,0,-102,42,t);
}

export default {
  'Evil Dead':district(knowby,forestFloor,knowbyPiece,knowbyAir,knock,
    'Un sentier passe entre le chalet des Knowby et la trappe entrouverte. Dans la clairière, les racines remontent dans la terre ocre. La voiture marque le détour ouest et le pont de cordes traverse les souches de la rive opposée.',{
      elms:'Bosquet des ormes. Trois troncs presque noirs aux fourches tordues, racines saillantes. Faire ressortir les herbes jaune mousse au pied.',
      cord:'Touret de la clairière. Épaisses spires rousses entre deux poteaux veinés, avec une courte anse de corde blonde tendue entre les montants.',
      lodge:'Chalet des Knowby. Façade de rondins brun chaud, toiture vert sombre et pignon percé d’un œil rond. Sur la galerie, une fenêtre ambrée à gauche et une balancelle de bois à droite.',
      hatch:'Trappe de la cave. Battant de planches incliné, anneau et ferrures transversales. Chaîne aux gros maillons de cuivre, cadenas au premier plan et lumière orange entre les marches.',
      limb:'Orme de la trappe. Long tronc noueux souligné de vert gris, branches cassées en fourche et fine liane pendant au-dessus de la touffe de fougères.',
      deck:'Platine sur caisse. Deux bobines à moyeux de cuivre dans un coffret gris. Deux voyants miel au-dessus d’une caisse de bois rayée.',
      thorns:'Roncier du talus. Trois arbres décharnés enchevêtrés, contre-jour bleu noir et touches de lichen sur les racines et les pointes des herbes.',
      axle:'Berline de la clairière. Long capot jaune fané, vitre de profil vert fumé et montants dorés. Deux roues sombres à enjoliveurs de bronze.',
      stump:'Souche fendue. Billot sombre à coupe ovale blonde où se plante en biais une hache à large fer gris et manche fauve.',
      pass:'Verrou du pont. Cordes croisées entre deux poteaux avec cadenas cuivré au centre. Une fois ouvert, retirer les cordes et allumer deux témoins vert menthe.',
      rope:'Amarre du pont. Épaisse corde lovée en anneaux de cuir brun clair, deux piquets écartés et petit lien couleur crème au sommet.',
      roots:'Fourré des racines. Enchevêtrer de courtes fourches noires sur trois troncs vert sombre, lianes pendantes et herbes en éventail.',
      shed:'Remise du talus. Façade en rondins sombres, toit vert à nervures obliques. Fermer la porte de planches verticales couleur de miel.',
      reel:'Magnétophone du sentier. Grande caisse de bois supportant un appareil à deux bobines reliées par une bande sombre, touches couleur ambre.',
      black:'Bois du retour. Groupe d’ormes presque noirs de hauteurs décalées, soulignés de fines arêtes kaki avec des touffes vert clair au pied.'
    }),
  'Evil Dead (2013)':district(downpour,wetFloor,porchPiece,rainAir,drip,
    'Un ruisseau déborde devant le chalet familial. Traverser les reflets rouges par la passerelle brisée en deux coudes pour rejoindre le porche détrempé. La barrière des bidons raccourcit le trajet vers le bassin des pluies.',{
      tank:'Bidons du bassin. Deux fûts de hauteurs différentes, l’un rouge oxyde et l’autre gris bleu. Dessiner les couvercles en ellipse et la tôle cerclée.',
      birch:'Bouleaux noyés. Troncs étroits, bandes claires sur l’écorce, fourches noires et lianes fines. Détacher les pointes des herbes dans la lumière bleue.',
      fir:'Pins de la berge. Deux conifères vert pétrole aux branches en étages se détachent devant un tronc nu aux longues ramilles.',
      porch:'Porche détrempé. Planches sombres, aile basse en tôle froide et pignon haut à deux pentes brisées. Vitres sans lumière et porte rouge luminescente entre les coulures de la gouttière.',
      well:'Puits de pierre. Trois assises grises, margelle elliptique claire et ouverture noire. Une corde rouge pend au milieu de la traverse.',
      copse:'Bosquet sous la pluie. Pin aux pointes grises encadré de troncs fins bleu nuit portant des rameaux courts et des filets de mousse.',
      shelter:'Cabane de la lisière. Bardage brun humide, toiture en pente douce soulignée d’un filet de zinc et baie noire barrée d’une planche oblique.',
      tree:'Arbres de la barrière. Rapprocher troncs dénudés et aiguilles vert sombre. Reflets bleus sur les branches à contre-jour.',
      pass:'Barrage de la rive. Traverse de sécurité rouge rayée de blanc sur deux piliers, chaîne lâche en dessous. Dégager l’ouverture et colorer les voyants en cyan.',
      gas:'Réserve du portail. Deux jerricans cylindriques sur sol sombre, peinture rouge et pétrole, anneaux de renfort et arêtes mouillées.',
      truck:'Camionnette de la berge. Benne brun noir, cabine surélevée à pare-brise incliné et éclat de lumière oblique. Roues cerclées et feu rouge.',
      wood:'Sapinière du marais. Trois conifères de tailles nettement différentes. Superposer les branches en dents de scie dans des verts et bleus assourdis.',
      logs:'Bois humide. Quatre rondins empilés très serrés et assombris par la pluie. Montrer les coupes en petits disques bruns à droite.',
      sticks:'Cabanon des rondins. Large remise en planches verticales, ouverture sombre sous un toit de zinc irrégulier et planche en travers de la porte. Hache au mur à gauche et six rondins sciés en pyramide à droite.',
      border:'Derniers arbres du marais. Déployer deux troncs à branches nues autour d’un sapin bas. Dessiner de minces reflets froids sur les fûts.'
    }),
  'Friday the 13th':district(camp,lakeFloor,campPiece,lakeAir,light,
    'À Crystal Lake, les reflets des cabanes passent entre les doigts du ponton. Suivre la longue jetée des nageurs vers les canoës. Entre les roseaux et les pagaies, une barrière à bouée ouvre le chemin de sable vers l’accueil.',{
      office:'Accueil du camp. Petit chalet de bois brun à toit pointu, pignon orné d’un sapin peint et marches de bois sous une porte vitrée.',
      reed:'Roseaux de la plage. Cinq tiges décalées d’un vert doux à épis de massette roussis. Ajouter un éventail de feuilles pointues au ras du sol.',
      pass:'Barrière de plage. Fixer une bouée blanche à quartiers vermillon au milieu de la lisse de bois. Après ouverture, garder deux poteaux à témoins turquoise.',
      oars:'Pagaies du camp. Trois pagaies de bois en éventail, grandes pales jaune d’or barrées de rouge et manches couleur sable.',
      twins:'Cabanes du lac. Deux chalets sur pilotis de tailles inégales, pignons rouge et noisette et fenêtres d’or. Tendre des fanions devant les hauts sapins.',
      lakepine:'Pins de la crique. Trois conifères aux branches dentelées, silhouettes étagées du vert bouteille au bleu profond. Éclairer le bord gauche.',
      mess:'Réfectoire du camp. Chalet de rondins terre cuite, fenêtre carrée à croisillons, demi-porte vitrée et écusson crème sur le pignon.',
      tent:'Tente des bois. Grande toile jaune safran à pan triangulaire orange et entrée bleu nuit. Laisser le côté droit prendre la lumière.',
      canoe:'Canoë des moniteurs. Longue coque rouge à pointes relevées et fin liseré crème. Deux sièges de bois traversent le fond sombre.',
      life:'Chaise de sauvetage. Deux pieds écartés en bois clair et échelle à six barreaux. Attacher une bouée rouge et blanche contre le dossier.',
      lookout:'Vigie des nageurs. Haut siège sur échelle inclinée, dossier écarlate et bouée blanche rayée de rouge à hauteur des yeux. Ajouter une corde en boucle à gauche et un fanion jaune à bande rouge sur la droite.',
      swim:'Balises de baignade. Aligner trois bouées en anneaux crème sur l’eau bleue. Répartir quatre blocs vermillon autour de chaque anneau.',
      boat:'Canoës à quai. Superposer deux embarcations étroites jaune et rouge avec sièges transversaux et rebords de couleur ivoire.',
      pine:'Sous-bois du ponton. Trois pins vert sombre de hauteurs inégales avec pointes dentées et franges claires sur les branches exposées.'
    }),
  Halloween:district(suburb,suburbanFloor,suburbPiece,autumnAir,candles,
    'À Haddonfield, deux rues parallèles enserrent les allées des jardins. Les feuilles d’érable s’accumulent au bord des trottoirs. Le porche éclairé domine l’allée en U. Le portillon à la citrouille ouvre sur la rue du sud.',{
      garage:'Garage de quartier. Bardage lilas, grande porte gris violet en lames horizontales et pignon simple souligné d’un liseré crème.',
      dormer:'Maison à lucarne. Façade de bois rouge, petit fronton à fenêtre dans le toit bleu nuit, perron décalé à droite et citrouille isolée.',
      maple:'Érable du trottoir. Tronc sombre noueux, feuillage de grandes touches rouille et orange vif. Détacher quelques feuilles dorées en étoiles.',
      gables:'Porche des citrouilles. Maison à double pignon et galerie sur colonnes ivoire, fenêtres de cuivre lumineux et porte brique. Disposer cinq citrouilles sculptées le long du perron.',
      orange:'Lanterne du perron. Long fût de métal violet sur socle large, cage vitrée crème sous un chapeau pointu. Halo chaud sur le trottoir.',
      boxes:'Boîte aux lettres. Coffret en métal indigo sur un poteau clair avec témoin rouge vertical déployé sur la droite.',
      blue:'Maison des voisins. Haut pignon unique en ardoise, lucarne dorée, grande baie à croisillons et clôture blanche devant le bardage bleu.',
      hedge:'Clôture du jardin. Lattes d’ivoire pointues avec deux traverses clouées. Alignement de petites citrouilles devant les ombres mauves.',
      wagon:'Break des habitants. Longue carrosserie prune à pavillon sombre, deux vitres lavande et roues noires à disques clairs.',
      lamp:'Lampadaire de la ruelle. Socle de métal bleu, cage éclairée en deux panneaux verticaux et sommet triangulaire foncé.',
      front:'Barrière de l’avenue. Longue clôture crème à pointes et traverses gris bleu, citrouilles éclairées régulièrement espacées au pied.',
      bike:'Vélo du trottoir. Deux roues de profil, cadre triangulaire orange vif, guidon chromé incurvé et selle sombre.',
      jack:'Citrouilles du portillon. Deux courges côtelées orange et vermillon aux yeux triangulaires jaunes, bouches en zigzag et queues vertes.',
      pass:'Portillon du jardin. Piquets blancs à renfort oblique et citrouille centrale. Ouvrir en laissant les piliers pâles et leurs témoins menthe.',
      picket:'Palissade de la ruelle. Deux traverses ivoire devant un alignement de piquets clairs. Grouper les courges lumineuses sur le bas.',
      oak:'Grand arbre d’automne. Tronc brun violacé et branches noueuses sous un houppier de feuilles découpées ocre, rouille et jaune vif.'
    }),
  'Night of the Living Dead':district(farmland,monoFloor,farmPiece,film,cell,
    'Les sillons gris des champs de Pennsylvanie dirigent le regard vers la ferme barricadée. Les traces de roues se séparent devant le soupirail. La barrière du maïs relie la cour au chemin des granges, à l’écart du cimetière.',{
      rotted:'Bois mort. Deux arbres nus entrecroisés de tailles inégales. Garder les branches noires et les arêtes gris moyen.',
      stones:'Stèles du talus. Trois pierres tombales rectangulaires sur plinthes. Croix noires sur fond gris et quelques herbes blanches.',
      farm:'Ferme barricadée. Maison blanche à étage et toit noir à deux ailes. Croiser des madriers gris sur les quatre fenêtres et barrer la porte entre deux colonnes grêles.',
      window:'Soupirail de la cave. Ouverture horizontale sombre au ras des herbes, deux longues planches clouées en croix. Laisser filtrer une raie de jour blanc.',
      crop:'Maïs de la cour. Tiges noires serrées de hauteurs irrégulières. Feuilles en pointes alternées et épis presque blancs.',
      silo:'Silo du champ. Tour blanche aux anneaux gris régulièrement espacés, dôme noir nervuré et échelle métallique sur le côté droit.',
      field:'Champ de maïs. Large rideau de hampes sombres et de feuilles gris clair à contre-jour. Faire émerger les épis pâles au sommet.',
      grave:'Rangée du cimetière. Trois stèles espacées à croix noires sur socles rectangulaires avec des touffes d’herbes très claires.',
      tractor:'Tracteur de la cour. Grande roue arrière crantée par les jeux de gris, cabine noire, capot à ouïes et échappement haut.',
      stack:'Madriers de la grange. Quatre épaisses planches grises empilées avec arêtes blanchies et veinures noires sur les flancs.',
      pole:'Poteau de la barrière. Mât téléphonique gris étroit avec deux isolateurs noirs au-dessus d’une courte palissade de bois clair.',
      pass:'Barrière du maïs. Deux lisses pâles et un renfort oblique entre poteaux gris. Une fois ouverte, seuls les poteaux aux marques blanches demeurent.',
      fieldgate:'Bordure du passage. Rangée courte de maïs aux feuilles lancéolées gris argent et aux tiges noires éclaircies aux extrémités.',
      barn:'Grange de la ferme. Large toit noir à pente brisée bordé d’un trait blanc. Fermer les portes sombres par deux madriers croisés.',
      bare:'Arbres de la grange. Deux troncs noirs fourchus inclinés vers l’extérieur. Marquer les racines d’un liseré gris froid.'
    }),
  'Dead by Daylight':district(colliery,mineFloor,pitPiece,fog,pitSmoke,
    'Dans la brume du domaine MacMillan, une voie ferrée bifurque vers la tour à charbon et sa rampe de chargement. Les marques jaunes longent les ruines de brique. Le passage entre le treuil et le crochet donne sur la voie de garage.',{
      mill:'Forge abandonnée. Mur de briques sombres à trois fenêtres hautes, verre orangé au milieu et longue planche de métal en diagonale.',
      crane:'Grue du puits. Tour d’acier à treillis croisés, traverse et roue de levage à gauche. Suspendre un crochet argenté à droite.',
      heap:'Charbon de la grue. Petit tas de blocs anguleux noirs en pyramide, reflets gris bleu sur les faces tournées vers la lumière.',
      tower:'Tour à charbon. Cabine de tôle à quatre fenêtres orangées sur trémie et pylônes d’acier. Convoyeur incliné à gauche, chaudière de brique à droite et grille couverte de suie.',
      stack:'Cheminée du puits. Fût de briques rouge sombre effilé et ceinturé de fer bleui. Laisser monter les volutes de suie au-dessus des anneaux.',
      switch:'Aiguillage. Grande roue de métal rouillé à moyeu gris clair dans un bâti bleu nuit avec traverse cuivrée au sommet.',
      walls:'Ruines de brique. Mur ébréché à trois baies étroites. Croiser une poutre métallique sur les cadres sombres et éclairer la baie centrale.',
      winch:'Treuil de la galerie. Roue épaisse de fonte rouillée sur long caisson d’acier froid et bande orange en partie haute.',
      pass:'Grille minière. Traverse rayée de jaune avec boîtier de verrouillage rouge. Retirer le panneau et éclairer les bornes en turquoise à l’ouverture.',
      hook:'Palan à crochet. Bras en acier riveté sur petit pylône en treillis. Détacher une courte chaîne et un croc clair devant la brume.',
      wagon:'Wagonnet chargé. Benne rectangulaire en acier à nervures rouillées, deux petites roues cerclées et charge de charbon noir aux facettes bleues.',
      thorn:'Arbre du terril. Branches anguleuses aux reflets pétrole sur un tronc noirci. Accumuler les blocs de minerai au pied.',
      pallet:'Palette de la voie. Lattes verticales de bois roux retenues par deux planches en croix, l’une sombre et l’autre teintée de cuivre.',
      bank:'Terril de la voie basse. Large amoncellement de blocs de charbon aux faces noires et aux arêtes tranchantes bleu ardoise.',
      lockers:'Casiers du personnel. Deux portes de tôle nervurée rouge brique, fentes de ventilation en partie haute et poignées bleu pâle.',
      ash:'Arbre de la voie de garage. Ramure dénudée de couleur anthracite, fines arêtes d’acier et quelques pierres de charbon en contrebas.'
    }),
  'The Texas Chain Saw Massacre':district(ranch,texasFloor,ranchPiece,dustAir,breeze,
    'La nationale surchauffée traverse le paysage texan d’ouest en est. Une double trace dans la poussière longe les fils de clôture jusqu’à la véranda. Les pales de l’éolienne dominent le toit et la barrière à cornes donne sur les pâtures.',{
      gas:'Station de la nationale. Bâtiment de bois blond, auvent turquoise et fenêtre à croisillons. Placer deux pompes rouges à cadrans crème sur la droite.',
      cactus:'Cactus de la station. Deux groupes de raquettes vert olive inclinées en sens opposés avec quelques fruits rouge sombre sur les sommets.',
      pump:'Éolienne de la ferme. Haut pylône à croisillons couleur cuivre, rotor à douze pales de métal ivoire et rouille. Séparer la roue de la charpente.',
      hall:'Ferme de la nationale. Longue véranda blanche sur colonnes, corps à étage décentré, bardage couleur miel et toit brun rouge. Fenêtres sombres et perron entre deux balustrades.',
      post:'Piquet aux cornes. Crâne bovin blanchi par le soleil sur un poteau dominant la clôture basse. Dessiner deux orbites brunes et de longues cornes recourbées.',
      bed:'Herbes de la barrière. Touffe de feuilles sèches or et orange devant une courte clôture de lattes et deux traverses claires.',
      pass:'Barrière des pâtures. Trois lisses de bois et un renfort diagonal avec loquet de cuivre. Ouvrir en gardant deux poteaux à témoins turquoise.',
      horns:'Crâne des pâtures. Cornes ivoire largement écartées au-dessus des lattes fauves, os du museau effilé et ombres brun terre.',
      spike:'Cactus de l’accotement. Deux tiges de raquettes vertes piquées de touches jaunes et rouges derrière un faisceau de brins secs.',
      van:'Fourgon du bord de route. Caisse longue de couleur rouille, bande crème et trois vitres turquoise. Pare-brise en biais et pneus à moyeux de cuivre.',
      wreck:'Châssis abandonné. Caisse basse de métal brun rouillé sur deux roues inégales, traverse en biais et gerbe de paille au premier plan.',
      mill:'Pompe du bas-côté. Petite tour de bois croisé avec roue à douze pales. Alterner métal rouillé et toile ivoire autour du moyeu cerclé.',
      barrel:'Figuier de Barbarie. Large touffe de raquettes olive dressées, figues rouges et bande de graminées blondes à la base.',
      tank:'Cuves de la route. Deux réservoirs cylindriques de même hauteur en cuivre et turquoise. Ajouter un petit bidon roux à droite.',
      hay:'Balles des pâtures. Deux cylindres de paille ocre côte à côte avec arêtes blondes et deux cerclages couleur terre cuite.',
      desert:'Friche de la route. Raquettes épineuses aux ombres brunes, baies pourpres au sommet et gerbes de feuilles desséchées.'
    })
};
