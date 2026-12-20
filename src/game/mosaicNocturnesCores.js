import { TAU, cream, gold, ink, rect, line, poly, oval, glow, floor, at } from './mosaicFacadeBrushes.js';
import { path, block, run, site } from './mosaicStreetPlans.js';
import { STREET_ROUTES } from './mosaicStreetRoutes.js';
import { MOSAIC_PERSON_FOOT_OFFSET as FOOT } from './mosaicCityRuntime.js';
import { drawBiomeGround } from './mosaicBiomeGround.js';

const roofs='Banlieue 13', screen='Duke Nukem', lobby='Hotline Miami', ward='Max Payne 2';
const bank='Payday', fields='PUBG', pines='Rambo', windows='Tom Clancy’s Splinter Cell';
const tall=(id,...base)=>block(id,'tower',...base);
const low=(id,...base)=>block(id,'plinth',...base);
const gate=(x,y,w)=>block('pass','gate',x,y,w,42);
const course=(id,...legs)=>run(...STREET_ROUTES[id].slice(3),...legs);

// Roof bridges zigzag from one fire escape to the next. The shutters
// on the old loading lift are the only direct route across the west gap.
function concrete(){
  const beams=[[180,245],[342,80],[541,80],[715,254],[908,102],[1150,102],[1299,251],[1510,251],[1678,83],[1740,245]];
  return {
    landmarks:[
      tall('vent',270,425,211,137),tall('dish',514,435,122,98),low('sign',1083,231,96,66),
      tall('casino',837,435,343,147),tall('masts',1216,426,129,137),tall('block',1520,420,231,168),
      low('skylight',215,624,154,110),gate(358,633,116),low('engine',459,639,72,78),
      low('steps',1577,668,145,128),low('rail',301,920,244,85),low('chair',665,927,122,116),
      tall('water',1104,909,143,134),low('pipes',1379,905,216,98)
    ],
    flow:course(roofs,beams[1],beams[3],beams[4],beams[6],beams[8]),
    sites:[site('A',342,80,'Échelle de secours','Fire escape'),site('B',1740,812,'Rampe des livraisons','Loading ramp')],
    paths:[
      path('jumps',63,...beams),
      path('cornice',71,[180,245],[82,390],[82,926],[252,1040],[1740,1040],[1740,245]),
      path('slab',59,[342,80],[410,272],[410,437],[410,524],[358,554],[82,554]),
      path('bridge',78,[358,554],[669,554],[803,605],[1068,547],[1740,547]),
      path('west',63,[715,254],[606,334],[619,554]),
      path('mast',56,[1299,251],[1111,310],[1093,365],[1068,547]),
      path('scaffold',68,[1510,251],[1361,328],[1361,547],[1530,547]),
      path('hoist',67,[358,554],[358,744],[82,744]),
      path('decks',64,[358,744],[544,744],[694,667],[835,764],[1107,764],[1268,669],[1418,812],[1740,812]),
      path('gantry',54,[1068,547],[1268,669],[1253,830],[1209,944],[1209,1040]),
      path('beacon',68,[803,605],[835,764],[835,1040]),
      path('walkway',54,[544,744],[544,826],[483,914],[483,1040]),
      path('planks',65,[1418,812],[1519,831],[1585,919],[1585,1040]),
      path('rope',56,[669,554],[694,667])
    ]
  };
}

function boulevard(){
  const strip=[[180,245],[433,245],[566,112],[844,112],[985,253],[1210,253],[1364,99],[1588,99],[1740,245]];
  return {
    landmarks:[
      tall('shop',258,411,222,175),tall('palm',515,456,131,117),tall('film',863,436,379,164),
      tall('star',1201,444,120,128),tall('bar',1476,445,191,151),low('tape',759,267,127,66),
      low('crate',169,626,121,96),low('meter',1473,646,74,86),gate(1578,638,121),low('bin',1674,638,67,125),
      low('roadster',298,932,260,122),low('hydrant',586,920,83,91),low('palm2',1081,932,121,107),
      low('van',1422,916,231,100)
    ],
    flow:course(screen,strip[1],strip[2],strip[4],strip[5],strip[7]),
    sites:[site('A',1588,99,'Tour de projection','Projection tower'),site('B',586,1040,'Passage des studios','Studio crossing')],
    paths:[
      path('strip',86,...strip),
      path('ramp',60,[180,245],[60,365],[60,915],[185,1040],[1740,1040],[1740,245]),
      path('fame',88,[60,555],[1222,555],[1354,590],[1578,559],[1740,559]),
      path('curb',121,[60,770],[1740,770]),
      path('box',69,[433,245],[411,555],[411,770]),
      path('left',63,[566,112],[620,302],[620,555]),
      path('right',63,[1210,253],[1096,320],[1096,555]),
      path('alcove',54,[1364,99],[1320,267],[1320,580]),
      path('stunt',66,[1578,559],[1578,770],[1600,904],[1600,1040]),
      path('walk',94,[854,555],[854,770],[776,851],[776,1040]),
      path('poster',82,[1222,555],[1130,770],[1220,860],[1220,1040]),
      path('turn',67,[411,770],[486,870],[486,1040]),
      path('bus',59,[1320,580],[1320,770])
    ]
  };
}

function motel(){
  const rooms=[[180,245],[180,124],[493,124],[493,245],[757,245],[757,99],[1124,99],[1124,256],[1442,256],[1442,93],[1740,93],[1740,245]];
  return {
    landmarks:[
      tall('jukebox',303,413,197,146),tall('speaker',559,414,125,175),
      tall('phone',827,432,265,154),tall('palm',1117,438,153,154),
      tall('screen',1454,427,248,165),low('trolley',323,232,114,82),
      low('vase',181,650,95,115),gate(307,637,133),low('chair',411,651,60,106),low('bar',1546,637,235,114),
      low('mat',294,941,264,95),low('cassette',673,923,182,117),
      low('sofa',1136,923,215,143),low('bath',1455,913,140,126)
    ],
    flow:course(lobby,rooms[2],rooms[4],rooms[5],rooms[7],rooms[9]),
    sites:[site('A',757,99,'Suite du dernier étage','Penthouse suite'),site('B',1740,726,'Sortie de la piscine','Pool exit')],
    paths:[
      path('rooms',71,...rooms),
      path('pool',68,[180,245],[74,245],[74,1040],[1740,1040],[1740,245]),
      path('disco',76,[74,548],[1740,548]),
      path('passage',67,[307,548],[307,770]),
      path('carpet',95,[74,770],[480,770],[630,624],[1034,624],[1190,770],[1740,770]),
      path('towels',61,[493,245],[451,296],[451,548],[480,770],[480,1040]),
      path('player',69,[757,245],[657,304],[657,548],[657,624]),
      path('club',58,[1124,256],[1003,297],[1003,548],[1003,624]),
      path('tv',56,[1442,256],[1239,256],[1239,548]),
      path('grid',61,[480,770],[1190,770]),
      path('rug',88,[830,624],[830,1040]),
      path('corner',71,[1320,548],[1320,1040]),
      path('sauna',71,[1609,770],[1609,1040])
    ]
  };
}

function hospital(){
  const corridor=[[180,245],[345,245],[345,96],[638,96],[638,215],[1089,215],[1089,95],[1340,95],[1340,237],[1740,237]];
  return {
    landmarks:[
      tall('lift',216,432,182,164),tall('chart',521,430,132,142),
      tall('nurses',783,434,260,149),tall('monitor',1076,436,153,156),
      tall('windows',1470,432,283,159),low('vent',878,105,154,66),
      low('beds',257,649,216,100),low('cabinet',1458,666,108,90),
      gate(1579,655,128),low('bins',1681,652,61,88),
      low('trolley',250,920,198,111),low('chairs',600,917,247,106),
      low('bed',1179,920,240,130),low('oxygen',1455,920,114,113)
    ],
    flow:course(ward,corridor[2],corridor[4],corridor[5],corridor[7],corridor[8]),
    sites:[site('A',345,96,'Unité de nuit','Night ward'),site('B',1178,1040,'Vestibule des admissions','Admissions lobby')],
    paths:[
      path('night',79,...corridor),path('delivery',58,[180,245],[80,245],[80,1040],[1740,1040],[1740,237]),
      path('meals',62,[345,245],[394,313],[394,571]),
      path('rooms',101,[80,571],[1430,571],[1579,551],[1740,551]),
      path('lines',69,[638,215],[638,571],[638,764]),
      path('east',66,[1089,215],[961,307],[961,571]),
      path('ward',68,[1340,237],[1235,307],[1235,571],[1235,764]),
      path('visitor',66,[1579,551],[1579,784],[1579,1040]),
      path('lobby',101,[80,764],[1235,764],[1332,784],[1740,784]),
      path('a',64,[436,571],[436,820],[405,931],[405,1040]),
      path('night-desk',97,[842,571],[842,1040]),
      path('exit',63,[1332,784],[1332,1040]),
      path('xray',57,[774,571],[774,764])
    ]
  };
}

function treasury(){
  const columns=[[180,245],[316,89],[603,89],[766,249],[934,249],[1109,249],[1275,89],[1569,89],[1740,245]];
  return {
    landmarks:[
      tall('clock',266,418,165,191),tall('left',527,450,125,155),
      tall('facade',866,440,376,169),tall('right',1199,450,121,147),
      tall('safe',1453,435,230,179),low('crown',925,92,217,88),
      low('ribbon',156,644,90,98),gate(279,647,134),low('screen',399,644,92,111),
      low('stairs',1517,650,175,105),low('van',313,907,267,148),low('sacks',648,927,170,109),
      low('stone',1137,912,177,143),low('fountain',1427,917,146,115)
    ],
    flow:course(bank,columns[1],columns[3],columns[5],columns[6],columns[7]),
    sites:[site('A',1275,89,'Coursive du coffre','Vault gallery'),site('B',1740,812,'Rampe des fourgons','Van ramp')],
    paths:[
      path('gold',71,...columns),
      path('ring',71,[180,245],[66,363],[66,925],[182,1040],[1740,1040],[1740,245]),
      path('capital',63,[66,565],[279,565],[520,565],[675,619],[871,619],[1064,619],[1218,565],[1740,565]),
      path('plaza',84,[66,761],[471,761],[675,701],[1064,701],[1259,761],[1740,761]),
      path('ornament',60,[316,89],[409,309],[409,565]),
      path('ornament-east',60,[1569,89],[1640,304],[1640,565]),
      path('service',63,[279,565],[279,761]),
      path('arches',71,[766,249],[634,340],[634,604],[634,715],[517,886],[517,1040]),
      path('service-arches',71,[1109,249],[1123,392],[1123,598],[1123,719],[1287,853],[1287,1040]),
      path('sun',112,[866,547],[866,1040]),
      path('promenade',60,[520,565],[471,761]),
      path('court',58,[1218,565],[1259,761]),
      path('lane',61,[1640,565],[1684,761],[1612,952],[1612,1040])
    ]
  };
}

function terrain(){
  const ridge=[[180,245],[382,102],[672,217],[901,94],[1150,93],[1354,277],[1544,189],[1686,131],[1740,245]];
  return {
    landmarks:[
      tall('mast',209,413,123,136),tall('farm',483,410,222,155),
      low('truck',813,435,266,138),low('drop',1171,435,152,152),
      tall('silo',1548,440,197,135),low('tarp',718,102,118,61),low('marker',1124,249,117,117),
      low('shed',184,648,143,105),low('bales',412,667,159,118),
      low('drums',1467,667,113,102),gate(1589,670,111),low('barrel',1681,670,58,98),
      low('trench',252,894,182,117),low('wall',599,915,191,73),low('jeep',1164,914,225,129),
      low('targets',1450,917,130,103)
    ],
    flow:course(fields,ridge[1],ridge[2],ridge[3],ridge[5],ridge[7]),
    sites:[site('A',901,94,'Crête des parachutes','Parachute ridge'),site('B',252,1040,'Tranchée de départ','Starting trench')],
    paths:[
      path('crest',79,...ridge),
      path('rim',70,[180,245],[66,420],[66,891],[168,1040],[1740,1040],[1740,245]),
      path('village',71,[66,535],[307,590],[611,541],[790,621],[1022,554],[1310,588],[1589,578],[1740,523]),
      path('cut',68,[1589,578],[1589,765],[1651,886],[1618,1040]),
      path('river',73,[66,745],[302,790],[505,790],[779,739],[1027,801],[1240,722],[1589,765],[1740,812]),
      path('hay',54,[382,102],[318,302],[307,590],[302,790]),
      path('watch',64,[672,217],[623,379],[611,541],[505,790],[433,877],[460,1040]),
      path('barn',63,[901,94],[1040,257],[1022,554],[779,739],[808,904],[686,1040]),
      path('fence',55,[1354,277],[1310,588],[1240,722],[1353,879],[1304,1040]),
      path('sprint',68,[611,541],[779,739]),
      path('markers',53,[790,621],[1027,801],[997,1040]),
      path('drop',67,[1022,554],[1240,722])
    ]
  };
}

