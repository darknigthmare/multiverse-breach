import { TAU, ink, cream, gold, rect, line, poly, oval, glow, at, floor } from './mosaicFacadeBrushes.js';
import { path, block, run, site } from './mosaicStreetPlans.js';
import { STREET_ROUTES } from './mosaicStreetRoutes.js';
import { MOSAIC_PERSON_FOOT_OFFSET as FOOT } from './mosaicCityRuntime.js';
import { drawBiomeGround } from './mosaicBiomeGround.js';

const refinery='Mad Max', convoy='Mad Max: Fury Road', town='Tremors', capitol='Mars Attacks';
const ferry='War of the Worlds', landing='Starship Troopers', bunker='Planete Hurlante', mine='Red Faction';
const gate=(x,y,w=98)=>block('pass','gate',x,y,w,42);
const mass=(id,x,y,w,h)=>block(id,'tower',x,y,w,h);
const hut=(id,x,y,w,h)=>block(id,'kiosk',x,y,w,h);
const cargo=(id,x,y,w,h)=>block(id,'stacks',x,y,w,h);
const rock=(id,x,y,w,h)=>block(id,'plinth',x,y,w,h);
const course=(world,points,...stops)=>run(...STREET_ROUTES[world].slice(3),...stops.map(i=>points[i]));

// Tank farm. A delivery can take the long road behind the tanker or
// cut directly through the western checkpoint after the two relays.
function distillery() {
  const rim=[[180,245],[250,175],[521,175],[603,257],[785,257],[872,170],[1198,170],[1268,240],[1412,240],[1518,134],[1629,134],[1740,245]];
  return {
    landmarks:[
      mass('derrick',216,413,136,157),cargo('tires',477,410,154,158),
      mass('oil',801,432,286,154),mass('column',1109,414,159,197),
      hut('office',1421,419,137,159),mass('vent',1650,412,116,165),
      cargo('flank',209,644,147,105),gate(344,645),cargo('cans',436,645,80,113),
      cargo('cart',1641,666,118,166),rock('tar',706,122,116,79),
      cargo('chassis',293,918,158,130),hut('bay',631,918,134,124),
      cargo('pile',1108,918,188,121),mass('cistern',1395,911,166,107)
    ],
    sites:[site('A',180,245,'Pompe de secours','Emergency pump'),site('B',1740,812,'Pesée des citernes','Tanker scales')],
    flow:course(refinery,rim,1,3,5,7,9),
    paths:[
      path('contour',69,...rim),
      path('supply',88,[180,245],[68,357],[68,785],[177,894],[177,1040],[1740,1040],[1740,245]),
      path('derrick',57,[250,175],[345,270],[345,538],[68,538]),
      path('pipe',63,[603,257],[603,538],[345,538],[344,743]),
      path('saddle',49,[872,170],[988,286],[988,564]),
      path('distill',64,[1268,240],[1268,558],[988,564],[863,572],[603,538]),
      path('shed',56,[1518,134],[1542,249],[1542,558],[1268,558]),
      path('pump',61,[1542,558],[1740,558]),
      path('main',95,[68,785],[193,743],[344,743],[484,743],[567,802],[814,802],[1090,742],[1423,742],[1493,812],[1740,812]),
      path('turn',60,[484,743],[552,675],[552,589],[603,538]),
      path('paint',55,[863,572],[939,648],[939,748],[814,802],[814,1040]),
      path('gas',59,[1268,558],[1180,646],[1180,742],[1252,814],[1252,1040]),
      path('loop',58,[1542,558],[1542,812],[1542,1040]),
      path('trail',62,[484,743],[484,1040]),
      path('fork',54,[939,748],[1090,742])
    ]
  };
}

// A wind-cut fork. Three wheel tracks braid at the nose of the rig.
function warRoad() {
  const trail=[[180,245],[331,224],[494,84],[704,115],[814,216],[956,257],[1081,237],[1231,98],[1392,147],[1559,263],[1740,245]];
  return {
    landmarks:[
      rock('spire',237,396,158,140),rock('bluff',473,433,143,163),
      cargo('rig',830,434,415,152),mass('poles',1201,444,118,155),
      rock('mesa',1425,405,141,175),rock('ribs',1650,430,121,133),
      rock('salt',204,608,192,109),rock('pool',370,658,116,78),
      cargo('minecart',1448,645,68,85),gate(1544,672,102),rock('hoodoo',1654,673,106,108),
      cargo('wheel',318,900,165,91),rock('scree',583,917,171,101),
      rock('fin',1146,935,103,114),cargo('buggy',1434,914,186,96)
    ],
    sites:[site('A',494,84,'Vigie des salines','Salt pan lookout'),site('B',1740,1040,'Convoi de queue','Convoy tail')],
    flow:course(convoy,trail,1,3,5,7,9),
    paths:[
      path('wind',72,...trail),
      path('descent',61,[180,245],[72,353],[74,676],[147,749],[147,1040],[1740,1040],[1740,812]),
      path('rim',79,[1740,245],[1826,331],[1826,734],[1740,812]),
      path('sling',50,[331,224],[359,339],[359,538],[454,601],[495,706]),
      path('confluence',84,[74,502],[359,538],[587,555],[698,637],[767,726],[834,768],[988,788],[1178,735],[1311,591],[1398,542],[1756,542],[1826,461]),
      path('spout',66,[704,115],[583,236],[587,555]),
      path('rig',67,[1081,237],[1094,391],[1094,543],[992,594],[834,768]),
      path('hood',50,[1094,543],[1311,591],[1311,266],[1392,147]),
      path('funnel',62,[1559,263],[1544,328],[1544,804],[1426,784],[1311,591]),
      path('flats',69,[147,749],[242,781],[495,706],[698,637]),
      path('veer',58,[495,706],[446,859],[446,1040]),
      path('storm',92,[495,706],[616,777],[834,768],[834,1040]),
      path('ravine',74,[988,788],[1132,837],[1426,784],[1544,804],[1740,812]),
      path('hitch',58,[988,788],[1047,915],[1047,1040]),
      path('out',61,[1426,784],[1269,875],[1269,1040])
    ]
  };
}

// Perfection's main street jogs round the hardware shop. Fence openings
// align with the back porches rather than the road's centre markings.
function perfection(){
  const roofs=[[180,245],[278,245],[278,139],[541,139],[541,220],[811,220],[866,165],[1104,165],[1104,266],[1341,266],[1438,169],[1611,169],[1740,245]];
  return {
    landmarks:[
      hut('trailer',196,433,143,121),mass('tower',453,422,146,153),
      hut('shop',771,432,281,164),hut('shed',1115,429,216,149),
      cargo('mill',1438,431,119,154),rock('boulder',1669,406,110,184),
      cargo('truck',241,636,179,93),rock('mound',1638,660,132,132),
      rock('hole',671,108,151,87),mass('sign',300,923,78,123),
      cargo('hay',452,924,115,98),gate(585,922,122),rock('tank',686,922,69,101),
      hut('pump',1112,925,196,115),rock('cactus',1497,925,89,101)
    ],
    sites:[site('A',278,139,'Toit du réservoir','Water tower roof'),site('B',1740,812,'Route de Bixby','Bixby road')],
    flow:course(town,roofs,2,4,6,8,10),
    paths:[
      path('roofs',58,...roofs),
      path('limits',62,[180,245],[91,334],[91,812],[187,908],[187,1040],[1740,1040],[1740,245]),
      path('back',54,[278,245],[331,298],[331,556],[91,556]),
      path('trailer',57,[541,220],[583,262],[583,556],[331,556]),
      path('shop',54,[866,165],[962,261],[962,556],[583,556]),
      path('store',62,[1341,266],[1328,333],[1328,556],[962,556]),
      path('fence',55,[1611,169],[1550,271],[1550,556],[1328,556]),
      path('shaft',51,[1550,556],[1740,556]),
      path('blacktop',99,[91,812],[243,759],[644,759],[753,812],[1183,812],[1275,752],[1503,752],[1563,812],[1740,812]),
      path('wire',64,[375,556],[375,759],[585,759],[585,1040]),
      path('terrace',61,[644,759],[693,710],[693,556]),
      path('ramp',74,[753,812],[824,741],[962,741],[962,556]),
      path('sand',55,[753,812],[788,865],[788,1040]),
      path('wash',60,[1183,812],[1268,897],[1268,1040]),
      path('runner',58,[1328,556],[1275,752]),
      path('track',55,[1563,812],[1618,867],[1618,1040])
    ]
  };
}

function rotunda(){
  const mall=[[180,245],[351,121],[516,121],[623,228],[775,228],[881,122],[1041,122],[1147,228],[1295,228],[1402,121],[1571,121],[1740,245]];
  return {
    landmarks:[
      mass('obelisk',201,403,99,168),hut('wing',521,418,166,163),
      mass('dome',950,433,375,164),hut('senate',1405,426,149,149),
      mass('saucer',1649,432,119,140),rock('pond',332,412,111,118),
      mass('lamp',247,642,95,98),rock('blast',1638,645,134,116),
      rock('canopy',446,620,64,43),gate(356,643,100),
      rock('statue',301,925,134,108),mass('flag',617,937,81,123),
      hut('band',1119,920,149,125),rock('disc',1444,916,174,108)
    ],
    sites:[site('A',180,245,'Bassin du Capitole','Capitol pool'),site('B',1740,812,'Comité d’accueil','Welcoming committee')],
    flow:course(capitol,mall,1,3,5,7,9),
    paths:[
      path('mall',76,...mall),
      path('garden',64,[180,245],[80,345],[80,809],[180,909],[180,1040],[1740,1040],[1740,245]),
      path('left',63,[351,121],[414,250],[414,552],[80,552]),
      path('west',79,[623,228],[685,290],[685,544],[414,552]),
      path('east',79,[1295,228],[1223,300],[1223,544],[685,544]),
      path('right',63,[1571,121],[1542,250],[1542,552],[1223,544]),
      path('fountain',63,[1542,552],[1740,552]),
      path('radial',62,[80,809],[356,741],[685,544],[951,810],[1223,544],[1542,784],[1740,812]),
      path('avenue',88,[951,544],[951,1040]),
      path('aisle',68,[356,552],[356,741],[456,841],[456,1040]),
      path('lower',62,[356,741],[586,810],[951,810],[1325,810],[1542,784]),
      path('souvenir',59,[685,544],[586,810],[759,876],[759,1040]),
      path('plaza',56,[1223,544],[1325,810],[1325,1040]),
      path('delivery',61,[1542,784],[1624,866],[1624,1040])
    ]
  };
}

// The passenger quay occupies a shelf below a broken line of moorings.
// Boardwalks converge on the two lanes that lead up to the ferry.
function bayonne(){
  const bank=[[180,245],[286,245],[382,149],[721,149],[721,260],[939,260],[990,207],[1175,207],[1175,96],[1466,96],[1466,245],[1740,245]];
  return {
    landmarks:[
      mass('crane',247,392,135,182),hut('station',517,421,196,157),
      mass('boat',887,436,354,158),mass('dock',1213,423,110,184),
      cargo('freight',1433,434,153,153),mass('top',1642,412,112,147),
      cargo('anchor',209,630,166,110),cargo('truck',407,641,111,102),
      cargo('rail',1636,640,127,111),rock('jetty',971,116,157,94),
      hut('ticket',283,922,171,111),cargo('lorry',685,918,117,127),cargo('car',1119,939,135,61),
      gate(1260,929,113),cargo('bollard',1389,923,121,85)
    ],
    sites:[site('A',382,149,'Échelle de marée','Tide gauge'),site('B',1740,1040,'Dernier embarquement','Last boarding')],
    flow:course(ferry,bank,2,4,6,9,10),
    paths:[
      path('wharf',67,...bank),
      path('block',60,[180,245],[74,245],[74,1040],[1740,1040],[1740,245]),
      path('gangway',71,[382,149],[382,534],[74,534]),
      path('basin',49,[721,260],[664,317],[664,561],[382,534]),
      path('tide',76,[1175,207],[1115,267],[1115,561],[664,561]),
      path('catch',53,[1175,207],[1309,341],[1309,561],[1115,561]),
      path('pier',61,[1466,245],[1554,333],[1554,561],[1309,561]),
      path('davit',48,[1554,561],[1740,561]),
      path('lanes',75,[74,775],[322,775],[460,813],[1124,813],[1260,757],[1740,757]),
      path('rail',51,[322,534],[322,775]),
      path('board',64,[664,561],[523,702],[523,813],[523,1040]),
      path('drive',86,[779,561],[779,813],[779,1040]),
      path('hold',86,[958,561],[958,813],[911,860],[911,1040]),
      path('ramp',66,[1115,561],[1260,706],[1260,757],[1260,1040]),
      path('cross',51,[1554,561],[1500,615],[1500,757],[1500,1040])
    ]
  };
}

