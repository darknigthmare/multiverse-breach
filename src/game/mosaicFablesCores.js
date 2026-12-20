import { path, block, run, site } from './mosaicStreetPlans.js';
import { STREET_ROUTES } from './mosaicStreetRoutes.js';
import { MOSAIC_PERSON_FOOT_OFFSET as FOOT } from './mosaicCityRuntime.js';
import { drawBiomeGround } from './mosaicBiomeGround.js';

const manor='Tintin', court='Kaamelott', keep='Le Donjon de Naheulbeuk', grove='The Smurfs';
const inn='Wakfu', rift='Reflets d’Acide', castle='Les Visiteurs', island='Famille Pirate';
const gate=(x,y,w=110)=>block('pass','gate',x,y,w,42);
const house=(id,x,y,w,h)=>block(id,'kiosk',x,y,w,h);
const tall=(id,x,y,w,h)=>block(id,'tower',x,y,w,h);
const garden=(id,x,y,w,h)=>block(id,'planter',x,y,w,h);
const rock=(id,x,y,w,h)=>block(id,'plinth',x,y,w,h);
function course(world,north,indices) {
  return run(...STREET_ROUTES[world].slice(3),...indices.map(i=>north[i]));
}

// Double garden galleries. In the east the wrought-iron grille opens a
// straight descent from the lime trees to the end of the gravel carriageway.
function estate() {
  const lime=[[180,245],[333,245],[470,131],[686,131],[824,241],[1031,241],[1170,131],[1370,131],[1517,245],[1740,245]];
  return {
    landmarks:[
      house('lodge',221,413,183,148),garden('hedge',470,400,137,156),
      house('hall',820,429,331,146),garden('roses',1170,400,137,156),
      house('greenhouse',1431,405,162,158),tall('dovecote',1681,412,109,144),
      gate(1570,412,90),garden('lime',812,116,122,75),garden('cedars',1450,93,105,66),
      garden('maze',235,638,176,101),garden('box',1627,683,140,130),
      garden('west-lawn',285,906,166,92),garden('east-lawn',1360,906,171,94),
      house('coach',622,930,147,107),rock('basin',1118,900,144,82)
    ],
    sites:[site('A',180,245,'Entrée des tilleuls','Linden gate'),site('B',1740,812,'Allée du parc','Park drive')],
    flow:course(manor,lime,[1,3,4,6,8]),
    paths:[
      path('limes',68,...lime),
      path('stable',62,[180,245],[65,360],[65,933],[171,1040],[1740,1040],[1740,812]),
      path('wicket',56,[333,245],[363,288],[363,812],[405,854],[405,1040]),
      path('left-walk',63,[686,131],[600,217],[600,534],[518,596],[363,596]),
      path('right-walk',63,[1031,241],[1040,270],[1040,534],[1122,596],[1288,596]),
      path('orangery',58,[1288,131],[1288,596],[1435,750],[1435,812]),
      path('barrier',66,[1517,245],[1570,298],[1570,558],[1460,668],[1460,812]),
      path('long-way',72,[1740,245],[1813,318],[1813,740],[1740,812]),
      path('garden',76,[65,538],[600,538],[686,570],[954,570],[1040,538],[1813,538]),
      path('wheel',86,[65,812],[363,812],[680,812],[746,862],[894,862],[960,812],[1740,812]),
      path('gravel',105,[820,570],[820,1040]),
      path('crescent',69,[600,538],[600,693],[686,755],[954,755],[1040,693],[1040,538]),
      path('annexe',54,[506,812],[506,1040]),path('pool',54,[1224,812],[1224,1040]),
      path('delivery',51,[1460,812],[1514,866],[1514,1040])
    ]
  };
}

function petitions() {
  const rampart=[[180,245],[295,136],[525,136],[648,247],[909,247],[1032,132],[1328,132],[1451,245],[1740,245]];
  return {
    landmarks:[
      tall('watch',170,422,146,153),house('stable',429,389,212,130),
      tall('council',833,434,261,148),house('tavern',1117,421,173,149),
      tall('chapel',1437,408,145,143),tall('ward',1650,444,94,129),
      rock('grain',767,116,141,81),rock('bench',1310,280,84,66),
      gate(292,602),rock('left-palisade',174,602,114,82),rock('right-palisade',411,602,107,82),
      house('forge',265,902,172,111),rock('hay',643,926,130,90),
      house('archives',1106,920,140,105),garden('elm',1570,895,112,111)
    ],
    sites:[site('A',295,136,'Tour du guet','Watch turret'),site('B',1268,1040,'Camp des recrues','Recruits’ camp')],
    flow:course(court,rampart,[1,2,4,5,7]),
    paths:[
      path('palisade',66,...rampart),
      path('council',76,[180,245],[49,290],[49,376],[49,775],[99,897],[99,1040],[1740,1040],[1740,245]),
      path('banquet',68,[295,136],[284,226],[284,525],[292,602],[292,812],[412,812],[412,1040]),
      path('bailiff',55,[49,525],[284,525],[435,525],[608,570],[694,570]),
      path('mews',66,[49,720],[172,720],[292,812],[666,812],[778,882],[892,882],[1004,812],[1740,812]),
      path('round',81,[833,560],[945,584],[1010,657],[1010,746],[917,830],[753,830],[655,746],[655,657],[721,584],[833,560]),
      path('armoury',59,[648,247],[609,286],[609,570],[655,657]),
      path('throne',62,[909,247],[995,333],[995,527],[945,584]),
      path('stable-yard',57,[1032,132],[1198,245],[1251,298],[1251,526],[995,527]),
      path('choir',61,[1451,245],[1554,348],[1554,526],[1251,526]),
      path('yard',62,[1010,657],[1195,657],[1251,601],[1251,526]),
      path('guard',60,[1554,526],[1740,526],[1740,812]),
      path('tent',55,[1251,601],[1413,763],[1413,812],[1268,957],[1268,1040]),
      path('records',56,[892,882],[892,1040]),path('smith',56,[498,541],[535,625],[535,812],[535,1040])
    ]
  };
}

// The cross passages of the dungeon are offset from the upper corridors.
// Each short dead end is a door or the entrance to a side chamber.
function corridors() {
  const cells=[[180,245],[180,116],[444,116],[444,239],[712,239],[712,120],[1035,120],[1035,255],[1365,255],[1365,135],[1612,135],[1612,245],[1740,245]];
  return {
    landmarks:[
      tall('armour',304,360,122,156),rock('books',571,418,154,143),
      tall('door',826,432,214,129),tall('stairs',1129,378,139,145),house('laboratory',1448,409,176,148),
      rock('trap',591,107,99,74),rock('vault',1655,386,87,135),
      gate(1271,416,128),rock('chest',168,634,121,84),
      rock('bones',366,675,94,94),tall('burner',1605,677,146,125),
      rock('dungeon',237,907,184,110),rock('salt',636,891,129,103),
      rock('vats',1074,912,105,107),rock('loot',1355,928,120,96)
    ],
    sites:[site('A',180,116,'Ancienne armurerie','Old armoury'),site('B',1478,1040,'Réserve de butin','Loot hold')],
    flow:course(keep,cells,[2,4,6,8,10]),
    paths:[
      path('cells',68,...cells),
      path('rats',55,[180,245],[65,245],[65,1040],[1740,1040],[1740,245]),
      path('brands',56,[180,245],[180,526],[444,526],[444,239]),
      path('potions',67,[712,239],[687,264],[687,565],[444,565],[444,526]),
      path('doors',68,[1035,255],[977,255],[977,567],[687,567]),
      path('passage',64,[1271,255],[1271,532],[977,532]),
      path('laboratory',61,[1612,245],[1572,245],[1572,532],[1271,532]),
      path('stairs',59,[1572,532],[1740,532]),
      path('chests',59,[65,526],[180,526],[270,526],[270,770],[65,770]),
      path('pillars',74,[270,770],[463,770],[463,812],[1740,812]),
      path('cross',97,[826,567],[826,1040]),
      path('short',58,[463,565],[463,770],[463,1040]),
      path('coffers',63,[1271,532],[1271,660],[1478,660],[1478,1040]),
      path('vault',62,[977,567],[977,714],[1271,714],[1271,660]),
      path('wheel',61,[1195,812],[1195,1040])
    ]
  };
}

function mushroomRing() {
  const petals=[[180,245],[278,150],[447,108],[591,169],[687,245],[806,253],[937,143],[1083,125],[1203,195],[1281,254],[1469,234],[1605,129],[1740,245]];
  return {
    landmarks:[
      garden('beech',210,418,172,149),house('bell',520,396,154,153),
      house('red',828,420,249,141),house('violet',1130,427,139,148),
      garden('blooms',1409,416,142,145),house('gold',1649,399,126,122),
      garden('fern',743,113,102,83),garden('berries',1321,92,118,86),
      rock('snail',217,642,128,100),garden('leaves',1607,618,110,93),
      gate(460,900,111),garden('ivy',328,900,119,97),garden('burdock',591,898,120,94),
      house('mill',1090,914,177,106),garden('daisies',1380,908,118,93)
    ],
    sites:[site('A',278,150,'Noisetier du nord','Northern hazel'),site('B',1740,812,'Gué aux escargots','Snail ford')],
    flow:course(grove,petals,[2,4,6,8,10]),
    paths:[
      path('petals',68,...petals),
      path('daisies',59,[180,245],[76,354],[49,501],[67,766],[193,877],[196,971],[260,1040],[1740,1040],[1740,812]),
      path('snails',59,[76,354],[70,506],[195,546],[355,537],[402,432],[391,277],[278,150]),
      path('bluebells',61,[391,277],[579,251],[647,325],[647,493],[537,564],[355,537]),
      path('mushrooms',69,[647,493],[732,569],[849,587],[949,558],[1005,488],[1005,252],[937,143]),
      path('violet',63,[949,558],[1071,584],[1208,562],[1269,466],[1263,307],[1203,195]),
      path('bee',61,[1269,466],[1332,536],[1469,526],[1537,466],[1537,269],[1469,234]),
      path('sun',69,[1740,245],[1810,338],[1809,496],[1701,562],[1537,466]),
      path('ford',57,[1701,562],[1772,675],[1740,812],[1556,812],[1472,736],[1469,526]),
      path('shoot',73,[67,766],[213,775],[405,812],[553,734],[665,729],[820,788],[953,712],[1096,712],[1248,812],[1556,812]),
      path('berries',64,[355,537],[340,688],[460,809],[460,1040]),
      path('heart',75,[849,587],[820,788],[765,925],[820,1040]),
      path('sparrow',57,[1208,562],[1151,626],[1096,712],[970,818],[970,1040]),
      path('petal',59,[1248,812],[1261,966],[1335,1040]),
      path('fern',53,[1472,736],[1495,819],[1495,981],[1556,1040])
    ]
  };
}
function terraces() {
  const grain=[[180,245],[352,245],[454,145],[747,145],[847,244],[1052,244],[1151,145],[1483,145],[1582,245],[1740,245]];
  return {
    landmarks:[
      garden('wheat',234,405,162,138),house('bakery',542,401,179,156),
      house('tureen',832,422,243,156),garden('pumpkin',1121,425,151,154),
      house('granary',1437,410,154,165),garden('rye',1585,114,82,74),
      garden('cabbage',584,230,99,57),house('silo',228,641,145,111),
      gate(1656,619),garden('beets',1532,619,121,99),garden('squash',1776,619,114,98),
      house('cart',273,919,155,91),rock('bridge',643,912,161,98),
      garden('pear',1167,920,123,100),garden('sunflower',1384,900,144,90)
    ],
    sites:[site('A',454,145,'Grenier des blés','Wheat loft'),site('B',1740,812,'Moulin des prés','Meadow mill')],
    flow:course(inn,grain,[1,3,5,6,8]),
    paths:[
      path('harvest',72,...grain),
      path('furrow',68,[180,245],[79,346],[79,781],[152,854],[152,1040],[1740,1040],[1740,812]),
      path('bakery',51,[352,245],[380,273],[380,747],[286,812],[152,854]),
      path('ovens',66,[747,145],[670,222],[670,539],[380,539],[79,539]),
      path('herbs',67,[1052,244],[1005,291],[1005,555],[670,555],[670,539]),
      path('mill',69,[1151,145],[1257,251],[1257,555],[1005,555]),
      path('cart',60,[1582,245],[1582,540],[1257,540]),
      path('gatehouse',57,[1582,540],[1656,540],[1656,740],[1584,812],[1740,812]),
      path('spillway',62,[1740,245],[1870,375],[1870,681],[1740,812]),
      path('wheat',72,[380,747],[481,646],[670,646],[774,741],[920,741],[1005,660],[1257,660],[1412,812],[1584,812]),
      path('stew',97,[832,555],[832,741],[777,801],[777,977],[840,1040]),
      path('stream',61,[286,812],[641,812],[777,801],[1005,801],[1412,812]),
      path('glean',60,[481,646],[481,1040]),path('gardens',60,[1005,660],[1005,1040]),
      path('cider',53,[1257,555],[1257,660],[1257,1040]),path('produce',59,[1584,812],[1521,875],[1521,1040])
    ]
  };
}

