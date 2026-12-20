import { TAU, cream, gold, ink, rect, line, poly, oval, glow, floor, at } from './mosaicFacadeBrushes.js';
import { path, block, run, site } from './mosaicStreetPlans.js';
import { STREET_ROUTES } from './mosaicStreetRoutes.js';
import { MOSAIC_PERSON_FOOT_OFFSET as FOOT } from './mosaicCityRuntime.js';
import { drawBiomeGround } from './mosaicBiomeGround.js';

const ice='Ice Age', mind='Inside Out', felt='LittleBigPlanet', snow='Pingu';
const lawn='Plants vs. Zombies', sand='Rugrats', iron='The Brave Little Toaster', rain='Zak et Crysta';
const bed=(id,...args)=>block(id,'planter',...args);
const slab=(id,...args)=>block(id,'plinth',...args);
const tall=(id,...args)=>block(id,'tower',...args);
const hut=(id,...args)=>block(id,'kiosk',...args);
const motor=(id,...args)=>block(id,'turbine',...args);
const gate=(x,y,w=98)=>block('pass','gate',x,y,w,42);
const race=(world,trail,...indices)=>run(...STREET_ROUTES[world].slice(3),...indices.map(i=>trail[i]));

// Retreating ice leaves two traverses around a fractured glacial shelf.
function migration() {
  const rim=[[180,245],[315,111],[566,111],[676,221],[834,251],[974,111],[1201,111],[1398,259],[1634,161],[1740,245]];
  return {
    landmarks:[
      tall('spur',270,405,235,174),bed('firs',535,404,138,169),
      tall('arch',881,432,325,153),tall('tooth',1171,428,157,179),
      slab('shelf',1485,434,236,176),bed('ridge',798,105,143,88),
      slab('cairn',547,224,129,65),slab('tusks',265,641,215,97),
      gate(450,653,122),slab('slab',490,920,176,112),
      tall('serac',687,899,139,112),bed('shrub',1101,914,134,88),
      slab('lagoon',1400,919,228,116),tall('summit',1654,687,98,125)
    ],
    sites:[site('A',315,111,'Passage des pins','Pine crossing'),site('B',1740,812,'Col des séracs','Serac pass')],
    flow:race(ice,rim,1,3,5,7,8),
    paths:[
      path('great-ridge',88,...rim),
      path('west',65,[180,245],[91,350],[91,877],[257,1040],[1740,1040],[1740,245]),
      path('west-rift',73,[315,111],[434,229],[434,537],[450,568],[450,745],[339,865],[339,1040]),
      path('foothills',69,[91,537],[434,537],[662,563],[734,586],[943,587],[1068,553],[1418,553],[1634,590],[1740,495]),
      path('notch',59,[676,221],[662,563]),
      path('canyon',54,[1201,111],[1068,244],[1068,553]),
      path('plateau',81,[1398,259],[1300,280],[1326,553]),
      path('slope',64,[1634,161],[1688,320],[1688,540],[1634,590]),
      path('herd',111,[91,877],[288,803],[450,745],[621,705],[776,764],[971,701],[1165,735],[1376,819],[1576,819],[1740,812]),
      path('cross',67,[734,586],[825,677],[776,764],[825,835],[825,1040]),
      path('trunk',57,[943,587],[971,701],[1027,767],[972,828],[972,1040]),
      path('horn',67,[1418,553],[1305,655],[1165,735],[1235,848],[1235,1040]),
      path('bend',62,[1418,553],[1552,688],[1576,819],[1576,1040])
    ]
  };
}

// A distributor over the podium sends each track to its own bank of memories.
function memories() {
  const loops=[[180,245],[315,153],[525,153],[615,243],[743,243],[897,89],[1054,89],[1208,243],[1340,243],[1451,132],[1627,132],[1740,245]];
  return {
    landmarks:[
      tall('bubbles',205,400,163,148),tall('blue',473,418,217,192),
      motor('panel',847,432,365,156),tall('red',1180,423,162,183),
      tall('shelf',1451,412,183,152),tall('tube',1667,425,105,147),
      slab('track',236,652,195,96),gate(1598,669,109),
      motor('arm',1487,669,95,111),motor('peg',1694,653,45,125),
      slab('dome',320,922,238,141),slab('guide',657,921,169,100),
      motor('reader',1083,926,155,100),tall('green',1357,926,177,106),
      slab('packet',795,73,95,64)
    ],
    sites:[site('A',897,89,'Aiguilleur des couleurs','Colour switch'),site('B',1740,812,'Sortie du tube','Tube outlet')],
    flow:race(mind,loops,1,3,5,7,9),
    paths:[
      path('rail',67,...loops),
      path('wing',59,[180,245],[73,340],[73,925],[182,1040],[1740,1040],[1740,245]),
      path('feed',56,[315,153],[321,512],[396,587],[558,587],[594,557],[1097,557],[1140,592],[1320,592],[1403,538],[1740,538]),
      path('azure',56,[615,243],[626,384],[626,557]),
      path('red',58,[1054,89],[1064,552],[1064,557]),
      path('violet',63,[1340,243],[1310,316],[1310,592]),
      path('pass',60,[1627,132],[1598,288],[1598,812]),
      path('branch',53,[321,512],[241,552],[73,552]),
      path('belt',69,[73,726],[404,795],[544,795],[703,723],[954,723],[1121,796],[1336,796],[1457,812],[1740,812]),
      path('memory',57,[396,587],[404,795],[511,886],[511,1040]),
      path('podium',85,[558,587],[703,723],[822,804],[822,1040]),
      path('sweep',68,[1320,592],[1244,652],[1121,796],[1225,902],[1225,1040]),
      path('core',86,[846,557],[846,723]),
      path('joy',57,[1140,592],[954,723],[950,1040]),
      path('dock',54,[1598,812],[1598,1040])
    ]
  };
}

function sewing() {
  const loops=[[180,245],[285,245],[401,129],[608,129],[730,251],[893,251],[1006,138],[1185,138],[1318,271],[1490,271],[1627,134],[1740,245]];
  return {
    landmarks:[
      hut('hut',213,427,168,173),tall('windmill',490,415,206,151),
      hut('curtain',842,438,331,155),tall('balloon',1170,434,166,155),
      bed('stalk',1473,439,181,173),bed('petal',1706,412,100,122),
      motor('spool',764,111,135,81),bed('hill',1352,116,141,111),
      slab('lace',193,648,156,121),gate(342,654,102),motor('pin',446,654,88,102),
      hut('tent',269,932,217,125),slab('thread',655,915,157,93),
      motor('wheel',1084,925,160,103),bed('patch',1530,676,184,149)
    ],
    sites:[site('A',180,245,'Sachet de boutons','Button pouch'),site('B',1490,1040,'Pelote du jardin','Garden yarn ball')],
    flow:race(felt,loops,2,4,6,8,10),
    paths:[
      path('seam',66,...loops),
      path('outline',53,[180,245],[59,368],[59,1040],[1740,1040],[1740,812],[1820,714],[1820,325],[1740,245]),
      path('string',62,[59,548],[342,548],[342,794],[59,794]),
      path('ribbon',58,[285,245],[342,297],[342,548],[622,548],[836,597],[1057,548],[1342,548],[1452,575],[1820,575]),
      path('lever',61,[608,129],[638,302],[622,548]),
      path('fan',59,[1185,138],[1057,277],[1057,548]),
      path('paper',52,[1318,271],[1328,396],[1342,548]),
      path('sky',58,[1627,134],[1627,548],[1709,630],[1709,812]),
      path('stitch',80,[342,794],[428,727],[622,727],[717,812],[972,812],[1057,727],[1231,727],[1354,812],[1740,812]),
      path('button',78,[836,597],[836,812],[836,1040]),
      path('pin',53,[622,548],[520,677],[520,727],[491,825],[491,1040]),
      path('kite',62,[1057,548],[1057,727],[939,900],[939,1040]),
      path('draw',55,[1342,548],[1231,727],[1231,1040]),
      path('trace',69,[1490,812],[1490,1040])
    ]
  };
}

function fishing() {
  const sleigh=[[180,245],[339,116],[560,206],[704,206],[889,110],[1067,110],[1264,248],[1456,130],[1607,130],[1740,245]];
  return {
    landmarks:[
      tall('wall',256,403,227,144),hut('post',558,430,210,177),
      hut('igloo',887,427,301,151),hut('shed',1199,416,147,168),
      tall('flag',1507,400,186,149),slab('sledge',1212,86,103,67),
      slab('hole',988,650,99,86),slab('tackle',265,622,163,125),
      slab('fish',1671,669,89,167),gate(1558,670,109),
      slab('float',299,913,172,111),hut('school',617,922,209,94),
      slab('drift',1124,925,192,107),tall('beacon',1436,931,145,91)
    ],
    sites:[site('A',339,116,'Bureau du courrier','Mail office'),site('B',1740,812,'Passage des traîneaux','Sledge lane')],
    flow:race(snow,sleigh,1,3,5,6,8),
    paths:[
      path('slide',81,...sleigh),path('edge',60,[180,245],[68,388],[68,937],[183,1040],[1740,1040],[1740,245]),
      path('ice',59,[339,116],[415,265],[415,700],[314,779],[68,779]),
      path('rail',65,[704,206],[704,539],[551,584],[416,523],[68,523]),
      path('path',63,[1456,130],[1345,305],[1345,539],[1142,565],[1075,540],[704,539]),
      path('beach',61,[1067,110],[1093,244],[1093,540]),
      path('coast',67,[1345,539],[1508,539],[1558,612],[1558,812]),
      path('ice-hole',61,[415,700],[525,772],[764,783],[868,834],[1165,772],[1477,812],[1740,812]),
      path('hole',56,[868,834],[866,608],[955,557],[1075,557],[1132,661],[1165,772]),
      path('flume',58,[551,584],[525,772],[463,865],[463,1040]),
      path('post',64,[764,783],[794,891],[794,1040]),
      path('cross',59,[1345,539],[1369,692],[1307,815],[1307,1040]),
      path('basket',56,[1740,507],[1508,539]),
      path('homes',54,[1477,812],[1656,906],[1656,1040])
    ]
  };
}

function flowers() {
  const edge=[[180,245],[301,245],[395,151],[650,151],[744,245],[901,245],[993,153],[1235,153],[1327,245],[1537,245],[1620,162],[1740,245]];
  return {
    landmarks:[
      hut('porch',212,395,192,201),bed('fence',482,427,193,142),
      bed('sun',782,437,266,145),hut('barn',1121,434,213,163),
      bed('hedge',1425,446,145,131),slab('stone',1642,417,125,155),
      bed('seed',823,104,144,72),bed('tree',1394,102,138,76),
      bed('roses',160,639,108,119),gate(269,638,94),
      motor('mower',400,651,131,102),slab('crypt',1626,663,153,155),
      bed('daisies',311,920,189,111),hut('box',632,921,176,112),
      bed('garden',1112,911,194,108),slab('tomb',1413,934,203,88)
    ],
    sites:[site('A',395,151,'Coin des semis','Seedling corner'),site('B',1740,812,'Haie du cimetière','Graveyard hedge')],
    flow:race(lawn,edge,2,4,6,8,10),
    paths:[
      path('rail',68,...edge),
      path('wall',54,[180,245],[63,245],[63,1040],[1740,1040],[1740,245]),
      path('border',62,[63,540],[612,540],[694,596],[886,596],[956,540],[1740,540]),
      path('sun',81,[63,771],[303,771],[475,808],[730,808],[799,740],[1015,740],[1090,808],[1740,808]),
      path('cross',48,[269,540],[269,771]),
      path('patio',57,[395,151],[354,192],[354,540]),
      path('lawn',54,[650,151],[612,293],[612,540],[532,690],[532,808],[493,847],[493,1040]),
      path('sunflower',76,[799,596],[799,740],[799,1040]),
      path('garden',59,[993,153],[956,245],[956,540],[956,740],[956,1040]),
      path('house',66,[1327,245],[1275,301],[1275,808],[1264,903],[1264,1040]),
      path('shed',49,[1537,245],[1537,540],[1508,657],[1508,808],[1588,897],[1588,1040]),
      path('row',55,[1275,687],[1508,657]),
      path('trim',49,[956,540],[1015,740])
    ]
  };
}