function klendathu(){
  const ridge=[[180,245],[330,97],[458,229],[666,112],[776,155],[935,263],[1162,98],[1276,98],[1431,253],[1592,218],[1740,245]];
  return {
    landmarks:[
      rock('lance',229,436,147,163),rock('nest',471,412,171,158),
      mass('shuttle',820,438,317,147),rock('spear',1169,420,148,185),rock('spire',1431,399,122,163),
      cargo('flame',1651,417,113,179),cargo('pack',247,656,169,96),
      rock('shell',1449,666,90,121),gate(1568,671,109),rock('fang',1675,661,91,131),
      rock('crack',962,107,117,86),cargo('beacon',279,904,102,107),
      rock('crater',659,945,189,90),cargo('hulk',1157,922,173,136),rock('teeth',1442,904,151,117)
    ],
    sites:[site('A',330,97,'Cime du nid','Nest summit'),site('B',1740,812,'Balise d’extraction','Extraction beacon')],
    flow:course(landing,ridge,1,3,5,7,9),
    paths:[
      path('ridge',75,...ridge),
      path('chasm',58,[180,245],[57,401],[57,674],[158,817],[158,1040],[1740,1040],[1740,812]),
      path('dorsal',63,[330,97],[354,265],[354,558],[57,591]),
      path('fang',50,[666,112],[627,291],[620,535],[354,558]),
      path('pincer',62,[935,263],[1042,370],[1042,529],[875,609],[620,535]),
      path('spine',61,[1276,98],[1293,293],[1302,531],[1042,529]),
      path('ew',59,[1592,218],[1519,327],[1519,541],[1302,531]),
      path('edge',55,[1519,541],[1741,545],[1818,410],[1740,245]),
      path('hop',52,[1741,545],[1827,628],[1813,745],[1740,812]),
      path('tunnel',60,[1519,541],[1568,590],[1568,788],[1740,812]),
      path('rough',81,[158,817],[401,768],[684,805],[917,720],[1195,809],[1337,745],[1568,788]),
      path('jet',86,[875,609],[776,771],[684,805],[487,887],[487,1040]),
      path('split',54,[401,768],[453,580],[354,558]),
      path('spiral',65,[684,805],[812,881],[843,1040]),
      path('flint',58,[917,720],[1025,576],[1042,529]),
      path('canyon',59,[917,720],[971,882],[971,1040]),
      path('tail',55,[1302,531],[1337,745],[1301,922],[1301,1040])
    ]
  };
}

function alamo(){
  const wall=[[180,245],[307,245],[307,131],[568,131],[650,213],[784,213],[880,117],[1071,117],[1171,217],[1332,217],[1445,104],[1608,104],[1608,245],[1740,245]];
  return {
    landmarks:[
      hut('tunnel',206,416,147,176),mass('dish',466,408,173,179),
      mass('bunker',880,436,340,146),mass('radar',1181,422,146,182),
      cargo('shed',1426,422,157,177),cargo('plow',1656,424,119,164),
      rock('ridge',226,634,171,142),gate(387,642,126),cargo('lid',498,649,72,81),
      rock('scar',1610,647,168,88),cargo('post',304,908,138,111),
      rock('pit',664,914,152,119),cargo('drum',1114,904,134,116),rock('ice',1419,928,146,101)
    ],
    sites:[site('A',307,131,'Piquet de veille','Perimeter watch'),site('B',1740,245,'Terminal du secteur','Sector terminal')],
    flow:course(bunker,wall,2,4,6,8,10),
    paths:[
      path('teeth',66,...wall),
      path('trench',53,[180,245],[65,360],[65,916],[189,1040],[1740,1040],[1740,812]),
      path('wire',64,[307,245],[330,268],[330,532],[65,532]),
      path('pit',68,[650,213],[650,532],[330,532]),
      path('hatch',72,[1071,117],[1082,254],[1082,532],[650,532]),
      path('cut',55,[1332,217],[1306,268],[1306,532],[1082,532]),
      path('camp',53,[1608,245],[1558,295],[1558,532],[1306,532]),
      path('break',76,[1558,532],[1796,532],[1796,301],[1740,245]),
      path('frost',55,[1796,532],[1796,756],[1740,812],[1490,812],[1438,760],[1149,760],[1077,832],[675,832],[598,755],[65,755]),
      path('passage',69,[387,532],[387,755],[437,805],[437,1040]),
      path('approach',58,[650,532],[684,644],[598,755]),
      path('split',53,[684,644],[741,700],[1018,700],[1082,636],[1082,532]),
      path('muster',85,[741,700],[821,780],[821,1040]),
      path('motor',50,[1018,700],[1149,760],[1231,842],[1231,1040]),
      path('warning',68,[1438,760],[1490,708],[1490,532]),
      path('ditch',53,[1490,812],[1600,922],[1600,1040])
    ]
  };
}

function ultor(){
  const bore=[[180,245],[311,114],[519,114],[658,253],[842,253],[977,118],[1054,118],[1191,255],[1387,255],[1517,125],[1620,125],[1740,245]];
  return {
    landmarks:[
      rock('ore',229,388,126,126),mass('crusher',455,419,158,168),
      hut('entrance',717,433,201,146),mass('shaft',1052,437,234,147),
      rock('seam',1416,417,134,167),mass('drill',1651,429,124,145),
      cargo('wagon',242,648,180,118),cargo('valve',1607,645,156,132),
      rock('stone',272,923,145,103),cargo('bins',655,916,154,124),
      cargo('gear',1098,921,140,109),gate(1252,917,131),cargo('loader',1419,920,167,119)
    ],
    sites:[site('A',180,245,'Lampisterie','Lamp room'),site('B',1740,812,'Trémie à minerai','Ore hopper')],
    flow:course(mine,bore,1,3,5,7,9),
    paths:[
      path('vein',60,...bore),
      path('tunnel',85,[180,245],[79,346],[79,852],[171,944],[171,1040],[1740,1040],[1740,245]),
      path('rim',60,[311,114],[330,261],[330,541],[79,541]),
      path('funnel',55,[658,253],[576,335],[576,541],[330,541]),
      path('lift',74,[842,253],[874,285],[874,541],[576,541]),
      path('derrick',64,[1191,255],[1252,316],[1252,541],[874,541]),
      path('vent',60,[1517,125],[1554,252],[1554,541],[1252,541]),
      path('ore',50,[1554,541],[1740,541]),
      path('loop',63,[79,769],[541,769],[714,596],[1014,596],[1184,766],[1520,766],[1607,812],[1740,812]),
      path('wye',72,[576,541],[801,766],[1184,766],[1409,541]),
      path('slope',65,[874,541],[1007,674],[1007,766]),
      path('haul',66,[541,769],[440,870],[440,1040]),
      path('crosscut',77,[801,766],[801,1040]),
      path('chain',63,[1252,766],[1252,1040]),
      path('feed',56,[1520,766],[1605,851],[1605,1040])
    ]
  };
}

// Ground colour, cut edge, road, curb, road marking, airborne flecks.
// The two Australian routes are separated by pavement as well as value:
// burnt bitumen and chequered lips, then bare gold with braided tyre ruts.
const tones={
  [refinery]:['#aa683d','#53303a','#605456','#d19458','#ffcd69','#f9b34e'],
  [convoy]:['#d98d49','#8b4936','#edaf59','#aa5e2e','#99512a','#ffe8a5'],
  [town]:['#be9b72','#654749','#ddbc8b','#956951','#835f48','#fee9c0'],
  [capitol]:['#4d885a','#203e46','#cabb9f','#99bf7a','#887a79','#d5ee85'],
  [ferry]:['#294b5f','#112435','#656472','#a39379','#ffd689','#a7dfe7'],
  [landing]:['#725449','#362537','#b0825b','#946347','#653736','#ffac65'],
  [bunker]:['#96aaba','#303851','#556075','#c8d5d9','#d6e5f6','#ffffff'],
  [mine]:['#8e3c37','#341f2d','#643841','#d06a46','#fbd269','#ff784f']
};
const steel='#465169',alloy='#84909c',chrome='#c9d6d3',red='#c84636',rust='#983f2c',coal='#282536';
const teal='#53ebeb',sun='#ffa731',pine='#33614d',blue='#3678b4';
const rgbaInk='#100f24';
function rng(seed) {
  let n=seed;
  return ()=>((n=(Math.imul(n,1664525)+1013904223)>>>0)/4294967296);
}
function slash(c,x,y,w,h,tint){
  poly(c,[[x,y],[x+w,y],[x+w+h,y-h],[x+h,y-h]],tint,null);
}
function chevron(c,x,y,r,tint,width=4) {
  line(c,[[x-r,y+r*.54],[x,y-r*.38],[x+r,y+r*.54]],tint,width);
}
function stripe(c,x,y,w,h,col=gold){
  rect(c,x,y,w,h,coal);
  for(let i=2;i<w-h-1;i+=h*1.65)slash(c,x+i,y+h,h*.76,h,col);
}
function star(c,x,y,r,tint){
  const vertices=[];
  for(let i=0;i<10;i++){
    const a=TAU*i/10,d=i%2?r*.41:r;
    vertices.push([x+Math.sin(a)*d,y-Math.cos(a)*d]);
  }
  poly(c,vertices,tint,null);
}
function cracks(c,x,y,dx,dy,col,light,rng){
  let a=x,b=y;
  for(let j=0;j<12;j++){
    const q=.25+rng()*1.3,px=a+dx*q+(rng()-.5)*17,py=b+dy*q+(rng()-.5)*17;
    line(c,[[a,b+3],[px,py+3]],light,3);
    line(c,[[a,b],[px,py]],col,1.3+rng()*4);
    if(j%3===0)line(c,[[a,b],[a+dy,b-dx],[a+dy*1.6+7,b-dx-13]],col,2);
    a=px;b=py;
  }
}
function terrain(c,world) {
  const [base,dark,,edge,mark,dust]=tones[world],roll=rng(world.charCodeAt(1)*23+world.length);
  rect(c,12,8,1864,1078,base);
  if(world===capitol) {
    for(let i=-8;i<28;i+=2){
      poly(c,[[i*75,0],[i*75+75,0],[i*75+588,1086],[i*75+513,1086]],'#d5de6819',null);
    }
    for(let j=0;j<129;j++){
      const x=roll()*1840+20,y=roll()*1040+20;
      for(let i=0;i<8;i++)rect(c,x+roll()*25,y+roll()*15,3,3,i%2?cream:'#f8b5a2');
    }
    for(const x of [381,1485]) {
      for(let j=0;j<6;j++){
        rect(c,x-26,247+j*9,52,5,pine);
        rect(c,x-26,247+j*9,52,2,'#9ccf70');
      }
    }
  } else if(world===ferry) {
    for(let i=0;i<1300;i++){
      const x=roll()*1840+16,y=roll()*547+8;
      line(c,[[x,y],[x+10,y-2],[x+24,y+1],[x+28,y]],i%4?dark+'85':dust+'99',2);
    }
    for(let i=0;i<41;i++){
      const x=roll()*1810+25;
      rect(c,x,roll()*240,9,220,dust+'15');
    }
    rect(c,10,530,1869,566,dark);rect(c,10,549,1869,545,'#404052');
    for(let x=10;x<1870;x+=64){
      floor(c,x,529,63,28,'#718283',dark);
      oval(c,x+31,542,5,4,edge,dark);
      for(let y=564;y<1046;y+=71){
        rect(c,x,y,61,68,quayTile(x,y));
        rect(c,x,y,59,3,'#9aa5b84f');
      }
    }
    for(let i=0;i<48;i++){
      const x=roll()*1790+56,y=roll()*479+576;
      oval(c,x,y,14+roll()*41,3+roll()*10,'#26293e91');
      rect(c,x,y+2,18,2,dust+'75');
    }
  } else {
    const isSnow=world===bunker;
    for(let i=0;i<84;i++){
      const x=roll()*1840+20,y=roll()*1030+24,w=roll()*112+44,h=roll()*41+13;
      const shape=[[x-w,y],[x-w*.4,y-h*.33],[x+w*.2,y-h],[x+w*.63,y-h*.62],[x+w,y-h*.68],[x+w*.4,y],[x,y+h*.14]];
      poly(c,shape,dark+(isSnow?'2a':'20'),null);
      line(c,shape.slice(0,4),dust+'52',3);
      if(world===convoy||isSnow){
        for(let l=0;l<4;l++){
          line(c,[[x-w,y+l*5],[x,y-h*.42+l*6],[x+w,y-h*.67+l*8]],dust+'33',1.5);
        }
      }
    }
    if([mine,landing,refinery].includes(world)){
      for(let i=0;i<42;i++){
        const x=roll()*1850+13,y=roll()*1049+22;
        cracks(c,x,y,roll()*28-14,roll()*22-11,dark+'9c',dust+'45',roll);
      }
    }
    if(world===town){
      for(const [x,y] of [[85,478],[934,627],[1186,859],[1277,386],[304,878]]){
        cracks(c,x,y,17,5,dark,cream,roll);
      }
    }
    if(world===refinery){
      for(const x of [389,897,1450]){
        line(c,[[x-74,536],[x+27,396],[x+27,221],[x+139,101]],ink,17);
        line(c,[[x-74,536],[x+27,396],[x+27,221],[x+139,101]],alloy,9);
        line(c,[[x-74,536],[x+27,396],[x+27,221],[x+139,101]],chrome,2);
      }
    }
  }
  for(let i=0;i<2200;i++){
    const x=roll()*1855+16,y=roll()*1062+9;
    rect(c,x,y,2+roll()*7,2,i%2?dark+'80':dust+'6b');
    if(i%11===1)rect(c,x+3,y-3,3,3,mark+'7b');
  }
}
function quayTile(x,y){
  return (x+y)%3===0?'#555365':'#4c4a59';
}