function abyss() {
  const rim=[[180,245],[319,121],[505,121],[604,219],[777,260],[929,157],[1094,115],[1249,203],[1425,257],[1596,136],[1740,245]];
  return {
    landmarks:[
      rock('spire',241,409,163,162),rock('ribs',537,400,156,146),
      tall('maw',831,423,225,140),rock('shard',1108,414,174,139),
      rock('shelf',1417,431,134,148),rock('bone',1651,393,128,140),
      rock('eye',743,115,128,85),rock('crack',1360,99,153,80),
      rock('bottom',242,628,161,87),gate(374,427,88),
      rock('chasm',1618,674,134,164),rock('fang',289,908,186,109),
      rock('abyss',668,919,121,119),rock('blind',1070,920,146,101),rock('cave',1558,917,137,82)
    ],
    sites:[site('A',1740,245,'Faille du mont Mucus','Mount Mucus fault'),site('B',145,1040,'Éboulis du gouffre','Abyss scree')],
    flow:course(rift,rim,[1,3,5,7,9]),
    paths:[
      path('overhang',68,...rim),
      path('jaws',56,[180,245],[64,361],[66,510],[120,563],[63,739],[145,832],[145,1040],[1740,1040],[1740,812]),
      path('fall',56,[319,121],[374,241],[374,530],[302,547],[120,563]),
      path('rocks',51,[374,241],[604,219],[659,314],[650,476],[540,555],[374,530]),
      path('ribs',66,[650,476],[710,568],[883,581],[989,513],[991,361],[929,157]),
      path('fissure',59,[989,513],[1114,571],[1242,531],[1284,388],[1249,203]),
      path('slope',52,[1242,531],[1387,575],[1534,512],[1534,310],[1425,257]),
      path('ledge',54,[1534,512],[1711,535],[1812,476],[1740,245]),
      path('rim',64,[1812,476],[1789,717],[1740,812],[1494,812],[1387,575]),
      path('chain',66,[145,832],[360,755],[397,614],[540,555],[671,615],[703,725],[820,760],[1025,696],[1114,571]),
      path('rope',57,[360,755],[489,812],[662,790],[820,760],[984,806],[1205,806],[1494,812]),
      path('deep',64,[883,581],[820,760],[832,914],[773,1040]),
      path('pit',56,[489,812],[469,943],[525,1040]),
      path('stairs',53,[1242,531],[1205,806],[1272,915],[1264,1040]),
      path('echo',60,[1494,812],[1398,915],[1398,1040])
    ]
  };
}

function centuries() {
  const moat=[[180,245],[258,164],[520,164],[606,249],[813,249],[925,137],[1168,137],[1279,248],[1451,248],[1547,151],[1652,151],[1740,245]];
  return {
    landmarks:[
      tall('keep',213,411,194,163),house('half',528,405,155,168),
      tall('portcullis',820,438,252,133),tall('pepper',1113,406,142,163),
      house('wall',1441,415,159,154),tall('tile',1643,414,113,134),
      rock('moat',683,112,166,96),garden('oaks',1345,122,142,72),
      gate(404,625),rock('pier',273,625,139,92),rock('millstone',531,643,82,60),
      garden('reed',1610,654,132,165),rock('barrow',311,920,168,108),
      rock('well',658,916,112,115),house('shutter',1120,924,151,110),
      house('van',1471,898,169,106)
    ],
    sites:[site('A',180,245,'Rempart des aïeux','Ancestral battlement'),site('B',1740,1040,'Aire du carrosse','Carriage court')],
    flow:course(castle,moat,[1,3,5,7,9]),
    paths:[
      path('moat',78,...moat),
      path('bank',64,[180,245],[62,292],[62,363],[62,680],[194,812],[194,1040],[1740,1040],[1740,245]),
      path('bridge',70,[258,164],[404,310],[404,720],[486,812],[486,1040]),
      path('water',64,[62,537],[404,537],[640,537],[700,597],[943,597],[1010,530],[1740,530]),
      path('yard',74,[194,812],[486,812],[625,730],[1010,730],[1194,812],[1740,812]),
      path('stair',62,[606,249],[640,283],[640,537]),
      path('great',98,[820,543],[820,1040]),
      path('herald',58,[925,137],[989,201],[989,429],[1010,530]),
      path('farm',68,[1279,248],[1279,530],[1170,639],[1010,639],[1010,730]),
      path('drawbar',54,[1547,151],[1559,245],[1559,530]),
      path('chains',49,[640,537],[640,716],[625,730]),
      path('ditch',53,[1279,530],[1410,661],[1499,661],[1499,812]),
      path('well',59,[1010,730],[933,807],[933,1040]),
      path('depot',60,[1194,812],[1314,932],[1314,1040]),
      path('motor',54,[1631,812],[1631,1040])
    ]
  };
}

function turtle() {
  const jib=[[180,245],[359,147],[510,147],[704,239],[814,239],[961,151],[1167,151],[1370,251],[1488,251],[1610,137],[1740,245]];
  return {
    landmarks:[
      garden('palm',254,400,156,139),house('grog',521,423,173,149),
      house('flag',822,427,246,152),house('fish',1134,424,172,140),
      tall('light',1444,415,107,143),rock('reef',1612,427,121,141),
      rock('chest',702,101,132,94),garden('frond',1394,120,143,89),
      rock('dinghy',229,636,129,130),rock('ship',1671,678,205,158),
      gate(1291,426,102),rock('turtle',296,919,134,97),
      garden('coconut',603,908,137,123),house('cabin',1125,915,178,93),
      rock('nets',1491,899,154,91)
    ],
    sites:[site('A',510,147,'Cap des perroquets','Parrot cape'),site('B',1740,812,'Ponton du galion','Galleon pier')],
    flow:course(island,jib,[1,3,5,7,9]),
    paths:[
      path('jib',70,...jib),
      path('tide',73,[180,245],[93,332],[93,600],[49,735],[174,860],[174,1040],[1740,1040],[1740,812]),
      path('rum',60,[359,147],[376,293],[376,520],[200,542],[93,520]),
      path('tavern',58,[704,239],[659,318],[659,556],[376,520]),
      path('flag',72,[814,239],[983,307],[983,518],[856,591],[659,556]),
      path('capstan',57,[1167,151],[1291,275],[1291,548],[983,548],[983,518]),
      path('fish',56,[1488,251],[1532,295],[1532,513],[1291,548]),
      path('shell',59,[1740,245],[1798,382],[1798,537],[1532,513]),
      path('stern',63,[1798,537],[1867,606],[1867,740],[1740,812]),
      path('galleon',75,[174,860],[405,812],[510,718],[684,718],[820,770],[984,730],[1313,730],[1472,812],[1740,812]),
      path('bar',62,[376,520],[376,699],[405,812],[405,1040]),
      path('beach',55,[659,556],[510,718],[679,814],[820,814],[984,730]),
      path('mast',91,[856,591],[820,770],[820,1040]),
      path('sail',62,[1291,548],[1313,730],[1313,1040]),path('buoy',60,[1532,513],[1472,812])
    ]
  };
}

