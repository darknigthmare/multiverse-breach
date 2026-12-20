import { TAU, ink, cream, gold, chestnut, rect, line, poly, oval, glow, at, floor, flag, stone, windowPane, door } from './mosaicFacadeBrushes.js';
import { path, block, run, site } from './mosaicStreetPlans.js';
import { STREET_ROUTES } from './mosaicStreetRoutes.js';
import { MOSAIC_PERSON_FOOT_OFFSET as FOOT } from './mosaicCityRuntime.js';
import { drawBiomeGround } from './mosaicBiomeGround.js';

const street='Family Guy', bunker='American Dad', cliffs='Disenchantment', lab='Rick & Morty';
const subdivision='Solar Opposites', kitchen='Oggy et les Cafards', farm='Chicken Run', terrace='Wallace & Gromit';
const gate=(x,y,w=100)=>block('pass','gate',x,y,w,42);
const home=(id,x,y,w,h)=>block(id,'kiosk',x,y,w,h);
const tall=(id,x,y,w,h)=>block(id,'tower',x,y,w,h);
const bed=(id,x,y,w,h)=>block(id,'planter',x,y,w,h);
const kit=(id,x,y,w,h)=>block(id,'stacks',x,y,w,h);
function course(world,north,...indices){
  return run(...STREET_ROUTES[world].slice(3),...indices.map(i=>north[i]));
}

// The footpaths cut across front lawns. A full-size street, with two
// crossings and a parked estate car, curls around the eastern end.
function spooner() {
  const lawns=[[180,245],[275,153],[531,153],[627,249],[816,249],[914,151],[1129,151],[1227,249],[1445,249],[1536,158],[1655,158],[1740,245]];
  return {
    landmarks:[
      home('blue',251,413,197,158),bed('elm',505,419,103,159),
      home('house',812,425,318,164),home('garage',1129,433,199,131),
      home('peach',1425,415,150,159),bed('shrub',1633,422,100,154),
      bed('maple',685,124,80,81),bed('park',1282,114,124,85),
      kit('wagon',245,645,179,93),bed('mail',426,644,56,86),
      gate(1541,650),bed('left',1445,662,69,82),bed('right',1650,653,112,102),
      home('shed',283,919,142,89),bed('pool',587,916,171,105),
      kit('grill',1114,913,104,97),bed('tree',1401,925,152,90)
    ],
    sites:[site('A',275,153,'Boîtes aux lettres','Mailbox row'),site('B',1740,812,'Arrêt du quartier','Neighbourhood stop')],
    flow:course(street,lawns,1,3,5,7,9),
    paths:[
      path('lawns',65,...lawns),
      path('boulevard',108,[90,750],[228,803],[420,803],[531,752],[1185,752],[1295,812],[1740,812],[1820,732],[1820,325],[1740,245]),
      path('back',62,[180,245],[82,343],[90,750],[153,881],[153,1040],[1740,1040],[1740,812]),
      path('hedge',54,[531,153],[401,283],[401,542],[90,542]),
      path('driveway',83,[627,249],[606,270],[606,577],[401,542]),
      path('gatehouse',52,[1129,151],[1000,280],[1000,539],[909,579],[606,577]),
      path('yard',66,[1227,249],[1298,320],[1298,539],[1000,539]),
      path('fence',55,[1536,158],[1541,276],[1541,812]),
      path('gardens',64,[1298,539],[1820,539]),
      path('front-walk',61,[812,579],[812,752],[812,1040]),
      path('lawn-cut',55,[606,577],[531,752],[439,831],[439,1040]),
      path('garages',70,[1129,539],[1129,752],[1012,869],[1012,1040]),
      path('pool',55,[1298,539],[1295,812],[1295,1040]),
      path('swing',48,[1541,812],[1586,857],[1586,1040])
    ]
  };
}

// A concealed control room below a wooden staircase. A cable duct runs around
// the listening booth, and the western junction has a sliding security panel.
function basement() {
  const ducts=[[180,245],[304,245],[304,111],[566,111],[566,231],[768,231],[768,142],[1092,142],[1092,247],[1346,247],[1346,106],[1591,106],[1591,245],[1740,245]];
  return {
    landmarks:[
      kit('crates',183,451,155,119),tall('stairs',474,387,173,136),
      kit('relay',702,439,115,142),tall('screen',950,433,248,153),
      tall('radar',1201,418,126,150),tall('servers',1441,398,158,137),
      kit('tapes',1658,425,92,137),kit('safe',1209,112,127,83),
      gate(331,416),home('couch',231,650,189,111),kit('washer',1648,657,137,156),
      kit('vault',293,911,159,83),tall('blower',672,918,122,96),kit('boxes',1184,923,156,94),
      kit('booth',1468,917,137,111)
    ],
    sites:[site('A',180,245,'Retour de l’escalier','Stair landing'),site('B',1346,1040,'Conduite de service','Service duct')],
    flow:course(bunker,ducts,2,4,6,9,11),
    paths:[
      path('cable',64,...ducts),path('service',56,[180,245],[57,245],[57,1040],[1740,1040],[1740,812]),
      path('west',70,[304,245],[331,272],[331,540],[57,540]),
      path('monitor',63,[566,231],[604,269],[604,540],[331,540]),
      path('conduit',53,[768,231],[794,257],[794,565],[604,565],[604,540]),
      path('signal',54,[1092,247],[1110,265],[1110,565],[794,565]),
      path('radio',54,[1346,247],[1313,280],[1313,565],[1110,565]),
      path('tape',60,[1591,245],[1564,272],[1564,536],[1313,536]),
      path('sump',78,[1740,245],[1794,299],[1794,758],[1740,812]),
      path('backups',59,[1564,536],[1794,536]),path('cold',74,[57,812],[1740,812]),
      path('coax',59,[331,540],[408,617],[408,712],[948,712],[948,565]),
      path('trunk',68,[408,712],[490,794],[490,1040]),
      path('feeds',64,[764,712],[820,768],[820,1040]),
      path('core',52,[1110,565],[1110,666],[1346,666],[1346,1040]),
      path('buttons',57,[948,712],[1031,712],[1031,1040])
    ]
  };
}

function dream() {
  const crown=[[180,245],[313,116],[466,116],[587,236],[739,236],[861,114],[1054,114],[1180,240],[1360,240],[1492,112],[1609,112],[1740,245]];
  return {
    landmarks:[
      tall('watch',218,382,122,142),home('tavern',480,411,191,169),
      tall('spire',737,423,110,156),tall('balcony',957,435,262,149),
      tall('belfry',1214,420,127,168),bed('cliff',1458,395,137,141),
      tall('flank',1665,424,98,133),bed('rock',635,112,113,80),bed('fang',1270,109,108,76),
      gate(1458,649,103),bed('chasm',1611,681,160,119),
      kit('carts',237,627,164,101),bed('outcrop',288,932,129,81),
      bed('lake',610,903,173,92),home('stables',1126,925,154,95),tall('shrine',1529,910,156,86)
    ],
    sites:[site('A',313,116,'Tour au couchant','Sunset tower'),site('B',1740,812,'Éperon du roi','King’s spur')],
    flow:course(cliffs,crown,1,3,5,7,9),
    paths:[
      path('crown',72,...crown),
      path('shore',60,[180,245],[75,307],[64,542],[78,790],[173,881],[173,1040],[1740,1040],[1740,812]),
      path('guard',64,[313,116],[333,266],[333,522],[64,542]),
      path('tavern',55,[587,236],[628,277],[628,524],[528,567],[333,522]),
      path('keep',70,[628,524],[761,574],[962,574],[1117,527],[1117,248],[1054,114]),
      path('east',66,[1360,240],[1334,323],[1334,551],[1458,571],[1458,727],[1355,772],[1450,812]),
      path('bridge',58,[1117,527],[1203,568],[1334,551],[1574,521],[1574,267],[1492,112]),
      path('flank',54,[1574,521],[1732,555],[1822,465],[1822,327],[1740,245]),
      path('kings',57,[1732,555],[1818,640],[1818,734],[1740,812]),
      path('ravine',57,[78,790],[341,812],[562,760],[774,828],[994,772],[1137,812],[1355,772],[1450,812],[1740,812]),
      path('climb',85,[962,574],[961,660],[820,752],[774,828],[774,1040]),
      path('shops',58,[333,522],[393,652],[341,812],[432,897],[432,1040]),
      path('poultice',56,[528,567],[562,760]),
      path('spire',55,[1203,568],[1124,665],[1137,812]),
      path('stalls',52,[1355,772],[1308,884],[1308,1040]),
      path('beacon',51,[1740,812],[1668,907],[1668,1040])
    ]
  };
}

