// From animation desks to the hotel theatre. All coordinates in the plans
// refer to the walker's centre, including the path through a closed gate.
import { path, block, run, site } from './mosaicStreetPlans.js';
import { STREET_ROUTES } from './mosaicStreetRoutes.js';
import { MOSAIC_PERSON_FOOT_OFFSET as FOOT } from './mosaicCityRuntime.js';
import { drawBiomeGround } from './mosaicBiomeGround.js';
import { TAU, cream, gold, ink, rect, line, poly, oval, glow, at, floor, stone, windowPane } from './mosaicFacadeBrushes.js';

const PRESS='Bendy and the Ink Machine', RAIL='Choo-Choo Charles', TOYS='Chucky';
const SHOW='Finding Frankie', SNOW='Gremlins', YARD='Hello Neighbor';
const LAB='M3GAN', PLANT='Poppy Playtime', HOTEL='Puppet Master';
const tower=(id,x,y,w,h)=>block(id,'tower',x,y,w,h);
const unit=(id,x,y,w,h)=>block(id,'kiosk',x,y,w,h);
const gate=(x,y,w)=>block('pass','gate',x,y,w,42);

function neighbourhood(world,course,stops,sites,landmarks,streets) {
  return {
    flow:run(...STREET_ROUTES[world].slice(3),...stops.map(i=>course[i])),
    sites,landmarks,paths:[path('course',66,...course),...streets]
  };
}

function studio(){
  const loop=[[180,245],[180,114],[495,114],[495,225],[712,225],[851,86],[1008,86],[1147,225],[1352,225],[1352,135],[1597,135],[1597,245],[1740,245]];
  return neighbourhood(PRESS,loop,[1,3,5,7,10],[
    site('A',180,114,'Table des calques','Tracing desk'),
    site('B',1292,1040,'Séchoir des épreuves','Print drying rack')
  ],[
    tower('projector',202,414,153,148),unit('desk',416,406,183,132),tower('supply',647,404,103,156),
    tower('press',904,436,258,145),tower('valve',1194,435,132,147),
    unit('paper',1411,421,140,130),gate(1559,413,126),tower('vat',1666,416,80,170),
    unit('pencils',305,639,225,116),unit('film',1513,648,238,124),
    unit('inkwell',245,919,142,115),unit('sheets',635,925,196,114),
    unit('stool',1081,916,162,100),unit('gauge',1419,928,117,112)
  ],[
    path('wall',55,[180,245],[70,245],[70,1040],[1740,1040],[1740,245]),
    path('feed',77,[70,541],[610,541],[727,581],[1061,581],[1182,552],[1740,552]),
    path('rewind',52,[495,225],[559,289],[559,541]),path('folio',52,[180,245],[293,245],[293,541]),
    path('left',55,[712,225],[733,246],[733,581]),path('right',56,[1147,225],[1080,292],[1080,576]),
    path('filler',54,[1352,225],[1301,276],[1301,552]),path('sluice',62,[1559,135],[1559,552]),
    path('nib',86,[727,581],[727,669],[895,815],[1061,669],[1061,581]),
    path('pen',78,[895,658],[895,870],[820,945],[820,1040]),
    path('flourish',62,[70,790],[360,790],[540,719],[787,719],[895,815],[1002,719],[1276,719],[1547,812],[1740,812]),
    path('reel',52,[540,541],[540,719],[426,833],[426,1040]),
    path('finish',57,[1276,552],[1276,719],[1292,835],[1292,1040])
  ]);
}

function island(){
  const bend=[[180,245],[259,166],[487,166],[571,250],[787,250],[942,95],[1179,95],[1356,272],[1533,272],[1628,177],[1740,245]];
  return neighbourhood(RAIL,bend,[1,3,5,7,9],[
    site('A',942,95,'Poste de la crête','Ridge box'),
    site('B',91,836,'Butoir du quai','Platform buffer')
  ],[
    tower('pines',191,408,116,173),gate(323,419,137),tower('box',467,420,141,148),
    tower('tower',694,432,126,133),tower('engine',938,427,278,141),
    unit('tender',1182,415,149,137),tower('adit',1457,426,212,156),tower('rock',1652,413,94,152),
    unit('pile',336,664,198,115),unit('shed',1554,651,170,114),
    unit('cable',355,914,141,111),unit('slag',664,922,123,128),
    unit('car',1142,934,203,100),tower('semaphore',1580,909,74,99)
  ],[
    path('island',74,[180,245],[91,334],[91,836],[295,1040],[1570,1040],[1740,870],[1740,245]),
    path('mainline',87,[91,560],[1740,560]),path('fork',84,[91,796],[390,796],[835,560]),
    path('branch',79,[835,560],[1091,788],[1341,788],[1593,1040]),
    path('plank',62,[91,796],[420,796],[713,739],[873,739],[1104,827],[1740,812]),
    path('wood',47,[323,166],[323,560]),path('bridge',50,[571,250],[582,380],[582,560]),
    path('trestle',51,[787,250],[778,399],[778,560]),path('coal',50,[1179,95],[1092,251],[1092,560]),
    path('ridge',50,[1356,272],[1303,325],[1303,560]),path('signal',48,[1579,226],[1579,560]),
    path('port',52,[503,560],[503,1040]),path('back',72,[835,560],[835,1040]),
    path('shop',60,[1341,560],[1341,1040])
  ]);
}

function packing(){
  const boxes=[[180,245],[180,113],[381,113],[381,257],[660,257],[660,106],[904,106],[904,232],[1164,232],[1164,126],[1407,126],[1407,253],[1740,253],[1740,245]];
  return neighbourhood(TOYS,boxes,[2,4,6,8,11],[
    site('A',660,106,'Trieuse des boîtes','Box sorter'),
    site('B',1119,776,'Lecteur des lots','Batch scanner')
  ],[
    unit('shelf',239,420,210,166),tower('crane',527,400,159,117),
    tower('belt',861,441,314,133),gate(1094,421,144),tower('duct',1228,422,92,131),
    unit('pallet',1452,426,144,148),tower('locker',1630,400,119,124),
    unit('wrap',173,642,93,123),unit('row',439,658,168,101),
    unit('trolley',1523,639,220,116),unit('carton',334,933,176,132),
    unit('lid',663,910,130,103),unit('tape',1144,916,175,114),unit('boots',1440,932,125,116)
  ],[
    path('bypass',55,[180,245],[68,245],[68,1040],[1740,1040],[1740,245]),
    path('feed',65,[68,548],[1740,548]),path('number',52,[381,257],[381,548]),
    path('hook',55,[660,257],[660,548]),path('lock',61,[1094,232],[1094,548]),
    path('glue',53,[1407,253],[1343,253],[1343,548]),path('dock',48,[1547,253],[1547,548]),
    path('test',72,[68,776],[1740,776],[1740,812]),path('loops',58,[300,548],[300,776]),
    path('lane',61,[660,548],[660,776]),path('double',45,[691,548],[691,723],[1087,723],[1087,548]),
    path('batch',64,[1119,548],[1119,776]),path('end',63,[1351,548],[1351,776]),
    path('footer',56,[1740,812],[1339,812],[1339,1040]),path('ramp',60,[527,776],[527,1040]),
    path('exit',83,[828,723],[828,1040])
  ]);
}

function studioShow(){
  const vault=[[180,245],[341,84],[491,234],[650,75],[806,231],[950,87],[1118,255],[1262,111],[1389,238],[1560,67],[1740,245]];
  return neighbourhood(SHOW,vault,[1,3,5,7,9],[
    site('A',950,87,'Tremplin de tête','Lead springboard'),site('B',1614,773,'Régie des scores','Score control')
  ],[
    tower('stand',222,403,174,143),tower('tube',461,436,115,130),unit('spring',660,421,112,144),
    tower('hoop',874,433,201,146),tower('wall',1140,413,171,173),
    unit('pit',1409,418,151,131),tower('lights',1629,431,127,144),
    unit('pads',247,619,217,129),unit('post',1608,642,133,116),
    tower('cam',229,920,140,107),unit('stairs',582,921,146,97),
    gate(729,909,139),unit('steps',878,913,50,123),unit('tramp',1184,926,186,125),unit('wheel',1528,905,156,106)
  ],[
    path('return',61,[180,245],[70,355],[70,945],[165,1040],[1740,1040],[1740,245]),
    path('pit',66,[70,513],[327,513],[435,564],[713,564],[871,644],[1034,557],[1471,557],[1740,534]),
    path('rope',51,[341,84],[355,242],[355,524]),path('foam',53,[491,234],[573,316],[573,564]),
    path('trick',52,[806,231],[742,295],[742,579]),path('jump',50,[950,87],[1015,245],[1015,567]),
    path('high',58,[1262,111],[1262,557]),path('flag',53,[1560,67],[1522,237],[1522,553]),
    path('bounce',77,[70,774],[381,774],[549,681],[704,792],[871,644],[1056,805],[1234,679],[1392,773],[1740,773],[1740,812]),
    path('edge',51,[381,538],[381,1040]),path('rails',56,[435,564],[549,681],[713,564],[704,792]),
    path('swing',57,[1034,557],[1056,805],[950,911],[950,1040]),
    path('double',59,[1112,557],[1234,679],[1356,557]),path('booth',53,[1392,557],[1392,1040]),
    path('slide',65,[729,770],[729,1040])
  ]);
}

function kingston(){
  const parade=[[180,245],[348,245],[450,143],[693,143],[798,248],[936,248],[1041,143],[1271,143],[1373,245],[1579,245],[1740,245]];
  return neighbourhood(SNOW,parade,[1,3,5,7,9],[
    site('A',450,143,'Balcon de la chorale','Choir balcony'),
    site('B',1740,812,'Kiosque aux bougies','Candle stand')
  ],[
    tower('tavern',205,417,163,165),tower('shop',431,428,134,141),
    tower('tree',638,432,128,134),tower('cinema',876,431,254,138),
    tower('tickets',1126,448,92,112),tower('bank',1428,433,161,136),
    tower('books',1643,428,119,135),unit('taxi',287,649,207,110),
    unit('post',1497,642,96,118),gate(1615,639,116),unit('wreath',1692,642,36,125),
    unit('bench',257,931,154,119),tower('fir',606,916,117,108),
    unit('sled',1161,915,178,101),unit('car',1454,914,177,106)
  ],[
    path('ring',64,[180,245],[83,342],[83,938],[185,1040],[1640,1040],[1740,940],[1740,245]),
    path('window',74,[83,556],[1740,556]),path('west',54,[331,245],[331,556]),
    path('bake',48,[547,143],[547,556]),path('tree',57,[693,143],[728,178],[728,556]),
    path('teller',54,[1041,143],[1041,556]),path('east',54,[1271,143],[1271,556]),
    path('bank',52,[1549,245],[1549,556]),path('pass',60,[1615,556],[1615,812]),
    path('rond',74,[730,556],[641,645],[641,733],[730,822],[1005,822],[1094,733],[1094,645],[1005,556]),
    path('aisle',68,[876,556],[876,822],[820,878],[820,1040]),
    path('trolley',73,[83,782],[438,782],[552,689],[641,689],[1094,689],[1195,689],[1330,812],[1740,812]),
    path('square',62,[438,556],[438,1040]),path('lamps',54,[1330,556],[1330,1040])
  ]);
}

function neighbour(){
  const stair=[[180,245],[277,245],[277,163],[450,163],[450,96],[684,96],[684,216],[849,216],[849,263],[1044,263],[1044,180],[1245,180],[1245,89],[1456,89],[1456,182],[1602,182],[1602,245],[1740,245]];
  return neighbourhood(YARD,stair,[2,5,8,11,14],[
    site('A',277,163,'Fenêtre du réduit','Box room window'),site('B',1264,1040,'Portillon du jardin','Garden wicket')
  ],[
    tower('oak',205,409,158,174),tower('loft',460,417,189,145),
    tower('lean',650,431,132,142),tower('house',867,434,223,145),
    tower('window',1082,435,99,135),unit('garage',1217,430,121,153),
    tower('mill',1435,425,151,145),tower('greenhouse',1649,416,107,169),
    unit('fence',222,651,196,129),gate(386,646,120),unit('mail',487,659,66,103),
    unit('car',1565,651,222,125),unit('ladder',266,921,195,110),unit('lawn',623,920,146,101),
    unit('trash',1117,929,172,121),unit('hedge',1445,923,183,94)
  ],[
    path('property',52,[180,245],[70,245],[70,1040],[1740,1040],[1740,245]),
    path('porch',67,[70,550],[562,550],[636,607],[736,607],[736,554],[1140,554],[1282,602],[1392,550],[1740,550]),
    path('pipe',48,[321,163],[321,550]),path('plank',48,[684,216],[732,216],[732,607]),
    path('annex',57,[1044,263],[1013,263],[1013,554]),path('drive',54,[1245,180],[1316,180],[1316,585]),
    path('turn',53,[1555,182],[1555,550]),path('fence',61,[386,550],[386,788]),
    path('steps',76,[863,554],[863,637],[796,637],[796,709],[909,709],[909,788],[820,788],[820,1040]),
    path('sidewalk',61,[70,788],[537,788],[537,737],[796,737],[796,788],[1224,788],[1224,751],[1378,751],[1378,812],[1740,812]),
    path('bus',59,[440,788],[440,1040]),path('stairs',51,[562,550],[562,737]),
    path('cars',55,[1140,554],[1140,788]),path('path',63,[1378,557],[1378,812],[1264,812],[1264,1040])
  ]);
}