function switchbacks(){
  const brook=[[180,245],[424,207],[620,87],[819,222],[986,91],[1197,155],[1416,260],[1621,90],[1740,245]];
  return {
    landmarks:[
      tall('fir',211,441,135,125),low('timber',548,423,164,141),
      tall('mine',837,439,279,158),tall('falls',1157,432,167,151),
      tall('lookout',1516,417,201,156),low('nest',644,261,64,69),
      low('spruce',155,642,98,126),gate(271,631,120),low('boulder',410,656,118,80),
      low('jeep',1541,648,198,91),low('river',255,902,219,131),
      tall('cabin',615,916,200,125),low('stump',1124,889,150,89),
      tall('grove',1393,909,143,125),low('fire',1161,270,112,71)
    ],
    flow:course(pines,brook[1],brook[2],brook[4],brook[6],brook[7]),
    sites:[site('A',1621,90,'Crête du guetteur','Lookout ridge'),site('B',1740,812,'Passerelle aval','Downstream crossing')],
    paths:[
      path('brook',63,...brook),
      path('bank',66,[180,245],[72,354],[61,705],[80,963],[225,1040],[1740,1040],[1740,245]),
      path('approach',74,[61,541],[271,556],[436,554],[667,600],[873,582],[1044,546],[1317,597],[1570,543],[1740,550]),
      path('veil',56,[271,556],[271,750]),
      path('lower',66,[63,793],[271,750],[544,775],[759,698],[972,804],[1274,754],[1475,761],[1740,812]),
      path('bluff',61,[424,207],[383,407],[436,554]),
      path('log',59,[620,87],[773,247],[661,356],[667,600],[759,698],[795,876],[759,1040]),
      path('fir',66,[986,91],[1016,339],[1044,546],[972,804],[1030,923],[993,1040]),
      path('lookout',57,[1416,260],[1321,376],[1317,597],[1274,754],[1278,920],[1198,1040]),
      path('bridge',78,[873,582],[759,698]),
      path('logging',57,[544,775],[461,898],[419,1040]),
      path('ford',63,[1475,761],[1564,810],[1564,893],[1610,1040]),
      path('shortcut',52,[667,600],[544,775])
    ]
  };
}

function ministry(){
  const ledges=[[180,245],[275,153],[537,153],[650,266],[888,266],[1056,98],[1273,98],[1408,233],[1523,233],[1674,82],[1740,245]];
  return {
    landmarks:[
      tall('tank',199,423,137,156),tall('fan',496,412,222,170),
      tall('atrium',858,440,321,164),tall('mesh',1169,420,155,151),
      tall('archives',1489,429,241,165),low('tray',753,106,135,81),
      low('shutter',203,631,193,113),low('cam',1468,651,91,120),
      gate(1579,646,120),low('panel',1683,651,68,124),
      low('van',291,925,218,122),low('satellite',605,912,166,123),
      low('substation',1118,918,215,123),low('skylight',1447,917,157,99)
    ],
    flow:course(windows,ledges[1],ledges[3],ledges[5],ledges[7],ledges[9]),
    sites:[site('A',537,153,'Passage des antennes','Antenna walk'),site('B',1447,1040,'Verrière basse','Lower skylight')],
    paths:[
      path('ledge',58,...ledges),
      path('alley',60,[180,245],[63,358],[63,963],[144,1040],[1740,1040],[1740,245]),
      path('dossiers',70,[63,558],[453,558],[597,616],[924,616],[1130,554],[1740,554]),
      path('shade',74,[63,735],[349,735],[349,785],[686,785],[743,728],[995,728],[1052,785],[1390,785],[1390,736],[1740,736]),
      path('stair',62,[275,153],[327,300],[327,558],[349,735]),
      path('conduit',56,[650,266],[650,616],[686,785],[749,862],[749,1040]),
      path('shade2',59,[1273,98],[1273,252],[1058,303],[1058,370],[1058,576]),
      path('beams',58,[1408,233],[1297,330],[1297,554],[1390,736]),
      path('security',66,[1579,554],[1579,736],[1619,876],[1619,1040]),
      path('wall',63,[453,558],[453,1040]),
      path('foyer',92,[829,554],[829,728],[921,820],[921,1040]),
      path('records',61,[1130,554],[1052,785],[1309,785],[1309,1040])
    ]
  };
}

// Surface, pavement, deep border, curb, signal paint and reflected light.
const palette={
  [roofs]:['#403b47','#ab8c73','#271f34','#e4c09a','#ffe082','#ed754d'],
  [screen]:['#774766','#4a415f','#281933','#d0b188','#ffc156','#fa7691'],
  [lobby]:['#261e51','#7d2f69','#150f35','#f153a2','#f4be5c','#45f6f7'],
  [ward]:['#35404c','#707b74','#18202c','#bbc0ab','#841c32','#a6f1db'],
  [bank]:['#635148','#d2bca0','#393038','#876943','#f7d16e','#f8f2d2'],
  [fields]:['#817b48','#b88e57','#55462c','#dec184','#f0cc75','#ec594e'],
  [pines]:['#143b36','#745338','#242625','#a18451','#eaaf60','#87c9b8'],
  [windows]:['#142834','#314451','#090f1d','#588691','#9bd887','#86e9ec']
};
const white='#fff9dc', aqua='#57f1e5', red='#ef4751', steel='#617489', night='#17192d', rose='#ff5398', green='#71e09b';
function star(c,x,y,size,fill,outline){
  const vertices=[];
  for(let i=0;i<10;i++){
    const a=TAU*i/10, r=size*(i%2?.46:1);
    vertices.push([x+r*Math.sin(a),y-r*Math.cos(a)]);
  }
  poly(c,vertices,fill,outline);
}
function dash(c,points,color,w,on,off){
  c.setLineDash([on,off]);
  line(c,points,color,w);
  c.setLineDash([]);
}
function beams(c,x,y,w,h,tint){
  for(let j=0;j<h-10;j+=15){
    rect(c,x,y+j,w,10,tint);
    rect(c,x+3,y+j,w-6,3,'#ffffff3b');
  }
}
function stripe(c,x,y,w,h,body,paint){
  rect(c,x,y,w,h,body);
  for(let i=2;i<w-h-1;i+=h+7){
    poly(c,[[x+i,y+h],[x+i+h-3,y],[x+i+h+4,y],[x+i+7,y+h]],paint,null);
  }
}
function arrow(c,x,y,angle,tint){
  c.save();
  c.translate(x,y);
  c.rotate(angle);
  for(const z of [-14,3])line(c,[[z-7,-11],[z+4,0],[z-7,11]],tint,5);
  c.restore();
}
function tile(c,x,y,w,h,base,shade,rim,sw){
  rect(c,x,y,w,h,base);
  for(let i=0;i<w;i+=sw){
    rect(c,x+i,y,1,h,shade);
    rect(c,x+i+1,y,1,h,rim);
  }
  for(let j=0;j<h;j+=sw){
    rect(c,x,y+j,w,1,shade);
    rect(c,x,y+j+1,w,1,rim);
  }
}
function plates(c,x,y,w,h,edge,mid){
  floor(c,x,y,w,h,mid,edge);
  rect(c,x+3,y+3,w-6,3,'#ffe7c450');
  rect(c,x+w-5,y+5,3,h-10,'#00062450');
  for(const dx of [x+8,x+w-12])for(const dy of [y+8,y+h-12]){
    rect(c,dx,dy,4,4,edge);
    rect(c,dx,dy,3,1,'#ffffff66');
  }
}
function tar(c){
  // Windows seen below the slabs give the roofs their height.
  for(let j=-38;j<1090;j+=40){
    for(let i=0;i<1810;i+=102){
      rect(c,i+4,j+4,95,35,'#312a39');
      for(let b=0;b<4;b++)rect(c,i+11+b*22,j+14,11,22,(i+j+b)%5?'#5e4d58':'#c17958');
    }
  }
  const decks=[[115,276,258,277],[421,293,174,269],[647,287,421,275],[1117,308,216,267],[1373,328,294,229],
    [89,570,431,192],[508,558,677,227],[1195,575,252,238],[1454,553,271,274],
    [129,791,324,231],[504,789,315,212],[1008,816,504,194],[1533,818,174,207]];
  for(const [x,y,w,h] of decks){
    floor(c,x,y+11,w,h,'#332b37');
    tile(c,x,y,w,h,'#907764','#664f533d','#ffddab3a',34);
    rect(c,x,y,w,8,'#e1ba8d');
    rect(c,x,y+h-7,w,7,'#5f4650');
    stripe(c,x+13,y+h-22,w-26,12,'#524046','#f4c778');
  }
  for(let j=0;j<39;j++){
    const x=(j*589)%1653,y=34+(j*39)%990;
    line(c,[[x,y],[x+36,y],[x+44,y+8],[x+64,y+8]],'#2d222b4d');
  }
}
function avenue(c){
  tile(c,0,-24,1820,1120,'#956075','#482d4b','#cd8e9c',47);
  for(let i=102;i<1700;i+=75){
    rect(c,i-31,588,64,76,'#773c5e');
    star(c,i,623,25,'#ea7792','#f7c169');
    oval(c,i,623,5,5,'#ffdea2',ink);
  }
  for(const [x,y] of [[810,460],[535,495],[1442,423]])glow(c,x,y,235,'#ffba5580');
  for(let i=0;i<1800;i+=119)line(c,[[i,1028],[i+61,858],[i+180,858]],'#eecba68f',5);
}
function carpet(c){
  tile(c,0,-24,1820,1120,'#27305a','#2c1336','#46579f',42);
  for(let j=0;j<1060;j+=84)for(let i=0;i<1799;i+=84){
    const x=i+(j%168?0:42),y=j+42;
    line(c,[[x-31,y+5],[x,y-29],[x+32,y+5],[x,y+27],[x-31,y+5]],'#b36ca678',4);
    rect(c,x-4,y-4,9,9,'#20c8cc');
  }
  tile(c,470,535,734,292,'#382854','#130f25','#822971',31);
  for(let i=0;i<22;i++)for(let j=0;j<8;j++){
    rect(c,474+i*33,546+j*34,30,31,(i-j)%3 ? '#81276f':'#c12a83');
  }
  for(let x=127;x<1740;x+=218){
    glow(c,x,428,185,'#ee1db780');glow(c,x+84,945,156,'#26c8fd66');
  }
}
function linoleum(c){
  tile(c,0,-24,1820,1120,'#515961','#232634','#97989d',53);
  for(let i=0;i<1740;i+=53)for(let j=0;j<1040;j+=53){
    if((i+j)%106===0)rect(c,i+2,j-22,50,50,'#c7e9d348');
  }
  for(let i=31;i<1740;i+=117){
    for(let j=0;j<7;j++)rect(c,i+j*6,424+j*26,6,104,'#0b102720');
    rect(c,i,888,79,148,'#abcdd526');
  }
  for(const x of [259,745,1138,1509])glow(c,x,528,185,'#c8eed334');
}
function marble(c){
  tile(c,0,-24,1820,1120,'#a08a70','#5c4c51','#dfc8a9',77);
  for(let i=0;i<1830;i+=77)for(let j=0;j<1060;j+=77){
    const y=j-24;
    poly(c,[[i-10,y],[i,y+10],[i+10,y],[i,y-10]],'#413242','#f8de99');
    line(c,[[i+62,y+2],[i+70,y+20],[i+41,y+48],[i+44,y+52],[i+24,y+71]],'#fff9da29');
  }
  for(let i=0;i<6;i++)rect(c,624-i*22,428+i*22,484+i*44,19,i%2?'#f0d7b7':'#dbc6a7');
}
function meadow(c){
  for(let i=-1;i<8;i++){
    for(let j=0;j<6;j++){
      const x=i*244+(j%2)*89,y=j*191-22;
      const col=['#9c8b49','#af9952','#727646','#81864a'][(i+2*j+4)%4];
      rect(c,x,y,241,187,col);
      for(let k=0;k<15;k++)rect(c,x+3+k*16,y+2,4,179,'#2f461e21');
    }
  }
  for(let k=0;k<1204;k++){
    const x=(k*373+Math.sin(k*26)*12)%1807, y=(k*157)%1072;
    line(c,[[x-4,y-5],[x,y],[x+3,y-7]],k%3?'#3c6437':'#e0c868',2);
  }
}
function river(c){
  for(let j=0;j<370;j++){
    const x=(j*248.4)%1840, y=8+(j*423)%1105;
    oval(c,x,y,18+j%21,14+j%14,['#1e4535','#2a513c','#3d5a39'][j%3]);
    rect(c,x+7,y-6,7,3,'#77924f');
  }
  const course=[[1235,-97],[935,263],[1132,534],[878,790],[624,945],[713,1112]];
  line(c,course,'#605743',189);
  line(c,course,'#163238',157);
  line(c,course,'#267175',134);
  line(c,course,'#32888b',81);
  dash(c,course,'#9ccfbe',4,14,39);
  for(let j=0;j<175;j++){
    const x=(j*63.21)%1740, y=8+(j*77.548)%1060;
    line(c,[[x-8,y],[x-6,y-2],[x+2,y-2],[x+5,y+1]],'#7bd0c045',2);
  }
}
function roofsAtNight(c){
  tile(c,0,-24,1820,1120,'#142d39','#0b1c29','#254457',69);
  for(let x=102;x<1720;x+=190){
    for(let y=42;y<1080;y+=132){
      plates(c,x,y,162,94,'#081421','#223941');
      for(let i=0;i<8;i++)rect(c,x+15,y+10+i*10,132,5,'#0e1e2b');
    }
  }
  for(let i=0;i<5;i++){
    line(c,[[185+i*8,1088],[185+i*8,695],[310+i*8,581],[310+i*8,130]],'#4e665b',4);
    line(c,[[1491+i*8,812],[1491+i*8,476],[1701+i*8,261]],'#345269',5);
  }
}
const texture={
  [roofs]:tar,[screen]:avenue,[lobby]:carpet,[ward]:linoleum,[bank]:marble,
  [fields]:meadow,[pines]:river,[windows]:roofsAtNight
};