function trace(c,world,p) {
  const [,dark,,,mark]=tones[world],r=p.width/2-5;
  const outback=world===convoy,west=world===town,rail=world===mine;
  const pier=world===ferry&&['wharf','gangway','basin','tide','catch','pier','davit'].includes(p.id);
  if(west&&p.id==='blacktop')line(c,p.points,'#534855',p.width-4);
  if(pier)line(c,p.points,'#997459',p.width-5);
  for(let i=1;i<p.points.length;i++){
    const [x,y]=p.points[i-1],[u,v]=p.points[i],len=Math.hypot(u-x,v-y);
    at(c,x,y,()=>{
      c.rotate(Math.atan2(v-y,u-x));
      if(rail||pier){
        for(let j=3;j<len;j+=rail?20:13){
          const extent=rail?r*.85:r;
          rect(c,j,-extent,rail?8:3,2*extent,dark);
          rect(c,j+2,-extent,2,2*extent,rail?'#b66c4e':'#f1d8a4');
        }
        for(const s of [-1,1]){
          const dy=s*r*(rail?.55:.86);
          rect(c,0,dy-3,len,6,ink);
          rect(c,0,dy-2,len,3,rail?alloy:'#785343');
          rect(c,0,dy-2,len,1,cream);
          for(let j=7;j<len;j+=rail?20:26)rect(c,j,dy+1,3,3,rail?mark:ink);
        }
      } else if(outback||world===landing||(west&&p.id!=='blacktop')){
        for(const s of [-1,1]){
          const dy=s*r*.65;
          rect(c,0,dy-5,len,11,dark+'44');rect(c,0,dy+6,len,2,cream+'87');
          for(let j=5;j<len;j+=outback?11:16){
            line(c,[[j,dy-4],[j+3*s,dy],[j,dy+4]],mark+'9b',2.4);
          }
        }
        if(world===landing&&p.width>67)for(let j=23;j<len;j+=43)rect(c,j,0,9,3,gold);
      } else if(world===capitol){
        for(let j=18;j<len;j+=35){
          rect(c,j,-r,2,r*2,dark+'69');rect(c,j+2,-r,2,r*2,cream+'8a');
        }
        for(const s of [-1,1])rect(c,0,s*(r-5),len,2,mark);
      } else{
        const snow=world===bunker;
        for(let j=11;j<len-5;j+=snow?19:46){
          if(snow){
            rect(c,j,-r,2,r*2,dark);
            rect(c,j+2,-r,2,r*2,mark+'7a');
          }else{
            for(const dy of west?[-5,3]:[-2])rect(c,j,dy,Math.min(23,len-j),4,west?cream:mark);
          }
        }
        for(const s of [-1,1]){
          if(snow){
            for(let j=8;j<len-4;j+=34)rect(c,j,s*(r-5),5,4,red);
          }else rect(c,0,s*r,len,2,cream+'9a');
        }
      }
    });
  }
}
function forecourt(c,world){
  const roll=rng(731);
  if(world===refinery){
    for(let i=0;i<12;i++){
      const x=704+roll()*100,y=586+roll()*92;
      oval(c,x,y,13+roll()*28,7+roll()*16,'#3f2a31c9');
      rect(c,x,y,15,2,'#ffc9766e');
    }
    stripe(c,655,518,276,12);
    for(const y of [606,710])for(const x of [1007,1208])rect(c,x,y,58,4,cream);
    for(const y of [590,625,660])chevron(c,961,y,16,cream,6);
  } else if(world===convoy){
    for(let i=0;i<6;i++){
      const x=508+84*i,y=555+Math.sin(i*3)*34;
      const tracks=[[x,y-47],[x+14,y+11],[x+76,y+73],[x+118,y+168]];
      line(c,tracks,'#a24a2580',6);line(c,tracks,'#f9d27f94',2);
    }
    for(const x of [468,1031,1093]){
      for(let i=0;i<38;i++)rect(c,x+roll()*98,651+roll()*60,4,3,'#9543249f');
    }
  } else if(world===town){
    const seam=[[334,862],[414,851],[472,803],[585,788],[688,709],[771,711],[811,675],[889,687],[978,642],[999,614],[1005,587]];
    line(c,seam,'#412f3987',18);line(c,seam,'#866045',10);line(c,seam,'#dab987',5);
    for(const [x,y] of seam){
      for(let i=0;i<13;i++){
        const dx=roll()*65-32,dy=roll()*25-12;
        oval(c,x+dx,y+dy,2+roll()*6,3,'#936345',ink,1);
        rect(c,x+dx-1,y+dy-2,3,2,cream);
      }
    }
    for(let j=0;j<5;j++)rect(c,823+j*15,784,9,54,'#eedcbc');
  } else if(world===capitol){
    for(const x of [738,1164]) {
      for(let i=3;i>0;i--){
        const w=i*18;
        poly(c,[[x-w,717],[x,717-w],[x+w,717],[x,717+w]],i===3?pine:i===2?'#f5d47c':'#d75b45',ink);
      }
      star(c,x,717,14,cream);
    }
    for(const y of [590,628,666,704,742])star(c,951,y,13,'#494768');
    for(const x of [830,1070])for(let i=0;i<4;i++)rect(c,x-15,578+i*14,30,7,i%2?'#e26f63':cream);
  } else if(world===ferry){
    stripe(c,702,524,365,14);
    for(const x of [779,958]){
      for(let i=0;i<4;i++)chevron(c,x,580+i*52,20,gold,6);
      for(const s of [-1,1])rect(c,x+s*29,567,2,219,cream);
    }
    for(let i=0;i<10;i++)rect(c,864,563+i*22,8,13,cream);
  } else if(world===landing){
    const pad=[[721,575],[957,575],[1059,668],[1059,740],[950,835],[714,835],[603,744],[603,674],[721,575]];
    line(c,pad,'#3b2a3380',20);line(c,pad,'#f0c797',7);
    for(const x of [773,887])rect(c,x,630,18,115,'#fad4a18c');
    rect(c,788,675,99,19,'#fad4a18c');
    for(let i=0;i<4;i++)rect(c,691,601+i*31,9,18,gold);
    for(let i=0;i<80;i++){
      const a=i*TAU/80,r=218+roll()*26;
      line(c,[[826+r*Math.cos(a),699+r*.59*Math.sin(a)],[826+(r+27)*Math.cos(a),699+(r+27)*.59*Math.sin(a)]],'#34223467',2);
    }
  } else if(world===bunker){
    for(let i=0;i<4;i++)line(c,[[609+i*8,513],[609+i*8,598],[691+i*8,687],[754+i*8,687]],i%2?ink:gold,3);
    stripe(c,713,517,331,11,'#fa7049');
    const slit=[[387,704],[527,710],[665,647],[800,643],[908,576],[1064,603],[1184,594],[1246,656],[1488,682]];
    line(c,slit,ink,10);line(c,slit,'#547385',6);line(c,slit,'#a8feff',2);
    for(const [x,y] of slit)for(let j=0;j<4;j++)slash(c,x+roll()*42-20,y+roll()*16-8,9,7,'#e6fbff');
  } else {
    for(const x of [468,1073,1333]) {
      const rail=[[x-53,682],[x-8,628],[x+38,692],[x-53,682]];
      line(c,rail,'#2c1822',9);line(c,rail,'#fbc05c',4);
      rect(c,x-11,648,6,17,gold);rect(c,x-11,672,6,5,gold);
    }
    stripe(c,617,520,180,13);
    stripe(c,942,520,214,13);
    for(let j=0;j<12;j++)rect(c,911,586+17*j,5,10,cream);
  }
}
function ground(c,room,layout){
  drawBiomeGround(c,room,layout);
  const world=room.universe,[,dark,road,edge]=tones[world];
  c.save();c.translate(0,FOOT);
  c.beginPath();c.rect(12,8,1864,1078);c.clip();
  terrain(c,world);
  const ways=layout.paths.filter(p=>!p.id.startsWith('outer-'));
  c.lineJoin=[refinery,bunker,capitol,mine].includes(world)?'bevel':'round';
  c.lineCap='round';
  for(const [delta,col] of [[12,dark+'b4'],[8,edge],[3,dark],[-1,road]]){
    for(const p of ways)line(c,p.points,col,p.width+delta);
  }
  for(const p of ways)trace(c,world,p);
  forecourt(c,world);
  c.restore();
}