// The two loops meet ahead of the workbench, beside a sunken inspection
// platform. Neither cuts across the green portal or the tool wall.
function garage() {
  const coil=[[180,245],[346,245],[446,134],[600,119],[756,211],[915,260],[1067,231],[1198,124],[1385,124],[1505,245],[1740,245]];
  return {
    landmarks:[
      kit('rack',223,418,194,157),tall('tank',555,406,143,166),
      tall('portal',803,423,226,148),kit('tools',1119,428,230,145),
      tall('lockers',1430,398,157,144),kit('bike',1666,430,134,119),
      kit('flask',825,119,107,81),bed('slime',1342,231,96,79),
      gate(390,417,101),kit('barrels',255,645,168,103),kit('pods',1641,630,167,137),
      kit('tyres',312,918,171,81),kit('engine',631,921,163,106),
      kit('scanner',1109,910,165,101),bed('spill',1358,933,184,100)
    ],
    sites:[site('A',180,245,'Réserve de fluide','Fluid supply'),site('B',1740,812,'Rampe du garage','Garage ramp')],
    flow:course(lab,coil,1,3,5,7,9),
    paths:[
      path('coil',75,...coil),
      path('power',67,[180,245],[62,363],[62,733],[178,849],[178,1040],[1740,1040],[1740,812]),
      path('lock',64,[346,245],[390,289],[390,535],[245,551],[62,545]),
      path('loop',68,[600,119],[657,246],[657,534],[518,593],[390,535]),
      path('tongs',61,[657,534],[809,580],[947,526],[947,391],[915,260]),
      path('bench',61,[947,526],[1139,582],[1271,545],[1271,347],[1198,124]),
      path('garage',68,[1505,245],[1558,298],[1558,536],[1271,545]),
      path('bypass',65,[1558,536],[1733,536],[1810,459],[1810,315],[1740,245]),
      path('ramp',60,[1733,536],[1813,629],[1813,739],[1740,812]),
      path('pit',75,[809,580],[959,644],[1020,742],[953,812],[714,812],[636,721],[697,633],[809,580]),
      path('relay',65,[1020,742],[1139,582],[1301,669],[1507,763],[1740,812]),
      path('hose',59,[636,721],[518,593],[395,658],[395,769],[178,849]),
      path('extension',51,[395,769],[471,845],[471,1040]),
      path('power-out',60,[953,812],[837,898],[837,1040]),
      path('south',63,[1020,742],[1200,786],[1231,843],[1231,1040]),
      path('cables',51,[1507,763],[1507,958],[1591,1040])
    ]
  };
}

function shlorp() {
  const comet=[[180,245],[331,139],[465,200],[625,262],[756,175],[870,116],[1017,166],[1152,270],[1335,210],[1506,114],[1632,153],[1740,245]];
  return {
    landmarks:[
      home('bungalow',210,416,156,146),bed('pod',465,402,137,156),
      home('ship',806,431,312,146),home('purple',1112,435,162,154),
      kit('wall',1426,408,197,174),bed('cones',1652,405,102,148),
      kit('crystal',538,96,110,66),bed('plant',1150,123,128,92),
      bed('sprouts',233,639,167,107),kit('tail',1590,670,187,154),
      gate(660,909,110),bed('roots',541,907,114,94),kit('boxes',755,914,64,110),
      home('shed',266,923,138,94),kit('dish',1142,921,147,125),bed('flowers',1406,925,142,95)
    ],
    sites:[site('A',331,139,'Quartier des boutures','Cutting beds'),site('B',1740,812,'Soute de secours','Emergency pod bay')],
    flow:course(subdivision,comet,1,3,5,7,9),
    paths:[
      path('comet',66,...comet),path('tail',65,[180,245],[62,382],[62,705],[157,800],[157,1040],[1740,1040],[1740,812]),
      path('meteor',57,[331,139],[348,344],[348,555],[239,528],[62,545]),
      path('rocket',67,[625,262],[589,329],[589,551],[348,555],[397,766],[157,800]),
      path('capsule',71,[589,551],[729,613],[945,588],[1000,501],[1000,305],[1017,166]),
      path('roof',54,[945,588],[1095,558],[1253,545],[1253,342],[1335,210]),
      path('garden',64,[1253,545],[1445,531],[1578,535],[1578,268],[1506,114]),
      path('shade',55,[1578,535],[1764,512],[1820,404],[1740,245]),
      path('drop',73,[1764,512],[1805,690],[1740,812],[1467,812],[1288,736],[1095,558]),
      path('slash',87,[397,766],[608,730],[729,613],[873,755],[1070,791],[1288,736],[1445,531]),
      path('return',65,[397,766],[397,1040]),path('thorns',61,[608,730],[660,796],[660,1040]),
      path('pad',63,[873,755],[922,855],[922,1040]),path('patio',57,[1288,736],[1288,1040]),
      path('shard',46,[1467,812],[1575,920],[1575,1040])
    ]
  };
}

function crumbs() {
  const tiles=[[180,245],[315,245],[315,112],[574,112],[719,257],[908,257],[1032,133],[1232,133],[1350,251],[1474,251],[1584,141],[1740,245]];
  return {
    landmarks:[
      kit('soup',175,409,115,130),home('oven',490,397,224,174),
      tall('fridge',797,427,211,148),kit('cake',1092,434,204,146),
      kit('sink',1424,407,174,157),kit('bottle',1662,399,91,150),
      kit('cubes',786,117,127,83),bed('lime',1400,99,108,76),
      kit('cup',234,661,146,101),gate(1566,647),kit('jar',1682,647,116,132),
      kit('wheel',267,916,172,116),kit('jam',667,916,125,94),
      kit('knife',1128,924,175,84),kit('bread',1431,907,157,110)
    ],
    sites:[site('A',315,112,'Sommet du placard','Cupboard top'),site('B',1268,1040,'Réserve de biscuits','Biscuit tin')],
    flow:course(kitchen,tiles,2,4,6,8,10),
    paths:[
      path('checker',69,...tiles),
      path('kickboard',61,[180,245],[59,245],[59,1040],[1740,1040],[1740,812]),
      path('jug',65,[315,245],[315,535],[59,535]),
      path('hot',57,[574,112],[649,187],[649,570],[315,570],[315,535]),
      path('cool',73,[908,257],[950,299],[950,570],[649,570]),
      path('cake',65,[1232,133],[1268,169],[1268,570],[950,570]),
      path('door',64,[1584,141],[1566,273],[1566,812],[1740,812]),
      path('dish',51,[1268,570],[1388,540],[1566,540],[1814,540]),
      path('milk',62,[1740,245],[1814,319],[1814,738],[1740,812]),
      path('crumbs',80,[59,769],[261,769],[405,812],[536,739],[757,739],[820,802],[1074,802],[1178,705],[1443,705],[1566,812]),
      path('cheese',61,[405,570],[405,1040]),
      path('lid',53,[536,739],[536,1040]),path('cabinet',85,[797,570],[797,739],[820,802],[820,1040]),
      path('jam',55,[950,570],[950,686],[1074,802],[977,899],[977,1040]),
      path('crust',56,[1268,570],[1268,1040])
    ]
  };
}

function pens() {
  const rails=[[180,245],[360,143],[532,143],[663,239],[826,239],[962,140],[1144,140],[1280,239],[1445,239],[1578,143],[1740,245]];
  return {
    landmarks:[
      home('hut-a',242,431,209,127),home('hut-b',508,398,166,160),
      tall('pie',840,422,287,145),home('hut-c',1141,435,151,145),
      kit('sacks',1422,412,136,135),tall('silo',1628,394,139,145),
      kit('hay',601,90,81,73),bed('bed',1350,118,149,102),
      gate(414,634,105),kit('rail',275,625,147,104),kit('cart',1624,688,153,132),
      kit('eggs',285,898,142,88),home('shed',666,919,177,96),
      kit('straw',1120,922,138,111),home('hut-d',1432,911,173,110)
    ],
    sites:[site('A',180,245,'Guérite de nuit','Night sentry box'),site('B',1740,812,'Enclos des livraisons','Delivery pen')],
    flow:course(farm,rails,1,3,5,7,9),
    paths:[
      path('track',68,...rails),
      path('field',63,[180,245],[79,346],[79,817],[166,904],[166,1040],[1740,1040],[1740,245]),
      path('hens',56,[360,143],[389,304],[389,538],[79,538]),
      path('depot',60,[389,538],[414,563],[414,766],[414,1040]),
      path('hay',64,[663,239],[641,261],[641,539],[389,538]),
      path('feeder',66,[641,539],[761,573],[921,573],[1028,539],[1028,140]),
      path('apples',60,[1028,539],[1280,539],[1280,239]),
      path('court',58,[1280,539],[1527,539],[1527,270],[1445,239]),
      path('shed',58,[1527,539],[1740,539]),
      path('fence',65,[79,817],[414,766],[711,766],[840,815],[1276,815],[1491,769],[1740,812]),
      path('belt',91,[840,573],[840,1040]),
      path('basket',45,[641,539],[641,766],[535,872],[535,1040]),
      path('yolk',61,[1028,539],[1028,804],[992,840],[992,1040]),
      path('trolley',52,[1280,539],[1276,815],[1276,1040]),
      path('wire',51,[1527,539],[1491,769],[1611,889],[1611,1040])
    ]
  };
}

function wallaby() {
  const lane=[[180,245],[278,143],[453,143],[611,247],[742,247],[864,146],[1111,146],[1260,247],[1394,247],[1548,143],[1740,245]];
  return {
    landmarks:[
      home('terrace',242,403,183,146),home('neighbour',504,404,138,162),
      home('workshop',779,425,241,160),kit('toaster',1093,430,184,147),
      home('grocer',1412,414,127,148),kit('pillar',1659,429,86,139),
      bed('ash',637,105,143,90),kit('tea',1240,109,91,87),
      kit('van',257,632,189,111),kit('bin',1601,643,141,129),
      gate(1241,422,98),kit('cart',247,910,156,112),
      home('kennel',610,918,148,106),kit('shears',1166,912,147,99),
      bed('roses',1534,903,177,106)
    ],
    sites:[site('A',278,143,'Tournée du laitier','Milk round'),site('B',1740,1040,'Départ des livraisons','Delivery run')],
    flow:course(terrace,lane,1,3,5,7,9),
    paths:[
      path('lane',61,...lane),path('delivery',67,[180,245],[65,360],[65,777],[120,832],[120,1040],[1740,1040],[1740,812]),
      path('back',56,[278,143],[384,249],[384,540],[65,540]),
      path('workshop',54,[611,247],[611,556],[384,540]),
      path('toast',63,[864,146],[943,225],[943,523],[836,577],[611,556]),
      path('lift',62,[1260,247],[1241,266],[1241,557],[943,557],[943,523]),
      path('corner',64,[1548,143],[1559,240],[1559,557],[1241,557]),
      path('post',56,[1559,557],[1740,557],[1740,245]),
      path('round',81,[1740,557],[1818,635],[1818,734],[1740,812],[1392,812],[1251,744],[974,744],[844,812],[662,812],[551,748],[374,748],[120,832]),
      path('tea',55,[384,540],[374,748],[456,830],[456,1040]),
      path('breakfast',66,[836,577],[737,675],[737,812],[850,925],[850,1040]),
      path('cross',56,[943,557],[974,744],[1000,812],[1000,1040]),
      path('toast-rack',59,[1241,557],[1251,744],[1332,825],[1332,1040]),
      path('market',57,[1443,557],[1443,812])
    ]
  };
}