// Paint at the same world resolution in the atelier and the game. The road
// centreline is shared with the navigation tests and the local map.
const TAU=Math.PI*2;
const ink='#201a32',cream='#fff0bb',gold='#ffc35e',chestnut='#85432f';
const themes={
  // field, sun, shadow, path edge, path centre, heraldic colour
  [manor]:['#70a64c','#bad577','#32704d','#a77957','#efc896','#396d83'],
  [court]:['#756553','#aa9570','#4f4947','#564341','#b49a7b','#9d3041'],
  [keep]:['#352c3f','#796366','#231e30','#1f182b','#635060','#f68839'],
  [grove]:['#73af39','#caed55','#377d3d','#965931','#ffc566','#e6452e'],
  [inn]:['#89ad52','#e8d971','#47714c','#a36641','#e8af65','#008c87'],
  [rift]:['#312346','#795fac','#181930','#36233d','#786499','#7ef9cb'],
  [castle]:['#4b7c58','#c0ab6d','#254550','#513d38','#bd9461','#684297'],
  [island]:['#e5ad68','#fff2ab','#ad6441','#674139','#d78b52','#2395aa']
};
function rect(c,x,y,w,h,tint) {
  c.fillStyle=tint;c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));
}
function line(c,points,tint,width=2) {
  c.beginPath();for(const [x,y] of points)c.lineTo(x,y);
  c.lineWidth=width;c.strokeStyle=tint;c.stroke();
}
function poly(c,points,tint,edge=ink,width=2) {
  c.beginPath();for(const [x,y] of points)c.lineTo(x,y);
  c.closePath();c.fillStyle=tint;c.fill();
  if(edge){c.lineWidth=width;c.strokeStyle=edge;c.stroke();}
}
function oval(c,x,y,w,h,tint,edge,width=2) {
  c.beginPath();c.ellipse(x,y,w,h,0,0,TAU);
  if(tint){c.fillStyle=tint;c.fill();}
  if(edge){c.lineWidth=width;c.strokeStyle=edge;c.stroke();}
}
function glow(c,x,y,r,tint) {
  const gradient=c.createRadialGradient(x,y,0,x,y,r);
  gradient.addColorStop(0,tint);gradient.addColorStop(1,'transparent');
  rect(c,x-r,y-r,2*r,2*r,gradient);
}
function at(c,x,y,draw,scale=1) {
  c.save();c.translate(x,y);c.scale(scale,scale);draw();c.restore();
}
function floor(c,x,y,w,h,tint,edge=ink) {
  rect(c,x-2,y-2,w+4,h+4,edge);rect(c,x,y,w,h,tint);
}
function flag(c,x,y,col) {
  rect(c,x-2,y-44,5,45,ink);rect(c,x-1,y-44,2,43,gold);
  oval(c,x,y-46,4,4,gold,ink);
  poly(c,[[x+2,y-43],[x+19,y-46],[x+38,y-40],[x+48,y-42],[x+41,y-33],[x+48,y-24],[x+35,y-23],[x+18,y-30],[x+2,y-25]],col);
  line(c,[[x+4,y-39],[x+18,y-42],[x+36,y-36],[x+40,y-36]],cream);
}
function stone(c,x,y,w,h,base,light) {
  floor(c,x,y,w,h,base);
  for(let j=0;j<h-3;j+=12){
    for(let i=-(j%24?13:0);i<w-2;i+=26){
      const start=Math.max(i,0),d=Math.min(i+24,w-1)-start;
      rect(c,x+start,y+j,d,Math.min(h-j-2,10),light);
      rect(c,x+start+1,y+j+1,d-1,2,'#ffecb135');
      if((j+i)%7===0)rect(c,x+start,y+j,d,Math.min(h-j-2,10),'#3c184322');
    }
  }
}
function plot(c,room,layout) {
  const world=room.universe,[field,light,shade,edge,road]=themes[world];
  const cave=world===keep||world===rift, meadow=world===inn||world===grove;
  rect(c,14,7,1872,1082,shade);
  rect(c,16,9,1868,1078,field);
  if(cave||world===court) {
    const size=cave?49:29;
    for(let j=11;j<1060;j+=size*.78)for(let i=17;i<1866;i+=size) {
      const n=(j*31+i*519)%97;
      rect(c,i,j,size-2,size*.78-2,shade);
      rect(c,i+1,j+1,size-4,size*.78-5,field);
      rect(c,i+2,j+1,size-5,2,light+'61');
      if(n<15)poly(c,[[i+3,j+4],[i+size-5,j+4],[i+size-5,j+size*.6]],'#08072838',null);
      if(n>92)line(c,[[i+size*.5,j],[i+size*.32,j+9],[i+size*.66,j+13],[i+size*.55,j+size*.78]],shade);
    }
  }else{
    for(let i=0;i<78;i++) {
      const x=120+(i*383)%1680,y=99+(i*491)%867;
      glow(c,x,y,98,i%3===0?shade+'9e':light+'b2');
    }
    for(let i=0;i<3250;i++) {
      const x=18+(i*1193+Math.floor(i*.84))%1859,y=18+(i*541+Math.floor(i*.23))%1057;
      rect(c,x,y,3+i%5,2,i%2?shade+'78':light);
      if(i%8===0)line(c,[[x-3,y-5],[x,y],[x+3,y-6]],shade+'a9',2);
      if(i%23===1&&meadow) {
        oval(c,x,y,4,4,i%3?cream:'#fda1b3');
        rect(c,x-1,y-1,3,3,'#ec761f');
      }
    }
  }
  if(world===island||world===castle) {
    // All water lies beneath a physical obstacle or a wooden crossing.
    for(const {id,x,y,w,h} of layout.landmarks) {
      if(!['ship','dinghy','reef','moat','reed','pier','millstone','pass'].includes(id))continue;
      at(c,x,y,()=>{
        floor(c,-w/2,-h/2,w,h,world===castle?'#165266':'#237f93','#513750');
        for(let i=0;i<56;i++){
          const dx=6-w/2+(i*89)%(w-23),dy=5-h/2+(i*41)%(h-10);
          rect(c,dx,dy,5+i%13,2,i%3?'#1dbfc6':'#b0e8d9');
        }
      });
    }
  }
  if(world===rift) for(const b of layout.landmarks) {
    if(b.id==='pass'||b.id.startsWith('outer-'))continue;
    const {x,y,w,h}=b;
    oval(c,x,y,w*.55,h*.56,'#131629','#5c497b',6);
    oval(c,x,y,w*.48,h*.46,'#0d1026','#2c4962',4);
    glow(c,x,y,Math.min(h,w)*.58,'#24dfc857');
  }
  if(world===manor) {
    // Alternating mower stripes, white gravel lips and two flower borders.
    for(let x=28;x<1849;x+=58)rect(c,x,12,29,1064,'#cbf79220');
    for(const x of [397,1085]){
      floor(c,x,619,145,67,'#30774f','#ecd497');
      floor(c,x+12,630,121,45,'#8baa42','#184754');
      for(let i=0;i<14;i++){
        const a=i*TAU/14;
        oval(c,x+72+45*Math.cos(a),651+14*Math.sin(a),6,4,i%2?'#dc415b':cream);
      }
    }
  }
  const roads=layout.paths.filter(p=>!p.id.startsWith('outer-'));
  c.lineJoin=meadow?'round':'bevel';
  c.lineCap=meadow?'round':'square';
  for(const [delta,tint] of [[13,ink+'af'],[10,edge],[4,cave?'#bc9c9b':cream],[1,edge],[-4,road]]){
    for(const p of roads)line(c,p.points,tint,p.width+delta);
  }
  for(const p of roads) {
    const board=world===island||p.id==='bridge'||p.id==='rope'||p.id==='chain';
    const spacing=board?14:meadow?15:world===manor?7:cave?35:23;
    for(let i=1;i<p.points.length;i++) {
      const [x,y]=p.points[i-1],[u,v]=p.points[i],length=Math.hypot(u-x,v-y);
      at(c,x,y,()=>{
        c.rotate(Math.atan2(v-y,u-x));
        const half=p.width/2-5;
        for(let k=0;k<length-spacing/2;k+=spacing){
          const m=7*i+Math.floor(k/spacing);
          if(board) {
            rect(c,k,-half,13,half*2,'#98604f');rect(c,k,-half,2,half*2,ink);
            rect(c,k+2,-half,1,half*2,'#ffc177');rect(c,k+7,-half*.5,1,half,'#64303e');
            for(const sign of [-1,1]) {
              rect(c,k+6,sign*(half-4),3,3,ink);
              rect(c,k+6,sign*(half-4),2,1,gold);
            }
          }else if(world===manor||meadow){
            for(let j=0;j<4;j++)rect(c,k+j*2,Math.sin(m*131+j*16.1)*half,2+j,1+j%2,j%2?'#773f362f':'#ffefb495');
          }else{
            rect(c,k,-half,2,half*2,ink+'70');
            rect(c,k+2,-half,1,half*2,cream+'7a');
            rect(c,k,(m%2?1:-1)*half*.3,spacing,2,ink+'5f');
            if(m%3===1)rect(c,k+6,4,6,2,light);
          }
        }
      });
    }
  }
  for(const {id,x,y,w,h} of layout.landmarks) {
    if(id.startsWith('outer-')||id==='pass')continue;
    oval(c,x+6,y+h*.32,w*.55,h*.28,cave?'#110d2a9e':'#42213e5e');
  }
}
function crest(c,world) {
  const col=themes[world][5];
  at(c,820,758,()=>{
    c.scale(1,.62);
    const radius=119;
    if(world===keep) {
      // A bolted cellar hatch lies flush with the flagstones.
      floor(c,-105,-109,210,218,'#856658');
      floor(c,-94,-96,188,192,'#322b40');
      for(let x=-78;x<92;x+=26)floor(c,x-4,-96,8,192,'#716674');
      for(const d of [-1,1]) {
        floor(c,-101,70*d-6,202,12,'#ba8261');
        for(let x=-88;x<=88;x+=22)oval(c,x,70*d,4,4,gold,ink);
        oval(c,d*58,0,18,23,null,gold,6);
      }
      return;
    }
    if(world===castle) {
      for(const [scale,fill] of [[1,ink],[.95,gold],[.90,ink],[.84,col]])at(c,0,0,()=>{
        poly(c,[[-98,-100],[98,-100],[98,23],[66,82],[0,134],[-66,82],[-98,23]],fill,null);
      },scale);
      for(const x of [-43,41]) {
        floor(c,x-6,-51,12,93,gold);
        floor(c,x-25,-18,50,12,gold);
      }
      line(c,[[-34,63],[0,88],[34,63]],cream,5);
      return;
    }
    if(world===island) {
      // Faded paint on the boards with a loop of rope to either side.
      for(let i=0;i<11;i++) {
        const w=i%2?93:84;
        floor(c,-w,-110+i*20,w*2,17,'#bc7856');
        rect(c,-w+1,-109+i*20,w*2-2,2,'#ffb762');
      }
      for(const d of [-1,1])for(let i=0;i<4;i++)oval(c,d*99,14,24-i*4,47-i*6,null,gold,3);
    }else if(world===grove||world===inn) {
      for(let i=0;i<13;i++) {
        const x=126*Math.sin(i*TAU/13),y=118*Math.cos(i*TAU/13);
        oval(c,x,y,10,7,'#acc951','#558a43');
        oval(c,x-2,y-2,6,3,cream);
      }
      if(world===inn) {
        poly(c,[[-124,0],[0,-147],[124,0],[0,147]],ink);
        poly(c,[[-118,0],[0,-138],[118,0],[0,138]],'#9c5e3b',cream,4);
      }
    }else if(world===manor){
      for(const [r,tint] of [[139,'#785140'],[132,cream],[126,col],[117,cream]]) {
        poly(c,[[-r,0],[0,-r],[r,0],[0,r]],tint,null);
      }
    }else if(world===rift) {
      const corners=Array.from({length:13},(_,i)=>[Math.sin(i*TAU/13)*(i%2?126:110),Math.cos(i*TAU/13)*(i%3?128:103)]);
      poly(c,corners,'#251636','#9379b8',8);
      for(const [x,y] of corners)oval(c,x*.88,y*.88,4,5,col);
    }else{
      for(const [r,tint] of [[radius+4,ink],[radius,gold],[radius-6,ink],[radius-10,col],[radius-25,ink],[radius-28,'#c99963']])oval(c,0,0,r,r,tint);
      for(let i=0;i<24;i++) {
        c.rotate(TAU/24);
        rect(c,-2,14-radius,4,6,cream);
      }
    }
    if(world===court) {
      for(let i=0;i<12;i++){
        c.rotate(TAU/12);
        rect(c,-1,28-radius,2,55,'#664235');
        oval(c,0,50-radius,14,14,'#732b42',cream);
        oval(c,0,50-radius,7,7,null,gold);
      }
    } else if(world===manor) {
      for(let i=0;i<4;i++){
        c.rotate(TAU/4);
        poly(c,[[0,-88],[-19,-57],[0,-23],[19,-57]],'#264875',cream,3);
        oval(c,0,-59,6,13,gold);
      }
    } else if(world===inn||world===grove) {
      const petals=world===inn?10:6;
      for(let i=0;i<petals;i++){
        c.rotate(TAU/petals);
        oval(c,0,-54,world===inn?14:27,33,world===inn?'#23b4a1':cream,ink,3);
        line(c,[[0,-79],[0,-33]],world===inn?cream:gold,4);
      }
    } else if(world===rift) {
      const points=[];
      for(let i=0;i<144;i++)points.push([Math.sin(i*.132)*i*.56, Math.cos(i*.132)*i*.56]);
      line(c,points,col,6);
    } else if(world===island) {
      oval(c,0,-43,18,18,null,ink,9);
      line(c,[[-45,-16],[45,-16]],ink,11);
      line(c,[[0,-25],[0,59]],ink,12);
      line(c,[[-61,13],[-39,49],[0,65],[39,49],[61,13]],ink,12);
      for(const d of [-1,1])poly(c,[[d*65,2],[d*34,23],[d*66,39]],ink);
    }
    if(world!==island&&world!==rift)oval(c,0,0,25,25,col,ink,4);
  });
}
function ground(c,room,layout){
  drawBiomeGround(c,room,layout);
  c.save();c.translate(0,FOOT);plot(c,room,layout);crest(c,room.universe);c.restore();
}