function funki(){
  const scan=[[180,245],[310,115],[502,115],[650,263],[748,263],[876,135],[988,135],[1116,263],[1204,263],[1352,115],[1610,115],[1740,245]];
  return neighbourhood(LAB,scan,[1,3,6,8,10],[
    site('A',310,115,'Baie optique','Optics lab'),site('B',1000,1040,'Portique de sortie','Exit scanner')
  ],[
    tower('cabinet',241,409,166,166),unit('desk',465,410,193,111),gate(644,426,139),
    tower('glass',882,434,270,140),tower('arm',1162,414,184,147),
    unit('chair',1434,420,155,138),tower('screen',1657,414,103,127),
    unit('pod',239,635,164,103),unit('crate',1583,639,185,121),
    unit('optic',286,911,163,110),unit('sofa',613,909,178,115),unit('mic',1153,921,149,117),
    unit('rail',1462,917,155,101)
  ],[
    path('ramp',60,[180,245],[87,338],[87,938],[189,1040],[1631,1040],[1740,931],[1740,245]),
    path('track',62,[87,537],[489,537],[615,594],[789,542],[983,542],[1149,596],[1310,537],[1740,537]),
    path('stereo',60,[615,594],[711,741],[888,816],[1064,741],[1149,596]),
    path('optic',65,[644,257],[644,585]),path('gear',51,[310,115],[349,154],[349,537]),
    path('speaker',58,[748,263],[725,286],[725,561]),path('tool',53,[1116,263],[1045,334],[1045,562]),
    path('tuning',56,[1352,115],[1310,157],[1310,537]),path('pack',54,[1610,115],[1560,165],[1560,537]),
    path('laser',62,[87,788],[460,788],[711,741],[1064,741],[1327,812],[1740,812]),
    path('camera',73,[888,542],[888,816],[1000,928],[1000,1040]),path('lens',58,[489,537],[460,788],[460,1040]),
    path('separator',55,[1310,537],[1327,812],[1327,1040]),path('way',64,[888,816],[761,943],[761,1040])
  ]);
}

function toyWorks(){
  const belt=[[180,245],[292,133],[564,133],[564,252],[786,252],[786,127],[1076,127],[1076,264],[1378,264],[1378,117],[1612,117],[1740,245]];
  return neighbourhood(PLANT,belt,[1,3,5,7,9],[
    site('A',1378,117,'Chambre des couleurs','Colour chamber'),site('B',425,1040,'Retour des pièces','Parts return')
  ],[
    tower('bin',231,421,159,166),tower('wheel',471,422,161,135),
    tower('tank',669,423,110,153),tower('line',888,430,236,133),
    tower('chute',1158,419,182,155),gate(1327,446,138),tower('roller',1468,423,122,135),
    tower('cart',1652,410,122,154),unit('sign',278,650,187,115),unit('box',1542,648,160,119),
    unit('fork',238,920,125,133),unit('foam',621,920,162,94),
    unit('depot',1140,932,174,113),unit('vessel',1482,912,164,100)
  ],[
    path('hose',70,[180,245],[85,245],[85,1040],[1740,1040],[1740,245]),
    path('flat',74,[85,549],[1740,549]),path('bolt',53,[352,133],[352,549]),
    path('tin',50,[564,252],[583,271],[583,549]),path('tinlet',53,[786,252],[747,291],[747,549]),
    path('glass',50,[1076,264],[1039,301],[1039,549]),path('lock',64,[1327,264],[1327,549]),
    path('return',55,[1612,117],[1563,166],[1563,549]),
    path('line',77,[85,779],[462,779],[558,683],[692,683],[825,816],[967,816],[1100,683],[1242,683],[1371,812],[1740,812]),
    path('red',65,[747,549],[747,645],[813,711],[965,711],[1039,637],[1039,549]),
    path('blue',55,[888,549],[888,816],[823,881],[823,1040]),
    path('yellow',57,[462,549],[462,779],[425,816],[425,1040]),
    path('green',60,[1371,549],[1371,812],[1304,879],[1304,1040])
  ]);
}

function bodega(){
  const string=[[180,245],[270,155],[433,94],[594,155],[684,245],[770,170],[883,114],[996,170],[1082,245],[1180,147],[1344,87],[1508,147],[1606,245],[1740,245]];
  return neighbourhood(HOTEL,string,[2,4,6,8,10],[
    site('A',883,114,'Balcon des machinistes','Rigging balcony'),site('B',84,814,'Quai des malles','Trunk landing')
  ],[
    tower('pier',223,399,147,139),tower('hall',450,413,183,151),
    tower('clock',655,422,109,153),tower('stage',886,435,248,137),
    tower('inn',1188,424,177,158),tower('bed',1436,421,144,141),
    tower('cliff',1650,403,99,151),unit('trunk',272,639,201,138),
    unit('strings',1490,641,104,121),gate(1607,648,120),unit('case',1694,641,49,121),
    tower('cabinet',243,915,139,112),unit('paint',636,915,180,111),
    unit('luggage',1114,915,164,110),unit('vase',1433,935,127,99)
  ],[
    path('beach',61,[180,245],[84,341],[84,942],[182,1040],[1642,1040],[1740,942],[1740,245]),
    path('curtain',64,[84,534],[446,534],[610,609],[778,562],[990,562],[1174,609],[1332,534],[1740,534]),
    path('west',56,[323,135],[323,534]),path('loft',54,[594,155],[572,300],[572,592]),
    path('key',55,[684,245],[737,298],[737,574]),path('rope',51,[1082,245],[1048,279],[1048,577]),
    path('east',53,[1344,87],[1329,198],[1329,535]),path('side',56,[1508,147],[1559,198],[1559,534]),
    path('wing',63,[1607,534],[1607,812]),
    path('theatre',76,[84,814],[454,814],[675,704],[886,786],[1086,704],[1306,812],[1740,812]),
    path('cross',56,[610,609],[1086,704],[1174,609],[675,704],[610,609]),
    path('mat',73,[886,562],[886,786],[823,880],[823,1040]),
    path('track',52,[454,538],[454,1040]),path('trunks',58,[1332,534],[1306,812],[1306,1040])
  ]);
}

// Substrate, walking surface, dark edge, highlight, enamel, light.
const materials={
  [PRESS]:['#aa7047','#cf9052','#422727','#ffdc87','#623b2a','#ffdf9a'],
  [RAIL]:['#34503f','#826448','#182937','#d7aea2','#cc552e','#ffd26a'],
  [TOYS]:['#404869','#706b85','#261e3e','#fbcc68','#cc3c44','#ffda7a'],
  [SHOW]:['#351e56','#383880','#110e30','#42fff3','#f63c87','#ffe44c'],
  [SNOW]:['#bfd8ea','#6481a4','#263756','#e5fbff','#a23747','#fff082'],
  [YARD]:['#79994f','#ca9a62','#48333e','#f9d99a','#326f92','#ffca54'],
  [LAB]:['#869eac','#526780','#273754','#b9eff7','#405679','#63fff2'],
  [PLANT]:['#64637c','#565066','#211e38','#ffe66e','#e24246','#58eeec'],
  [HOTEL]:['#70403d','#873551','#3e2035','#e7b877','#813443','#ffdc90']
};
const white='#f4f3e5',red='#c83446',mint='#55eada',sky='#3b8cbd',black='#141224',steel='#8e9aaa',rust='#a05036';
const candy=[red,gold,sky,mint];
function star(c,x,y,r,tint){
  const vertices=[];
  for(let i=0;i<10;i++){
    const a=TAU*i/10,d=i%2?r*.46:r;
    vertices.push([x+d*Math.sin(a),y-d*Math.cos(a)]);
  }
  poly(c,vertices,tint);
}
function planks(c,x,y,w,h,tint,edge){
  floor(c,x,y,w,h,edge);
  for(let j=0;j<h-1;j+=16){
    for(let i=-(j%32?67:0);i<w-2;i+=136){
      const offset=x+Math.max(i,0),d=Math.min(i+134,w)-Math.max(i,0);
      rect(c,offset,y+j,d,Math.min(h-j,14),tint);
      rect(c,offset,y+j,d,3,'#ffecb933');
      rect(c,offset+4,y+j+6,3,3,edge);
      rect(c,offset+d*.26,y+j+8,d*.5,2,'#43223631');
    }
  }
}
function terrain(c,world,base){
  rect(c,0,0,1920,1110,base);
  if(world===HOTEL||world===PRESS){
    planks(c,0,0,1920,1112,base,world===HOTEL?'#482435':'#684131');
    if(world===HOTEL)for(let y=44;y<1112;y+=88)for(let x=45;x<1920;x+=90){
      poly(c,[[x-32,y],[x,y-32],[x+32,y],[x,y+32]],'#51263755','#ba725a85');
      oval(c,x,y,6,6,'#b17154');
    }
  }else if(world===RAIL||world===SNOW||world===YARD){
    const grass=world!==SNOW;
    if(world===YARD)for(let x=0;x<1920;x+=198)rect(c,x,0,99,1110,'#42694051');
    for(let i=0;i<1370;i++){
      const x=(i*713+41*i*i)%1919,y=(i*449+23*i*i)%1103;
      if(grass){
        if(i%3===0)oval(c,x,y,4+i%14,4+i%7,'#22253b25');
        line(c,[[x-4,y],[x,y+5],[x+4,y-4]],i%2?'#ffffa153':'#15253273',2);
        if(i%11===1)rect(c,x+2,y,4,4,cream);
      }else{
        oval(c,x,y,5+i%13,2+i%4,i%2?'#789ec04c':'#f9ffff7a');
      }
    }
  }else{
    const d=world===SHOW?60:world===LAB?96:44;
    for(let y=0;y<1112;y+=d)for(let x=0;x<1920;x+=d){
      const k=(x+y)/d;
      const col=world===PLANT&&k%3===0?candy[(x/d+2*y/d)%4]+'88':k%2?'#18213b36':'#dfffff0f';
      rect(c,x+1,y+1,d-2,d-2,col);
      rect(c,x+2,y+2,d-4,2,'#d7e6ed26');
      rect(c,x+d-2,y,2,d,'#19193258');
      rect(c,x,y+d-2,d,2,'#19193258');
      if(world===LAB){
        line(c,[[x+6,y+24],[x+6,y+7],[x+23,y+7]],'#d8deee55',3);
        rect(c,x+11,y+12,4,4,'#405572');
      }else if(world===SHOW&&k%2===0){
        oval(c,x+28,y+28,7,7,null,'#f77ee944',3);
      }
    }
  }
}
function dashes(c,points,dash,tint,w){
  c.setLineDash(dash);line(c,points,tint,w);c.setLineDash([]);
}
function roads(c,world,streets,[,surface,edge,trim]){
  c.lineJoin='round';c.lineCap='butt';
  // Multiple passes keep the crossings flush even at the steam junction.
  for(const [delta,col] of [[10,edge],[4,trim],[0,surface]]){
    for(const {points,width} of streets)line(c,points,col,width+delta);
  }
  for(const {id,points,width} of streets){
    if(world===RAIL&&['course','island','fork','branch','mainline'].includes(id)){
      dashes(c,points,[11,14],'#493128',width-18);
      dashes(c,points,[3,22],'#ad8057',width-18);
      for(let i=1;i<points.length;i++){
        const [u,v]=points[i-1],[x,y]=points[i],angle=Math.atan2(y-v,x-u);
        at(c,u,v,()=>{
          c.rotate(angle);
          for(const d of [-16,16]){
            rect(c,0,d-3,Math.hypot(y-v,x-u),7,black);
            rect(c,0,d-1,Math.hypot(y-v,x-u),3,white);
          }
        });
      }
    }else if(world===TOYS||world===PLANT){
      if(['course','flat','number','feed','double','line','batch'].includes(id)){
        line(c,points,edge,width-10);line(c,points,surface,width-17);
        dashes(c,points,[5,16],edge,width-19);
        dashes(c,points,[2,19],'#ffffff65',width-19);
      }else dashes(c,points,[18,22],trim+'b0',3);
    }else if(world===HOTEL||world===SHOW){
      line(c,points,trim,width-9);
      line(c,points,surface,width-14);
      dashes(c,points,[4,29],world===HOTEL?'#faca8278':'#da55f8',10);
    }else if(world===SNOW){
      dashes(c,points,[29,23],'#f4fcfab5',4);
    }else if(world===LAB){
      line(c,points,'#18294283',7);
      dashes(c,points,[49,26],'#aefff5c9',3);
    }else{
      dashes(c,points,[3,19],edge+'88',width-6);
      dashes(c,points,[2,20],trim+'94',width-6);
    }
  }
}
function stains(c,x,y,w,h){
  oval(c,x,y,w,h,black);
  for(let i=0;i<14;i++){
    const r=(i%3+1)*.1*w;
    oval(c,x+Math.sin(i*2.7)*w,y+Math.cos(i*2.7)*h,r,r*.49,black);
    rect(c,x-(i%3)*w*.15,y+h*.33-i%5*5,r*.84,2,'#dbc7ab77');
  }
}
function marks(c,world){
  switch(world){
    case PRESS:
      stains(c,911,529,97,19);
      for(let i=0;i<14;i++)oval(c,893+Math.cos(i*3)*11,548+i*15,6,8,black);
      for(const [x,y] of [[159,515],[353,733],[1064,784],[1514,837],[473,310],[714,975]])stains(c,x,y,37,11);
      break;
    case RAIL:
      for(const [x,y] of [[835,560],[1632,560],[390,796],[1091,788],[1341,788]]){
        oval(c,x,y,26,26,steel,black,4);oval(c,x,y,21,21,null,gold,3);
        poly(c,[[x-14,y+3],[x+12,y-11],[x+6,y+5]],cream);
        oval(c,x,y,4,4,red,black);
      }
      break;
    case TOYS:
      for(let i=0;i<5;i++){
        rect(c,708+70*i,594,56,76,'#201e347d');
        for(let j=0;j<7;j++)rect(c,715+i*70+j*6,612,2+j%3,37,'#fcf19288');
      }
      break;
    case SHOW:
      for(const [x,y] of [[410,754],[723,761],[880,630],[1042,785],[1226,690]]){
        oval(c,x,y,35,23,'#1c1736',mint,4);oval(c,x,y,28,15,'#44306a',red,3);
        line(c,[[x-14,y+4],[x,y-5],[x+14,y+4]],cream,4);
      }
      break;
    case SNOW:
      for(let i=-1;i<2;i++){
        const x=875+i*51;
        rect(c,x-18,565,36,39,'#deedf6a1');rect(c,x-18,607,36,12,'#deedf6a1');
      }
      for(let i=0;i<13;i++)oval(c,830+Math.sin(i*3+1)*12,610+i*15,6,9,'#25335670');
      break;
    case YARD:
      for(let i=0;i<7;i++){
        const x=890+83*Math.sin(i*1.6),y=548+36*i;
        line(c,[[x-26,y],[x+20,y+6]],'#fbe5b771',8);
      }
      break;
    case LAB:
      for(const r of [63,78,97]){
        oval(c,889,641,r,r*.75,null,'#a5fff0ac',2);
      }
      for(const dx of [-231,231])for(const dy of [-1,1]){
        const x=889+dx,y=657+dy*76;
        line(c,[[x-dx*.09,y],[x,y],[x,y-18*dy]],mint,4);
      }
      break;
    case PLANT:
      for(let i=0;i<3;i++)line(c,[[707+i*12,586],[807+i*12,685],[937-i*12,685],[1020-i*12,596]],candy[i],9);
      for(let i=0;i<7;i++)star(c,674+68*i,755,16,candy[i%4]);
      break;
    case HOTEL:
      for(const [x,y] of [[887,647],[452,814],[1306,812],[323,534],[1559,534]]){
        oval(c,x,y,42,37,'#5e2237',gold,3);
        for(let i=0;i<8;i++)oval(c,x+Math.cos(i*TAU/8)*22,y+Math.sin(i*TAU/8)*19,9,7,'#bd5e60',gold);
        oval(c,x,y,13,11,cream,ink);
      }
      break;
  }
}
function ground(c,room,layout){
  drawBiomeGround(c,room,layout);
  const u=room.universe,paint=materials[u];
  c.save();c.translate(0,FOOT);c.beginPath();c.rect(8,8,1838,1072);c.clip();
  terrain(c,u,paint[0]);
  roads(c,u,layout.paths.filter(p=>!p.id.startsWith('outer-')),paint);
  marks(c,u);
  for(const b of layout.landmarks){
    if(b.id==='pass'||b.id.startsWith('outer-'))continue;
    const x=b.x-b.w/2,y=b.y-b.h/2;
    rect(c,x+6,y+11,b.w,b.h,ink+'65');floor(c,x,y,b.w,b.h,paint[2]+'bc');
    rect(c,x,y,b.w,5,paint[3]+'a2');
  }
  c.restore();
}