// Every painter works in local coordinates at the midpoint of the front
// edge. Hardware can move between buildings without moving that anchor.
function panel(c,x,y,w,h,tint,top=chrome){
  floor(c,x,y,w,h,tint);
  rect(c,x,y,w,3,top);rect(c,x,y,3,h,'#fffada42');
  rect(c,x+w-5,y+3,5,h-3,'#21173155');rect(c,x,y+h-5,w,5,'#21173169');
  for(const z of [x+6,x+w-9]){
    rect(c,z,y+6,3,3,ink);
    if(h>26)rect(c,z,y+h-9,3,3,ink);
  }
}
function bars(c,x,y,w,h,gap,tint){
  for(let i=0;i<w;i+=gap)rect(c,x+i,y,Math.min(w-i,2),h,tint);
}
function light(c,x,y,col=red,r=5){
  oval(c,x,y,r+3,r+3,coal);oval(c,x,y,r,r,col);
  glow(c,x,y,r*3.1,col+'8b');rect(c,x-r*.52,y-r*.56,r,r*.75,cream);
}
function wheel(c,x,y,r,col=alloy) {
  oval(c,x,y,r,r,coal,ink,3);
  oval(c,x,y,r*.79,r*.79,ink,steel,r*.13);
  oval(c,x,y,r*.57,r*.57,col,ink);
  for(let i=0;i<8;i++){
    const a=TAU*i/8;
    oval(c,x+r*.38*Math.sin(a),y+r*.38*Math.cos(a),r*.09,r*.09,coal);
  }
  oval(c,x,y,r*.21,r*.21,cream,ink);
  line(c,[[x-r*.78,y-r*.4],[x-r*.46,y-r*.76],[x-r*.16,y-r*.83]],chrome,2);
}
function tank(c,x,y,w,h,col,lid,band) {
  at(c,x,y,()=>{
    const r=w/2,d=Math.min(19,r*.31);
    oval(c,0,-d,r,d,col,ink,3);
    rect(c,-r,-h,w,h-d,col);
    rect(c,r*.38,-h,w*.31,h-6,'#2d193558');
    rect(c,-r*.87,-h,w*.07,h-9,'#fff5b952');
    rect(c,-r*.62,-h,w*.038,h-7,'#fff5b966');
    for(const s of [-1,1])rect(c,s*r-1,-h,3,h-d,ink);
    for(const height of [-h*.76,-h*.29]){
      rect(c,-r,height,w,Math.min(11,h*.1),band);
      rect(c,-r,height,w,2,'#fff0d86a');
      rect(c,-r,height+Math.min(11,h*.1),w,2,ink);
    }
    oval(c,0,-h,r,d,lid,ink,3);
    oval(c,0,-h,r*.74,d*.61,col,ink,1.5);
    rect(c,-r*.64,-h-d*.22,r*.5,2,cream);
  });
}
function truss(c,x,y,w,h,col=alloy) {
  at(c,x,y,()=>{
    const count=Math.ceil(h/37),step=h/count,r=w/2;
    for(let i=0;i<count;i++){
      const lo=-step*i,hi=lo-step;
      for(const s of [-1,1]){
        const a=[[-s*r,lo],[s*r,hi]];
        line(c,a,ink,7);line(c,a,col,3);
      }
      floor(c,-r,hi,w,5,col);
    }
    for(const s of [-1,1]){
      floor(c,s*r-4,-h,8,h,col);rect(c,s*r-4,-h,2,h,chrome);
      floor(c,s*r-10,-9,20,9,steel);
    }
  });
}
function pipe(c,points,col,w=9){
  line(c,points,ink,w+5);line(c,points,col,w);
  line(c,points.map(([x,y])=>[x-1,y-2]),'#fff1ca78',Math.max(1,w*.26));
  for(const [x,y] of points)oval(c,x,y,w*.55,w*.55,col,ink,2);
}
function ladder(c,x,y,h,col=steel) {
  for(const u of [-9,7])floor(c,x+u,y,3,h,col);
  for(let j=7;j<h;j+=11){rect(c,x-7,y+j,15,4,ink);rect(c,x-7,y+j,15,2,chrome);}
}
function pane(c,x,y,w,h,tint=blue) {
  floor(c,x,y,w,h,tint);
  rect(c,x,y,w,h*.23,'#0b133883');
  poly(c,[[x+2,y+h-3],[x+2,y+h*.65],[x+w*.48,y+2],[x+w*.74,y+2]],'#f6ffff57',null);
  rect(c,x,y+h-2,w,2,'#ffffff55');
}
function windows(c,x,y,w,h,n,tint=blue){
  const step=w/n;
  for(let i=0;i<n;i++)pane(c,x+i*step,y,step-5,h,tint);
}
function vane(c,x,y,tint=gold){
  rect(c,x-2,y-39,4,40,ink);rect(c,x-1,y-39,2,39,chrome);
  poly(c,[[x+1,y-39],[x+14,y-43],[x+38,y-37],[x+52,y-38],[x+40,y-24],[x+14,y-30],[x+1,y-27]],tint,ink);
  rect(c,x+4,y-35,12,2,cream);
}
const glyphs={
  A:'010101111101101',B:'110101110101110',C:'111100100100111',D:'110101101101110',
  E:'111100110100111',F:'111100110100100',G:'111100101101111',I:'111010010010111',
  L:'100100100100111',M:'101111111101101',N:'101111111111101',O:'111101101101111',
  P:'111101111100100',R:'110101110101101',S:'111100111001111',T:'111010010010010',
  U:'101101101101111',X:'101101010101101',Y:'101101010010010',0:'111101101101111',
  1:'010110010010111',2:'111001111100111',3:'111001111001111',7:'111001010010010'
};
function label(c,word,x,y,size,tint=cream) {
  let at=x-(word.length*4-1)*size/2;
  for(const ch of word){
    const dots=glyphs[ch];
    for(let i=0;i<15;i++)if(dots[i]==='1')rect(c,at+(i%3)*size,y+Math.floor(i/3)*size,size,size,tint);
    at+=4*size;
  }
}
function crates(c,b,col,trim,rows=2){
  const w=(b.w-10)/2,h=Math.min(49,b.h/rows),r=b.w/2-5;
  for(let j=rows-1;j>=0;j--)for(let i=0;i<(j?1:2);i++){
    const x=(j?-r*.49:i*w-r)+1,y=-(j+1)*h;
    panel(c,x,y,w-3,h-2,col,trim);
    line(c,[[x+5,y+h-8],[x+w-11,y+7]],ink,6);
    line(c,[[x+5,y+h-8],[x+w-11,y+7]],trim,3);
    rect(c,x+w-24,y+h-15,14,6,cream);
  }
}
function drums(c,b,col,band){
  const n=b.w>130?3:2,w=b.w/(n+.15);
  for(let i=0;i<n;i++)tank(c,w*(i-(n-1)/2),0,w-2,w*1.48,col,alloy,band);
}
function barrier(c,b,world){
  const r=b.w/2,urban=world===capitol,fence=world===town,laser=world===bunker||world===landing;
  const col=({[refinery]:sun,[convoy]:rust,[town]:'#9b6748',[capitol]:'#467964',[ferry]:red,[landing]:gold,[bunker]:teal,[mine]:'#eb642a'})[world];
  for(const s of [-1,1]){
    const x=s*(r-5);
    panel(c,x-7,-69,14,68,urban?'#e4d7b3':fence?col:steel);
    floor(c,x-12,-9,24,10,col);
    if(urban)oval(c,x,-72,9,15,gold,ink);
    light(c,x,-61,b.opened?'#7def98':red);
  }
  if(b.opened)return;
  if(urban||fence){
    for(let j=-3;j<=3;j++){
      const x=j*(r-8)/4;
      floor(c,x-3,-51,6,47,col);
      if(urban)poly(c,[[x-5,-51],[x,-65],[x+5,-51]],gold);
    }
    for(const y of [-41,-16])floor(c,6-r,y,b.w-12,7,col);
    if(fence)line(c,[[10-r,-46],[r-10,-9]],cream,4);
  }else if(laser){
    for(const y of [-48,-29,-10]){
      rect(c,-r+4,y-5,b.w-8,10,col+'4d');rect(c,-r+4,y-2,b.w-8,5,col);
      rect(c,-r+5,y,b.w-10,1,cream);
    }
  }else{
    for(const y of [-49,-27]) {
      floor(c,7-r,y,b.w-14,13,col);
      stripe(c,7-r,y,b.w-14,12,world===ferry?cream:col);
    }
    if(world===convoy)for(let j=-3;j<=3;j++){
      const x=j*(r-8)/4;
      poly(c,[[x-5,-49],[x+3,-73],[x+6,-49]],chrome);
    }
  }
  panel(c,-13,-45,26,26,red);
  rect(c,-8,-34,16,5,cream);
}
function car(c,x,y,w,col,van=false){
  at(c,x,y,()=>{
    if(van){
      panel(c,-83,-98,101,71,col);
      bars(c,-74,-90,83,49,9,rgbaInk+'64');
      rect(c,-81,-54,97,5,cream);
    }
    poly(c,[[-95,-21],[-95,-52],[van?14:-49,-57],[van?20:-24,-87],[50,-87],[72,-52],[96,-47],[96,-23]],col,ink,4);
    if(!van)pane(c,-30,-79,38,23,steel);
    pane(c,van?23:14,-79,van?28:37,23,steel);
    poly(c,[[56,-78],[68,-55],[56,-55]],chrome);
    rect(c,-92,-46,183,6,cream);
    rect(c,69,-41,22,10,gold);floor(c,75,-27,24,8,chrome);
    rect(c,27,-37,10,3,ink);
    for(const x of [-59,55])wheel(c,x,-20,22);
  },w/200);
}
function reef(c,b,low,mid,high,sharp=false) {
  const r=b.w*.47,h=Math.max(59,b.h*.77),roll=rng(Math.floor(b.x));
  oval(c,0,-7,r,8,low,ink);
  for(let i=0;i<5;i++){
    const x=r*(i-2)*.36,w=r*(.23+roll()*.1),y=i%2?-1:-9;
    const dy=(i===2?1.13:roll()*.5+.35)*h,u=x+w*(roll()-.55),q=sharp?5:w*.61;
    poly(c,[[x-w,y],[x-w*.88,y-dy*.48],[u-q,y-dy],[u+q,y-dy+7],[x+w*.9,y-dy*.65],[x+w,y]],mid,ink,3);
    poly(c,[[x-w+2,y-3],[x-w*.88,y-dy*.48],[u-q,y-dy+1],[u+q,y-dy+8],[x-w*.42,y-dy*.53]],high,null);
    poly(c,[[x+w*.23,y-1],[u+q,y-dy+12],[x+w*.85,y-dy*.62],[x+w-1,y-2]],low,null);
    if(!sharp)for(const d of [.28,.38,.48]){
      line(c,[[x-w*.8,y-dy*d],[x+w*.84,y-dy*d-2]],low+'a6',3);
    }
    if(i===2)line(c,[[u-q,y-dy+3],[u+q,y-dy+8]],cream,3);
  }
  for(let i=0;i<8;i++){
    const x=roll()*r*2-r,y=-roll()*14;
    rect(c,x,y,6+roll()*9,5,low);rect(c,x,y,6,2,mid);
  }
}
function pit(c,b,edge,col,water=false){
  const r=b.w*.46,h=b.h*.4;
  oval(c,0,-h,r,h,edge,ink,4);
  oval(c,0,-h,r*.85,h*.81,water?col:ink,ink,2);
  if(water){
    for(let i=-2;i<=2;i++){
      rect(c,Math.sin(i*12)*r*.35-17,-h+i*h*.24,32,3,'#fffae39a');
      rect(c,-Math.sin(i*9)*r*.4,-h+i*h*.24+5,9,2,chrome);
    }
  }else{
    for(let i=0;i<13;i++){
      const a=i/13*TAU,x=Math.cos(a)*r*.87,y=-h+Math.sin(a)*h*.83;
      poly(c,[[x-10,y],[x,y-9],[x+10,y-4],[x+7,y+6],[x-8,y+7]],i%2?edge:col,ink,2);
      rect(c,x-6,y-5,8,3,cream);
    }
  }
}

function refining(c,b) {
  const id=b.id,r=b.w/2;
  switch(id){
    case 'derrick':
      truss(c,0,-15,63,172,rust);
      for(const s of [-1,1]){
        line(c,[[r*s-5*s,-12],[s*14,-202]],ink,12);
        line(c,[[r*s-5*s,-12],[s*14,-202]],gold,7);
      }
      panel(c,-53,-193,106,16,steel);floor(c,-13,-231,26,38,rust);
      ladder(c,11,-177,168);light(c,0,-230);return;
    case 'oil':
      tank(c,-25,-14,202,148,'#dfb47f','#ffe29c',rust);
      for(const s of [-1,1]){
        pipe(c,[[s*107-19,-26],[s*107-19,-105],[s*92-19,-105]],steel,12);
      }
      rect(c,-108,-119,154,47,'#efd29c');
      label(c,'FUEL',-32,-109,6,rust);
      for(let i=0;i<9;i++)rect(c,-112+i*21,-140,4,3,cream);
      ladder(c,55,-169,147);
      tank(c,-34,-170,63,19,rust,chrome,steel);
      light(c,-34,-202,sun);
      panel(c,82,-122,50,109,steel);
      pane(c,88,-105,38,25,'#4d8b8b');
      bars(c,88,-68,37,29,6,ink);
      stripe(c,-132,-16,269,14);
      for(const x of [-97,-56,-19,10])rect(c,x,-60,5,14+Math.abs(x)%23,'#85361da6');return;
    case 'column':
    case 'vent':
      for(let i=-1;i<=1;i++){
        const x=i*r*.59,h=138+(id==='column'?60:20)-Math.abs(i)*34;
        tank(c,x,-9,r*.49,h,i?steel:rust,chrome,gold);
        floor(c,x-9,-h-39,18,30,steel);floor(c,x-12,-h-43,24,8,chrome);
        if(!i){glow(c,x,-h-55,40,'#ff8b3185');light(c,x,-h-48,sun);}
      }
      pipe(c,[[-r+10,-51],[0,-51],[0,-94],[r-12,-94]],chrome,10);return;
    case 'tires':
      for(let i=-1;i<=1;i++){
        const x=44*i,n=i?4:6;
        for(let l=n-1;l>=0;l--){
          floor(c,x-23,-17*l-17,46,16,coal);
          bars(c,x-18,-17*l-16,40,12,6,steel);
        }
      }
      wheel(c,16,-32,34,rust);return;
    case 'office':
    case 'bay':
      panel(c,6-r,-113,b.w-12,112,'#c87342',cream);
      bars(c,9-r,-102,b.w-18,95,9,'#6e292c66');
      floor(c,1-r,-121,b.w-2,14,steel);vane(c,14-r,-123,red);
      if(id==='office'){
        windows(c,-r+14,-93,b.w-24,34,4,'#548386');
        floor(c,-21,-52,42,50,coal);stripe(c,-23,-58,46,8);
      }else{
        floor(c,-50,-91,100,88,coal);
        for(let i=0;i<4;i++)rect(c,-49,-88+11*i,98,8,alloy);
        wheel(c,-12,-23,22);
      }
      return;
    case 'tar':pit(c,b,rust,coal,true);return;
    case 'cart':car(c,0,-4,b.w,rust,true);return;
    case 'chassis':car(c,0,-4,b.w,'#594655');return;
    case 'cans':drums(c,b,red,cream);return;
    case 'cistern':tank(c,0,0,b.w-16,124,alloy,chrome,red);ladder(c,33,-124,124);return;
    case 'flank':panel(c,7-r,-89,b.w-14,85,rust);bars(c,10-r,-84,b.w-20,62,7,'#4b2737');stripe(c,8-r,-20,b.w-16,11);return;
    case 'pile':crates(c,b,'#9b6849',gold);return;
  }
}