function yard() {
  const tyre=[[180,245],[352,130],[531,130],[683,282],[847,282],[1044,85],[1209,85],[1370,246],[1592,116],[1740,245]];
  return {
    landmarks:[
      bed('grass',264,429,197,173),tall('slide',533,426,181,173),
      slab('sand',868,429,348,149),hut('bucket',1180,423,171,182),
      tall('castle',1472,433,206,173),bed('stem',1664,408,109,155),
      slab('chalk',790,115,171,110),motor('hoop',1411,88,124,89),
      slab('marbles',222,637,157,101),slab('ball',410,638,100,86),
      motor('car',1624,648,131,109),slab('brick',259,926,189,123),
      bed('blade',640,923,154,107),slab('teacup',1064,918,107,96),
      gate(1207,931,134),bed('leaf',1387,920,183,120)
    ],
    sites:[site('A',1044,85,'Circuit à la craie','Chalk circuit'),site('B',1740,812,'Sommet du toboggan','Slide summit')],
    flow:race(sand,tyre,1,3,5,7,8),
    paths:[
      path('tyre',75,...tyre),
      path('swing',57,[180,245],[68,367],[68,831],[117,880],[117,1040],[1740,1040],[1740,245]),
      path('jump',56,[352,130],[403,181],[403,543],[68,543]),
      path('marks',69,[683,282],[662,323],[662,552],[551,595],[403,543]),
      path('pails',56,[1209,85],[1066,228],[1066,557],[1267,557],[1321,503],[1321,295],[1370,246]),
      path('ledge',58,[1321,503],[1377,559],[1740,559]),
      path('pit',101,[662,552],[815,604],[1066,557]),
      path('patrol',61,[68,764],[288,764],[429,807],[634,756],[829,813],[1016,771],[1189,813],[1365,813],[1519,741],[1740,812]),
      path('home',62,[551,595],[515,717],[429,807],[478,917],[478,1040]),
      path('steps',76,[815,604],[829,813],[783,921],[783,1040]),
      path('pail',65,[1066,557],[945,678],[1016,771],[945,842],[945,1040]),
      path('leaf',58,[1267,557],[1189,813],[1207,831],[1207,1040]),
      path('ramp',71,[1377,559],[1519,741],[1582,824],[1582,1040])
    ]
  };
}

function scrap() {
  const tracks=[[180,245],[321,245],[321,117],[573,117],[573,250],[796,250],[964,82],[1188,82],[1188,212],[1374,212],[1509,77],[1630,77],[1740,245]];
  return {
    landmarks:[
      hut('office',215,419,188,177),motor('hoist',492,434,163,164),
      motor('press',815,433,322,168),motor('radio',1143,435,185,173),
      slab('wreck',1462,424,187,154),slab('heap',1653,414,114,153),
      slab('cube',726,108,168,88),slab('bales',1322,92,147,69),
      slab('hold',243,638,164,124),gate(400,645,129),
      slab('tires',1541,661,146,153),motor('spool',238,916,197,125),
      slab('axle',619,902,172,111),slab('scrap',1108,922,175,102),
      motor('chute',1451,915,178,101)
    ],
    sites:[site('A',321,117,'Crochet de la grue','Crane hook'),site('B',1633,1040,'Sortie des épaves','Wreck exit')],
    flow:race(iron,tracks,2,4,6,9,11),
    paths:[
      path('tram',60,...tracks),
      path('enclosure',62,[180,245],[68,245],[68,1040],[1740,1040],[1740,245]),
      path('shunt',55,[321,245],[359,283],[359,548],[68,548]),
      path('chute',82,[359,548],[585,548],[655,618],[969,618],[1027,560],[1740,560]),
      path('lift',59,[573,250],[610,287],[610,573]),
      path('sheet',53,[1188,212],[1008,286],[1008,579]),
      path('arm',57,[1374,212],[1273,311],[1273,560]),
      path('hopper',57,[359,548],[400,589],[400,786]),
      path('scrap',71,[68,786],[636,786],[696,726],[965,726],[1051,812],[1740,812]),
      path('conveyor',97,[812,618],[812,1040]),
      path('belts',52,[1273,560],[1273,1040]),
      path('tire',59,[1397,560],[1397,747],[1485,812],[1633,812],[1633,1040]),
      path('west',64,[655,618],[500,773],[500,1040]),
      path('machine',52,[969,618],[965,726],[965,1040])
    ]
  };
}

function glade() {
  const waterfall=[[180,245],[299,132],[497,102],[669,189],[773,248],[924,107],[1130,136],[1222,246],[1449,246],[1576,110],[1740,245]];
  return {
    landmarks:[
      tall('cliff',237,415,158,144),bed('fern',480,407,176,185),
      tall('tree',853,436,345,151),bed('orchid',1203,431,149,184),
      slab('fell',1457,426,162,165),motor('blade',1655,420,112,173),
      bed('bud',758,99,104,79),bed('nest',1306,108,136,82),
      slab('pool',213,620,170,146),bed('sprout',432,659,105,103),
      bed('reeds',292,916,216,122),slab('cap',625,912,165,96),
      bed('grove',1115,907,170,104),slab('stump',1484,914,161,96),
      gate(1569,654,117),slab('logs',1687,658,95,115)
    ],
    sites:[site('A',180,245,'Source des fougères','Fern spring'),site('B',1740,812,'Limite de la coupe','Felling boundary')],
    flow:race(rain,waterfall,1,3,5,7,9),
    paths:[
      path('stream',77,...waterfall),
      path('edge',54,[180,245],[74,401],[64,802],[154,879],[154,1040],[1740,1040],[1740,812],[1820,710],[1820,393],[1740,245]),
      path('rift',53,[299,132],[359,280],[337,548],[337,691],[257,771],[64,802]),
      path('fall',69,[669,189],[618,359],[618,551],[463,553],[337,548]),
      path('shelf',63,[1130,136],[1069,306],[1069,552],[898,591],[760,590],[618,551]),
      path('flower',55,[1222,246],[1327,319],[1327,536],[1181,581],[1069,552]),
      path('scar',81,[1576,110],[1576,551],[1569,812],[1740,812]),
      path('bank',51,[1327,536],[1576,551],[1820,548]),
      path('lower',62,[257,771],[498,807],[593,742],[758,718],[961,817],[1166,762],[1367,849],[1569,812]),
      path('circle',65,[760,590],[674,675],[758,718],[856,736],[966,656],[898,591]),
      path('root',54,[618,551],[593,742],[487,887],[487,1040]),
      path('river',62,[758,718],[805,811],[805,1040]),
      path('moss',55,[1181,581],[1166,762],[1281,869],[1281,1040]),
      path('timber',55,[1327,536],[1367,849]),
      path('sawdust',69,[1569,812],[1655,935],[1655,1040])
    ]
  };
}

const white='#fffbee', cyan='#77f7ff', amber='#ffab4b', red='#e3534a', blue='#467dcc';
const navy='#223962', wood='#9d5940', steel='#58677a', jade='#286959', leaf='#7bbe51';
const magenta='#c25091', violet='#524299', orchid='#e5b6ff', frost='#daf8ff';
const tracks={
  [ice]:['#4685ae','#a9deeb','#32668e','#e7fafc','#bde9ef'],
  [mind]:['#232149','#422e72','#160e41','#c283c7','#563488'],
  [felt]:['#7c483c','#cc8353','#643033','#ffdda3','#d78f5a'],
  [snow]:['#3b83ad','#8ac9e6','#5896bc','#f9ffff','#b6edfa'],
  [lawn]:['#416638','#78a94e','#3e713e','#a6ca63','#7cba51'],
  [sand]:['#bd794f','#fbc875','#aa6333','#fff1ad','#f4be6c'],
  [iron]:['#372f3a','#624844','#231c2f','#b07b56','#715552'],
  [rain]:['#123645','#186154','#11322b','#58a961','#256d4d']
};

function glint(c,x,y,w,col=white) {
  rect(c,x-1,y-w,3,2*w,col);rect(c,x-w,y-1,2*w,3,col);
  rect(c,x-3,y-3,6,6,col);
}
function ribbon(c,points,width,shadow,paint,highlight=cream){
  line(c,points,ink,width+5);line(c,points,shadow,width);
  line(c,points,paint,width*.7);
  if(highlight)line(c,points,highlight,width*.14);
}
function lens(c,x,y,r,colour){
  oval(c,x,y,r,r,colour,ink,2);
  oval(c,x,y+r*.25,r*.87,r*.68,'#260f472c');
  oval(c,x-r*.21,y-r*.30,r*.58,r*.47,'#ffffff2c');
  oval(c,x-r*.35,y-r*.44,r*.24,r*.18,white);
  if(r>13)oval(c,x+r*.23,y+r*.42,r*.23,r*.12,'#fffae07d');
}
function button(c,x,y,r,colour){
  oval(c,x,y+4,r+2,r,ink);
  oval(c,x,y,r,r,colour,ink,3);oval(c,x,y-1,r-4,r-4,null,'#fff6b270',2);
  oval(c,x,y,r*.63,r*.63,'#28194661',ink);
  for(const i of [-1,1])for(const j of [-1,1])oval(c,x+i*r*.24,y+j*r*.24,3,3,ink);
  line(c,[[x-r*.24,y-r*.24],[x+r*.24,y+r*.24]],white,3);
  line(c,[[x-r*.24,y+r*.24],[x+r*.24,y-r*.24]],white,3);
}
function seam(c,points,colour=cream,step=12){
  for(let i=1;i<points.length;i++){
    const [x,y]=points[i-1],[u,v]=points[i],len=Math.hypot(u-x,v-y);
    at(c,x,y,()=>{
      c.rotate(Math.atan2(v-y,u-x));
      for(let d=0;d<len-5;d+=step){
        rect(c,d-1,-1,step*.66+2,4,'#29183188');
        rect(c,d,-2,step*.66,3,colour);
      }
    });
  }
}
function fracture(c,points,width){
  line(c,points,frost,width+14);
  line(c,points,'#4381a6',width+6);line(c,points,navy,width);
  for(let i=1;i<points.length;i++){
    const [x,y]=points[i-1],[u,v]=points[i];
    at(c,x,y,()=>{
      c.rotate(Math.atan2(v-y,u-x));
      for(let d=2;d<Math.hypot(u-x,v-y)-10;d+=19) {
        poly(c,[[d,-width*.5],[d+8,width*.12*Math.sin(d)],[d+16,-width*.5]],'#5badc9',null);
      }
    });
  }
}
function backcloth(c,world) {
  const [base,face]=tracks[world];
  rect(c,12,10,1870,1078,base);
  if(world===ice||world===snow) {
    rect(c,15,12,1864,1074,face);
    for(let i=0;i<200;i++){
      const x=35+(i*631)%1800,y=42+(i*349)%994;
      if(world===ice){
        poly(c,[[x-52,y+13],[x+42,y-28],[x+61,y+4],[x+12,y+30]],i%2?'#ffffff12':'#4177aa19',null);
        line(c,[[x-52,y+13],[x+42,y-28]],'#f6ffff57',3);
      }else{
        oval(c,x,y,34+i%25,12+i%14,'#5b99c927');
        oval(c,x,y-6,32+i%25,11+i%14,'#eafafe5e');
      }
    }
    if(world===ice) {
      fracture(c,[[264,84],[467,190],[467,315],[652,488],[577,590],[702,682],[705,883],[968,1010]],27);
      fracture(c,[[1025,60],[1115,260],[1077,394],[1333,480],[1149,604],[1189,782],[1468,1020]],39);
      fracture(c,[[1149,604],[991,623],[865,530]],8);
    }else{
      for(let i=0;i<23;i++){
        const x=153+i*71;
        oval(c,x,462+55*Math.cos(i*.79),78,58,'#daf9ff8c');
      }
      oval(c,1012,652,222,91,'#5a9ecf','#f9f9ff',7);
      oval(c,1012,650,210,83,'#75bfed','#ade6fa',4);
    }
  }else if(world===mind){
    for(let k=0;k<8;k++) {
      const col=[cyan,magenta,amber,orchid][k%4];
      glow(c,198+k*210,k%2?334:810,286,col+'48');
    }
    for(let i=1;i<22;i++) {
      const x=i*84;
      line(c,[[x,14],[x-11,292],[945+(x-945)*.66,540],[x-20,940],[x,1086]],'#796ac22e',3);
      for(let j=0;j<7;j++)rect(c,x-13,55+j*151,28,2,'#b484e331');
    }
    for(const r of [169,259,323])oval(c,839,634,r,r*.49,null,'#ce96ed6a',4);
  }else if(world===felt) {
    for(let j=0;j<7;j++)for(let i=0;i<9;i++){
      const x=19+i*206,y=18+j*151;
      const col=['#7b9751','#99ad52','#a8b768','#7aa17b'][(i*5+j*7+Math.floor(i*.52))%4];
      floor(c,x,y,204,149,col,'#5a572b');
      for(let u=0;u<149;u+=6)rect(c,x,y+u,204,2,'#20152914');
      for(let u=3;u<204;u+=6)rect(c,x+u,y,2,149,'#ffffe219');
      seam(c,[[x+5,y+5],[x+199,y+5],[x+199,y+144],[x+5,y+144],[x+5,y+5]],'#f0d7a7',14);
      if((i+j)%3===1)button(c,x+156,y+39,19,[blue,red,magenta,gold][(i+j)%4]);
    }
  }else if(world===iron){
    for(let j=0;j<11;j++)for(let i=0;i<13;i++){
      const x=15+i*143,y=12+j*97;
      floor(c,x,y,140,93,(i+j*7)%3===1?face:'#4d4140',ink);
      for(const d of [6,132])for(const t of [5,83])rect(c,x+d,y+t,4,4,'#b78562');
      rect(c,x+2,y,137,3,'#93705c');
      if((i+4*j)%5===0)for(let k=0;k<7;k++)rect(c,x+26+k*13,y+20,7,48,'#281f2e');
    }
    for(const x of [206,508,1112,1468])for(const d of [-12,13])line(c,[[x+d,17],[x+d,1084]],'#b990726e',4);
  }else{
    rect(c,14,12,1866,1074,face);
    if(world===lawn)for(let i=0;i<17;i++)rect(c,15,12+i*64,1865,63,i%2?'#b7d76c35':'#29493136');
    if(world===sand){
      for(let i=0;i<67;i++){
        const x=45+(i*403)%1790,y=70+(i*277)%963;
        oval(c,x,y,52,40,'#e9984740');oval(c,x,y-5,49,32,'#ffe69088');
      }
      for(const [x,y] of [[290,266],[745,680],[1366,598],[350,822],[1009,231],[1061,756]]) {
        for(let i=0;i<10;i++)oval(c,x+i*11,y-22*Math.sin(i*.72),10,7,[red,blue,leaf][i%3],wood);
      }
    }
    for(let i=0;i<3482;i++){
      const x=19+(i*1577+Math.floor(i*.62))%1859,y=20+(i*613+Math.floor(i*.71))%1057;
      rect(c,x,y,i%6+3,2,i%3?base+'96':'#ffeba44e');
      if(i%6===0&&world!==sand)line(c,[[x-4,y-8],[x,y],[x+5,y-6]],world===rain?'#55a77598':'#c6eb7966',2);
      if(i%69===0&&world!==sand){
        for(let p=0;p<5;p++)oval(c,x+6*Math.cos(p*TAU/5),y+5*Math.sin(p*TAU/5),4,4,world===lawn?cream:'#e784b9');
        oval(c,x,y,3,3,gold);
      }
    }
    if(world===rain){
      poly(c,[[1608,13],[1877,13],[1877,1084],[1152,1084],[1286,760],[1240,653],[1438,360]],'#744533',null);
      for(let i=0;i<20;i++) {
        const y=20+52*i;
        line(c,[[1619-i*20,y],[1827,y-37]],'#b67c44',13);
      }
      const creek=[[261,28],[422,219],[219,443],[193,636],[625,764],[961,1063]];
      line(c,creek,'#397e6b',133);line(c,creek,'#65ada1',96);line(c,creek,'#34888c',89);
    }
  }
}