const mint='#99ff95',ice='#acedef',tomato='#de484e',iron='#425476',plum='#754487';
const palettes={
  [street]:['#76b564','#a7d969','#345e55','#ecd8b2'],
  [bunker]:['#27304a','#405976','#16182b','#466782'],
  [cliffs]:['#656992','#abb4d1','#574166','#baa6a1'],
  [lab]:['#666b76','#a2a796','#374959','#958e7f'],
  [subdivision]:['#73bb89','#c7df77','#66497b','#d9b2b1'],
  [kitchen]:['#6eb8b8','#f4e3ba','#457581','#ffe7b0'],
  [farm]:['#876441','#c9904d','#5f3b35','#b88752'],
  [terrace]:['#6f6570','#b69285','#513b4a','#a58e82']
};

function ground(c,room,layout) {
  drawBiomeGround(c,room,layout);
  c.save();c.translate(0,FOOT);
  const world=room.universe,[field,light,shade,road]=palettes[world];
  const grass=[street,subdivision,farm].includes(world);
  const size=world===kitchen?90:world===lab?121:world===bunker?52:42;
  rect(c,14,9,1870,1079,grass?field:shade);
  if(grass) {
    if(world===street)for(let x=14;x<1840;x+=140)rect(c,x,9,70,1078,light+'61');
    for(let i=0;i<2800;i++) {
      const x=22+((1193*i+Math.floor(i*.81))%1855),y=18+((547*i+Math.floor(i*.27))%1060);
      rect(c,x,y,3+i%9,2,shade+'5e');
      if(i%4===0)line(c,[[x-5,y-6],[x,y],[x+5,y-7]],light,2);
      if(i%27===0&&world!==farm)oval(c,x,y-5,4,3,i%2?cream:'#e88ac1');
    }
    if(world===subdivision) {
      for(const x of [712,885])for(const w of [81,52,15])
        line(c,[[x,474],[x+45,663],[x+280,859],[x+521,1078]],w===81?'#90527d8a':w===52?'#504268bd':'#d288ff',w);
    }
  } else {
    const dy=world===terrace?21:size;
    for(let row=0;row<Math.floor(1079/dy);row++)for(let col=0;col<Math.floor(1870/size);col++) {
      const x=14+size*col+(dy===21&&row%2?21:0),y=9+dy*row;
      rect(c,x,y,size-2,dy-2,(col+row)%2&&world===kitchen?light:field);
      rect(c,x+2,y+2,size-6,3,'#fff6d633');
      if(world===lab||world===bunker)for(const d of [5,size-8])rect(c,x+d,y+5,3,3,shade);
      if((col*17+row*23)%11===0)rect(c,x+1,y+1,size-4,dy-5,light+'3a');
    }
  }
  const paths=layout.paths.filter(p=>!p.id.startsWith('outer-'));
  c.lineJoin=grass?'round':'bevel';c.lineCap='round';
  for(const [w,col] of [[11,ink+'70'],[8,shade],[4,light],[0,shade],[-5,road]]) {
    for(const p of paths)line(c,p.points,col,p.width+w);
  }
  for(const p of paths) {
    const belt=world===farm&&p.id==='belt',coax=world===bunker;
    const asphalt=p.id==='boulevard'||(world===terrace&&p.id==='round');
    if(asphalt||belt)line(c,p.points,belt?'#3e343e':'#575569',p.width-4);
    if(coax)line(c,p.points,'#1b2138',13);
    const step=belt?13:asphalt?57:coax?31:world===farm?11:world===cliffs?19:36;
    for(let i=1;i<p.points.length;i++){
      const [x,y]=p.points[i-1],[u,v]=p.points[i],len=Math.hypot(u-x,v-y);
      at(c,x,y,()=>{
        c.rotate(Math.atan2(v-y,u-x));
        const r=p.width/2-5;
        for(let d=step*.5;d<len;d+=step){
          if(asphalt)rect(c,d-11,-2,22,4,cream);
          else if(belt){floor(c,d-4,-r,8,r*2,'#645a53');rect(c,d-4,-r,2,r*2,gold);}
          else if(coax){rect(c,d-13,-2,26,4,ice);rect(c,d-2,-8,4,16,'#7fa6b6');}
          else if(world===farm)for(const s of [-1,1])rect(c,d-2,s*15,4,6,shade+'88');
          else{
            rect(c,d,-r,2,r*2,shade+'62');
            rect(c,d+2,-r,2,r*2,'#ffffcd47');
            if(world===cliffs||world===terrace)rect(c,d-step,0,step,2,shade+'62');
          }
        }
      });
    }
  }
  marks(c,world);
  c.restore();
}

function marks(c,world){
  if(world===street){
    for(const x of [596,1050])for(let i=-4;i<=4;i++)rect(c,x-31,749+i*11,62,7,'#fff4d6');
    for(const x of [736,880])for(let y=604;y<708;y+=22)oval(c,x,y,8,7,'#fff3a8',chestnut,2);
  }else if(world===bunker){
    for(const x of [510,1166]){
      floor(c,x,597,125,65,'#53627a');for(let i=0;i<12;i++)rect(c,x+5+i*10,605,6,48,'#18243d');
    }
    for(const x of [863,920])for(let i=0;i<14;i++)line(c,[[x,608+i*13],[x+9,614+i*13]],gold,5);
    floor(c,867,610,52,171,iron);for(const x of [877,905])rect(c,x,622,6,140,ink);
    for(let y=637;y<765;y+=41)line(c,[[882,y],[892,y-10],[902,y]],ice,3);
  }else if(world===cliffs){
    at(c,936,667,()=>{
      poly(c,[[-85,-49],[0,-78],[85,-49],[74,26],[0,69],[-74,26]],plum,ink,8);
      poly(c,[[-49,-24],[-20,0],[0,-43],[20,0],[49,-24],[35,14],[-35,14]],gold,cream,3);
      rect(c,-35,19,70,7,gold);oval(c,0,0,7,9,tomato,cream);
    });
  }else if(world===lab){
    floor(c,743,648,160,119,iron);for(let i=0;i<10;i++)floor(c,752,651+i*11,143,6,'#62778a');
    for(const x of [725,907])for(let i=0;i<10;i++)line(c,[[x,656+11*i],[x+13,645+11*i]],gold,6);
    for(const [x,y] of [[811,529],[728,563],[890,595],[613,680],[988,751]]) {
      oval(c,x,y,29,11,'#57c442',ink);oval(c,x+17,y-5,17,7,mint);
      for(let i=1;i<6;i++)oval(c,x-i*8,y+i*7,8-i,6-i,mint);
    }
  }else if(world===subdivision){
    for(let i=0;i<11;i++){
      const x=820+30*i,y=563+25*i;
      poly(c,[[x-19,y],[x+6,y-18],[x+28,y],[x+4,y-8]],'#ccfff9',plum,2);
    }
  }else if(world===kitchen){
    for(const [x,y,r] of [[667,770,67],[727,717,36],[580,751,22],[605,810,13],[882,592,21],[936,634,12]]){
      oval(c,x,y,r,r*.49,'#b13269','#68214d',3);
      oval(c,x-r*.3,y-r*.2,r*.33,r*.12,'#ffb2b7');
    }
    for(let i=0;i<54;i++)oval(c,830+5*i+28*Math.sin(i),744-3*i+24*Math.sin(i*3),3+i%6,2+i%4,gold,chestnut);
  }else if(world===farm){
    for(const d of [-1,1])for(let i=0;i<12;i++) {
      const x=840+d*(76+17*Math.sin(i)),y=575+32*i;
      for(const k of [-1,0,1])line(c,[[x,y],[x+k*9,y-11+Math.abs(k)*4]],'#593731',3);
    }
  }else{
    for(let i=0;i<6;i++)at(c,1041-i*37,551+i*31,()=>{c.rotate(-.43+i*.15);toast(c);},.43);
    for(const x of [670,1144])for(let i=0;i<9;i++)rect(c,x+i*11,717,7,6,cream);
  }
}

function roof(c,x,y,w,h,tile) {
  poly(c,[[x-w,y],[x,y-h],[x+w,y]],tile,ink,4);
  for(let i=8;i<h-4;i+=9) {
    const d=w*(1-i/h)-4;
    line(c,[[x-d,y-i],[x+d,y-i]],'#31183570',3);
  }
  line(c,[[x-w,y],[x,y-h],[x+w,y]],cream,4);
  floor(c,x-w-2,y,w*2+4,7,tile);
}