// Furniture is drawn in a 160 by 140 local frame, centred on the
// front edge. The footprint sets the width and depth of this frame.
function panel(c,x,y,w,h,tint,lit=cream){
  floor(c,x,y,w,h,tint,black);
  rect(c,x+2,y+2,w-4,4,lit);
  rect(c,x+2,y+h-9,w-4,7,'#100d2450');
  rect(c,x+w-8,y+5,6,h-11,'#23153040');
}
function bevel(c,x,y,w,h,col,light=cream){
  poly(c,[[x,y+9],[x+9,y],[x+w-9,y],[x+w,y+9],[x+w,y+h-9],[x+w-9,y+h],[x+9,y+h],[x,y+h-9]],col,black,4);
  line(c,[[x+4,y+12],[x+11,y+4],[x+w-11,y+4],[x+w-4,y+12]],light,3);
  line(c,[[x+7,y+h-13],[x+12,y+h-7],[x+w-12,y+h-7],[x+w-7,y+h-13]],'#16112556',6);
}
function gear(c,x,y,r,tint=steel,hub=gold){
  oval(c,x,y,r,r,tint,black,4);
  oval(c,x,y,r*.8,r*.8,ink,cream,2);
  for(let i=0;i<8;i++)at(c,x,y,()=>{
    c.rotate(i*TAU/8);
    rect(c,-r*.09,-r*.83,r*.18,r*.82,tint);
  });
  oval(c,x,y,r*.3,r*.3,hub,black,3);
}
function drum(c,x,y,w,h,col,rim){
  floor(c,x-w/2,y-h,w,h-6,col);
  oval(c,x,y-6,w/2,9,col,black,3);
  rect(c,x-w/2,y-h,w,h-9,col);
  rect(c,x-w*.38,y-h,w*.13,h-8,'#ffffff3f');
  rect(c,x+w*.24,y-h,w*.24,h-7,'#1513264e');
  for(const a of [y-h+13,y-22])floor(c,x-w/2-2,a,w+4,7,rim);
  oval(c,x,y-h,w/2+2,10,rim,black,4);
  oval(c,x,y-h,w*.38,5,ink);
}
function tube(c,points,width,col,light=cream){
  c.save();c.lineJoin='round';
  line(c,points,black,width+6);line(c,points,col,width);
  c.translate(-width*.18,-width*.18);line(c,points,light,width*.22);c.restore();
}
function wheelPair(c,r,y,col=steel){
  for(const x of [-47,47]){oval(c,x,y,r,r,black,ink,3);oval(c,x,y,r*.6,r*.6,col,black,2);}
}
function pane(c,x,y,w,h,col='#375369'){
  panel(c,x,y,w,h,col,white);
  poly(c,[[x+3,y+8],[x+w*.64,y+8],[x+3,y+h*.68]],'#c9ffff49',null);
  line(c,[[x+6,y+h*.86],[x+w*.8,y+7]],'#d3ffff87',4);
  rect(c,x+w*.67,y+8,4,h-16,'#e7fff876');
}
function ribbon(c,x,y,n,tint=gold){
  for(let i=0;i<n;i++)oval(c,x+12*i,y,4,4,tint,black,2);
}
function shutters(c,x,y,w,h,tint){
  panel(c,x,y,w,h,ink);
  for(let j=5;j<h-9;j+=10){
    rect(c,x+3,y+j,w-6,8,tint);rect(c,x+3,y+j,w-6,2,'#efe6ff71');
  }
}
function conveyor(c,y,col){
  bevel(c,-79,y,158,34,col);
  for(let i=-63;i<=63;i+=21){
    oval(c,i,y+17,9,10,ink,steel,2);oval(c,i,y+17,4,5,cream);
  }
}
function barrier(c,world,open){
  const [,,edge,trim,base,light]=materials[world];
  const r=world===PRESS||world===YARD||world===HOTEL;
  for(const x of [-66,66]){
    panel(c,x-12,-55,24,52,base,trim);
    floor(c,x-14,-12,28,12,edge,black);
    floor(c,x-13,-58,26,10,light,ink);
    oval(c,x,-71,10,11,open?mint:red,black,4);
    glow(c,x,-72,21,(open?mint:red)+'9c');
  }
  if(open){
    for(const x of [-69,69])panel(c,x-6,-109,12,90,trim,white);
  }else if(r){
    planks(c,-54,-55,108,49,base,black);
    tube(c,[[-52,-12],[52,-51]],9,trim);
    floor(c,-11,-43,22,25,light,black);oval(c,0,-33,4,4,ink);
  }else{
    panel(c,-57,-49,114,30,edge,white);
    for(let i=-54;i<43;i+=23)poly(c,[[i,-23],[i+11,-43],[i+23,-43],[i+12,-23]],light,null);
  }
  for(const x of [-66,66])oval(c,x,-34,6,6,steel,black,3);
}

// Sepia printing room. The press leaves a line of drops on the floor.
function printing(c,id){
  const tar='#19131c',brown='#805030',wood='#db9c57',paper='#ffe3a2';
  if(id==='press'){
    for(const x of [-55,55]){
      tube(c,[[0,-42],[x,-42],[x,-147],[0,-147]],15,brown,paper);
      panel(c,x-9,-81,18,53,wood);
      rect(c,x-5,-70,9,29,tar);
    }
    bevel(c,-59,-38,118,36,brown,wood);
    bevel(c,-48,-161,96,60,wood);
    panel(c,-27,-186,54,30,brown);panel(c,-12,-215,24,36,wood);
    panel(c,-30,-221,60,11,brown);rect(c,-3,-214,6,28,tar);
    panel(c,-30,-105,60,45,brown);panel(c,-43,-71,86,17,wood);rect(c,-42,-59,84,7,tar);
    for(const x of [-26,0,14])oval(c,x,-53,4,x===0?13:8,tar);
    poly(c,[[-31,-44],[29,-44],[36,-29],[-39,-29]],paper);
    oval(c,0,-35,16,5,tar);
    for(const x of [-69,69])gear(c,x,-98,19,wood,brown);
    oval(c,0,-131,17,22,paper,tar,3);
    poly(c,[[0,-147],[10,-127],[4,-119],[-4,-119],[-10,-127]],tar);
    rect(c,-37,-16,74,7,tar);
  }else if(id==='valve'||id==='gauge'){
    tube(c,[[-64,-12],[-64,-91],[61,-91],[61,-9]],26,brown);
    drum(c,0,0,83,114,wood,brown);
    if(id==='valve')gear(c,0,-84,49,brown,paper);
    else{
      oval(c,0,-89,45,46,paper,black,5);
      for(let i=-3;i<=3;i++)at(c,0,-89,()=>{c.rotate(i*.46);rect(c,-2,-37,4,8,ink);});
      line(c,[[0,-78],[18,-115]],tar,7);
    }
  }else if(id==='supply'||id==='vat'){
    drum(c,0,0,138,130,brown,wood);
    oval(c,0,-130,59,8,tar);
    for(const x of [-47,-20,39])oval(c,x,-119,7,x===39?26:14,tar);
    if(id==='supply')tube(c,[[0,-128],[0,-173],[70,-173]],28,wood);
    else for(const x of [-32,32])floor(c,x-14,-78,28,40,paper);
  }else if(id==='desk'||id==='stool'){
    for(const x of [-55,55])floor(c,x-8,-85,16,85,brown);
    planks(c,-76,-90,152,45,wood,brown);
    if(id==='desk'){
      tube(c,[[46,-78],[66,-117],[48,-153],[17,-140]],8,brown);
      poly(c,[[0,-116],[11,-148],[23,-148],[33,-116]],brown);
      glow(c,14,-113,36,'#ffec9566');
      poly(c,[[-52,-97],[11,-95],[4,-50],[-63,-57]],paper);
      oval(c,-24,-74,18,12,null,brown,3);line(c,[[33,-55],[7,-83]],tar,4);
    }else{
      oval(c,0,-90,72,29,brown,tar,4);oval(c,0,-99,71,26,wood,tar,4);
      oval(c,0,-99,51,17,null,paper,4);
    }
  }else if(id==='film'||id==='projector'){
    panel(c,-71,-53,142,52,brown);
    for(let i=0;i<4;i++)floor(c,-62+32*i,-44,27,34,tar);
    if(id==='projector'){
      panel(c,-54,-125,101,72,wood);
      shutters(c,-39,-108,50,41,brown);
      poly(c,[[47,-100],[72,-115],[72,-67],[47,-79]],brown);rect(c,70,-117,6,52,paper);
      for(const x of [-30,28])gear(c,x,-145,27,wood,paper);
    }else{
      gear(c,0,-100,54,wood,paper);
      for(let i=-58;i<52;i+=18)rect(c,i,-29,12,9,paper);
    }
  }else if(id==='paper'||id==='sheets'){
    const n=id==='paper'?8:4;
    for(let i=0;i<n;i++)panel(c,-60+Math.sin(i)*10,-28-i*14,123,24,paper,white);
    line(c,[[-31,-20-n*14],[20,-20-n*14]],brown,3);
    if(id==='sheets')stains(c,19,-64,21,6);
  }else{
    for(let i=0;i<(id==='pencils'?8:1);i++)at(c,-5,-63,()=>{
      c.rotate(id==='pencils'?(i-3.5)*.24:.5);
      floor(c,-5,-96,11,102,i%2?brown:wood);poly(c,[[-6,-96],[0,-116],[6,-96]],paper);
    });
    drum(c,0,-2,111,78,tar,brown);floor(c,-31,-55,62,29,paper);
    oval(c,0,-42,10,9,tar);
  }
}