function roads(c,world,layout){
  const paths=layout.paths.filter(p=>!p.id.startsWith('outer-'));
  const [,,bank,verge,pave]=tracks[world];
  c.lineJoin=world===iron||world===felt?'bevel':'round';c.lineCap='round';
  for(const [w,col] of [[11,ink+'96'],[8,bank],[4,verge],[-5,pave]]) {
    for(const p of paths)line(c,p.points,col,p.width+w);
  }
  for(const p of paths){
    const R=p.width/2-9,heavy=p.id==='conveyor'||p.id==='chute'&&world===iron;
    if(world===mind||heavy){
      ribbon(c,p.points,heavy?p.width-9:p.width*.54,world===mind?'#be7edd':'#988179',world===mind?'#342953':'#352939',null);
    } else if(world===rain&&['scar','timber','sawdust'].includes(p.id))line(c,p.points,'#bb7543',p.width-4);
    for(let i=1;i<p.points.length;i++){
      const [x,y]=p.points[i-1],[u,v]=p.points[i],len=Math.hypot(u-x,v-y);
      at(c,x,y,()=>{
        c.rotate(Math.atan2(v-y,u-x));
        if(world===felt){
          for(const d of [-R,R])seam(c,[[0,d],[len,d]],cream,15);
          return;
        }
        const step=world===ice?45:world===mind?69:world===snow?47:world===iron?18:world===rain?21:34;
        if(world===snow)for(const d of [-10,10])rect(c,0,d,len,2,'#4e8fbe7a');
        for(let n=0,d=step*.5;d<len;d+=step,n++) {
          if(world===ice){
            const y=(n%2?1:-1)*R*.35;
            oval(c,d,y,11,9,'#94c1da','#ffffffb0',3);
            for(let k=-1;k<=1;k++)oval(c,d+11,y+6*k,3,3,'#82b2cc');
          }else if(world===snow){
            rect(c,d,-R,20,3,'#fffffea6');rect(c,d+14,-R+5,9,2,white);
          }else if(world===mind){
            const col=[gold,'#75edff','#b3dc63','#f683a5',orchid][(i+n)%5];
            lens(c,d,0,9,col);
          }else if(world===iron){
            if(heavy){
              floor(c,d-6,-R,12,2*R,steel);rect(c,d-4,-R,3,2*R,'#9b9ba0');
              for(const s of [-1,1])rect(c,d-4,s*R-5,6,10,amber);
            }else{
              for(const s of [-1,1])rect(c,d-2,s*R-2,8,4,ink+'a0');
            }
          }else if(world===sand){
            for(const s of [-1,1]){
              const y=R*s;
              oval(c,d,y,4,3,'#b5663c');
              oval(c,d+8,y-4*s,5,4,cream);
            }
          }else if(world===rain) {
            if(['scar','timber','sawdust'].includes(p.id)){
              for(const s of [-1,1])line(c,[[d,R*s],[d-8,6*s]],wood,7);
            }else if(['rift','lower','fall'].includes(p.id)){
              floor(c,d-9,-R-5,18,2*R+10,'#b88242','#5a4432');
              rect(c,d-8,-R,3,2*R,'#ffdf7b');
            }else{
              oval(c,d,R*Math.sin(.28*d)*.3,8+d%5,7,'#77ad5d75');
            }
          }else{
            for(const s of [-1,1])rect(c,d-5,s*R,10,3,'#d8ea7d97');
            if(p.id==='sun') {
              floor(c,d-14,-19,28,38,'#d6c48c','#6a7d48');rect(c,d-13,-18,25,4,cream);
            }
          }
        }
      });
    }
  }
  if(world===felt){
    for(const [x,y,col] of [[836,597,red],[836,812,gold],[520,727,cyan],[1057,727,magenta],[1342,548,blue],[342,794,gold]])button(c,x,y,24,col);
  }else if(world===mind) {
    for(const s of [-1,1])for(let i=0;i<3;i++) {
      const x=846+s*(68+i*44),y=545+i*14;
      line(c,[[x,y],[x+s*14,y+60],[x+s*125,y+132]],ink+'92',11);
      line(c,[[x,y],[x+s*14,y+60],[x+s*125,y+132]],[cyan,gold,'#e883ad'][i],4);
    }
  }else if(world===sand){
    for(let k=0;k<3;k++){
      const x=693+156*k;
      line(c,[[x-30,672],[x,635],[x+37,674],[x-24,674]],['#ce5c51','#205faf','#fef2c4'][k],7);
      rect(c,x-19,683,46,6,'#a97847');
    }
  }
}

function ground(c,room,layout){
  drawBiomeGround(c,room,layout);
  c.save();c.translate(0,FOOT);
  backcloth(c,room.universe);roads(c,room.universe,layout);
  c.restore();
}

function pine(c,x,y,h,snowy=true){
  at(c,x,y,()=>{
    floor(c,-6,-64,12,62,wood);
    for(let i=0;i<3;i++){
      const r=39-i*7,t=-63-i*31;
      poly(c,[[-r,t+49],[0,t],[r,t+49],[7,t+43],[0,t+52],[-9,t+42]],i%2?'#234f5b':'#276866',navy,3);
      if(snowy)poly(c,[[-r*.87,t+42],[0,t],[r*.7,t+37],[r*.22,t+29],[0,t+39],[-8,t+28]],frost,'#87cbde',2);
    }
  },h/127);
}
function pillar(c,x,y,r,h,side=1) {
  at(c,x,y,()=>{
    c.scale(side,1);
    poly(c,[[-r,0],[-r*.76,-h*.48],[-r*.38,-h*.82],[r*.3,-h],[r*.75,-h*.68],[r,0]],'#397fb6',navy,4);
    poly(c,[[-r,0],[-r*.76,-h*.48],[-r*.38,-h*.82],[r*.3,-h],[-r*.04,-h*.58],[-r*.27,0]],'#99e6ef',null);
    poly(c,[[-r*.25,0],[r*.3,-h],[r*.42,-h*.55],[r*.07,-h*.13]],'#66c4e3',null);
    poly(c,[[-r*.78,-h*.46],[-r*.38,-h*.82],[r*.3,-h],[r*.76,-h*.65],[r*.21,-h*.74],[-r*.26,-h*.53],[-r*.13,-h*.75]],white,'#8bd3e6',2);
    line(c,[[-r*.91,-12],[-r*.67,-h*.5],[-r*.41,-h*.7]],white,3);
    poly(c,[[-r,-4],[-r*.64,-15],[0,-9],[r*.73,-21],[r,0],[r*.63,4],[-r*.4,5]],'#d6f4f4',navy,2);
  });
}
function glacier(c,b){
  const r=b.w/2-4,id=b.id;
  if(id==='arch'){
    oval(c,0,-12,r,25,'#5286b7',navy,3);
    poly(c,[[-r,-8],[-r*.65,-149],[0,-201],[r*.75,-138],[r,-8]],navy,ink,4);
    for(let i=-5;i<=5;i++){
      const h=136-Math.abs(i)*8;
      rect(c,i*15,-h,8,h-12,i%2?'#265580':'#3873a4');
    }
    glow(c,0,-47,68,'#7befedf0');
    oval(c,0,-10,86,8,cyan);
    pillar(c,-106,-5,57,203);pillar(c,106,-3,57,187,-1);
    poly(c,[[-132,-126],[-96,-198],[-40,-218],[43,-207],[92,-209],[130,-127],[74,-93],[51,-145],[13,-156],[-46,-153],[-68,-118],[-81,-94]],'#4985ba',navy,4);
    poly(c,[[-123,-135],[-96,-198],[-41,-218],[47,-207],[95,-211],[120,-147],[58,-157],[8,-178],[-54,-165]],'#a1dfe8',null);
    poly(c,[[-110,-177],[-94,-199],[-39,-216],[43,-206],[92,-208],[110,-172],[61,-190],[42,-186],[25,-168],[-12,-195],[-62,-181],[-46,-193]],white,null);
    for(let i=-4;i<=4;i++){
      const x=i*15,y=-148+2*i*i;
      poly(c,[[x-7,y],[x,y+21+(i+4)%4*10],[x+6,y-2]],'#a6edff',navy,1);
      rect(c,x-4,y,2,13,white);
    }
    glint(c,-36,-192,11);
  }else if(id==='firs'||id==='ridge'||id==='shrub'){
    pine(c,0,-13,id==='firs'?178:112);
    for(const s of [-1,1])pine(c,s*r*.55,-2,s<0?91:123);
    oval(c,0,-4,r,12,frost,navy);
  }else if(id==='tusks'){
    oval(c,0,-11,r,22,'#815641',navy);
    for(const s of [-1,1])at(c,0,0,()=>{
      c.scale(s,1);
      poly(c,[[12,-9],[69,-39],[92,-69],[86,-96],[68,-116],[75,-84],[57,-56],[3,-37]],'#dec09c',ink,3);
      line(c,[[10,-31],[59,-52],[78,-79],[68,-116]],cream,6);
      oval(c,20,-21,17,18,'#8a6045',ink);
    });
  }else if(id==='lagoon'){
    oval(c,0,-46,r,45,'#3b85a8',navy,4);oval(c,0,-51,r-9,38,navy,cyan,4);
    for(let i=0;i<4;i++)oval(c,51*Math.sin(i*2),i*14-72,24,5,frost);
  }else if(id==='slab'||id==='cairn'||id==='shelf'){
    const n=id==='shelf'?5:3;
    for(let i=0;i<n;i++){
      const w=r-i*12,y=-14-i*24;
      poly(c,[[-w,y],[-w+25,y-21],[w*.67,y-27],[w,y],[w*.72,y+14],[-w*.57,y+11]],i%2?'#a36644':'#90504a',navy,3);
      poly(c,[[-w,y],[-w+25,y-21],[w*.67,y-27],[w,y],[w*.57,y-9]],i===n-1?white:'#dd9255',null);
      rect(c,-w*.5,y+2,w,4,'#edac68');
    }
  }else{
    pillar(c,-r*.52,-9,r*.47,113);pillar(c,r*.38,-5,r*.6,id==='tooth'?173:156,-1);
    pillar(c,-r*.09,-2,r*.46,id==='spur'?192:id==='summit'?168:133);
  }
}