function rig(c){
  // The barrel and the tractor are separate silhouettes joined by a drawbar.
  panel(c,-202,-52,399,29,steel);
  for(const x of [-171,-123,41,90,160])wheel(c,x,-25,25,rust);
  for(const x of [51,91]){
    floor(c,x,-176,10,118,steel);rect(c,x,-175,3,108,chrome);
    floor(c,x-4,-182,18,14,alloy);
    for(let y=-165;y<-108;y+=12)rect(c,x+2,y,6,6,ink);
  }
  const shape=[[-191,-55],[-201,-68],[-201,-119],[-183,-140],[7,-140],[26,-118],[26,-72],[11,-55]];
  poly(c,shape,'#664945',ink,5);
  poly(c,[[-193,-89],[-196,-115],[-178,-134],[4,-134],[19,-119],[20,-101]],'#bd8559',null);
  rect(c,-188,-123,202,7,'#efb55d');rect(c,-191,-83,205,5,coal);
  for(let x=-170;x<=-4;x+=44){
    poly(c,[[x,-55],[x-6,-75],[x-6,-117],[x,-139],[x+8,-139],[x+3,-117],[x+3,-75],[x+8,-55]],steel,ink,2);
    rect(c,x-2,-118,4,24,chrome);
  }
  pipe(c,[[-165,-145],[-155,-157],[-36,-157],[-23,-144]],steel,6);
  for(const x of [-146,-58])floor(c,x,-156,22,11,coal);
  ladder(c,-96,-161,112,alloy);
  poly(c,[[61,-57],[62,-134],[80,-152],[127,-152],[151,-107],[182,-103],[196,-58]],'#693932',ink,4);
  pane(c,75,-136,42,36,steel);
  poly(c,[[123,-136],[131,-132],[145,-99],[123,-99]],chrome);
  panel(c,105,-90,87,37,'#a85e38');
  bars(c,136,-84,48,25,6,ink);
  panel(c,67,-158,67,13,steel);
  for(const x of [73,89,105,121])light(c,x,-153,gold,4);
  rect(c,62,-104,8,43,chrome);light(c,189,-80,gold);
  for(let y=-94;y<-40;y+=16)poly(c,[[185,y],[206,y+12],[185,y+11]],alloy);
  for(const x of [-177,-148,-117,-85,-47,-13])poly(c,[[x-6,-142],[x,-170],[x+4,-142]],ink);
  vane(c,63,-181,'#b62325');
}
function saltRoad(c,b){
  const r=b.w/2;
  switch(b.id){
    case 'rig':rig(c);return;
    case 'poles':
      for(let i=-1;i<=1;i++){
        const x=i*r*.66,h=i?137:176;
        line(c,[[x,-12],[x+i*16,-h]],ink,8);
        line(c,[[x,-12],[x+i*16,-h]],alloy,3);
        vane(c,x+i*16,-h,i===1?coal:red);
        wheel(c,x,-21,20,steel);
      }
      return;
    case 'salt':reef(c,b,'#a98060','#d7bd85','#fff2c8');return;
    case 'pool':pit(c,b,'#c9a570','#c9ddbd',true);return;
    case 'minecart':drums(c,b,rust,steel);return;
    case 'ribs':
      for(let i=-3;i<=3;i++){
        const x=i*14,h=110-Math.abs(i)*16;
        poly(c,[[x,-9],[x-6,-h*.77],[x+8,-h],[x+1,-h*.7],[x+13,-9]],cream,ink,2);
      }
      rect(c,-49,-13,110,9,'#ca9454');return;
    case 'buggy':
      car(c,0,-6,b.w,steel);
      for(let i=-2;i<=1;i++)poly(c,[[i*13,-74],[i*13+2,-101],[i*13+11,-74]],alloy);
      vane(c,-16,-84,red);return;
    case 'wheel':wheel(c,-13,-47,48,steel);wheel(c,39,-27,28,rust);return;
    default:reef(c,b,'#763c38','#b6502d','#ffae5d',b.id==='spire'||b.id==='fin');
  }
}

function nevada(c,b){
  const r=b.w/2;
  switch(b.id){
    case 'shop':
      panel(c,8-r,-121,b.w-16,119,'#b67d50',cream);
      for(let y=-114;y<-4;y+=10)rect(c,9-r,y,b.w-18,2,'#763e32');
      panel(c,15-r,-166,b.w-30,55,'#763e35','#fdc96b');
      label(c,'STORE',0,-157,7);
      rect(c,14-r,-123,b.w-28,3,'#fec970');
      for(const s of [-1,1]){
        windows(c,s*77-38,-77,80,49,3,'#345e76');
        floor(c,s*77-43,-24,87,7,cream);
      }
      floor(c,-28,-83,56,81,'#632e28');
      pane(c,-17,-74,34,32,'#7aa6a1');
      rect(c,15,-32,7,4,gold);
      for(const x of [-124,-30,30,124])floor(c,x-4,-98,8,98,'#efa865');
      poly(c,[[-128,-118],[128,-118],[139,-86],[-139,-86]],'#315b60',ink,4);
      for(let i=-6;i<=6;i++){
        const x=i*20;
        line(c,[[x,-116],[x*1.07,-87]],'#669b8e',6);
      }
      floor(c,-139,-88,278,7,'#ad5743');
      ladder(c,124,-171,170,'#8097a4');
      rect(c,-38,-4,76,6,'#ffe2ab');
      return;
    case 'tower':
      truss(c,0,0,92,95,'#745440');
      tank(c,0,-98,130,94,'#ce9e71','#e8d2a0',steel);
      bars(c,-55,-187,107,68,9,'#74433e80');
      pane(c,-31,-168,64,33,rust);
      label(c,'P',1,-166,6);
      ladder(c,49,-192,192);return;
    case 'shed':
      panel(c,6-r,-95,b.w-12,94,'#ab5939');
      bars(c,9-r,-88,b.w-18,81,12,'#713e39');
      floor(c,-39,-69,78,66,'#532c30');
      for(const s of [-1,1])pane(c,s*67-18,-68,36,39,steel);
      poly(c,[[-r,-94],[0,-143],[r,-94]],'#89524b',ink,4);
      line(c,[[-r,-95],[0,-143],[r,-95]],'#ffca83',4);
      stripe(c,-47,-79,94,10);return;
    case 'trailer':
      car(c,0,0,b.w,cream,true);pane(c,-49,-63,42,18,steel);return;
    case 'mill':
      truss(c,0,0,38,151,'#8a5546');
      at(c,0,-145,()=>{
        for(let i=0;i<14;i++){
          c.rotate(TAU/14);
          poly(c,[[-2,5],[-5,50],[13,50],[4,21]],i%2?chrome:alloy);
        }
        wheel(c,0,0,11,rust);
      });return;
    case 'truck':car(c,0,-4,b.w,'#429083');return;
    case 'mound':reef(c,b,'#95544a','#b56c4e','#ffcc7e');return;
    case 'hole':pit(c,b,'#aa7854','#e2a568');return;
    case 'hay':crates(c,b,'#ce9050','#f5cd70');return;
    case 'sign':truss(c,0,0,33,81);panel(c,-41,-123,82,57,rust);label(c,'GAS',0,-114,7);return;
    case 'tank':tank(c,0,0,62,81,red,cream,chrome);return;
    case 'pump':
      for(const x of [-40,40]){
        panel(c,x-23,-96,46,93,red);
        pane(c,x-17,-81,34,23,cream);
        rect(c,x-13,-74,26,6,ink);
        pipe(c,[[x+22,-69],[x+36,-60],[x+36,-14],[x+22,-20]],coal,5);
        floor(c,x-25,-103,50,12,cream);
      }
      floor(c,-87,-10,174,11,alloy);return;
    case 'cactus':
      pipe(c,[[-33,-78],[-33,-44],[0,-44],[0,-11],[0,-110],[0,-65],[32,-65],[32,-92]],pine,16);
      rect(c,0,-107,3,95,'#add556');oval(c,0,-120,8,6,red,ink);return;
    default:reef(c,b,'#5a4347','#906454','#cfa277');
  }
}
function saucer(c,x,y,scale,tilt){
  at(c,x,y,()=>{
    c.rotate(tilt);
    oval(c,0,-15,39,32,'#58cee2',ink,4);oval(c,-9,-28,20,7,'#cafaff');
    oval(c,0,0,87,25,steel,ink,4);oval(c,0,-9,87,17,chrome,ink,3);
    oval(c,0,-14,57,10,alloy,ink,2);
    for(let i=-4;i<=4;i++)light(c,i*17,13-i*i*.58,i%2?gold:'#77fb86',4);
    floor(c,-30,21,60,8,steel);
  },scale);
}
function marble(c,r,h,col){
  panel(c,-r,-h,2*r,h-4,col,cream);
  const n=Math.floor(r/14);
  for(let i=0;i<n;i++){
    const x=(i-(n-1)/2)*(r*2-27)/(n-1);
    floor(c,x-7,-h+23,14,h-39,'#ebd7b5',steel);
    rect(c,x-6,-h+23,4,h-39,'#fff6dc');
    floor(c,x-10,-h+15,20,8,'#faf1d8',steel);
    floor(c,x-10,-23,20,9,'#eadac4',steel);
  }
  floor(c,-r-6,-h,2*r+12,12,cream,steel);
  for(let j=0;j<3;j++)floor(c,-r-j*4,-15+j*6,2*r+j*8,6,chrome,steel);
}
function washington(c,b){
  const r=b.w/2-9;
  switch(b.id){
    case 'dome':
      marble(c,r,105,steel);
      marble(c,85,154,blue);
      oval(c,0,-158,71,64,'#b8bac5',ink,4);
      for(let i=-5;i<=5;i++){
        const x=i*12;
        line(c,[[x,-153],[x*.86,-185],[x*.57,-205],[x*.23,-221]],i<0?'#fff5db':'#667891',4);
      }
      floor(c,-20,-245,40,29,chrome);
      for(let i=-1;i<2;i++)rect(c,i*10-2,-238,5,16,steel);
      floor(c,-25,-250,50,7,cream);floor(c,-13,-262,26,12,alloy);
      oval(c,0,-267,9,10,gold,ink);
      floor(c,-79,-169,158,14,cream);
      poly(c,[[-97,-129],[0,-160],[97,-129]],cream,ink,3);
      poly(c,[[-69,-134],[0,-153],[69,-134]],'#748494',null);
      star(c,0,-143,10,cream);
      for(const x of [-150,149])vane(c,x,-104,red);
      floor(c,-21,-63,42,56,steel);
      rect(c,-1,-64,3,56,gold);return;
    case 'wing':case 'senate':
      marble(c,r,104,'#697d96');
      poly(c,[[-r-9,-104],[0,-144],[r+9,-104]],cream,ink,3);
      star(c,0,-121,13,blue);return;
    case 'obelisk':case 'statue':
      marble(c,r,46,steel);
      if(b.id==='statue'){
        panel(c,-31,-112,62,61,chrome);
        oval(c,0,-136,32,28,'#458585',ink);
        for(let i=-2;i<3;i++)line(c,[[i*8,-155],[i*16,-182+6*Math.abs(i)]],pine,7);
      }else{
        poly(c,[[-23,-48],[-17,-183],[0,-224],[17,-183],[23,-48]],cream,ink,3);
        poly(c,[[0,-221],[16,-181],[21,-50],[0,-50]],alloy,null);
      }
      return;
    case 'saucer':saucer(c,0,-82,.95,-.2);glow(c,0,-20,51,'#67ff9879');return;
    case 'disc':saucer(c,0,-45,.9,.29);return;
    case 'lamp':
      panel(c,-13,-116,26,115,pine);
      for(const x of [-22,22]){floor(c,x-12,-132,24,39,gold);light(c,x,-114,gold,8);}
      floor(c,-40,-143,80,11,pine);return;
    case 'canopy':
      rect(c,-5,-49,10,48,rust);
      for(const [x,y] of [[-13,-42],[15,-37],[1,-56]])oval(c,x,y,19,18,pine,ink);
      oval(c,-4,-57,16,12,'#669b41');return;
    case 'pond':pit(c,b,chrome,'#5aacc5',true);return;
    case 'blast':pit(c,b,'#70464a','#ffa533');glow(c,0,-44,50,'#c7ff6b7a');return;
    case 'flag':
      panel(c,-28,-25,56,26,alloy);
      floor(c,-21,-149,6,123,chrome);
      for(let i=0;i<7;i++)rect(c,-14,-146+7*i,69,7,i%2?cream:red);
      rect(c,-14,-146,33,28,blue);star(c,3,-131,10,cream);return;
    case 'band':
      marble(c,r,86,pine);
      poly(c,[[-r-7,-86],[0,-141],[r+7,-86]],'#3a8479',ink,4);
      line(c,[[-r-7,-86],[0,-141],[r+7,-86]],gold,3);vane(c,0,-137,red);return;
  }
}
function harbour(c,b){
  const r=b.w/2;
  switch(b.id){
    case 'boat':
      for(const x of [-108,108]){
        floor(c,x-19,-181,38,85,rust);floor(c,x-22,-186,44,12,steel);
        rect(c,x-18,-166,35,10,cream);
      }
      panel(c,-141,-131,282,83,'#d7cdb1');
      panel(c,-98,-173,196,40,chrome);
      windows(c,-88,-163,181,20,7,steel);
      floor(c,-104,-181,208,10,steel);
      rect(c,-4,-225,8,44,ink);rect(c,-45,-214,90,4,ink);light(c,0,-225,red);
      poly(c,[[-r,-82],[r,-82],[143,-21],[112,-10],[-115,-10],[-141,-21]],'#33556e',ink,4);
      line(c,[[-166,-66],[166,-66]],cream,7);
      rect(c,-157,-55,315,14,rust);
      for(const s of [-1,1]){
        windows(c,s*96-39,-121,85,23,3,'#304f68');
        for(let i=0;i<2;i++)wheel(c,s*(108+i*31),-43,16,rust);
      }
      panel(c,-51,-117,102,92,ink);stripe(c,-46,-109,92,12);
      label(c,'B',0,-85,8,cream);
      poly(c,[[-43,-49],[43,-49],[67,1],[-67,1]],alloy,ink,3);
      for(let i=0;i<6;i++)rect(c,-39-i*4,-45+i*8,78+i*8,4,steel);
      light(c,-145,-88,red);light(c,145,-88,'#8fe882');return;
    case 'crane':case 'top':
      truss(c,-10,0,55,149,b.id==='crane'?sun:rust);
      panel(c,-54,-163,89,51,sun);pane(c,-12,-156,36,28,steel);
      line(c,[[-38,-162],[-27,-204],[81,-162],[-38,-162]],ink,8);
      line(c,[[-38,-162],[-27,-204],[81,-162],[-38,-162]],gold,4);
      rect(c,66,-161,4,102,ink);
      pipe(c,[[67,-65],[67,-45],[56,-40],[51,-51]],sun,5);return;
    case 'station':case 'ticket':
      panel(c,10-r,-109,b.w-20,106,'#89514a');
      windows(c,19-r,-88,b.w-33,41,4,steel);
      floor(c,-r,-116,b.w,18,'#3e677d');
      floor(c,-49,-146,98,33,coal);
      label(c,b.id==='ticket'?'B':'FERRY',0,-142,5);
      floor(c,-32,-41,64,40,coal);rect(c,-1,-42,2,41,chrome);
      light(c,r-14,-104,sun);return;
    case 'dock':
    case 'bollard':
      for(const s of [-1,1]){
        tank(c,s*23,0,38,b.id==='dock'?158:68,'#736053',chrome,chrome);
        rect(c,s*23-12,-42,22,6,red);
      }
      pipe(c,[[-38,-28],[0,-14],[39,-39]],'#c5a873',6);return;
    case 'freight':
    case 'rail':
      for(let i=0;i<2;i++){
        panel(c,7-r,-61*(i+1),b.w-14,57,i?red:blue);
        bars(c,16-r,-61*(i+1)+7,b.w-32,40,9,'#20203a86');
        rect(c,14-r,-61*(i+1)+12,26,17,cream);
      }
      return;
    case 'anchor':
      oval(c,0,-116,18,17,steel,ink,4);oval(c,0,-116,8,8,ink);
      pipe(c,[[0,-99],[0,-22]],alloy,14);
      line(c,[[-51,-88],[51,-88]],steel,12);
      pipe(c,[[-57,-50],[-33,-15],[0,-8],[33,-15],[57,-50]],alloy,12);return;
    case 'jetty':crates(c,b,'#997459',cream,1);return;
    default:car(c,0,-3,b.w,b.id==='truck'?gold:b.id==='lorry'?red:chrome,b.id!=='car');
  }
}