function windowPane(c,x,y,lit=false) {
  floor(c,x-10,y-28,20,30,ink);
  for(const a of [-9,1])for(const b of [-26,-11]) {
    rect(c,x+a,y+b,8,12,lit?gold:'#417499');
    rect(c,x+a,y+b,7,8,lit?cream:'#96dbd7');
    rect(c,x+a,y+b,2,10,cream);
  }
  floor(c,x-14,y+3,28,4,lit?gold:cream);
}
function door(c,x,y,col,w=25,high=40,iron=false) {
  at(c,x,y,()=>{
    for(const [d,tint] of [[11,ink],[8,col],[1,ink],[-3,iron?'#150d22':chestnut]]) {
      oval(c,0,-high,w+d,w+d,tint);
      rect(c,-w-d,-high,2*(w+d),high,tint);
    }
    for(let i=8-w;i<w-3;i+=8){
      const h=high+Math.sqrt((w-3)**2-i*i);
      rect(c,i,-h,iron?4:2,h,iron?'#82929a':ink);
      if(iron)rect(c,i,-h,1,h,cream);
    }
    for(const h of [high,high*.35]){
      rect(c,-w,-h,2*w,5,ink);
      for(const d of [-1,1])rect(c,d*(w-6),-h,3,3,gold);
    }
    if(!iron)oval(c,7,-high*.6,5,6,ink,gold);
    for(let i=0;i<3;i++)floor(c,-w-i*4,-10+i*4,w*2+i*8,2,col);
  });
}
function flame(c,x,y,col=gold) {
  glow(c,x,y,37,col+'9c');
  floor(c,x-3,y,6,23,chestnut);
  floor(c,x-9,y,18,6,'#7c6373');
  poly(c,[[x-9,y-3],[x-8,y-15],[x-4,y-10],[x+2,y-26],[x+10,y-9],[x+7,y-3]],col,ink,1);
  oval(c,x,y-6,4,7,cream);
}
function lamp(c,x,y) {
  glow(c,x,y,33,'#fdb25185');
  rect(c,x-2,y-24,4,18,ink);
  poly(c,[[x-10,y-9],[x,y-18],[x+10,y-9]],gold);
  floor(c,x-6,y-9,12,17,gold);rect(c,x-3,y-7,5,12,cream);
}
function clock(c,x,y,r) {
  oval(c,x,y,r+3,r+3,ink,gold);
  oval(c,x,y,r,r,cream);
  for(let i=0;i<12;i++){
    const a=TAU*i/12;
    oval(c,x+Math.sin(a)*(r-3),y+Math.cos(a)*(r-3),1.4,1.4,ink);
  }
  line(c,[[x-r*.44,y-r*.33],[x,y],[x+r*.17,y-r*.63]],ink,3);
}
function blueRoof(c,x,y,w,h,top) {
  poly(c,[[x-w,y],[x-top,y-h],[x+top,y-h],[x+w,y]],'#344167',ink,3);
  for(let n=0;n<h-4;n+=6){
    const u=w-3-(w-top)*(n+4)/h;
    rect(c,x-u,y-n-4,2*u,2,'#6474a0');
    for(let j=7-u;j<u;j+=13)rect(c,x+j+n%4,y-n-5,2,5,'#18243f');
  }
  line(c,[[x-w,y],[x-top,y-h],[x+top,y-h]],'#acd9dd',3);
  floor(c,x-w-2,y-3,2*w+4,5,cream);
}
function chateau(c,b) {
  const w=Math.floor(b.w/2)-5,big=b.id==='hall',glass=b.id==='greenhouse',tower=b.id==='dovecote';
  const h=big?126:tower?143:glass?84:b.id==='lodge'?104:77;
  stone(c,-w,-h,2*w,h,'#bd8b69','#edcf9f');
  if(glass) {
    for(let i=-w+4;i<w-15;i+=18){
      floor(c,i,-h+6,15,h-12,'#488392','#275063');
      rect(c,i+2,-h+8,5,h-25,'#98e2e0');
      oval(c,i+7,-17,7,12,'#82ac40');
    }
    for(const y of [-h+4,-46,-22])rect(c,-w,y,w*2,4,'#236370');
    poly(c,[[-w-7,-h],[-w+13,-h-36],[w-13,-h-36],[w+7,-h]],'#74bec5');
    for(let i=12-w;i<w-10;i+=14)line(c,[[i,-h-35],[i*1.2,-h]],'#275063',3);
  }else{
    for(const d of [-1,1]) {
      const x=d*(w-26);
      stone(c,x-7,-h-59,14,57,'#ad623f','#dc8259');
      floor(c,x-10,-h-60,20,5,cream);
    }
    blueRoof(c,0,-h,w+6,tower?72:46,tower?5:w-14);
    if(big)for(const d of [-1,1]){
      const x=d*(w-42);
      stone(c,x-42,-145,84,144,'#ba8973','#f9dcad');
      blueRoof(c,x,-145,48,60,24);
      for(const sign of [-1,1]) {
        for(const y of [-18,-65,-106])windowPane(c,x+sign*18,y);
        floor(c,x+sign*39-3,-144,6,140,cream,'#ae8366');
        windowPane(c,x+sign*14,-151);
      }
    }
    if(!tower)for(const d of [-1,1]){
      if(w>66)windowPane(c,d*(big?57:w-21),-19);
      if(h>=100)windowPane(c,d*(big?57:w-21),-73);
    }
    if(big){
      for(const d of [-1,1]){
        floor(c,d*39-4,-126,8,112,cream,'#be8463');
        windowPane(c,d*16,-87);
      }
      poly(c,[[-48,-129],[0,-171],[48,-129]],cream);
      poly(c,[[-35,-134],[0,-163],[35,-134]],'#b78b6e');
      clock(c,0,-145,11);
      for(const x of [-39,39])lamp(c,x,-53);
    }
    if(tower) {
      for(let j=0;j<3;j++)for(let i=-2;i<=2;i++)oval(c,i*15,-126+j*14,4,6,ink);
      flag(c,0,-215,'#3d7584');
    }
  }
  door(c,0,-3,cream,tower?18:big?27:18,big?42:25);
}
function pennant(c,x,y,col) {
  poly(c,[[x-13,y],[x+13,y],[x+13,y+52],[x,y+65],[x-13,y+52]],col);
  line(c,[[x-9,y+8],[x-9,y+47],[x,y+56],[x+9,y+47],[x+9,y+8]],gold);
  poly(c,[[x,y+14],[x+6,y+26],[x,y+40],[x-6,y+26]],cream,null);
}
function roundTower(c,x,w,h,tile) {
  at(c,x,0,()=>{
    stone(c,-w,-h,w*2,h,'#70505a',tile?'#b78264':'#a3988e');
    rect(c,w*.48,-h,w*.52,h,'#4e283d6e');
    for(let j=0;j<2;j++)floor(c,-w-2,j?-h+9:-15,2*w+4,6,tile?'#ebaf7c':'#d0bfa5');
    if(tile) {
      poly(c,[[-w-9,-h],[3,-h-70],[w+9,-h]],'#8f3042');
      poly(c,[[-w-9,-h],[3,-h-70],[-4,-h]],'#dc6742',ink,1);
      for(let i=6;i<60;i+=8) {
        const a=(1-i/70)*(w+7);
        line(c,[[3-a,-h-i],[0,-h-i+3],[2+a,-h-i]],'#5a2842');
      }
      rect(c,-w-5,-h-2,w*2+10,5,ink);
    }else{
      for(let i=-1;i<=1;i++)stone(c,i*(w-5)-7,-h-16,14,22,'#674c53','#cfb799');
    }
    for(let y=-h+28;y<-20;y+=37)floor(c,-4,y,8,20,ink,'#6b5157');
  });
}
function fort(c,b) {
  const w=Math.floor(b.w/2)-5,id=b.id;
  const red=['keep','pepper','tile','wall','portcullis'].includes(id);
  const great=id==='council',big=great||id==='portcullis';
  if(!big&&id!=='wall') {
    const h=id==='watch'?145:id==='keep'?120:132;
    roundTower(c,0,w-4,h,red||id==='chapel');
    if(id==='watch'||id==='keep')flag(c,0,-h-(red?69:20),red?'#642963':'#a63639');
    if(w>48)door(c,0,-3,'#d7ad87',17,25);
    if(id==='chapel') {
      oval(c,0,-h+42,21,21,'#2d536f',ink);
      for(let i=0;i<8;i++)oval(c,12*Math.sin(i*TAU/8),-h+42+12*Math.cos(i*TAU/8),4,4,cream);
      rect(c,-3,-h-94,6,28,gold);rect(c,-11,-h-87,22,5,gold);
    }
    return;
  }
  const h=big?137:87;
  stone(c,-w,-h,w*2,h,red?'#704449':'#675256',red?'#c9865e':'#ac9583');
  for(let x=14-w;x<w;x+=24)stone(c,x-8,-h-14,16,19,'#77504c','#d7af80');
  floor(c,-w,-h+5,2*w,7,'#e1c192');
  if(!big) {
    for(let x=23-w;x<w-8;x+=25)rect(c,x,-55,8,28,ink);
    return;
  }
  for(const d of [-1,1]) {
    roundTower(c,d*(w-29),28,great?169:151,red);
    pennant(c,d*61,-116,great?'#9e243c':'#683586');
    flame(c,d*52,-43);
    if(great)flag(c,d*(w-29),-183,'#b52f38');
  }
  if(great) {
    oval(c,0,-121,32,32,ink,gold,3);
    oval(c,0,-121,24,24,chestnut,cream);
    for(let i=0;i<12;i++)oval(c,Math.sin(i*TAU/12)*18,-121+Math.cos(i*TAU/12)*18,3,3,gold);
  }else {
    poly(c,[[-47,-134],[0,-188],[47,-134]],'#843849');
    poly(c,[[-22,-144],[22,-144],[17,-116],[0,-106],[-17,-116]],'#6557a0',gold,3);
    line(c,[[-10,-138],[0,-118],[10,-138]],cream,4);
  }
  door(c,0,-5,red?'#eeb37c':'#dbbd8c',32,44,!great);
}
function cottage(c,b) {
  const id=b.id,w=Math.floor(b.w/2)-7,hearth=id==='tureen',mill=id==='mill',sail=id==='flag';
  const h=hearth?118:sail?107:id==='bakery'?94:id==='grog'?88:76;
  const roof=hearth||id==='granary'?'#30878d':mill?'#ed4d35':sail?'#244865':id==='half'?'#754d45':'#b54a30';
  floor(c,-w,-h,2*w,h,'#e7ac69');
  for(let x=-w;x<=w;x+=19)rect(c,x,-h,2,h,'#94453355');
  for(const d of [-1,1]) {
    const x=(w-9)*d;
    line(c,[[x,-h],[x,-6]],ink,9);
    line(c,[[x,-6],[x*.45,-h]],chestnut,7);
    windowPane(c,d*(w-29),-18,true);
  }
  if(hearth||id==='forge'||id==='tavern'||id==='grog'){
    stone(c,w-42,-h-84,22,89,'#7b4541','#b06950');
    floor(c,w-45,-h-86,28,7,'#904441');
  }
  if(sail) {
    for(const d of [-1,1]){
      line(c,[[0,-h-123],[w*d,-81]],ink,2);
      line(c,[[0,-h-80],[w*d,-81]],ink,2);
    }
    floor(c,-3,-h-137,6,115,'#a8633d');
    poly(c,[[0,-h-132],[33,-h-137],[74,-h-128],[67,-h-115],[78,-h-98],[39,-h-106],[0,-h-103]],ink);
    oval(c,30,-h-120,14,10,'#4ea79b',cream);
    oval(c,46,-h-122,5,5,cream);
    for(const d of [-1,1])oval(c,28+d*9,-h-110,4,3,cream);
  }
  const rise=hearth?78:mill?49:55;
  poly(c,[[-w-11,-h+14],[-w+14,-h-31],[0,-h-rise],[w-14,-h-31],[w+11,-h+14]],roof,ink,4);
  for(let j=4;j<rise-1;j+=8){
    const r=(w+6)*(1-j/rise);
    rect(c,-r,-h-j,r*2,3,'#2a163860');
    for(let x=-r+7;x<r-6;x+=12)rect(c,x,-h-j+3,2,5,'#ffd48a87');
  }
  line(c,[[-w-9,-h+12],[0,-h+20],[w+9,-h+12]],ink,7);
  line(c,[[-w-9,-h+10],[0,-h+18],[w+9,-h+10]],gold,3);
  if(hearth||sail||id==='bakery') {
    for(const d of [-1,1]) {
      windowPane(c,d*(w-34),-h+50,true);
      lamp(c,d*(w-10),-44);
    }
    oval(c,0,-h-6,32,32,ink,cream,3);
    if(sail) {
      oval(c,0,-h-6,25,25,'#314865',gold);
      for(let i=0;i<8;i++)line(c,[[0,-h-6],[22*Math.sin(i*TAU/8),-h-6+22*Math.cos(i*TAU/8)]],gold,3);
    } else {
      oval(c,0,-h+1,20,14,'#287785',gold);
      oval(c,0,-h-5,21,5,'#f9a446',cream);
      for(let i=-1;i<=1;i++)line(c,[[i*8,-h-11],[i*8-2,-h-17],[i*8+2,-h-23]],cream,2);
    }
  }
  door(c,0,-5,'#934735',w<75?17:24,32);
  if(mill)for(let i=0;i<4;i++)at(c,0,-111,()=>{
    c.rotate(i*TAU/4+.36);
    floor(c,-3,0,6,63,chestnut);
    floor(c,-18,14,15,51,cream);
    for(let k=17;k<65;k+=11)rect(c,-18,k,16,2,chestnut);
    oval(c,0,0,8,8,gold,ink);
  });
  if(id==='forge')flame(c,0,-29);
}
function cap(c,b) {
  const w=Math.floor(b.w/2)-5,large=b.id==='red';
  const h=large?125:b.id==='gold'?106:89;
  const col=large?'#e34236':b.id==='violet'?'#7746b2':b.id==='gold'?'#e39c20':'#3885bf';
  poly(c,[[-w*.71,-4],[-w*.48,-49],[-w*.59,-h],[w*.58,-h],[w*.45,-48],[w*.68,-4]],'#fbe5a0',ink,4);
  for(let i=0;i<8;i++){
    const x=(i-4)*w*.13;
    line(c,[[x,-h],[x*.86,-51],[x*1.25,-8]],'#db9f63',2);
  }
  if(large){
    floor(c,51,-h-92,21,72,'#e6aa73');floor(c,49,-h-96,26,8,gold);
    for(const d of [-1,1]) {
      oval(c,d*49,-53,18,19,'#405f81',ink,3);
      oval(c,d*49,-53,15,16,'#9bede5',cream);
      rect(c,d*49-2,-70,4,34,ink);rect(c,d*49-16,-55,32,4,ink);
    }
  }
  const v=large?80:60;
  oval(c,0,-h-v*.26,w,v*.76,col,ink,4);
  oval(c,0,-h+11,w*.97,v*.36,'#99283e',ink,2);
  oval(c,0,-h+13,w*.91,v*.31,'#ebac6c',ink,2);
  for(let i=-6;i<=6;i++)line(c,[[i*w*.14,-h+11],[i*w*.1,-h+29]],'#b5774d',2);
  poly(c,[[-w,-h],[-w*.82,-h-v*.52],[0,-h-v*.82],[w*.82,-h-v*.52],[w,-h],[0,-h+6]],col,null);
  for(const [x,y,r] of [[-.68,-.34,12],[-.33,-.72,14],[.17,-.46,18],[.59,-.57,9],[.76,-.22,7],[-.39,-.14,8]]){
    oval(c,w*x,-h+v*y,r*(large?1:.71),r*(large?.72:.5),cream);
  }
  line(c,[[-w*.88,-h-v*.31],[-w*.59,-h-v*.72],[-w*.41,-h-v*.8]],'#fffcd2',4);
  door(c,0,-6,'#a46737',large?23:16,large?41:26);
  if(large)lamp(c,0,-85);
}
function cavern(c,b) {
  const w=Math.floor(b.w/2)-4,big=b.id==='maw',rough=b.id==='ribs'||b.id==='fang';
  const n=big?9:5;
  for(let i=0;i<n;i++) {
    const x=w*(2*i/(n-1)-1)*.84,y=-b.h*.44+Math.sin(i*9)*7;
    const h=(big?80+Math.abs(n/2-i)*20:52+(i*b.x)%69),u=w/(n-1);
    poly(c,[[x-u,y],[x-u*.81,y-h*.51],[x+5,y-h],[x+u,y-h*.44],[x+u*.88,y]],rough?'#978493':'#594b79',ink,3);
    poly(c,[[x-u,y],[x-u*.81,y-h*.51],[x+5,y-h],[x+3,y-h*.28]],rough?'#f4e3b0':'#9a81b2',null);
    line(c,[[x+5,y-h],[x+u,y-h*.44],[x+u*.72,y-10]],'#39c4bb',2);
  }
  oval(c,0,-b.h*.33,w,b.h*.33,'#171934','#5d4b8a',5);
  for(let i=0;i<3;i++)oval(c,0,-b.h*.32,w*(.76-.21*i),b.h*(.21-.06*i),null,i===2?'#45efd4':'#315170',3);
  if(big){
    for(const d of [-1,1]){
      const x=d*56;
      floor(c,x-13,-134,26,101,'#354064');
      for(const y of [-144,-116,-52])floor(c,x-18,y,36,9,'#7bd8c2');
      flame(c,x,-161,'#6dffdb');
    }
    line(c,[[-56,-95],[0,-131],[56,-95]],ink,17);
    line(c,[[-56,-95],[0,-131],[56,-95]],'#55dfb4',5);
    poly(c,[[0,-118],[19,-84],[0,-52],[-19,-84]],'#40ddc1',cream,3);
    poly(c,[[0,-109],[12,-84],[0,-65],[-10,-84]],'#234767');
    glow(c,0,-84,63,'#51ffbd61');
  }
}
function dungeon(c,b) {
  const w=Math.floor(b.w/2)-5,main=b.id==='door',steps=b.id==='stairs';
  if(steps){
    for(let i=0;i<9;i++){
      floor(c,-w+i*2,-i*14-17,2*w-4*i,15,'#41394f');
      rect(c,-w+i*2,-i*14-17,2*w-4*i,5,'#b09880');
    }
    flame(c,0,-161);return;
  }
  const h=main?157:b.id==='armour'?132:b.id==='laboratory'?94:81;
  stone(c,-w,-h,2*w,h,'#312436','#69536a');
  for(const d of [-1,1]){
    const x=d*(w-14);
    floor(c,x-10,-h,20,h,'#968283');
    for(let y=-h;y<-5;y+=30)floor(c,x-15,y,30,7,'#ad8473');
    flame(c,x,-h+40);
  }
  if(b.id==='books'||b.id==='laboratory'){
    for(let y=-23;y>-h+3;y-=25) {
      floor(c,18-w,y,2*w-36,4,chestnut);
      for(let x=23-w;x<w-27;x+=11) {
        const col=['#9d3564','#29b8a3','#884c95','#f2bf57'][Math.abs(x+y)%4];
        if(b.id==='books'){floor(c,x,y-18,8,16,col);rect(c,x,y-13,8,2,cream);}
        else {oval(c,x,y-7,5,6,col,ink);rect(c,x-2,y-18,5,10,col);}
      }
    }
  }else if(main){
    door(c,0,-4,'#be8472',45,57,true);
    for(const d of [-1,1])pennant(c,d*60,-95,'#85355a');
    poly(c,[[-29,-138],[0,-165],[29,-138],[0,-110]],'#b34021',gold,3);
    oval(c,0,-137,14,9,cream,ink);oval(c,0,-137,4,8,ink);
  } else if(b.id==='burner') {
    for(let i=-1;i<=1;i++)flame(c,i*17,-44);
    floor(c,-w+13,-29,w*2-26,15,'#2c293e');
  } else {
    floor(c,-14,-65,28,47,ink);
    poly(c,[[-23,-83],[0,-95],[23,-83],[17,-57],[0,-41],[-17,-57]],'#7a2851',gold);
    line(c,[[0,-80],[0,-52],[-9,-61]],cream,4);
  }
}
function gardenPlot(c,b) {
  const w=b.w/2-5,id=b.id;
  if(['wheat','rye','hay','grain'].includes(id)){
    for(let i=0;i<38;i++){
      const x=Math.sin(i*97)*(w-9),y=-9-(37-i)%4*14;
      line(c,[[x,y],[x+5,y-49]],ink,4);line(c,[[x,y],[x+5,y-49]],gold,2);
      for(let j=0;j<4;j++)oval(c,x+3+(j%2?2:-2),y-37-j*6,4,6,j%2?'#e89735':cream);
    }
    return;
  }
  if(id==='hedge'||id==='roses'||id==='maze'||id==='box'||id.endsWith('lawn')) {
    const h=b.h-11;
    floor(c,-w,-h,2*w,h,'#25513c');
    rect(c,-w+2,-h,2*w-4,h-16,'#4e8937');
    for(let i=0;i<3;i++) {
      const j=6+14*i;
      if(h-2*j<22)break;
      line(c,[[j-w,-27-j],[j-w,j-h],[w-j,j-h],[w-j,-20-j],[j-w+17,-20-j]],'#1c503b',6);
      line(c,[[j-w,-31-j],[j-w,j-h-3],[w-j,j-h-3]],'#a7c44d',3);
    }
    if(id==='roses'||id.endsWith('lawn'))for(let i=0;i<16;i++){
      const x=(w-16)*Math.cos(i*TAU/16),y=-h*.59+(h*.34-8)*Math.sin(i*TAU/16);
      oval(c,x,y,6,6,i%2?'#e54952':cream,ink,1);
    }
    return;
  }
  const high=['beech','elm','pear','oaks','cedars','lime'].includes(id);
  if(high)for(let i=-1;i<=1;i++) {
    const x=i*w*.52,top=i?-87:-126;
    floor(c,x-7,top,14,-top-11,chestnut);
    line(c,[[x,-32],[x+19,-60]],ink,7);
    oval(c,x,top,w*.49,53,'#24543d',ink,3);
    oval(c,x-5,top-11,w*.43,42,'#498e37');
    oval(c,x-10,top-24,w*.33,21,'#8dc445');
    if(id==='pear')for(let j=0;j<7;j++)oval(c,x+17*Math.sin(j),top+17*Math.cos(j),5,7,gold,ink);
    else for(let j=0;j<22;j++)rect(c,x+w*.35*Math.sin(j*23),top+35*Math.cos(j*16),6,4,j%2?'#236336':'#a2bb37');
  }
  for(let i=0;i<12;i++){
    const x=(w-12)*Math.sin(i*51.7),y=-9-(12-i)*4;
    oval(c,x,y,16,12,'#348646',ink);
    line(c,[[x-9,y+8],[x+6,y-9]],'#b9ec61',3);
    if(high)continue;
    if(['pumpkin','squash','beets','cabbage'].includes(id)) {
      for(let j=-1;j<=1;j++)oval(c,x+j*7,y-14,10,14,id==='beets'?'#af235c':id==='cabbage'?'#a1cb4e':'#f48826',ink,1);
      rect(c,x-3,y-34,6,9,'#1f5346');
    }else if(i%3===0) {
      line(c,[[x,y],[x+4,y-42]],'#30422d',5);
      for(let j=0;j<7;j++)oval(c,x+4+13*Math.cos(j*TAU/7),y-43+13*Math.sin(j*TAU/7),7,8,id==='sunflower'?gold:id==='berries'?'#ec385c':cream,ink,1);
      oval(c,x+4,y-43,10,10,id==='sunflower'?chestnut:gold,ink);
    }
  }
}
function props(c,b) {
  const w=Math.floor(b.w/2)-6;
  if(b.id==='basin'||b.id==='well') {
    const well=b.id==='well';
    for(let i=0;i<(well?6:3);i++)oval(c,0,-26-i*9,w,23,'#b79982',ink);
    oval(c,0,well?-72:-44,w-9,17,well?'#203448':'#469fa2',cream,3);
    if(well) {
      for(const d of [-1,1])floor(c,d*(w-7)-3,-123,6,51,chestnut);
      floor(c,-w,-122,w*2,9,'#c6753f');rect(c,-1,-117,2,44,ink);
    }else{
      floor(c,-8,-76,16,39,'#efd29c');
      oval(c,0,-76,32,9,'#4da0af',cream,3);
      for(let j=-1;j<=1;j++)line(c,[[0,-76],[7*j,-97],[19*j,-101],[26*j,-85]],'#aeffff',3);
    }
  } else if(b.id==='cart'||b.id==='barrow'||b.id==='van') {
    const van=b.id==='van';
    if(van){
      floor(c,4-w,-75,2*w-8,53,'#b5c5ce');
      floor(c,10-w,-69,w*1.14,24,'#253968');
      rect(c,w-41,-65,27,19,'#4d97a6');
      rect(c,6-w,-37,2*w-12,7,'#dc352f');
      floor(c,17,-83,18,7,'#44d5ff');
    }else{
      for(let j=0;j<4;j++)floor(c,-w,-27-j*12,2*w,10,chestnut);
      for(let x=8-w;x<w;x+=23)rect(c,x,-64,6,39,'#ffb964');
    }
    for(const d of [-1,1]){
      oval(c,d*w*.54,-21,18,18,ink,gold);oval(c,d*w*.54,-21,8,8,'#92858e',cream);
    }
  }else if(b.id==='millstone'||b.id==='snail'||b.id==='turtle') {
    const shell=b.id==='snail',green=b.id==='turtle',col=green?'#49ad74':shell?'#ea8d39':'#aa957b';
    if(shell||green){
      oval(c,0,-19,w*.88,14,'#b3c151',ink);
      oval(c,w-14,-32,15,18,'#b3c151',ink);
      if(shell)for(const d of [-1,1]){
        line(c,[[w-14,-42],[w-14+d*11,-73]],ink,3);oval(c,w-14+d*11,-73,5,5,cream,ink);
      }
    }
    const r=Math.min(w-6,32);
    oval(c,-4,-36,r,r,col,ink,3);
    const curl=[];
    for(let i=0;i<63;i++)curl.push([-4+Math.sin(i*.22)*r*i/69,-36+Math.cos(i*.22)*r*i/69]);
    line(c,curl,ink,3);
  }else if(['chest','loot','vats','salt','bones','nets','bridge'].includes(b.id)){
    for(const j of [-1,0,1])at(c,w*j*.64,-14-(j?0:32),()=>{
      floor(c,-19,-34,38,34,chestnut);
      floor(c,-21,-32,42,6,gold);
      rect(c,-13,-31,5,31,ink);rect(c,8,-31,5,31,ink);rect(c,-3,-26,6,9,gold);
    });
  }else{
    for(let x=7-w;x<w;x+=14)poly(c,[[x-6,-6],[x-6,-55],[x,-67],[x+6,-55],[x+6,-6]],chestnut);
    for(const y of [-19,-44])floor(c,-w,y,w*2,7,'#db9247');
  }
}
function coast(c,b) {
  const w=Math.floor(b.w/2)-5,id=b.id;
  if(id==='light'||id==='silo') {
    const lampHouse=id==='light';
    poly(c,[[-w,0],[-w*.57,-155],[w*.57,-155],[w,0]],lampHouse?'#f5d490':'#bd8844',ink,4);
    for(let i=0;i<3;i++){
      const r=w*(.93-i*.11);
      rect(c,-r,-37-i*39,r*2,16,lampHouse?'#b63436':'#724830');
      rect(c,-6,-54-i*39,12,16,ink);
    }
    floor(c,-w*.76,-147,w*1.52,10,ink);
    if(lampHouse){
      floor(c,-20,-188,40,41,gold);
      rect(c,-14,-186,7,36,cream);
      glow(c,0,-169,48,'#ffb444cc');
    }
    const y=lampHouse?-188:-146;
    poly(c,[[-w*.72,y],[0,y-33],[w*.72,y]],lampHouse?'#a23240':'#33675e');
    door(c,0,-5,cream,14,18);
  }else if(id==='palm'||id==='coconut'||id==='frond'){
    for(const d of [-1,1]) {
      const x=d*29,top=d<0?-109:-148;
      line(c,[[d*7,-20],[d*11,-65],[x,top]],ink,17);
      line(c,[[d*7,-20],[d*11,-65],[x,top]],'#ad683d',11);
      for(let j=0;j<7;j++)at(c,x,top,()=>{
        c.rotate(j*TAU/7);
        poly(c,[[0,0],[16,-16],[39,-13],[57,8],[30,-5],[27,-1]],'#258e52');
        line(c,[[1,-3],[22,-11],[40,-8]],'#97ce52',2);
      });
      oval(c,x,top+5,9,10,chestnut,ink);
    }
  }else if(id==='reef'){
    for(let i=0;i<7;i++){
      const x=(w-14)*Math.sin(i*9),y=-9-i*11;
      poly(c,[[x-15,y],[x-12,y-19],[x+5,y-37],[x+16,y-20],[x+12,y]],'#a46651');
      line(c,[[x-12,y-20],[x+4,y-36],[x+11,y-21]],cream,4);
      line(c,[[x-17,y],[x+1,y+4],[x+21,y-2]],'#bfffff',2);
    }
  }else {
    const ship=id==='ship';
    if(ship)for(const d of [-1,1]){
      const x=d*36,y=d<0?-175:-209;
      floor(c,x-3,y,6,-y-35,chestnut);flag(c,x,y,ink);
      line(c,[[-w+10,-60],[x,y+5],[w-4,-67]],ink,2);
      for(let i=0;i<2;i++){
        const a=y+13+i*53;
        poly(c,[[x-30,a],[x+32,a],[x+29,a+17],[x+36,a+48],[x+2,a+46],[x-30,a+50],[x-35,a+21]],cream);
        line(c,[[x-34,a],[x+36,a]],ink,5);
        for(let j=-2;j<3;j++)line(c,[[x+j*11,a+3],[x+j*11-6,a+23],[x+j*11,a+44]],'#e4ae67',3);
      }
    }
    const y=ship?-61:-42;
    poly(c,[[-w,y-8],[0,y+6],[w,y-13],[w-6,y+14],[w-24,-10],[17-w,-10]],chestnut,ink,4);
    line(c,[[-w+5,y],[0,y+12],[w-4,y-6]],gold,4);
    for(let x=28-w;x<w-22;x+=18)oval(c,x,-22,5,5,ink,gold);
    if(ship)lamp(c,w-9,y-19);
  }
}
function barrier(c,b,world) {
  const w=b.w/2-5,tint=b.opened?'#71ffd6':'#ff6557',accent=themes[world][5];
  for(const d of [-1,1]){
    floor(c,w*d-6,-63,12,62,world===manor?'#ebe0c2':chestnut);
    for(const y of [-12,-51])floor(c,w*d-10,y,20,5,accent);
    oval(c,w*d,-64,10,10,tint,ink,3);glow(c,w*d,-64,26,tint+'81');
    if(world===grove)oval(c,w*d,-76,17,8,accent,cream);
    if(world===rift||world===keep)flame(c,w*d,-94,tint);
  }
  if(b.opened)return;
  if(world===rift||world===island||world===inn) {
    for(let i=-6;i<=6;i++){
      oval(c,i*w/6,-22-i*i*.55,7,5,null,ink,6);
      oval(c,i*w/6,-22-i*i*.55,7,5,null,gold,2);
    }
  }else{
    for(let i=8-w;i<w;i+=12) {
      const h=35+(1-Math.abs(i)/w)*17;
      floor(c,i-2,-h,5,h-3,accent);
      poly(c,[[i-6,-h],[i,-h-10],[i+6,-h]],gold,ink,1);
    }
    for(const y of [-34,-11])floor(c,-w,y,w*2,6,accent);
  }
  oval(c,0,-27,15,15,ink,tint,3);rect(c,-9,-30,18,6,tint);
}
const layers=new WeakMap();
function prop(c,room,b,time,{player}={}) {
  const world=room.universe,x=b.x,base=b.y+b.h/2;
  const draw=paintings[world][b.id]?.[0];
  if(!draw)return;
  c.save();c.translate(x,base+FOOT);
  if(player&&player.y<base&&player.y>base-269&&Math.abs(player.x-x)<=b.w/2+20)c.globalAlpha*=.38;
  let cache=layers.get(c);
  if(!cache){cache=new Map();layers.set(c,cache);}
  const key=world+'-'+b.id+(b.opened?'-open':'');
  let layer=cache.get(key);
  const mid=Math.ceil(b.w/2)+65;
  if(!layer&&c.canvas?.ownerDocument) {
    layer=c.canvas.ownerDocument.createElement('canvas');
    layer.width=2*mid;layer.height=334;
    const brush=layer.getContext('2d');
    brush.translate(mid,295);draw(brush,b,world);cache.set(key,layer);
  }
  if(layer)c.drawImage(layer,-mid,-295);
  else draw(c,b,world);
  c.restore();
}
function air(c,room,layout,time,{reducedMotion=false}={}) {
  const world=room.universe,t=reducedMotion?0:time,embers=world===keep||world===rift;
  c.save();c.translate(0,FOOT);
  for(let i=0;i<61;i++) {
    const x=(i*873+11*t)%1870+10,y=30+(i*173+1040-(t*17)%1040)%1040;
    if(embers){
      const tint=world===rift?'#57fada':'#ffc769';
      glow(c,x,y,10,tint+'7f');rect(c,x,y,3,4,tint);
    }else if(world===island&&i%7===0){
      const dy=Math.sin(i+t*6)*4-4;
      line(c,[[x-11,y+dy],[x-6,y-4],[x,y],[x+6,y-4],[x+11,y+dy]],cream,3);
    }else if(world!==island) {
      const a=i+t*2.7;
      rect(c,x+6*Math.cos(a),y+9*Math.sin(a),5,2,world===grove?'#fff5b4':i%2?'#ffe9a4a8':'#367f5a88');
    }
  }
  for(const b of layout.landmarks) {
    if(!['forge','tavern','grog','tureen','bakery'].includes(b.id))continue;
    const x=b.x+b.w*.5-38,y=b.y+b.h/2-(b.id==='tureen'?204:b.id==='bakery'?180:164);
    for(let i=0;i<6;i++) {
      const rise=(i/6+t*.24)%1;
      oval(c,x+Math.sin(rise*6)*10,y-rise*59,5+rise*18,5+rise*10,'rgba(255,244,215,'+.28*(1-rise)+')');
    }
  }
  c.restore();
}