function fir(c,x,y,scale,snow){
  at(c,x,y,()=>{
    floor(c,-9,-41,18,41,rust);
    for(let i=0;i<3;i++){
      const b=-21-33*i,r=56-10*i,t=b-75;
      poly(c,[[-r,b],[0,t],[r,b],[0,b-10]],i%2?'#285752':'#27634f',black,4);
      poly(c,[[-r,b],[0,t],[-8,b-17]],'#dbf0944f',null);
      if(snow)poly(c,[[-r*.62,b-27],[0,t],[r*.67,b-26],[0,b-39]],white);
    }
  },scale);
}
function gable(c,w,y,h,col,roof,snow=false){
  poly(c,[[-w,y],[0,y-h],[w,y]],col,black,4);
  tube(c,[[-w-5,y], [0,y-h-5],[w+5,y]],11,roof,snow?white:cream);
  if(snow)line(c,[[-w-4,y-8],[0,y-h-12],[w+5,y-7]],white,7);
}
function rails(c,id){
  const iron='#3c4855',oxide='#973f31',carriage='#bb6934';
  if(id==='engine'){
    bevel(c,-78,-53,156,31,oxide);
    for(const x of [-52,36,61])gear(c,x,-24,18,iron,rust);
    gear(c,-11,-30,29,oxide,steel);
    line(c,[[-54,-23],[-12,-35],[37,-29],[62,-20]],cream,5);
    panel(c,17,-149,57,104,carriage);
    panel(c,10,-155,70,12,iron);
    for(const x of [23,47])pane(c,x,-131,21,47);
    panel(c,-61,-152,17,60,iron);
    poly(c,[[-68,-176],[-35,-176],[-44,-144],[-60,-144]],iron);
    panel(c,-72,-181,40,9,oxide);
    drum(c,-13,-76,27,57,carriage,iron);
    bevel(c,-67,-112,96,61,iron,steel);
    for(const x of [-40,-2,13])panel(c,x,-113,6,62,carriage);
    oval(c,-62,-81,14,30,iron,steel,4);
    oval(c,-70,-83,9,14,cream,oxide,3);glow(c,-70,-83,31,'#ffcf6a94');
    for(let i=0;i<3;i++)line(c,[[-72+i*4,-48],[-85+i*6,-15]],oxide,5);
  }else if(id==='pines'){
    fir(c,-35,-42,.81);fir(c,32,-1,1.14);fir(c,-30,0,.7);
  }else if(id==='adit'||id==='rock'){
    for(let i=0;i<4;i++){
      const x=-72+37*i,y=-113-i%3*16;
      poly(c,[[x,0],[x-8,y+46],[x+16,y],[x+50,y+30],[x+37,0]],iron,ink,4);
      poly(c,[[x-8,y+46],[x+16,y],[x+50,y+30],[x+19,y+37]],steel);
    }
    if(id==='adit'){
      rect(c,-42,-105,84,103,black);
      for(const x of [-49,49])floor(c,x-10,-110,20,110,rust);
      panel(c,-71,-122,142,24,carriage);
      for(let i=-1;i<=1;i++)oval(c,i*43,-111,5,5,iron,black);
      floor(c,-10,-89,20,21,cream);glow(c,0,-78,36,'#ffc12b6c');
    }
  }else if(id==='tower'){
    for(const d of [-1,1]){
      tube(c,[[55*d,-2],[42*d,-120]],11,rust);
      tube(c,[[52*d,-13],[-50*d,-67]],8,rust);
    }
    drum(c,0,-74,133,98,oxide,iron);
    poly(c,[[-78,-173],[0,-203],[78,-173]],iron,black,5);
    tube(c,[[33,-112],[68,-112],[68,-58]],11,steel);
  }else if(id==='box'||id==='shed'){
    const y=id==='box'?-109:-91;
    planks(c,-68,y,136,-y,carriage,iron);
    if(id==='box'){
      gable(c,70,y,44,oxide,iron);
      for(const x of [-47,-16,16,47])windowPane(c,x,y+44,true);
      floor(c,-24,-55,48,55,oxide);
    }else{
      floor(c,-74,y-19,148,19,iron);
      shutters(c,-55,-76,110,74,steel);
    }
  }else if(id==='semaphore'){
    floor(c,-11,-151,22,140,steel);panel(c,-65,-25,130,23,iron);
    bevel(c,-42,-177,84,118,iron);
    for(const y of [-144,-93])oval(c,0,y,22,20,y===-144?red:'#327951',black,6);
  }else if(id==='pile'){
    for(let i=0;i<5;i++){
      const x=-58+(i%3)*53+Math.floor(i/3)*22,y=-26-43*Math.floor(i/3);
      floor(c,x,y-24,27,48,rust);oval(c,x,y,24,24,carriage,black,3);
      oval(c,x,y,16,16,gold,ink);oval(c,x,y,8,8,null,rust,3);
    }
  }else if(id==='cable'){
    gear(c,-12,-72,69,iron,gold);
    for(let i=0;i<4;i++)oval(c,-12,-72,34+i*6,34+i*6,null,rust,4);
    line(c,[[5,-21],[41,-6],[78,-26]],rust,7);
  }else{
    wheelPair(c,19,-16);
    if(id!=='car')for(let i=0;i<17;i++)oval(c,-54+(i*31)%110,-93-(i*11)%37,18,16,iron,black);
    poly(c,[[-58,-31],[-76,-107],[76,-107],[58,-31]],id==='car'?oxide:iron,black,5);
    for(const x of [-47,0,47])panel(c,x-5,-105,10,71,id==='tender'?carriage:steel);
    panel(c,-76,-117,152,12,id==='tender'?carriage:iron);
  }
}

function carton(c,x,y,scale,col=gold){
  at(c,x,y,()=>{
    panel(c,-29,-102,58,102,col);
    pane(c,-21,-81,42,61,'#79354a');
    rect(c,-16,-94,32,5,red);
    for(const z of [-11,0,11])oval(c,z,-10,3,3,sky);
    star(c,15,-26,9,cream);
  },scale);
}
function packingLine(c,id){
  const blue='#375896',orange='#d96a36';
  if(id==='belt'){
    panel(c,-64,-158,128,104,blue);
    shutters(c,-54,-140,108,76,ink);
    for(const x of [-70,70]){
      panel(c,x-7,-180,14,174,steel);
      floor(c,x-4,-105,8,42,orange);
    }
    bevel(c,-78,-193,156,46,red);
    for(let i=0;i<5;i++)star(c,31*(i-2),-170,i===2?16:10,gold);
    for(let i=-1;i<=1;i++)at(c,39*i,-48,()=>{c.scale(.81,1);carton(c,0,0,i===0?.97:.82);});
    conveyor(c,-49,blue);
    panel(c,-75,-17,150,15,red);
  }else if(id==='shelf'||id==='row'){
    for(let j=0;j<2;j++){
      panel(c,-78,-86-j*81,156,85,blue);
      for(let i=0;i<4;i++)carton(c,i*37-55,-16-j*80,.63);
    }
  }else if(id==='crane'){
    for(const x of [-70,70])panel(c,x-8,-171,16,167,red);
    panel(c,-80,-176,160,29,blue);panel(c,-19,-161,38,86,steel);
    for(const d of [-1,1])tube(c,[[0,-89],[42*d,-67],[49*d,-37],[37*d,-18]],13,orange);
    oval(c,0,-94,18,18,red,black,4);
  }else if(id==='duct'){
    tube(c,[[58,-153],[3,-153],[3,-39]],78,steel);
    bevel(c,-66,-69,132,65,orange);
    shutters(c,-53,-52,106,38,ink);
  }else if(id==='locker'){
    panel(c,-72,-147,144,147,blue);
    for(const x of [-62,-20,22]){
      panel(c,x,-136,39,125,red);
      shutters(c,x+6,-119,27,42,orange);
      floor(c,x+19,-59,11,15,steel);
    }
  }else if(id==='wrap'||id==='tape'){
    for(const x of [-35,35]){
      drum(c,x,0,67,id==='wrap'?119:60,id==='wrap'?steel:gold,white);
      oval(c,x,id==='wrap'?-118:-59,15,5,orange,ink);
    }
  }else if(id==='boots'){
    for(const x of [-32,32]){
      bevel(c,x-23,-81,49,71,red);
      bevel(c,x-40,-44,61,40,red);panel(c,x-40,-16,61,13,white);
      for(let i=0;i<3;i++)rect(c,x-18,-43-i*9,26,4,white);
    }
  }else{
    if(id==='trolley'){
      wheelPair(c,13,-12);tube(c,[[-66,-23],[-66,-124],[-39,-124]],11,sky);
    }
    const y=id==='trolley'?-26:-1;
    planks(c,-75,y-24,150,24,orange,black);
    if(id==='lid'){
      panel(c,-66,-80,132,58,gold);star(c,0,-52,19,red);
    }else if(id==='carton')carton(c,0,-23,1.3);
    else for(const i of [-1,0,1])carton(c,43*i,y-22,.73);
  }
}

function cushion(c,x,y,w,h,tint){
  bevel(c,x,y,w,h,tint);
  for(let i=x+21;i<x+w-9;i+=24)oval(c,i,y+h*.52,3,3,'#5622569f');
}
function courseProp(c,id){
  const pink='#ff477c',violet='#7b45b3',lemon='#ffdd42';
  switch(id){
    case 'hoop':
      for(const x of [-59,59])cushion(c,x-16,-140,32,139,violet);
      oval(c,0,-118,73,71,pink,black,5);
      oval(c,0,-118,67,65,null,lemon,6);
      oval(c,0,-118,51,50,ink,black,5);
      oval(c,0,-118,47,45,null,mint,4);
      for(let i=0;i<3;i++)line(c,[[-25,-88-i*18],[0,-108-i*18],[25,-88-i*18]],i%2?mint:pink,7);
      cushion(c,-77,-48,154,47,pink);
      for(let i=-2;i<=2;i++)star(c,i*30,-23,10,lemon);
      break;
    case 'wall':
      for(let j=0;j<5;j++)cushion(c,-76+j*4,-32*(j+1),152-j*8,32,[sky,violet,pink,lemon,mint][j]);
      for(let j=0;j<4;j++)bevel(c,10*(j%2?2:-4),-43-j*33,35,18,violet);
      break;
    case 'tube':
      tube(c,[[19,-2],[19,-70],[-22,-99],[-22,-160]],81,sky);
      oval(c,-22,-152,55,33,pink,black,5);oval(c,-22,-152,41,20,black,mint,6);
      break;
    case 'lights':case 'cam':
      for(let i=-1;i<2;i++)tube(c,[[0,-93],[i*62,-7]],12,steel);
      if(id==='cam'){
        bevel(c,-54,-151,97,62,violet);floor(c,-49,-163,39,13,red);
        poly(c,[[42,-137],[79,-155],[79,-84],[42,-102]],steel);
        oval(c,72,-120,12,35,sky,black,4);oval(c,72,-120,4,22,white);
      }else{
        panel(c,-72,-168,144,113,ink);
        for(let i=0;i<6;i++)oval(c,-48+i%3*48,-138+Math.floor(i/3)*51,20,20,[mint,pink,lemon][i%3],steel,4);
      }
      break;
    case 'stand':case 'stairs':case 'steps':
      for(let j=0;j<4;j++)cushion(c,-76+j*7,-37*(j+1),152-j*14,37,[mint,pink,lemon,violet][j]);
      if(id==='stand')for(const x of [-48,0,48])star(c,x,-147,25,lemon);
      break;
    case 'pit':
      floor(c,-75,-116,150,108,ink);
      for(let j=0;j<20;j++)at(c,-52+(j%5)*26,-97+Math.floor(j/5)*23,()=>{
        c.rotate(j*.91);floor(c,-13,-13,26,26,[pink,lemon,mint,violet][j%4]);
      });
      cushion(c,-80,-37,160,35,pink);
      break;
    case 'spring':case 'tramp':
      for(const x of [-54,54])tube(c,[[x,-68],[x-12,-56],[x+12,-42],[x-12,-29],[x+12,-16],[x,-4]],7,mint);
      oval(c,0,-79,79,43,id==='spring'?pink:sky,black,5);
      oval(c,0,-79,61,31,ink,lemon,4);star(c,0,-79,26,mint);break;
    case 'wheel':gear(c,0,-74,72,pink,mint);break;
    default:
      for(let i=-1;i<=1;i++)drum(c,i*50,-4,52,id==='post'?143:69+36*(i%2),[pink,violet,lemon][i+1],mint);
  }
}

