// Seven waterfronts and transit spaces. Paths are authored in actor space.
// Their silhouettes and ground marks use the shared foot offset only when
// painting, leaving relay, atlas and mission positions independent of art.
import { path, block, run, site } from './mosaicStreetPlans.js';
import { STREET_ROUTES } from './mosaicStreetRoutes.js';
import { MOSAIC_PERSON_FOOT_OFFSET as FOOT } from './mosaicCityRuntime.js';

function quays() {
  return [site('A',1740,245,'Passerelle haute','Upper catwalk'),site('B',180,1040,'Quai de service','Service dock')];
}
function trails() {
  return [site('A',180,245,'Sentier haut','High trail'),site('B',1740,1040,'Pied des collines','Foothills')];
}

// Hillys. A gantry straddles the boatyard between the old warehouses.
// The narrow workshop lock shortcuts the long western towpath.
function hillys() {
  const wakes=[[180,245],[355,245],[458,142],[635,142],[762,269],[1101,269],
    [1233,137],[1441,137],[1549,245],[1740,245]];
  return {
    landmarks:[
      block('slip','kiosk',790,446,297,148),
      block('silo','turbine',458,406,202,198),
      block('station','kiosk',1176,442,175,126),
      block('tower','turbine',1436,417,153,162),
      block('winch','turbine',234,399,113,161),
      block('vent','stacks',813,143,134,85),
      block('quay','stacks',554,902,219,94),
      block('skiff','stacks',1237,920,276,88),
      block('pass','gate',345,656,90,44),
      block('beam','stacks',430,664,64,78),
      block('hook','turbine',243,632,86,95),
      block('stack','stacks',1687,424,109,144),
      block('reed','planter',1580,694,100,103)
    ],
    paths:[
      path('wakes',73,...wakes),
      path('tow',61,[180,245],[74,351],[74,934],[180,1040],[1740,1040],[1740,812],[1820,732],[1820,325],[1740,245]),
      path('lock',71,[355,245],[322,278],[322,533],[345,556],[345,891],[196,1040]),
      path('cradle',101,[635,142],[605,172],[605,528],[709,632],[820,632],[820,1040]),
      path('slipway',91,[1101,269],[1019,351],[1019,553],[940,632],[820,632]),
      path('vessel',57,[1549,245],[1577,273],[1577,509],[1458,628],[1458,1040]),
      path('old',81,[74,812],[356,812],[670,812],[820,758],[995,812],[1740,812]),
      path('market',66,[74,542],[345,556],[1577,556],[1820,556]),
      path('reef',51,[1577,556],[1669,648],[1669,812]),
      path('vat',56,[1316,137],[1316,556],[1129,743],[1129,812]),
      path('pallet',61,[474,556],[590,672],[590,812]),
      path('current',47,[345,735],[708,735],[820,632],[999,632],[1190,812]),
      path('bench',55,[1019,553],[1079,613],[1458,613])
    ],
    sites:quays(),flow:run(...STREET_ROUTES['Beyond Good & Evil'].slice(3),wakes[1],wakes[3],wakes[5],wakes[6],wakes[8])
  };
}

// A brass bridge over the Ankh. A much narrower bridge upstream leads
// back to the market around the octagonal tower and the east portcullis.
function ankh() {
  const meander=[[180,245],[307,118],[582,118],[695,231],[842,231],[927,146],[1143,146],
    [1274,277],[1371,277],[1532,116],[1642,116],[1740,245]];
  return {
    landmarks:[
      block('academy','kiosk',856,441,264,163),
      block('roof','stacks',503,417,225,182),
      block('theatre','kiosk',1176,445,177,142),
      block('brew','turbine',1467,432,134,165),
      block('shop','kiosk',226,402,161,142),
      block('book','stacks',736,115,148,85),
      block('pump','turbine',1737,412,120,105),
      block('hippo','stacks',685,920,114,104),
      block('crown','stacks',1108,918,114,103),
      block('boat','stacks',1346,937,169,72),
      block('pass','gate',1607,652,115,44),
      block('inn','kiosk',1497,690,96,118),
      block('abutment','stacks',1712,664,85,101)
    ],
    paths:[
      path('bend',64,...meander),
      path('market',71,[307,118],[307,245],[342,280],[342,513],[454,625],[454,788],[324,918],[324,1040]),
      path('broad',124,[810,556],[840,625],[840,1040]),
      path('west',70,[695,231],[672,254],[672,540],[760,628],[840,628]),
      path('east',62,[1143,146],[1055,234],[1055,550],[977,628],[840,628]),
      path('wall',54,[1740,245],[1863,368],[1863,689],[1740,812],[1740,1040],[180,1040],[88,948],[88,337],[180,245]),
      path('river',84,[88,805],[582,805],[789,805],[840,780],[956,812],[1740,812]),
      path('court',56,[1371,277],[1330,318],[1330,553],[1416,639],[1416,812],[1521,917],[1521,1040]),
      path('opera',66,[1642,116],[1607,319],[1607,812]),
      path('bread',68,[88,541],[355,541],[672,556],[1055,556],[1240,556],[1607,556],[1863,556]),
      path('wharf',57,[88,686],[299,686],[628,805]),
      path('ramp',49,[1055,556],[1212,713],[1212,812],[1212,1040]),
      path('dawn',57,[342,513],[527,698],[735,698],[840,780]),
      path('ale',54,[1416,742],[1283,742],[1102,812])
    ],
    sites:quays(),flow:run(...STREET_ROUTES.Discworld.slice(3),meander[1],meander[3],meander[5],meander[7],meander[9])
  };
}

function newport() {
  const rain=[[180,245],[419,245],[419,132],[697,132],[697,295],[925,295],[925,125],
    [1178,125],[1178,247],[1422,247],[1422,326],[1652,326],[1652,245],[1740,245]];
  return {
    landmarks:[
      block('stack','kiosk',792,434,226,164),
      block('arcade','kiosk',470,414,163,195),
      block('uplink','turbine',1170,429,179,164),
      block('dock','stacks',1455,445,182,124),
      block('screen','kiosk',1555,197,88,121),
      block('dish','turbine',230,415,102,155),
      block('roof','stacks',791,192,87,104),
      block('launch','stacks',599,924,309,84),
      block('vents','turbine',1188,914,204,86),
      block('pass','gate',354,657,97,51),
      block('canopy','stacks',439,644,61,97),
      block('grid','turbine',247,635,95,84),
      block('quay','kiosk',1737,429,122,142),
      block('bar','kiosk',1627,657,125,158)
    ],
    paths:[
      path('rain',62,...rain),
      path('low',55,[180,245],[109,245],[109,1040],[1740,1040],[1740,812],[1851,812],[1851,245],[1740,245]),
      path('tram',93,[109,562],[1851,562]),
      path('barge',72,[109,812],[1740,812]),
      path('fold',64,[419,245],[334,245],[334,562],[354,562],[354,812],[354,1040]),
      path('subway',69,[697,295],[612,295],[612,562],[612,741],[820,741],[820,1040]),
      path('optic',91,[925,295],[1005,295],[1005,562],[1005,812]),
      path('hub',59,[820,562],[820,741],[1005,741]),
      path('court',49,[1178,247],[1325,247],[1325,812],[1325,1040]),
      path('alley',56,[1652,326],[1611,326],[1611,562],[1515,562],[1515,812]),
      path('delta',57,[1455,812],[1455,1040]),
      path('crown',54,[1740,562],[1740,812]),
      path('canal',60,[1005,706],[1515,706]),
      path('stair',41,[354,741],[514,741],[612,643])
    ],
    sites:quays(),flow:run(...STREET_ROUTES['Ghost in the Shell'].slice(3),rain[1],rain[3],rain[5],rain[7],rain[10])
  };
}

function kauai() {
  const shore=[[180,245],[261,163],[493,127],[610,160],[721,265],[904,271],[1067,144],[1178,131],
    [1322,237],[1489,253],[1649,142],[1740,245]];
  return {
    landmarks:[
      block('lanai','kiosk',847,441,296,151),
      block('surf','stacks',488,404,196,192),
      block('palms','planter',1165,423,164,179),
      block('hut','kiosk',1469,414,171,180),
      block('garden','planter',224,404,138,131),
      block('grove','planter',790,125,132,88),
      block('shade','planter',1633,374,88,144),
      block('boards','stacks',565,925,218,87),
      block('volcanic','stacks',1251,921,284,90),
      block('pass','gate',1700,617,104,39),
      block('bouquet','planter',1601,681,87,84),
      block('post','stacks',1789,603,68,101),
      block('rock','stacks',317,891,133,73)
    ],
    paths:[
      path('shore',91,...shore),
      path('foam',101,[180,245],[79,398],[123,569],[90,818],[180,1040],[708,1040],[1278,1040],[1740,1040],[1740,812],[1868,700],[1868,373],[1740,245]),
      path('orchard',67,[493,127],[337,317],[347,555],[386,743],[559,804],[698,702]),
      path('trail',97,[610,160],[655,305],[643,541],[720,628],[820,736],[820,1040]),
      path('lookout',69,[1067,144],[1035,270],[1041,483],[980,616],[820,736]),
      path('ridge',64,[1322,237],[1312,556],[1224,717],[1096,810],[1058,1040]),
      path('gate',71,[1740,245],[1700,375],[1700,812]),
      path('tide',82,[90,818],[322,777],[556,811],[820,736],[998,805],[1465,806],[1740,812]),
      path('sun',69,[122,569],[444,548],[722,569],[950,549],[1322,556],[1608,539],[1868,521]),
      path('spray',73,[1608,539],[1507,628],[1454,816],[1510,949],[1510,1040]),
      path('wave',53,[1322,556],[1422,692],[1224,717],[1001,698],[980,616]),
      path('sand',64,[721,628],[495,663],[386,743],[245,627],[123,569]),
      path('picnic',47,[444,548],[415,759],[412,980],[427,1040])
    ],
    sites:trails(),flow:run(...STREET_ROUTES['Lilo & Stitch'].slice(3),shore[1],shore[3],shore[5],shore[7],shore[9])
  };
}

function echoes() {
  const current=[[180,245],[300,309],[434,294],[574,138],[742,132],[960,224],
    [1112,281],[1254,267],[1378,140],[1562,129],[1660,213],[1740,245]];
  return {
    landmarks:[
      block('resonator','turbine',839,443,237,151),
      block('reef','planter',541,440,187,154),
      block('rock','stacks',1174,454,224,124),
      block('grove','planter',1457,403,123,136),
      block('crystal','turbine',269,451,114,135),
      block('sponge','planter',404,94,101,70),
      block('current','stacks',1765,420,108,137),
      block('shoal','planter',666,930,188,82),
      block('shelf','stacks',1307,915,235,99),
      block('pass','gate',392,909,91,36),
      block('shell','stacks',489,906,75,89),
      block('fin','stacks',306,907,67,103),
      block('weed','planter',1634,690,114,128)
    ],
    paths:[
      path('current',84,...current),
      path('cove',71,[180,245],[101,442],[179,668],[97,920],[180,1040],[1740,1040],[1740,812],[1870,681],[1870,339],[1740,245]),
      path('school',89,[434,294],[373,391],[371,519],[453,639],[575,729],[820,728],[1045,654],[1140,556],[1463,557],[1656,412],[1660,213]),
      path('whale',97,[574,138],[683,313],[686,556],[820,728],[908,872],[854,1040]),
      path('pillar',61,[960,224],[1006,330],[1015,504],[966,618],[820,728]),
      path('grotto',57,[1656,412],[1662,542],[1850,516],[1868,447]),
      path('key',67,[179,668],[310,760],[392,818],[392,1040]),
      path('ebb',75,[128,811],[392,818],[600,804],[730,843],[953,799],[1510,812],[1740,812]),
      path('voice',83,[165,632],[453,556],[680,553],[966,618],[1251,655],[1510,812],[1510,1040]),
      path('shell',58,[300,309],[373,391],[377,591],[310,760]),
      path('drift',51,[1378,140],[1342,342],[1380,612],[1251,655],[1180,804]),
      path('float',60,[1656,542],[1514,608],[1510,812]),
      path('spire',50,[453,639],[701,605],[975,802])
    ],
    sites:trails(),flow:run(...STREET_ROUTES['Ecco the Dolphin'].slice(3),current[1],current[3],current[5],current[7],current[9])
  };
}

function inkwell() {
  const bend=[[180,245],[282,123],[392,102],[537,199],[640,225],[790,116],[1027,123],
    [1134,254],[1265,287],[1434,207],[1615,177],[1740,245]];
  return {
    landmarks:[
      block('mill','turbine',781,435,270,173),
      block('shop','kiosk',457,412,191,187),
      block('tent','kiosk',1168,438,185,158),
      block('wheel','turbine',1444,447,126,133),
      block('kettle','stacks',1741,435,118,123),
      block('reeds','planter',211,422,146,145),
      block('topiary','planter',617,126,75,73),
      block('trunk','planter',648,911,151,98),
      block('die','stacks',1182,931,214,78),
      block('pass','gate',164,629,110,43),
      block('flag','stacks',266,634,75,105),
      block('reed','planter',76,618,55,90),
      block('booth','kiosk',1598,704,97,110)
    ],
    paths:[
      path('bend',78,...bend),
      path('back',62,[180,245],[98,336],[87,492],[164,554],[164,812],[180,1040],[1740,1040],[1740,812],[1845,651],[1872,382],[1740,245]),
      path('queue',75,[537,199],[604,296],[590,530],[480,701],[365,812],[365,1040]),
      path('bridge',89,[1027,123],[974,307],[965,498],[913,625],[820,693],[820,1040]),
      path('garden',76,[1265,287],[1337,436],[1307,612],[1205,724],[1031,810],[1011,1040]),
      path('low',84,[164,812],[528,812],[652,763],[827,811],[1434,812],[1740,812]),
      path('stream',84,[164,554],[395,572],[590,553],[898,575],[1088,549],[1444,570],[1845,561]),
      path('loop',54,[180,245],[322,342],[337,595],[365,812]),
      path('high',66,[1615,177],[1584,415],[1573,562],[1461,695],[1434,812],[1434,1040]),
      path('tickets',58,[1573,562],[1713,642],[1740,812]),
      path('cane',51,[480,701],[672,646],[820,693],[1088,549]),
      path('cups',54,[1031,810],[1067,689],[1321,640],[1454,701]),
      path('isle',48,[365,812],[471,912],[471,1040])
    ],
    sites:trails(),flow:run(...STREET_ROUTES.Cuphead.slice(3),bend[1],bend[3],bend[5],bend[7],bend[9])
  };
}