// Each entry owns both its drawing and the independent PNG's direction.
// Reusing a roof or stone brush never merges two physical collisions.
const paintings={
 [manor]:{
  lodge:[chateau,'Loge du jardinier. Deux niveaux de pierre claire, lucarnes bleues sous une toiture d’ardoise. Cheminées de brique symétriques.'],
  hedge:[gardenPlot,'Parterre d’entrée. Tracer les chemins du buis dans un rectangle vert sombre à rebords de mousse blonde.'],
  hall:[chateau,'Corps de logis de Moulinsart. Deux pavillons d’ardoise à trois rangs de baies encadrent un fronton à horloge. Pierre blonde, cheminées de brique et lanternes aux jambages de la porte.'],
  roses:[gardenPlot,'Roseraie. Haie taillée et fleurs carmin et ivoire disposées en ovale autour d’un carré creux.'],
  greenhouse:[chateau,'Orangerie. Toit vitré turquoise sur montants de fonte, rang de plantes à travers le verre et entrée cintrée.'],
  dovecote:[chateau,'Pigeonnier d’angle. Trois rangs de boulins noirs sous un haut toit en ardoise et un petit fanion bleu.'],
  pass:[barrier,'Grille du parc. Barreaux bleu acier à pointes dorées et disque rouge. Après ouverture, les poteaux de pierre restent éclairés de vert.'],
  lime:[gardenPlot,'Tilleuls. Troncs parallèles et trois couronnes étagées au feuillage découpé par le soleil du matin.'],
  cedars:[gardenPlot,'Groupe de cèdres de l’allée haute. Deux sujets plus petits encadrent le fût central, sous-bois sombre.'],
  maze:[gardenPlot,'Labyrinthe de buis occidental. Deux lignes végétales repliées sur le carré de la pelouse, flancs vert bouteille.'],
  box:[gardenPlot,'Buis du grand virage. Haies rectangulaires à étages imbriqués. Liséré jaune sur les feuilles hautes.'],
  'west-lawn':[gardenPlot,'Corbeille de roses ouest. Buis rectangulaire bas planté de touches rouges et jaunes en ellipse.'],
  'east-lawn':[gardenPlot,'Boulingrin oriental. Encadrement de buis, fleurs blanches et corail sur deux lignes de fuite symétriques.'],
  coach:[chateau,'Remise aux voitures. Long toit d’ardoise à faible pente, deux cheminées, deux fenêtres et portail de bois sombre.'],
  basin:[props,'Fontaine en pierre blonde. Deux vasques superposées, reflets blancs des trois filets d’eau sur la coupelle.']
 },
 [court]:{
  watch:[fort,'Tour de garde. Cylindre crénelé à trois meurtrières, bannière rouge au-dessus de la pierre et porte en bois.'],
  stable:[cottage,'Écurie du bailli. Galerie basse à colombages de chêne, porte en anse de panier et couverture rouille.'],
  council:[fort,'Salle du conseil. Les douze places de la Table ronde composent le médaillon de l’entrée. Deux tours de pierre grise, étendards carmin, torches et porte à ferrures.'],
  tavern:[cottage,'Taverne. Fenêtres chaudes en retrait sur les côtés, conduit de brique en saillie et pans de bois brun.'],
  chapel:[fort,'Chapelle. Rosace de verre, coiffe en poivrière de tuile rouge. Petite croix dorée découpée au sommet.'],
  ward:[fort,'Guérite de l’est. Tour crénelée étroite de pierre claire, trois ouvertures verticales et soubassement épais.'],
  grain:[gardenPlot,'Faisceaux de grain. Épis blonds sur tiges brunies rassemblés en rangs de hauteurs différentes.'],
  bench:[props,'Banc de la garde. Assemblage de pieux courts en chêne, traverses de couleur miel usées par les mains.'],
  pass:[barrier,'Herse des écuries. Fer peint rouge aux extrémités d’or. Fermée sous le verrou rouge, escamotée entre les deux montants verts une fois levée.'],
  'left-palisade':[props,'Palissade de l’enceinte. Rondins verticaux appointés, deux traverses claires bordées de fer noir.'],
  'right-palisade':[props,'Clôture du bailli. Petits pieux de bois brun et bandes de fixation ocre alignées sur la herse.'],
  forge:[cottage,'Atelier du forgeron. Toit rouge à grosse souche de brique, petit foyer devant le seuil et deux baies jaunes.'],
  hay:[gardenPlot,'Réserve de foin du camp. Rangées compactes d’épis dressés dont les têtes claires accrochent le soleil.'],
  archives:[cottage,'Salle des registres. Pignon roux sur charpente brune. Les baies lumineuses encadrent la porte centrale.'],
  elm:[gardenPlot,'Bosquet d’ormes. Troncs sombres, triple couvert de vertes frondaisons tachetées de lumière.']
 },
 [keep]:{
  armour:[dungeon,'Armurerie. Écu pourpre bordé de cuivre sous deux torches. Colonnes appareillées sur blocs de pierre violette.'],
  books:[dungeon,'Réserve des grimoires. Trois étagères surchargées de tranches rouges et vertes, deux torches aux extrémités.'],
  door:[dungeon,'Porte de Zangdar. Barreaux de fer, claveaux rouges et œil en losange serti d’or. Encadrer la herse de deux bannières pourpres et de flambeaux.'],
  stairs:[dungeon,'Escalier piégé. Neuf marches de pierre à nez brun clair qui rétrécissent en montant vers une torche isolée.'],
  laboratory:[dungeon,'Laboratoire. Flacons ronds roses, verts et violets rangés par taille sur des planches épaisses entre deux piliers.'],
  trap:[dungeon,'Plaque maudite. Petit mur de pierre à blason en écusson et deux flammes orange près des chants.'],
  vault:[dungeon,'Poste de garde. Étroite maçonnerie à torchères et écu central gravé d’une flèche descendante.'],
  pass:[barrier,'Herse du laboratoire. Les pointes et le disque rouge bloquent le passage. Deux flambeaux verts marquent son ouverture.'],
  chest:[props,'Malle aux potions. Trois petits coffres ferrés de noir et cerclés de cuivre, fermoir ocre au centre.'],
  bones:[props,'Reliquaires de l’ossuaire. Trois coffrets aux ferrures noires posés en pyramide, larges couvercles dorés.'],
  burner:[dungeon,'Brasier de la réserve. Gueule à trois feux derrière un rebord de fonte, deux torches plus hautes sur les côtés.'],
  dungeon:[dungeon,'Cellules de garde. Épais linteau de pierre, blason violet de la forteresse et deux colonnes à torches.'],
  salt:[props,'Coffres de sel. Boîtes épaisses en planches acajou cerclées de noir, une paire au sol et une troisième au-dessus.'],
  vats:[props,'Conteneurs de l’alchimiste. Trois petits coffres à poignées plates, face brune et bande dorée au bord des couvercles.'],
  loot:[props,'Trésor du couloir. Pile de malles fermées aux contours noirs, trois coffrets au verrou de métal jaune.']
 },
 [grove]:{
  beech:[gardenPlot,'Hêtraie de la clairière. Trois couronnes rondes au cœur vert profond, soleil par touches sur les feuilles hautes.'],
  bell:[cap,'Maison des clochettes. Chapeau bleu à pois crème évasé sur une tige jaune pâle à nervures et seuil de rondins.'],
  red:[cap,'Grande maison de la clairière. Large chapeau rouge à pois crème, cheminée décentrée et lamelles de miel. Deux hublots turquoise autour de la porte cintrée, lampe suspendue.'],
  violet:[cap,'Logis mauve. Petit champignon au chapeau indigo ponctué de blanc. Pied nervuré plus large à la base.'],
  gold:[cap,'Cuisine du gué. Coiffe de chanterelle jaune, pois pâles et porte arrondie surmontée de lamelles à contre-jour.'],
  blooms:[gardenPlot,'Haie fleurie. Quatre grands bouquets ronds à sept pétales blancs se détachent d’un massif de feuilles géantes.'],
  fern:[gardenPlot,'Fleurs des fougères. Feuillage à larges nervures, longues tiges et cœurs dorés tournés vers le passage.'],
  berries:[gardenPlot,'Baies de la lisière. Grappes rouge framboise sur un feuillage tendre au bord du sentier supérieur.'],
  snail:[props,'Escargot du gué. Corps vert anis, deux gros yeux blancs sur antennes et spirale orange soulignée de brun.'],
  leaves:[gardenPlot,'Massif du passage. Feuilles vert tendre à pli jaune et grandes pâquerettes retenues entre les tiges.'],
  pass:[barrier,'Portillon des feuilles. Sous deux petits chapeaux rouges, claie à pointes dorées. En position ouverte, seules les lanternes vertes restent.'],
  ivy:[gardenPlot,'Lierre de la barrière. Coussin de jeunes feuilles et tiges fleuries au-dessus des petits battants.'],
  burdock:[gardenPlot,'Bardanes. Grandes feuilles ovales à nervure jaune et fleurs blanches isolées en bordure de clairière.'],
  mill:[cottage,'Moulin de bois au toit rouge. Quatre ailes de toile crème à traverses larges fixées sur un axe de laiton.'],
  daisies:[gardenPlot,'Bouquet du sud. Regrouper les rosettes vert vif en bas, les marguerites aux cœurs jaunes dans la moitié haute.']
 },
 [inn]:{
  wheat:[gardenPlot,'Froment du village. Quatre rangées serrées de tiges aux épis blonds et grains ivoire, bases étagées.'],
  bakery:[cottage,'Four du village. Maison de bois aux petites baies claires, emblème de soupe fumante sur le pignon rouge et cheminée de brique.'],
  tureen:[cottage,'Auberge d’Alibert. Pignon de tuiles vert canard et grande enseigne à la marmite de soupe dorée. Croisillons de bois, deux lanternes et conduit de briques derrière la faîtière.'],
  pumpkin:[gardenPlot,'Carré de courges. Gros fruits orange à côtes verticales et pédoncules verts sur des feuilles en coussin.'],
  granary:[cottage,'Grenier de la ferme. Couverture de tuiles vertes et charpente à pans de bois sur un corps ocre à deux fenêtres.'],
  rye:[gardenPlot,'Seigle de la terrasse haute. Touffe serrée de longues pailles éclairées sur leur côté gauche.'],
  cabbage:[gardenPlot,'Planche de choux. Feuilles arrondies en couches de trois sur une bordure verte et tiges coupées.'],
  silo:[coast,'Silo du hameau. Haut cylindre à ceintures brunes, toiture en cône turquoise et porte cintrée entre les bandes.'],
  pass:[barrier,'Chaîne du moulin. Fermée sur un lourd macaron barré entre deux poteaux. La chaîne rentrée libère le chemin balisé en vert.'],
  beets:[gardenPlot,'Rangs de betteraves. Bulbes carmin à lobes noirs sur tapis de fanes et de feuilles nervurées.'],
  squash:[gardenPlot,'Potager de l’est. Courges en touffes orange sous des tiges vert sombre, disposées à ras du sol.'],
  cart:[props,'Charrette du marché. Deux roues à moyeu de métal, caisse en lattes brunes et montants de bois clair.'],
  bridge:[props,'Caisses de la passerelle. Trois caissettes épaisses cerclées de métal et fermoir jaune, une sur les deux autres.'],
  pear:[gardenPlot,'Verger des poires. Trois houppiers étagés couverts de fruits jaune doré, troncs bruns et buissons bas.'],
  sunflower:[gardenPlot,'Massif de tournesols. Feuillage en cœur, quatre grandes fleurs à pétales jaunes autour de disques bruns.']
 },
 [rift]:{
  spire:[cavern,'Cimes de basalte. Cinq aiguilles violettes aux arêtes de jade, anneaux d’écho au pied de la cassure.'],
  ribs:[cavern,'Côtes de la corniche. Rochers en os ivoire sur un trou en ellipse aux trois reflets verts concentriques.'],
  maw:[cavern,'Seuil du gouffre. Deux piliers à flammes vertes sous une dentelle de neuf aiguilles violettes. Suspendre un cristal creux dans le triangle du portique, au-dessus des cercles lumineux de l’abîme.'],
  shard:[cavern,'Dents du versant est. Schiste bleu et mauve en contre-jour, traits de turquoise sur les fractures verticales.'],
  shelf:[cavern,'Replat du gouffre. Crêtes de pierre grenue et marches en ellipse au fond d’une bouche de pénombre.'],
  bone:[cavern,'Rocher des ossements. Cinq pointes de pierre froide rehaussées d’un trait vert sur un trou violet.'],
  eye:[cavern,'Œil du mont Mucus. Forme elliptique noire surmontée d’une ligne dentelée de roche à pointes irrégulières.'],
  crack:[cavern,'Crevasse du nord. Fente large à bordure lilas. Les éclats de roche se dressent en éventail derrière elle.'],
  bottom:[cavern,'Faille de la descente. Creux horizontal très sombre et cinq aspérités sur la lèvre du fond.'],
  pass:[barrier,'Chaîne de corniche. Deux flambeaux tirent sur l’orange quand le verrou est tiré. Flammes vertes et chaîne disparue après ouverture.'],
  chasm:[cavern,'Abîme de l’est. Profonde bouche aux anneaux sombres et à l’éclat vert, paroi taillée en pointes au nord.'],
  fang:[cavern,'Crocs de la grotte. Cinq grands piliers d’ivoire émergent au-dessus d’une vasque sombre sur le flanc sud.'],
  abyss:[cavern,'Puits de pierre. Trous concentriques à liseré turquoise avec une crête asymétrique en haut du puits.'],
  blind:[cavern,'Bouche aveugle. Corniche violette à facettes et goulet noir aux réfractions vertes, deux arêtes très sombres.'],
  cave:[cavern,'Grotte du retour. Ouverture basse dans la roche, trois traits d’écho vert et crête déchiquetée en retrait.']
 },
 [castle]:{
  keep:[fort,'Donjon de Montmirail. Large fût de pierre ocre, toit de tuiles rouges en poivrière, fanion violet et porte à clous.'],
  half:[cottage,'Logis à colombages. Gros pans de bois sur enduit blond et toit de chêne bruni. Fenêtres jaunes de part et d’autre du seuil.'],
  portcullis:[fort,'Grande salle. Courtine rousse entre deux tours à toits coniques. Écu violet au-dessus d’une haute herse, flammes des torches au niveau des jambages.'],
  pepper:[fort,'Tour en poivrière. Coiffe de tuile rouge soulignée de terre cuite claire, fût à meurtrières et entrée voûtée.'],
  wall:[fort,'Courtine. Pierre de taille rousse, rang serré de créneaux et quatre meurtrières dans la partie basse.'],
  tile:[fort,'Tourelle de guet. Petite poivrière rouge à joints noirs et assises de pierre chaudement éclairées.'],
  moat:[props,'Pieux des douves. Pointes de chêne en brochette sur deux lisses de bois usé au-dessus du canal.'],
  oaks:[gardenPlot,'Bois du domaine. Trois chênes denses, jeunes feuilles blondes en hauteur et fougères au pied des troncs.'],
  pass:[barrier,'Passage du pont-levis. Grille violette avec témoin rouge quand elle est fermée. En position levée laisser un tablier dégagé entre deux veilleuses vertes.'],
  pier:[props,'Culée du pont. Pieux de bois sombre en rangée avec deux traverses claires renforcées aux bords.'],
  millstone:[props,'Meule. Disque de pierre brune gravé d’une spirale sombre, posé verticalement au bord des douves.'],
  reed:[gardenPlot,'Rive du fossé. Tiges dépassant les grandes feuilles aquatiques et fleurs pâles accrochées au sommet.'],
  barrow:[props,'Charrette de la cour. Grandes roues sombres, caisse en lattes de chêne et renforts jaune paille.'],
  well:[props,'Puits de la cour. Assises arrondies, bouche noire, tambour ocre suspendu à deux pieux et filin central.'],
  shutter:[cottage,'Maison du sénéchal. Pignon de bois sur murs blonds. Deux fenêtres d’ambre encadrent une porte rustique.'],
  van:[props,'Intrus de la cour. Fourgon moderne argenté, deux vitres bleues, bande rouge et un petit gyrophare bleu vif sur le pavillon.']
 },
 [island]:{
  palm:[coast,'Palmiers du cap. Deux fûts évasés à couronnes de sept palmes émeraude, fruits bruns sous le départ des feuilles.'],
  grog:[cottage,'Comptoir du grog. Pignon de planches rouges et conduit de brique en biais, poutres en croix sur les ailes.'],
  flag:[cottage,'Maison de l’équipage. Le pavillon noir à tortue verte flotte sur un mât haut retenu par quatre haubans. Couverture bleu marine, roue de gouvernail dorée et lanternes.'],
  fish:[cottage,'Poissonnerie du quai. Seuil de bois clouté et fenêtres jaunes sous des planches de toiture couleur rouille.'],
  light:[coast,'Phare de l’anse. Fût sable à trois bandes rouges, lanterne d’ambre rayonnante et chapeau pointu écarlate.'],
  reef:[coast,'Récif de l’anse. Série de dents de roche brune à reflets blonds et mousse blanche à la base.'],
  chest:[props,'Magot du cap. Trois coffres en bois de cale à grandes sangles et bande de laiton sur chaque couvercle.'],
  frond:[coast,'Palmeraie du chemin haut. Deux couronnes palmées à contre-jour et deux noix de coco suspendues.'],
  dinghy:[coast,'Canot d’abordage. Petite coque d’acajou aux flancs inclinés et clous dorés, deux pointes de proue.'],
  ship:[coast,'Galion du grand ponton. Double mât à pavillons noirs, deux étages de voiles crème, fanal à la proue et sabords sous une lisse d’or.'],
  pass:[barrier,'Chaîne du péage. Fermée, elle pend en arc de cuivre avec un verrou orange. Ouverte, deux lanternes vertes indiquent le passage.'],
  turtle:[props,'Pierre de la Tortue. Petite statue verte au dos enroulé en spirale et à la tête levée vers la droite.'],
  coconut:[coast,'Bosquet de cocotiers. Deux troncs anguleux, sept palmes aux pointes biseautées et grappes en haut des fûts.'],
  cabin:[cottage,'Cabane des pêcheurs. Pignon roux sur un quadrillage de bois bruni. Porte de bois et vitrages jaune beurre.'],
  nets:[props,'Coffres des filets. Trois boîtes de ravitaillement épaisses aux sangles noires et aux verrous de laiton.']
 }
};