function cottage(c,b,world){
  const r=b.w/2-9,brick=world===terrace,big=b.id==='house'||b.id==='workshop';
  const h=big?135:b.id==='kennel'?63:95;
  const tone=brick?'#b7553d':({blue:'#97cbe4',peach:'#ffac85',purple:'#c391dc',ship:'#b1d5e0',shed:'#96c987'}[b.id]||'#ffdb80');
  const tile=brick?iron:world===street?'#a45641':plum;
  floor(c,r*.53,-h-55,19,55,chestnut);
  floor(c,r*.53-4,-h-61,27,6,tomato);
  if(brick)stone(c,-r,-h,2*r,h-4,'#74394a',tone);
  else{
    floor(c,-r,-h,2*r,h-4,tone);
    for(let i=-h+4;i<-6;i+=8)rect(c,-r,i,r*2,2,'#763b513a');
  }
  rect(c,-r,-h+6,2*r,8,'#44224553');
  roof(c,0,-h,r+7,big?57:37,tile);
  if(big){
    roof(c,-r*.43,-h+12,r*.52,48,tone);
    oval(c,-r*.43,-h-4,9,10,iron,ink);
    for(const x of [-r*.73,0,r*.73])windowPane(c,x,-86,true);
  }
  if(b.id==='kennel') {door(c,0,-4,chestnut,19,25);return;}
  if(b.id==='garage'){
    floor(c,-r+12,-70,r*2-24,67,cream);
    for(let i=0;i<6;i++)rect(c,-r+13,-65+i*10,2*r-26,3,'#c89471');
    for(let i=0;i<4;i++)floor(c,-r+20+i*37,-60,26,10,iron);
    return;
  }
  floor(c,-18,-60,36,55,brick?'#296361':'#af3e42',cream);
  floor(c,-12,-53,24,17,ice);rect(c,-1,-53,2,17,ink);
  oval(c,11,-25,3,3,gold,ink);
  for(const s of [-1,1]){
    const x=s*r*.66;
    if(r>80)for(const d of [-21,13])floor(c,x+d,-63,8,36,'#416753');
    windowPane(c,x,-33,brick||s===1);
    if(big)for(const d of [-17,0,17])oval(c,x+d,-10,15,d?14:21,'#488452',ink);
  }
  for(let i=0;i<3;i++)floor(c,-24-i*5,-10+i*5,48+i*10,5,'#c39976');
  if(b.id==='house'){
    poly(c,[[-45,-59],[0,-87],[45,-59]],cream);
    for(const x of [-40,34])floor(c,x,-59,6,51,cream);
  }else if(b.id==='workshop'){
    for(const x of [-40,40])pipe(c,[[x,-48],[x,-82],[x/2,-82],[x/2,-159]],gold,7);
    cog(c,0,-160,25);
    floor(c,21,-45,27,21,ink,gold);
    c.fillStyle=cream;c.font='bold 17px monospace';c.fillText('62',24,-28);
  }else if(b.id==='ship'){
    at(c,14,-137,()=>{
      c.rotate(.23);
      poly(c,[[-127,15],[-149,-80],[-70,-29],[72,-19],[140,-69],[106,24]],plum,ink,5);
      oval(c,0,-39,78,57,ice,ink,5);oval(c,-26,-68,31,11,cream);
      oval(c,0,-12,136,47,plum,ink,5);oval(c,0,-25,139,34,'#c598ed',ink,4);
      for(let i=-4;i<=4;i++)oval(c,30*i,-4-1.3*i*i,10,7,mint,iron,4);
      floor(c,-51,20,102,17,'#414479');rect(c,-42,24,84,6,mint);
    });
  }else if(b.id==='grocer'){
    for(let i=0;i<9;i++) {
      const x=-r+i*2*r/9;
      rect(c,x,-80,2*r/9+1,19,i%2?cream:'#2a816b');
      oval(c,x+r/9,-61,r/9,6,i%2?cream:'#2a816b');
    }
  }
}

function turret(c,b){
  const r=b.w/2-8,mid=b.id==='balcony',h=mid?150:b.id==='flank'?109:144;
  stone(c,-r,-h,2*r,h-4,'#906f82','#e3c2a8');
  floor(c,-r-6,-h-9,2*r+12,17,'#bd7583');
  if(mid){
    for(let x=-110;x<=110;x+=22)floor(c,x-7,-h-24,14,19,cream);
    roof(c,0,-h-18,69,55,tomato);flag(c,0,-h-72,plum);
    for(const x of [-83,-40,40,83])windowPane(c,x,-109,true);
    for(const s of [-1,1]) {
      const x=s*92;
      poly(c,[[x-15,-91],[x+15,-91],[x+15,-40],[x,-24],[x-15,-40]],plum,ink,3);
      poly(c,[[x-9,-72],[x,-58],[x+9,-72],[x+7,-52],[x-7,-52]],gold);
    }
    door(c,0,-3,'#da9b78',33,44);
    floor(c,-r-8,-99,2*r+16,11,'#e28878');
    for(let i=-8;i<=8;i++)floor(c,i*15-3,-118,6,18,cream);
    floor(c,-r-8,-123,2*r+16,6,'#dd9179');
  }else{
    const sh=b.id==='spire'?31:0;
    roof(c,sh,-h-14,r+8,78,tomato);
    if(b.id!=='belfry')flag(c,sh,-h-93,mint);
    if(b.id==='belfry') {
      oval(c,0,-h+42,30,30,cream,ink,4);
      line(c,[[0,-h+20],[0,-h+42],[13,-h+55]],chestnut,6);
    }else windowPane(c,0,-h+61,true);
    door(c,0,-5,'#bb7882',15,24,true);
  }
  for(const s of [-1,1])floor(c,s*(r-5)-4,-h+8,8,h-12,'#ebb897');
}

function pipe(c,points,col,w=10) {
  c.lineJoin='round';
  line(c,points,ink,w+5);line(c,points,col,w);line(c,points,'#fff6ca80',w*.27);
  for(const [x,y] of points)oval(c,x,y,w*.65,w*.65,col,ink);
}
function cog(c,x,y,r){
  at(c,x,y,()=>{
    for(let i=0;i<10;i++){c.rotate(TAU/10);floor(c,-r*.17,-r*1.17,r*.34,r*.43,gold);}
    oval(c,0,0,r,r,gold,ink,3);oval(c,0,0,r*.7,r*.7,chestnut,ink,2);
    for(let i=0;i<6;i++){c.rotate(TAU/6);rect(c,-2,0,4,r*.75,gold);}
    oval(c,0,0,r*.21,r*.21,cream,ink);
  });
}
function consoleRack(c,b){
  const r=b.w/2-5,main=b.id==='screen',h=main?181:136;
  floor(c,-r,-h,r*2,h,iron);floor(c,-r+4,-h+5,2*r-8,h-23,'#313550');
  if(main){
    floor(c,-r+12,-h+12,2*r-24,h-53,'#103a49');
    for(let i=0;i<20;i++)rect(c,-100+10*i,-h+12,1,h-53,'#4d988c');
    for(let i=0;i<12;i++)rect(c,-105,-h+17+10*i,210,1,'#4d988c');
    for(let i=1;i<=4;i++)oval(c,-37,-108,14*i,14*i,null,mint,1.3);
    poly(c,[[-37,-108],[-57,-160],[-12,-157]],'#79ffac91',mint);
    for(const [x,y] of [[-60,-85],[-17,-127],[4,-109]]){glow(c,x,y,18,mint);rect(c,x-3,y-3,6,6,cream);}
    for(let i=0;i<7;i++)rect(c,34,-149+i*9,13+(17*i)%49,4,mint);
    line(c,[[32,-62],[47,-76],[58,-57],[69,-90],[78,-73],[93,-83]],gold,3);
  }else for(let i=0;i<4;i++){
    floor(c,-r+10,-h+9+22*i,2*r-20,15,'#252537');
    rect(c,-r+15,-h+13+i*22,10,6,i===2?tomato:mint);
    rect(c,-r+35,-h+13+i*22,2*r-57,6,iron);
  }
  poly(c,[[-r,-36],[r,-36],[r+8,-7],[-r-8,-7]],'#71819d');
  for(let i=-r+10;i<r-9;i+=12)for(const j of [16,28])rect(c,i,-j,7,5,i%3?ink:j===16?mint:gold);
  rect(c,-r,0,r*2,5,ink);
}
function portal(c,b) {
  const r=b.w/2;
  glow(c,0,-98,156,'#96fa6bab');
  oval(c,0,-101,r,102,'#16653c',ink,5);
  for(let i=0;i<7;i++){
    const ring=[];
    for(let j=0;j<=96;j++){
      const a=j*TAU/96,d=.93-.125*i+.034*Math.cos(9*a+i)+.022*Math.sin(13*a-i);
      ring.push([r*d*Math.cos(a)-i*2,97*d*Math.sin(a)-102-i]);
    }
    poly(c,ring,['#94f761','#338744','#b4ff53','#5dc336','#237a3e','#66bd3d','#134941'][i],null);
  }
  const spiral=[];
  for(let i=0;i<150;i++)spiral.push([-9+i*.6*Math.cos(.115*i),-108+i*.53*Math.sin(.115*i)]);
  line(c,spiral,'#eaff95',3.5);
  for(let i=0;i<63;i++)oval(c,Math.cos(i)*(.94*r-i),Math.sin(i)*(93-i)-105,1+i%4,2+i%3,'#edffb7');
  for(const s of [-1,1]) {
    floor(c,s*88-18,-43,36,43,iron);rect(c,s*88-14,-39,28,8,mint);
    for(let i=0;i<3;i++)rect(c,s*88-10,-24+6*i,20,3,ink);
  }
}
function bench(c,b){
  const r=b.w/2-5;
  floor(c,-r,-147,2*r,94,chestnut);
  for(let x=5-r;x<r;x+=11)for(let y=-141;y<-57;y+=10)rect(c,x,y,3,3,ink);
  for(let x=20-r;x<r-13;x+=33){
    const y=-120+(x%5);
    floor(c,x-3,y,6,43,ice);floor(c,x-5,y+21,10,22,x%2?tomato:gold);
    if(x%2)oval(c,x,y,9,10,ice,ink);else floor(c,x-13,y-6,26,12,iron);
  }
  floor(c,-r,-57,2*r,56,iron);
  for(let i=0;i<3;i++)for(const x of [-r+6,3]){
    floor(c,x,-52+i*16,r-10,13,tomato);
    rect(c,x+18,-48+i*16,r-46,3,cream);
  }
  floor(c,-r-7,-64,2*r+14,11,'#e19d63');
}