function streets(c,key,roads){
  const [,top,edge,curb,signal,light]=palette[key];
  const forest=key===pines||key===fields;
  const borders=forest?[[edge,7],[curb,3],[top,0]]:[[edge,17],[curb,12],[edge,4],[top,0]];
  for(const [colour,add] of borders){
    for(const lane of roads)line(c,lane.points,colour,lane.width+add);
  }
  for(const lane of roads){
    const p=lane.points,w=lane.width;
    switch(key){
      case roofs:
        dash(c,p,'#63444355',w-5,4,32);
        dash(c,p,'#fff3bbad',4,21,17);
        break;
      case screen:
        dash(c,p,'#f5cb86ac',3,29,25);
        if(lane.id==='curb')rect(c,70,777,1664,2,'#fcc86c');
        break;
      case lobby:
        dash(c,p,'#c4418d',w-13,5,16);
        dash(c,p,light,4,6,24);
        break;
      case ward:
        dash(c,p,'#2d3d4540',w-3,2,43);
        line(c,p,lane.id==='lobby'||lane.id==='night-desk'?signal:'#aec4bb',6);
        break;
      case bank:
        dash(c,p,'#906d542f',w-1,2,46);
        dash(c,p,'#ffe8ba',6,5,29);
        break;
      case fields:
        dash(c,p,'#5741284f',w-14,6,9);
        line(c,p,top,w-39);
        dash(c,p,'#d7b97e8c',5,4,15);
        break;
      case pines:
        dash(c,p,'#bf97504a',w-6,3,14);
        dash(c,p,'#4439337b',6,5,26);
        break;
      case windows:
        dash(c,p,'#111f2c',w-5,4,42);
        dash(c,p,'#b4df9b',3,5,69);
        break;
    }
  }
}

function markings(c,u){
  if(u===roofs){
    for(const [x,y,a] of [[671,679,-.3],[948,769,0],[500,744,0],[1261,675,.4],[357,515,1.58]])arrow(c,x,y,a,white);
    for(const [x,y,w] of [[339,303,7],[821,825,8],[604,369,8],[1079,373,6]]){
      beams(c,x,y,30,w*15,'#edc586');
      for(const i of [x-2,x+29])rect(c,i,y-4,5,w*15,'#4c3542');
    }
    for(let i=0;i<8;i++)rect(c,705+i*31,585,12,4,'#ffe2a665');
  }else if(u===screen){
    for(const x of [380,785,1210,1563]){
      for(let j=0;j<6;j++)rect(c,x,719+j*18,64,8,'#fff6b8bf');
    }
    for(const x of [295,666,1073,1428])arrow(c,x,795,0,'#e7d4be');
    for(let i=0;i<10;i++)rect(c,685+i*37,528,13,6,'#ffe9a6');
  }else if(u===lobby){
    for(const r of [45,31,17])oval(c,828,687,r,r*.75,null,'#ffb798',3);
    for(const x of [502,715,946,1193]){
      poly(c,[[x-18,747],[x,730],[x+18,747],[x,764]],'#6d2660','#4dc4e9');
      star(c,x,747,9,gold,'#e42b88');
    }
  }else if(u===ward){
    for(const x of [470,851,1154,1535]){
      arrow(c,x,736,0,'#cee5d7');arrow(c,x,588,Math.PI,'#375058');
    }
    for(let i=0;i<3;i++){
      floor(c,545+i*17,676+i*8,16,24,'#c7c3ba','#535668');
      rect(c,546+i*17,689+i*8,11,3,'#c1696a');
    }
    line(c,[[914,670],[945,670],[956,655],[974,689],[984,672],[1044,672]],'#f7e9d38c',4);
  }else if(u===bank){
    for(const [rx,ry,col] of [[146,94,'#604442'],[135,83,'#d6b266'],[128,79,'#433844'],[117,72,'#77534c']]){
      oval(c,865,673,rx,ry,col);
    }
    for(let i=0;i<16;i++){
      const t=TAU*i/16;
      poly(c,[[865+Math.cos(t)*112,673+Math.sin(t)*67],[865+Math.cos(t+.17)*57,673+Math.sin(t+.17)*33],
        [865+Math.cos(t-.17)*57,673+Math.sin(t-.17)*33]],i%2?gold:cream,null);
    }
    oval(c,865,673,53,31,'#4a4341',gold,4);
    star(c,865,673,24,gold,cream);
    for(const [x,y] of [[545,636],[625,712],[1071,710],[1251,610],[598,681]]){
      c.save();c.translate(x,y);c.rotate(Math.sin(x*.233));
      floor(c,-15,-7,30,14,'#5a9666','#244643');oval(c,0,0,5,4,cream);c.restore();
    }
  }else if(u===fields){
    for(const [x,y] of [[285,791],[859,761],[1438,760],[1366,578],[1198,186],[356,143]])arrow(c,x,y,-.04,white);
    for(let i=0;i<5;i++)line(c,[[498+i*27,812],[511+i*27,823]],'#f6e5bb8c',5);
    for(let i=0;i<7;i++)rect(c,735+i*21,548,11,7,'#41372970');
  }else if(u===pines){
    for(const [x,y,theta] of [[864,767,.47],[1027,573,-.18],[699,997,1.55]]){
      c.save();c.translate(x,y);c.rotate(theta);
      floor(c,-75,-37,150,74,'#513328');
      for(let i=-73;i<74;i+=16){
        rect(c,i,-36,13,71,'#a97950');rect(c,i,-36,3,71,'#e0ae78');
        for(const y of [-30,28])rect(c,i+5,y,4,4,night);
      }
      c.restore();
    }
  }else{
    for(let i=0;i<9;i++){
      rect(c,727+27*i,574,12,5,'#81f47a');
      rect(c,710+27*i,742,4,8,'#9ff1e3');
    }
    for(const x of [468,1146,1400]){
      stripe(c,x,756,139,14,'#142733','#e0c762');
    }
    for(const x of [515,930,1325])arrow(c,x,597,-.05,'#94d1cc');
  }
}

function ground(c,room,layout){
  drawBiomeGround(c,room,layout);
  const u=room.universe;
  c.save();c.translate(0,FOOT);
  c.beginPath();c.rect(0,-FOOT,1805,1096+FOOT);c.clip();
  c.lineJoin='round';c.lineCap='butt';
  rect(c,0,-FOOT,1806,1096+FOOT,palette[u][0]);
  texture[u](c);
  streets(c,u,layout.paths.filter(lane=>!lane.id.startsWith('outer-')||lane.points[0][0]===1740||lane.points[0][1]===1040));
  markings(c,u);
  c.restore();
}

// Assets are drawn from the midpoint of the front edge. Shape helpers
// share a two-pixel contour while the materials belong to each street.
function box(c,x,y,w,h,tone,trim=cream){
  floor(c,x,y,w,h,tone);
  rect(c,x+2,y,4,h,trim+'86');rect(c,x+w-8,y+1,8,h-1,ink+'5e');
  rect(c,x,y+h-6,w,6,ink+'62');
  poly(c,[[x-1,y],[x+9,y-12],[x+w-11,y-12],[x+w+1,y]],tone);
  rect(c,x+6,y-5,w-12,4,trim);
}
function dial(c,x,y,r,tone,dark=ink){
  oval(c,x,y,r,r,dark,night);
  oval(c,x,y,r-4,r-4,tone,dark);
  oval(c,x,y,r-9,r-9,dark,cream,2);
  for(let i=0;i<8;i++){
    const t=i*TAU/8;
    oval(c,x+Math.cos(t)*(r-6),y+Math.sin(t)*(r-6),2,2,white);
  }
}
function glass(c,x,y,w,h,tone){
  floor(c,x,y,w,h,tone);
  rect(c,x+2,y+2,w-4,5,'#1829416f');
  poly(c,[[x+2,y+h-2],[x+w*.59,y+2],[x+w*.8,y+2],[x+w*.25,y+h-2]],'#ffffff47',null);
  line(c,[[x+w*.42,y+h-2],[x+w*.91,y+6]],'#ffffff6a',2);
  rect(c,x,y+h-6,w,4,'#e1ead963');
}
function windowsGrid(c,x,y,n,m,w,h,tone,lit){
  for(let i=0;i<n;i++)for(let j=0;j<m;j++){
    const xx=x+w*i,yy=y+h*j;
    glass(c,xx,yy,w-7,h-8,(i+j*2)%4?tone:lit);
    rect(c,xx+Math.floor(w*.4),yy,3,h-8,ink);
  }
}
function lamps(c,x,y,count,gap,tint){
  for(let i=0;i<count;i++){
    oval(c,x+i*gap,y,5,5,tint,ink);rect(c,x-2+i*gap,y-3,4,3,white);
  }
}
function stairs(c,x,y,w,n=3,tone=steel){
  for(let i=0;i<n;i++){
    floor(c,x-w/2-5*i,y-(n-i)*9,w+i*10,8,tone);
    rect(c,x-w/2-5*i+2,y-(n-i)*9,w+i*10-4,3,white+'a5');
  }
}
function slats(c,x,y,w,n){
  for(let i=0;i<n;i++){
    rect(c,x,y+i*9,w,6,night);rect(c,x,y+i*9,w,2,'#dcd5c678');
  }
}
function mast(c,x,y,s=1){
  at(c,x,y,()=>{
    poly(c,[[-21,-4],[-3,-135],[3,-135],[21,-4]],'#586278');
    for(let i=0;i<5;i++){
      const lo=17-i*2.7;
      line(c,[[-lo,-5-i*24],[lo,-5-i*24],[3-lo,-27-i*24],[lo-3,-27-i*24],[-lo,-5-i*24]],cream,2);
    }
    floor(c,-29,-107,58,8,steel);
    floor(c,-21,-81,42,6,steel);
    oval(c,0,-138,7,7,red,ink);
    glow(c,0,-138,24,'#ff4240cb');
  },s);
}
function dish(c,w){
  box(c,-w*.45,-42,w*.9,42,steel);
  floor(c,-9,-99,18,57,'#a09790');
  c.save();c.translate(0,-95);c.rotate(-.53);
  oval(c,-3,6,w*.46,w*.27,'#4d5972',ink,4);
  oval(c,0,0,w*.45,w*.26,'#d6ccac',ink,3);
  oval(c,-7,4,w*.3,w*.14,'#a69b90');
  line(c,[[-19,7],[15,-52],[29,7]],night,4);
  oval(c,15,-52,8,8,red,ink);c.restore();
}
function fan(c,x,y,s){
  at(c,x,y,()=>{
    dial(c,0,0,54,steel);
    for(let i=0;i<6;i++){
      c.rotate(TAU/6);
      poly(c,[[0,-6],[-9,-25],[-7,-39],[8,-43],[19,-34],[5,-7]],'#a9c7bf');
    }
    oval(c,0,0,11,11,'#385777',night);
    oval(c,0,0,5,5,cream);
    for(const dy of [-22,0,22])rect(c,-36,dy,72,2,ink+'98');
  },s);
}
function car(c,w,metal,van=false){
  at(c,0,0,()=>{
    const hi=van?-102:-71;
    poly(c,[[-94,-20],[-94,-41],[-64,-52],[-38,hi],[van?87:38,hi],[82,-50],[93,-42],[93,-19]],metal,ink,4);
    poly(c,[[-53,-52],[-34,hi+6],[-9,hi+6],[-9,-52]],'#71c4cd');
    glass(c,1,hi+6,van?30:37,-hi-55,'#549da6');
    if(van){
      floor(c,40,-96,35,42,metal);slats(c,44,-93,27,4);
    }
    rect(c,-90,-41,179,6,white+'90');
    floor(c,-90,-26,182,12,steel);
    floor(c,-95,-36,15,12,white);floor(c,80,-36,12,12,red);
    for(const x of [-59,60]){
      oval(c,x,-16,19,19,night,ink);
      oval(c,x,-16,11,11,steel,cream);
      oval(c,x,-16,5,5,night);
    }
    rect(c,-8,-51,3,27,night);
    rect(c,16,-46,13,4,ink);
  },w/200);
}
function pine(c,x,y,s,tint,tip){
  at(c,x,y,()=>{
    floor(c,-8,-58,16,56,'#754739');
    for(let i=0;i<4;i++){
      const w=60-i*8,j=-33-i*33;
      poly(c,[[-w,j],[0,j-75],[w,j],[w*.58,j-6],[w*.35,j+7],[1,j],[1-w*.45,j+7],[-w*.61,j-4]],tint);
      poly(c,[[-w+3,j-4],[0,j-71],[-w*.22,j-24],[2,j-25],[-w*.47,j-10]],tip,null);
      line(c,[[11,j-32],[29-i*3,j-12],[10,j-21]],'#081e28a8',3);
    }
  },s);
}
function palm(c,x,y,s,lit){
  at(c,x,y,()=>{
    poly(c,[[-15,-3],[3,-75],[-13,-127],[0,-132],[24,-79],[10,-5]],'#9c6a48',ink,4);
    for(let i=0;i<5;i++)line(c,[[-10+i*3,-6-i*13],[0+i*3,-9-i*13],[10+i*3,-5-i*13]],'#fbc45a',3);
    for(let i=0;i<8;i++){
      c.save();c.translate(-8,-127);c.rotate(i*TAU/8+.15);c.scale(1,(i%3)*.14+.7);
      poly(c,[[0,-1],[13,-46],[32,-68],[19,-46],[22,-35],[12,-37],[19,-20],[11,-24],[13,-9]],i%2?'#2a8e7c':'#2ecf96');
      line(c,[[1,-7],[12,-40],[26,-61]],lit,2);c.restore();
    }
    oval(c,-7,-124,9,9,'#b67349',ink);
  },s);
}
function chandelier(c,x,y){
  for(let i=0;i<5;i++){
    const dx=x+(i-2)*12;
    line(c,[[x,y],[dx,y-12],[dx,y-22]],gold,4);
    oval(c,dx,y-24,4,7,white);
    glow(c,dx,y-24,18,'#ffbd4970');
  }
}