function centre(world,plan,brief) {
  const sprites=Object.fromEntries(Object.entries(paintings[world]).map(([id,[,description]])=>[id,description]));
  return {plan,ground,air,prop,sprites,brief};
}
export default {
  [manor]:centre(manor,estate,'Le gravier de la cour d’honneur dessine deux demi-lunes devant une façade de pierre blonde. Encadrer le parvis de buis, de roses et d’une serre vitrée. À l’est, la grille donne sur une allée courte, mais les voitures peuvent longer le parc au-delà du pigeonnier. Réserver la perspective du château depuis le losange bleu au milieu de l’allée.'),
  [court]:centre(court,petitions,'Autour des douze motifs du conseil, la cour prend la forme d’un anneau irrégulier entre la taverne et les écuries. Les bannières rouges des tours et le médaillon de la Table ronde signalent le nord. Dessiner la palissade à l’ouest et conserver une sente extérieure qui longe le guet pour éviter la herse.'),
  [keep]:centre(keep,corridors,'Les couloirs coudés de Zangdar se croisent près des rayonnages de la bibliothèque. Montrer la herse à l’œil serti d’or et les flacons du laboratoire sans les confondre avec la grille de service. Vers l’est, le passage par les fioles et la guérite contourne le verrou. Éclairage de torches sur dalles violacées.'),
  [grove]:centre(grove,mushroomRing,'Les sentiers ocre dessinent des pétales entre des maisons champignons. Garder la grande coiffe rouge au centre, les petites maisons bleu et mauve de part et d’autre. La clairière fleurie débouche sur une haie au sud. La route des escargots permet de contourner le portillon jusqu’au moulin.'),
  [inn]:centre(inn,terraces,'À Emelka, la route descend du grenier par des potagers en terrasses vers le seuil de l’auberge. La marmite chaude sous le pignon turquoise fait face à un motif de dix graines. Entre les betteraves et les courges, placer une chaîne que la route extérieure évite par le moulin. Conserver la fumée sur un calque mobile.'),
  [rift]:centre(rift,abyss,'Le temple du gouffre se révèle entre deux feux verts et neuf dents minérales. Trois corniches inégales bordent des trous sombres. Les anneaux turquoise au fond des failles suggèrent le retour des voix. Les passerelles de planches mènent à la spirale du centre. Le long détour occidental évite la chaîne de la descente.'),
  [castle]:centre(castle,centuries,'L’écu des tours de Montmirail surplombe des douves et un pont à palissades. Le rempart ouest contourne le passage. Rapprocher les couvertures en poivrière et les murs d’ocre autour du seuil. Le fourgon argenté au sud-est appartient à une autre époque. Garder un contraste franc avec la charrette sur la rive opposée.'),
  [island]:centre(island,turtle,'Le pavillon à la tortue domine la maison du quai, entre palmiers et phare de l’anse. Les pontons en biais coupent la plage. Faire passer une chaîne entre le phare et la poissonnerie, contour par le récif. L’ancre au centre du ponton indique la direction du galion, dont les voiles claires se détachent de la mer.')
};