function machine(c,b) {
  const r=b.w/2-5;
  pipe(c,[[-r+22,-79],[-r+22,-178],[-62,-178],[-62,-115]],'#b9aba4',18);
  pipe(c,[[r-50,-139],[r-50,-186],[r-20,-186],[r-20,-228]],'#9e5948',24);
  floor(c,r-40,-239,41,20,chestnut);
  floor(c,-r,-118,r*2,111,'#78614d');
  for(let i=8-r;i<r;i+=14)rect(c,i,-113,4,99,'#594239');
  floor(c,-73,-168,146,153,'#a04a35');
  for(const s of [-1,1]){
    cog(c,103*s,-71,31);
    pipe(c,[[s*46,-115],[s*46,-151],[s*16,-151]],gold,6);
    floor(c,s*52-9,-52,18,41,iron);
  }
  oval(c,0,-147,35,35,chestnut,ink,4);oval(c,0,-147,27,27,cream,ink,3);
  for(let i=0;i<11;i++)rect(c,21*Math.cos(i*.314)-2,-147-21*Math.sin(i*.314),4,5,chestnut);
  line(c,[[0,-147],[15,-161]],tomato,4);
  oval(c,0,-147,4,4,ink);
  for(const [w,col] of [[48,ink],[43,'#a67a58'],[36,ink],[31,'#af4034']]){
    oval(c,0,-59,w,w,col);rect(c,-w,-59,2*w,44,col);
  }
  glow(c,0,-43,73,'#ffb432d4');
  for(let i=-2;i<=2;i++)poly(c,[[i*10-8,-20],[i*10+4,-50-Math.cos(i*3)*12],[i*10+9,-20]],gold,null);
  for(let i=-3;i<=3;i++)rect(c,i*9,-71,4,58,ink);
  floor(c,-61,-20,122,17,'#7c6661');
  for(let x=-53;x<=55;x+=17)oval(c,x,-11,5,5,iron,ink);
}
function coop(c,b){
  const r=b.w/2-4;
  floor(c,-r,-93,2*r,91,'#5d412f');
  for(let x=3-r;x<r-9;x+=11)rect(c,x,-89,9,83,x%2?'#ad7250':'#946550');
  roof(c,0,-90,r+3,38,'#496569');
  const i=['hut-a','hut-b','hut-c','hut-d','shed'].indexOf(b.id);
  if(i>=0&&i!==4) {
    floor(c,-15,-111,30,19,cream);
    c.font='bold 17px monospace';c.fillStyle=ink;c.fillText(String(i+1),-5,-96);
  }
  for(const s of [-1,1]) {
    const x=(r-19)*s;
    floor(c,x-10,-68,20,27,gold);
    for(const d of [-6,0,6])rect(c,x+d-1,-68,3,27,ink);
    rect(c,x-10,-56,20,3,ink);
  }
  floor(c,-20,-64,40,58,'#53383b');floor(c,-17,-53,34,44,ink);
  poly(c,[[-18,-20],[18,-20],[27,3],[-27,3]],'#b57e54');
  for(let i=-14;i<=3;i+=6)rect(c,-19,i,38,3,chestnut);
}
function toast(c){
  poly(c,[[-31,0],[-31,-43],[-38,-51],[-38,-66],[-27,-74],[0,-78],[27,-74],[38,-66],[38,-51],[31,-43],[31,0]],'#bb6333',ink,4);
  poly(c,[[-24,-6],[-24,-49],[-32,-56],[-31,-65],[0,-72],[31,-65],[32,-56],[24,-49],[24,-6]],'#fbc35e',chestnut,2);
  floor(c,-14,-44,27,22,'#fff291','#e28a39');rect(c,-12,-42,21,5,cream);
}
function appliance(c,b){
  const r=b.w/2-9,fridge=b.id==='fridge',toastRack=b.id==='toaster';
  const h=fridge?216:toastRack?99:146;
  const col=fridge?'#98dcd8':toastRack?'#e3503e':'#dfc688';
  for(const s of [-1,1])floor(c,(r-23)*s-10,-15,20,15,iron);
  if(toastRack){
    for(const x of [-36,34])at(c,x,-91,()=>{c.rotate(x*.002);toast(c);},.9);
    pipe(c,[[r-14,-49],[r+22,-49],[r+22,-71]],gold,8);
  }
  poly(c,[[-r,-h+13],[12-r,-h],[r-12,-h],[r,-h+13],[r,-10],[-r,-10]],col,ink,5);
  rect(c,-r+6,21-h,6,h-41,'#ffffffaa');
  line(c,[[12-r,-h+10],[r-14,-h+10],[r-6,-h+21]],cream,4);
  if(fridge){
    rect(c,-r,-146,r*2,7,ink);
    for(const y of [-185,-128]){floor(c,-r+20,y,14,34,iron);rect(c,-r+22,y+4,6,23,cream);}
    at(c,14,-86,()=>{
      c.rotate(.17);floor(c,-32,-37,64,76,cream,chestnut);
      for(let i=0;i<5;i++)rect(c,-19,-12+i*9,41-i*4,3,iron);
      oval(c,0,-30,10,10,tomato,ink);
    });
    for(const [x,y,t] of [[-13,-168,gold],[48,-177,tomato],[62,-58,plum],[-48,-42,ice]]){
      oval(c,x,y,10,10,t,ink);oval(c,x-2,y-2,4,3,cream);
    }
  }else if(toastRack){
    cog(c,-29,-56,30);cog(c,20,-42,18);
    rect(c,r-22,-77,7,47,ink);floor(c,r-30,-61,24,10,gold);
  }else{
    for(let i=-2;i<=2;i++)oval(c,i*33,-h+28,9,9,i?cream:tomato,ink);
    floor(c,22-r,-100,2*r-44,77,iron);floor(c,33-r,-86,2*r-66,52,ink);
    for(let i=0;i<3;i++)rect(c,38-r,-74+15*i,2*r-76,4,tomato);
    floor(c,32-r,-104,2*r-64,9,cream);
  }
}
function cake(c,b){
  const r=b.w/2-7;
  oval(c,0,-17,r+9,22,ice,ink,4);
  for(let i=0;i<3;i++){
    const w=r-19*i,y=-50-i*45;
    oval(c,0,y+33,w,22,chestnut,ink);
    floor(c,-w,y,w*2,36,'#af4b4d');
    rect(c,-w,y+17,w*2,7,'#592339');
    for(let x=-w+11;x<w;x+=20)oval(c,x,y+7,10,16+7*Math.cos(x),cream);
    oval(c,0,y,w,18,cream,ink);
  }
  for(let i=-2;i<=2;i++){
    const x=i*22;line(c,[[x,-149],[x+5,-169],[x+14,-177]],'#44743b',4);
    oval(c,x,-149,11,11,tomato,ink);oval(c,x-4,-153,4,3,cream);
  }
}

function tree(c,b,world){
  const r=b.w/2-6,small=['left','right','shrub','roots','roses','flowers','sprouts','bed','plant'].includes(b.id);
  const alien=world===subdivision,y=small?-45:-97;
  floor(c,-11,y,22,-y,chestnut);
  if(!small)for(const d of [-1,1])line(c,[[0,-29],[d*.55*r,-57],[d*r*.6,-111]],chestnut,12);
  for(let i=0;i<8;i++){
    const a=TAU*i/8,x=r*.57*Math.cos(a),top=y+r*.5*Math.sin(a);
    oval(c,x,top,r*.49,r*.5,alien?plum:'#2c674c',ink);
    oval(c,x,top-5,r*.45,r*.4,alien?'#c966a3':i%2?'#77be57':'#509a57');
    if(alien||b.id==='roses'){
      oval(c,x,top-7,8,7,alien?mint:tomato,ink);oval(c,x-2,top-10,3,3,cream);
    }else oval(c,x-r*.21,top-r*.28,r*.15,4,'#c8db6c');
  }
}
function rock(c,b,world) {
  const r=b.w/2-5,alien=world===subdivision;
  oval(c,0,-21,r,24,ink);
  for(let i=-2;i<=2;i++){
    const x=i*r*.32,w=r*.33,y=-24+6*Math.cos(i),h=b.h*(.45+.53*Math.cos(i*.74));
    const dx=alien?x*.63:-x*.2;
    poly(c,[[x-w,y],[x-w+dx,y-h*.7],[x+dx,y-h],[x+dx+w,y-h*.77],[x+w,y]],alien?plum:'#514963',ink);
    poly(c,[[x-w,y],[x-w+dx,y-h*.7],[x+dx,y-h],[x+dx*.5,y-7]],alien?ice:'#ab91ad',null);
    line(c,[[x-w+dx,y-h*.7],[x+dx,y-h],[x+dx+w,y-h*.77]],alien?mint:cream,3);
  }
}
function pond(c,b,world) {
  const r=b.w/2-3,h=b.h*.44,col=world===lab?mint:'#5cd7dd';
  oval(c,0,-h,r,h,world===lab?'#436841':'#d7e2bb',ink,4);
  oval(c,0,-h-3,r-9,h-7,col,iron,3);
  for(let i=-2;i<=2;i++)oval(c,Math.sin(i*2)*r*.45,-h+i*9,14,3,cream);
  if(b.id==='pool')for(let j=0;j<2;j++) {
    pipe(c,[[20+j*17,-21],[20+j*17,-44],[26+j*17,-50],[32+j*17,-41],[32+j*17,-10]],cream,4);
  }
}