function motor(c,col,snow){
  wheelPair(c,19,-21);
  bevel(c,-57,-111,114,81,col);pane(c,-50,-98,100,49);
  bevel(c,-75,-77,150,50,col);
  for(const x of [-56,56])floor(c,x-12,-56,24,15,cream);
  panel(c,-74,-33,148,13,steel);
  floor(c,-20,-34,40,14,white);
  if(snow)bevel(c,-55,-118,110,24,white);
  else floor(c,-28,-64,56,20,black);
}
function kingstonProp(c,id){
  const pine='#247258',wine='#922e42';
  if(id==='cinema'){
    stone(c,-72,-170,144,170,wine,rust);
    panel(c,-38,-216,76,111,wine);
    for(const x of [-30,-19,19,30])floor(c,x-2,-208,4,86,gold);
    star(c,0,-180,28,gold);star(c,0,-180,14,cream);
    for(const x of [-52,52])pane(c,x-10,-79,20,71,'#ce7639');
    for(const x of [-16,16])pane(c,x-14,-76,28,76);
    bevel(c,-82,-155,164,76,wine);
    panel(c,-74,-141,148,47,cream);
    ribbon(c,-72,-87,13);ribbon(c,-72,-148,13);
    for(const x of [-57,-36,36,57])star(c,x,-117,9,wine);
    gear(c,0,-117,20,wine,ink);
    bevel(c,-79,-163,158,17,white);
    glow(c,0,-116,81,'#ffa64c49');
  }else if(id==='tree'||id==='fir'){
    fir(c,0,-2,id==='tree'?1.34:1.04,true);
    if(id==='tree'){
      for(let i=0;i<12;i++){
        const x=Math.sin(i*1.6)*(52-i*3.4),y=-42-i*10;
        oval(c,x,y,6,6,[red,sky,gold][i%3],ink);
      }
      star(c,0,-211,24,gold);
    }
  }else if(id==='car'||id==='taxi')motor(c,id==='car'?wine:gold,true);
  else if(id==='post'||id==='wreath'){
    panel(c,-24,-148,48,147,pine);
    if(id==='post')bevel(c,-53,-185,106,59,cream);
    oval(c,0,-87,58,55,pine,black,4);
    oval(c,0,-87,29,28,ink,cream,3);
    for(let i=0;i<12;i++)oval(c,45*Math.sin(i*TAU/12),-87+41*Math.cos(i*TAU/12),6,7,i%2?red:gold,ink);
  }else if(id==='bench'||id==='sled'){
    for(const x of [-49,49])floor(c,x-7,-74,14,70,wine);
    planks(c,-70,-85,140,51,rust,ink);panel(c,-75,-41,150,18,white);
    if(id==='sled')tube(c,[[-62,-49],[-62,-8],[61,-8],[77,-36]],6,red);
    else panel(c,-70,-94,140,17,white);
  }else{
    const col={tickets:wine,tavern:'#c96a3d',shop:pine,bank:'#768ca5',books:'#543a60'}[id];
    stone(c,-73,-133,146,131,ink,col);
    if(id==='bank'){
      for(const x of [-58,-23,23,58])panel(c,x-9,-125,18,120,steel);
      gable(c,73,-130,52,pine,white,true);oval(c,0,-151,14,15,cream,ink);
    }else{
      if(id!=='tickets')gable(c,72,-130,48,col,wine,true);
      for(const x of [-43,0,43])windowPane(c,x,-92,true);
      if(id==='tickets')pane(c,-48,-73,96,55,'#d4913f');
      else{
        panel(c,-15,-67,30,67,pine);
        for(const x of [-46,46])windowPane(c,x,-23,true);
      }
      for(let i=-5;i<5;i++)floor(c,15*i,-92,15,19,i%2?white:wine);
      ribbon(c,-66,-69,12);
    }
    panel(c,-75,-140,150,14,white);
  }
}

function annex(c,x,y,width,height,col,turn){
  at(c,x,y,()=>{
    c.rotate(turn);
    for(let i=0;i<height;i+=13)panel(c,-width/2,-i-13,width,14,col,'#dfdfa4');
    if(width>109)for(const d of [-1,1])windowPane(c,d*width*.3,-height+38,true);
    else windowPane(c,0,-height+38,true);
    gable(c,width/2,-height,width*.36,col,'#913c3a');
    oval(c,0,-height-width*.15,width*.09,width*.09,ink,cream,3);
  });
}
function board(c,x,y,w,a){
  at(c,x,y,()=>{
    c.rotate(a);
    panel(c,-w/2,-8,w,17,'#b86e39');
    for(const d of [-1,1])oval(c,(w/2-9)*d,0,3,3,black);
  });
}
function yardProp(c,id){
  const sea='#4085ab',orange='#d77b40',leaf='#538455';
  switch(id){
    case 'house':
      floor(c,46,-207,17,75,rust);panel(c,40,-213,29,9,orange);
      annex(c,12,-92,91,78,orange,.15);
      annex(c,-35,-82,74,57,'#468581',-.17);
      annex(c,0,-3,145,112,sea,0);
      panel(c,-25,-78,50,78,rust);
      oval(c,14,-34,5,5,gold,ink);
      board(c,0,-49,75,.22);board(c,0,-28,75,-.26);
      panel(c,-8,-57,16,19,red);
      floor(c,-59,-42,20,34,white);rect(c,-55,-28,13,4,red);
      tube(c,[[43,-28],[43,-65],[66,-87]],7,black);
      oval(c,59,-91,12,10,white,ink,3);oval(c,63,-89,5,6,red,black);
      break;
    case 'oak':
      tube(c,[[5,-2],[12,-80],[-33,-125]],28,rust);
      for(const [x,y,r] of [[-36,-108,44],[31,-105,49],[-3,-156,48]]){
        oval(c,x,y,r,r,leaf,ink,4);oval(c,x-12,y-11,r*.6,r*.54,'#8dc35f');
      }
      tube(c,[[-36,-102],[-36,-28]],5,cream);
      oval(c,-36,-29,22,25,null,black,11);
      break;
    case 'loft':case 'lean':case 'window':
      annex(c,0,-4,120,id==='window'?84:125,id==='lean'?orange:sea,id==='lean'?.14:-.09);
      board(c,-17,-52,91,-.25);board(c,2,-30,105,.34);
      if(id==='window')for(const x of [-44,-18,8,34])floor(c,x,-74,9,73,ink);
      break;
    case 'garage':case 'greenhouse':
      annex(c,0,0,140,109,id==='garage'?orange:leaf,0);
      if(id==='garage')shutters(c,-57,-84,114,83,steel);
      else for(const x of [-60,-17,26])pane(c,x,-104,37,96,'#3f7064');
      break;
    case 'mill':
      floor(c,-15,-180,30,176,rust);
      planks(c,-51,-61,102,60,orange,black);
      for(let i=0;i<4;i++)at(c,0,-134,()=>{
        c.rotate(i*TAU/4+.5);
        poly(c,[[0,0],[0,-74],[33,-74],[13,-16]],cream,ink,4);
        line(c,[[1,-64],[25,-64],[9,-14]],red,4);
      });
      oval(c,0,-134,15,15,red,ink,4);
      break;
    case 'car':motor(c,'#e96e38',false);break;
    case 'mail':
      panel(c,-14,-97,28,95,rust);bevel(c,-71,-138,142,64,sea);
      tube(c,[[7,-99],[7,-169],[49,-169]],13,red);
      pane(c,-63,-126,33,45,ink);break;
    case 'fence':case 'ladder':
      if(id==='fence'){
        for(const y of [-36,-84])panel(c,-80,y,160,20,white);
        for(let x=-66;x<=66;x+=33)poly(c,[[x-11,0],[x-11,-112],[x,-125],[x+11,-112],[x+11,0]],white,ink,3);
      }else at(c,0,-73,()=>{
        c.rotate(.68);
        for(const x of [-41,41])floor(c,x-6,-71,12,144,orange);
        for(let y=-52;y<70;y+=25)panel(c,-34,y,68,12,steel);
      });
      break;
    case 'trash':for(const x of [-34,34])drum(c,x,0,62,98,steel,ink);break;
    case 'lawn':
      tube(c,[[12,-40],[55,-134],[78,-134]],10,steel);
      bevel(c,-51,-87,65,56,black);
      bevel(c,-70,-53,140,41,red);wheelPair(c,19,-18);
      break;
    case 'hedge':
      for(let i=0;i<4;i++){
        oval(c,i*36-54,-67,27,64,leaf,black,3);
        oval(c,i*36-61,-89,15,31,'#83ba57');
      }
      planks(c,-77,-46,154,46,rust,ink);break;
  }
}

function servo(c,x,y,d){
  at(c,x,y,()=>{
    c.scale(d,1);
    tube(c,[[0,0],[-13,-46],[16,-80],[36,-70]],18,white,mint);
    for(const [u,v] of [[0,0],[-13,-46],[16,-80]]){
      oval(c,u,v,13,13,ink,steel,3);oval(c,u,v,6,6,mint,black);
    }
    line(c,[[42,-77],[55,-62],[40,-65]],ink,5);
  });
}
function funkiProp(c,id){
  const shell='#c0d0dc',night='#293652',pool='#469aa0';
  if(id==='glass'){
    bevel(c,-74,-186,148,185,shell);
    pane(c,-61,-168,122,143,night);
    for(const x of [-52,52]){
      floor(c,x-3,-158,6,118,mint,black);
      glow(c,x,-86,61,'#a4fcff4f');
    }
    oval(c,0,-49,36,13,pool,white,4);
    oval(c,0,-49,25,7,night,mint,3);
    for(const x of [-29,29])tube(c,[[x,-52],[x,-124],[x*.5,-124]],6,steel);
    bevel(c,-25,-152,50,31,night,mint);
    oval(c,0,-136,8,9,black,mint,3);
    for(let i=0;i<3;i++)rect(c,-40+i*18,-19,9,5,mint);
    floor(c,12,-22,43,16,night);rect(c,15,-18,23,3,mint);
    line(c,[[-44,-74],[24,-155]],'#bdedff4c',9);
  }else if(id==='cabinet'||id==='rail'){
    bevel(c,-74,-149,148,148,night);
    for(let i=0;i<5;i++){
      panel(c,-66,-30-i*27,132,22,shell);
      rect(c,-20,-25-i*27,40,5,night);rect(c,-55,-25-i*27,10,10,mint);
    }
  }else if(id==='chair'||id==='sofa'){
    bevel(c,-61,-137,122,99,id==='chair'?pool:night);
    bevel(c,-76,-70,152,55,shell);
    for(const x of [-60,60])bevel(c,x-15,-87,30,85,white);
    if(id==='chair')bevel(c,-39,-154,78,37,night);
    else for(const x of [-28,28])bevel(c,x-22,-128,44,74,pool);
  }else if(id==='arm'||id==='mic'){
    if(id==='arm')for(const d of [-1,1])servo(c,-49*d,-37,d);
    else{
      tube(c,[[-29,-15],[-51,-88],[4,-143],[33,-106]],10,steel);
      bevel(c,12,-122,43,69,ink);shutters(c,18,-116,31,48,steel);
    }
    bevel(c,-73,-39,146,38,shell);floor(c,-53,-28,73,16,night);
    for(let x=-45;x<15;x+=13)rect(c,x,-23,6,5,mint);
  }else if(id==='pod'||id==='optic'){
    drum(c,0,0,132,78,night,shell);
    oval(c,0,-92,54,49,id==='optic'?night:pool,white,5);
    oval(c,0,-92,39,36,black,mint,4);
    oval(c,0,-94,23,22,pool);
    oval(c,-14,-106,10,8,white);glow(c,0,-93,54,'#9bfeff61');
  }else if(id==='crate'){
    bevel(c,-69,-116,138,115,night);
    for(const d of [-1,1])panel(c,d*39-11,-114,22,114,shell);
    floor(c,-16,-80,32,28,mint);
  }else{
    panel(c,-12,-81,24,71,steel);
    bevel(c,-71,-26,142,24,shell);
    bevel(c,-79,-157,158,103,night);
    pane(c,-72,-147,144,82,'#1c3143');
    line(c,[[-60,-97],[-37,-97],[-27,-119],[-14,-78],[12,-130],[25,-104],[57,-104]],mint,4);
    rect(c,-58,-136,25,6,white);
    if(id==='desk'){
      bevel(c,-66,-68,132,40,pool);
      for(let j=0;j<3;j++)for(let i=0;i<11;i++)rect(c,-57+11*i,-62+j*9,8,6,white);
    }
  }
}