function rooftopArt(c,b){
  const w=b.w;
  switch(b.id){
    case 'vent':
      box(c,-101,-108,201,97,'#72655e');
      fan(c,-47,-62,.83);fan(c,47,-62,.83);
      rect(c,-95,-106,190,5,gold);
      break;
    case 'dish': dish(c,w);break;
    case 'sign':
      box(c,-39,-53,78,47,'#923d43');
      arrow(c,0,-30,.01,cream);break;
    case 'casino':
      box(c,-166,-155,332,147,'#864139','#e7b164');
      for(const x of [-144,144]){
        floor(c,x-17,-163,34,152,'#502f38');
        for(let i=0;i<10;i++)oval(c,x,-146+i*13,4,4,i%2?gold:cream);
      }
      windowsGrid(c,-111,-93,6,1,39,68,'#304456','#e89055');
      floor(c,-49,-81,98,56,night);
      for(const x of [-42,3])glass(c,x,-76,39,53,'#698586');
      stairs(c,0,0,141,3,'#80544b');
      // Roof cornice with thirteen brass lamps and a pair of loaded dice.
      poly(c,[[-123,-102],[-139,-164],[-78,-164],[-64,-192],[64,-192],[78,-164],[139,-164],[123,-102]],'#5a283d',gold,4);
      lamps(c,-113,-109,13,19,'#ffdd94');
      for(const s of [-1,1]){
        c.save();c.translate(s*34,-151);c.rotate(s*.25);
        floor(c,-25,-25,50,50,s<0?cream:'#e24d44');
        const dot=s<0?'#693242':white;
        for(const y of [-14,14])for(const x of [-13,13])oval(c,x,y,4,4,dot);
        if(s<0)oval(c,0,0,5,5,dot);
        c.restore();
      }
      for(const x of [-91,91])star(c,x,-137,19,gold,cream);
      break;
    case 'masts':
      box(c,-53,-44,106,42,'#6f6556');
      mast(c,0,-43,1);slats(c,-38,-39,76,3);break;
    case 'block':
      box(c,-110,-161,220,155,'#795b51','#b7a688');
      windowsGrid(c,-97,-154,5,4,41,33,'#433c55','#e49a55');
      for(const y of [-109,-44]){
        floor(c,-114,y,228,7,'#c7ab8e');
        for(let i=-109;i<108;i+=16)rect(c,i,y-19,4,22,ink);
        rect(c,-113,y-19,229,4,ink);
      }
      break;
    case 'skylight':
      box(c,-73,-59,146,52,'#534553');glass(c,-69,-59,137,45,'#769398');
      for(let x=-42;x<50;x+=30)rect(c,x,-59,5,46,night);break;
    case 'engine':
      box(c,-32,-86,64,78,'#8a6142');slats(c,-24,-74,47,5);
      stripe(c,-27,-24,54,11,night,gold);break;
    case 'steps':
      for(let i=0;i<8;i++)box(c,-66+i*3,-112+i*14,132-i*6,13,'#6c5753');
      for(const x of [-59,59])rect(c,x-2,-118,6,116,'#e89355');
      break;
    case 'rail':
      for(let i=-111;i<120;i+=30)floor(c,i,-66,4,64,steel);
      floor(c,-115,-56,230,8,'#ce7555');floor(c,-115,-27,230,8,'#d99361');break;
    case 'chair':
      box(c,-47,-87,94,58,'#b14434');
      box(c,-51,-55,102,35,'#c05539');
      for(const x of [-56,38])box(c,x,-56,17,54,'#73354a');
      rect(c,-19,-46,24,7,cream);break;
    case 'water':
      for(const x of [-42,33])floor(c,x,-97,9,96,'#5e3a32');
      line(c,[[-42,-8],[40,-69],[40,-8],[-42,-69]],'#5e3a32',6);
      floor(c,-61,-156,122,98,'#a46346');
      for(let x=-52;x<60;x+=12)rect(c,x,-154,4,96,'#6f473e');
      for(const y of [-142,-81])floor(c,-63,y,126,6,steel);
      poly(c,[[-69,-154],[1,-190],[69,-154]],'#735058');break;
    case 'pipes':
      for(let i=0;i<3;i++){
        floor(c,-101,-79+i*25,201,19,'#c27654');
        rect(c,-97,-76+i*25,196,5,'#f2ad78');
      }
      for(const x of [-72,58])floor(c,x,-82,15,77,steel);
      break;
  }
}