const orbs=[gold,'#50ceff','#ff655b','#a1ea72','#d2a2ff'];
function diode(c,x,y,w,colour){
  floor(c,x,y,w,7,colour,navy);rect(c,x+3,y+1,w-6,2,white);
}
function memory(c,b) {
  const r=b.w/2-6,id=b.id;
  if(id==='panel'){
    // Five independent faders sit under a hinged panorama receiver.
    for(const s of [-1,1])ribbon(c,[[s*64,-64],[s*64,-133],[s*144,-159]],19,magenta,orchid);
    poly(c,[[-134,-132],[-126,-195],[-72,-211],[72,-211],[126,-195],[134,-132],[109,-113],[-109,-113]],'#d283ad',ink,5);
    poly(c,[[-117,-141],[-110,-182],[-72,-196],[76,-196],[110,-182],[117,-141],[87,-124],[-87,-124]],'#272452',navy,4);
    for(let i=0;i<31;i++){
      const h=16+23*Math.sin(.53*i)**2;
      rect(c,-92+6*i,-157-h*.5,4,h,orbs[Math.floor(i/7)]);
    }
    const ledge=[[-r,-39],[13-r,-88],[-r*.52,-108],[r*.52,-108],[r-13,-88],[r,-39],[r-27,-9],[77,-4],[-77,-4],[27-r,-9]];
    poly(c,ledge,'#502f6e',ink,5);
    poly(c,[[-r,-39],[13-r,-88],[-r*.52,-108],[r*.52,-108],[r-13,-88],[r,-39],[73,-24],[-73,-24]],'#e3b2cc',ink,3);
    for(let i=-2;i<=2;i++){
      const x=i*43,y=-43+i*i;
      line(c,[[x,-80],[x,y]],ink,8);
      floor(c,x-11,y-14+(i%2)*14,22,10,orbs[i+2]);
      lens(c,x,-96+i*i*2,15,orbs[i+2]);
    }
    for(const s of [-1,1]){
      lens(c,s*131,-64,17,s===1?cyan:red);
      diode(c,s*112-23,-26,45,cyan);
    }
    for(let j=0;j<7;j++)rect(c,-63+j*18,-19,10,6,'#a980b2');
  }else if(['bubbles','blue','red','green','shelf'].includes(id)){
    const count=Math.floor(b.w/36),rows=id==='shelf'?3:4;
    const hue={blue:1,red:2,green:3}[id];
    for(let j=0;j<rows;j++){
      const y=-15-j*39;
      floor(c,-r,y-39,r*2,39,'#201643');
      for(let i=0;i<count;i++){
        const x=(i+.5)*2*r/count-r;
        const col=orbs[hue??(i+j)%5];
        glow(c,x,y-19,28,col+'79');lens(c,x,y-19,14,col);
      }
      floor(c,-r-4,y-6,2*r+8,10,'#9b69b0');rect(c,-r,y-5,2*r,3,orchid);
    }
    for(const s of [-1,1])diode(c,s*r-8,-10,16,amber);
    const y=-21-rows*39;
    poly(c,[[-r,y+4],[-r+17,y-14],[r-17,y-14],[r,y+4]],magenta,ink);
    diode(c,-r*.55,y-7,r*1.1,hue!=null?orbs[hue]:orchid);
  }else if(id==='tube'||id==='arm'||id==='peg'){
    const col=id==='tube'?cyan:orchid,h=id==='tube'?164:109;
    floor(c,-r*.53,-h,r*1.06,h,'#6d4d8c');
    rect(c,-r*.5,-h,r*.23,h,'#f3cafa8d');
    for(let j=0;j<3;j++){
      const y=-12-j*h*.43;
      if(j!==2&&r>24)lens(c,0,y-23,Math.min(18,r*.42),orbs[j+2]);
      oval(c,0,y,r,11,col,ink,3);oval(c,0,y-5,r*.82,7,'#4d315e',magenta,3);
    }
  }else{
    const col=id==='reader'?cyan:id==='guide'?orchid:gold;
    oval(c,0,-20,r,17,violet,ink,4);oval(c,0,-35,r-2,16,magenta,ink);
    const d=Math.min(48,r*.66);
    glow(c,0,-58,78,col+'82');lens(c,0,-28-d,d,col);
    if(id==='reader')ribbon(c,[[-r*.71,-42],[-r*.71,-103],[0,-133],[r*.71,-103],[r*.71,-42]],11,violet,cyan);
    oval(c,0,-20,r*.54,7,cyan,ink);
  }
}

function silk(c,x,y,r,h,col){
  at(c,x,y,()=>{
    const p=[[-r,-h],[r,-h],[r*.62,-h*.41],[r*.87,-13],[r*.55,-5],[r*.28,-17],[0,-5],[-r*.28,-17],[-r*.55,-5],[-r*.91,-10],[-r*.66,-h*.41]];
    poly(c,p,col,ink,4);
    for(let i=-2;i<=2;i++){
      const dx=i*r*.32;
      line(c,[[dx,-h+6],[dx*.57,-h*.42],[dx,-18]],i%2?'#500f4e62':'#ffdba740',7);
    }
    seam(c,p,cream,11);
    floor(c,-r*.72,-h*.45,r*1.44,12,gold);
    button(c,0,-h*.42,16,amber);
  });
}
function cutout(c,b) {
  const id=b.id,r=b.w/2-6;
  if(id==='curtain'){
    floor(c,-r,-181,2*r,173,'#995039');
    floor(c,-r+18,-170,2*r-36,149,'#362749');
    // Cardboard relief with a felt rainbow, tassels and corrugated sill.
    for(let j=0;j<5;j++){
      c.beginPath();c.arc(0,-29,98-j*14,Math.PI,TAU);c.strokeStyle=[red,amber,gold,leaf,cyan][j];c.lineWidth=12;c.stroke();
    }
    for(const d of [-1,1]){
      silk(c,d*111,-15,47,158,'#bf3758');
      oval(c,d*52,-34,29,17,cream,ink);oval(c,d*65,-46,17,13,white);
    }
    const roof=[[-r-9,-154],[-r+13,-193],[0,-224],[r-13,-193],[r+9,-154],[-r-9,-154]];
    poly(c,roof,'#d58c52',ink,4);
    seam(c,roof,cream,13);
    button(c,0,-189,26,'#61bfb2');
    for(let k=-4;k<=4;k++)if(k)button(c,k*31,-174+Math.abs(k)*2,10,k%2?gold:magenta);
    floor(c,-r-4,-23,2*r+8,19,'#cf9659');
    for(let x=6-r;x<r;x+=8)rect(c,x,-19,4,11,'#764036');
  }else if(id==='windmill'||id==='hut'||id==='tent'){
    const wind=id==='windmill',h=wind?127:91;
    const body=[[-r,0],[-r*.64,-h],[r*.68,-h],[r,0],[-r,0]];
    poly(c,body,'#cd9458',ink,4);seam(c,body);
    const roof=[[-r,-h],[0,-h-64],[r,-h],[-r,-h]];
    poly(c,roof,id==='hut'?red:jade,ink,4);seam(c,roof);
    floor(c,-19,-54,38,51,'#733759');button(c,10,-21,8,gold);
    for(const d of [-1,1])button(c,d*r*.5,-58,15,cyan);
    if(wind){
      at(c,0,-144,()=>{
        c.rotate(.49);
        for(let i=0;i<4;i++){
          c.rotate(Math.PI/2);
          const blade=[[0,0],[0,-96],[27,-87],[21,-21],[0,0]];
          poly(c,blade,i%2?cream:'#e14a5d',ink,3);seam(c,blade,i%2?wood:cream);
        }
        button(c,0,0,22,amber);
      });
    }
  }else if(id==='balloon'){
    for(const d of [-1,1])line(c,[[d*28,-31],[d*49,-104]],wood,5);
    floor(c,-32,-43,64,41,'#c4854a');
    for(let j=0;j<4;j++)rect(c,-28,-39+j*10,56,4,cream);
    for(let i=0;i<3;i++)oval(c,0,-146,73-i*25,81,[magenta,cream,red][i],ink,3);
    for(const d of [-1,1])seam(c,[[d*58,-164],[d*49,-128],[d*22,-84]],white);
    button(c,0,-160,26,cyan);
  }else if(['stalk','petal','patch','hill'].includes(id)){
    for(let i=-1;i<=1;i++){
      const x=i*r*.51,h=b.h*(i?.49:.9)+13;
      line(c,[[x,-7],[x,-h]],ink,10);line(c,[[x,-7],[x,-h]],jade,6);
      at(c,x,-h,()=>{
        const d=Math.min(r*.25,28);
        for(let j=0;j<6;j++){c.rotate(TAU/6);oval(c,0,-d,d*.64,d,[cream,'#f390ae',gold][i+1],wood);}
        button(c,0,0,12,[red,cyan,magenta][i+1]);
      });
    }
  }else if(id==='wheel'||id==='pin'){
    button(c,0,-r*.74,r*.74,id==='pin'?blue:red);
  }else{
    const col=id==='thread'?blue:id==='lace'?magenta:red;
    floor(c,-r,-91,r*2,88,'#c8925c');
    floor(c,-r+9,-81,r*2-18,65,col);
    for(let i=0;i<13;i++)line(c,[[11-r,-78+5*i],[r-11,-83+5*i]],i%2?'#ffcdbe82':'#652b5e5e',3);
    oval(c,0,-89,r+4,11,cream,ink,3);oval(c,0,-92,r*.31,6,wood);
    button(c,r*.59,-22,19,cyan);
  }
}

function packIce(c,b){
  const r=b.w/2-5,id=b.id;
  if(['post','igloo','school','shed'].includes(id)){
    const h=r*.79;
    if(id==='igloo'||id==='post'){
      floor(c,r*.43,-h-41,25,84,red);
      floor(c,r*.43-5,-h-43,35,13,wood);
      oval(c,r*.43+11,-h-47,25,9,white,navy);
    }
    oval(c,0,-12,r,18,'#8dc6dd',navy,3);
    c.beginPath();c.ellipse(0,-14,r,h,0,Math.PI,TAU);c.closePath();
    c.fillStyle=frost;c.fill();c.strokeStyle=navy;c.lineWidth=4;c.stroke();
    c.save();c.clip();
    for(let i=0;i<6;i++){
      const y=-14-(i+1)*h/6;
      for(let j=-4;j<=4;j++){
        const w=r*.43,x=(j+(i%2?.5:0))*w;
        rect(c,x,y,w-2,h/6-2,x<r*.49?i%2?'#e7fbff':'#feffff':'#a9d8ed');
        rect(c,x+w-5,y,6,h/6,'#a1c8e3');
        rect(c,x,y+h/6-4,w,4,'#a3d4eb');
      }
    }
    c.restore();
    // Little coloured port windows set into a vault of snow bricks.
    if(r>77)for(const d of [-1,1]){
      const x=d*r*.57,y=-r*.43;
      oval(c,x,y,r*.13,r*.13,amber,navy,3);
      rect(c,x-2,y-r*.13,4,r*.26,red);rect(c,x-r*.13,y-1,r*.26,3,red);
    }
    const w=r*.32;
    c.save();c.beginPath();c.rect(-r,-h-21,2*r,h+21);c.clip();
    oval(c,0,-23,w,w,white,navy,3);rect(c,-w,-26,2*w,24,white);
    for(const d of [-1,1])rect(c,d*w-2,-26,4,26,navy);
    oval(c,0,-19,w*.71,w*.75,navy);rect(c,-.71*w,-21,w*1.42,19,navy);
    c.restore();oval(c,0,-1,w*.91,7,'#69aacd',navy);
    if(id==='post'){
      floor(c,r*.71,-66,6,63,red);
      floor(c,r*.71-23,-79,55,26,red);
      line(c,[[r*.71-17,-74],[r*.71+5,-63],[r*.71+26,-74]],cream,3);
    }
    if(id==='school')flagpole(c,0,-h,78,amber);
  }else if(id==='hole'){
    oval(c,0,-39,r+7,34,frost,navy,3);oval(c,0,-39,r-1,24,'#478ec1',blue,3);
    oval(c,0,-37,r-6,18,navy);
    line(c,[[0,-42],[0,-78],[39,-113]],ink,2);
    line(c,[[39,-113],[50,-11]],wood,7);oval(c,0,-42,7,9,red,white,2);
    for(let i=-1;i<=1;i++)oval(c,-34+i*13,-11,11,7,white,navy,2);
  }else if(id==='beacon'||id==='flag'){
    const h=id==='beacon'?162:103;
    for(let i=0;i<5;i++){
      const y=-h*i/5,a=r*.65-i*4;
      floor(c,-a,y-h/5,a*2,h/5,i%2?white:red,navy);
      rect(c,a-9,y-h/5,8,h/5,'#4e365742');
    }
    floor(c,-25,-h-33,50,31,amber,navy);rect(c,-2,-h-33,5,31,ink);
    glow(c,0,-h-20,41,'#ffe05c9f');
    poly(c,[[-37,-h-33],[0,-h-59],[37,-h-33]],navy);
    if(id==='flag')flagpole(c,-r*.87,-3,134,red);
  }else if(id==='sledge'||id==='float'||id==='tackle'){
    for(let j=0;j<2;j++) {
      const y=-9-24*j;
      ribbon(c,[[9-r,y-19],[19-r,y],[r,y]],8,wood,red);
    }
    for(let i=-2;i<=2;i++)floor(c,i*r*.31-6,-54,11,37,amber);
    if(id==='tackle'){
      floor(c,-29,-99,58,50,blue);floor(c,-32,-107,64,13,white);rect(c,-4,-99,8,14,gold);
    }
  }else{
    for(let i=-2;i<=2;i++) {
      const w=r*.38,x=i*r*.32,h=39+b.h*.55*Math.cos(i*.77);
      poly(c,[[x-w,-3],[x-w*.77,-h],[x+w*.61,-h-6],[x+w,-2]],'#70b0ce',navy,3);
      oval(c,x,-h,w,12,frost,navy,2);rect(c,x-w*.58,-h+6,w*.34,h-9,'#b4eaf3');
    }
  }
}