function works(c,id){
  const cherry='#d23c50',blue='#218cd3',aqua='#42dbda',yellow='#ffd652';
  switch(id){
    case 'line':
      tube(c,[[-62,-49],[-62,-133],[27,-133],[27,-190],[75,-190]],28,blue);
      tube(c,[[67,-9],[67,-96],[46,-96],[46,-151],[-37,-151],[-37,-189]],23,cherry);
      drum(c,-37,-185,49,20,cherry,yellow);
      bevel(c,-70,-121,140,100,yellow);
      for(let i=-1;i<=1;i++){
        const x=i*42,col=[blue,cherry,aqua][i+1];
        bevel(c,x-19,-110,38,53,col);
        oval(c,x,-84,12,17,ink,white,2);
        oval(c,x,-84,8,9,col);
      }
      floor(c,-46,-48,92,42,black);
      conveyor(c,-33,blue);
      line(c,[[-41,-136],[44,-136]],ink,7);
      star(c,0,-139,18,yellow);
      break;
    case 'chute':
      panel(c,-63,-152,48,148,blue);
      tube(c,[[-37,-171],[-37,-104],[39,-47],[39,-15]],58,yellow);
      oval(c,-38,-171,40,17,cherry,black,4);oval(c,-38,-172,27,9,ink);
      oval(c,39,-32,37,28,cherry,black,3);oval(c,39,-32,29,21,ink);
      oval(c,36,-26,14,14,aqua,black,3);
      break;
    case 'bin':case 'tank':case 'vessel':
      drum(c,0,-1,132,137,id==='tank'?blue:id==='bin'?cherry:aqua,yellow);
      if(id==='tank'){
        pane(c,-45,-113,90,82,'#16416e');
        for(let i=0;i<9;i++)oval(c,-24+(i%3)*24,-48-Math.floor(i/3)*25,12,12,candy[i%4],black);
      }else if(id==='bin'){
        for(const x of [-35,0,35])oval(c,x,-143,17,21,x===0?yellow:aqua,black,3);
        star(c,0,-76,39,yellow);
      }else tube(c,[[0,-134],[0,-167],[62,-167]],19,cherry);
      break;
    case 'wheel':case 'roller':
      if(id==='wheel'){
        gear(c,0,-73,70,cherry,yellow);star(c,0,-73,32,aqua);
      }else{
        panel(c,-72,-161,144,158,blue);
        for(let i=0;i<4;i++)conveyor(c,-42-i*39,candy[i%4]);
      }
      break;
    case 'cart':case 'fork':
      tube(c,[[66,-21],[66,-142],[40,-142]],10,yellow);
      if(id==='fork'){
        panel(c,-70,-46,136,35,cherry);
        panel(c,12,-130,34,95,blue);panel(c,-66,-73,80,10,yellow);
      }else{
        for(let i=0;i<5;i++)oval(c,i*23-53,-119+i%2*13,23,22,candy[i%4],black);
        bevel(c,-77,-112,132,88,blue);ribbon(c,-67,-84,10);
      }
      wheelPair(c,18,-19);break;
    case 'depot':
      panel(c,-73,-130,146,127,cherry);
      shutters(c,-56,-104,112,103,blue);
      for(let i=0;i<7;i++)floor(c,-78+22*i,-145,22,23,i%2?white:yellow);
      break;
    case 'sign':
      panel(c,-11,-97,22,95,blue);
      poly(c,[[-80,-131],[18,-131],[18,-151],[78,-101],[18,-51],[18,-71],[-80,-71]],cherry,black,5);
      ribbon(c,-67,-98,9);break;
    case 'box':case 'foam':
      for(let j=0;j<(id==='box'?2:1);j++)for(let i=0;i<2;i++){
        const x=-72+72*i,y=-70-j*69;
        bevel(c,x,y,71,69,candy[i+2*j]);star(c,x+35,y+33,18,white);
      }
      break;
  }
}

function innProp(c,id){
  const velvet='#ac3550',wine='#68263d',brass='#d79545',oak='#91513d';
  switch(id){
    case 'stage':
      planks(c,-75,-152,150,152,oak,black);
      floor(c,-64,-149,128,121,'#2d1731');
      for(const d of [-1,1]){
        poly(c,[[d*68,-145],[d*11,-145],[d*50,-74],[d*27,-20],[d*68,-20]],velvet,black,4);
        line(c,[[d*41,-127],[d*55,-70],[d*49,-24]],'#ef7776',4);
        panel(c,d*56-14,-77,28,12,brass);
        floor(c,d*69-7,-162,14,161,brass);
      }
      gable(c,73,-157,44,velvet,brass);
      star(c,0,-177,15,cream);
      panel(c,-79,-165,158,27,velvet);
      ribbon(c,-72,-151,13);
      for(let i=-1;i<2;i++){
        const x=17*i,y=-99+i*13;
        line(c,[[x,-136],[x,y]],cream,2);
        poly(c,[[x,y-8],[x-6,y],[x,y+8],[x+6,y]],gold);
      }
      panel(c,-77,-28,154,26,velvet);
      planks(c,-47,-54,94,23,oak,black);
      floor(c,-32,-65,11,15,sky);floor(c,-13,-73,11,23,red);
      tube(c,[[7,-53],[21,-62],[34,-55]],4,brass);
      break;
    case 'inn':case 'hall':
      planks(c,-72,-148,144,146,id==='hall'?oak:'#dfb886',ink);
      gable(c,72,-148,48,wine,oak);
      oval(c,0,-171,12,11,cream,black,4);
      for(const x of [-48,-16,16,48])windowPane(c,x,-93,true);
      for(const x of [-48,48])windowPane(c,x,-23,false);
      panel(c,-22,-71,44,71,wine);
      oval(c,12,-27,4,5,brass,ink);
      if(id==='inn'){
        for(const x of [-62,-31,0,31,62])floor(c,x-4,-105,8,30,cream);
        panel(c,-75,-87,150,14,oak);
      }else panel(c,-72,-86,144,15,velvet);
      break;
    case 'pier':case 'cliff':
      for(let i=-1;i<=1;i++){
        const x=48*i,y=-86-Math.sin(i)*29;
        poly(c,[[x-28,0],[x-22,y+26],[x-4,y],[x+20,y+35],[x+32,0]],'#65596c',ink,4);
        line(c,[[x-25,y+35],[x-4,y+9],[x+2,-17]],steel,6);
      }
      if(id==='pier'){
        planks(c,-71,-71,142,71,oak,black);
        for(const x of [-65,65])drum(c,x,-7,31,101,rust,cream);
      }
      break;
    case 'clock':
      panel(c,-53,-161,106,158,oak);
      pane(c,-36,-102,72,82,'#5e3a32');
      rect(c,-3,-111,6,71,gold);oval(c,0,-45,15,16,brass,ink,3);
      oval(c,0,-149,63,61,wine,black,4);oval(c,0,-149,49,50,cream,brass,5);
      line(c,[[0,-188],[0,-149],[24,-139]],ink,6);
      break;
    case 'bed':
      bevel(c,-78,-146,156,111,wine);
      bevel(c,-70,-126,140,108,cream);
      for(const x of [-61,6])bevel(c,x,-123,55,43,white);
      panel(c,-78,-76,156,73,velvet);ribbon(c,-72,-63,13);
      break;
    case 'strings':case 'case':case 'cabinet':
      panel(c,-70,-151,140,149,oak);
      for(let i=-1;i<2;i++){
        const x=i*41;
        pane(c,x-18,-133,36,117,wine);
        if(id==='strings'){
          line(c,[[x,-127],[x,-40]],white,3);
          oval(c,x,-40-i*12,12,10,brass,ink,3);
        }else panel(c,x-8,-94,16,21,brass);
      }
      panel(c,-76,-158,152,18,id==='case'?velvet:oak);break;
    case 'paint':
      planks(c,-75,-81,150,80,oak,black);
      for(let i=0;i<4;i++)drum(c,-54+i*36,-77,29,34+i%2*18,candy[i],cream);
      for(const x of [-41,41])panel(c,x-28,-59,56,33,rust);
      break;
    case 'vase':
      for(let i=-2;i<=2;i++){
        line(c,[[0,-60],[i*26,-107-Math.abs(i)*16]],mint,5);
        oval(c,i*26,-107-Math.abs(i)*16,25,24,i%2?velvet:cream,black);
        oval(c,i*26,-107-Math.abs(i)*16,9,9,brass);
      }
      oval(c,0,-47,53,51,sky,black,4);
      panel(c,-43,-97,86,17,brass);
      break;
    case 'trunk':case 'luggage':
      bevel(c,-75,-93,150,90,id==='trunk'?oak:wine);
      panel(c,-77,-66,154,18,brass);
      for(const x of [-53,53])panel(c,x-6,-99,12,99,ink);
      floor(c,-11,-65,22,26,cream);oval(c,0,-54,4,5,ink);
      if(id==='luggage')tube(c,[[-20,-95],[-20,-114],[20,-114],[20,-95]],7,oak);
      break;
  }
}

const scenery={
  [PRESS]:printing,[RAIL]:rails,[TOYS]:packingLine,[SHOW]:courseProp,
  [SNOW]:kingstonProp,[YARD]:yardProp,[LAB]:funkiProp,[PLANT]:works,[HOTEL]:innProp
};
function paint(c,world,item){
  if(item.id==='pass'){
    c.scale(item.w/160,1);
    barrier(c,world,item.opened);
  }
  else{
    c.scale(item.w/160,item.h/140);
    scenery[world](c,item.id);
  }
}

// Keep the detailed static layers out of the per-frame path. The sprite
// workshop renders both states of a gate with the same base and bounds.
const galleries=new WeakMap();
function prop(c,room,item,time,{player,reducedMotion=false}={}){
  const u=room.universe,base=item.y+item.h/2,t=reducedMotion?0:time;
  c.save();
  c.translate(item.x,base+FOOT);
  if(player&&player.y<base&&player.y>base-286&&Math.abs(player.x-item.x)<item.w/2+17)c.globalAlpha*=.38;
  let cache=galleries.get(c);
  if(!cache){cache=new Map();galleries.set(c,cache);}
  const key=u+'/'+item.id+(item.opened?'/open':'');
  let buffer=cache.get(key);
  if(!buffer&&c.canvas?.ownerDocument){
    buffer=c.canvas.ownerDocument.createElement('canvas');
    buffer.width=Math.ceil(Math.max(160,item.w)/2)+60;
    buffer.height=169;
    const brush=buffer.getContext('2d');
    brush.scale(.5,.5);brush.translate(buffer.width,310);
    paint(brush,u,item);cache.set(key,buffer);
  }
  if(buffer){
    c.imageSmoothingEnabled=false;
    c.drawImage(buffer,-buffer.width,-310,2*buffer.width,338);
  }else paint(c,u,item);
  if(u===RAIL&&item.id==='engine'){
    glow(c,-119,-83,48+6*Math.cos(3*t),'#ffdf8074');
    for(let i=0;i<5;i++){
      const n=(t*25+i*21)%105;
      oval(c,-89-n*.3,-188-n*1.03,7+n*.18,6+n*.16,'#e1e4ce40');
    }
  }else if(u===SNOW&&item.id==='cinema'){
    for(let i=-5;i<=5;i++)glow(c,19*i,-85,14+7*Math.cos(i+t*4),'#ffffc8bf');
  }else if(u===SHOW&&item.id==='hoop'){
    glow(c,0,-128+9*Math.sin(t*4),50,'#55eada4f');
  }else if(u===LAB&&item.id==='glass'){
    rect(c,-68,-91+Math.sin(2*t)*31,136,3,'#9bfff4aa');
  }else if(u===TOYS&&item.id==='belt'){
    glow(c,0,-162,39+7*Math.sin(t*3),'#ffdf7867');
  }else if(u===PLANT&&item.id==='line'){
    glow(c,62*Math.round(Math.sin(2*t)),-79,24,'#f4fcff86');
  }else if(u===HOTEL&&item.id==='stage'){
    glow(c,0,-106,50+9*Math.sin(2*t),'#ffc5505a');
  }
  c.restore();
}