function klendathuArt(c,b){
  switch(b.id){
    case 'shuttle':
      for(const s of [-1,1]){
        const v=points=>points.map(([x,y])=>[s*x,y]);
        poly(c,v([[53,-61],[60,-182],[104,-208],[116,-138],[158,-86],[156,-61]]),steel,ink,4);
        poly(c,v([[68,-152],[74,-178],[101,-196],[106,-162]]),alloy,ink,2);
        panel(c,s*116-31,-114,62,87,alloy);
        oval(c,s*116,-69,27,34,coal,ink,3);
        oval(c,s*116,-69,15,23,'#43728d',teal,3);
        glow(c,s*116,-69,28,'#7fefff9f');
        floor(c,s*87-23,-24,46,18,coal);
        stripe(c,s*87-21,-22,42,9);
      }
      poly(c,[[-85,-86],[-66,-142],[-39,-161],[39,-161],[66,-142],[85,-86],[68,-32],[-68,-32]],'#657680',ink,5);
      poly(c,[[-64,-102],[-43,-141],[43,-141],[64,-102]],'#26394d',chrome,3);
      for(const x of [-18,18])line(c,[[x,-139],[x*1.54,-103]],chrome,4);
      line(c,[[-43,-126],[42,-126]],'#a9ffff58',9);
      panel(c,-45,-92,90,68,steel);stripe(c,-39,-84,78,9);label(c,'01',1,-67,6);
      poly(c,[[-32,-48],[32,-48],[48,0],[-48,0]],steel,ink,3);
      for(let j=0;j<5;j++)rect(c,-30-j*3,-43+j*9,60+j*6,5,alloy);
      for(const x of [-64,64])light(c,x,-68,sun);return;
    case 'nest':case 'crater':case 'crack':
      pit(c,b,'#744741','#d68750');
      for(let i=-1;i<=1;i++)oval(c,20*i,-b.h*.44+i*4,5,9,i%2?'#de6a30':'#f09e39',rust);
      return;
    case 'flame':case 'beacon':
      truss(c,0,-5,39,b.id==='flame'?138:85);
      panel(c,-35,-42,70,42,steel);stripe(c,-33,-31,66,14);
      light(c,0,b.id==='flame'?-145:-92,sun,13);return;
    case 'pack':crates(c,b,steel,alloy);return;
    case 'hulk':
      panel(c,-65,-63,130,57,alloy);
      for(let i=0;i<4;i++)poly(c,[[i*26-51,-60],[i*26-76,-114+11*i],[i*26-32,-62]],steel);
      wheel(c,24,-29,30,red);stripe(c,-56,-54,44,12);return;
    default:reef(c,b,'#4c2532','#984933','#d59963',true);
  }
}
function station(c,b){
  const r=b.w/2;
  switch(b.id){
    case 'bunker':
      for(const x of [-114,114]){
        panel(c,x-36,-141,72,126,steel);
        bars(c,x-24,-85,49,42,9,ink);
        pane(c,x-21,-114,42,18,teal);
        light(c,x,-27,red);
        floor(c,x-43,-151,86,17,chrome);
      }
      poly(c,[[-111,-10],[-83,-152],[-57,-193],[57,-193],[83,-152],[111,-10]],alloy,ink,5);
      poly(c,[[-88,-13],[-69,-139],[-43,-161],[43,-161],[69,-139],[88,-13]],steel,ink,4);
      stripe(c,-70,-145,140,14,'#dc553c');
      panel(c,-59,-125,118,102,coal);
      for(const s of [-1,1]){
        panel(c,s*28-25,-121,50,95,'#53667e');
        line(c,[[s*46,-111],[s*18,-84],[s*19,-57],[s*45,-38]],alloy,7);
      }
      rect(c,-3,-111,6,79,teal);
      label(c,'A',0,-184,5,coal);
      for(let i=0;i<5;i++)floor(c,-66-i*5,-24+i*6,132+i*10,5,alloy);
      rect(c,-141,-158,4,12,steel);rect(c,-124,-163,5,14,steel);
      floor(c,108,-186,5,48,steel);light(c,110,-192,red);
      return;
    case 'radar':case 'dish':{
      const flip=b.id==='radar'?1:-1;
      truss(c,0,-11,52,105);
      at(c,0,-133,()=>{
        c.rotate(flip*.46);
        oval(c,0,0,r*.91,38,chrome,ink,4);oval(c,0,-12,r*.88,26,steel,ink,3);
        line(c,[[-r*.67,-11],[0,-74],[r*.67,-11]],alloy,4);
        pipe(c,[[0,-72],[0,-9]],chrome,6);light(c,0,-72,teal);
      });
      panel(c,-34,-48,68,49,steel);stripe(c,-26,-29,52,12,red);return;
    }
    case 'tunnel':case 'shed':
      panel(c,6-r,-107,b.w-12,104,steel);
      poly(c,[[5-r,-107],[33-r,-128],[r-33,-128],[r-5,-107]],chrome,ink,4);
      panel(c,-43,-85,86,80,coal);
      for(let i=0;i<6;i++)rect(c,-39,-80+i*11,78,8,alloy);
      light(c,0,-98,teal);return;
    case 'plow':
      car(c,0,-11,b.w,'#e8863d',true);
      poly(c,[[23,-28],[59,-34],[68,-3],[31,-3]],chrome);return;
    case 'lid':
      tank(c,0,0,58,50,steel,chrome,red);light(c,0,-53,teal);return;
    case 'pit':case 'scar':
      pit(c,b,steel,chrome);
      for(const j of [-1,0,1])poly(c,[[j*23-15,-16],[j*23+4,-50],[j*23+9,-12]],chrome,ink);
      return;
    case 'post':
      truss(c,0,0,61,106,steel);
      panel(c,-44,-149,88,45,alloy);label(c,'01',0,-142,6,coal);
      light(c,-29,-125,teal);return;
    case 'drum':drums(c,b,steel,red);return;
    default:reef(c,b,'#455471','#7596ab','#d6e6f4',true);
  }
}

function mining(c,b){
  const r=b.w/2;
  switch(b.id){
    case 'shaft':
      truss(c,0,-12,162,183,rust);
      for(const x of [-54,54]){
        wheel(c,x,-194,41,sun);
        rect(c,x-31,-196,3,164,ink);rect(c,x+30,-196,3,164,ink);
      }
      panel(c,-109,-174,218,14,steel);
      stripe(c,-106,-174,212,9);
      panel(c,-60,-148,120,105,coal);
      bars(c,-54,-136,111,85,12,rust);
      rect(c,-44,-89,87,8,gold);
      label(c,'03',0,-128,5);
      panel(c,-99,-39,198,33,steel);
      stripe(c,-79,-32,158,15);
      for(const x of [-91,91])light(c,x,-162,red);
      return;
    case 'entrance':
      poly(c,[[-r,-3],[10-r,-88],[-54,-153],[54,-153],[r-10,-88],[r,-3]],'#a45942',ink,4);
      poly(c,[[-74,-6],[-74,-77],[-44,-125],[44,-125],[74,-77],[74,-6]],ink,alloy,7);
      for(let i=0;i<4;i++)line(c,[[-66+i*13,-12],[-66+i*13,-71],[-38+i*8,-113+i*18],[38-i*8,-113+i*18],[66-i*13,-71],[66-i*13,-12]],'#b16437',4);
      for(const x of [-44,44])line(c,[[x,-1],[x*.18,-60]],chrome,4);
      panel(c,-62,-157,124,39,rust);
      label(c,'ULTOR',0,-152,5);
      for(const x of [-84,84])light(c,x,-74,sun);return;
    case 'crusher':
      truss(c,0,0,95,141,rust);
      poly(c,[[-r,-155],[r,-155],[38,-85],[-38,-85]],alloy,ink,4);
      stripe(c,7-r,-154,b.w-14,13);
      wheel(c,0,-93,40,sun);
      panel(c,-59,-38,118,36,steel);return;
    case 'drill':
      panel(c,5-r,-129,b.w-10,126,steel);
      floor(c,-30,-155,60,99,rust);bars(c,-26,-151,54,76,7,ink);
      poly(c,[[-25,-63],[25,-63],[0,-2]],chrome);
      for(let j=0;j<5;j++)line(c,[[-23+j*4,-54+j*10],[24-j*4,-65+j*10]],ink,4);
      light(c,0,-161,sun);return;
    case 'wagon':case 'loader':
      for(const x of [-44,44])wheel(c,x,-20,20,rust);
      reef(c,{...b,h:119,w:b.w*.79},'#582634','#b94431','#ff8956');
      poly(c,[[-r,-73],[r,-73],[r-20,-31],[19-r,-31]],alloy,ink,3);
      stripe(c,8-r,-71,b.w-16,11);return;
    case 'valve':case 'gear':
      panel(c,9-r,-92,b.w-18,89,steel);wheel(c,0,-54,40,b.id==='valve'?red:gold);return;
    case 'bins':crates(c,b,'#92543f',sun);return;
    default:reef(c,b,'#542033','#b94637','#ff9860',b.id==='seam');
  }
}

const scenery={
  [refinery]:refining,[convoy]:saltRoad,[town]:nevada,[capitol]:washington,
  [ferry]:harbour,[landing]:klendathuArt,[bunker]:station,[mine]:mining
};