function central() {
  const train=[[180,245],[262,327],[405,327],[580,152],[802,152],[927,277],
    [1111,277],[1275,113],[1483,113],[1599,229],[1740,245]];
  return {
    landmarks:[
      block('canopy','kiosk',789,434,276,178),
      block('local','stacks',482,459,218,114),
      block('express','stacks',1188,459,183,112),
      block('tree','planter',1459,431,155,134),
      block('clock','turbine',226,440,106,136),
      block('platform','stacks',1048,129,199,88),
      block('map','kiosk',366,236,108,72),
      block('palm','planter',516,925,133,81),
      block('bench','stacks',1193,922,247,89),
      block('pass','gate',1678,628,110,48),
      block('tickets','kiosk',1569,638,94,89),
      block('reader','kiosk',1784,637,74,96),
      block('bush','planter',1719,398,123,128)
    ],
    paths:[
      path('train',74,...train),
      path('esplanade',105,[180,245],[80,345],[80,940],[180,1040],[1740,1040],[1740,812],[1868,684],[1868,373],[1740,245]),
      path('express',121,[802,152],[998,348],[998,557],[820,735],[820,1040]),
      path('local',61,[580,152],[618,190],[618,527],[820,729]),
      path('spoke',82,[262,327],[325,390],[325,589],[509,773],[667,773],[820,735],[1119,812],[1740,812]),
      path('trainyard',95,[80,567],[1868,567]),
      path('kids',43,[482,567],[546,631],[671,631],[820,780],[979,621],[1188,621],[1297,730],[1297,812]),
      path('return',50,[80,812],[820,812]),
      path('ticket',70,[1599,229],[1599,454],[1678,533],[1678,812]),
      path('fast',76,[1483,113],[1339,257],[1339,498],[1437,596],[1437,812]),
      path('slow',48,[1111,277],[1171,337],[1311,337],[1339,309]),
      path('tail',55,[325,589],[325,812],[325,1040]),
      path('subway',89,[1339,498],[1232,605],[1232,812]),
      path('transfer',45,[820,735],[1062,735],[1232,567])
    ],
    sites:quays(),flow:run(...STREET_ROUTES.Zootopia.slice(3),train[1],train[3],train[5],train[7],train[9])
  };
}

const tau=2*Math.PI;
const ink='#0b1120',white='#fbfffd',gold='#ffd082',cyan='#79f9fe';
const orange='#ff7e33',red='#f44a31';

function rect(c,x,y,w,h,tint) {
  c.fillStyle=tint;c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));
}
function stroke(c,edge,width) {
  c.strokeStyle=edge;c.lineWidth=width;c.stroke();
}
function fill(c,tint,edge,width) {
  if(tint){c.fillStyle=tint;c.fill();}
  if(edge)stroke(c,edge,width);
}
function trace(c,pts) {
  c.beginPath();for(const [x,y] of pts)c.lineTo(x,y);
}
function line(c,pts,edge,width=1) {
  trace(c,pts);stroke(c,edge,width);
}
function poly(c,pts,tint,edge,width=2) {
  trace(c,pts);c.closePath();fill(c,tint,edge,width);
}
function ellipse(c,x,y,rx,ry,tint,edge,width=2,angle=0) {
  c.beginPath();c.ellipse(x,y,rx,ry,angle,0,tau);fill(c,tint,edge,width);
}
function arc(c,x,y,rx,ry,a,b,tint,width=1) {
  c.beginPath();c.ellipse(x,y,rx,ry,0,a,b);stroke(c,tint,width);
}
function bevel(c,x,y,w,h,d,tint,edge=ink,width=2) {
  const b=y+h,r=x+w;
  poly(c,[[x,y+d],[x+d,y],[r-d,y],[r,y+d],[r,b-d],[r-d,b],[x+d,b],[x,b-d]],tint,edge,width);
}
function fade(c,x,y,u,v,...tints) {
  const g=c.createLinearGradient(x,y,x+u,y+v);
  tints.forEach((v,i)=>g.addColorStop(i/(tints.length-1),v));
  return g;
}
function glow(c,x,y,r,tint) {
  const g=c.createRadialGradient(x,y,0,x,y,r);
  g.addColorStop(0,tint);g.addColorStop(1,tint.slice(0,7)+'00');
  rect(c,x-r,y-r,2*r,2*r,g);
}
function paintLight(c,x,y,w,h,tint) {
  rect(c,x-2,y-2,w+4,h+4,ink);rect(c,x,y,w,h,tint);
  rect(c,x+1,y+1,w-2,1,white);
}
function rand(seed) {
  return ()=>{
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    return seed/4294967296;
  };
}
function frame(c,draw) {
  c.save();
  c.translate(0,FOOT);
  draw();
  c.restore();
}
function roads(c,layout,layers,labels) {
  c.lineCap=c.lineJoin='round';
  for(const [tint,gap] of layers)for(const p of layout.paths)line(c,p.points,tint,p.width+gap);
  c.lineCap='butt';
  if(!labels)return;
  for(const {points,width,id} of layout.paths) {
    for(let i=1;i<points.length;i++){
      const [x,y]=points[i-1],[u,v]=points[i];
      const length=Math.hypot(u-x,v-y);
      if(length<60)continue;
      c.save();c.translate(x,y);c.rotate(Math.atan2(v-y,u-x));
      labels(length,width/2,id);
      c.restore();
    }
  }
}
function flecks(c,room,n,tints) {
  const next=rand(2679);
  for(let i=0;i<n;i++) {
    rect(c,next()*room.worldW,next()*room.worldH-FOOT,1+next()*4,1+next()*1.5,tints[i%tints.length]);
  }
}
function basin(c,x,y,rx,ry,h,face,rim,edge) {
  ellipse(c,x,y,rx,ry,face,edge,3);
  rect(c,x-rx,y-h,rx*2,h,face);
  ellipse(c,x,y-h,rx,ry,rim,edge,3);
}

function trim(c,x,y,w,h,tint) {
  rect(c,x,y,w,h,ink);
  for(let i=0;i<w-13;i+=14)poly(c,[[x+i,y+h],[x+i+6,y],[x+i+13,y],[x+i+7,y+h]],tint);
}
function row(c,x,y,w,color) {
  for(let i=4;i<w-3;i+=13) {
    rect(c,x+i,y,4,4,ink);rect(c,x+i,y,3,2,color);
  }
}
function slats(c,x,y,w,h,color) {
  bevel(c,x,y,w,h,4,ink);
  for(let j=5;j<h-4;j+=6) {
    rect(c,x+4,y+j,w-8,3,color);rect(c,x+4,y+j,w-8,1,'#d7e8ef62');
  }
}
function mirrored(c,paint) {
  for(const s of [-1,1]) {
    c.save();c.scale(s,1);paint(s);c.restore();
  }
}
function disk(c,x,y,r,tint,edge,width=2) {
  ellipse(c,x,y,r,r,tint,edge,width);
}
function rod(c,x1,y1,x2,y2,w,tint,edge) {
  const pts=[[x1,y1],[x2,y2]];
  if(edge)line(c,pts,edge,w+4);
  line(c,pts,tint,w);
}
function glint(c,x,y,r,color) {
  poly(c,[[x,y-r],[x+1,y-1],[x+r,y],[x+1,y+1],[x,y+r],[x-1,y+1],[x-r,y],[x-1,y-1]],color);
}
function waterLines(c,room,n,tints) {
  const next=rand(1235);
  for(let i=0;i<n;i++) {
    const x=next()*room.worldW,y=next()*room.worldH-FOOT;
    const w=2+next()*33;
    rect(c,x,y,w,1+i%3,tints[i%tints.length]);
    if(i%4===0)rect(c,x-4,y+4,w*.62,1,tints[0]);
  }
}
function islands(c,layout,tint,edge) {
  for(const {x,y,w,h,id} of layout.landmarks)if(!id.startsWith('outer-')) {
    ellipse(c,x,y+11,w*.61,h*.63,'#07162b57');
    ellipse(c,x,y,w*.58,h*.59,tint,edge,5);
  }
}
function drift(c,room,t,n,tint,speed) {
  for(let i=0;i<n;i++) {
    const x=(i*173+t*speed)%room.worldW,y=i*219%room.worldH;
    rect(c,x,y,9+4*Math.sin(i+t),2,tint);
    if(!(i%6))glint(c,x+4,y,5+3*Math.sin(t+i),white);
  }
}