function flagpole(c,x,y,h,col){
  line(c,[[x,y],[x,y-h]],ink,6);
  poly(c,[[x,y-h],[x+48,y-h+15],[x,y-h+32]],col,ink,3);
  oval(c,x,y-h-3,6,6,gold,ink);
}
function daisy(c,x,y,r,col=gold,heart=wood){
  at(c,x,y,()=>{
    for(let k=0;k<12;k++){
      c.rotate(TAU/12);
      oval(c,0,-r*.69,r*.19,r*.36,col,wood,1.3);
      rect(c,-1,-r*.95,2,r*.18,'#fff6b8bf');
    }
    oval(c,0,0,r*.56,r*.56,heart,ink,2);
    for(let k=0;k<9;k++){
      c.rotate(TAU/9);
      oval(c,0,-r*.35,r*.066,r*.052,'#eeaa47');
    }
  });
}
function hedge(c,b) {
  const r=b.w/2-5,id=b.id;
  if(id==='sun'||id==='roses'||id==='daisies'||id==='garden'||id==='hedge'||id==='tree'){
    floor(c,-r,-18,r*2,16,'#96603f');
    for(let i=-2;i<=2;i++){
      const x=i*r*.39,y=-16-(2-Math.abs(i))*7,h=id==='sun'?95+49*Math.cos(i*.83):id==='tree'?104:38;
      line(c,[[x,y],[x+5,y-h+18],[x,y-h]],ink,10);
      line(c,[[x,y],[x+5,y-h+18],[x,y-h]],jade,6);
      for(const d of [-1,1])at(c,x,y-h*.28,()=>{
        c.rotate(d*.75);
        oval(c,0,-17,13,26,d===1?leaf:jade,ink);
        rect(c,-1,-35,2,34,'#c7e379');
      });
      if(id==='hedge'||id==='tree'){
        oval(c,x,y-h,r*.33,r*.39,jade,ink,3);oval(c,x,y-h-12,r*.30,r*.27,leaf);
        for(let j=-1;j<=1;j++)oval(c,x+j*12,y-h+Math.sin(j)*14,5,4,red,wood);
      }else {
        daisy(c,x,y-h,id==='sun'?(i===0?39:28):18,id==='roses'?red:id==='daisies'?white:gold,id==='daisies'?amber:'#713b32');
      }
    }
  }else if(id==='fence'||id==='seed'){
    for(let y=-75;y<-22;y+=39)floor(c,-r,y,r*2,12,'#b99058');
    for(let i=-3;i<=3;i++){
      const x=i*r*.28,w=r*.11,h=78+(3-Math.abs(i))*8;
      poly(c,[[x-w,0],[x-w,-h],[x,-h-13],[x+w,-h],[x+w,0]],cream,wood,3);
      rect(c,x-w+1,-h,w*.39,h-6,white);
      oval(c,x,-68,2,2,wood);oval(c,x,-31,2,2,wood);
    }
  }else if(id==='porch'||id==='barn'||id==='box'){
    const h=id==='barn'?107:89;
    floor(c,-r,-h,2*r,h-2,id==='barn'?'#eb8b46':'#d99a68');
    for(let i=0;i<8;i++)rect(c,-r,-h+5+i*10,2*r,3,'#873a3138');
    const slope=id==='barn'?72:54;
    floor(c,r*.38,-h-60,26,60,wood);
    poly(c,[[-r-9,-h],[-r*.62,-h-slope*.74],[0,-h-slope],[r*.62,-h-slope*.74],[r+9,-h]],red,ink,4);
    for(let i=1;i<=4;i++) {
      const w=r-i*11,y=-h-10*i;
      rect(c,-w,y,w*2,3,'#9b3636');
      for(let k=-2;k<=2;k++)if(Math.abs(k*27)<w)rect(c,k*27+i%2*10,y,3,9,'#8c3333');
    }
    floor(c,-r-6,-h,r*2+12,9,cream);
    floor(c,-24,-71,48,68,jade);
    floor(c,-15,-62,30,17,cyan);rect(c,-2,-62,4,17,ink);
    oval(c,16,-24,4,4,gold);
    for(const d of [-1,1]) {
      const x=d*r*.64;
      floor(c,x-14,-76,28,40,cream);floor(c,x-11,-72,22,32,blue);
      rect(c,x-2,-72,4,32,white);rect(c,x-11,-58,22,4,white);
      daisy(c,x,-15,14);
    }
  }else if(id==='mower'){
    ribbon(c,[[3,-37],[r*.75,-108],[r,-108]],7,navy,steel);
    floor(c,-r,-45,2*r,32,red);
    floor(c,12-r,-68,r,27,navy);
    for(let i=0;i<4;i++)rect(c,17-r+i*10,-62,5,14,steel);
    for(const d of [-1,1])lens(c,d*r*.68,-18,18,steel);
  }else{
    const h=id==='crypt'?122:84;
    for(let i=-1;i<=1;i++){
      const x=r*.61*i,w=r*.37,y=-h+Math.abs(i)*26;
      oval(c,x,y,w,w,'#74829b',ink,3);
      floor(c,x-w,y,w*2,-y-5,'#74829b');
      oval(c,x,y,w-2,w-2,'#74829b');rect(c,x-w+5,y-2,4,18,'#c1c5cb');
      for(let j=0;j<3;j++)rect(c,x-w*.57,y+4+j*9,w*1.13,3,navy);
      line(c,[[x+2,y-14],[x+10,y-9],[x+6,y-2],[x+17,y+14]],navy,2);
    }
    oval(c,0,-6,r,10,jade,ink);
  }
}

function pail(c,x,y,w,h,col){
  at(c,x,y,()=>{
    poly(c,[[-w*.69,-2],[-w,-h],[w,-h],[w*.69,-2]],col,ink,4);
    poly(c,[[w*.4,-h],[w,-h],[w*.69,-3],[0,-3]],'#43165639',null);
    oval(c,0,-h,w+6,w*.29,cream,ink,3);
    oval(c,0,-h,w-2,w*.23,'#804252');
    line(c,[[-w*.84,-h+11],[-w*.54,-h*.46],[w*.1,-h*.31],[w*.78,-h*.57],[w*.88,-h+8]],ink,6);
    floor(c,-w*.31,-h*.4,w*.66,11,gold);
    for(const d of [-1,1])lens(c,d*w*.88,-h+11,6,blue);
  });
}
function play(c,b){
  const r=b.w/2-7,id=b.id;
  if(id==='sand'){
    poly(c,[[-r,-31],[-r*.7,-136],[r*.67,-136],[r,-29],[r,0],[-r,0]],leaf,ink,5);
    poly(c,[[-r+17,-34],[-r*.67,-119],[r*.64,-119],[r-17,-34]],'#f6c575',ink,3);
    for(let i=-3;i<=3;i++)floor(c,i*r*.287-r*.138,-37,r*.273,33,[red,blue,amber,leaf][(3+i)%4]);
    for(let i=0;i<67;i++)rect(c,-99+i*41%201,-46-i*31%65,5,3,i%2?cream:'#db8549');
    at(c,44,-59,()=>{
      c.rotate(.39);floor(c,-8,-136,16,130,amber);floor(c,-22,-161,44,31,red);
      floor(c,-12,-154,24,15,cream);
      poly(c,[[-30,-33],[30,-33],[20,12],[-4,29],[-19,21]],blue,ink,4);
      rect(c,-3,-24,7,39,cyan);
    });
    pail(c,-56,-59,44,72,red);
    oval(c,5,-72,23,11,'#e99847');oval(c,4,-78,21,9,cream);
  }else if(id==='bucket'||id==='teacup'){
    pail(c,0,-6,r*.87,b.h*.72,id==='bucket'?blue:magenta);
  }else if(id==='slide'){
    for(const x of [r*.27,r*.87])floor(c,x-4,-174,8,174,jade);
    for(let y=-145;y<-6;y+=26)floor(c,r*.27,y,r*.6,7,gold);
    const slope=[[-r,-20],[-r*.61,-29],[r*.17,-154],[r*.85,-154]];
    ribbon(c,slope,36,red,amber,cream);oval(c,r*.77,-160,15,17,red,ink);
    flagpole(c,r*.17,-160,58,red);
  }else if(id==='castle'){
    for(const i of [0,-1,1]){
      const x=i*r*.63,h=i?81:137;
      floor(c,x-r*.32,-h,r*.64,h-3,'#d78640');
      floor(c,x-r*.37,-h-12,r*.74,25,'#ffc460');
      for(let j=-1;j<=1;j++)floor(c,x+j*21-7,-h-22,14,16,cream);
      oval(c,x,-h*.52,11,19,wood,ink);rect(c,x-r*.28,14-h,5,h-22,amber);
    }
    flagpole(c,0,-161,61,blue);
  }else if(id==='hoop'||id==='marbles'||id==='ball'){
    if(id==='hoop'){
      oval(c,0,-24,r,22,red,ink,4);oval(c,0,-30,r-13,11,cream,ink,3);
    }else if(id==='ball')lens(c,0,-r,r,red);
    else for(const i of [0,-1,1])lens(c,i*r*.61,-26-(1-Math.abs(i))*34,r*.42,[blue,magenta,amber][i+1]);
  }else if(id==='brick'||id==='car'||id==='chalk'){
    floor(c,-r,-74,2*r,58,id==='car'?blue:red);floor(c,-r,-24,2*r,16,amber);
    if(id==='car'){
      floor(c,-r*.46,-112,r*.92,41,red);floor(c,-r*.34,-103,r*.68,24,frost);
      for(const s of [-1,1])lens(c,s*r*.61,-23,22,navy);
    }else for(let i=-2;i<=2;i++)oval(c,i*r*.38,-77,11,7,gold,ink);
  }else{
    for(let i=-2;i<=2;i++){
      const x=i*r*.54,y=-b.h*(.71+.42*Math.cos(i));
      poly(c,[[0,0],[x-r*.27,y*.44],[x,y],[x+r*.27,y*.39],[r*.16,-2]],i%2?leaf:jade,ink,3);
      line(c,[[0,-5],[x,y+12]],'#bfe567',2);
    }
    daisy(c,-13,-b.h*.77,r*.4,id==='leaf'?blue:cream,amber);
  }
}