function air(c,room,layout,time,{reducedMotion=false}={}){
  const u=room.universe,t=reducedMotion?0:time;
  c.save();c.translate(0,FOOT);
  if(u===RAIL){
    for(let i=0;i<121;i++){
      const x=41+(i*479+1871-(t*104)%1820)%1820,y=44+(i*217+327*t)%1020;
      line(c,[[x,y],[x-8,y+18]],'#e9fbff56',2);
    }
  }else if(u===YARD||u===SNOW||u===TOYS){
    for(let i=0;i<(u===SNOW?145:55);i++){
      const x=22+(i*393+t*33+12*Math.sin(t+i))%1810,y=57+(i*223+t*61)%981;
      if(u===SNOW)oval(c,x,y,1+i%3,1+i%3,'#ffffffcd');
      else at(c,x,y,()=>{
        c.rotate(t+i);
        if(u===TOYS)rect(c,-5,-3,10,6,candy[i%4]+'ba');
        else poly(c,[[-7,0],[-2,-5],[7,0],[1,4]],'#fbe599bb',null);
      });
    }
  }else if(u===SHOW){
    for(let i=0;i<5;i++){
      const x=170+i*378,y=360+48*Math.cos(t+i),beam=x+130*Math.sin(i+1.25*t);
      poly(c,[[x,y],[beam+90,y+482],[beam-90,y+482]],i%2?'#ff8aee17':'#91ffff19',null);
      oval(c,beam,y+482,90,36,'#dbedff13');
    }
  }else if(u===LAB){
    for(let i=0;i<9;i++){
      const y=76+i*110,x=67+(i*351+t*81)%1660;
      rect(c,x,y,102,2,'#acffff88');rect(c,x+76,y+7,26,2,white);
    }
  }else if(u===PRESS){
    for(let i=0;i<31;i++){
      const x=64+(i*207)%1672,y=63+(i*147)%925,r=(t*23+i*7)%29;
      oval(c,x,y,r+2,.36*r+2,null,'#26182683',2);
      oval(c,x,y,5,3,'#271a1fbe');
    }
  }else{
    for(let i=0;i<54;i++){
      const x=36+(i*277+t*21)%1760,y=31+(i*597+1033-(t*35)%1033)%1033;
      glow(c,x,y,10+i%6,u===HOTEL?'#ffeb9c83':candy[i%4]+'94');
      rect(c,x-1,y-1,3,3,cream);
    }
  }
  c.restore();
}

function centre(plan,brief,sprites){
  return {plan,ground,prop,air,sprites,brief};
}