// Keep cached props local to the target context. In the atlas the same
// object is painted on a different canvas with and without the barrier.
const layers=new WeakMap();
function prop(c,room,b,time,{player}={}){
  const world=room.universe,draw=b.id==='pass'?barrier:scenery[world];
  const base=b.y+b.h/2;
  c.save();
  c.translate(b.x,base+FOOT);
  if(player&&player.y<base&&player.y>base-286&&Math.abs(player.x-b.x)<=b.w/2+18)c.globalAlpha*=.38;
  let cache=layers.get(c);
  if(!cache){cache=new Map();layers.set(c,cache);}
  const key=world+'-'+b.id+(b.opened?'-open':'');
  let layer=cache.get(key);
  const mid=Math.ceil(b.w/2)+68;
  if(!layer&&c.canvas?.ownerDocument) {
    layer=c.canvas.ownerDocument.createElement('canvas');
    layer.width=2*mid;layer.height=342;
    const brush=layer.getContext('2d');
    brush.translate(mid,299);
    draw(brush,b,world);
    cache.set(key,layer);
  }
  if(layer)c.drawImage(layer,-mid,-299);
  else draw(c,b,world);
  c.restore();
}

// Transient shadows, wakes and gusts sit below the anchored props. No
// changing pixels are baked into an isolated object in the production atlas.
function air(c,room,layout,time,{reducedMotion=false}={}){
  const world=room.universe,t=reducedMotion?0:time,drift=tones[world][5];
  c.save();c.translate(0,FOOT);
  const snow=world===bunker;
  for(let i=0;i<64;i++){
    const x=22+((131*i+17*t)%1825);
    const y=30+(17*i*i+(snow?t*44:1030-(t*12)%1030))%1030;
    rect(c,x,y,world===convoy?14:2+i%4,snow?4:2,drift+'cc');
  }
  if(world===ferry){
    // Three advancing supports cast a branching shadow across the queue.
    const x=1180+Math.sin(t*.36)*101;
    for(const d of [-1,0,1]) {
      const px=x+d*197,py=755+d*41;
      line(c,[[x+116,339],[px+56,569],[px,py]],'#19142763',18);
      oval(c,px,py,22,10,'#19142763');
    }
    for(let i=0;i<32;i++){
      const x=78+(i*297+33*t)%1666,y=110+i*73%406;
      rect(c,x,y,24+i%15,2,'#90d7df97');
    }
  }else if(world===capitol){
    const x=953+Math.sin(.61*t)*226,y=630+Math.cos(.61*t)*64;
    oval(c,x,y,160,63,'#18173756');oval(c,x,y,73,36,'#18173731');
    for(let i=0;i<12;i++){
      const a=i/12*TAU+t*.39;
      oval(c,x+139*Math.cos(a),y+46*Math.sin(a),6,4,'#a8fe9782');
    }
  }else if(world===town){
    for(let i=0;i<53;i++){
      const x=646+(i*133)%308,y=727-(x-646)*.23+22*Math.cos(i*.38);
      rect(c,x,y-9*Math.max(0,Math.sin(t*7+i*.67)),4,4,'#603d3e');
    }
  }else if(world===bunker){
    const x=545+(t*173)%665;
    glow(c,x,660-43*Math.sin(x*.019),36,'#94fdffbd');
  }else if(world===mine||world===refinery){
    for(let i=0;i<18;i++){
      const a=t*3+i*11,x=(world===mine?1007:1105)+Math.cos(a*.5)*41,y=339-((i*37+t*38)%104);
      glow(c,x,y,8,'#ffb84c99');rect(c,x,y,3,4,cream);
    }
  }else{
    for(let i=0;i<18;i++){
      const x=201+(i*307+t*77)%1430,y=350+i*127%621;
      line(c,[[x-42,y+6],[x,y],[x+54,y-4]],drift+'78',3);
    }
  }
  c.restore();
}
const core=(plan,brief,sprites)=>({plan,ground,air,prop,sprites,brief});