function bottle(c,b,world){
  const r=b.w*.39,h=b.h*.8;
  const colour=({jam:'#d63c65',jar:'#9f6244',bottle:'#e8ffff',pillar:tomato,silo:'#a7a5a0',flask:mint,barrels:'#d98544'}[b.id]||ice);
  oval(c,0,-14,r,14,colour,ink,3);
  floor(c,-r,-h,r*2,h-13,colour);
  rect(c,-r+6,-h+5,7,h-25,'#fffddd99');
  floor(c,-r*.7,-h*.7,1.4*r,h*.31,cream);
  if(b.id==='pillar')floor(c,-r*.56,-h*.64,1.12*r,10,ink);
  else oval(c,0,-h*.54,r*.28,h*.12,colour,ink);
  oval(c,0,-h,r+3,14,colour,ink,3);oval(c,0,-h-6,r+2,11,world===lab?mint:cream,ink,3);
  if(b.id==='silo')roof(c,0,-h,r+4,44,tomato);
  if(b.id==='tank')pipe(c,[[0,-h-3],[0,-h-39],[r+12,-h-39],[r+12,-42]],mint);
}
function van(c,b){
  const r=b.w/2-6;
  for(const x of [-r*.63,r*.63]){
    oval(c,x,-21,23,23,ink);oval(c,x,-21,14,14,iron,cream,3);oval(c,x,-21,4,4,ice);
  }
  if(b.id==='bike'){
    pipe(c,[[-r*.63,-21],[0,-68],[r*.63,-21],[-r*.63,-21],[-r*.48,-80]],mint,6);
    floor(c,-15,-76,39,9,iron);return;
  }
  const car=b.id==='van'||b.id==='wagon',col=b.id==='van'?cream:b.id==='wagon'?tomato:chestnut;
  if(car) {
    poly(c,[[-r+14,-54],[-r+28,-98],[r*.45,-98],[r-21,-54]],col,ink,3);
    for(let i=-1;i<=1;i++)floor(c,i*33-25,-91,26,30,ice);
  }
  floor(c,-r,-59,2*r,33,col);
  rect(c,6-r,-55,2*r-13,4,cream);floor(c,r-14,-51,14,11,gold);
  if(!car)for(let i=0;i<5;i++)oval(c,(i-2)*r*.34,-66,12,16,i%2?gold:cream,chestnut);
}
function goods(c,b,world){
  const r=b.w/2-5,id=b.id;
  if(id==='stairs'){
    for(let i=0;i<11;i++) {
      floor(c,-r+i*3,-175+i*16,2*r-i*6,15,chestnut);
      rect(c,-r+i*3,-175+i*16,2*r-i*6,6,'#dfa46c');
    }
    for(const s of [-1,1])pipe(c,[[s*r,-187],[s*(r-26),-49],[s*(r-26),-4]],'#d69b62');
  }else if(id==='mail'){
    floor(c,-5,-62,10,62,chestnut);floor(c,-r,-94,r*2,36,iron);
    oval(c,10,-75,13,16,ice,ink);floor(c,-17,-110,4,36,tomato);rect(c,-15,-111,15,12,tomato);
  }else if(id==='grill'||id==='dish'||id==='radar'){
    for(const s of [-1,1])line(c,[[0,-63],[s*r*.61,0]],iron,9);
    at(c,0,-b.h*.71,()=>{
      if(id!=='grill')c.rotate(-.43);
      oval(c,0,0,r,r*.49,id==='grill'?tomato:ice,ink,3);oval(c,0,-12,r,r*.31,iron,ink,3);
      if(id!=='grill'){pipe(c,[[0,-12],[4,-68]],ice,5);oval(c,4,-68,9,10,tomato,ink);}
      else for(let i=-3;i<=3;i++)rect(c,i*9,-20,4,17,gold);
    });
  }else if(id==='washer'||id==='blower'||id==='safe'||id==='vault'){
    const h=b.h-6;
    floor(c,-r,-h,r*2,h,world===bunker&&id==='washer'?cream:iron);
    const d=Math.min(h*.38,r*.74);
    oval(c,0,-h*.45,d,d,ice,ink,5);oval(c,0,-h*.45,d*.87,d*.87,iron,ink);
    for(let i=0;i<5;i++)at(c,0,-h*.45,()=>{c.rotate(i*TAU/5);rect(c,-4,-d*.84,8,d*.84,ice);});
    oval(c,0,-h*.45,8,8,ink,gold);floor(c,7-r,5-h,26,8,tomato);
  }else if(id==='hay'||id==='straw'||id==='sacks'){
    for(let j=0;j<3;j++){
      const x=j<2?(j-1)*r:-r/2,y=j<2?-41:-84;
      floor(c,x,y,r,39,gold);
      for(let i=0;i<14;i++)rect(c,x+3+i*(r-7)/14,y+3+i%9,3,18+i%7,i%2?cream:'#c97839');
      for(const d of [.23,.76])rect(c,x+d*r,y,4,39,chestnut);
    }
  }else if(id==='rail') {
    for(let j=0;j<3;j++)floor(c,-r,-87+28*j,r*2,13,chestnut);
    for(const x of [-r,0,r-10])floor(c,x,-109,10,109,'#ac6d47');
    for(let i=-4;i<=4;i++)line(c,[[i*14,-94],[i*14+6,-79]],iron,3);
  }else if(id==='couch'){
    floor(c,-r,-98,r*2,91,plum);for(const s of [-1,1]) {
      floor(c,s*r*.5-r*.43,-59,r*.86,40,'#b87a8e');floor(c,s*r-8,-70,16,68,plum);
    }
  }else if(id==='tail'){
    poly(c,[[-r,0],[-r,-35],[r*.3,-149],[r*.82,-151],[r*.51,-57],[r,0]],plum,ink,4);
    poly(c,[[-r+9,-29],[r*.47,-136],[-17,-29]],ice,ink);
    for(let i=0;i<6;i++)oval(c,-r+18+i*24,-16,8,6,mint,ink);
  }else if(id==='engine'||id==='shears'){
    floor(c,-r,-61,2*r,58,iron);
    if(id==='shears')for(const s of [-1,1])poly(c,[[s*46,-117],[-s*31,-35],[-s*22,-20]],ice,ink);
    for(let i=-1;i<=1;i++)cog(c,i*41,-49+17*i,23);
  }else{
    for(let i=0;i<3;i++){
      const x=i===2?-r/2:(i-1)*r,y=i===2?-87:-42;
      const col=world===lab||world===subdivision?iron:id==='cubes'?ice:id==='eggs'?cream:chestnut;
      floor(c,x,y,r,42,col);
      floor(c,x,y,r,8,id==='tyres'?ink:'#a38f77');
      if(id==='eggs')for(let j=0;j<3;j++)oval(c,x+r*(j+.5)/3,y-3,10,14,cream,chestnut);
      else if(id==='tyres')oval(c,x+r/2,y+24,r*.34,14,ink,iron,4);
      else {rect(c,x+5,y+15,r*.34,10,cream);rect(c,x+r*.59,y+28,r*.33,5,mint);}
    }
  }
}