function plate(c,x,y,w,h,colour=steel){
  floor(c,x,y,w,h,colour);
  rect(c,x+3,y+1,w-5,4,'#ffe8b759');rect(c,x+1,y+h-5,w-2,4,'#10092167');
  for(const a of [x+4,x+w-8])for(const b of [y+5,y+h-9])rect(c,a,b,4,4,ink);
}
function warning(c,x,y,w) {
  floor(c,x,y,w,18,gold);
  for(let i=0;i<w-19;i+=23)poly(c,[[x+i,y+18],[x+i+8,y],[x+i+19,y],[x+i+11,y+18]],ink,null);
}
function wreck(c,x,y,w,colour){
  at(c,x,y,()=>{
    poly(c,[[-w,0],[-w,-29],[-w*.57,-38],[-w*.32,-55],[w*.3,-55],[w*.61,-34],[w,-29],[w,-3]],colour,ink,3);
    poly(c,[[-w*.44,-36],[-w*.27,-50],[w*.22,-50],[w*.48,-36]],navy,ink);
    rect(c,-3,-52,5,18,colour);
    for(const s of [-1,1]){
      const x=s*w*.64;
      oval(c,x,-6,15,14,ink);oval(c,x,-6,9,8,steel);rect(c,x-3,-8,6,5,cream);
      rect(c,s*(w-14)-7,-27,13,7,s===1?cream:'#ff7567');
    }
    line(c,[[-w*.3,-28],[0,-19],[w*.33,-25]],ink,2);
  });
}
function breaker(c,b){
  const r=b.w/2-5,id=b.id;
  if(id==='press'){
    plate(c,-r+18,-175,2*r-36,162,'#362d3d');
    for(let i=-6;i<=6;i++)rect(c,i*18,-162,4,148,'#774e46');
    for(const s of [-1,1]) {
      const x=s*(r-21);
      plate(c,x-18,-190,36,184,'#b84d38');
      plate(c,x-24,-85,48,38,'#933835');
      rect(c,x-4,-173,8,79,'#ee9662');
      plate(c,s*53-12,-188,24,106,'#afb4b4');rect(c,s*53-7,-180,5,96,cream);
      plate(c,s*53-24,-165,48,49,'#88635d');
      diode(c,s*53-12,-147,24,'#fc7f38');
    }
    plate(c,-r,-211,2*r,44,'#ab5035');warning(c,-r+22,-196,2*r-44);
    for(const x of [22-r,r-23]){plate(c,x-14,-236,28,26,red);glow(c,x,-224,36,'#ff55359f');}
    plate(c,-r+49,-108,2*r-98,36,'#935346');
    for(let i=-4;i<=4;i++)poly(c,[[i*21-10,-72],[i*21,-58],[i*21+10,-72]],'#c8ac83',ink);
    warning(c,64-r,-99,2*r-128);
    wreck(c,0,-13,r*.59,'#cb7451');
    plate(c,-r,-20,2*r,20,steel);
    for(let x=14-r;x<r-6;x+=17)oval(c,x,-9,6,6,'#a2968e',ink,2);
  }else if(id==='hoist'){
    plate(c,-r,-36,r,36,wood);
    for(let j=0;j<4;j++){
      const y=-36-41*j;
      plate(c,-r+11,y-40,r-22,40,steel);
      line(c,[[18-r,y-4],[-16,y-36]],ink,6);
      line(c,[[18-r,y-4],[-16,y-36]],amber,3);
    }
    plate(c,-r,-224,r*2+10,31,wood);warning(c,10-r,-219,r*2-10);
    for(const d of [-1,1])line(c,[[r*.52+d*7,-190],[r*.52+d*7,-87]],ink,4);
    const x=r*.52;
    plate(c,x-19,-100,38,19,steel);
    oval(c,x,-78,46,16,red,ink,4);oval(c,x,-73,40,11,ink);
    rect(c,x-27,-71,54,4,amber);glow(c,x,-54,42,'#ff995276');
  }else if(id==='radio'){
    ribbon(c,[[r*.53,-99],[r*.86,-165]],5,navy,'#e1ccc0');
    plate(c,-r,-113,r*2,111,'#9b503d');
    plate(c,9-r,-99,r*2-18,24,navy);
    for(let i=0;i<18;i++)rect(c,15-r+i*8,-93,2,i%4?7:13,cream);
    rect(c,14,-98,5,20,red);
    for(const d of [-1,1]){
      const x=d*r*.52;oval(c,x,-39,31,31,'#282333',ink);
      oval(c,x,-39,25,25,steel,ink);
      for(let i=-3;i<=3;i++)rect(c,x-21,-40+5*i,42,3,ink);
    }
    lens(c,0,-55,10,amber);lens(c,0,-24,10,'#c6af8a');
  }else if(id==='office'){
    plate(c,-r,-132,r*2,128,'#864d41');
    for(let i=12-r;i<r-7;i+=13)rect(c,i,-120,4,106,'#492d3e');
    plate(c,-r-7,-140,2*r+14,21,steel);
    plate(c,-r*.78,-101,r*.61,94,navy);plate(c,r*.05,-104,r*.79,59,steel);
    for(let i=0;i<3;i++)rect(c,r*.11+i*r*.22,-96,r*.18,39,amber);
    rect(c,0,-76,r*.82,5,steel);
    diode(c,-r*.68,-90,r*.41,cyan);
  }else if(id==='wreck'||id==='heap'||id==='hold'||id==='scrap'){
    const n=id==='hold'?2:3;
    for(let i=0;i<n;i++)at(c,0,-12-i*44,()=>{
      c.rotate((i%2?.1:-.09));wreck(c,0,0,r*(1-i*.1),[jade,red,'#b28b4d'][i]);
    });
  }else if(id==='tires'||id==='axle'||id==='spool'){
    for(let i=-1;i<=1;i++) {
      const x=i*r*.49,y=i?-32:-79;
      oval(c,x,y,r*.44,r*.44,ink,steel,4);oval(c,x,y,r*.33,r*.33,steel,ink,4);
      for(let a=0;a<6;a++)oval(c,x+Math.cos(a*TAU/6)*r*.21,y+Math.sin(a*TAU/6)*r*.21,4,4,ink);
      oval(c,x,y,7,7,'#c5b598',ink);
    }
  }else{
    for(let i=0;i<3;i++){
      const x=i===2?-r*.49:(i-1)*r,y=i===2?-78:-39;
      plate(c,x,y,r,39,i===1?steel:wood);
      for(let j=0;j<3;j++)rect(c,x+11+j*16,y+11,8,17,ink);
    }
    if(id==='chute')warning(c,-r,-103,r*2);
  }
}

function frond(c,x,y,h,angle,col){
  at(c,x,y,()=>{
    c.rotate(angle);
    const points=[[0,0],[-h*.1,-h*.62],[0,-h]];
    line(c,points,ink,6);line(c,points,leaf,3);
    for(let i=0;i<7;i++){
      const y=-h*(.09+.13*i),x=-h*.086*Math.sin(i*.45),r=h*(.28-i*.022);
      for(const d of [-1,1]) {
        poly(c,[[x,y],[x+d*r*.44,y-r*.61],[x+d*r,y-r*.86],[x+d*r*.79,y-r*.37]],col,ink,1.4);
        line(c,[[x,y],[x+d*r*.73,y-r*.59]],'#a5c762',1);
      }
    }
  });
}
function grove(c,x,y,r){
  oval(c,x,y,r,r*.79,'#18483c',ink,3);
  oval(c,x-r*.07,y-r*.11,r*.93,r*.61,'#278152');
  for(let i=-2;i<=2;i++){
    const xp=x+r*.37*i,yp=y-r*.21*(i%2?1:2);
    oval(c,xp,yp,r*.34,r*.34,i%2?'#53983e':'#64b955');
    oval(c,xp-r*.08,yp-r*.19,r*.18,r*.1,'#b0d66b');
  }
}
function stump(c,x,y,r,h){
  at(c,x,y,()=>{
    floor(c,-r,-h,2*r,h-4,'#9c5034');
    for(let k=-3;k<=3;k++){
      const x=k*r*.28;
      line(c,[[x,-h],[x+5,-h*.62],[x-3,0]],k%2?wood:'#653133',4);
    }
    oval(c,0,-h,r,r*.37,'#e5a450',ink,4);
    for(let j=1;j<5;j++)oval(c,0,-h,r*.19*j,r*.068*j,null,'#a36534',2);
    line(c,[[0,-h],[r*.23,-h*.96],[r*.44,-h*1.03],[r*.86,-h*.88]],wood,3);
  });
}
function forest(c,b){
  const id=b.id,r=b.w/2-5;
  if(id==='tree'){
    // A hollow trunk supports intertwined boughs, fern fans and dangling vines.
    for(const d of [-1,1]) {
      at(c,0,0,()=>{
        c.scale(d,1);
        ribbon(c,[[0,-61],[38,-109],[101,-130],[120,-179]],35,'#744043','#ae6234',null);
        for(let i=0;i<3;i++){
          const x=88+i*29;
          line(c,[[x,-172],[x-4,-87],[x+10,-71+i*7]],ink,5);
          line(c,[[x,-172],[x-4,-87],[x+10,-71+i*7]],leaf,3);
          lens(c,x+9,-71+i*7,6,cyan);
        }
        grove(c,93,-170,81);
        grove(c,38,-206,62);
      });
    }
    poly(c,[[-148,-5],[-93,-31],[-49,-92],[-52,-163],[17,-192],[46,-150],[54,-87],[112,-31],[147,-5],[57,-12],[0,-4],[-58,-14]],'#723934',ink,4);
    for(const d of [-1,1])at(c,0,0,()=>{
      c.scale(d,1);
      line(c,[[28,-171],[40,-93],[64,-52],[108,-22]],'#ab7341',10);
      line(c,[[24,-152],[27,-102],[49,-69],[53,-15],[75,-5]],'#b68247',6);
      frond(c,108,-1,74,.68,leaf);frond(c,89,-1,76,-.28,'#47a56e');
      daisy(c,102,-35,16,'#f089ab');
    });
    grove(c,-13,-202,69);
    poly(c,[[-37,-31],[-21,-86],[3,-112],[31,-82],[38,-31],[0,-13]],'#17343f',ink,3);
    glow(c,0,-60,69,'#7ffb98dc');glint(c,1,-57,16);glint(c,-16,-43,6);
    for(let i=-2;i<=2;i++)oval(c,i*16,-12+3*Math.sin(i),12,5,'#85db85',jade,2);
  }else if(id==='cliff'||id==='pool'){
    if(id==='cliff'){
      for(const d of [-1,1]) {
        stump(c,d*49,-22,27,118);grove(c,d*47,-146,43);
      }
      for(let i=-4;i<=4;i++) {
        const x=i*7;
        line(c,[[x,-139],[x+7,-71],[x+3,-43]],i%2?'#5dbac3':frost,7);
      }
    }
    oval(c,0,-30,r,29,jade,ink);
    oval(c,0,-34,r-4,19,'#52babb',cyan,3);
    for(let i=-2;i<=2;i++)oval(c,i*22,-29-7*Math.cos(i*2),13,4,i%2?leaf:cream);
  }else if(['stump','fell','logs'].includes(id)){
    stump(c,0,-3,r,id==='fell'?99:57);
    if(id==='logs'){
      stump(c,-r*.53,0,r*.5,42);stump(c,r*.52,-1,r*.48,60);
    }
  }else if(id==='blade'){
    plate(c,-r,-78,r*2,78,wood);
    warning(c,-r,-30,r*2);
    at(c,0,-99,()=>{
      for(let i=0;i<14;i++){
        c.rotate(TAU/14);
        poly(c,[[-11,-43],[9,-57],[11,-42]],'#9aa79d',ink);
      }
      oval(c,0,0,43,43,steel,ink,3);oval(c,0,0,22,22,wood,ink);lens(c,0,0,11,amber);
    });
  }else if(id==='cap'||id==='nest'){
    for(const i of [0,-1,1]){
      const x=i*r*.51,h=i?41:73;
      floor(c,x-10,-h,20,h,cream);
      oval(c,x,-h,r*.47,20,id==='cap'?red:wood,ink);
      for(let j=-1;j<=1;j++)oval(c,x+j*12,-h-6,4,4,cream);
    }
  }else{
    const h=b.h*.93;
    for(let i=-2;i<=2;i++)frond(c,0,-5,Math.min(h,1.61*r)*(1-Math.abs(i)*.12),i*.5,i%2?'#449859':'#63bd62');
    if(id==='orchid'||id==='bud'||id==='grove'){
      line(c,[[0,-4],[7,-h*.73],[0,-h]],leaf,5);
      daisy(c,0,-h,r*.6,'#f488b6','#994882');glow(c,0,-h,r*.42,'#ffe778ab');
    }
  }
}

function barrier(c,b,world){
  const r=b.w/2,col=tracks[world][3],electric=world===mind;
  const posts=world===iron||world===lawn;
  for(const d of [-1,1]){
    const x=d*r;
    if(world===ice||world===snow)pillar(c,x,0,19,77,d);
    else if(world===rain)stump(c,x,-2,14,60);
    else {
      plate(c,x-10,-64,20,64,posts?steel:wood);
      if(world===felt)button(c,x,-62,15,red);else lens(c,x,-66,10,b.opened?'#8cffb6':amber);
      floor(c,x-17,-14,34,13,posts?steel:col);
    }
  }
  if(b.opened)return;
  if(world===iron) {
    warning(c,-r,-54,2*r);warning(c,-r,-27,2*r);
  }else if(world===mind||world===rain){
    for(const y of [-54,-22]){
      ribbon(c,[[-r,y],[0,y+7],[r,y]],electric?9:7,electric?violet:jade,electric?cyan:leaf);
      for(let i=-2;i<=2;i++)lens(c,i*r*.35,y+4,6,electric?orchid:leaf);
    }
  }else if(world===sand){
    for(let i=-2;i<=2;i++)floor(c,i*r*.4-r*.19,-59,r*.38,49,[blue,amber,red,jade,gold][i+2]);
  }else if(world===felt){
    floor(c,-r,-61,2*r,51,magenta);for(const y of [-54,-15])seam(c,[[-r,y],[r,y]],cream);
  }else{
    for(const y of [-53,-22])floor(c,-r,y,2*r,11,world===lawn?cream:world===snow?red:cyan);
    for(let i=-2;i<=2;i++)floor(c,i*r*.39-5,-59,10,54,world===lawn?cream:frost);
  }
  floor(c,-14,-47,28,26,red);rect(c,-9,-37,18,5,white);
}