function boulevardArt(c,b){
  switch(b.id){
    case 'shop':
      box(c,-109,-148,218,141,'#bd6744');
      windowsGrid(c,-95,-133,5,2,40,52,'#415780','#f7a860');
      for(let i=0;i<13;i++)floor(c,-103+16*i,-94,14,30,i%2?white:'#d5414c');
      floor(c,-103,-24,208,13,cream);break;
    case 'palm': case 'palm2':
      box(c,-56,-29,112,26,'#ae7062');
      palm(c,6,-21,.93,cream);break;
    case 'film':
      box(c,-176,-181,352,174,'#a24e55',gold);
      for(const x of [-157,157]){
        box(c,x-18,-190,36,177,'#c27c4f',cream);
        rect(c,x-9,-179,18,159,'#e85451');
        for(let i=0;i<11;i++)oval(c,x,-167+i*14,4,4,white);
      }
      for(const x of [-119,-58,7,70]){
        glass(c,x,-86,52,68,'#457394');
        floor(c,x+3,-49,46,6,gold);
      }
      stairs(c,0,0,237,2,'#9b6681');
      // Layered canopy with fins and a film-reel silhouette.
      for(let i=0;i<3;i++){
        const d=9*i;
        floor(c,-146-d,-155+i*21,292+2*d,20,i===1?'#763452':'#d5984f');
        rect(c,-143-d,-150+i*21,286+2*d,4,i===1?rose:cream);
      }
      for(const x of [-102,102])star(c,x,-134,22,'#ffec92','#862638');
      dial(c,0,-160,57,gold);
      for(let i=0;i<5;i++){
        const a=i*TAU/5;
        oval(c,Math.sin(a)*31,-160+Math.cos(a)*31,12,12,cream,'#df775b');
      }
      oval(c,0,-160,9,9,red,cream);
      lamps(c,-151,-93,19,17,cream);
      break;
    case 'star':
      floor(c,-9,-124,18,122,steel);
      dial(c,0,-103,57,'#ed6175');
      star(c,0,-100,41,gold,cream);
      glow(c,0,-100,57,'#ff68386b');break;
    case 'bar':
      box(c,-91,-139,182,132,'#67527a');
      windowsGrid(c,-76,-76,4,1,39,65,'#304365','#8c667d');
      floor(c,-76,-132,152,45,'#332445');
      for(let i=0;i<3;i++){
        const x=-52+i*52;
        line(c,[[x-15,-122],[x,-107],[x+15,-122],[x-15,-122]],i===1?gold:rose,3);
        line(c,[[x,-105],[x,-96],[x-8,-96],[x+8,-96]],aqua,3);
      }
      break;
    case 'tape':
      box(c,-58,-53,116,44,'#432f47');
      floor(c,-46,-43,92,24,cream);
      for(const x of [-33,33])oval(c,x,-31,8,8,ink,gold);
      rect(c,-16,-34,32,8,red);
      break;
    case 'crate':
      box(c,-54,-83,108,76,'#965740');
      line(c,[[-45,-16],[46,-76],[-44,-76],[47,-16]],'#d69b58',7);break;
    case 'meter':
      floor(c,-5,-85,10,82,steel);
      box(c,-26,-123,52,61,'#984157');
      dial(c,0,-96,19,'#ff915d');
      line(c,[[0,-96],[7,-103]],white,3);break;
    case 'bin':
      box(c,-29,-82,58,79,'#286767');
      floor(c,-33,-83,68,11,'#468b83');slats(c,-23,-45,46,3);break;
    case 'roadster':car(c,b.w,'#f04752');break;
    case 'van':car(c,b.w,'#7457a6',true);break;
    case 'hydrant':
      floor(c,-23,-75,46,71,red);
      oval(c,0,-74,24,13,'#ec6855',ink);
      floor(c,-33,-57,66,23,red);
      dial(c,0,-42,15,gold);
      rect(c,-17,-68,7,15,cream);
      floor(c,-29,-13,58,12,'#962f41');break;
  }
}
function motelArt(c,b){
  switch(b.id){
    case 'jukebox':
      oval(c,0,-106,79,73,'#dc4697',ink,4);
      floor(c,-79,-102,158,96,'#ab3a77');
      for(const r of [69,55,43])oval(c,0,-101,r,r,'#36175e',r===55?gold:aqua,5);
      floor(c,-47,-102,94,58,'#612777');
      lamps(c,-35,-82,5,17,gold);
      slats(c,-37,-59,74,4);
      for(const x of [-67,56])floor(c,x,-98,11,82,aqua);
      floor(c,-80,-16,160,14,rose);break;
    case 'speaker':
      box(c,-57,-163,114,156,'#22203e',aqua);
      dial(c,0,-125,30,rose);dial(c,0,-55,44,aqua);
      oval(c,0,-54,19,19,'#df4194',ink);break;
    case 'phone':
      box(c,-126,-102,252,95,'#39616e',aqua);
      for(let i=0;i<10;i++)rect(c,-113+i*24,-84,14,66,'#3a305b');
      floor(c,-132,-110,264,16,'#f9a073');
      poly(c,[[-80,-25],[-63,-134],[63,-134],[80,-25]],'#ca306f',night,5);
      floor(c,-78,-39,156,18,'#8e235b');
      dial(c,0,-83,42,'#faafa2');
      for(let i=0;i<9;i++){
        const th=TAU*i/10;
        oval(c,Math.cos(th)*25,-83+Math.sin(th)*25,5,5,white);
      }
      oval(c,0,-83,12,12,rose,aqua);
      line(c,[[86,-129],[112,-114],[110,-85],[92,-81],[91,-60],[110,-53],[106,-25],[80,-24]],night,6);
      poly(c,[[-106,-129],[-104,-156],[-79,-174],[-48,-180],[50,-180],[79,-174],[104,-156],[106,-129],
        [64,-119],[50,-142],[-50,-142],[-64,-119]],'#ff5284',ink,5);
      line(c,[[-89,-151],[-70,-164],[-41,-170],[41,-170],[67,-164],[84,-155]],'#ffccba',5);
      break;
    case 'palm':
      box(c,-64,-45,128,40,'#8f388b',rose);palm(c,8,-33,.97,aqua);break;
    case 'screen':
      box(c,-119,-151,238,144,'#62276d',rose);
      floor(c,-109,-141,218,122,'#202145');
      oval(c,0,-79,55,55,'#fb735e');
      for(let i=0;i<7;i++)rect(c,-62,-85+i*9,124,3+i%3,'#202145');
      for(let i=0;i<3;i++)line(c,[[-104,-47+i*9],[103,-47+i*9]],'#7b3b99',4);
      break;
    case 'trolley':
      box(c,-48,-55,96,44,'#d7985d',rose);
      for(const x of [-29,29])oval(c,x,-9,9,9,ink,gold);
      line(c,[[-49,-24],[-49,-79],[-22,-101],[30,-101],[48,-79],[48,-24]],gold,5);break;
    case 'vase':
      poly(c,[[-17,-4],[-31,-58],[-15,-85],[-17,-102],[19,-102],[15,-85],[31,-58],[17,-4]],'#196e89');
      for(let i=0;i<5;i++)line(c,[[-24+i*12,-91],[0,-126],[i*19-38,-152]],green,5);
      rect(c,-20,-64,40,5,aqua);break;
    case 'chair':
      oval(c,0,-39,29,39,'#973367',night);
      oval(c,0,-23,27,17,rose,night);
      break;
    case 'bar':
      box(c,-111,-76,222,72,'#78236b',aqua);
      for(let i=0;i<7;i++){
        const x=-91+i*29;
        floor(c,x,-106,11,21,i%2?rose:aqua);floor(c,x+3,-115,5,10,cream);
      }
      slats(c,-96,-61,192,5);
      break;
    case 'mat':
      box(c,-119,-48,238,40,'#82246c');
      for(let i=-99;i<=99;i+=33)star(c,i,-29,13,rose,aqua);break;
    case 'cassette':
      floor(c,-85,-96,170,91,night,rose);
      floor(c,-72,-84,144,65,'#d454a4');
      for(const x of [-42,42])dial(c,x,-53,24,aqua);
      rect(c,-12,-58,24,11,white);rect(c,-69,-12,138,4,aqua);break;
    case 'sofa':
      box(c,-99,-109,198,88,'#88478d',rose);
      for(const x of [-85,4])box(c,x,-55,81,39,'#e85598',cream);
      for(const x of [-104,86])box(c,x,-71,18,65,'#e85598');
      break;
    case 'bath':
      box(c,-65,-103,130,98,'#a5e0dc',aqua);
      glass(c,-47,-91,94,66,'#3183a1');oval(c,16,-56,13,8,null,white);
      rect(c,-11,-99,22,12,steel);break;
  }
}
function hospitalArt(c,b){
  switch(b.id){
    case 'vent':
      box(c,-71,-61,142,54,'#46585d','#acbbae');
      slats(c,-61,-55,122,4);
      break;
    case 'lift':
      box(c,-87,-171,174,166,'#46585d','#acbbae');
      floor(c,-66,-142,132,133,'#aeb4ac');
      for(const x of [-57,6])glass(c,x,-134,52,119,'#718684');
      floor(c,-17,-165,34,13,night);rect(c,-6,-162,10,7,red);
      break;
    case 'chart':
      box(c,-59,-153,118,145,'#646c6a');
      floor(c,-48,-140,96,116,'#e4dabe');
      for(let i=0;i<6;i++)rect(c,-34,-113+i*12,63-i*5,4,steel);
      rect(c,-16,-140,32,11,night);
      break;
    case 'nurses':
      box(c,-123,-155,246,151,'#627778','#aed7cf');
      windowsGrid(c,-106,-123,5,1,44,63,'#36535d','#c3dfc5');
      for(const x of [-105,-30,45])floor(c,x,-60,60,44,'#79867d');
      box(c,-127,-69,254,12,'#afad9a');
      floor(c,-100,-155,200,25,'#49464a');
      // Turquoise medical cross on a round porcelain plaque.
      oval(c,0,-125,46,46,'#e2dac6',night,4);
      rect(c,-13,-158,26,66,'#287d7e');rect(c,-33,-138,66,26,'#287d7e');
      rect(c,-108,-32,211,8,'#863239');
      break;
    case 'monitor':
      floor(c,-8,-72,16,66,steel);floor(c,-52,-12,104,11,'#798994');
      box(c,-71,-146,142,99,'#8e9b91');
      floor(c,-61,-136,122,68,'#172a2c');
      for(let i=-51;i<=60;i+=15)rect(c,i,-133,1,61,'#0e6263');
      for(const y of [-121,-107,-93,-79])rect(c,-55,y,111,1,'#0e6263');
      line(c,[[-55,-93],[-32,-93],[-18,-106],[-8,-97],[-1,-128],[11,-76],[20,-94],[53,-94]],'#97fbb8',4);
      lamps(c,-44,-57,4,23,green);break;
    case 'windows':
      box(c,-138,-153,276,150,'#44444f','#889ea4');
      windowsGrid(c,-123,-144,5,2,51,59,'#36588a','#a9cab7');
      for(const x of [-114,37])slats(c,x,-140,38,5);
      break;
    case 'beds':case 'bed':{
      const w=b.w;
      for(const x of [-w*.38,w*.38])oval(c,x,-10,11,11,night,steel);
      floor(c,-w*.46,-92,w*.92,65,'#83988f');
      floor(c,-w*.43,-86,w*.86,46,'#c6c5a6');
      floor(c,-w*.41,-80,46,35,white);
      rect(c,-w*.15,-84,w*.56,54,'#576d6e');
      rect(c,-w*.12,-84,6,54,'#739294');
      for(const x of [-w*.47,w*.44])floor(c,x,-109,7,92,'#bac8bd');
      break;
    }
    case 'cabinet':
      box(c,-47,-92,94,88,'#859282','#bfc9be');
      for(const y of [-84,-60,-36]){
        floor(c,-37,y,74,19,'#60787a');rect(c,-9,y+6,18,5,cream);
      }
      break;
    case 'bins':
      box(c,-25,-78,50,73,'#859495');slats(c,-18,-67,36,6);break;
    case 'trolley':
      box(c,-89,-73,178,65,steel);
      for(const x of [-69,69])oval(c,x,-8,8,8,night,cream);
      for(const x of [-70,-25,20])box(c,x,-88,40,15,'#949f9e');
      break;
    case 'chairs':
      for(let i=0;i<4;i++){
        const x=i*59-114;
        floor(c,x,-43,12,40,steel);floor(c,x+37,-43,12,40,steel);
        box(c,x,-79,49,46,'#586b6e');floor(c,x,-40,49,22,'#89a5a2');
      }
      break;
    case 'oxygen':
      for(const x of [-32,0,32]){
        floor(c,x-13,-91,25,88,'#727f8f');floor(c,x-6,-109,12,18,'#a4b9b8');
        rect(c,x-8,-72,15,11,'#b3dacc');
      }
      break;
  }
}