export default {
  [PRESS]:centre(studio,
    'Dessiner un atelier sépia sur planches clouées. Le chemin en pointe de plume part de la presse à l’est du pupitre et descend vers le séchoir en suivant les taches du tirage. Remonter le long des cuves puis couper entre les rames de papier par la vanne orientale.',{
      projector:'Projecteur sur caisson. Deux bobines à huit rayons, objectif évasé à droite et grille de ventilation brune. Découper quatre cases noires dans le socle.',
      desk:'Table de calque. Bois blond sur deux pieds massifs, feuille de dessin de biais avec tracé ovale, mine sombre et lampe articulée au-dessus du papier.',
      supply:'Arrivée d’encre. Tonneau haut à deux cercles bruns et coude de laiton plongé dans le liquide noir. Faire déborder trois filets poisseux.',
      press:'Presse à encre. Deux roues latérales en cuivre, vérin vertical, plaque marquée d’une goutte noire et tampon levé au-dessus de la feuille ivoire. Souligner les fuites sous la traverse.',
      valve:'Commande de pression. Grande roue brune à huit rayons au premier plan sur un réservoir blond enfermé dans un tuyau en U inversé.',
      paper:'Stock de papier. Huit rames ivoire mal alignées, tranches ocres visibles et petit trait de mine sur le dessus.',
      pass:'Écluse des tirages. Deux montants de bois brun avec feux de position. Fermer par trois lattes, un renfort oblique et une serrure de laiton, lever les bras jaune paille à l’ouverture.',
      vat:'Cuve de rebut. Cylindre court à ouverture noire, coulures sur le bois brun et deux étiquettes crème séparées par une bande nue.',
      pencils:'Pot à crayons. Récipient large presque noir, vignette claire et éventail de huit crayons taillés à corps bruns et jaunes.',
      film:'Bobine sur son support. Huit rayons, petit noyau crème et ruban de film posé sur un casier horizontal aux perforations pâles.',
      inkwell:'Encrier. Pot noir verni à rebord de noyer portant une étiquette à tache ronde. Faire dépasser un seul crayon très incliné vers la droite.',
      sheets:'Dernières épreuves. Quatre feuilles épaisses au ton paille et une grande flaque noire aux reflets grattés sur la droite du paquet.',
      stool:'Tabouret du dessinateur. Deux pieds reliés par trois lattes de renfort et large assise ovale brun miel usée en anneau.',
      gauge:'Manomètre de sortie. Socle cylindrique et tuyau de retour à angle droit. Cadran clair à sept crans avec aiguille noire oblique.'
    }),
  [RAIL]:centre(island,
    'Paver la boucle forestière d’un ballast brun entre des pins détrempés. Les deux embranchements obliques se rejoignent sur le disque de commande face à la locomotive. Côté ouest, relier la cabine au bois par une barrière et ménager une seconde route près des grumes.',{
      pines:'Bosquet de la crête. Trois sapins aux étages découpés en triangle, troncs courts et flancs vert mousse éclairés à gauche. Arbre le plus haut sur la droite.',
      pass:'Barrière d’aiguillage. Potelets orange oxydé boulonnés sur un socle sombre, feux au sommet et traverse à hachures jaunes qui se redresse sur les côtés.',
      box:'Cabine du poste. Planches horizontales ocre, quatre vitres croisillonnées éclairées, porte couleur rouille et pignon rouge bordé de fer noir.',
      tower:'Château d’eau. Cuve cerclée rouge terre sur quatre étais croisés. Toit en tôle conique très sombre et bec de service coudé vers la droite.',
      engine:'Locomotive de service. Profil tourné à gauche avec phare crème, chasse-pierres incliné, chaudière ardoise cerclée de rouille et cabine orange à double vitre. Relier quatre roues par une bielle claire.',
      tender:'Tender à charbon. Wagon trapézoïdal haut rempli de blocs d’anthracite, lèvre orange et trois renforts verticaux sur la caisse sombre.',
      adit:'Entrée de galerie. Faille noire creusée dans une paroi grise à pics étagés, deux poutres épaisses, linteau boulonné et unique lanterne jaune suspendue.',
      rock:'Éboulis du tunnel. Quatre lames de schiste courtes et contiguës, faces d’ombre bleutées et cassures claires qui montent vers la droite.',
      pile:'Tas de rondins. Cinq tronçons horizontaux empilés sur deux niveaux, écorce rouge et cœur jaune à trois anneaux concentriques.',
      shed:'Hangar de voie. Bardage miel, toit plat en acier et large porte à lames métalliques horizontales descendue au ras du sol.',
      cable:'Touret de chantier. Flasque gris à moyeu laiton avec quatre couronnes de câble de cuivre et court brin libre traînant à droite.',
      slag:'Benne de scories. Caisse anthracite sur roues courtes, rebord et trois traverses d’acier pâle avec chargement irrégulier dépassant du haut.',
      car:'Wagon vide. Benne ouverte rouge brique à trois montants gris et haut bord anthracite. Dégager l’espace au-dessus de la caisse.',
      semaphore:'Signal en bout de voie. Fût argenté sur large semelle. Deux lentilles épaisses, la rouge allumée au-dessus de la verte, sur une plaque à coins coupés.'
    }),
  [TOYS]:centre(packing,
    'Tracer au cordeau les tapis sur un carrelage bleu fané. Le tapis des cartons remonte puis redescend en créneaux au nord de la chaîne. En face des codes de lot, la pince et l’extracteur encadrent la sortie des boîtes. Un volet de contrôle coupe le raccourci de droite.',{
      shelf:'Rayonnage haut. Deux niveaux en acier bleu, quatre boîtes par étage, bord jaune autour de chaque fenêtre de plastique aux reflets diagonaux.',
      crane:'Pince de tri. Portique rouge à poutre bleue et vérin d’acier central. Dessiner deux mâchoires orangées ouvertes vers le sol avec rotule rouge.',
      belt:'Convoyeur de poupées. Tunnel à rideau bleu nuit entre deux montants chromés et bandeau à cinq étoiles jaunes. Trois emballages vitrés vides dressés sur sept galets bleus et crème.',
      pass:'Contrôle de lot. Montants rouges sur pieds bleu sombre avec gros rivets. Traverse noire rayée de jaune, basculée en deux bras verticaux une fois le feu vert acquis.',
      duct:'Extraction des fumées. Large conduit gris à coude ouvert sur la droite et boîtier orange à grille noire juste au-dessus du sol.',
      pallet:'Palette de départ. Trois boîtes jaunes sous film à étoiles claires et lignes rouges, sur une palette très basse de bois orangé.',
      locker:'Vestiaire. Trois casiers en tôle rouge encastrés dans un cadre bleu. Insérer des ouïes orange hautes et une poignée grise par porte.',
      wrap:'Rouleaux de film. Paire de grands cylindres en matière argentée translucide, cercles blancs et mandrins orange vus en plongée.',
      row:'Stock de proximité. Deux rangées serrées de quatre petits emballages à encadrement jaune, étagère bleu foncé large et basse.',
      trolley:'Chariot du préparateur. Plateau à lattes de bois avec deux roulettes sombres et timon coudé bleu à gauche. Aligner trois cartons à fenêtre.',
      carton:'Carton témoin. Une seule grande boîte debout sur une palette étroite. Hublot rectangulaire vide, étoile crème sur un angle, trois points bleus en dessous.',
      lid:'Couvercle égaré. Boîte basse jaune à reflets crème sur un lit de bois, unique étoile rouge au centre de la face avant.',
      tape:'Ruban adhésif. Deux rouleaux courts de couleur miel, tranches ivoire et âmes en carton brun. Conserver un reflet vertical côté gauche.',
      boots:'Chaussures de poupée. Paire de petites bottines rouges tournées vers la gauche avec semelle blanche épaisse et trois lacets horizontaux.'
    }),
  [SHOW]:centre(studioShow,
    'Monter un plateau de parkour à dalles mauves avec des lignes de fuite turquoise. Le parcours du haut alterne pointes et creux. Les pistes de rebond au sud dessinent des losanges sous la cible triple. Entre les gradins mousse, les relais commandent la trappe côté public.',{
      stand:'Gradins des étoiles. Quatre bancs de mousse emboîtés, base menthe puis rose, jaune et violette. Trois étoiles jaunes dépassent au-dessus du dernier rang.',
      tube:'Tunnel souple. Gros tube bleu coudé en S, reflet large couleur crème et anneau rose à lèvre menthe autour de l’ouverture noire du haut.',
      spring:'Tremplin haut. Deux gros ressorts en zigzag bleu lagon, plateau ovale rose à cercle jaune et toile noire frappée d’une étoile.',
      hoop:'Cible de rebond. Grand anneau rose au liseré jaune et collerette menthe sur deux colonnes rembourrées violettes. Trois chevrons lumineux montant au centre et cinq étoiles sur le socle.',
      wall:'Mur de franchissement. Cinq matelas de couleur en gradins, larges lisérés clairs et quatre prises violettes en quinconce sur la face avant.',
      pit:'Bac à mousse. Une vingtaine de cubes roses, verts, violets et jaunes inclinés sur un tapis noir, derrière un large boudin de protection rose.',
      lights:'Batterie de projecteurs. Trépied métallique et panneau noir à six grandes lampes circulaires alternant turquoise, rose et jaune sur deux rangs.',
      pads:'Plots mous. Trois cylindres à cercles brillants bleu lagon, le poteau violet du centre plus haut que les deux latéraux rose et jaune.',
      post:'Slalom vertical. Trois poteaux étroits de même hauteur en mousse rose, violette et jaune avec cercles vert pâle et sommet en creux.',
      cam:'Caméra du plateau. Trépied ouvert gris, corps violet, voyant rouge sur la tête et objectif conique armé de métal à lentille bleue vers la droite.',
      stairs:'Escalier du public. Quatre matelas larges de taille décroissante avec points de capitonnage sombres et arêtes lumineuses arrondies.',
      pass:'Barrière de fin d’épreuve. Deux plots roses coiffés de feux, barre transversale bleu nuit à obliques jaune citron. Déployer deux tiges verticales pour la position libre.',
      steps:'Marches latérales. Pile étroite de quatre coussins épais à coins coupés, mousse menthe à la base et sommet violet, couture claire.',
      tramp:'Trampoline en contrebas. Plateau ovale bleu sur deux forts ressorts couleur menthe. Étoile turquoise sur la toile noire au liseré citron.',
      wheel:'Roue de l’épreuve. Grande roue rose sanglé de noir à huit rayons et moyeu turquoise, bords intérieurs rehaussés de jaune clair.'
    }),
  [SNOW]:centre(kingston,
    'Organiser la place enneigée de Kingston Falls autour du terre-plein octogonal et de ses passages piétons face au cinéma. Une piste d’empreintes traverse les îlots. À l’est du guichet, ouvrir le passage entre les deux couronnes. Les rues basses regagnent les vitrines par les bancs et le taxi.',{
      tavern:'Taverne. Brique orange sous un pignon rouge couvert de neige. Étage éclairé, auvent rayé, porte verte entre deux fenêtres à croisillons.',
      shop:'Boutique du centre. Brique vert sapin, cinq fenêtres dorées et porte sous un store blanc et bordeaux à petites ampoules de fête. Neige sur les corniches.',
      tree:'Sapin de Noël. Trois niveaux de branches vertes enneigées, boules rouges, bleues et dorées en spirale et grande étoile jaune au sommet.',
      cinema:'Cinéma de quartier. Haut fronton en escalier à étoile dorée et marquise rouge constellée d’ampoules. Bobine entre quatre étoiles sur le panneau ivoire, corniche enneigée et portes vitrées jumelles.',
      tickets:'Guichet. Kiosque de brique bordeaux à grande baie ambre sous un store de toile à rayures et trois petites fenêtres. Toit plat blanc de neige.',
      bank:'Banque. Quatre pilastres gris clair sur la brique bleutée. Pignon triangulaire vert sombre orné d’un médaillon ivoire et coiffé de neige.',
      books:'Librairie. Maison étroite en brique prune à toit rouge et neige sur la pente. Vitrines chaudes, porte verte et auvent rouge et blanc.',
      taxi:'Taxi. Berline jaune vue de face, pavillon enneigé et large pare-brise bleu. Deux phares ivoire au-dessus du pare-chocs chromé.',
      post:'Lampadaire de fête. Montant vert, lanterne crème rectangulaire et grande couronne de pin sur laquelle alternent baies rouges et ornements dorés.',
      pass:'Barrière de Noël. Portillon de planches rouges à verrou d’or et renfort en diagonale. Deux montants à feux de signalisation avec bras dorés relevés au passage.',
      wreath:'Borne de fête. Étroit potelet vert ceint d’une couronne d’hiver allongée aux baies rouge vif et or. Laisser le sommet sans lanterne.',
      bench:'Banc de place. Lattes brun rouge sur deux pieds bordeaux, épaisse couche de neige sur le siège et l’arête du dossier.',
      fir:'Sapin du square. Conifère sans ornement de taille modeste, trois collerettes vertes à pointes couvertes de neige et tronc court.',
      sled:'Luge de Noël. Lattes claires sur patin continu rouge recourbé à droite. Petite plaque de neige étalée sur la partie basse.',
      car:'Voiture de riverain. Carrosserie bordeaux à large vitrage, phares rectangulaires chauds et fine lame de neige blanche sur le toit.'
    }),

  [YARD]:centre(neighbour,
    'Étendre la maison des Peterson en annexes obliques sur une pelouse en bandes. Le couloir de planches descend en marches depuis la porte barricadée, se plie devant le jardin puis rejoint le trottoir. Un passage latéral traverse la clôture à gauche de la boîte aux lettres.',{
      oak:'Arbre du jardin. Trois grosses masses de feuilles vertes sur un tronc coudé, corde et pneu noir suspendus à gauche.',
      loft:'Grenier. Haut pignon bleu légèrement incliné, toit rouge brique, deux petites fenêtres éclairées, planches clouées en travers de la façade.',
      lean:'Annexe penchée. Bardage orange à liserés clairs, pignon tirant à droite, lucarne ronde et deux planches croisées.',
      house:'Maison des Peterson. Façade bleue à porte condamnée sous deux étages décalés vert et orange. Serrure rouge, cheminée carrée à droite et caméra fixée sur un bras noir.',
      window:'Soupirail. Annexe basse bleue à pignon rouge. Barrer toute la partie inférieure de lattes obliques et de quatre barreaux verticaux noirs.',
      garage:'Garage. Pignon à bardage orangé avec œil-de-bœuf noir, grand rideau gris à lames métalliques et arête de toit rouge.',
      mill:'Moulin de jardin. Quatre pales ivoire à traits rouges et moyeu écarlate sur un mât de bois avec caisse au pied.',
      greenhouse:'Serre. Pignon vert à lucarne ronde, façade percée de trois grandes vitres vert bouteille aux reflets obliques.',
      fence:'Clôture. Cinq piquets blancs se terminant en pointe sur deux traverses claires appliquées derrière les lattes.',
      pass:'Portillon du jardin. Lattes bleues avec renfort oblique jaune et serrure carrée. Bras levés entre les deux feux verts après ouverture.',
      mail:'Boîte aux lettres. Petit caisson bleu arrondi sur pied brun, ouverture sombre à gauche et fanion rouge bien levé.',
      car:'Voiture du voisin. Compacte orange vue de face, grand pare-brise bleu ardoise, grille noire et deux phares carrés pâles.',
      ladder:'Échelle du grenier. Longs montants orange et barreaux métalliques gris, couchés en diagonale vers le coin supérieur droit.',
      lawn:'Tondeuse. Carter rouge sur petites roues noires, moteur sombre décentré, guidon chromé qui remonte vers la droite.',
      trash:'Poubelles. Deux bidons gris à reflets argentés, cercles bleu nuit et bords supérieurs en ellipse vus en légère plongée.',
      hedge:'Haie. Quatre arbustes ovales vert sombre aux reflets vert pomme dans une longue jardinière en planches rousses.'
    }),
  [LAB]:centre(funki,
    'Disposer les postes de Funki sur un carrelage froid. Les chemins de mesure convergent vers la mire circulaire de la vitrine de Gemma, au fond de la salle vitrée. Tracer un éventail de capteurs puis croiser les accès de sortie entre le canapé et le micro. Isoler la console par le sas ouest.',{
      cabinet:'Armoire. Cinq tiroirs blancs à poignées encastrées et témoins cyan dans une coque haute bleu nuit à coins coupés.',
      desk:'Console. Écran à courbe turquoise sur un support métallique avec clavier de trois rangées de touches blanches au premier plan.',
      pass:'Sas optique. Bornes bleu nuit à feux de contrôle, balise cyan et traverse hachurée vert d’eau. Les deux parties s’alignent verticalement en position ouverte.',
      glass:'Vitrine de Gemma. Caisson blanc aux angles coupés, verre fumé et deux barres lumineuses cyan. Sur la base elliptique vide, deux supports fins font face à une caméra centrale de calibration.',
      arm:'Poste de montage. Deux bras robotisés disposés en miroir, carters blancs et articulations cyan. Griffes noires au-dessus du pupitre bas.',
      chair:'Fauteuil de test. Dossier haut turquoise, appui-tête bleu sombre détaché et deux larges accoudoirs blanc glacé.',
      screen:'Moniteur. Écran sombre à facettes vitrées, pied central et ligne brisée bleu lagon sur la dalle. Pied sur socle biseauté.',
      pod:'Capteur latéral. Dôme turquoise sur socle cylindrique à deux anneaux. Objectif bleu de grande taille et reflet blanc sur la gauche.',
      crate:'Caisse de retour. Coffret rigide gris bleuté sombre sous deux sangles blanches avec voyant rectangulaire menthe au centre.',
      optic:'Lecteur optique. Grande lentille profonde dans un boîtier rond bleu nuit, bague turquoise, éclat blanc et pied cylindrique.',
      sofa:'Banquette. Dossier double bleu pétrole sous un encadrement nuit, assise et accoudoirs bas de polymère blanc.',
      mic:'Microphone. Bras mobile coudé depuis la gauche et micro noir suspendu avec grille argentée. Barre de cinq témoins cyan sur le socle.',
      rail:'Rangement des pièces. Meuble métallique bas et large à cinq rangs de tiroirs argentés, boutons lumineux alignés à gauche.'
    }),
  [PLANT]:centre(toyWorks,
    'Poser une ligne d’assemblage ludique au milieu de dalles de couleur usées. Les tapis de retour bifurquent au sud de la machine, forment une boucle étoilée puis remontent vers le toboggan. La barrière de convoyage est entre la sortie jaune et les rouleaux du quai.',{
      bin:'Trémie. Grand cylindre rouge à cerclage jaune et étoile frontale. Trois balles dépassent du haut, turquoise, jaune et turquoise.',
      wheel:'Volant de commande. Grande roue rouge à huit rayons sur fond sombre avec étoile turquoise incrustée sur le moyeu.',
      tank:'Réservoir de billes. Fût bleu à anneaux citron, fenêtre vitrée sur neuf sphères de couleurs vives serrées sur trois rangs.',
      line:'Ligne Make-a-Friend. Deux tuyaux bleu et rouge entrelacés au-dessus d’une machine jaune. Trois hublots verticaux et une étoile au fronton. À la base, sept rouleaux devant la bouche de sortie.',
      chute:'Toboggan de pièces. Large tube jaune à coude oblique sur un appui bleu. Deux ouvertures à col rouge et une bille turquoise à la sortie basse.',
      pass:'Barrière de convoyage. Deux montants rouges sous des feux ronds. Bande noire à rayures obliques turquoise qui se range sur les côtés au déverrouillage.',
      roller:'Élévateur. Quatre tapis étagés dans une armature bleue. Galets métalliques sur les traverses rouge, jaune, bleue et turquoise.',
      cart:'Bac à roulettes. Cuve bleue soulignée de rivets jaunes chargée de cinq grosses boules. Timon jaune courbé à droite.',
      sign:'Panneau de direction. Large flèche rouge tournée vers la droite, rangée horizontale de neuf petites ampoules et poteau bleu.',
      box:'Blocs empilés. Quatre cubes à coins arrondis, rouge, jaune, bleu et turquoise. Étoile ivoire au centre de chaque face.',
      fork:'Chariot élévateur. Base rouge sur roues, vérin bleu à droite et fourche jaune déployée vers la gauche sous un guidon coudé.',
      foam:'Paire de plots. Deux cubes mous rouge et jaune côte à côte, coins biseautés et étoile blanc crème sur le devant.',
      depot:'Dépôt des jouets. Petit hangar rouge à volet roulant bleu fermé et à store rayé de jaune et de blanc.',
      vessel:'Cuve de rebut. Réservoir cylindrique turquoise avec deux cercles jaunes. Gros tuyau supérieur rouge coudé vers la droite.'
    }),
  [HOTEL]:centre(bodega,
    'Dresser à Bodega Bay deux ailes d’hôtel en bois entre le ponton et les rochers. Le tapis rouge décrit les fils croisés de l’atelier de Toulon. Suivre la rosace jusqu’au théâtre miniature puis longer les vitrines pour emprunter la porte de service qui débouche vers les malles.',{
      pier:'Ponton. Plateforme à planches horizontales entre deux bittes d’amarrage cerclées de blanc. Trois pointes de roche émergent à l’arrière.',
      hall:'Hall de l’hôtel. Façade de bois sombre à six fenêtres et porte bordeaux, bandeau rouge et pignon triangulaire à lucarne ronde.',
      clock:'Horloge de vestibule. Boîtier en noyer, grand cadran ivoire à double bordure rouge et or. Un pendule de laiton descend dans la partie vitrée.',
      stage:'Atelier de Toulon. Petit théâtre de bois à fronton étoilé et rang d’ampoules. Tentures écarlates nouées de part et d’autre de trois fils avec poids dorés, pots et outils sur l’établi.',
      inn:'Aile des chambres. Maison en bois clair à étage, toit de vin et médaillon ivoire. Balcon à montants clairs entre quatre fenêtres hautes et le porche.',
      bed:'Lit de la chambre. Tête de lit sombre capitonnée, deux oreillers ivoire sous une courtepointe rouge à boutons de laiton.',
      cliff:'Falaises de la baie. Trois pics de schiste violet aux reflets gris, le dernier plus élevé à droite. Souligner les arêtes d’une strie argentée.',
      trunk:'Malle de voyage. Coffre en bois arrondi à deux sangles sombres. Large ferrure dorée traversée par une serrure carrée couleur crème.',
      strings:'Vitrine des fils. Cabinet brun à trois vitres hautes et étroites. Trois poids dorés pendent à des fils blancs de longueurs différentes.',
      pass:'Porte de service. Planches couleur de vin, écharpe diagonale dorée et grosse serrure carrée entre deux potelets. En position ouverte, les bras remontent contre les feux.',
      case:'Écrin vertical. Meuble très étroit à corniche de velours rouge et vitres sombres sous trois petits fermoirs de laiton.',
      cabinet:'Vaisselier du couloir. Large armoire en bois roux à trois hautes vitres teintées de bordeaux et trois poignées dorées.',
      paint:'Table de peinture. Plateau et deux tiroirs en noyer. Quatre petits pots de peinture émaillés en couleurs vives et bordés de crème.',
      luggage:'Valise. Coffre de cuir bordeaux, poignée cintrée, deux sangles verticales noires et bande horizontale de métal doré avec serrure crème.',
      vase:'Vase de réception. Panse bleu clair au col de laiton, cinq grosses fleurs bordeaux et ivoire à cœurs dorés au bout de tiges en éventail.'
    })
};