// Hillys. Raised stone docks and timber walkways cross the green channels.
// Keep the long slanted reflections below the quay lip and the craft.
const dark='#17352f',lime='#b7f284',brass='#e5ae55',jade='#47966e';
const marine='#225763',bone='#ffe4b2',rust='#a6492e';
function canalFloor(c,room,layout) {
  frame(c,()=>{
    const next=rand(3394);
    rect(c,0,-FOOT,room.worldW,room.worldH,fade(c,0,0,room.worldW*.52,room.worldH,'#1f6855','#1a956a','#125352'));
    waterLines(c,room,5900,['#97f8ac80','#1f604f77','#e8ef9d67']);
    for(let i=0;i<60;i++) {
      const x=next()*room.worldW,y=next()*room.worldH;
      arc(c,x,y,49,11,.2,3.8,'#ceffcf8a',2);
      arc(c,x,y,59,15,2.4,5.9,'#defcb957',1);
    }
    for(const {x,y,w,h} of layout.landmarks) {
      for(let j=0;j<90;j++) {
        const d=next()*h*.9;
        rect(c,x+next()*w-w*.54+d*.26,y+h*.36+d,8+next()*41,3,j%2?'#62d6936c':'#082e3387');
      }
      bevel(c,x-w*.58,y-h*.51,w*1.16,h*1.17,14,dark,ink,4);
      bevel(c,x-w*.58,y-h*.56,w*1.16,h*1.09,14,'#738e76',bone,3);
      for(let u=x-w*.46;u<x+w*.5;u+=28)rect(c,u,y+h*.51,14,9,brass);
    }
    roads(c,layout,[[ink,23],[dark,19],['#946043',13],[bone,7],['#58443a',1],['#ad805b',-5]],(l,r,id)=>{
      for(let x=34;x<l-34;x+=24) {
        rect(c,x,7-r,2,r*2-14,'#745340');
        rect(c,x+2,7-r,1,2*r-14,'#deae78');
        for(const y of [8-r,r-8])rect(c,x+7,y,3,3,dark);
        if(id==='slipway'||id==='old'||id==='wakes') {
          rect(c,x-4,-3,8,6,'#755947');rect(c,x-2,-2,4,4,gold);
        }
      }
    });
    for(const [x,y,r] of [[820,748,107],[345,556,51],[1458,812,56]]) {
      c.save();c.translate(x,y);c.scale(1,.63);
      disk(c,0,0,r,dark,ink,5);disk(c,0,0,r*.91,marine,brass,5);
      disk(c,0,0,r*.67,jade,bone,3);
      for(let j=0;j<12;j++) {
        rect(c,-3,r*.72,6,r*.13,j%3?brass:lime);c.rotate(tau/12);
      }
      for(let j=0;j<3;j++) {
        poly(c,[[0,-r*.54],[r*.24,-r*.33],[r*.09,0],[-r*.1,0]],bone,dark,3);
        c.rotate(tau/3);
      }
      disk(c,0,0,r*.16,brass,dark,2);c.restore();
    }
    flecks(c,room,6200,['#fffac23d','#08261927']);
  });
}
function propeller(c,x,y,r,t) {
  c.save();c.translate(x,y);c.rotate(t);
  disk(c,0,0,r,dark,ink,4);
  disk(c,0,0,r*.85,ink,brass);
  for(let k=0;k<8;k++) {
    poly(c,[[0,0],[-r*.24,-r*.59],[r*.16,-r*.76],[r*.34,-r*.59]],jade);
    line(c,[[0,0],[r*.16,-r*.72]],bone,1);c.rotate(tau/8);
  }
  disk(c,0,0,r*.25,brass,ink);
  c.restore();
}
function slip(c) {
  // A working dry berth. The rounded green cowling sits between the fans.
  mirrored(c,()=>{
    bevel(c,110,-146,22,141,5,marine,ink,4);
    for(let y=-127;y<-26;y+=22)rect(c,113,y,16,6,jade);
    bevel(c,101,-163,39,35,6,rust,ink,3);
    paintLight(c,109,-156,22,6,orange);
    rod(c,118,-118,73,-157,9,brass,ink);
    trim(c,101,-22,42,13,brass);
  });
  bevel(c,-108,-169,216,18,4,marine,ink,3);row(c,-99,-164,198,bone);
  for(const x of [-76,76])rod(c,x,-150,x,-97,4,brass,ink);
  const canopy=fade(c,0,-126,0,75,'#80e4df',marine,ink);
  ellipse(c,0,-76,78,56,canopy,ink,4);
  ellipse(c,0,-76,67,48,null,'#3f7674',4);
  arc(c,0,-76,72,48,3.9,5.6,bone,5);
  rod(c,0,-130,0,-64,6,brass,ink);
  poly(c,[[-109,-68],[-61,-92],[61,-92],[109,-68],[66,-25],[0,-12],[-66,-25]],jade,ink,4);
  poly(c,[[-63,-83],[0,-70],[63,-83],[48,-62],[0,-48],[-48,-62]],gold,dark,3);
  bevel(c,-42,-51,84,21,6,dark,ink);
  for(let i=-3;i<=3;i++)rect(c,10*i-3,-47,6,12,marine);
  for(const s of [-1,1]) {
    const x=s*88;
    ellipse(c,x,-39,40,22,marine,ink,3);
    paintLight(c,x-16,-36,32,8,lime);
  }
  bevel(c,-50,-15,100,12,3,marine,ink);
}
function vats(c,w,h) {
  const r=w*.42;
  const shade=fade(c,-r,0,r*2,0,dark,jade,'#edc576',jade,marine,dark);
  basin(c,0,-18,r,18,h*.62,shade,dark,ink);
  const top=-18-h*.62;
  for(let i=0;i<12;i++) {
    const x=(i-5.5)*r*.156;
    rect(c,x,top+18,2,h*.6,'#192e347a');
  }
  for(const y of [top+9,top*.49,-22]) {
    arc(c,0,y,r,17,0,Math.PI,ink,8);arc(c,0,y,r,17,0,Math.PI,brass,4);
  }
  ellipse(c,0,top,r*.97,17,rust,ink,3);
  ellipse(c,0,top-5,r*.71,12,marine,ink,3);
  for(let j=-1;j<=1;j++) {
    const x=j*r*.43;
    bevel(c,x-9,top-34,18,32,4,jade);
    bevel(c,x-12,top-36,24,9,3,rust);rect(c,x-5,top-27,3,19,bone);
  }
  disk(c,0,top*.48,r*.32,marine,ink,4);
  disk(c,0,top*.48,r*.23,'#112532',bone,2);
  line(c,[[-r*.11,top*.48],[r*.1,top*.48-r*.13]],cyan,4);
}
function portHut(c,w) {
  bevel(c,-w*.45,-106,w*.9,104,10,marine,ink,3);
  slats(c,-w*.28,-59,w*.56,49,jade);
  for(const s of [-1,1]) {
    const x=s*w*.33;
    paintLight(c,x-9,-55,18,6,lime);
    rect(c,x-4,-43,8,39,rust);
  }
  poly(c,[[-w*.49,-94],[-w*.18,-145],[w*.21,-145],[w*.49,-94]],rust,ink,4);
  for(let i=-3;i<=3;i++)line(c,[[w*i*.056,-141],[w*i*.127,-98]],brass,4);
  bevel(c,-w*.5,-98,w,14,4,dark);
  for(let i=-2;i<=2;i++)paintLight(c,i*w*.15-9,-78,18,10,gold);
}
function loading(c,w) {
  const x=w*.18;
  bevel(c,-w*.46,-26,w*.92,24,6,marine);
  rod(c,-x,-110,-x,-26,13,brass,ink);
  rod(c,-x,-74,x,-107,8,rust,ink);rod(c,-w*.38,-110,w*.76-w*.38,-110,9,brass,ink);
  rod(c,x,-104,x,-72,2,ink);
  arc(c,x,-60,11,12,0,Math.PI*1.53,ink,7);arc(c,x,-60,11,12,0,Math.PI*1.53,brass,3);
  trim(c,-w*.35,-20,w*.7,10,gold);
}
function canalSprite(c,b) {
  const {w,id}=b;
  if(id==='slip')slip(c);
  else if(['silo','vent','tower'].includes(id))vats(c,w,id==='vent'?74:152);
  else if(id==='station')portHut(c,w);
  else if(id==='hook'||id==='winch')loading(c,w);
  else if(id==='reed') {
    ellipse(c,0,-14,w*.45,14,dark,ink,3);
    for(let i=-4;i<=4;i++) {
      const x=i*9,y=-59+Math.sin(i*3)*25;
      poly(c,[[x-9,-11],[x+8,y],[x+4,-13]],i%2?lime:jade,dark,2);
      ellipse(c,x+8,y,4,10,i%2?brass:bone,dark);
    }
  } else if(id==='skiff') {
    poly(c,[[-129,-43],[128,-43],[87,-9],[-102,-9]],rust,ink,4);
    rod(c,-119,-36,108,-36,5,bone);
    bevel(c,-77,-69,96,26,6,jade);
    paintLight(c,-62,-63,49,10,cyan);propeller(c,-98,-47,24,.11);
  } else if(id==='pass') {
    for(const s of [-1,1]) {
      bevel(c,s*37-8,-75,16,76,3,marine);paintLight(c,s*37-6,-70,12,9,b.opened?lime:red);
    }
    if(!b.opened) {
      slats(c,-30,-49,60,48,jade);trim(c,-28,-58,56,12,gold);
    }
  } else {
    const n=Math.max(Math.floor(w/52),1);
    for(let i=0;i<n;i++) {
      const x=i*w/n-w*.5,d=w/n;
      bevel(c,x,-59,d,55,7,i%2?rust:marine);
      slats(c,x+6,-48,d-13,28,jade);row(c,x+3,-14,d-7,brass);
    }
  }
}
function canalAir(c,room,layout,time=0,{reducedMotion}={}) {
  const t=reducedMotion?0:time;
  frame(c,()=>{
    drift(c,room,t,140,'#d9ffcaa4',12);
    for(const [x,y] of [[225,720],[1264,652],[897,917]]) {
      const u=(t*.3+x*.03)%1;
      ellipse(c,x,y,12+u*52,5+u*19,null,'#c7faad83',2);
    }
  });
}
// Ankh-Morpork. Hide the mud under a wide stone bridge; leave little
// pools of tar and thick bubbles between the crooked market streets.
const umber='#422a27',charcoal='#261d23',flax='#ecd499',cork='#ad7650';
const purple='#633354',ruby='#953236',slate='#49566b',candle='#ffce62';
function cobbles(c,layout) {
  roads(c,layout,[[charcoal,17],['#644334',11],['#bc945a',4],['#6f5947',0],['#917356',-10]],(l,r,id)=>{
    if(id==='broad')return;
    for(let x=28;x<l-18;x+=31) {
      for(let y=10-r;y<r-16;y+=13) {
        const u=x+(y%2?7:0)-12;
        bevel(c,u,y,29,12,3,y%3?'#ac8c68':'#a1836a','#7f6048',1);
        rect(c,u+3,y+1,19,1,'#c4a274');
      }
    }
  });
}
function ankhFloor(c,room,layout) {
  frame(c,()=>{
    const next=rand(481);
    rect(c,0,-FOOT,room.worldW,room.worldH,'#5b5932');
    for(let j=0;j<320;j++) {
      const x=next()*room.worldW,y=next()*room.worldH;
      ellipse(c,x,y,32+next()*83,9+next()*28,j%2?'#7b723c':'#43442e');
      for(let i=0;i<5;i++)ellipse(c,x+next()*50,y+next()*21,6,3,'#48402b','#a69547',1);
    }
    waterLines(c,room,3000,['#97a15e79','#342e1ba2']);
    islands(c,layout,'#866748','#5f402a');
    cobbles(c,layout);
    rect(c,767,534,149,536,charcoal);
    for(let i=0;i<23;i++) {
      const y=536+i*23,x=i%2?17:0;
      rect(c,782,y,118,22,'#ac8e6e');
      for(let u=784+x;u<874;u+=29) {
        rect(c,u,y,1,22,'#745440');rect(c,u+3,y+2,21,2,'#d7ad79');
      }
    }
    for(const x of [772,900]) {
      rect(c,x,538,11,528,brass);
      for(let y=549;y<1050;y+=31) {
        rect(c,x-3,y,17,7,umber);rect(c,x-3,y,17,2,flax);
      }
    }
    for(const y of [564,789,1035]) {
      ellipse(c,841,y,51,29,umber,candle,3);
      ellipse(c,841,y,42,23,brass,charcoal,2);
      for(const s of [-1,1])line(c,[[841,y+14],[841+s*11,y-1],[841+s*28,y-7]],umber,5);
      disk(c,841,y-9,6,candle,umber);
    }
    flecks(c,room,13500,['#2d1f2263','#dbc59136']);
  });
}
function mullion(c,x,y,w,h,tint) {
  bevel(c,x,y,w,h,4,tint,umber,3);
  rect(c,x+w*.44,y,3,h,umber);rect(c,x,y+h*.51,w,3,umber);
  rect(c,x+3,y+3,4,h*.3,bone);
}
function roof(c,x,y,w,h,tint) {
  const shape=[[x-w*.54,y],[x+w*.06,y-h],[x+w*.54,y]];
  poly(c,shape,tint,charcoal,4);
  for(let j=1;j<5;j++) {
    const ww=w*(1-j/5);
    rect(c,x-ww/2+2,y-h*j/5,ww-3,3,'#26162587');
  }
  line(c,shape.slice(0,2),'#fbb46f',3);
  line(c,[[x-w*.56,y],[x-w*.31,y+4],[x+w*.54,y-3]],umber,6);
}
function crooked(c,x,w,h,tint,angle) {
  c.save();c.translate(x,-4);c.rotate(angle);
  bevel(c,-w*.44,-h,w*.88,h,4,flax,umber,4);
  for(const s of [-1,1]) {
    const a=s*w*.33;
    rod(c,a,-h,a,-4,6,umber);
    rod(c,a,-h*.5,0,-12,5,umber);
  }
  rect(c,-w*.45,-h*.48,w*.91,7,umber);
  for(const s of [-1,1])mullion(c,s*w*.18-w*.093,8-h,w*.19,h*.31,candle);
  bevel(c,-13,-36,27,36,6,umber,charcoal);
  disk(c,6,-17,3,candle);
  rect(c,w*.21,-h-46,w*.17,40,rust);
  rect(c,w*.18,-h-48,w*.23,6,umber);
  roof(c,0,-h,w,w*.53,tint);
  c.restore();
}
function wizardTower(c,x,w,h) {
  const g=fade(c,x-w/2,0,w,0,umber,cork,flax,'#ad7555',umber);
  bevel(c,x-w/2,-h,w,h-3,6,g,umber,3);
  for(let y=-h+7;y<-11;y+=11) {
    rect(c,x-w*.45,y,w*.91,2,'#79443087');
    for(let j=-1;j<2;j++)rect(c,x+j*w*.32+y%6,y,2,10,'#79443087');
  }
  for(const y of [-h+15,-h*.51,-22])bevel(c,x-w*.57,y,w*1.14,9,3,cork,charcoal);
  mullion(c,x-9,27-h,18,24,candle);
  const pts=[[x-w*.68,-h],[x-w*.16,-h-23],[x+w*.09,-h-47],[x+w*.32,-h-45],[x+w*.19,-h-35],[x+w*.62,-h]];
  poly(c,pts,purple,charcoal,3);line(c,pts.slice(0,4),brass,2);
  rect(c,x-w*.59,-h,w*1.18,5,brass);
}
function campus(c) {
  crooked(c,0,147,100,slate,-.035);
  for(const x of [-98,98])wizardTower(c,x,58,x<0?112:123);
  wizardTower(c,0,74,136);
  disk(c,1,-107,23,candle,umber,4);
  for(let j=0;j<8;j++) {
    const a=j*tau/8;
    disk(c,1+Math.cos(a)*17,-107+Math.sin(a)*17,2,umber);
  }
  line(c,[[-9,-102],[1,-107],[1,-120]],charcoal,3);
  bevel(c,-26,-55,52,54,10,umber,charcoal);
  for(let x=-18;x<=18;x+=9)rect(c,x,-43,5,39,cork);
  disk(c,8,-23,5,brass,charcoal);
}
function theatre(c,w) {
  bevel(c,-w*.45,-98,w*.9,93,9,ruby,umber);
  for(let j=-2;j<=2;j++) {
    const x=j*29;
    rect(c,x-8,-101,16,92,flax);rect(c,x+1,-96,5,87,cork);
    bevel(c,x-11,-18,22,12,3,cork,umber);
  }
  roof(c,0,-99,w,50,ruby);
  disk(c,0,-117,16,brass,charcoal);
  line(c,[[-9,-120],[0,-111],[9,-120]],umber,3);
  rect(c,-w*.46,-92,w*.92,14,umber);
  for(let j=-5;j<=5;j++)disk(c,j*13,-85,3,gold);
}
function hippo(c,s) {
  c.save();c.scale(s,1);
  bevel(c,-53,-31,106,28,5,cork,umber,3);
  bevel(c,-56,-39,112,14,4,brass,charcoal);
  for(let i=0;i<2;i++)bevel(c,i*43-31,-58,17,21,4,'#896035',umber);
  ellipse(c,-8,-65,38,25,brass,umber,3);
  ellipse(c,-16,-74,20,7,'#f8cb64');
  disk(c,18,-76,22,brass,umber,3);
  for(const u of [6,31])disk(c,u,-94,6,brass,umber);
  ellipse(c,27,-57,27,17,'#c1823c',umber,3);
  for(const x of [18,37]) {
    disk(c,x-4,-78,3,umber);disk(c,x+2,-61,3,umber);
    rect(c,x-4,-51,6,8,flax);
  }
  arc(c,28,-61,20,11,.48,2.83,umber,2);
  rect(c,-44,-19,88,4,flax);c.restore();
}
function ankhSprite(c,b) {
  const {w,id}=b;
  if(id==='academy')campus(c);
  else if(id==='roof'||id==='shop') {
    crooked(c,-w*.23,w*.51,id==='roof'?114:91,ruby,-.054);
    crooked(c,w*.24,w*.52,92,slate,.086);
  } else if(id==='theatre')theatre(c,w);
  else if(id==='hippo'||id==='crown')hippo(c,id==='hippo'?1:-1);
  else if(id==='boat') {
    poly(c,[[-82,-43],[83,-42],[57,-8],[-46,-8]],cork,umber,4);
    rod(c,-52,-44,67,-44,6,flax,umber);rod(c,-18,-9,45,-67,6,cork,umber);
  } else if(id==='pass') {
    for(const x of [-47,47])wizardTower(c,x,21,47);
    if(!b.opened) {
      for(let j=-2;j<=2;j++) {
        const x=j*14;
        poly(c,[[x-5,-67],[x+5,-67],[x+5,-14],[x,-6],[x-5,-14]],slate,charcoal);
      }
      rod(c,-38,-41,38,-41,8,cork,umber);
    }
  } else if(id==='brew'||id==='pump') {
    for(let j=-1;j<=1;j++)wizardTower(c,j*w*.31,w*.29,j===0?102:73);
  } else crooked(c,0,w,id==='inn'?105:78,id==='book'?purple:slate,-.035);
}
function ankhAir(c,room,layout,time=0,{reducedMotion}={}) {
  const t=reducedMotion?0:time;
  frame(c,()=>{
    for(const [x,y] of [[612,619],[1172,854],[153,881],[1227,391],[976,927],[1514,304]]) {
      for(let i=0;i<4;i++) {
        const r=3+8*((t*.27+i*.25)%1);
        ellipse(c,x+22*i,y+9*(i%2),r,r*.75,'#726b37','#d3c45f',1);
        rect(c,x+22*i-3,y-3+9*(i%2),3,2,flax);
      }
    }
  });
}
// New Port City. Rain softened shop windows and external stairways face
// a pair of flooded service canals. The projected koi is a harbour signal.
const teal='#027985',pink='#ff469a',neon='#4afcf5',night='#12152a';
const coral='#ff7e57',denim='#304569',blue='#377de7';
function cityFloor(c,room,layout) {
  const next=rand(904);
  frame(c,()=>{
    rect(c,0,-FOOT,room.worldW,room.worldH,fade(c,0,0,0,room.worldH,night,'#213d5c','#162638'));
    for(let i=0;i<80;i++) {
      const x=next()*room.worldW,y=next()*room.worldH,h=72+next()*240;
      const tint=[neon,pink,gold,blue][i%4];
      glow(c,x,y,122,tint+'3a');
      for(let j=0;j<52;j++)rect(c,x+next()*22,y+(next()-.5)*h,next()*36,2,tint+'65');
    }
    waterLines(c,room,4200,['#48639a68','#d8cde34a','#010a257c']);
    for(const {x,y,w,h} of layout.landmarks) {
      rect(c,x-w*.58,y-h*.51,w*1.16,h*1.17,ink);
      rect(c,x-w*.55,y-h*.48,w*1.1,h*1.09,denim);
    }
    roads(c,layout,[[ink,20],['#476489',12],['#111731',6],['#6779a1',0],['#283050',-5]],(l,r,id)=>{
      const canal=id==='tram'||id==='barge'||id==='rain';
      for(let x=14;x<l-12;x+=29) {
        rect(c,x,4-r,2,r*2-8,night);
        if(canal) {
          rect(c,x-4,-4,11,7,'#111936');rect(c,x-2,-2,7,3,teal);
        }
        for(const y of [8-r,r-8])rect(c,x-9,y,18,3,canal?neon:'#9a7399');
      }
    });
    for(const [x,y,col] of [[488,518,pink],[780,531,pink],[1170,522,neon],[1488,541,neon]]) {
      const g=fade(c,x,y,0,138,col+'59',col+'00');
      rect(c,x-34,y,68,138,g);
      for(let k=0;k<12;k++)rect(c,x+next()*69-46,y+next()*89,18+next()*22,2,col+'77');
    }
    for(const [x,y,tint] of [[820,742,pink],[1325,562,neon],[612,562,gold],[1515,812,pink],[270,740,neon]]) {
      glow(c,x,y,113,tint+'5f');
      for(let j=-2;j<=2;j++) {
        const u=x+j*13;
        rect(c,u-4,y-22,9,44,'#98aece');
        rect(c,u-4,y+11,7,4,'#596ea0');
      }
    }
    for(let y=645;y<815;y+=15)for(let x=1110;x<1290;x+=16) {
      if(next()>.5)rect(c,x,y,11,2,'#21a9c8a9');
    }
    flecks(c,room,7800,['#04031d4d','#627eb55c']);
  });
}
function glyphs(c,x,y,w,h,tint) {
  bevel(c,x,y,w,h,4,night,tint,3);
  const next=rand(w*h+x);
  for(let j=4;j<h-15;j+=19) {
    for(let k=0;k<4;k++) {
      const a=3+Math.floor(next()*(w-11));
      rect(c,x+a,y+j,2,6+next()*8,tint);
      rect(c,x+5,y+j+k*4,5+next()*(w-10),2,tint);
    }
  }
  glow(c,x+w*.5,y+h*.4,48,tint+'58');
}
function newportHouse(c,x,w,h,seed,tint) {
  const next=rand(seed);
  c.save();c.translate(x,0);
  bevel(c,-w*.49,-h,w*.98,h-6,5,denim,ink,3);
  rect(c,-w*.49,-h,w*.16,h-9,'#171935');
  for(let y=14-h;y<-60;y+=26) {
    for(let j=0;j<4;j++) {
      const u=(j-2)*w*.19;
      const col=next()>.4?tint:night;
      rect(c,u,y,w*.15,17,ink);rect(c,u+2,y+2,w*.15-4,9,col);
      rect(c,u+w*.09,y+1,2,14,denim);
    }
    rect(c,-w*.45,y+16,w*.91,6,night);rect(c,-w*.45,y+16,w*.91,2,'#7185a6');
  }
  for(const s of [-1,1]) {
    const u=s*w*.42;
    rect(c,u,5-h,4,h-12,night);
    for(let y=-23;y>5-h;y-=22)rect(c,u-2,y,9,3,'#6282a6');
  }
  rect(c,-w*.52,-h,w*1.04,7,night);
  rect(c,-w*.41,1-h,w*.7,2,tint);
  slats(c,-w*.38,-42,w*.76,37,'#395566');
  paintLight(c,-w*.44,-49,w*.88,5,tint);
  bevel(c,-w*.32,-h-13,w*.53,12,3,denim);
  rect(c,w*.23,-h-27,3,29,ink);rect(c,w*.23-2,-h-29,7,5,red);
  c.restore();
}
function projection(c,w,tint) {
  c.save();
  c.translate(0,-96);
  const width=w*.76;
  bevel(c,-width/2,-53,width,106,7,'#022c4cab',tint,3);
  for(let y=-47;y<=45;y+=7)rect(c,4-width/2,y,width-8,2,'#2bb7cf5c');
  ellipse(c,5,0,width*.3,22,'#056b7b',tint,3);
  poly(c,[[-width*.19,0],[-width*.42,-29],[-width*.37,0],[-width*.42,27]],tint);
  arc(c,width*.22,-2,13,16,1.1,4.6,tint,3);
  poly(c,[[-8,-19],[16,-32],[22,-18]],tint);
  disk(c,width*.23,-6,5,white);
  glow(c,0,0,71,tint+'56');
  c.restore();
}
function citySprite(c,b) {
  const {w,id}=b;
  if(id==='stack') {
    newportHouse(c,-56,99,131,57,neon);
    newportHouse(c,51,113,159,123,gold);
    newportHouse(c,-4,85,101,41,pink);
    glyphs(c,-90,-152,29,86,pink);
    glyphs(c,68,-106,33,81,neon);
    for(let j=0;j<4;j++) {
      const x=-52+j*26;
      line(c,[[x,-101],[x+24,-118]],ink,8);
      line(c,[[x,-101],[x+24,-118]],'#7c99ae',3);
      rect(c,x,-104,3,19,ink);
    }
    paintLight(c,-47,-55,94,5,coral);
  } else if(id==='uplink'||id==='screen') {
    newportHouse(c,0,w,id==='uplink'?126:93,72,neon);
    projection(c,w,id==='uplink'?neon:pink);
  } else if(id==='arcade'||id==='bar'||id==='quay') {
    newportHouse(c,0,w,id==='arcade'?159:128,3,id==='bar'?pink:gold);
    glyphs(c,-w*.48,-114,28,92,id==='arcade'?coral:neon);
    glyphs(c,w*.27,-97,27,73,pink);
    bevel(c,-w*.31,-49,w*.62,44,4,night);
    for(let i=-1;i<=1;i++) {
      paintLight(c,i*w*.17-8,-40,15,22,i?gold:coral);
      rect(c,i*w*.17,-39,2,22,ink);
    }
  } else if(id==='launch') {
    poly(c,[[-150,-42],[151,-42],[94,-9],[-118,-9]],'#624353',ink,4);
    rod(c,-124,-36,117,-36,4,neon);
    bevel(c,-93,-94,164,50,12,denim);
    for(let j=-3;j<=2;j++)paintLight(c,j*24-8,-83,18,29,j%2?'#edb75c':teal);
    rect(c,-102,-93,189,6,night);rect(c,-90,-99,149,5,coral);
  } else if(id==='dish') {
    newportHouse(c,0,w,72,123,blue);
    ellipse(c,0,-87,45,24,denim,ink,4,-.54);
    ellipse(c,-4,-96,45,21,night,neon,3,-.54);
    line(c,[[-27,-66],[-27,-134],[21,-112]],'#7195c4',4);
    disk(c,-27,-134,6,red,ink);
  } else if(id==='pass') {
    for(const x of [-39,39]) {
      bevel(c,x-8,-88,16,84,5,denim);paintLight(c,x-5,-82,10,24,b.opened?neon:pink);
    }
    if(!b.opened) {
      bevel(c,-32,-53,64,47,5,'#c4227188',pink);
      for(let i=0;i<6;i++)rect(c,-30,-49+i*7,60,2,pink);
      rod(c,-15,-30,15,-30,8,white,night);
    }
  } else {
    const n=Math.max(Math.floor(w/56),1),d=w/n;
    for(let i=0;i<n;i++) {
      const x=(i-n*.5)*d;
      bevel(c,x,-72,d-2,68,4,i%2?denim:'#544467');
      slats(c,x+6,-62,d-13,35,denim);
      paintLight(c,x+10,-20,d-21,6,i%2?pink:neon);
    }
  }
}
function cityAir(c,room,layout,time=0,{reducedMotion}={}) {
  const t=reducedMotion?0:time;
  frame(c,()=>{
    for(let i=0;i<570;i++) {
      const x=(i*597+t*28)%room.worldW,y=(i*113+t*244)%room.worldH;
      line(c,[[x,y],[x+2,y+14]],'#72bdde65');
    }
    for(let j=0;j<5;j++) {
      const x=(j*381+t*45)%room.worldW,y=552+7*Math.cos(j+t);
      glow(c,x,y,18,'#66fffcb4');rect(c,x-14,y,22,2,cyan);
    }
  });
}
// Kauai. Two bands of surf wash over the outer trail. A barefoot track
// runs along the sand and turns towards a two-storey home on the hill.
const aqua='#16b3bf',sand='#f8ca83',cream='#fff0c1',hibiscus='#f65e58',leaf='#468f54',pine='#196454';
function flower(c,x,y,r,tint) {
  for(let i=0;i<5;i++) {
    const a=tau*i/5;
    disk(c,x+Math.cos(a)*r*.58,y+Math.sin(a)*r*.58,r*.52,tint);
  }
  disk(c,x,y,r*.29,gold);
}
function greenLeaves(c,x,y,r,tint) {
  const next=rand(50+x+y);
  for(let j=0;j<20;j++) {
    const xx=x-r+next()*2*r,yy=y-next()*r*.65;
    ellipse(c,xx,yy,7+r*.21,6+r*.17,j%3===0?leaf:tint);
    rect(c,xx-5,yy-r*.12,9,3,'#b7d565');
    if(j%5===1)flower(c,xx,yy,6,j%2?hibiscus:cream);
  }
}
function palm(c,x,y,h,s) {
  c.save();c.translate(x,y);c.scale(s,1);
  const pts=[[0,0],[-8,-h*.35],[0,-h*.68],[18,-h]];
  line(c,pts,umber,13);line(c,pts,cork,9);
  for(let j=1;j<10;j++) {
    const u=j<4?-j*2:j<7?-8+(j-3)*2:(j-7)*6;
    rect(c,u-4,-h*.1*j,8,2,brass);
  }
  c.translate(18,-h);
  for(let i=0;i<9;i++) {
    c.save();c.rotate(i*tau/9);c.scale(1,.7);
    const w=i%2?47:57;
    const frond=[[0,0],[12,-16],[w*.66,-21],[w,-3],[w+7,15],[w-13,1],[w-18,-7],[w-18,2],[22,3],[15,-4],[14,2]];
    poly(c,frond,i%2?leaf:'#6fb644',pine,2);
    line(c,[[0,0],[23,-9],[w-4,-3]],lime,2);
    c.restore();
  }
  for(const [u,v] of [[-9,3],[0,9],[7,2]])disk(c,u,v,6,cork,umber);
  c.restore();
}
function beachFloor(c,room,layout) {
  const next=rand(808);
  frame(c,()=>{
    rect(c,0,-FOOT,room.worldW,room.worldH,fade(c,0,0,0,room.worldH,'#5ca65d',sand,sand));
    const curve=[];
    for(let i=0;i<=40;i++)curve.push([i*80,686+138*Math.sin(i*.39)+35*Math.sin(i*.86)]);
    const shore=[...curve,[room.worldW+400,room.worldH],[-70,room.worldH]];
    poly(c,shore,aqua);
    for(const [tint,w] of [[cream,74],['#aaffe6',64],['#68e0ce',51],[aqua,28]])line(c,curve,tint,w);
    for(const [x,y] of curve) {
      for(let j=0;j<19;j++) {
        const d=next()*184,u=x+next()*75;
        rect(c,u,y+28+d,5+next()*26,2,cream);
        ellipse(c,u,y-27+d*.27,next()*8+2,next()*4+1,null,'#fff6dbbc',2);
      }
    }
    for(let i=0;i<770;i++)rect(c,next()*room.worldW,1040+next()*750,next()*58,3,'#6adae2ac');
    for(const {x,y,w,h,id} of layout.landmarks)if(!id.startsWith('outer-')) {
      ellipse(c,x,y,w*.69,h*.65,sand,cream,6);
      if(y<734)ellipse(c,x,y,w*.63,h*.61,'#8dc966','#5da464',4);
    }
    roads(c,layout,[['#99574e8c',17],['#e3a65b',11],[cream,5],['#ffd994',-7]],(l,r,id)=>{
      for(let x=28;x<l-20;x+=26) {
        const y=6*(Math.round((x-28)/26)%2?1:-1);
        if(id==='trail'||id==='tide'||id==='shore') {
          ellipse(c,x,y,6,3,'#bb7547bd');
          for(let k=0;k<3;k++)disk(c,x+8,y+k*3-3,1.3,'#96483992');
        }
        if(x%3===1)rect(c,x,9-r,12,2,'#dca95e');
      }
    });
    for(let j=0;j<143;j++) {
      const x=next()*room.worldW,y=next()*502;
      flower(c,x,y,3+next()*4,j%3?hibiscus:cream);
    }
    flecks(c,room,8700,['#ffe8a865','#9b57402c']);
  });
}
function shutters(c,x,y,w,h) {
  rect(c,x-4,y-4,w+8,h+8,umber);
  rect(c,x,y,w,h,'#285970');
  rect(c,x+3,y+3,w*.42,h*.36,'#60bfc6');
  rect(c,x+w*.54,y+3,w*.35,h*.36,aqua);
  rect(c,x+w*.45,y,3,h,cream);
  rect(c,x,y+h*.45,w,3,cream);
}
function beachRoof(c,w,y,h) {
  poly(c,[[-w*.52,y],[-w*.1,y-h],[w*.5,y-9],[w*.5,y+4],[-w*.52,y+9]],'#b64843',umber,3);
  for(let j=0;j<3;j++) {
    const x=(j+1)*w*.12;
    line(c,[[-x-w*.1,y-2],[x*.33-w*.12,y-h*.9+j*9],[x,y-5]],'#ef784e',4);
  }
  rod(c,-w*.53,y+7,w*.52,y+2,6,cream,umber);
}
function lanai(c,w,home) {
  mirrored(c,()=>{
    rod(c,w*.33,-89,w*.33,-6,12,cork,umber);
    rod(c,w*.12,-12,w*.34,-41,6,cork,umber);
  });
  const a=w*.41;
  rect(c,-a,-97,2*a,61,hibiscus);
  for(let y=-91;y<-33;y+=8)rect(c,-a,y,2*a,2,'#ad4642');
  if(home) {
    rect(c,-81,-156,141,67,cream);
    for(let y=-153;y<-92;y+=8)rect(c,-81,y,141,2,'#e1a673');
    beachRoof(c,193,-153,29);
    shutters(c,-62,-140,42,32);shutters(c,5,-140,42,32);
    rod(c,72,-84,88,-156,5,umber);
    line(c,[[88,-154],[97,-165],[111,-155]],pine,3);
    poly(c,[[87,-151],[107,-154],[109,-136],[88,-139]],aqua,umber);
  }
  beachRoof(c,w,-104,home?13:44);
  for(const x of [-w*.28,w*.14])shutters(c,x,-86,w*.16,31);
  rect(c,-14,-87,27,42,pine);
  disk(c,6,-65,3,gold);
  for(let x=-a;x<=a;x+=13)rect(c,x,-58,5,25,cream);
  rod(c,-a-6,-60,a+6,-60,5,cream,umber);
  bevel(c,-a-9,-39,a*2+18,12,4,cork,umber);
  for(let j=0;j<4;j++) {
    rect(c,-24-j*2,-28+j*7,48+4*j,7,umber);rect(c,-24-j*2,-28+j*7,48+4*j,3,cream);
  }
  for(const s of [-1,1]) {
    greenLeaves(c,s*a*.87,-13,28,pine);
    for(let i=0;i<4;i++)flower(c,s*(a*.69+i*11),-15-i%2*9,6,i%2?hibiscus:cream);
  }
}
function boards(c,w,h) {
  const tints=[hibiscus,cream,aqua,'#ffb538',hibiscus];
  for(let i=-2;i<=2;i++) {
    c.save();c.translate(i*w*.15,-14);c.rotate(i*.09);
    const d=h-Math.abs(i)*16;
    ellipse(c,0,-d*.5,14,d*.5,tints[i+2],umber,3);
    rect(c,-2,8-d,4,d-14,i%2?pine:cream);
    line(c,[[-11,42-d],[0,51-d],[11,42-d]],i%2?hibiscus:gold,5);
    c.restore();
  }
  for(const y of [-36,-18])bevel(c,-w*.48,y,w*.96,12,4,cork,umber);
}
function basalt(c,w) {
  const next=rand(w);
  for(let j=0;j<9;j++) {
    const x=(j-4)*w*.1,y=-8-next()*15,r=w*.12;
    const shape=[[x-r,y],[x-r*.6,y-r],[x+r*.17,y-r*1.35],[x+r,y-r*.6],[x+r*.89,y+5]];
    poly(c,shape,j%2?slate:'#536368',ink,2);
    line(c,shape.slice(1,4),'#a6b1a3',4);
  }
}
function beachSprite(c,b) {
  const {w,id}=b;
  if(id==='lanai'||id==='hut')lanai(c,w,id==='lanai');
  else if(id==='surf'||id==='boards')boards(c,w,id==='surf'?149:94);
  else if(id==='rock'||id==='volcanic')basalt(c,w);
  else if(id==='pass'||id==='post') {
    for(const s of [-1,1]) {
      const x=s*w*.42;
      rod(c,x,-5,x,-72,10,cork,umber);flower(c,x,-72,11,b.opened?lime:hibiscus);
    }
    if(!b.opened) {
      rod(c,-w*.42,-37,w*.42,-37,13,cork,umber);
      line(c,[[-w*.34,-51],[0,-42],[w*.34,-51]],cream,4);
    }
  } else {
    if(id!=='bouquet')palm(c,w*.12,-8,id==='palms'?128:87,1);
    if(w>115)palm(c,-w*.22,-10,79,-1);
    greenLeaves(c,0,-12,w*.35,pine);
  }
}
function beachAir(c,room,layout,time=0,{reducedMotion}={}) {
  const t=reducedMotion?0:time;
  frame(c,()=>{
    for(let j=0;j<77;j++) {
      const x=j*39+12*Math.sin(t*.53+j),a=x/80;
      const y=694+138*Math.sin(a*.39)+35*Math.sin(a*.86)+9*Math.sin(t+j*.04);
      arc(c,x,y,25,6,0,Math.PI,'#fff6dba3',3);
      rect(c,x-7,y+24,15,2,white);
    }
  });
}
// Home Bay. The currents are broad turquoise ribbons. Sun rays, chains
// of pearls and faint echoes are painted separately from the solid reefs.
const abyss='#072053',wave='#43cdf7',algae='#1ad7bd';
const violet='#884abf',peach='#ff8ba6',amethyst='#d996ff';
function echoDisk(c,x,y,r) {
  c.save();c.translate(x,y);c.scale(1,.64);
  disk(c,0,0,r,'#1685a2',cyan,3);
  disk(c,0,0,r*.78,'#104e89',algae,3);
  for(let i=0;i<5;i++) {
    arc(c,0,0,r*.89,.89*r,.11,1.19,i%2?wave:cyan,4);
    poly(c,[[0,-r*.71],[r*.14,-r*.36],[0,-r*.21],[-r*.14,-r*.36]],i%2?wave:algae,abyss,2);
    c.rotate(tau/5);
  }
  disk(c,0,0,r*.18,white);c.restore();
}
function bayFloor(c,room,layout) {
  const next=rand(6201);
  frame(c,()=>{
    rect(c,0,-FOOT,room.worldW,room.worldH,fade(c,0,0,0,room.worldH,'#11bdb9','#0974a7',abyss,'#190e55'));
    for(let i=0;i<460;i++) {
      const x=next()*room.worldW,y=next()*room.worldH;
      ellipse(c,x,y,32+next()*68,33+next()*19,i%2?'#070a6338':'#028e9a47');
      arc(c,x,y,45,17,3.54,5.87,'#7beada4a',2);
    }
    for(let j=0;j<3200;j++) {
      const x=next()*room.worldW,y=next()*room.worldH;
      rect(c,x,y,4+next()*7,2,j%2?'#70ecf16b':'#00054f5d');
      if(j%31===0)disk(c,x,y,3+next()*8,null,'#75e7f794',1);
    }
    islands(c,layout,'#205390','#13bdb7');
    roads(c,layout,[['#133e747e',29],['#044778',21],['#32ceb2',10],['#8beedf',4],['#159bab',0],['#2cbfc1',-14]],(l,r,id)=>{
      for(let x=42;x<l-32;x+=58) {
        const y=Math.sin(x*.07)*7;
        for(const s of [-1,1]) {
          arc(c,x,s*(r-5),12,5,s===1?Math.PI:0,s===1?tau:Math.PI,'#80e5da94',2);
        }
        if(['current','voice','school','ebb'].includes(id)) {
          arc(c,x,y,7,9,4.9,7.36,'#65e9e5',3);
          arc(c,x+6,y,7,9,4.9,7.36,'#cef7ed',2);
        }
      }
    });
    for(const [x,y,r] of [[820,728,99],[310,760,44],[960,224,64],[1251,655,49],[1510,812,73]])echoDisk(c,x,y,r);
    for(let j=0;j<34;j++) {
      const dx=j*116;
      poly(c,[[dx,-31],[dx+88,-31],[dx-557,1542],[dx-680,1542]],fade(c,dx,0,-640,1410,'#e1fff836','#9cd8ef04'));
    }
  });
}
function seaRock(c,x,y,w,h,tint) {
  const coords=[[x-w*.52,y],[x-w*.48,y-h*.51],[x-w*.21,y-h],[x+w*.21,y-h*.87],[x+w*.49,y-h*.27],[x+w*.47,y]];
  poly(c,coords,tint,abyss,3);
  poly(c,[coords[1],coords[2],coords[3],[x+w*.22,y-h*.45],[x-w*.17,y-h*.25]],'#adbddd48');
  line(c,coords.slice(1,4),'#749bd1',4);
  for(let i=-1;i<2;i++)rect(c,x+w*i*.22,y-h*.3,6,3,'#587aba');
}
function reef(c,w) {
  for(let i=-2;i<=2;i++)seaRock(c,i*w*.17,-7,w*.26,25+9*Math.cos(i*3),i%2?'#305b99':'#30447f');
}
function crystal(c,x,y,r,h,tint) {
  poly(c,[[x-r,y-h*.35],[x-r*.83,y-h*.73],[x,y-h],[x+r,y-h*.75],[x+r*.86,y-h*.25],[x,y]],tint,abyss,3);
  poly(c,[[x-r*.8,y-h*.64],[x,y-h*.76],[x,y-6],[x-r*.8,y-h*.35]],violet);
  line(c,[[x-r*.79,y-h*.7],[x,y-h*.82],[x+r*.86,y-h*.72]],white,3);
  poly(c,[[x+2,y-h*.77],[x+r*.58,y-h*.69],[x+2,y-h*.25]],cyan);
}
function singingArch(c,w) {
  arc(c,0,-16,88,133,Math.PI,tau,abyss,54);
  arc(c,0,-16,88,133,Math.PI,tau,'#394d88',46);
  arc(c,0,-16,88,133,Math.PI,tau,'#6886be',29);
  for(let i=0;i<13;i++) {
    const a=3.22+i*.247;
    const x=88*Math.cos(a),y=-16+133*Math.sin(a);
    rod(c,x-14*Math.cos(a),y-13*Math.sin(a),x+14*Math.cos(a),y+13*Math.sin(a),4,abyss);
    disk(c,x,y,4,i%2?algae:cyan,abyss);
  }
  for(const s of [-1,1]) {
    seaRock(c,s*89,-9,59,61,'#45519a');
    crystal(c,s*64,-16,13,57,wave);
  }
  glow(c,0,-89,96,'#57d2ffce');
  ellipse(c,0,-76,39,49,null,algae,2);
  crystal(c,0,-40,24,90,amethyst);
  reef(c,w);
}
function coralFan(c,x,y,h,tint) {
  c.save();c.translate(x,y);c.scale(h/98,h/98);c.lineCap='round';
  for(let i=-2;i<=2;i++) {
    const dx=i*21,dy=-90+Math.abs(i)*16;
    const pts=[[0,0],[i*8,-23],[dx,-42],[dx+7,dy]];
    for(const [color,width] of [[abyss,13],[tint,9],['#fff7fd95',3]])line(c,pts,color,width);
    disk(c,dx+7,dy,5,tint);disk(c,dx+6,dy-1,2,white);
    for(let j=-1;j<=1;j+=2) {
      const kx=dx+j*10,ky=dy+8;
      line(c,[[dx+4,dy+17],[kx,ky],[kx+j*3,ky-15]],tint,6);
      disk(c,kx+j*3,ky-15,4,cyan);
    }
  }
  c.restore();
}
function seaweed(c,w,h) {
  for(let i=-3;i<=3;i++) {
    const x=i*w*.114,y=-h*(1+i%3*.13);
    const pts=[[x,-7],[x+12,y*.39],[x-8,y*.65],[x+6,y]];
    line(c,pts,abyss,10);line(c,pts,i%2?jade:algae,6);
    for(let j=0;j<4;j++)ellipse(c,x+(j%2?-6:6),y*(.35+j*.17),4,12,j%2?lime:algae,null,1,j%2 ? .61 : -.61);
  }
}
function baySprite(c,b) {
  const {w,id}=b;
  if(id==='resonator')singingArch(c,w);
  else if(id==='pass') {
    for(const s of [-1,1])crystal(c,s*37,-6,9,73,b.opened?algae:peach);
    if(!b.opened) {
      for(let i=-2;i<=2;i++)crystal(c,i*12,-4,8,i%2?48:57,amethyst);
    }
  } else {
    if(id==='reef'||id==='shoal') {
      coralFan(c,-w*.16,-21,id==='reef'?141:86,peach);
      coralFan(c,w*.21,-15,id==='reef'?92:64,amethyst);
    } else if(id==='sponge'||id==='current') {
      for(let i=-2;i<=2;i++) {
        const x=i*w*.18,h=53+43*Math.cos(i*.82);
        bevel(c,x-9,-h+5,18,h-10,6,i%2?gold:coral,abyss);
        ellipse(c,x,-h+10,10,8,abyss,i%2?coral:peach,4);
      }
    } else if(id==='grove'||id==='weed')seaweed(c,w,id==='grove'?132:96);
    else if(id==='crystal'||id==='fin') {
      for(let j=-1;j<=1;j++)crystal(c,j*w*.25,-13,w*.17,j?69:105,j?wave:peach);
    } else {
      const n=Math.max(Math.floor(w/72),1);
      for(let i=0;i<n;i++) {
        const x=(i-(n-1)/2)*w*.29;
        seaRock(c,x,-16,w*.53,i===1&&id==='rock'?116:64,i%2?slate:'#254182');
      }
      coralFan(c,-w*.08,-25,id==='rock'?118:46,id==='shelf'?peach:algae);
    }
    reef(c,w);
  }
}
function bayAir(c,room,layout,time=0,{reducedMotion}={}) {
  const t=reducedMotion?0:time;
  frame(c,()=>{
    for(let i=0;i<163;i++) {
      const x=i*118%room.worldW+9*Math.sin(i+t),r=2+i%4,y=room.worldH-(i*149+t*(15+i%3*9))%room.worldH;
      disk(c,x,y,r,null,'#aff7ffab',1);rect(c,x-1,y-r,2,2,white);
    }
    for(let j=0;j<3;j++) {
      const u=(t*.33+j/3)%1;
      c.globalAlpha=1-u;
      ellipse(c,820,728,20+u*137,13+u*79,null,cyan,3);
    }
  });
}
// Inkwell. Hand-inked contours on a stippled paper wash. A wheel and
// a canvas pavilion mark the ford without needing actors or lettering.
const sepia='#3f2a28',wine='#842731',paper='#ffe8b7',vermilion='#da4940';
const sage='#789445',meadow='#acc96a',buff='#e4ac68',cloud='#eff4c6';
function scallop(c,x,y,w,tint) {
  ellipse(c,x,y,w*.55,w*.18,tint,sepia,3);
  for(let i=-1;i<=1;i++)ellipse(c,x+i*w*.27,y-7,w*.22,w*.18,tint);
}
function wildflowers(c,x,y,r) {
  const next=rand(821+x+y);
  for(let j=0;j<12;j++) {
    const xx=x+(next()-.5)*r,yy=y-next()*9;
    line(c,[[xx,yy+4],[xx+4,yy-5],[xx-1,yy-14]],sage,2);
    flower(c,xx-1,yy-15,4,j%3?paper:vermilion);
  }
}
function inkFloor(c,room,layout) {
  frame(c,()=>{
    const next=rand(722);
    rect(c,0,-FOOT,room.worldW,room.worldH,fade(c,0,0,0,room.worldH,'#efe0ab',meadow,'#7cbb7e'));
    for(let i=0;i<650;i++) {
      const x=next()*room.worldW,y=next()*room.worldH;
      ellipse(c,x,y,next()*132,23+next()*29,i%2?'#ffcd7835':'#3b70491d');
      if(i%4===0)wildflowers(c,x,y,83);
    }
    const river=[];
    for(let i=0;i<75;i++)river.push([i*42,716+159*Math.sin(i*.18)+63*Math.cos(.42*i)]);
    c.lineJoin='round';
    for(const [w,tint] of [[169,sage],[153,sepia],[148,buff],[133,cloud],[123,'#79c9c3'],[97,'#64b4bc']])line(c,river,tint,w);
    for(const [x,y] of river) {
      for(let j=0;j<8;j++) {
        const yy=y-32+next()*64;
        arc(c,x+next()*19,yy,5+next()*20,4,0,Math.PI,j%2?cloud:'#478ca2',2);
      }
    }
    roads(c,layout,[[sepia,13],['#bc7f50',9],['#ddb47d',2],['#f5d399',-8]],(l,r,id)=>{
      for(let x=19;x<l-22;x+=31) {
        const y=(next()-.5)*r;
        ellipse(c,x,y,6,3,'#cd995d');
        if(id==='bridge'||id==='bend') {
          rect(c,x-6,y-2,12,2,paper);rect(c,x+12,y+5,6,3,buff);
        }
      }
    });
    c.save();c.translate(820,808);c.rotate(-.08);
    for(let j=0;j<9;j++) {
      const y=-86+j*20;
      bevel(c,-51+j%2*4,y,103,22,6,'#a56546',sepia,3);
      rect(c,-38,y+4,80,3,'#e1a56e');
      for(const s of [-1,1])disk(c,s*37,y+12,3,sepia);
    }
    for(const s of [-1,1]) {
      rod(c,53*s,-91,53*s,98,8,'#92613d',sepia);
      for(const y of [-84,3,93])disk(c,s*53,y,9,buff,sepia,3);
    }
    c.restore();
    for(const [x,y,w] of [[646,718,94],[1039,611,74],[426,763,91],[970,893,71],[1158,848,80],[717,849,65]])wildflowers(c,x,y,w);
    flecks(c,room,24400,['#bc693523','#fff6df4a','#5a2a211e']);
  });
}
function paddle(c,x,y,r,t) {
  c.save();c.translate(x,y);c.rotate(t);
  disk(c,0,0,r,sepia,sepia,4);
  disk(c,0,0,r*.91,'#b57642',paper,2);disk(c,0,0,r*.74,'#4e3431',sepia,4);
  for(let i=0;i<10;i++) {
    rod(c,0,-r*.78,0,-r*.07,r*.1,buff,sepia);
    bevel(c,-r*.19,-r,r*.38,r*.22,3,vermilion,sepia,2);rect(c,-r*.15,-r*.95,.3*r,2,cloud);
    c.rotate(tau/10);
  }
  disk(c,0,0,r*.27,vermilion,sepia,3);disk(c,0,0,r*.12,cream,sepia);
  c.restore();
}
function dice(c,x,y,r,side) {
  c.save();c.translate(x,y);c.rotate(side*.15);
  bevel(c,-r,-r,r*2,r*2,9,buff,sepia,4);
  bevel(c,-r+3,-r+1,r*2-6,r*2-11,6,paper,sepia);
  for(const s of [-1,1]) {
    disk(c,s*r*.48,s*r*.42-5,r*.14,wine);
    if(side>0)disk(c,s*r*.48,-s*r*.42-5,r*.14,wine);
  }
  disk(c,0,-5,r*.14,sepia);c.restore();
}
function mill(c) {
  // Bell-shaped roof on a splayed timber frame.
  poly(c,[[-109,-8],[-82,-109],[14,-111],[38,-7]],paper,sepia,4);
  for(let j=0;j<6;j++)rect(c,-82,-17-j*15,99,2,'#dab479');
  for(const x of [-76,8])rod(c,x,-86,x-8,-10,7,'#c3844c',sepia);
  c.beginPath();c.moveTo(-124,-91);
  c.quadraticCurveTo(-75,-115,-53,-176);
  c.quadraticCurveTo(-2,-134,43,-88);
  c.quadraticCurveTo(-40,-101,-124,-91);c.closePath();
  fill(c,vermilion,sepia,4);
  arc(c,-48,-92,69,20,3.8,5.75,wine,5);
  rod(c,-109,-90,26,-90,7,buff,sepia);
  disk(c,-47,-126,20,paper,sepia,4);
  disk(c,-47,-126,13,'#5d97ac',sepia);
  rod(c,-60,-126,-34,-126,3,paper);rod(c,-47,-140,-47,-113,3,paper);
  bevel(c,-62,-68,37,62,11,'#8e5536',sepia,3);
  disk(c,-51,-32,4,gold,sepia);
  wildflowers(c,-91,-7,42);
}
function pavilion(c,w) {
  const r=w*.42;
  rect(c,-r,-93,2*r,85,paper);
  for(let i=-3;i<=3;i++)rect(c,i*r*.3-6,-92,12,77,vermilion);
  bevel(c,-22,-76,44,69,15,wine,sepia,3);
  for(const s of [-1,1])rod(c,s*r,-86,s*r,-9,6,gold,sepia);
  for(let i=-3;i<=3;i++) {
    const x=i*r*.3;
    poly(c,[[x-r*.16,-81],[0,-151],[x+r*.17,-81]],i%2?paper:vermilion,sepia,2);
    ellipse(c,x,-82,r*.16,13,i%2?paper:vermilion,sepia,2);
  }
  rod(c,0,-145,0,-180,4,sepia);
  poly(c,[[0,-178],[44,-167],[0,-155]],vermilion,sepia,3);
  for(const s of [-1,1])wildflowers(c,s*w*.31,-9,44);
}
function crookedShop(c,w) {
  const r=w*.42;
  poly(c,[[-r,-4],[-r+11,-97],[r-15,-110],[r,-4]],buff,sepia,4);
  bevel(c,-r*.73,-87,r*1.52,69,12,wine,sepia,4);
  for(let j=-1;j<2;j++) {
    const x=j*r*.48;
    disk(c,x,-58,11,j?gold:vermilion,sepia);
    rect(c,x-3,-75,5,8,leaf);
  }
  for(let j=-3;j<=3;j++) {
    const x=j*r*.27;
    poly(c,[[x-11,-83],[x-8,-127],[x+11,-127],[x+14,-83]],j%2?paper:'#5fadb1',sepia,2);
    arc(c,x,-83,r*.14,8,0,Math.PI,sepia,3);
  }
  rod(c,-r,-31,r,-31,9,paper,sepia);
  dice(c,0,-140,23,1);
}
function hedge(c,w) {
  for(const s of [-1,1]) {
    const x=w*.16*s;
    rod(c,x,-8,x+s*14,-76,9,cork,sepia);
    disk(c,x+s*8,-66,23,sage,sepia,3);
    disk(c,x+s*12,-85,21,meadow,sepia,3);
    disk(c,x+s*7,-94,7,cloud);
  }
  scallop(c,0,-15,w,sage);wildflowers(c,0,-10,w*.77);
}
function inkSprite(c,b) {
  const {w,id}=b;
  if(id==='mill')mill(c);
  else if(id==='tent')pavilion(c,w);
  else if(id==='shop')crookedShop(c,w);
  else if(id==='die') {
    for(let j=-1;j<=1;j++)dice(c,65*j,-43,32,j===1?1:-1);
  } else if(id==='wheel') {
    for(const s of [-1,1])rod(c,0,-91,s*48,-8,9,cork,sepia);
    paddle(c,0,-85,59,0);
  } else if(id==='pass'||id==='flag') {
    for(const s of [-1,1]) {
      const x=s*w*.41;
      rod(c,x,-9,x,-74,9,paper,sepia);
      for(let i=0;i<4;i++)rod(c,x-5,-23-i*14,x+5,-30-i*14,5,vermilion);
      disk(c,x,-77,11,b.opened?lime:red,sepia,3);
    }
    if(!b.opened) {
      rod(c,-w*.4,-48,w*.4,-48,17,wine,sepia);
      dice(c,0,-44,17,1);
    }
  } else if(id==='kettle'||id==='booth') {
    ellipse(c,0,-49,w*.43,44,'#4b91a1',sepia,4);
    ellipse(c,0,-89,w*.32,9,paper,sepia,4);
    disk(c,0,-102,11,vermilion,sepia,3);
    mullion(c,-19,-74,38,38,gold);
    scallop(c,0,-13,w*.87,sage);
  } else hedge(c,w);
}
function inkAir(c,room,layout,time=0,{reducedMotion}={}) {
  const t=reducedMotion?0:time;
  frame(c,()=>{
    for(let i=0;i<96;i++) {
      const x=(i*167+t*13)%room.worldW,y=i*119%room.worldH+9*Math.sin(t+i);
      ellipse(c,x,y,4,2,'#fffadaaf',null,1,t+i);
    }
  });
}
// Savanna Central. Parallel concourses for three sizes converge on a
// single station clock. Small entrances stay visible below the broad roof.
const bottle='#20565c',walnut='#5f3d37',sun='#efb943',cocoa='#90573b';
const tile='#efd197',glass='#51aab7',turquoise='#0c897d';
function terrazzo(c,x,y,r) {
  c.save();c.translate(x,y);c.scale(1,.53);
  disk(c,0,0,r,bottle,walnut,6);
  disk(c,0,0,r*.91,tile,sun,6);
  for(let i=0;i<16;i++) {
    poly(c,[[0,-r*.78],[r*.14,-r*.33],[0,-r*.11],[-r*.11,-r*.38]],i%2?cocoa:turquoise);
    rect(c,-3,-r*.89,6,r*.12,cream);
    c.rotate(tau/16);
  }
  disk(c,0,0,r*.25,cream,bottle,3);
  disk(c,0,0,r*.14,sun);
  c.restore();
}
function stationFloor(c,room,layout) {
  frame(c,()=>{
    rect(c,0,-FOOT,room.worldW,room.worldH,'#467868');
    for(let i=0;i<26;i++)for(let j=0;j<25;j++) {
      const x=-30+i*125+(j%2?38:0),y=-49+j*82;
      rect(c,x,y,122,80,(i+j)%3?'#619d7c':'#80af7e');
      poly(c,[[x+61,y+16],[x+99,y+40],[x+61,y+63],[x+23,y+40]],'#77ab7e','#9ba669',3);
      rect(c,x+49,y+38,26,3,'#628b67');
    }
    for(const y of [212,441,928,1314,1510]) {
      rect(c,0,y,room.worldW,49,walnut);
      for(let x=0;x<room.worldW;x+=22)rect(c,x,y,10,49,'#b17f54');
      for(const u of [y+7,y+35]) {
        rect(c,0,u,room.worldW,6,bottle);rect(c,0,u,room.worldW,2,cream);
      }
    }
    islands(c,layout,'#b67b50',cream);
    roads(c,layout,[[walnut,21],[sun,14],[bottle,9],['#ffe9b9',4],[tile,-9]],(l,r,id)=>{
      for(let x=36;x<l-21;x+=33) {
        rect(c,x,4-r,2,r*2-8,'#ca966a');
        for(const y of [8-r,r-8])rect(c,x-4,y-2,9,4,cocoa);
        if(['train','local','express','kids'].includes(id)) {
          const tint=id==='local'?turquoise:id==='kids'?hibiscus:cocoa;
          disk(c,x,0,Math.min(11,r*.23),tint,cream,2);
          rect(c,x-3,-1,6,2,paper);
        }
      }
    });
    // Three different gauges of wayfinding marks are repeated in the
    // mosaic before the main entrance.
    for(const [x,r,col] of [[691,7,hibiscus],[785,13,turquoise],[934,19,cocoa]]) {
      for(let j=0;j<3;j++) {
        const y=559+j*28;
        poly(c,[[x-r,y],[x,y-r*.64],[x+r,y],[x+r,y+5],[x,y-r*.64+5],[x-r,y+5]],col,cream,1);
      }
    }
    for(const [x,y,r] of [[820,747,163],[325,589,68],[1437,812,70],[580,152,52],[998,557,69]])terrazzo(c,x,y,r);
    flecks(c,room,6500,['#f6edd275','#59351e2b']);
  });
}
function clockDial(c,x,y,r,t) {
  disk(c,x,y,r,bottle,walnut,3);disk(c,x,y,r*.84,cream,sun,2);
  c.save();c.translate(x,y);
  for(let j=0;j<12;j++) {
    rect(c,-1,-r*.75,2,r*.18,bottle);c.rotate(tau/12);
  }
  rod(c,0,0,-r*.44,2,3,walnut);
  rod(c,0,0,r*.58*Math.cos(t),r*.58*Math.sin(t),2,cocoa);
  disk(c,0,0,r*.08,sun);c.restore();
}
function vault(c,x,y,w,h,tint) {
  const shape=fade(c,x-w/2,y,w,-h,bottle,tint,glass);
  c.beginPath();c.moveTo(x-w/2,y);c.lineTo(x-w/2,y-h+w/2);
  c.arc(x,y-h+w/2,w/2,Math.PI,tau);c.lineTo(x+w/2,y);c.closePath();
  fill(c,shape,walnut,3);
  const mid=y-h+w/2;
  for(let j=-1;j<=1;j++)rect(c,x+w*j*.27-2,mid,4,h-w/2,sun);
  arc(c,x,mid,w*.38,w*.38,Math.PI,tau,cream,3);
  rect(c,x-w*.48,mid,w*.96,4,cream);
  line(c,[[x-w*.25,y-11],[x+w*.31,mid+4]],'#fff9cd81',4);
}
function mainHall(c) {
  const facade=fade(c,-108,0,216,0,cocoa,tile,cream,tile,cocoa);
  bevel(c,-125,-109,250,101,12,facade,walnut,4);
  ellipse(c,0,-101,108,76,glass,bottle,4);
  for(let i=0;i<4;i++)ellipse(c,0,-101,21+i*20,74,null,bottle,4);
  arc(c,0,-101,103,71,Math.PI,tau,sun,4);
  for(let y=-122;y<-78;y+=18)rect(c,-103,y,206,5,bottle);
  bevel(c,-136,-118,272,25,8,bottle,walnut,3);
  rect(c,-125,-108,250,6,sun);
  for(let j=-2;j<=2;j++) {
    const w=[76,48,26][Math.abs(j)],h=[106,77,51][Math.abs(j)];
    vault(c,Math.sign(j)*(j===0?0:Math.abs(j)===1?73:116),-15,w,h,turquoise);
  }
  for(const s of [-1,1]) {
    const x=s*94;
    rod(c,x,-109,x+s*23,-135,12,bottle,walnut);
    disk(c,x+s*23,-136,10,sun,walnut);
    for(let k=0;k<4;k++)rect(c,s*(37+k*17)-6,-113,11,5,cream);
  }
  bevel(c,-134,-17,268,15,5,cocoa,walnut);
  rect(c,-125,-13,250,5,cream);
}
function trainCar(c,w,id) {
  const body=id==='local'?turquoise:id==='platform'?cocoa:'#d26042';
  const h=id==='local'?95:120;
  for(const s of [-1,1]) {
    disk(c,s*w*.31,-17,17,bottle,ink,3);disk(c,s*w*.31,-17,8,slate);
  }
  bevel(c,-w*.49,-h,w*.98,h-21,22,body,walnut,4);
  bevel(c,-w*.44,7-h,w*.88,20,7,sun,walnut);
  for(let i=-2;i<=2;i++) {
    const x=i*w*.17;
    bevel(c,x-w*.074,20-h,w*.148,h-57,7,bottle,walnut);
    rect(c,x-w*.058,24-h,w*.116,h-66,glass);
    line(c,[[x-w*.037,46-h],[x+w*.031,29-h]],skyBlue,3);
  }
  rect(c,-w*.45,-39,w*.9,6,cream);
  rect(c,-w*.33,13-h,w*.56,3,cream);
  for(const s of [-1,1])disk(c,s*w*.31,-17,4,sun);
  for(const x of [-w*.4,w*.34])paintLight(c,x,-30,10,5,sun);
  if(id==='express') {
    rod(c,-25,-h,9,-h-21,4,bottle);
    rod(c,9,-h-21,36,-h,4,bottle);
    rod(c,-23,-h-21,27,-h-21,4,walnut);
  }
}
const skyBlue='#b9ffff';
function timetable(c,w,id) {
  for(const s of [-1,1])rod(c,s*w*.33,-58,s*w*.33,-4,9,cocoa,walnut);
  bevel(c,-w*.48,-106,w*.96,76,8,bottle,walnut,3);
  for(let j=0;j<6;j++) {
    const y=-94+j*9;
    rect(c,-w*.39,y,6,5,j%3?sun:hibiscus);
    rect(c,-w*.25,y,w*(.28+Math.sin(j)*.04),3,cream);
    rect(c,w*.17,y,w*.2,4,j%2?glass:cream);
  }
  if(id==='tickets')bevel(c,-w*.54,-113,w*1.08,14,5,sun,walnut);
}
function acacia(c,w) {
  basin(c,0,-16,w*.47,13,16,cocoa,turquoise,walnut);
  for(let j=-2;j<=2;j++) {
    const x=j*w*.17;
    const h=121-17*Math.abs(j);
    line(c,[[0,-34],[j*7,-66],[x,-h]],walnut,9);
    greenLeaves(c,x,-h,18,pine);
  }
  wildflowers(c,0,-30,w*.62);
}
function stationSprite(c,b) {
  const {w,id}=b;
  if(id==='canopy')mainHall(c);
  else if(['local','express','platform'].includes(id))trainCar(c,w,id);
  else if(id==='pass') {
    for(const x of [-44,44]) {
      bevel(c,x-10,-68,20,64,5,bottle,walnut);
      disk(c,x,-66,10,b.opened?lime:orange,walnut);
    }
    if(!b.opened) {
      for(let i=-1;i<=1;i++)vault(c,i*22,-7,22,i?36:49,turquoise);
      rod(c,-36,-25,36,-25,6,sun,walnut);
    }
  } else if(id==='clock') {
    rod(c,0,-98,0,-12,14,bottle,walnut);
    bevel(c,-w*.36,-21,w*.72,19,6,cocoa,walnut);
    clockDial(c,0,-101,41,1.3);
  } else if(id==='bench') {
    for(const x of [-84,0,84])rod(c,x,-51,x,-7,7,bottle,walnut);
    for(const y of [-74,-55,-33])bevel(c,-w*.49,y,w*.98,19,6,cocoa,walnut);
    for(let j=-4;j<=4;j++)rect(c,j*25,-70,5,28,sun);
  } else if(b.kind==='planter')acacia(c,w);
  else timetable(c,w,id);
}
function stationAir(c,room,layout,time=0,{reducedMotion}={}) {
  const t=reducedMotion?0:time;
  frame(c,()=>{
    for(let j=0;j<76;j++) {
      const x=(j*171+t*23)%room.worldW,y=j*191%room.worldH+7*Math.sin(t+j);
      ellipse(c,x,y,5,2,j%2?'#fdf08aab':'#bde575ac',null,1,t+j);
    }
  });
}
// Cache each painted silhouette by its own id. Live accents remain local
// to the same contact point; walking behind an object fades both layers.
const cache=new WeakMap();
function painter(draw) {
  return (ctx,room,b,time=0,{player,reducedMotion}={})=>{
    const foot=b.y+b.h/2,t=reducedMotion?0:time;
    ctx.save();ctx.translate(b.x,foot+FOOT);
    if(player && player.y<foot && player.y>foot-216 && Math.abs(player.x-b.x)<b.w/2+21)ctx.globalAlpha*=.35;
    if(!b.opened)ellipse(ctx,0,-10,b.w*.54,18,'#03061285');
    let sprites=cache.get(ctx);
    if(!sprites||sprites.draw!==draw) {
      sprites={draw,images:new Map()};
      cache.set(ctx,sprites);
    }
    const key=b.opened?'open':b.id;
    const mid=Math.ceil(b.w/2)+65,base=256;
    let layer=sprites.images.get(key);
    if(!layer&&ctx.canvas?.ownerDocument) {
      const tile=ctx.canvas.ownerDocument.createElement('canvas');
      tile.width=2*mid;tile.height=base+39;
      const brush=tile.getContext('2d');
      if(brush) {
        brush.translate(mid,base);draw(brush,b);layer=tile;
        sprites.images.set(key,layer);
      }
    }
    if(layer)ctx.drawImage(layer,-mid,-base);
    else {ctx.save();draw(ctx,b);ctx.restore();}
    if(b.id==='slip')for(const s of [-1,1])propeller(ctx,s*87,-77,36,t*s*1.6);
    else if(b.id==='academy') {
      rod(ctx,1,-107,1+12*Math.cos(t*.32),-107+12*Math.sin(t*.32),1,ruby);
    } else if(b.id==='uplink') {
      rect(ctx,-67,-140+t*18%90,134,2,'#b3ffffac');
    } else if(b.id==='lanai') {
      const sway=2*Math.sin(t*1.7);
      rod(ctx,49,-96,49+sway,-72,2,umber);disk(ctx,49+sway,-67,6,hibiscus,umber);
    } else if(b.id==='resonator')glow(ctx,0,-80,32+9*Math.sin(t*2),'#f4cbff96');
    else if(b.id==='mill')paddle(ctx,61,-74,69,t*.31);
    else if(draw===stationSprite&&b.id==='canopy')clockDial(ctx,0,-133,41,t*.34);
    ctx.restore();
  };
}
export default {
  'Beyond Good & Evil':{
    plan:hillys,ground:canalFloor,prop:painter(canalSprite),air:canalAir,
    brief:'Sur les canaux d’Hillys, placer l’atelier des aéroglisseurs à la pointe d’un quai de pierre, entre la citerne et les hangars. La passerelle des ouvriers descend vers l’hélice peinte sur le ponton. Suivre la longue berge ouest pour éviter l’écluse, puis rejoindre la navette par la jetée basse. Séparer l’eau verte, les reflets des toitures, les plots de pierre, les planches cloutées et les marques de circulation.',
    sprites:{
      slip:'Cale de réparation. Suspendre un aéroglisseur de chantier vert jade entre deux piliers bleu pétrole, sous une traverse rivetée. Isoler les deux hélices autour de la verrière bombée, le pare-chocs et les phares citron.',
      silo:'Citerne du vieux quai. Large cuve cylindrique aux flancs vert-de-gris, trois cerclages de laiton, hublot sombre au reflet turquoise et trio de soupapes sur la calotte rouille.',
      station:'Remise du canal. Façade bleu pétrole à toit bas de tôle rouge plissée et cinq lucarnes ambrées. Encadrer la porte à lames vertes de deux lampes jaunes.',
      tower:'Tour des vannes. Réservoir étroit et haut en métal nervuré, ceinturé de bandes dorées et coiffé de trois tuyaux courts à couvercle rouge, œil de verre au milieu.',
      winch:'Grue du bassin ouest. Petit mât de laiton, flèche contreventée par un bras rouille, câble unique et crochet lourd au-dessus de la semelle d’acier.',
      vent:'Purge du canal supérieur. Petite bonbonne trapue à bouchons saillants, surfaces de cuivre teintées de vert et gros regard de verre bleu sur le devant.',
      quay:'Casiers d’embarquement. Quatre coffres de fret bleu pétrole et rouille à angles biseautés, grilles de métal vert à l’avant et gros rivets dorés au pied.',
      skiff:'Navette de livraison. Coque rouge élancée vers la droite, liseré ivoire, cabine vert d’eau à longue vitre et petit ventilateur apparent sur le tableau arrière.',
      beam:'Butée de l’écluse. Un caisson trapu de métal bleu, bord saillant, façade creuse à lamelles vert jade et petits boulons de laiton sur le bandeau inférieur.',
      hook:'Palan des ouvriers. Mât étroit à renfort diagonal ocre et poutre libre à droite, crochet doré sur fond sombre au-dessus du marquage de manutention.',
      stack:'Rangement des douanes. Deux coffres ventilés accolés dont l’un est couleur de rouille et l’autre bleu sombre, arêtes noires épaisses et rivets alignés.',
      reed:'Roseaux de la darse. Masse en éventail de neuf feuilles vertes pointues avec de hautes inflorescences crème et miel sur un petit îlot sombre.',
      pass:'Écluse de l’atelier. Fermée, volet vert à claire-voie et bande diagonale noire et jaune entre deux balises rouges. Ouverte, escamoter le volet et allumer deux témoins vert clair.'
    }
  },
  Discworld:{
    plan:ankh,ground:ankhFloor,prop:painter(ankhSprite),air:ankhAir,
    brief:'À Ankh-Morpork, élargir le pont de cuivre entre deux rangées de parapets. Les statues dorées surveillent les pavés face aux tours de l’Université de l’Invisible. À gauche, la rue du marché se resserre autour des maisons penchées. À droite, la berge du théâtre permet d’éviter la herse. Isoler la rivière épaisse vert olive, les bulles, le pavage irrégulier et les lanternes aux fenêtres.',
    sprites:{
      academy:'Université de l’Invisible. Trois tours de pierre fauve aux toits pointus violets recourbés, adossées à un bâtiment à colombage. Garder l’horloge ronde sous le toit le plus haut et dégager la porte bardée de bois.',
      roof:'Rue des façades penchées. Deux maisons à pans de bois qui s’écartent vers le sommet, toits rouge et ardoise, petites cheminées, enduit couleur paille et fenêtres à quatre carreaux éclairés.',
      theatre:'Théâtre de la rive. Cinq colonnes crème cannelées contre un mur rouge vin, fronton triangulaire à médaillon de cuivre et rangée de lampes sous la corniche.',
      brew:'Brasserie des trois tours. Resserrer trois cheminées rondes aux chapeaux violets sur des fûts de brique, la plus haute au milieu, cerceaux bruns et fenêtres dorées.',
      shop:'Boutiques du gué. Accoler deux échoppes irrégulières à toiture brique et ardoise. Dessiner leurs colombages à contre-pente et de petites portes de bois foncé à bouton doré.',
      book:'Librairie du méandre. Grande devanture basse à montants de bois brun, toiture prune inclinée, deux fenêtres jaune miel et cheminée de brique rejetée vers la droite.',
      pump:'Pompes de la rivière. Trois petites tours de maçonnerie serrées sous des cônes de tuiles prune, colliers de bois contrastés et hublots carrés éclairés de l’intérieur.',
      hippo:'Hippopotame de la rive ouest. Sculpture de cuivre doré tournée vers la droite, dos poli, deux oreilles rondes, large mufle et deux défenses claires. Poser les pieds courts sur un piédestal gravé.',
      crown:'Hippopotame de la rive est. Orienter vers la gauche la silhouette ramassée de bronze, tête massive aux narines saillantes, dos couleur miel et socle de pierre à corniche de cuivre.',
      boat:'Barque de l’Ankh. Coque basse en planches épaisses teintes de brun, bord de nage clair et longue rame posée de biais au-dessus du plat-bord.',
      inn:'Auberge de la herse. Maison étroite de guingois à pignon d’ardoise et petite cheminée de brique, deux baies à croisée et poutres brunes sous les fenêtres.',
      abutment:'Logette du péage. Petit corps de garde à toit bleu ardoise, croisillons de chêne bien visibles sur l’enduit crème et porte à un vantail.',
      pass:'Herse du méandre. Fermée, barres de fer pointues maintenues par un madrier entre deux minces tourelles violettes. Ouverte, relever la herse et le madrier en laissant les deux tours.'
    }
  },
  'Ghost in the Shell':{
    plan:newport,ground:cityFloor,prop:painter(citySprite),air:cityAir,
    brief:'Dédoubler la voie sur les canaux de New Port City. Les verrières du centre font face à une vedette de service et les coursives étagées du nord relient les relais. Dans la ruelle occidentale, rejoindre le passage à niveau par la berge basse si l’écran de contrôle est rouge. Isoler l’eau bleu nuit, les reflets des tubes roses, le pont mouillé, les hologrammes et la pluie oblique.',
    sprites:{
      stack:'Îlot des antennes. Entasser trois façades indigo de hauteurs différentes avec escaliers métalliques extérieurs, pièces éclairées au hasard et enseignes verticales fuchsia et cyan en motifs géométriques.',
      arcade:'Galerie nocturne. Immeuble haut aux fenêtres d’ambre, deux enseignes rouges et roses sur des supports latéraux, trois panneaux lumineux derrière la vitrine basse et aérien de toit.',
      uplink:'Relais du canal. Grand poisson géométrique de lumière cyan projeté devant une façade sombre, queue fourchue et vitre striée dans un cadre lumineux. Isoler le trait horizontal de balayage.',
      dock:'Local de la darse. Trois casiers de tôle violet et indigo avec évents horizontaux superposés, porte biseautée et barre de contrôle cyan ou rose sous chaque grille.',
      screen:'Écran haut de la passerelle. Petite tour étroite à baies turquoise. Suspendre contre la façade un panneau transparent fuchsia au motif de poisson, cerclé de lumière.',
      dish:'Récepteur du quai. Parabole elliptique bleu nuit orientée en biais au-dessus d’une petite cabine, liseré turquoise, tige triangulaire et capteur rouge déporté à gauche.',
      roof:'Gaine de la terrasse haute. Caisson indigo à coins coupés, grande grille d’aération en retrait et tube lumineux cyan au ras de la base.',
      launch:'Vedette de nuit. Longue coque violacée soulignée de cyan, étrave relevée à droite, cabine basse aux baies éclairées turquoise et or sous une fine barre corail.',
      vents:'Batterie de refroidissement. Trois caissons indigo et mauve réunis par des flancs sombres, ouïes horizontales bleu acier et tubes lumineux alternant turquoise et rose.',
      canopy:'Appui intérieur de la coursive. Boîtier bleu sombre à façade ventilée avec rainures violet nuit, mince luminaire cyan en bas du panneau.',
      grid:'Armoire de contrôle. Large coffre bas à panneau d’acier strié, large ouverture de ventilation étagée sur l’avant et petite lampe turquoise sous la grille.',
      quay:'Tour du débarcadère. Étages étroits à fenêtres jaunes, enseignes cyan et fuchsia aux angles, long néon doré au-dessus de trois baies de boutique et antenne en toiture.',
      bar:'Comptoir de la rive. Petite façade de nuit aux étages rose fluo, baie chaude en partie basse et panneaux suspendus aux motifs abstraits vert d’eau et fuchsia.',
      pass:'Rideau du contrôle. Fermé, écran rose translucide à bandes et trait blanc horizontal entre deux bornes sombres. Ouvert, retirer la projection et éclairer les bornes en turquoise.'
    }
  },
  'Lilo & Stitch':{
    plan:kauai,ground:beachFloor,prop:painter(beachSprite),air:beachAir,
    brief:'À Kauai, dessiner le sentier de la maison dans le sable blond. De petites empreintes remontent depuis les rouleaux entre les planches et les palmiers. La promenade basse suit la houle tandis que le chemin intérieur évite la barrière près du bosquet. Détacher les massifs de basalte, les fleurs, les deux épaisseurs d’écume et le sable humide pour que le rivage reste lisible.',
    sprites:{
      lanai:'Maison sur pilotis. Façade corail et étage crème sous deux toitures rouges à larges débords. Balcon à balustres blancs, fenêtres bleu lagon, quatre marches, petit fanion et massifs d’hibiscus de part et d’autre.',
      surf:'Planches du club. Cinq grandes planches de surf en éventail, de la plus haute turquoise au centre aux deux petites corail, doubles traverses en bois et chevrons peints sous les pointes.',
      palms:'Cocotiers du sentier. Un tronc haut incliné à droite et un autre plus court à gauche, couronnes de palmes dentelées et noix brunes au-dessus de feuilles et petites fleurs.',
      hut:'Bungalow du rivage. Petite construction corail sur pilotis avec toit en pente de couleur brique, véranda à barreaux clairs, porte verte et fenêtres océaniques entre deux haies.',
      garden:'Jardin du chemin haut. Deux cocotiers de tailles voisines, troncs tachetés, touffe basse vert foncé aux petites fleurs blanches et corail, reflets citron sur les feuilles.',
      grove:'Palmes de la crête. Double bouquet de feuilles découpées sur deux troncs courts et arqués, noix de coco foncées et haie vert profond sur le devant.',
      shade:'Ombre du chemin est. Un cocotier solitaire au tronc coudé, feuilles jaune vert et vert foncé autour de trois noix brunes, petite touffe fleurie au pied.',
      boards:'Planches de la marée basse. Rang de cinq planches courtes aux bandes contrastées, pointe turquoise au centre, deux taquets de bois horizontaux devant les talons.',
      volcanic:'Récif de basalte. Neuf blocs gris bleuté aux arêtes de lumière froide, superposés en une barrière basse. Souligner les pans tournés vers le large par des reflets vert pâle.',
      bouquet:'Massif du portillon. Quelques touffes denses en camaïeu de verts, pétales d’hibiscus couleur corail et petites fleurs crème disposées sur deux plans.',
      post:'Panneau du chemin. Deux piquets de bois ronds surmontés d’hibiscus rouges, une épaisse traverse au milieu et un cordon clair en V accroché à ses extrémités.',
      rock:'Pierres de la plage ouest. Petit amas de roches volcaniques anguleuses érodées par la houle, gris ardoise, rehauts gris vert sur les cassures et base sombre aplatie.',
      pass:'Portillon de la plage. Fermé, traverse en bois et corde blanche entre des piquets fleuris de rouge. Ouvert, retirer traverse et corde, passer les deux fleurs au vert tendre.'
    }
  },
  'Ecco the Dolphin':{
    plan:echoes,ground:bayFloor,prop:painter(baySprite),air:bayAir,
    brief:'Sous la baie, ouvrir un large courant turquoise entre deux pentes de récif et l’arche de résonance. Les rubans de courant convergent sur une rosace à cinq branches. Le chenal de gauche permet de contourner le barrage de cristaux puis de rejoindre la passe du sud. Isoler les eaux profondes, les rais de soleil, les crêtes des courants, les bulles et les cercles de l’écho.',
    sprites:{
      resonator:'Arche de résonance. Voûte de pierre bleu violet avec treize incrustations aquatiques, suspendre une pointe d’améthyste au centre d’un halo bleu et placer deux petits prismes sur les rochers au pied.',
      reef:'Récif des échos. Deux éventails de corail ramifié, rose saumon à gauche et mauve à droite, pointes cyan et excroissances claires sur un socle de roche indigo.',
      rock:'Crête du large. Trois pans de roche bleu acier, haut bloc à facettes au milieu et grand corail turquoise au premier plan sur des pierres sombres.',
      grove:'Forêt d’algues. Sept longs rubans légèrement ondulés entre le vert de jade et le turquoise, feuilles en fuseau vert tendre et galets bleus au pied.',
      crystal:'Balise de la baie. Grand prisme saumon entouré de deux pointes bleues plus courtes, facettes violettes et éclats cyan bien délimités au-dessus du récif.',
      sponge:'Éponges du haut-fond. Cinq cylindres de corail jaune et rose de tailles graduées, ouverture ovale sombre à bord vif sur chacun et socle minéral bleu nuit.',
      current:'Cheminées de la passe. Cinq tubes orangés et jaunes disposés en éventail serré entre des pierres d’un bleu profond, ouvertures sombres lisibles depuis le dessus.',
      shoal:'Jardin de la baie basse. Coraux roses et violets plus courts au-dessus d’une barre rocheuse, branches douces arrondies à petits points bleu pâle.',
      shelf:'Table de corail. Long éboulis bleu à faces planes éclairées du dessus, trois dalles en arrière et une petite branche de corail rose décalée vers la gauche.',
      shell:'Coquille du chenal. Étroit récif de pierre indigo, gerbe de petites branches turquoise en guise de couronne et pointes nacrées au bord supérieur.',
      fin:'Épine de la passe. Trois lames de cristal serrées, haute aiguille rose au centre et deux petites pointes bleues sur un socle de galets améthyste.',
      weed:'Herbier des courants. Touffe d’algues courtes à feuilles vert citron dispersées le long de tiges bleu vert, enraciner le massif dans une rangée de rochers.',
      pass:'Barrage cristallin. Fermé, cinq petites pointes violettes de hauteurs alternées entre deux grands cristaux roses. Ouvert, abaisser les cinq pointes et faire luire les deux balises turquoise.'
    }
  },
  Cuphead:{
    plan:inkwell,ground:inkFloor,prop:painter(inkSprite),air:inkAir,
    brief:'Sur les berges d’Inkwell Isle, faire serpenter une rivière peinte à l’encre sépia derrière les prés piquetés de fleurs. Un petit pont en biais conduit au moulin entre le kiosque aux dés et le chapiteau. L’allée des attractions contourne le portillon rayé par l’intérieur. Séparer le grain du papier, les lavis dans le pré, les vaguelettes et les planches aux contours irréguliers.',
    sprites:{
      mill:'Moulin du gué. Murs crème légèrement évasés, toit de tuile vermillon en cloche, fenêtre ronde à croisée et porte de bois. Isoler la grande roue à dix palettes rouges montée sur la droite.',
      shop:'Kiosque aux dés. Comptoir ocre à trois accessoires ronds, store rayé crème et bleu pastel et dé ivoire posé de travers en guise d’enseigne. Contours sépia épais.',
      tent:'Chapiteau des berges. Bandes rouges et crème convergeant vers le mât à fanion, bordure de festons ronds, ouverture lie-de-vin et petites fleurs sauvages au pied des piquets.',
      wheel:'Rouet de la fête. Roue de bois à dix rayons sur deux pieds obliques, moyeu rouge et blanc et petites palettes rectangulaires bordées de crème.',
      kettle:'Pavillon rond du méandre. Volume ovoïde bleu pétrole, couronne ovale et bouton rouge au sommet, petite fenêtre de quatre carreaux dorés et haie basse en festons.',
      reeds:'Massif des berges. Arbrisseaux à cimes rondes en deux étages sur troncs écartés, larges feuilles vert mousse à la base et brassée de fleurs rouges et claires.',
      topiary:'Topiaire du chemin. Deux petites cimes vert tendre aux reflets crème montées sur des branches en V, silhouette compacte au-dessus de feuilles ourlées de brun.',
      trunk:'Bosquet du pont. Deux troncs en biais portant des boules de verdure aux sommets pâles, haie basse festonnée avec petites fleurs couleur vermillon dans le bas.',
      die:'Dés de la rive sud. Trois grands dés aux angles émoussés, ivoire et miel, ombre de tranche ocre et points bordeaux. Incliner les deux premiers vers la gauche et le dernier vers la droite.',
      flag:'Borne de la piste. Petit dé à cinq points fixé sur une barre de bois rouge, deux piquets à rayures obliques rouge et crème et embouts ronds assortis.',
      reed:'Buis de la passerelle. Petite touffe verte basse surmontée de deux tiges à cime ronde, ombres vert olive et quelques fleurs blanches en frise au premier plan.',
      booth:'Guérite du sentier. Petite loge de forme ronde en bleu grisé, fenêtre jaune à croisillon brun, bouton laqué rouge et feuillage en bas de façade.',
      pass:'Portillon des dés. Fermé, traverse bordeaux et dé à cinq points entre deux piquets rayés à embout rouge. Ouvert, retirer le dé et la traverse, repeindre les embouts en vert.'
    }
  },
  Zootopia:{
    plan:central,ground:stationFloor,prop:painter(stationSprite),air:stationAir,
    brief:'À Savanna Central, guider les voyageurs de trois tailles depuis la rosace jusqu’aux cinq portes du hall. Le petit chemin à points corail se glisse entre la ligne turquoise et l’allée large. Passer par le quai du train express pour contourner les portillons de l’est. Séparer les rails parallèles, les dalles de terrasse, les marquages propres aux gabarits et les grands médaillons de mosaïque.',
    sprites:{
      canopy:'Grande gare. Coupole de verre bleu-vert nervurée d’or, horloge au sommet et cinq arches qui rétrécissent du centre vers les côtés. Contraster les portes minuscules avec la travée monumentale et isoler les aiguilles.',
      local:'Rame locale. Courte voiture turquoise aux angles biseautés, cinq vitres bleues à reflets obliques, haute frise jaune, petites roues sombres et feux ambrés.',
      express:'Rame express. Grande voiture corail à cinq hautes baies en retrait, filet crème horizontal, bande de toiture dorée et petit pantographe de métal sombre.',
      tree:'Acacia de la gare. Tronc en éventail sur une vasque elliptique, cinq bouquets de feuilles vert bouteille, touches de vert pâle et petites fleurs le long du rebord.',
      clock:'Horloge de quai. Grand cadran ivoire à douze repères, cercles vert profond et or sur un pied unique de métal sombre, socle en pierre ocre.',
      platform:'Voiture de desserte. Large wagon couleur cannelle à cinq baies hautes et à roues écartées, rebord jaune, phares bas et reflets en diagonale sur les vitres.',
      map:'Plan de la correspondance. Plaque horizontale vert sombre portée par deux pieds de bois, six lignes de direction couleur crème accompagnées de points de couleur et de repères turquoise.',
      palm:'Jardinière du tram. Plusieurs branches brunes montant d’une vasque en terre cuite, rassembler les feuilles en une couronne étagée et souligner le pied d’un ruban de fleurs.',
      bench:'Banc de la rotonde. Trois longues lames de bois vernies, dossier à neuf attaches de métal jaune et trois pieds vert sombre suffisamment espacés pour dégager le dessous.',
      tickets:'Guichet des correspondances. Table de lecture à six rangées de petits signaux corail et or sur un fond vert bouteille sous un auvent court couleur safran.',
      reader:'Lecteur de billets. Petit tableau étroit à deux pieds, aligner repères colorés à gauche, traits crème et cases turquoise sur six niveaux lisibles.',
      bush:'Bosquet de la sortie. Cime en éventail de cinq branches aux feuilles vert sombre et citron, coupe de terre brune à bord vert et petite haie fleurie.',
      pass:'Portillons de transit. Fermés, trois battants vitrés de tailles différentes sous une barre horizontale jaune, témoins orange. Ouverts, escamoter les trois battants et la barre, allumer deux voyants verts.'
    }
  }
};