function capital(c,x,y,h,s=1){
  at(c,x,y,()=>{
    floor(c,-15,-h,30,h,'#ae8b61');
    rect(c,-12,-h,16,h,cream);
    rect(c,-9,-h+6,3,h-14,white);
    rect(c,-1,-h+6,2,h-14,'#be9c72');
    floor(c,-21,-h,42,13,'#c5985e');
    floor(c,-17,-h+12,34,8,cream);
    floor(c,-21,-15,42,14,'#ccad76');
    rect(c,-18,-13,36,4,white);
    floor(c,-24,-h-8,48,9,cream);
  },s);
}
function vault(c,x,y,s){
  at(c,x,y,()=>{
    dial(c,0,0,71,'#e6b461');
    oval(c,0,0,58,58,'#50636b',night);
    for(let i=0;i<8;i++){
      c.rotate(TAU/8);
      floor(c,-5,-56,10,26,'#d9b677');
      rect(c,-2,-54,4,25,cream);
    }
    oval(c,0,0,32,32,null,night,11);
    oval(c,0,0,32,32,null,gold,5);
    for(let i=0;i<3;i++){c.rotate(TAU/3);line(c,[[0,0],[0,-30]],cream,5);}
    oval(c,0,0,12,12,cream,night);
  },s);
}
function bankArt(c,b){
  switch(b.id){
    case 'clock':
      box(c,-52,-129,104,121,'#7c5948');
      floor(c,-62,-26,124,23,'#9b7354');
      dial(c,0,-138,67,'#dbad63');
      oval(c,0,-138,51,51,cream);
      for(let j=0;j<12;j++){
        const a=TAU*j/12;
        oval(c,44*Math.cos(a),-138+44*Math.sin(a),3,3,ink);
      }
      line(c,[[-21,-155],[0,-138],[17,-175]],ink,5);
      chandelier(c,0,-34);break;
    case 'left': case 'right':
      box(c,-55,-64,110,60,'#987456');
      capital(c,0,-65,88,1.26);
      floor(c,-35,-42,70,19,ink);
      rect(c,-23,-35,46,5,gold);
      break;
    case 'facade':
      box(c,-167,-145,334,138,'#805d46');
      windowsGrid(c,-146,-118,6,1,50,91,'#354658','#96835a');
      for(const x of [-146,-92,-40,40,92,146])capital(c,x,-25,111);
      for(const x of [-26,2])glass(c,x,-93,24,61,'#785442');
      stairs(c,0,0,331,3,'#c7a375');
      floor(c,-180,-147,360,18,'#dfba80');rect(c,-180,-147,360,5,white);
      poly(c,[[-181,-149],[0,-224],[181,-149]],'#bea16c',ink,4);
      poly(c,[[-135,-158],[0,-211],[135,-158]],'#6c5145',cream);
      for(const s of [-1,1])for(let i=0;i<4;i++)rect(c,s*(40+i*13)-4,-171+i*2,9,11-i,cream);
      vault(c,0,-182,.35);
      break;
    case 'safe':
      box(c,-106,-162,212,159,'#515961','#bcab7e');
      floor(c,-91,-146,182,133,'#34414e');
      vault(c,-13,-82,.89);
      for(const y of [-133,-45])box(c,64,y,32,26,'#b99b62');
      break;
    case 'crown':
      box(c,-100,-59,200,54,'#86553d');
      for(let i=0;i<6;i++)box(c,-87+i*29,-74,26,25,gold);break;
    case 'ribbon':
      for(const x of [-33,33]){
        floor(c,x-4,-75,8,68,'#b58855');
        oval(c,x,-8,14,7,'#ddb06e',night);
        oval(c,x,-77,9,9,cream,ink);
      }
      line(c,[[-31,-64],[-15,-46],[9,-44],[31,-64]],ink,12);
      line(c,[[-31,-64],[-15,-46],[9,-44],[31,-64]],'#b3343a',7);
      break;
    case 'screen':
      box(c,-42,-115,84,108,'#5f4845');
      floor(c,-33,-104,66,34,'#648282');
      for(let x=-25;x<23;x+=19)for(let y=-60;y<-18;y+=15)rect(c,x,y,13,9,cream);break;
    case 'stairs':
      stairs(c,0,0,104,8,'#dbc5a2');
      rect(c,-24,-69,48,64,'#922736b9');break;
    case 'van':car(c,b.w,'#455064',true);break;
    case 'sacks':
      for(const x of [-46,35]){
        poly(c,[[x-31,-4],[x-39,-38],[x-28,-68],[x-11,-76],[x-18,-94],[x+17,-94],[x+9,-76],[x+30,-65],[x+38,-42],[x+33,-4]],'#b18a5c');
        floor(c,x-14,-78,29,6,'#7f4e3b');
        oval(c,x,-42,15,16,'#b98b56','#65493d',4);
        rect(c,x-7,-45,15,5,cream);
      }
      break;
    case 'stone':
      box(c,-55,-62,110,58,'#987859');
      for(let i=0;i<7;i++){
        const x=i*20-63;
        poly(c,[[0,-59],[x-20,-121-Math.cos(i)*30],[x,-85]],i%2?'#236246':'#40915f');
      }
      break;
    case 'fountain':
      oval(c,0,-30,72,29,'#896248',night);
      oval(c,0,-39,65,21,'#65becc',cream);
      floor(c,-9,-97,18,59,'#998158');
      oval(c,0,-88,49,12,'#b89563',ink);
      for(let i=-1;i<=1;i++)line(c,[[0,-86],[i*9,-124],[i*18,-133],[i*27,-126],[i*37,-92]],'#cbede3',4);
      break;
  }
}
function target(c,x,y,s){
  at(c,x,y,()=>{
    floor(c,-8,-83,16,80,'#8d5c31');
    for(let i=0;i<5;i++)oval(c,0,-80,39-i*8,39-i*8,i%2?white:'#b73430',ink);
  },s);
}
function drums(c,x,y,s,col){
  at(c,x,y,()=>{
    floor(c,-27,-73,54,71,col);
    oval(c,0,-73,27,9,col,ink);
    for(const dy of [-52,-21])floor(c,-28,dy,56,7,'#6d6f71');
    rect(c,-22,-62,4,55,'#ffffff3c');
  },s);
}
function cottage(c,w,h,body,roof){
  box(c,-w/2,-h,w,h-4,body);
  for(let i=-w/2+11;i<w/2-3;i+=18)rect(c,i,-h+5,3,h-12,ink+'39');
  const gable=[[-w/2-11,-h+12],[-w/2+23,-h-44],[w/2-22,-h-44],[w/2+11,-h+12]];
  poly(c,gable,roof,night,4);
  for(let i=0;i<3;i++)rect(c,-w/2+18-i*10,-h-33+i*16,w-36+i*20,5,ink+'5f');
  floor(c,-22,-h*.6,44,h*.6-4,'#673c32');
  oval(c,10,-25,4,4,gold);
  for(const x of [-w*.32,w*.32]){
    glass(c,x-18,-h*.73,36,37,'#6c979b');
    rect(c,x-2,-h*.73,4,38,ink);
  }
}
function rangeArt(c,b){
  switch(b.id){
    case 'mast':
      box(c,-44,-51,88,46,'#716846');
      mast(c,0,-45,1.19);break;
    case 'farm':cottage(c,214,129,'#dfcc9c','#be6140');break;
    case 'truck':
      car(c,b.w,'#636d3f',true);
      floor(c,-4,-137,117,69,'#696640');
      for(let i=0;i<5;i++)rect(c,1+i*24,-136,7,67,'#43472c');
      rect(c,2,-134,108,5,'#c3ba76');break;
    case 'drop':
      box(c,-69,-109,138,101,'#b9362f');
      rect(c,-66,-93,129,19,'#e7463b');
      for(let i=0;i<7;i++)rect(c,-59+i*18,-91,3,79,ink+'5c');
      poly(c,[[-75,-79],[-66,-129],[53,-129],[77,-111],[75,-71],[46,-76],[26,-68],[-17,-83],[-50,-75]],'#255691');
      line(c,[[-63,-121],[54,-121],[71,-110]],'#769ad7',5);
      for(const x of [-46,39])floor(c,x,-132,8,124,'#292d29');
      stripe(c,-29,-48,59,15,night,gold);break;
    case 'silo':
      for(const x of [-47,47]){
        floor(c,x-39,-142,78,138,'#8b8b73');
        for(let i=0;i<6;i++)rect(c,x-36,-125+i*21,71,3,'#666959');
        rect(c,x-31,-135,12,125,'#d7c6a9');
        poly(c,[[x-44,-139],[x,-179],[x+45,-139]],'#9e5541');
        floor(c,x+17,-125,7,122,steel);
      }break;
    case 'tarp':
      poly(c,[[-59,-6],[-29,-71],[27,-71],[60,-6]],'#5a6542');
      poly(c,[[-59,-6],[-29,-71],[0,-6]],'#949555');
      poly(c,[[-43,-7],[-30,-50],[-18,-7]],night);
      break;
    case 'marker':target(c,0,0,1);break;
    case 'shed':
      box(c,-67,-96,134,91,'#b08554');
      floor(c,-73,-108,146,14,'#875034');
      glass(c,-54,-82,106,38,'#4e6d65');
      rect(c,1,-82,6,38,ink);break;
    case 'bales':
      for(const [x,y] of [[-13,-76],[-44,-38],[26,-38]]){
        oval(c,x+17,y,39,34,'#ba8542',ink);
        oval(c,x,y,34,34,'#edc662',ink);
        for(let i=0;i<3;i++)oval(c,x,y,25-i*8,25-i*8,null,'#b48140');
      }break;
    case 'drums':
      drums(c,-25,-17,1,'#495657');drums(c,23,0,1,'#8b3c2c');break;
    case 'barrel':drums(c,0,0,.94,'#687234');break;
    case 'trench':
      for(let j=0;j<3;j++)for(let i=0;i<4;i++){
        const x=-64+i*42-(j%2)*14,y=-61+j*24;
        oval(c,x,y,27,14,j%2?'#a4814c':'#ba9b5b',ink);
        rect(c,x-14,y-6,21,3,cream);
      }break;
    case 'wall':
      plates(c,-90,-63,180,60,night,'#af9f8c');
      stripe(c,-86,-48,171,18,ink,gold);break;
    case 'jeep':car(c,b.w,'#6f755d');break;
    case 'targets':
      target(c,-38,-25,.77);target(c,30,-5,.9);break;
  }
}
function rock(c,x,y,s){
  at(c,x,y,()=>{
    poly(c,[[-56,-14],[-47,-44],[-30,-78],[12,-82],[45,-53],[51,-18],[29,-3],[-32,-2]],'#586463');
    poly(c,[[-45,-44],[-27,-74],[9,-78],[23,-68],[-1,-54],[-5,-38]],'#839284',null);
    poly(c,[[19,-55],[37,-47],[47,-18],[26,-9],[2,-18]],'#364545',null);
    line(c,[[-41,-62],[-25,-78],[5,-79],[13,-73]],'#94b372',6);
  },s);
}
function lumber(c,x,y,s){
  at(c,x,y,()=>{
    floor(c,-42,-17,89,29,'#885037');
    rect(c,-38,-14,78,4,'#df9661');
    oval(c,44,-2,15,16,'#cfa061',ink);
    oval(c,44,-2,8,9,null,'#895737');
  },s);
}
function woodsArt(c,b){
  switch(b.id){
    case 'fir':
      pine(c,-16,-6,.99,'#1c483c','#44784c');pine(c,33,1,.65,'#497553','#739657');
      break;
    case 'timber':
      for(let j=0;j<3;j++)for(let i=0;i<2;i++)lumber(c,-39+70*i-j%2*13,-63+j*24,.78);
      break;
    case 'mine':
      rock(c,-64,-29,1.4);rock(c,63,-39,1.4);rock(c,8,-78,1.2);
      oval(c,0,-73,91,89,'#121d21','#243934',7);
      floor(c,-91,-74,182,67,'#121d21');
      for(const x of [-88,68]){
        floor(c,x,-143,20,141,'#7b4935');
        rect(c,x+3,-128,5,126,'#d78d4e');
        for(const y of [-23,-90])floor(c,x-3,y,26,10,'#4c5450');
      }
      floor(c,-111,-153,222,21,'#774232');rect(c,-106,-149,214,5,'#c18656');
      for(let i=0;i<4;i++)floor(c,-54-i*7,-58+i*15,108+i*14,7,'#72503c');
      for(const m of [-1,1]){
        line(c,[[m*23,-65],[m*45,-3]],steel,7);
        line(c,[[m*23,-65],[m*45,-3]],'#bec0a7',2);
      }
      floor(c,-16,-138,32,15,gold);glow(c,0,-120,73,'#ffb548ae');
      break;
    case 'falls':
      rock(c,-39,-44,.87);rock(c,49,-49,.8);rock(c,7,-82,1);
      oval(c,0,-21,81,18,'#4c9891','#163d48');
      for(let i=0;i<9;i++){
        const x=i*9-38;
        line(c,[[x,-121+i%3*2],[x+6,-58],[x-4,-20]],i%2?'#66bdb4':'#c6ead1',8);
        oval(c,x,-20,11,7,i%2?'#72c6bc':white);
      }
      break;
    case 'lookout':
      for(const s of [-1,1]){
        floor(c,s*53-5,-109,10,102,'#7d5541');
        line(c,[[s*53,-8],[-s*51,-94]],'#995732',9);
      }
      at(c,0,-70,()=>cottage(c,179,100,'#825133','#3e6154'));
      floor(c,-103,-74,205,15,'#653c2d');
      for(let x=-89;x<96;x+=15)floor(c,x,-100,4,27,'#c29860');
      floor(c,-98,-100,196,5,'#855536');break;
    case 'nest':pine(c,0,-4,.59,'#476540','#99ab50');break;
    case 'spruce':pine(c,0,-1,.87,'#1e453b','#6d8751');break;
    case 'boulder':rock(c,0,-1,.99);break;
    case 'jeep':car(c,b.w,'#624638');break;
    case 'river':
      rock(c,-47,-19,.98);rock(c,59,-35,.75);rock(c,20,-71,.85);
      for(let i=0;i<6;i++)rect(c,-77+i*27,-11-i%2*9,13,2,aqua);
      break;
    case 'cabin':cottage(c,182,113,'#956648','#3c5a51');break;
    case 'stump':
      floor(c,-40,-65,80,54,'#875235');
      for(let x=-35;x<33;x+=15)rect(c,x,-57,8,44,'#523c30');
      oval(c,0,-68,41,20,'#d9a25e',ink);oval(c,0,-66,23,11,null,'#77472d',3);
      lumber(c,-14,-13,.82);break;
    case 'grove':
      pine(c,23,-25,.87,'#264e3e','#629053');pine(c,-37,-2,.71,'#3b5f38','#a6b858');break;
    case 'fire':
      oval(c,0,-17,53,14,'#55433b',ink);
      for(let i=0;i<5;i++){
        const x=i*16-33;
        poly(c,[[x-6,-17],[x,-47-i%3*12],[x+10,-16]],i%2?gold:'#ed6852');
      }
      break;
  }
}
function ministryArt(c,b){
  switch(b.id){
    case 'tank':
      floor(c,-58,-154,116,124,'#3c5e74');
      oval(c,0,-155,58,20,'#537788',night);
      for(let x=-42;x<50;x+=17)rect(c,x,-131,5,99,'#718587');
      for(const y of [-117,-59])floor(c,-63,y,126,11,'#385062');
      floor(c,-49,-29,98,27,ink);
      break;
    case 'fan':
      box(c,-106,-143,212,136,'#304053','#6da3ae');
      fan(c,-52,-81,.91);fan(c,52,-81,.91);
      for(const x of [-53,53])rect(c,x-18,-20,36,5,green);
      break;
    case 'atrium':
      box(c,-153,-159,306,150,'#2e394e','#759aab');
      for(const x of [-139,94])windowsGrid(c,x,-147,2,4,28,30,'#1a374e','#bace92');
      floor(c,-77,-182,154,166,'#48606c');
      for(let j=0;j<4;j++)for(let i=0;i<6;i++)glass(c,-71+i*24,-174+28*j,19,23,i===2||i===3?'#3d917e':'#254a6b');
      for(const s of [-1,1]){
        floor(c,s*65-6,-153,12,132,'#587380');
        rect(c,s*66-2,-151,4,123,aqua);
      }
      floor(c,-51,-79,102,64,night);
      for(const x of [-36,2])glass(c,x,-74,34,54,'#396061');
      floor(c,-84,-87,168,12,steel);
      lamps(c,-19,-81,3,19,green);
      stairs(c,0,0,142,3,'#42556b');
      break;
    case 'mesh':
      box(c,-72,-140,144,135,'#3e5a65','#638496');
      floor(c,-53,-131,106,103,'#132831');
      for(let j=0;j<9;j++){
        rect(c,-51+j*12,-128,5,97,'#486573');
        rect(c,-52,-128+j*12,104,5,'#486573');
      }
      for(const x of [-48,-7,34])line(c,[[x,-8],[x,-25],[x+13,-25],[x+13,-53]],green,4);
      break;
    case 'archives':
      box(c,-113,-156,226,151,'#2b4054','#577887');
      windowsGrid(c,-102,-145,6,4,35,32,'#1b2b47','#a29a66');
      for(const i of [1,2,4])slats(c,-101+i*35,-141,24,3);
      break;
    case 'tray':
      box(c,-64,-55,128,50,'#2c4348');
      for(let i=0;i<5;i++)rect(c,-50,-46+i*9,96,4,i===4?green:ink);
      break;
    case 'shutter':
      box(c,-92,-114,184,106,'#374652','#769ea3');
      slats(c,-78,-102,156,9);
      stripe(c,-79,-21,158,13,ink,'#ccad52');break;
    case 'cam':
      floor(c,-6,-111,12,110,steel);floor(c,-33,-16,66,15,'#376578');
      poly(c,[[-39,-132],[40,-112],[33,-72],[-46,-97]],'#82989b');
      oval(c,-39,-108,13,20,'#213d54',night);
      oval(c,-44,-107,7,12,green,night);glow(c,-47,-107,25,'#57fc8e87');
      break;
    case 'panel':
      box(c,-29,-96,58,91,'#446075','#7fbcb1');
      floor(c,-19,-81,38,34,'#142d37');
      for(let i=0;i<5;i++)rect(c,-16,-77+i*6,11+i%2*13,3,green);
      break;
    case 'van':car(c,b.w,'#273b50',true);break;
    case 'satellite':dish(c,b.w);break;
    case 'substation':
      box(c,-106,-102,212,98,'#3c5664','#7b8d95');
      for(const x of [-89,7])glass(c,x,-90,83,56,'#405669');
      rect(c,-4,-106,8,101,'#a4a386');
      break;
    case 'skylight':
      box(c,-73,-58,146,52,'#354a58','#7898a4');
      glass(c,-64,-51,128,37,'#327784');
      for(let i=-43;i<55;i+=22)rect(c,i,-51,4,37,night);
      break;
  }
}