const artists={[ice]:glacier,[mind]:memory,[felt]:cutout,[snow]:packIce,[lawn]:hedge,[sand]:play,[iron]:breaker,[rain]:forest};
const cache=new WeakMap();
function prop(c,room,b,time,{player}={}){
  const world=room.universe,base=b.y+b.h/2;
  const draw=b.id==='pass'?barrier:artists[world];
  c.save();c.translate(b.x,base+FOOT);
  if(player&&player.y<base&&player.y>base-286&&Math.abs(player.x-b.x)<=b.w/2+15)c.globalAlpha*=.38;
  let layers=cache.get(c);
  if(!layers){layers=new Map();cache.set(c,layers);}
  const key=world+'-'+b.id+(b.opened?'-open':'');
  let art=layers.get(key);
  const mid=Math.ceil(b.w/2)+65;
  if(!art&&c.canvas?.ownerDocument) {
    art=c.canvas.ownerDocument.createElement('canvas');
    art.width=mid*2;art.height=342;
    const brush=art.getContext('2d');
    brush.translate(mid,297);draw(brush,b,world);layers.set(key,art);
  }
  if(art)c.drawImage(art,-mid,-297);
  else draw(c,b,world);
  c.restore();
}

function air(c,room,layout,time,{reducedMotion=false}={}){
  const world=room.universe,t=reducedMotion?0:time;
  c.save();c.translate(0,FOOT);
  if(world===mind){
    for(let i=0;i<6;i++) {
      const a=i*TAU/6+t*.43,x=841+216*Math.cos(a),y=653+96*Math.sin(a);
      glow(c,x,y,22,orbs[i%5]+'bb');lens(c,x,y,8,orbs[i%5]);
    }
  }else if(world===iron) {
    for(let i=0;i<14;i++){
      const f=(t*1.25+i/14)%1;
      const x=811+f*97*Math.cos(i*13.4),y=489+121*f*f;
      glow(c,x,y,14,'#ffc347bd');rect(c,x,y,3,7,cream);
    }
  }else if(world===snow){
    const y=701-18*((t*.48)%1);
    oval(c,984,y,24+(t*11)%16,6,null,white,2);
  }
  for(let i=0;i<75;i++){
    const x=26+(i*859+11*t)%1832;
    const flakes=world===snow||world===ice;
    const y=30+(i*593+990+(flakes?t*27:-(t*16)%990))%990;
    if(world===rain){
      const size=2+Math.sin(i+t*2);
      glow(c,x,y,6*size,'#a9ffb2b0');oval(c,x,y,size,size,'#d4ff8a');
    }else if(flakes) {
      if(i%8===0)glint(c,x,y,6);
      else oval(c,x,y,1+i%3,1+i%3,white);
    }else if(world===lawn||world===felt){
      at(c,x,y,()=>{c.rotate(i+t*.8);oval(c,0,0,6,3,i%2?cream:'#ffe084');});
    }else rect(c,x,y,3+i%3,3,world===iron?amber:cream);
  }
  c.restore();
}