export default {
  [refinery]:core(distillery,
    'Sur la piste de la raffinerie le goudron brûlé tranche avec le sol ocre. Remonter les trois chevrons vers la grande citerne, entre le tas de pneus et les colonnes de distillation. La flaque d’huile signale le raccord des deux boucles. À l’ouest le barrage des bidons raccourcit le trajet vers le derrick. La piste d’approvisionnement reste accessible derrière lui.', {
      derrick:'Derrick. Deux longues jambes de métal ocre encadrent un croisillon rouillé, une échelle en façade et une lampe rouge au sommet.',
      tires:'Stock de pneus. Empiler trois colonnes de gommes presque noires à rainures grises, celle du milieu plus haute. Adosser une roue à jante rouille en bas.',
      oil:'Citerne poussiéreuse de la raffinerie. Large cylindre sable à cerclages rouille, coulures brunes, grand cartouche FUEL rouge passé, échelle sur la droite et manomètre en saillie. Deux conduites coudées rejoignent la plinthe hachurée.',
      column:'Distillation. Trois colonnes de hauteurs différentes, deux bleues et une rouille, ceintures jaune soufre, cheminée supérieure allumée et raccord commun chromé.',
      office:'Bureau de pesée. Façade rouille sous une toiture de tôle plate, quatre carreaux turquoise et porte à linteau de sûreté. Fanion écarlate sur le coin gauche.',
      vent:'Évents de la piste haute. Trois fûts trapus à rayures jaunes reliés à mi-corps par un tube en escalier, buse centrale rougeoyante.',
      flank:'Tôle du barrage. Plaque rectangulaire en acier ondulé rouge sombre, renfort de métal clair sur le dessus et bande de danger près du sol.',
      pass:'Barrière des bidons. Deux traverses de métal noir et jaune sous des feux rouges. En position ouverte retirer les lisses et allumer les petits feux verts sur les montants.',
      cans:'Bidons du poste. Deux récipients rouges presque jointifs à doubles bandes crème et bouchons d’acier gris.',
      cart:'Fourgon de la pesée. Petit utilitaire à cabine rouille orienté à droite. Caisson arrière nervuré, liseré blanc et pneus larges.',
      tar:'Cuve de goudron. Flaque circonscrite par une lèvre de terre ferrugineuse. Trois reflets presque blancs donnent l’épaisseur de l’huile.',
      chassis:'Épave de berline. Carrosserie basse en métal violacé, vitrage ardoise et deux roues à jantes délavées. Pare-chocs à l’avant droit.',
      bay:'Fosse du mécanicien. Petit hangar orange nervuré, volet de métal à demi ouvert et roue oubliée à l’intérieur. Fin fanion sur le toit.',
      pile:'Pièces de rechange. Trois caisses en pyramide, étiquettes crème et traverses obliques de bois jaune, larges ombres brun rouge dans les angles.',
      cistern:'Citerne de la piste basse. Cuve d’acier gris aux deux ceintures écarlates, couvercle en ellipse et échelle métallique étroite montant sur sa droite.'
    }),
  [convoy]:core(warRoad,
    'Sur la piste du Porte-Guerre, le vent a poussé le sable jusque sous les roues. Les sillons de pneus des trois pistes se tressent devant le convoi. Traverser par la marche de sel ou prendre la longue courbe qui remonte entre les éperons rocheux. Une traverse à pointes ferme la passe à l’est. À l’extérieur du coude reste un passage plus long vers le plateau.', {
      spire:'Flèche du couchant. Cinq aiguilles de grès taillées en biseau vers le centre avec des tranches orange brûlé sur des ombres de pourpre.',
      bluff:'Butte d’entrée. Blocs de grès roux en escaliers érodés, galets cernés d’ombre au pied et couronnes de lumière sur les méplats.',
      rig:'Citerne de tête du convoi. Dessiner de profil un long réservoir martelé brun et bronze, arceaux d’acier, échelle latérale et pointes sur le dos. Tracteur rouge sombre à droite avec deux échappements, fanion usé et rampe de phares. Marquer cinq pneus sur l’ensemble.',
      poles:'Lances de piste. Trois grands mâts d’acier inclinés vers l’extérieur et plantés dans des roues, lambeaux rouges sur deux mâts et noir sur le dernier.',
      mesa:'Mesa orientale. Pans de roche striés de trois veines sombres. Escarpement central au sommet cassé. Éclats ocre clair éparpillés à la base.',
      ribs:'Côtes fossiles. Sept os ivoire relevés dans le sable, extrémités recourbées vers la droite. L’arête centrale domine les deux dernières.',
      salt:'Banc de sel. Formations basses blanc cassé à revers miel et faces rayées, cristaux disjoints à l’avant du socle.',
      pool:'Fond de saline. Petit œil vert d’eau presque asséché dans une collerette de sel beige. Tracer les stries de lumière en horizontal.',
      minecart:'Réserve du goulet. Deux petits tonneaux rouillés à doubles brides de fer sombres, couvercles en ellipse pâle.',
      pass:'Hérisson de la passe. Deux traverses rouille rayées de noir et un peigne de pointes en métal nu. À l’ouverture les pointes disparaissent avec les traverses et les feux virent au vert.',
      hoodoo:'Cheminée du goulet. Assembler des tables étroites nervurées autour d’une colonne orange plus haute avec reflets crème et pied chocolat.',
      wheel:'Roues abandonnées. Grande jante acier à moitié enfoncée dans le sable. Une petite roue couleur rouille s’appuie à droite.',
      scree:'Éboulis du virage. Pierres cassées en larges éventails de grès strié. Rapprocher les petits éclats bruns à l’avant.',
      fin:'Lame de roche. Prisme rouge sombre souligné de jaune sur l’arête, entouré de quatre dards plus courts de part et d’autre.',
      buggy:'Voiture de poursuite. Berline de tôle bleutée sur pneus noirs, pavillon à quatre pointes, petit fanion de tissu rouge et phare unique visible à droite.'
    }),
  [town]:core(perfection,
    'À Perfection les chemins de gravier et les toits plats s’alignent de chaque côté d’une seule rue goudronnée. Suivre la crête de cailloux qui traverse la double ligne blanche vers l’épicerie. De là, gagner le réservoir ou le moulin. Le passage derrière le foin donne directement sur la route basse. Le détour longe le hangar.', {
      trailer:'Camionnette de camping. Parois d’ivoire, roues noires, caisse de tôle fermée et bande de vitrage horizontale sous une arête saillante.',
      tower:'Château d’eau de Perfection. Cuve couleur pin blond perchée sur une structure croisée à deux jambes. Petit écusson rouge à initiale P, échelle plaquée sur la droite.',
      shop:'Épicerie du village. Façade en longues planches miel, haut fronton rectangulaire peint STORE sur un fond rouille. Auvent de tôle vert pétrole et vitrines bleues à trois carreaux. Faire dépasser une échelle de secours du bord droit du toit.',
      shed:'Remise de la rue. Grand mur de bois rouge, pignon large à faîtière pâle. Deux fenêtres carrées et linteau de sécurité sur l’ouverture obscure.',
      mill:'Éolienne de pompage. Quatorze pales de zinc gris dessus et dessous autour d’un moyeu de fonte rougi, sur un mince treillis métallique brun.',
      truck:'Pick-up des réparateurs. Peinture turquoise, vitre fumée en deux panneaux et pare-chocs chromé. Pneus lisses à revers mauve.',
      mound:'Terrier de gravier soulevé. Trois larges plaques de roche orangée et deux éclats de terre aux bords poussiéreux, strates accentuées à l’ombre.',
      hole:'Trou d’effondrement. Cavité ovale noire dans une couronne de cailloux cassés. Alterner les éclats de lumière beige et le brun humide des cassures.',
      sign:'Panneau de la station. Inscription GAS en crème sur une plaque rouge. Deux montants gris et des traverses croisées à la base.',
      hay:'Livraison de fourrage. Trois ballots cubiques à fortes diagonales paille, face brun jaune et étiquettes blanches sur les angles.',
      pass:'Portillon du potager. Pieux de bois entre deux rails horizontaux, contreventement en planche beige. À l’ouverture dégager le sol entre les deux poteaux à lampes vertes.',
      tank:'Petit réservoir du jardin. Fût rouge à deux brides bleu clair et couvercle blanc à cerne sombre, étroit et vu légèrement de dessus.',
      pump:'Pompes à essence. Deux distributeurs rouges sur un socle plat, cadrans ivoire, coiffes blanches et longs tuyaux de caoutchouc à droite.',
      cactus:'Cactus de bord de route. Trois bras vert bouteille à articulations anguleuses. Ligne de lumière jaune sur le tronc et fleur rouge au bout du bras vertical.',
      boulder:'Refuge du plateau. Grands rochers hauts couleur pierre de lave, ombres bordeaux et reflets bruns, plate-forme de pierre claire au sommet.'
    }),
  [capitol]:core(rotunda,
    'Sur les pelouses du Capitole à Washington, six allées en diagonale traversent le dessin rectiligne du jardin. Remonter les étoiles du mail central entre les deux parterres en losange. L’ombre d’une soucoupe glisse sur les dalles, loin des lampes du jardin. La grille du bassin crée un raccourci à l’ouest de la rotonde.', {
      obelisk:'Obélisque du bassin. Flèche de pierre effilée en deux faces, blanc crème à gauche et bleu d’ombre à droite. Poser sur un socle à pilastres.',
      wing:'Pavillon de l’aile ouest. Fronton triangulaire en pierre claire marqué d’une étoile bleue. File de colonnes à chapiteaux blancs et marches basses.',
      dome:'Rotonde du Capitole. Deux ailes à colonnade en marbre, un pavillon central en saillie et un fronton étoilé sous la grande coupole nervurée. Surmonter le lanternon d’une petite boule d’or et placer les fanions rouges aux deux extrémités.',
      senate:'Pavillon du Sénat. Étoile bleue centrée sous le fronton crème, colonnes claires sur le mur gris et triple emmarchement de pierre.',
      saucer:'Disque en approche. Soucoupe de métal lissé à bulle cyan, frange de petits feux alternant jaune et vert, lueur au sol sous le moteur central.',
      pond:'Bassin du Capitole. Eau azur dans une double margelle de pierre gris clair. Strier la surface de quelques traits de ciel blanc.',
      lamp:'Réverbère du jardin. Deux globes ambrés en relief sous une traverse de fer vert sombre. Support à pied large.',
      blast:'Impact sur le gazon. Cercle de blocs rouge brique et orangés autour d’un trou noir hanté d’un reflet vert acide.',
      canopy:'Massif du portillon. Tronc court encadré par trois touffes de feuillage arrondi, avec un reflet vert tendre sur le sommet.',
      pass:'Grille du parc. Sept barreaux verts à fers de lance dorés, deux montants de pierre coiffés de boules de laiton. Rétracter la grille entre les montants pour l’état ouvert.',
      statue:'Monument du square. Médaillon de bronze oxydé à couronne rayonnante sur un dé rectangulaire de marbre et une petite base à colonnes.',
      flag:'Pavillon de l’avenue. Étoile crème dans un carré bleu, rayures rouges et blanches, mât chromé sur un socle gris.',
      band:'Kiosque militaire. Toit pyramidal en cuivre patiné, auvent jaune et drapeau au sommet. Fine structure de pierre blanc crème.',
      disc:'Disque échoué. Coque d’acier bleu basculée à droite, coupole turquoise et phares jaunes et verts au ras de la pelouse.'
    }),
  [ferry]:core(bayonne,
    'Sur les quais de Bayonne les lames des pontons cèdent la place au bitume trempé. Deux files de véhicules montent vers la proue éclairée du bac. Entre les chevrons jaunes glisse une ombre à trois jambes. La barrière derrière les camions libère un deuxième accès au sud. Le quai reste ouvert sous les grues.', {
      crane:'Grue de chargement. Pylône croisé jaune, cabine latérale vitrée et flèche horizontale en treillis. Suspendre un crochet courbe à droite.',
      station:'Gare maritime. Façade de brique, corniche bleue et inscription FERRY claire sur un panneau sombre. Guichet à quatre carreaux fumés et porte double en bas.',
      boat:'Bac à voitures. Étrave large et bleue de face avec bande rouge et liston clair. Rampe métallique nervurée abaissée sous la lettre B. Deux cheminées latérales, timonerie vitrée en retrait et fin mât radio à feu rouge.',
      dock:'Ducs-d’Albe. Deux grands pieux de bois brun à cerclage pâle dépassent du quai. Les relier par une courte aussière claire.',
      freight:'Fret de la rive. Deux grands conteneurs en tôle nervurée, rouge au-dessus du bleu. Plaques de destination ivoire alignées à gauche.',
      top:'Grue d’appoint. Fût roux en croisillons, vitrage gris et flèche jaune légèrement surélevée à gauche. Câble sombre à crochet de métal.',
      anchor:'Ancre sur le quai. Anneau supérieur percé d’un trou sombre, traverse gris bleu, deux pattes ouvertes en U avec cassures anguleuses.',
      truck:'Voiture de service. Utilitaire jaune à caisse nervurée, pare-chocs gris clair et vitrage bleui à droite.',
      rail:'Conteneurs de la ligne. Caisses rectangulaires bleu profond et rouge, tôle à rainures verticales sous des cornières claires.',
      jetty:'Colis du ponton. Paire de caisses en lattes brunes avec traverse claire et coins de métal sombre.',
      ticket:'Guichet de la file B. Lettre B sur le caisson du toit, rang de quatre hublots carrés et seuil de métal à deux vantaux.',
      lorry:'Poids lourd en attente. Petite cabine rouge, vitrage sombre et caisson strié, petites roues noires à jantes de métal.',
      car:'Dernière berline. Toit gris perle et bande de flanc blanche, nez orienté vers la droite. À dessiner basse sur ses roues en acier.',
      pass:'Barrière d’embarquement. Deux bandes diagonales noires et blanches sur montants bleu acier. Relever les traverses et le disque rouge à l’ouverture pour laisser un vide entre les montants verts.',
      bollard:'Bollards du ponton. Deux fûts trapus de bois ferré à ligne rouge, encore retenus par un câble brun clair à la base.'
    }),
  [landing]:core(klendathu,
    'Dans la plaine de Klendathu, suivre les marques du souffle des moteurs autour du H peint sur l’octogone. Le chemin entre le ventre de la navette et les nids rejoint la ligne des crêtes. À droite, les griffes de roche abritent un passage direct vers l’extraction. Contourner les feux de position pour passer par la corniche extérieure.', {
      lance:'Épine de la corniche. Gerbe de lames brunes aux plans de coupe orangés. Incliner les plus courtes vers la roche centrale.',
      nest:'Nid de la plaine. Bouche ovale de terre ouverte, galets de lave et trois œufs ambrés au fond presque noir.',
      shuttle:'Navette de débarquement. Cabine anguleuse blindée, pare-brise bleu en trois parties, deux moteurs ronds à halo turquoise et deux hautes dérives. Poser la rampe sous la marque 01 et rappeler le jaune des bandes sur les patins.',
      spear:'Pique orientale. Pans de roche rabattus vers une pointe rouge sombre, reflets orangés et arêtes tranchantes en éventail.',
      spire:'Flèche du plateau. Dard de lave surmontant quatre éclats plus courts, ombres bordeaux et face ocre éclairée vers la gauche.',
      flame:'Feu de position. Petite tour en croisillons avec lentille orange incandescente à son extrémité et caisson de signalisation rayé au niveau du sol.',
      pack:'Colis largués. Trois caisses de transport bleu nuit et gris clair, raidisseurs obliques et petits scellés couleur crème.',
      shell:'Coque de pierre. Écailles étroites de roche rouge jaillissant de la terre le long du passage, petites facettes couleur ambre.',
      pass:'Grille d’extraction. Trois rayons or horizontaux avec cœur incandescent. Couper les traits et garder les plots à lampes vertes pour le passage ouvert.',
      fang:'Croc du seuil. Roche tranchante brun rouge et ocre en cinq pointes, l’une longue et quatre plus courtes.',
      crack:'Faille de la crête. Petite bouche noire cerclée de roches rouille avec quelques graines translucides orangées à l’intérieur.',
      beacon:'Balise au sol. Treillis court, lampe sphérique orange et bloc de batteries souligné de jaune et de noir.',
      crater:'Cratère de ponte. Large fosse noire dans une margelle de pierre rouge, trois formes ovoïdes orangées sur fond noir.',
      hulk:'Fragment de fuselage. Quatre pointes de métal arraché sur le dessus du carter gris. Turbine à moyeu rouge sur la droite.',
      teeth:'Dents du versant sud. Cinq pointes serrées à faces de grès roux et arêtes luisantes, gravats noirs au pied.'
    }),
  [bunker]:core(alamo,
    'À New Alamo, les tranchées de tôle contournent les îlots de glace sale. Deux antennes inclinées se répondent de chaque côté de l’abri des sentinelles. La ligne des sifflements traverse la cour glacée en biais. Prendre le fossé derrière les caisses si le rayon du flanc ouest coupe le retour.', {
      tunnel:'Tunnel de service. Panneau de métal bleu ardoise sous un toit blanc biseauté. Porte à rideau strié et petite veilleuse cyan.',
      dish:'Parabole ouest. Vasque d’acier inclinée à gauche, réflecteur sombre et tige lumineuse à trois appuis. Pied en croisillons et socle rayé rouge et noir.',
      bunker:'Abri des sentinelles. Casemate en métal bleu gris, haute porte à deux panneaux en biseau scellés par un trait de lumière cyan. Deux blocs de meurtrières grillagées, antenne rouge à droite et escalier de cinq marches.',
      radar:'Parabole est. Antenne inclinée à droite avec disque gris bleuté et émetteur cyan. Coffret blindé à marquage rouge à la base.',
      shed:'Entrepôt de veille. Porte blindée en six segments gris sous une lampe cyan. Couverture de neige en biseau sur la tôle sombre.',
      plow:'Chasse-neige. Camion court orange à vitrage sombre, lame de métal grise en biais devant la roue droite.',
      ridge:'Glace de la faille. Hauts cristaux bleu ardoise à sommet blanchâtre, trois dards superposés et petits éclats au sol.',
      pass:'Rideau de sécurité. Trois faisceaux de lumière bleu glacier et signal rouge d’interdiction au centre. Laisser seulement les deux pylônes à feux verts après ouverture.',
      lid:'Capsule de surveillance. Cylindre bas de métal gris à ceinture rouge, veilleuse turquoise sur le couvercle.',
      scar:'Tranchée déchirée. Grande entaille horizontale à rebord de béton gelé. Trois pointes de métal s’en détachent.',
      post:'Poste de garde 01. Deux jambes renforcées par un réseau de diagonales. Plaque supérieure en acier, numéro sombre et lampe témoin bleue.',
      pit:'Terrier sous la neige. Trou noir aux lèvres gris bleu et pointes de métal froid dépassant des gravats.',
      drum:'Réserve du secteur sud. Trois bidons de tôle sombre à deux bandes rouges et couvercle gris métallique.',
      ice:'Congère de la sortie. Lames larges de glace bleutée sous un éclairage blanc, reflets froids à la pointe des arêtes.'
    }),
  [mine]:core(ultor,
    'Dans la mine martienne, les rails relient le portail du tunnel à la cage du puits 03. Chercher le grand aiguillage où les voies se croisent près du triangle jaune. Les wagonnets restent en retrait sur les bas-côtés. Au sud, l’accès par la trémie évite la marche le long du filon rouge.', {
      ore:'Filon brut. Roches de fer rouge aux faces de coupe orange et veines brun sombre. Fragments clairs au pied.',
      crusher:'Concasseur. Grand entonnoir gris rayé de jaune, disque central à moyeu orange, deux montants de treillis rouille posés sur une semelle bleue.',
      entrance:'Bouche de la galerie. Plaque ULTOR au-dessus du portail brun découpé en trapèze. Renforts emboîtés dans la pénombre et deux rails filant en profondeur entre les feux de côté.',
      shaft:'Chevalement du puits 03. Deux grands réas de métal autour de moyeux jaunes au-dessus d’une poutre hachurée. Suspendre la cage numérotée à barres de fer rouges entre les deux jambages rouille. Deux feux latéraux et socle de sûreté.',
      seam:'Veine à découvert. Éclats de roche martienne acérés, facettes rouge orangé sur une masse de brun sombre.',
      drill:'Foreuse du front de taille. Boîtier bleu nuit, corps rouge nervuré et pointe d’acier verticale à stries obliques sur la partie inférieure.',
      wagon:'Wagonnet chargé. Caisse de tôle grise en trapèze sur deux petites roues rouille, grosses pierres rouges au-dessus du liseré de sûreté.',
      valve:'Vanne du réseau. Grand volant rouge à huit perforations et moyeu crème devant un caisson de métal bleuté.',
      stone:'Bloc de minerai. Dalles érodées aux fines strates foncées, sommet orangé aplati et petits éclats à l’avant.',
      bins:'Réserves du tri. Pyramide de trois boîtes brun rouge à croisillons jaune orangé et petites étiquettes ivoire.',
      gear:'Carter d’engrenage. Disque jaune à couronne de caoutchouc foncé, rivets noirs et axe crème sur un panneau d’acier.',
      pass:'Barrage du monte-charge. Lisses horizontales à bandes noires et orange entre deux montants à lampe. Dégager les rails et garder les montants éclairés en vert en position ouverte.',
      loader:'Benne de chargement. Deux roues de métal en retrait sous une trémie trapézoïdale à marquage oblique. Blocs de minerai martien sur le dessus.'
    })
};