function barrier(c,b,u){
  const half=b.w/2-9, tint=b.opened?green:red;
  const [,top,edge,curb]=palette[u];
  for(const x of [-half,half]){
    box(c,x-8,-53,16,50,edge,curb);
    rect(c,x-4,-46,8,11,tint);
    glow(c,x,-40,15,tint+'89');
  }
  if(b.opened)return;
  switch(u){
    case roofs:
      floor(c,-half,-50,half*2,44,steel);
      slats(c,-half,-46,half*2,4);
      break;
    case screen:
    case bank:
      for(const [color,size] of [[ink,12],[u===bank?gold:red,7]]){
        line(c,[[-half,-47],[-half*.5,-33],[0,-29],[half*.5,-33],[half,-47]],color,size);
      }
      break;
    case lobby:
    case windows:
      for(const y of [-43,-31,-19]){
        rect(c,-half,y-4,half*2,10,u===windows?'#7bff7d44':'#e651ba55');
        rect(c,-half,y,half*2,2,u===windows?green:rose);
      }
      break;
    case ward:
      for(const x of [-half,0]){
        floor(c,x,-45,half,41,top);
        rect(c,x+2,-30,half-4,8,red);
      }
      break;
    case fields:
      stripe(c,-half,-45,half*2,26,ink,gold);
      break;
    case pines:
      floor(c,-half,-44,half*2,35,'#744230');
      for(const i of [0,1,2])rect(c,-half+14,-39+i*9,half*2-27-i*6,3,'#b17f53');
      oval(c,half-3,-26,9,17,'#e1ba7b',ink);
      oval(c,half-3,-26,5,10,null,'#7f482b');
      break;
  }
}
const artists={
  [roofs]:rooftopArt,[screen]:boulevardArt,[lobby]:motelArt,[ward]:hospitalArt,
  [bank]:bankArt,[fields]:rangeArt,[pines]:woodsArt,[windows]:ministryArt
};
function prop(c,room,b,time,{player}={}){
  const base=b.y+b.h/2;
  c.save();
  c.translate(b.x,base+FOOT);
  if(player && player.y<base && player.y>base-258 && Math.abs(player.x-b.x)<=b.w/2+12)c.globalAlpha*=.38;
  if(!b.opened)oval(c,0,-2,b.w*.51,Math.min(14,b.h*.17),'#120f2e65');
  if(b.id==='pass')barrier(c,b,room.universe);
  else artists[room.universe](c,b);
  c.restore();
}

function air(c,room,layout,time,{reducedMotion=false}={}){
  const t=reducedMotion?0:time, u=room.universe;
  c.save();
  c.translate(0,FOOT);
  if(u===ward || u===pines){
    for(let i=0;i<99;i++){
      const y=(i*167+420*t)%992+41,x=(113*i)%1680+80-y*.06;
      line(c,[[x,y],[x-3,y+13]],'#ceeaff6e',1.7);
      if(u===pines && i%5===0){
        const r=(i+t*14)%13;
        oval(c,90+80*i/5,618+41*Math.sin(i),r,r*.38,null,'#c7e9ef73',1);
      }
    }
  }else if(u===screen || u===windows){
    const greenLight=u===windows;
    for(const dir of [-1,1]){
      const x=863+123*dir,dx=x+dir*291+Math.sin(1.7*t+dir)*247;
      poly(c,[[x,313],[dx+104,813],[dx-104,813]],greenLight?'#6ef0b221':'#fff79d30',null);
      oval(c,dx,813,104,28,greenLight?'#83ef9a31':'#ffce8451');
    }
  }else if(u===lobby){
    for(let i=0;i<12;i++){
      const a=i/12*TAU+t*.85;
      glow(c,826+288*Math.cos(a),672+94*Math.sin(a),56,i%2?'#f756b57d':'#62eeee67');
    }
  }else if(u===fields){
    for(let i=0;i<7;i++){
      const r=(i*15+t*31)%105;
      glow(c,1171+Math.sin(r/32+t)*32,389-r*1.7,r*.55+24,'#fb514d87');
    }
  }else{
    for(let i=0;i<26;i++){
      const cash=u===bank;
      const x=102+(i*201+t*(cash?18:86))%1562,y=152+(i*65+t*(cash?39:19))%781;
      at(c,x,y,()=>{
        c.rotate(i+t);
        floor(c,-8,-4,16,8,cash?'#adbd9c':'#d6cabe',cash?'#496254':'#b58663');
        rect(c,-3,-2,7,3,cash?'#475647':red);
      });
    }
  }
  c.restore();
}