const sprites={
  [ice]:{
    spur:'Éperon du versant ouest. Trois pans de glace enchevêtrés, arêtes de neige en zigzag, grand prisme central incliné sur un talus étroit.',
    firs:'Bouquet de la migration. Trois grands sapins vert pétrole aux branches ployant sous des paquets de neige blanche, tronc central en retrait.',
    arch:'Arche de la faille. Deux piliers glaciaires soutiennent une dalle bleu outremer dont les glaçons inégaux pendent au-dessus d’une vasque cyan. Creuser une gorge verticale sombre dans la baie et accrocher un éclat blanc au faîte.',
    tooth:'Dent du passage. Haut éclat bleu à droite, cœur en verre clair biseauté et petite pointe en retrait, au pied de la coulée.',
    shelf:'Terrasse du dégel. Cinq tables de grès ocre et pourpre empilées en retrait, bordées de sable blond et coiffées de neige.',
    ridge:'Bois de la crête. Petits résineux à trois étages de branches givrées ceinturant une congère ovale.',
    cairn:'Cairn de la piste haute. Trois strates de pierre rouge à bords arrondis par le vent, crête d’ivoire et longues ombres froides.',
    tusks:'Vestige de la plaine. Paire de défenses ivoire recourbées vers le haut et enfoncées dans une motte de terre brun chocolat, cassures circulaires à la base.',
    pass:'Barrage de la banquise. Palissade de glace laiteuse entre deux éclats pointus. Après la débâcle conserver les prismes latéraux et faire disparaître toute la partie centrale.',
    slab:'Tables de la berge. Trois longues dalles rouille à stries de sable orange alignées en face de la passe glaciaire.',
    serac:'Sérac de la piste basse. Trois pointes de hauteur inégale, faces vitrées turquoise et pans d’ombre cobalt, neige à la base.',
    shrub:'Îlot de résineux. Groupe de trois sapins au bord sud de la plaine, petit banc de neige bleutée sous les branches.',
    lagoon:'Lac de fonte. Étendue ovale très sombre bordée d’un double anneau de glace bleue. Quatre petites plaques de banquise brillent en quinconce.',
    summit:'Pic du col est. Aiguilles étroites prises dans une seule corniche blanche, faces taillées en plans triangulaires bleus.'
  },
  [mind]:{
    bubbles:'Vitrine des souvenirs récents. Quatre niveaux de bulles colorées sur fond violine, tablettes à bord mauve et petit voyant rose au sommet.',
    blue:'Rayon des souvenirs bleus. Quatre rangées régulières de billes bleu ciel à deux reflets blancs, montants en retrait et linteau bleu lumineux.',
    panel:'Pupitre des émotions. Console panoramique incurvée rose nacré, cinq faders surmontés de globes laqués jaune, bleu, rouge, vert et lilas. Sur l’écran supérieur cerclé de rose, dessiner les impulsions multicolores du souvenir.',
    red:'Banque des souvenirs rouges. Batterie verticale de quatre rails de sphères vermillon, socles violets à lèvre rose et diode rouge en tête.',
    shelf:'Meuble de tri. Trois casiers de globes mêlant cinq couleurs, panneau rose tronqué et deux butées de laiton sur le bandeau inférieur.',
    tube:'Goulotte verticale. Deux sphères en attente dans un long tube violet aux bagues lumineuses turquoise. Ouverture supérieure en ellipse sombre.',
    track:'Arrivée des souvenirs. Sphère dorée à reflet crème sur une coupelle de trois anneaux violets. Trait cyan très fin sous le globe.',
    pass:'Aiguillage de la coursive. Déployer deux cordons de lumière cyan ponctués de cinq billes mauves chacun. Une fois ouvert, retirer les cordons et allumer les voyants verts sur les montants.',
    arm:'Bras de distribution. Deux globes rouges et verts au centre d’un tube court, ouverture elliptique à collerette violette.',
    peg:'Butée du tube. Petit mât de verre fumé à trois collerettes orchidée, silhouette verticale très étroite près de l’aiguillage.',
    dome:'Cloche du souvenir solaire. Grand orbe jaune sur deux disques roses empilés, éclat blanc décentré, reflet cyan près du sol.',
    guide:'Balise de transfert. Bille de verre lilas éclairée par-dessous, couronne magenta sur un socle violet à voyant horizontal cyan.',
    reader:'Lecteur de souvenirs. Sphère bleu vif sous une arche pentagonale brillante, double socle à couches roses, ombre violette elliptique.',
    green:'Rayon des souvenirs verts. Quatre étagères de sphères vert pomme à petits éclats blancs, fronton violet à tube vert fluo.',
    packet:'Mémoire en transit. Petit globe ambré isolé, point de lumière blanc au nord-ouest et reflet mauve sur la base de verre.'
  },
  [felt]:{
    hut:'Cabane en carton. Toit triangulaire de feutrine rouge bordé de surpiqûres, hublots en boutons bleus et porte de papier prune.',
    windmill:'Moulin de papier. Quatre ailes cousues en tissu crème et carmin sur un grand bouton jaune, corps évasé en kraft, porte prune à bouton doré.',
    curtain:'Petit théâtre de feutrine. Rideaux carmin noués par des boutons ocre, arc-en-ciel en cinq bandes de tissu sur fond aubergine et deux nuages ouatés. Fronton de carton cousu et scène au chant cannelé.',
    balloon:'Montgolfière du jardin. Ballon à bandes framboise, crème et corail, coutures de laine, bouton vert au centre et nacelle rayée en carton suspendue à deux brins.',
    stalk:'Plate-bande de tissu. Trois fleurs rondes en pétales de feutrine sur des tiges en fil vert, cœurs de gros boutons contrastés.',
    petal:'Parterre des petites chutes. Bouquet étroit de trois fleurs de laine pastel cousues sur tiges raides avec un bouton dans chaque corolle.',
    spool:'Bobine rouge de l’atelier. Cylindre de carton à trou ovale supérieur, surépaisseur de fil cramoisi et bouton bleu épinglé en bas à droite.',
    hill:'Fleurs de la colline. Trois marguerites découpées de hauteurs différentes, pétales en laine et boutons cousus au fil croisé.',
    lace:'Réserve de lacets. Bobine de carton large, fil rose foncé aux brins superposés de biais, attache ronde en nacre turquoise.',
    pass:'Ruban du passage. Tendre entre deux piquets à boutons rouges une bande framboise à double couture écrue. L’enrouler entièrement en gardant les deux boutons à l’ouverture.',
    pin:'Épingle à tête ronde. Bouton bleu dressé sur la tranche, large gorge intérieure, quatre trous noirs reliés par une croix de laine blanche.',
    tent:'Tente des chutes de tissu. Pavillon de kraft ocre évasé à capuchon vert foncé. Reprendre les petits points ivoire le long des arêtes obliques.',
    thread:'Canette de fil bleu. Épais enroulement de brins azur sur carton, centre creux vu de haut et bouton d’attache couleur lagon.',
    wheel:'Roue de la couture. Bouton de bois laqué rouge de grande taille, gorge brun foncé et deux cordons blancs croisés sur ses quatre trous.',
    patch:'Massif des pièces rapportées. Trois longues tiges à fleurs rose, jaune et crème, chacune retenue par un bouton en relief.'
  },
  [snow]:{
    wall:'Mur de neige. Cinq blocs anguleux de banquise aux chapeaux blancs arrondis, disposés en éventail autour du plus haut.',
    post:'Igloo de la poste. Demi-sphère de briques gelées avec cheminée rouge, fenêtres orange et arche de neige. Ajouter à droite une boîte aux lettres sur pied portant une enveloppe crème.',
    igloo:'Grand igloo du village. Large dôme peint en six assises de briques blanches, ombres bleues à droite, deux fenêtres rondes orangées, cheminée rouge à bonnet de neige et entrée voûtée bleu nuit.',
    shed:'Abri des pêcheurs. Petit dôme de neige sans cheminée aux blocs arrondis, voûte claire et seuil de glace turquoise.',
    flag:'Amer de la côte. Tour trapue à rayures rouges et blanches, lumière jaune sous un toit bleu sombre, fanion rouge sur un petit mât voisin.',
    sledge:'Traîneau du col. Deux patins rouges relevés vers la gauche et cinq courtes traverses orange assemblées en claire-voie.',
    hole:'Trou de pêche. Margelle de glace blanche en ellipse, eau marine et flotteur rouge sur un fil coudé suspendu à une canne brune à droite. Petites boules de neige alignées sur la lèvre.',
    tackle:'Traîneau de pêche. Patins de bois rouges, caillebotis blond et boîte de pêche bleue à couvercle blanc avec un fermoir doré.',
    fish:'Réserve de glace du quai. Bouquet de cinq blocs bleu ardoise serrés en hauteur, faces découpées et petites calottes de neige.',
    pass:'Barrière de la glissade. Deux rails rouges derrière des barreaux de neige et deux pointes bleues. Après ouverture, laisser seulement les deux éclats de banquise aux extrémités.',
    float:'Luge de la baie. Longs patins de bois rouge à spatules hautes et lattes de couleur miel débordant à l’arrière.',
    school:'École du village. Igloo à deux fenêtres d’ambre, grand tunnel d’entrée et fanion jaune d’école au sommet du dôme.',
    drift:'Congère du sud. Alignement de blocs de glace aux tranches bleutées, relief central plus élevé et bourrelets blancs à leur sommet.',
    beacon:'Phare des traîneaux. Tour fuselée à cinq assises rouges et blanches, lanterne d’ambre cerclée de bleu et toit conique couleur nuit.'
  },
  [lawn]:{
    porch:'Pavillon du jardin. Lattes de bois couleur miel, toit de tuiles rouges à courte cheminée, montant de fenêtre peint en blanc et porte verte.',
    fence:'Clôture du potager. Sept piquets pointus blanc cassé culminant au milieu, clous sombres sur deux traverses en bois blond.',
    sun:'Allée des tournesols. Cinq grands capitules jaune d’or échelonnés en éventail sur tiges vertes, deux feuilles opposées par pied et disques bruns constellés de graines. Long bac de terre cuite.',
    barn:'Remise principale. Volume orange aux planches horizontales sous un toit rouge à pans brisés. Porte de bois vert, deux fenêtres bleues et un petit tournesol de chaque côté.',
    hedge:'Haie du cimetière. Cinq petits arbustes serrés au port arrondi et aux baies vermillon, sous-bois vert profond et liserés jaune anis.',
    stone:'Carré des pierres. Trois stèles bleu gris fendillées aux arêtes de lumière, touffe de gazon sombre masquant le pied.',
    seed:'Bordure des semis. Sept piquets blancs festonnés terminés en pointes inégales, attaches de fer brun et deux planches de soutien.',
    tree:'Petit verger. Arbres à cimes jointes en deux tons verts, fruits rouges sur les côtés, tiges à deux grandes feuilles à la base.',
    roses:'Rosiers de l’entrée. Bouquet dense de petites fleurs écarlates à cœur brun à gauche du portail de jardin.',
    pass:'Portillon du gazon. Cinq lattes crème sur deux traverses entre montants gris. Après déverrouillage, garder les piquets gris aux petits globes verts et dégager le centre.',
    mower:'Tondeuse de jardin. Machine basse en tôle rouge sur deux grandes roues bleues, moteur sombre strié et long brancard oblique vers la droite.',
    crypt:'Caveau au fond de la parcelle. Trois hautes stèles grises aux têtes arrondies, épitaphes en traits bleus, fissures irrégulières et tapis de mousse.',
    daisies:'Bordure de marguerites. Cinq petites fleurs aux rayons blancs et boutons orange, serrées à faible hauteur au milieu de feuilles en pointes.',
    box:'Abri des outils. Petit pavillon de bois blond, porte verte à imposte vitrée et toiture rouge en croupe. Fleurs jaunes devant les fenêtres.',
    garden:'Grand parterre. Longue jardinière en bois rougeâtre garnie de petits tournesols et de feuillage bicolore disposé en quinconce.',
    tomb:'Monticule de la route basse. Trois pierres bleutées dont celle du milieu se dresse plus haut. Courtes rainures bleues sous les fissures.'
  },
  [sand]:{
    grass:'Touffe géante. Brins effilés à deux tons verts dépassant la grande fleur crème qui pousse entre les feuilles.',
    slide:'Toboggan de jardin. Échelle jaune à montants verts, descente orange bordée de rouge tournant à gauche au ras du sol et fanion de course en haut.',
    sand:'Bac à sable géant. Assemblage de sept grosses planches rouges, bleues, jaunes et vertes sur le bord proche. Seau rouge à anse noire à gauche et pelle bleue plantée de biais à droite. Semer des grains clairs sur le sable en trapèze.',
    bucket:'Seau du chemin. Grand récipient en plastique bleu à lèvre ivoire vue de biais, anse pendante noire et poignée jaune canari.',
    castle:'Fort de sable. Trois tours crénelées de sable tassé ocre blond percées de baies brunes, grand drapeau bleu sur la tour du milieu.',
    stem:'Tige au coin du jardin. Lames verticales vert forêt et vert anis, une marguerite blanche en surplomb de la touffe.',
    chalk:'Boîte de craies. Large boîte rectangulaire rouge à bande de plastique jaune, cinq pastilles orangées en relief sur le couvercle.',
    hoop:'Anneau de jeu. Bouée de plastique rouge à revers crème, posée à plat dans une perspective très basse.',
    marbles:'Billes oubliées. Trois sphères transparentes serrées en pyramide, azur, magenta et orange, deux reflets blancs sur chaque bille.',
    ball:'Balle du toboggan. Sphère de plastique souple rouge fraise, dessous sombre et grand éclat rond blanc sur le dessus.',
    car:'Voiture de poche. Cabine rouge aux vitres bleu clair sur une caisse bleue à bande orange et deux roues bleu nuit démesurées.',
    brick:'Grande brique de jeu. Bloc de plastique rouge en relief, rangée de cinq plots jaunes et liseré orange sur le bas.',
    blade:'Palissade de verdure. Cinq grandes lames d’herbe pointues autour d’une fleur blanche, nervures citron sur fond émeraude.',
    teacup:'Petit seau de dînette. Récipient rose à anse jaune et noir, lèvre ovale ivoire et intérieur couleur lie de vin.',
    pass:'Barrage de briques. Ranger cinq blocs de plastique de couleurs différentes entre deux montants. Remiser toutes les briques à l’ouverture, laisser les deux potelets de bois.',
    leaf:'Feuillage de la poterne. Fleur bleu pervenche à cœur orange au premier plan, larges feuilles pointues en éventail derrière elle.'
  },
  [iron]:{
    office:'Bureau de la casse. Guérite en tôle ondulée rouille, bandeau d’acier riveté en toiture, porte sombre à lampe bleue et triple verrière orangée.',
    hoist:'Grue magnétique. Potence déportée vers la droite en poutrelles croisées bleu acier, chevrons jaunes et électroaimant rouge suspendu à deux câbles.',
    press:'Presse à ferraille. Grand portique couleur rouille boulonné sur convoyeur à rouleaux. Deux vérins argentés appuient sur une traverse dentelée zébrée de noir et de jaune. Une carcasse ocre attend sous les dents, entre les deux montants à feux rouges.',
    radio:'Poste de la casse. Caisson brun orangé à cadran bleu nuit gradué, antenne oblique, grille de haut-parleur de chaque côté et deux boutons au centre.',
    wreck:'Pile du parc automobile. Trois voitures de profil à moitié compactées superposées de travers. Carrosseries vert sombre, rouge et moutarde.',
    heap:'Tas de tôles. Trois étages de petites épaves tassées, vitrages noirs et phares clairs aux angles, silhouette plus étroite en haut.',
    cube:'Blocs de compression. Trois caisses cabossées de fer et de cuivre à grilles d’aération et boulons en retrait.',
    bales:'Paquets de rebut. Trois parallélépipèdes en métal brossé roux et gris foncé, trous oblongs sur chaque face et rivets noirs aux coins.',
    hold:'Réserve du broyeur. Deux carrosseries écrasées, verte en bas et rouge au-dessus, pneus sombres débordant sur la tôle inférieure.',
    pass:'Barrière de la presse. Double traverse jaune à hachures obliques noires et poteaux de métal. Remonter les deux traverses hors du cadre et éclairer les feux verts après ouverture.',
    tires:'Stock de pneus. Trois anneaux noirs disposés en triangle, jantes grises à six ouvertures autour d’un axe clair.',
    spool:'Treuils de récupération. Trois grandes roues d’acier noir à moyeu laiton et rayons évidés, assemblées sur deux niveaux.',
    axle:'Train de roues. Pyramide basse de trois jantes percées ceinturées de caoutchouc noir, écrou central blanc cassé.',
    scrap:'Réserve sud. Empilement incliné de trois épaves de couleurs alternées, vitres sombres et fines bosses au centre des portières.',
    chute:'Benne de sortie. Trois cubes de métal brun et gris aux fentes verticales sous un panneau jaune rayé de noir à la sortie du tapis.'
  },
  [rain]:{
    cliff:'Source de la clairière. Cascade étroite de filets blanc et bleu sous deux bouquets de verdure surélevés. Écume turquoise autour de petites feuilles.',
    fern:'Fougère géante. Cinq frondes en éventail sur fond de jungle, folioles découpées de deux verts et nervures jaune anis.',
    tree:'Cœur de FernGully. Vieux tronc noueux à racines cuivrées et à vaste ramure chargée de lianes terminées par des perles de lumière. Niche triangulaire au creux du bois, halo vert et éclats blancs entre deux bouquets de fougères et de fleurs roses.',
    orchid:'Orchidée de lumière. Grande fleur rose à cœur mauve irisé suspendue au-dessus de plusieurs fougères disposées en éventail.',
    fell:'Tronc sectionné. Souche haute à écorce creusée de sillons brun rouge, anneaux de croissance sur la coupe blonde et longue fente latérale.',
    blade:'Vestige du Broyeur. Grand disque à quatorze dents d’acier blanchi monté sur une caisse de tôle rouille, plaque rayée jaune et noire au pied.',
    bud:'Floraison de la crête. Bouton rose vif aux étamines dorées sur une gerbe de petites frondes vertes à pointes claires.',
    nest:'Abri de la canopée. Trois chapeaux bruns mouchetés de blanc sur de fins pieds de bois pâle, couverture ovale centrale en hauteur.',
    pool:'Vasque de la source. Plan d’eau en ellipse vert sombre à bord cyan, reflets blancs et petites feuilles vert vif flottant au bord.',
    sprout:'Repousse de la rive. Bouquet bas de fougères en étoile, deux verts alternés et ombre bleu nuit sous les folioles.',
    reeds:'Bord humide. Éventail large de frondes ciselées aux nervures chartreuse, feuilles basses pointées vers les berges.',
    cap:'Champignons du gué. Trois coiffes rouges à pois ivoire en gradins sur des pieds couleur crème, petit contour brun sombre.',
    grove:'Sous-bois fleuri. Corolle rose géante à disque mauve brillant et couronne de frondes en éventail au sol.',
    stump:'Souche du défrichement. Large disque de coupe jaune orangé en perspective, quatre anneaux de bois et lézarde noire sur le côté droit.',
    pass:'Tressage de la clairière. Deux lianes courbées et ponctuées de perles vertes tendues entre de petites souches. Les lianes se retirent à l’ouverture, conserver les deux souches.',
    logs:'Bois coupé. Trois billots de hauteurs différentes, coupes jaune miel cerclées de brun et cassures rayonnant vers la droite.'
  }
};

function centre(world,plan,brief){
  return {plan,ground,prop,air,sprites:sprites[world],brief};
}
export default {
  [ice]:centre(ice,migration,'Creuser deux longues failles dans le plateau, interrompues par les langues de glace praticables. Depuis les empreintes du troupeau, orienter le regard vers l’arche de glace bleue et la vasque lumineuse. Le détour de l’ouest passe derrière les défenses et les deux tables de grès.'),
  [mind]:centre(mind,memories,'Disposer le pupitre de mixage au point de convergence des rails violets. Les rangées de sphères bleues et rouges encadrent l’écran, tandis que les couleurs mélangées mènent au tube du côté droit. Les aiguillages donnent accès par le nord aux étagères en retrait.'),
  [felt]:centre(felt,sewing,'Tendre des bandes de kraft à couture de laine sur un patchwork vert. Suivre les boutons du jardin vers le théâtre de feutrine, entre le moulin et la montgolfière. À gauche, la bobine rose et le bouton bleu encadrent le ruban qui coupe le petit circuit.'),
  [snow]:centre(snow,fishing,'Autour du trou de pêche, dessiner une glissade qui en fait le tour par trois côtés. La poste et le grand igloo blanc dominent le village. La voie de l’est longe les balises rouges et le phare. Les fines doubles rainures des traîneaux donnent le sens des pistes.'),
  [lawn]:centre(lawn,flowers,'Les dalles du jardin courent de la clôture blanche aux tombes de la rive droite. Ouvrir des passages en escalier entre les bandes de gazon. Cinq grands tournesols indiquent le milieu de la pelouse, entre la maison et la tondeuse. Garder la traverse de la haie à l’ouest.'),
  [sand]:centre(sand,yard,'À hauteur de bille, tracer les méandres d’un circuit de sable bordé de petits cailloux. Le toboggan rouge et les tours crénelées encadrent le bac bariolé où une pelle bleue dépasse du rebord. Au sud, un rempart de briques sépare le petit seau des hautes herbes.'),
  [iron]:centre(iron,scrap,'Faire aboutir les bandes de rouleaux au pied de la presse à ferraille. Le bruit du poste à droite et les étincelles de la traverse accompagnent le passage des carcasses. Les ruelles de tôle se divisent au niveau des épaves et rejoignent la guérite par le nord.'),
  [rain]:centre(rain,glade,'Organiser la clairière autour du vieux tronc lumineux, au point de rencontre des passerelles de la cascade et de la trace ocre laissée par le Broyeur. Dessiner deux passages tournant autour de la mousse. Les lianes du seuil marquent la frontière entre forêt et souches coupées.')
};