function groceries(c,b){
  const r=b.w/2-4;
  if(b.id==='bread'){for(let i=2;i>=0;i--)at(c,i*17-19,-7-i*18,()=>toast(c),1.27);}
  else if(b.id==='wheel'||b.id==='lime'){
    const cheese=b.id==='wheel';
    oval(c,0,-r*.63,r,r*.64,cheese?gold:'#73bc55',ink,4);
    oval(c,-r*.23,-r*.67,r*.66,r*.57,cheese?'#ffe481':'#cbff95',chestnut);
    for(let i=0;i<7;i++){
      const x=Math.cos(i*TAU/7)*r*.42,y=Math.sin(i*TAU/7)*r*.37;
      if(cheese)oval(c,x-r*.23,y-r*.64,7,9,'#db8733');
      else line(c,[[-r*.23,-r*.67],[x-r*.23,y-r*.64]],cream,4);
    }
  }else if(b.id==='knife'){
    poly(c,[[-r,-63],[17,-63],[17,-12],[-r+27,-19]],ice,ink,3);
    floor(c,15,-69,r-16,25,tomato);
    for(const x of [25,47,67])oval(c,x,-58,4,4,cream,ink);
  }else if(b.id==='sink'){
    pipe(c,[[32,-62],[32,-144],[-14,-144],[-14,-119]],ice,13);
    floor(c,-r,-89,2*r,85,'#94bbd2');
    oval(c,0,-81,r-4,17,iron,ink);oval(c,0,-78,r-16,9,ice);
    for(const s of [-1,1])floor(c,s*53-10,-113,20,20,s<0?tomato:ice);
  }else{
    const col=b.id==='cup'?plum:b.id==='tea'?ice:tomato;
    oval(c,r*.57,-43,r*.41,34,col,ink);oval(c,r*.61,-43,r*.23,18,ink);
    oval(c,-r*.17,-32,r*.72,33,col,ink);floor(c,-r*.9,-75,r*1.45,47,col);
    oval(c,-r*.17,-74,r*.73,15,cream,ink,3);oval(c,-r*.17,-72,r*.62,10,chestnut);
    rect(c,-r*.7,-55,8,22,cream);
  }
}
function barrier(c,b,world) {
  const r=b.w/2,beam=world===lab||world===bunker||world===subdivision;
  const col=({[street]:cream,[bunker]:ice,[cliffs]:gold,[lab]:mint,[subdivision]:'#ec75ff',[kitchen]:tomato,[farm]:chestnut,[terrace]:iron})[world];
  for(const s of [-1,1]){
    floor(c,s*r-6,-64,12,64,beam?iron:col);
    floor(c,s*r-10,-12,20,12,iron);
    oval(c,s*r,-64,10,10,b.opened?mint:col,ink,3);
  }
  if(b.opened)return;
  if(!beam)for(let i=-3;i<=3;i++)floor(c,i*r*.25-5,-57,10,53,col);
  for(const y of [-47,-20])floor(c,-r,y,2*r,7,col);
  if(beam)glow(c,0,-36,r,col+'a9');
  floor(c,-14,-47,28,28,tomato);rect(c,-9,-36,18,6,cream);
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
function air(c,room,layout,time,{reducedMotion=false}={}){
  const world=room.universe,t=reducedMotion?0:time;
  const warm=world===cliffs||world===farm,tech=world===lab||world===bunker||world===subdivision;
  c.save();c.translate(0,FOOT);
  for(let i=0;i<54;i++) {
    const x=22+(i*367+13*t)%1850,y=28+(i*167+1050-(t*19)%1050)%1050;
    const colour=warm?gold:tech?mint:cream;
    if(tech||warm)glow(c,x,y,10,colour+'8a');
    rect(c,x,y,2+i%4,2,colour);
  }
  if(world===lab||world===subdivision) {
    for(let i=0;i<14;i++){
      const a=i*TAU/14+t*.32;
      oval(c,810+136*Math.cos(a),420+121*Math.sin(a),5,4,mint,ink,1);
    }
  }
  c.restore();
}

const paintings={
 [street]:{
  blue:[cottage,'Maison au bardage bleu layette et aux deux fenêtres basses, lucarnes sous une pente de bardeaux roux.'],
  elm:[tree,'Orme au tronc fourchu et à la couronne irrégulière, ombre verte sur le côté droit.'],
  house:[cottage,'Pavillon familial jaune paille. Étage de trois fenêtres, double pignon blanc à oculus, volets verts, porte rouge sous un auvent à deux piliers. Tailler les massifs de chaque côté du perron.'],
  garage:[cottage,'Garage mitoyen aux lames de bois crème, quatre petites vitres et une cheminée décentrée.'],
  peach:[cottage,'Façade pêche tournée vers le boulevard. Cheminée rouge et vitres bicolores, trois degrés de grès.'],
  shrub:[tree,'Bosquet rond de fond de parcelle. Juxtaposer des touffes vert pomme sur une base sombre.'],
  maple:[tree,'Petit érable isolé au nord, branches obliques et feuilles aux éclats citron.'],
  park:[tree,'Arbre du parc au large houppier vert clair, deux branches saillantes.'],
  wagon:[van,'Break rouge garé de profil, trois vitres bleues et un phare jaune côté droit.'],
  mail:[goods,'Boîte américaine sur pieu brun, corps bleu sombre, clapet bombé et drapeau rouge relevé.'],
  pass:[barrier,'Portillon en lattes crème à deux traverses. En position ouverte, garder les poteaux à boules vertes.'],
  left:[tree,'Buis court serré contre le portillon côté ouest. Garder la silhouette compacte.'],
  right:[tree,'Haie large côté est du portillon, grosses masses arrondies en deux tons.'],
  shed:[cottage,'Cabane vert menthe en lattes de pin, entrée rouge prise entre deux ouvertures.'],
  pool:[pond,'Piscine ovale hors sol à boudin sable, reflets blancs et deux montants chromés à droite.'],
  grill:[goods,'Barbecue boule rouge sur pieds obliques. Suggérer le charbon par une série de braises jaunes.'],
  tree:[tree,'Grand bouquet de feuillage sur un tronc très court. Laisser le bas libre autour du tronc.']
 },
 [bunker]:{
  crates:[goods,'Caisses d’archives empilées en triangle. Couvercle kraft et fiche ivoire à gauche.'],
  stairs:[goods,'Escalier bois vu de face en forte perspective, onze marches et mains courantes sur deux montants.'],
  relay:[consoleRack,'Baie basse à touches jaunes, voyants de relais verts et un défaut rouge au troisième étage.'],
  screen:[consoleRack,'Poste de surveillance. Grand écran quadrillé bleu pétrole. Quatre portées concentriques, faisceau vert en éventail et trois échos. À droite, courbe de signal et vu-mètres. Clavier en saillie.'],
  radar:[goods,'Parabole inclinée sur un pied en V, réflecteur turquoise et tête rouge au bout du bras.'],
  servers:[consoleRack,'Baie de calcul à quatre étages noirs dans un coffrage bleu, barres de charge et pupitre incliné.'],
  tapes:[consoleRack,'Petit lecteur de bandes vertical. Fentes rectangulaires et clavier à deux rangs.'],
  safe:[goods,'Coffre bas en métal bleui, volant à cinq rayons, alarme rouge en haut à gauche.'],
  pass:[barrier,'Deux tubes de contrôle bleu glacier entre poteaux de métal. Retirer les tubes et éclairer les extrémités en vert après autorisation.'],
  couch:[goods,'Vieux canapé prune à deux gros coussins roses, accoudoirs étroits et dossier droit.'],
  washer:[goods,'Machine à laver ivoire de la buanderie. Grand hublot bleu à cercle cyan et petit panneau rouge.'],
  vault:[goods,'Deuxième coffre blindé très large. Roue d’acier centrale logée dans un anneau pâle.'],
  blower:[goods,'Extracteur d’air bleu à cinq pales. Cadran en relief et boîtier massif.'],
  boxes:[goods,'Trois cartons de dossiers à étiquettes claires, languettes de tri fluorescentes en bas à droite.'],
  booth:[consoleRack,'Boîtier portatif à diodes de couleur et touches décalées, cerné d’un épais profilé gris bleu.']
 },
 [cliffs]:{
  watch:[turret,'Tour de garde à toit corail, flamme menthe sur hampe d’or et petite herse.'],
  tavern:[cottage,'Taverne de la cour de Dreamland. Pignon de bois aubergine, volets verts et cheminée trapue.'],
  spire:[turret,'Flèche penchée vers la droite. Toiture à forte pente, bandeau rose et étendard au bout d’une hampe.'],
  balcony:[turret,'Galerie royale en pierre abricot. Crénelage autour du fronton, double rang de fenêtres, garde-corps rose et deux bannières pourpres à couronne dorée de part et d’autre de la porte cintrée.'],
  belfry:[turret,'Beffroi à cadran crème et aiguilles brunes sous un toit pointu écarlate. Herse basse.'],
  cliff:[rock,'Escarpement de grès mauve, cinq pans de roche aux arêtes de craie orientées vers la tour.'],
  flank:[turret,'Tourelle basse de la muraille orientale, deux contreforts saumon et petite fenêtre chaude.'],
  rock:[rock,'Récif nord à pointes trapues, sommet en dents de scie et pied bleu nuit.'],
  fang:[rock,'Dents de roche en éventail, deux faces par éclat, éclairage froid sur les arêtes.'],
  pass:[barrier,'Herse de la poterne dorée à traverses épaisses. Retirer la herse entre les deux butées de pierre en position ouverte.'],
  chasm:[rock,'Gouffre en amande noire bordé de lames de schiste, dégradé de prune à lavande.'],
  carts:[van,'Charrette de la taverne chargée de fruits dorés. Deux roues larges à moyeux clairs.'],
  outcrop:[rock,'Éperon rocheux du ravin au sud, crêtes basses, base noire presque horizontale.'],
  lake:[pond,'Lac de poche dans un creux de falaise, eau turquoise et craie en liseré irrégulier.'],
  stables:[cottage,'Écurie du faubourg, deux petites fenêtres à croisillons et une porte rouge au centre.'],
  shrine:[turret,'Sanctuaire de la route basse en pierre rosée. Toit débordant, baies chaudes et bannière pâle.']
 },
 [lab]:{
  rack:[goods,'Trois malles de rangement bleues à repères luminescents bas, couvercles gris.'],
  tank:[bottle,'Réservoir de fluide extraterrestre à col vert ouvert. Tuyau fluorescent coudé longeant le côté droit.'],
  portal:[portal,'Faille expérimentale en spirale vert acide. Liseré irrégulier, couches imbriquées de citron et d’émeraude, noyau décalé à gauche. Étincelles blanches et deux bobines courtes à la base.'],
  tools:[bench,'Établi rouge à six tiroirs, panneau de bois perforé, tournevis et marteaux à manches rouges et jaunes.'],
  lockers:[consoleRack,'Armoire de test du garage aux quatre modules amovibles, claviers en biais.'],
  bike:[van,'Vélo expérimental au cadre triangulaire vert et aux deux grosses roues soulignées d’acier.'],
  flask:[bottle,'Fiole courte au goulot luminescent. Large étiquette ivoire avec une goutte de réactif.'],
  slime:[pond,'Flaque gélatineuse sur le côté de la bobine nord. Anneau sombre et trois reflets flottants.'],
  pass:[barrier,'Verrou de quarantaine à rayons verts et bande rouge centrale. Éteindre les faisceaux et garder les plots en position ouverte.'],
  barrels:[bottle,'Fût orange de produit instable, couvercle vert et bande crème.'],
  pods:[bottle,'Capsule de stockage aux reflets bleus, joint supérieur au néon vert et pictogramme ovale.'],
  tyres:[goods,'Trois pneus empilés, intérieur noir cerclé d’acier et bande de roulement sombre.'],
  engine:[goods,'Bloc moteur bleu, une rangée de trois engrenages jaune cuivre alignés en diagonale.'],
  scanner:[consoleRack,'Lecteur de diagnostic près de la rampe, carter ardoise et témoins en façade.'],
  spill:[pond,'Grand déversement de réactif vert sur la dalle sud-est, bords sombres et écume pâle.']
 },
 [subdivision]:{
  bungalow:[cottage,'Pavillon à un niveau en planches blondes, toit violet et petite porte cerise.'],
  pod:[rock,'Capsule végétale éclatée, cinq lames turquoise aux revers violets, pointe centrale très longue.'],
  ship:[cottage,'Souffle de l’impact au sommet du pavillon bleu. Soucoupe violette inclinée, verrière en demi-bulle et frise de hublots vert menthe. Garder le perron et les volets verts lisibles.'],
  purple:[cottage,'Maison attenante mauve à cheminée oblique et fenêtre allumée côté est.'],
  wall:[consoleRack,'Mur à compartiments d’observation. Quatre longues niches à états colorés sur un large clavier de suivi.'],
  cones:[rock,'Champ de pointes de verre bleu se resserrant vers le sommet, ombre de base violette.'],
  crystal:[rock,'Éclat de cristal en couronne basse, vert d’eau sur la crête et violet dans la tranche.'],
  plant:[tree,'Buisson rose à baies électriques au nord de l’impact, feuille sombre en croissant.'],
  sprouts:[tree,'Pépinière de boutures exotiques en amas larges, points verts au cœur des masses fuchsia.'],
  tail:[goods,'Empennage déchiqueté fiché en biais, aile violette, renfort de verre et ligne de rivets phosphorescents.'],
  pass:[barrier,'Clôture photonique à deux bandes roses. À l’ouverture éteindre les faisceaux, conserver les deux balises fixes.'],
  roots:[tree,'Racines en boules prune et rose à germes phosphorescents sur le bord ouest de la clôture.'],
  boxes:[goods,'Modules étroits derrière la clôture. Trois cubes gris bleu à languettes vert menthe.'],
  shed:[cottage,'Petit abri de banlieue aux murs vert pomme sous un toit de couleur raisin.'],
  dish:[goods,'Antenne de secours tournée vers le ciel. Intérieur bleu nuit et récepteur rouge.'],
  flowers:[tree,'Massif de fleurs de banlieue mutantes, grandes corolles en grappes roses, cœurs vert vif.']
 },
 [kitchen]:{
  soup:[groceries,'Bol de soupe rouge vu de haut, bord en porcelaine crème et anse ronde à droite.'],
  oven:[appliance,'Four géant couleur biscuit. Cinq boutons dont un rouge, hublot sombre et résistances rougeoyantes.'],
  fridge:[appliance,'Réfrigérateur menthe à coins biseautés et poignées chromées. Aimants de couleurs éparpillés autour d’une liste de courses inclinée, deux portes séparées en haut.'],
  cake:[cake,'Pièce montée de trois génoises chocolat framboise. Glaçage épais coulant sur chaque étage. Cinq cerises sur le dernier disque et un plat bleu au sol.'],
  sink:[groceries,'Évier bleu à grande cuve ovale. Deux robinets de couleur et long col de cygne argenté.'],
  bottle:[bottle,'Bouteille de lait blanc bleuté, bande d’étiquette crème et collerette épaisse.'],
  cubes:[goods,'Trois glaçons à reflets cyan et blancs, deux carrés à la base et un en équilibre.'],
  lime:[groceries,'Citron vert ouvert. Sept quartiers jaune pâle autour d’une moelle blanche décentrée.'],
  cup:[groceries,'Tasse violette à demi pleine de chocolat. Grande anse à droite, lèvre ivoire et reflets verticaux.'],
  pass:[barrier,'Égouttoir rouge en travers du carrelage. Retirer dents et tringles pour ouvrir le passage entre les deux butoirs.'],
  jar:[bottle,'Bocal de pâte à tartiner brun foncé, couvercle blanc et médaillon sur la grande étiquette.'],
  wheel:[groceries,'Meule de fromage doré vue de trois quarts. Sept gros trous orange sur la face de coupe.'],
  jam:[bottle,'Pot de confiture framboise près de la coulure. Couvercle clair et reflets sur le verre.'],
  knife:[groceries,'Couteau à tartiner posé à plat, lame large bleutée vers la gauche, manche rouge à trois rivets.'],
  bread:[groceries,'Trois épaisses tranches de brioche décalées, carrés de beurre pâle au milieu de la mie.']
 },
 [farm]:{
  'hut-a':[coop,'Poulailler numéro un en lattes verticales, rampe de bois et toit vert oxydé au-dessus du cartouche.'],
  'hut-b':[coop,'Poulailler numéro deux. Deux lucarnes barrées, larges voliges, porte basse et rampe crantée.'],
  pie:[machine,'Presse à tourtes en tôle rivetée. Four incandescent derrière une grille verticale, deux rouages de laiton, gros manomètre blanc à aiguille rouge. Cheminée à droite, conduite coudée à gauche.'],
  'hut-c':[coop,'Poulailler numéro trois au pignon étroit, deux fenêtres aux croisillons noirs et échelle courte.'],
  sacks:[goods,'Sacs de grain empilés par trois, coutures brunes et éclats de paille blonde.'],
  silo:[bottle,'Silo de la ferme au toit rouille sur une cuve de métal gris munie d’une bride pâle.'],
  hay:[goods,'Petites bottes à deux liens sombres et brins de paille dressés le long des arêtes.'],
  bed:[tree,'Massif vert le long du mur de la ferme, touches jaune paille sur la couronne basse.'],
  pass:[barrier,'Porte de l’enclos en bois brun à deux lisses. Quand elle s’ouvre retirer les planches et laisser les poteaux de guet.'],
  rail:[goods,'Clôture du poulailler à trois poteaux et trois madriers, pointes de fil de fer sur le dessus.'],
  cart:[van,'Chariot de livraison en bois. Chargement de petits ballots ivoire et jaunes, roues à bande noire.'],
  eggs:[goods,'Trois cagettes d’œufs pâles disposées en pyramide. Laisser dépasser trois coquilles par rangée.'],
  shed:[coop,'Hangar de livraison large sans numéro. Pignon vert sombre, lattes brunes et rampe au sol.'],
  straw:[goods,'Grandes bottes de paille cerclées, brins de différentes hauteurs et ombres rousses.'],
  'hut-d':[coop,'Poulailler numéro quatre au sud. Fenêtres jaunes grillagées, carton numéroté sur le pignon vert.']
 },
 [terrace]:{
  terrace:[cottage,'Maison mitoyenne de brique, cheminée courte, ardoises bleues et fenêtres aux montants clairs.'],
  neighbour:[cottage,'Étroite façade anglaise en brique rouge, huisseries crème et porte de bois vert.'],
  workshop:[cottage,'Maison atelier au numéro 62. Fronton d’ardoise et rang de fenêtres sur la brique rouge. Rouage doré sur le toit relié à deux tuyaux. Plaque lisible à droite de la porte.'],
  toaster:[appliance,'Grille-pain Aube mécanique. Deux tartines dorées dépassent du boîtier de tôle rouge. Paire de pignons de cuivre et levier jaune déporté à droite.'],
  grocer:[cottage,'Épicerie de brique à store de toile rayé vert et crème. Découper un bord festonné.'],
  pillar:[bottle,'Boîte aux lettres londonienne cylindrique rouge, fente noire et couronne de fonte.'],
  ash:[tree,'Frêne du bout de la rue. Tronc court et ramure de grosses boules vertes éclairées à gauche.'],
  tea:[groceries,'Tasse de thé bleu pâle, anse circulaire à droite et bord épais souligné de crème.'],
  van:[van,'Voiture de livraison du lait en tôle ivoire à trois vitres bleues et gros pneus.'],
  bin:[bottle,'Poubelle métallique galvanisée à couvercle large et bande blanche délavée.'],
  pass:[barrier,'Portillon en fer bleui, sept barreaux sur deux traverses. Écarter le vantail et laisser les poteaux fixes sur les côtés.'],
  cart:[van,'Charrette de la crémerie, châssis de bois sur grosses roues et bidons clairs.'],
  kennel:[cottage,'Niche de brique sous de petites ardoises, baie cintrée de bois sombre au centre.'],
  shears:[goods,'Tondeuse de fortune au boîtier bleu nuit. Deux lames croisées au-dessus de trois pignons en laiton.'],
  roses:[tree,'Roseraie basse le long du trottoir. Fleurs rouges aux petites touches crème sur un fond de feuilles vert pré.']
 }
};

function centre(world,plan,brief) {
  const sprites=Object.fromEntries(Object.entries(paintings[world]).map(([id,[,description]])=>[id,description]));
  return {plan,ground,air,prop,sprites,brief};
}
export default {
  [street]:centre(street,spooner,'La chaussée grise fait un coude à l’est. Garder les deux passages zébrés et le perron de la maison jaune aligné sur l’allée fleurie. Couper par les pelouses entre les maisons de Quahog pour rejoindre les boîtes aux lettres. Le portillon relie les jardins au virage.'),
  [bunker]:centre(bunker,basement,'Sous la buanderie, le faisceau des câbles turquoise longe une série de baies de surveillance. Laisser un accès à chaque dérivation entre les armoires et une coursive en chicane au nord. L’escalier de bois et le canapé rappellent le sous-sol familial.'),
  [cliffs]:centre(cliffs,dream,'Monter depuis la corniche en zigzag jusqu’à la couronne pavée. Encadrer la galerie royale d’une flèche penchée et d’un beffroi. Pousser la route haute en trois pointes, avec la poterne et le grand détour du ravin à l’est.'),
  [lab]:centre(lab,garage,'Dans le garage des Smith, réunir les deux boucles de câbles devant la fosse grillagée. La spirale verte fait face au joueur, entre le cylindre de fluide et les outils. Les protections jaunes marquent le tour de la fosse. Laisser libre la rampe à droite.'),
  [subdivision]:centre(subdivision,shlorp,'Tracer deux sillons obliques depuis la pelouse vers la soucoupe plantée dans le toit. Traverser les jardins mutants en diagonale, suivre les chevrons vers la soute, puis contourner les racines qui ont envahi le lotissement par le sud.'),
  [kitchen]:centre(kitchen,crumbs,'Tout voir à hauteur de miette. Faire alterner les carreaux turquoise et crème de la cuisine. De la tache de confiture suivre les miettes du frigo au gâteau puis longer le caniveau près de l’évier. Garder le pain et les biscuits dans la réserve du sud.'),
  [farm]:centre(farm,pens,'La piste de livraison entoure les poulaillers numérotés. Guider le regard vers la gueule du four avec un tapis de rouleaux sombres bordé de traces à trois doigts. Dessiner une sortie en biais vers les bottes de paille et une seconde derrière les enclos.'),
  [terrace]:centre(terrace,wallaby,'Sur les pavés anglais, une traînée de tartines au beurre relie le numéro 62 au grille-pain mécanique. Dessiner la tournée du laitier en arc devant les maisons de brique puis une venelle entre l’épicerie et le mécanisme de levage.')
};