const sprites={
  [roofs]:{
    vent:'Extraction double. Loger deux turbines en aluminium aux pales triangulaires dans un bâti sombre avec pieds de tôle.',
    dish:'Parabole collective. Incliner la coupe ivoire vers la droite et placer un capteur rouge sur une tige noire au-dessus du socle bleu.',
    sign:'Fléchage du toit. Découper une grande flèche ocre dans une plaque rouillée et marquer son épaisseur sur la tranche.',
    casino:'Corniche du casino. Deux dés, ivoire et vermillon, entre deux étoiles sur fronton bordeaux. Souligner le bord de treize ampoules de laiton au-dessus des portes vitrées et du perron.',
    masts:'Relais hertzien. Pylône gris fin en treillis à croisillons clairs, balise rouge et caisson strié en contrebas.',
    block:'Immeuble en retrait. Façade de béton brun percée de fenêtres en bandeaux avec garde-corps et reflets du soir.',
    skylight:'Lanterneau du palier. Châssis bas aux verrières cyan découpées de nervures sombres sur cadre métallique épais.',
    pass:'Monte-charge. État fermé avec rideau gris à lames horizontales entre deux montants à feux rouges. État ouvert avec rideau rentré et feux verts.',
    engine:'Moteur du treuil. Capot étroit à persiennes surmontant une plinthe rayée jaune et noire.',
    steps:'Échelle du toit bas. Volée de marches pâles bordée de limons foncés avec ombres régulières sous les nez.',
    rail:'Garde-corps. Deux longs tubes minces en travers de montants rivés. Garder les espaces intermédiaires transparents.',
    chair:'Fauteuil abandonné. Cuir rouge usé, gros accoudoirs bordeaux et accroc crème dans l’assise.',
    water:'Réserve perchée. Cuve à lattes de bois, deux cercles métalliques et couvercle en pointe sur tréteau contreventé.',
    pipes:'Chauffage collectif. Trois conduites cuivrées parallèles bridées sur une semelle de tôle bleutée.'
  },
  [screen]:{
    shop:'Confiserie. Vitrine aux reflets ambrés sous un store rayé rouge et blanc avec petits pans tombants.',
    palm:'Palmier du cinéma. Tronc courbé, écailles de bois miel et couronne turquoise découpée sur jardinière de grès.',
    film:'Cinéma du boulevard. Énorme bobine sombre ajourée sur deux tours corail serties d’ampoules. Deux étoiles dorées et marquise festonnée au-dessus de quatre portes bleu pétrole.',
    star:'Enseigne de première. Étoile dorée dans un cercle bleu nuit à double liseré rose sur pied métallique.',
    bar:'Bar de nuit. Dessiner le néon des verres à cocktail sur une grande plaque sombre et souligner le bas du comptoir.',
    tape:'Vidéo-club. Boîtier rectangulaire surdimensionné et ouvertures circulaires des deux bobines sur une façade contrastée.',
    crate:'Caisse de livraison. Traverses de bois clair assemblées en croix sur des planches plus foncées.',
    meter:'Parcmètre. Petit cadran orange et tête métallique carrée sur un pied étroit.',
    pass:'File de la première. Fermée avec cordon rouge incurvé entre deux potelets à feux rouges. Ouverte sans cordon, deux feux verts.',
    bin:'Benne de ruelle. Cuve verte rectangulaire, couvercle débordant et nervures latérales visibles dans l’ombre.',
    roadster:'Coupé du boulevard. Longue caisse rouge, pavillon bas à vitres cyan, jantes claires et pare-chocs chromés.',
    hydrant:'Borne de trottoir. Cylindre rouge vermillon à chapeau bombé et bouche ronde centrale en laiton.',
    palm2:'Palmier du parking. Jardinière rectangulaire saumon et haut tronc strié incliné, palmes fines aux pointes vives.',
    van:'Fourgon du studio. Caisse violette haute à deux essieux et pare-brise bleu en trapèze derrière un capot court.'
  },
  [lobby]:{
    jukebox:'Juke-box. Doubler le grand arc supérieur de néons rose et turquoise, puis aligner des boutons ivoire au-dessus de la grille.',
    speaker:'Enceinte de bal. Deux membranes superposées, petit aigu en haut et grave magenta en bas, cerclées de tubes cyan.',
    phone:'Téléphone de réception. Large combiné rose vif à reflets blancs, cadran ivoire perforé sur coque framboise. Faire pendre le cordon noir à droite du comptoir turquoise.',
    palm:'Palmier intérieur. Pot rectangulaire mauve, tronc courbe ocre et feuilles aux extrémités bleu électrique.',
    screen:'Coucher de soleil. Disque orange coupé par des bandes horizontales au-dessus d’une plinthe mauve sombre.',
    trolley:'Bagagerie. Chariot à arceau de laiton et plateau bas monté sur petites roulettes sombres.',
    vase:'Jardinière du hall. Récipient bleu brillant à bord épais, reflets en aplats et feuilles contrastées.',
    pass:'Accès à la piste. Fermé avec trois traits laser roses et halos diffus entre plots rouges. Ouvert avec plots verts et passage transparent.',
    chair:'Pouf de velours. Assise elliptique rose sur dossier arrondi plus sombre avec un reflet en croissant.',
    bar:'Bar de piscine. Aligner sept bouteilles de couleur sur une tablette brillante au-dessus d’un soubassement sombre.',
    mat:'Estrade étoilée. Tapis framboise encadré de tubes turquoise et frise d’étoiles claires sur une marche basse.',
    cassette:'Cassette de démonstration. Contour rose vif, deux moyeux ronds vert d’eau et étiquette ivoire sur coque magenta et bleu nuit.',
    sofa:'Banquette du hall. Large dossier violet et deux coussins fuchsia séparés par des coutures sombres.',
    bath:'Bain du patio. Cuve rectangulaire émeraude pâle, intérieur bleu à reflets obliques et petite onde en anneau.'
  },
  [ward]:{
    lift:'Ascenseur de garde. Portes métalliques doubles à vitres fumées, chambranle épais et voyant rouge unique en haut.',
    chart:'Dossier mural. Feuille jaunie sur support vert grisé, pince noire et lignes d’encre de longueur décroissante sans texte.',
    nurses:'Poste de garde. Comptoir gris-vert à bande lie-de-vin, baies laiteuses et grand médaillon de porcelaine à croix turquoise au-dessus du guichet.',
    monitor:'Moniteur cardiaque. Grille cyan sombre et tracé vert pâle à pic central sur caisson à quatre témoins et pied en T.',
    windows:'Fenêtres de garde. Deux rangs de baies bleu nuit, quelques vitres vert pâle et stores métalliques partiellement abaissés.',
    vent:'Bouche de plafond. Caisson rectangulaire gris vert à quatre lames sombres sous une arête de métal clair.',
    beds:'Brancard de transfert. Châssis court à roulettes, oreiller blanc à gauche et couverture vert ardoise à liseré clair.',
    cabinet:'Meuble de soins. Trois tiroirs bleu pétrole à poignées ivoire sous un petit plan de métal satiné.',
    pass:'Sas des soins. Fermé avec deux battants gris à bande rouge et voyants rouges. Ouvert avec les deux battants effacés et voyants verts.',
    bins:'Collecteur. Petit coffre vertical en acier émaillé à fentes horizontales et couvercle anguleux.',
    trolley:'Chariot de service. Long caisson bleu sur roulettes, trois plateaux en aluminium juxtaposés sur le dessus.',
    chairs:'Attente de nuit. Quatre sièges rigides vert sauge à petits pieds d’acier, assises plus claires que les dossiers.',
    bed:'Lit du service. Long cadre de métal, montants hauts aux extrémités et drap vert sombre sur un matelas crème à deux roues apparentes.',
    oxygen:'Réserve d’oxygène. Trois cylindres gris bleuté serrés avec étiquettes vert pâle et embouts étroits métalliques.'
  },
  [bank]:{
    clock:'Horloge du parvis. Cadran crème ponctué d’index noirs et serti de laiton sur un socle de pierre.',
    left:'Colonne ouest. Fût de marbre ivoire et chapiteau étagé au-dessus d’une plinthe à cartouche de bronze.',
    facade:'Péristyle bancaire. Fronton triangulaire centré sur une roue de coffre en bronze. Six colonnes ivoire, baies bleues, doubles portes brunes et trois degrés de marbre.',
    right:'Colonne est. Pile claire isolée à moulures et filet ocre, base sombre incrustée d’une barre dorée.',
    safe:'Porte forte. Vantail carré en acier bleu à deux gonds de laiton et grand volant à huit rayons.',
    crown:'Dépôt de lingots. Aligner six blocs dorés à face supérieure claire sur une tablette d’acajou.',
    ribbon:'Cordon du guichet. Velours rouge entre deux montants de cuivre à sphères pâles, jour transparent en dessous.',
    pass:'Accès réservé. Fermé avec cordon doré tendu entre bornes à feux rouges. Ouvert avec passage vide et feux verts.',
    screen:'Distributeur. Console brune à écran vert grisé et pavé de touches carrées en ivoire.',
    stairs:'Escalier de réception. Huit marches de pierre beige, tapis grenat au centre laissant visibles les deux bords.',
    van:'Fourgon de fonds. Caisse blindée bleu ardoise et vitres étroites sur roues à moyeux métalliques.',
    sacks:'Sacs de dépôt. Deux sacs en toile ocre à cols noués et sceaux ronds au pochoir crème.',
    stone:'Agave du parvis. Sept feuilles pointues vert émeraude en éventail sur un cube de grès biseauté.',
    fountain:'Fontaine de bronze. Bassin turquoise à margelle blanche, coupelle dorée et trois jets minces en arc.'
  },
  [fields]:{
    mast:'Relais de campagne. Mât en treillis métallique gris ponctué d’un feu de position rouge au sommet.',
    farm:'Ferme d’Erangel. Murs crème à lattes, deux fenêtres bleues et porte brune sous un toit de tuiles rouille.',
    truck:'Transport de matériel. Profil olive à cabine vitrée, roues épaisses et haute bâche kaki à pans verticaux.',
    drop:'Colis de ravitaillement. Caisse rouge à sangles noires sous bâche bleue débordante, petite plaque rayée. Réserver la fumée à une couche séparée.',
    silo:'Silos à grain. Deux cylindres gris à toits coniques rouille, traverses étroites et bande verticale ivoire sur le flanc.',
    tarp:'Bivouac. Abri de toile kaki tendue en triangle avec ouverture profonde et arêtes claires.',
    marker:'Balise isolée. Cible ronde de tir à anneaux rouges et clairs sur un support sombre.',
    shed:'Remise. Petite construction agricole à couverture basse et baie vitrée double en retrait.',
    bales:'Réserve de paille. Trois rouleaux empilés en pyramide, tranches blondes à cercles concentriques et côtés ocre.',
    drums:'Fûts du dépôt. Deux barils côte à côte à couvercles elliptiques et cerclages contrastés.',
    pass:'Barrage routier. Fermé avec traverse à chevrons jaunes et noirs entre plots rouges. Ouvert avec traverse retirée et voyants verts.',
    barrel:'Bidon de la piste. Fût métallique isolé à deux bagues foncées et bord supérieur éclairé.',
    trench:'Abri de terre. Empiler en quinconce des sacs de sable beiges aux coutures arrondies.',
    wall:'Butée du parcours. Dalle rectangulaire basse en béton gris, bande jaune et noire en partie haute.',
    jeep:'Véhicule des champs. Profil vert olive à toit bas et vitres bleu pâle, deux roues aux jantes claires.',
    targets:'Balises jumelles. Deux disques concentriques de tir sur supports distincts avec espaces transparents entre leurs silhouettes.'
  },
  [pines]:{
    fir:'Sapins du versant. Un grand arbre sombre et un jeune plus clair à droite, branches en paliers triangulaires.',
    timber:'Grumes. Six billots groupés par paires sur trois niveaux décalés, tranches blondes cerclées à droite.',
    mine:'Entrée de mine. Gueule noire arrondie dans le schiste, épaisses poutres de sapin cerclées de fer et lampe ambrée sous le linteau. Rails brillants sur quatre traverses en perspective.',
    falls:'Cascade de Hope. Neuf filets d’eau vert pâle et turquoise entre blocs moussus, écume blanche dans une vasque étroite.',
    lookout:'Vigie du versant. Cabane en bois à toiture verte sur pilotis croisés et balcon de rondins à claire-voie.',
    nest:'Jeune pin. Silhouette courte aux extrémités vert anis et tronc de bois brun dans l’ombre.',
    spruce:'Épicéa du sentier. Flèche sombre, étages de branches vert bouteille et pointes éclaircies.',
    pass:'Coupe forestière. Fermée avec tronc couché à section blonde entre deux témoins rouges. Ouverte sans tronc et à témoins verts.',
    boulder:'Bloc erratique. Rocher massif gris à facettes triangulaires avec mousse sur les arêtes exposées.',
    jeep:'Véhicule forestier. Carrosserie brun terre et vitres bleutées, silhouette basse sur deux pneus sombres.',
    river:'Éboulis du gué. Trois rochers anguleux étagés, reflets turquoise discontinus au ras de la berge.',
    cabin:'Abri de bûcheron. Planchettes couleur cannelle, deux fenêtres de verre froid et toiture vert foncé en pente.',
    stump:'Souche. Coupe ovale à cerne brun sur une écorce striée, petit billot scié à ses pieds.',
    grove:'Bosquet. Conifères de hauteurs décalées, cime vert bleuté derrière un premier arbre vert mousse.',
    fire:'Feu de camp. Cinq pointes de flamme or et saumon sur un foyer ovale en terre sombre.'
  },
  [windows]:{
    tank:'Réservoir du toit. Haut cylindre bleu pétrole à bord elliptique et supports métalliques sombres.',
    fan:'Échangeur de toiture. Deux turbines claires cerclées d’acier sur caisson bleu nuit à témoins vert menthe.',
    atrium:'Atrium ministériel. Ailes de bureaux à fenêtres jaunes isolées, corps central en gradins de verre cyan et trois voyants verts alignés au-dessus des portes.',
    mesh:'Grille des conduits. Treillis carré sur cadre métallique bleu avec câble vert lumineux en escalier.',
    archives:'Archives de nuit. Rangées de fenêtres foncées et quelques rectangles jaune pâle derrière des volets à demi fermés.',
    tray:'Baie de liaison. Rack de métal sombre à rainures serrées et petits témoins lumineux sur la face avant.',
    shutter:'Rideau technique. Grandes lames horizontales de métal bleuté dans un cadre massif à reflets froids.',
    cam:'Caméra de corniche. Petit boîtier de surveillance à optique verte sur son bras de fixation.',
    pass:'Contrôle optique. Fermé avec trois traits laser verts entre balises rouges. Ouvert avec balises vertes et faisceaux éteints.',
    panel:'Pupitre de surveillance. Console étroite bleu nuit et écran de contrôle à lignes phosphorescentes vertes.',
    van:'Fourgonnette de service. Carrosserie bleu marine à flancs compartimentés et cabine aux vitres bleu acier.',
    satellite:'Liaison satellite. Parabole ivoire inclinée à tige rouge sur un coffret gris bleuté.',
    substation:'Poste électrique. Deux larges baies en verre gris à reflets obliques séparées par un épais montant beige.',
    skylight:'Verrière basse. Vitre bleu pétrole découpée par six traverses métalliques sur cadre rectangulaire gris foncé.'
  }
};

function district(u,plan,brief){
  return {plan,ground,prop,air,sprites:sprites[u],brief};
}
export default {
  [roofs]:district(roofs,concrete,'Sur les toits de B13, les dés du casino dominent une corniche de béton fendue en deux terrasses. Les vides laissent entrevoir les fenêtres des étages inférieurs. Rejoindre à l’ouest le monte-charge entre moteur et lanterneau ou suivre les passerelles en biais et les échelles vers la réserve d’eau.'),
  [screen]:district(screen,boulevard,'La bobine lumineuse du cinéma marque le trottoir nord de Hollywood. Quatre passages piétons franchissent le boulevard jusqu’au parking. Les étoiles de la promenade séparent la voie des voitures de la contre-allée des guichets. La file à cordon rouge se franchit près du parcmètre à l’est.'),
  [lobby]:district(lobby,motel,'Miami en 1989. Le gigantesque téléphone rose domine la réception entre enceinte et palmier. Des bandes de moquette striée rejoignent la piste de danse en losange par deux diagonales. Le seuil ouest s’ouvre entre jardinière et pouf, face au bar et à la mosaïque turquoise du patio.'),
  [ward]:district(ward,hospital,'Dans le service de garde de New York, une double circulation contourne les îlots de linoléum entre ascenseur et fenêtres sous la pluie. La ligne rouge au sol mène vers le sas oriental. La croix émaillée du guichet fait face aux sièges de l’attente, au sud des lits et du moniteur.'),
  [bank]:district(bank,treasury,'Sur le parvis de la First World Bank, une rose incrustée dans le marbre distribue les allées entre les deux colonnes extérieures du péristyle. Le grand axe mène aux marches sous le fronton. À l’ouest, le cordon du distributeur offre une traverse vers le fourgon. À l’opposé, la fontaine marque le retour.'),
  [fields]:district(fields,terrain,'La piste d’Erangel croise ses ornières dans les champs entre la ferme et le véhicule olive. Les balles de paille annoncent le virage ouest. À l’est, une fumée rouge au-dessus du colis guide vers les balises du parcours. Le barrage entre les fûts offre un accès court aux cibles doubles.'),
  [pines]:district(pines,switchbacks,'Le versant boisé de Hope descend de la mine à la cabane par deux lacets reliés au gué. Deux passerelles en madriers enjambent le torrent turquoise sous la cascade. Le chemin forestier longe les grumes et rejoint à l’ouest le tronc amovible entre épicéa et rocher.'),
  [windows]:district(windows,ministry,'Sur la corniche du ministère de Tbilissi, deux faisceaux balaient les plaques d’acier sous les bureaux vitrés. Les trois diodes du vestibule signalent le départ des deux cheminements coudés entre grilles et verrières. Le contrôle laser oriental relie la caméra au pupitre de garde.')
};
