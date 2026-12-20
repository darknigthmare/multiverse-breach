import { TAU, cream, gold, ink, rect, line, poly, oval, glow, floor, at } from './mosaicFacadeBrushes.js';
import { path, block, run, site } from './mosaicStreetPlans.js';
import { STREET_ROUTES } from './mosaicStreetRoutes.js';
import { MOSAIC_PERSON_FOOT_OFFSET as FOOT } from './mosaicCityRuntime.js';
import { drawBiomeGround } from './mosaicBiomeGround.js';

const office='Camera Cafe', festival='La Cite de la Peur', brigade='Les Visiteurs du Futur';
const attic='Les Zinzins de l’espace', tribe='RRRrrrr!!!', news='Téléchat', city='Woodruff';
const tall=(id,...args)=>block(id,'tower',...args);
const low=(id,...args)=>block(id,'plinth',...args);
const machine=(id,...args)=>block(id,'turbine',...args);
const gate=(x,y,w)=>block('pass','gate',x,y,w,42);
const trial=(world,...points)=>run(...STREET_ROUTES[world].slice(3),...points);

// The mail route zigzags between two wings. The badge reader gives
// the shorter connection from reprographics to the time clock.
function offices(){
  const mail=[[180,245],[380,245],[380,100],[687,100],[687,204],[1050,204],[1050,85],[1370,85],[1370,232],[1740,232]];
  return {
    landmarks:[
      tall('lift',216,419,221,162),low('clock',500,199,112,83),
      tall('archives',488,455,145,122),machine('coffee',817,435,276,162),
      machine('water',1140,438,121,147),tall('glass',1475,420,236,198),
      machine('printer',261,643,175,101),low('paper',442,648,109,91),
      gate(1562,654,124),low('bin',1662,654,62,107),
      low('desk',283,927,264,114),low('cups',682,915,137,121),
      low('phone',1130,933,164,103),low('chair',1425,931,122,108)
    ],
    sites:[site('A',687,100,'Bureau du courrier','Mail room'),site('B',1740,812,'Borne de pointage','Clock terminal')],
    flow:trial(office,mail[1],mail[3],mail[5],mail[7],mail[8]),
    paths:[
      path('mail',66,...mail),path('access',65,[180,245],[72,245],[72,1040],[1740,1040],[1740,232]),
      path('reception',73,[72,555],[601,555],[601,581],[1284,581],[1284,555],[1740,555]),
      path('lift',57,[380,245],[380,555]),path('cup',57,[687,204],[613,204],[613,555]),
      path('water',58,[1050,204],[1020,204],[1020,581]),path('glass',59,[1370,232],[1284,232],[1284,581]),
      path('time',56,[1562,555],[1562,812]),path('desks',84,[72,774],[550,774],[550,737],[1284,737],[1284,812],[1740,812]),
      path('exit',68,[840,581],[840,1040]),path('press',62,[550,555],[550,1040]),
      path('calls',54,[990,737],[990,1040]),path('audit',66,[1284,581],[1284,1040]),
      path('post',56,[1562,812],[1562,1040])
    ]
  };
}

function cannes(){
  const promenade=[[180,245],[380,86],[610,86],[788,264],[988,264],[1166,86],[1444,86],[1584,226],[1740,245]];
  return {
    landmarks:[
      tall('palm',235,405,148,160),tall('banner',533,418,171,162),
      machine('booth',854,433,345,154),tall('poster',1171,428,146,172),
      tall('grove',1481,427,194,163),low('can',909,100,124,71),
      low('steps',226,641,174,88),gate(385,642,121),low('rope',492,642,81,91),
      machine('camera',1627,648,112,147),low('car',317,912,270,120),
      low('clap',677,925,136,102),low('case',1076,921,153,95),low('sail',1439,911,138,121)
    ],
    sites:[site('A',610,86,'Balcon du Palais','Festival balcony'),site('B',1412,1040,'Port des vedettes','Launch quay')],
    flow:trial(festival,promenade[1],promenade[3],promenade[4],promenade[5],promenade[7]),
    paths:[
      path('terrace',82,...promenade),path('port',70,[180,245],[83,349],[83,935],[188,1040],[1740,1040],[1740,245]),
      path('queue',61,[83,527],[385,527],[385,769],[83,769]),path('tickets',55,[380,86],[385,527],[652,555],[851,606],[1074,555],[1328,555],[1440,603],[1548,537],[1740,537]),
      path('climb',58,[610,86],[656,238],[652,555]),path('west-stair',58,[1166,86],[1074,275],[1074,555]),
      path('east-stair',58,[1444,86],[1328,237],[1328,555]),
      path('carpet',120,[851,606],[825,795],[825,1040]),
      path('croisette',76,[385,769],[558,720],[825,795],[1103,720],[1295,806],[1511,745],[1740,812]),
      path('press',57,[652,555],[558,720],[514,925],[514,1040]),
      path('pier',61,[1074,555],[1103,720],[965,856],[965,1040]),
      path('seafront',59,[1440,603],[1295,806],[1210,954],[1210,1040]),
      path('balcony',51,[1548,537],[1511,745],[1584,874],[1584,1040])
    ]
  };
}

function timeRift(){
  const fracture=[[180,245],[298,106],[553,182],[742,91],[970,253],[1115,145],[1388,249],[1586,111],[1740,245]];
  return {
    landmarks:[
      tall('subway',280,431,243,156),tall('spire',570,429,108,159),
      machine('iris',881,430,310,157),tall('shell',1191,439,155,135),
      low('bunker',1458,448,163,137),low('crater',913,83,106,65),
      machine('drum',187,624,134,74),machine('engine',1471,654,98,111),
      gate(1580,651,105),low('roadblock',1673,657,68,124),
      low('car',310,916,160,103),low('debris',657,921,173,104),
      machine('dish',1142,923,140,105),low('track',1453,914,169,94)
    ],
    sites:[site('A',742,91,'Balise du passé','Past beacon'),site('B',1740,812,'Veille de 2555','2555 watch')],
    flow:trial(brigade,fracture[1],fracture[2],fracture[4],fracture[6],fracture[7]),
    paths:[
      path('fissure',79,...fracture),path('arc',66,[180,245],[70,415],[70,812],[70,978],[132,1040],[1740,1040],[1740,245]),
      path('boulevard',91,[70,812],[492,556],[677,556],[908,596],[1075,551],[1353,585],[1580,537],[1740,537]),
      path('metro',57,[70,557],[492,556],[430,317],[553,182]),
      path('tower',66,[742,91],[677,294],[677,556]),path('souvenir',59,[1115,145],[1075,313],[1075,551]),
      path('lab',56,[1388,249],[1323,355],[1353,585]),path('east',64,[1586,111],[1580,537],[1580,812]),
      path('echo',76,[70,812],[333,812],[677,679],[908,778],[1188,778],[1353,702],[1580,812],[1740,812]),
      path('yesterday',65,[492,556],[677,679],[446,891],[446,1040]),
      path('tomorrow',75,[908,596],[908,778],[828,856],[828,1040]),
      path('turn',68,[1075,551],[1188,778],[987,896],[987,1040]),
      path('scars',61,[1353,585],[1353,702],[1291,926],[1291,1040]),
      path('ramp',60,[1580,812],[1666,1040])
    ]
  };
}

function rafters(){
  const ridge=[[180,245],[316,245],[471,90],[624,245],[786,90],[950,245],[1108,90],[1261,245],[1427,93],[1587,245],[1740,245]];
  return {
    landmarks:[
      tall('flue',205,442,168,173),machine('console',484,429,178,150),
      tall('saucer',845,430,360,154),tall('window',1190,421,110,171),
      tall('stove',1474,408,180,167),low('tyre',932,63,90,54),
      low('roll',206,647,158,103),gate(357,661,114),low('boxes',474,660,104,101),
      low('dryer',1646,649,94,130),low('crate',285,909,178,130),
      low('bag',655,930,181,119),machine('fan',1070,924,140,96),low('bath',1436,918,166,96)
    ],
    sites:[site('A',180,245,'Pot de cheminée','Chimney pot'),site('B',1427,93,'Faîte des tuiles','Roof ridge')],
    flow:trial(attic,ridge[2],ridge[4],ridge[5],ridge[7],ridge[9]),
    paths:[
      path('ridge',68,...ridge),path('lip',72,[180,245],[72,353],[72,1040],[1740,1040],[1740,245]),
      path('apron',69,[72,578],[357,578],[610,549],[838,614],[1095,563],[1294,576],[1587,508],[1740,508]),
      path('beam',66,[316,245],[357,578],[357,762]),
      path('stairs',65,[624,245],[610,549],[862,786],[953,888],[953,1040]),
      path('mount',62,[1108,90],[1095,563],[862,786],[773,854],[773,1040]),
      path('shelf',63,[1261,245],[1294,576],[1508,750]),
      path('vent',55,[1587,245],[1587,508],[1508,750],[1613,1040]),
      path('truss',72,[72,762],[357,762],[610,720],[862,786],[1095,720],[1289,810],[1508,750],[1740,812]),
      path('ladder',63,[838,614],[862,786],[817,1040]),
      path('west',54,[610,549],[610,720],[474,837],[474,1040]),
      path('east',56,[1095,563],[1095,720],[1289,810],[1289,1040])
    ]
  };
}

function clearing(){
  const ridge=[[180,245],[282,123],[551,82],[709,162],[819,231],[1061,262],[1274,148],[1529,109],[1740,245]];
  return {
    landmarks:[
      tall('falls',226,408,197,158),tall('shrine',486,417,168,166),
      tall('tent',847,438,311,144),tall('hearth',1180,433,133,164),
      tall('pines',1462,406,220,152),low('boulder',915,93,131,75),
      low('ford',232,635,163,89),low('rocks',1468,653,123,118),
      gate(1593,651,122),tall('log',1696,649,67,133),
      low('canoe',236,912,222,85),low('rack',646,911,145,131),
      low('soap',1112,923,145,114),low('camp',1442,904,130,96)
    ],
    sites:[site('A',282,123,'Source du village','Village spring'),site('B',1740,812,'Abri de la chasse','Hunting lodge')],
    flow:trial(tribe,ridge[1],ridge[2],ridge[4],ridge[6],ridge[7]),
    paths:[
      path('ravine',57,...ridge),path('shore',53,[180,245],[64,344],[79,757],[64,935],[149,1040],[1740,1040],[1758,740],[1753,426],[1740,245]),
      path('ford',59,[79,757],[392,704],[617,778],[827,793],[1081,775],[1274,703],[1556,821],[1740,812],[1758,740]),
      path('circle',76,[392,704],[444,559],[676,561],[830,603],[1089,561],[1325,568],[1274,703]),
      path('spring',61,[282,123],[365,293],[368,500],[444,559],[74,534]),
      path('prey',61,[709,162],[630,259],[632,423],[676,561],[617,778],[432,921],[420,1040]),
      path('scent',69,[1061,262],[1089,561],[1081,775],[977,876],[969,1040]),
      path('fork',58,[1274,148],[1304,369],[1325,568],[1584,519],[1755,521]),
      path('weir',55,[1529,109],[1647,310],[1584,519],[1593,599],[1593,718],[1556,821],[1618,1040]),
      path('camp',63,[1274,703],[1248,864],[1278,1040]),
      path('burden',61,[830,603],[827,793],[791,931],[822,1040]),
      path('hoof',51,[79,757],[392,815],[432,921])
    ]
  };
}

function broadcast(){
  const rail=[[180,245],[312,116],[561,116],[669,224],[815,282],[985,282],[1131,224],[1239,116],[1511,116],[1640,245],[1740,245]];
  return {
    landmarks:[
      low('lights',238,432,156,156),machine('crt',509,436,194,163),
      tall('desk',854,433,333,168),machine('radio',1191,439,149,134),
      tall('mic',1498,412,142,185),low('tape',896,130,234,91),
      low('boom',174,661,143,147),gate(315,650,126),low('cord',429,650,85,79),
      machine('lens',1641,638,96,130),low('camera',295,927,218,101),
      low('reel',669,922,128,102),machine('dial',1124,923,151,108),low('light',1418,925,147,113)
    ],
    sites:[site('A',312,116,'Régie du journal','Newsroom controls'),site('B',1640,245,'Balcon des objets','Objects’ balcony')],
    flow:trial(news,rail[1],rail[3],rail[5],rail[6],rail[8]),
    paths:[
      path('rail',68,...rail),path('stage',58,[180,245],[55,434],[55,893],[202,1040],[1740,1040],[1740,245]),
      path('track',71,[55,528],[315,528],[522,560],[682,592],[855,608],[1028,592],[1188,560],[1395,528],[1740,528]),
      path('audience',78,[55,795],[315,795],[487,716],[692,786],[855,821],[1018,786],[1223,716],[1395,795],[1740,795]),
      path('tally',57,[312,116],[366,269],[366,528]),
      path('on-air',62,[669,224],[652,421],[682,592],[487,716],[506,895],[506,1040]),
      path('wave',56,[1131,224],[1070,431],[1028,592],[1223,716],[1265,856],[1265,1040]),
      path('rig',59,[1239,116],[1344,293],[1395,528],[1530,658],[1395,795]),
      path('audio',56,[315,528],[315,795]),path('boom',65,[855,608],[855,821],[822,1040]),
      path('cable',54,[1018,786],[956,946],[956,1040]),path('cart',59,[1600,795],[1600,1040])
    ]
  };
}

function lowerCity(){
  const climb=[[180,245],[302,245],[302,134],[579,134],[579,248],[770,248],[770,94],[1114,94],[1114,239],[1346,239],[1346,129],[1640,129],[1640,245],[1740,245]];
  return {
    landmarks:[
      tall('cask',211,425,135,156),tall('eye',482,423,204,173),
      machine('forest',831,431,312,158),tall('kettle',1158,432,174,166),
      tall('hut',1496,416,179,161),low('valve',437,235,91,62),
      low('sink',209,652,143,96),low('grill',1476,644,121,136),
      gate(1592,662,102),low('drip',1686,655,68,124),
      low('boat',263,923,211,97),machine('pump',636,934,138,99),
      low('gear',1153,925,139,112),low('vats',1443,920,156,105)
    ],
    sites:[site('A',770,94,'Courroie des hauteurs','Upper belt'),site('B',1634,1040,'Évacuation des eaux','Storm drain')],
    flow:trial(city,climb[2],climb[4],climb[6],climb[8],climb[11]),
    paths:[
      path('stairs',63,...climb),path('base',64,[180,245],[79,346],[79,941],[178,1040],[1740,1040],[1740,245]),
      path('supply',85,[79,564],[344,564],[344,700],[561,700],[644,783],[924,783],[1007,700],[1365,700],[1365,798],[1740,798]),
      path('steam',59,[344,564],[613,564],[686,596],[1019,596],[1051,564],[1339,564],[1377,526],[1740,526]),
      path('spur',60,[302,245],[344,287],[344,564]),
      path('west',53,[579,248],[626,328],[626,564],[561,700]),
      path('east',64,[1114,239],[1034,312],[1034,564],[1007,700]),
      path('furnace',62,[1346,239],[1339,564],[1365,700]),
      path('dam',53,[1640,245],[1640,526],[1592,572],[1592,798]),
      path('overflow',59,[79,800],[244,800],[344,700],[437,793],[437,1040]),
      path('sink',73,[836,596],[836,783],[836,1040]),
      path('elbow',59,[1007,700],[1007,1040]),path('return',61,[1365,798],[1288,875],[1288,1040]),
      path('lock',56,[1592,798],[1592,998],[1634,1040])
    ]
  };
}

// Each central floor runs to the mouths of the outer roads. The rest of
// the district keeps its biome, paving, lamps and promenade markings.
const mint='#99f3de', aqua='#46b7c8', blue='#415785', coral='#f75656', wine='#9f3645';
const plum='#513350', steel='#77939b', snow='#fff9de', amber='#db7c39', walnut='#723f3a';
const colors={
  [office]:['#406a71','#ffe9b6','#786157','#dfb485'],
  [festival]:['#83617a','#f7c477','#92323f','#c9414f'],
  [brigade]:['#4b504b','#8ad8bf','#53524c','#737667'],
  [attic]:['#77474f','#f4ac52','#85473b','#ae6948'],
  [tribe]:['#54714a','#84914a','#865a3b','#ca9054'],
  [news]:['#2d3858','#6dafc5','#20517d','#536795'],
  [city]:['#244855','#ffbf53','#754038','#a25734']
};

function bands(c,points,...strokes){
  for(const [w,col] of strokes)line(c,points,col,w);
}
function dial(c,x,y,r,n,col,marks=ink){
  oval(c,x,y,r,r,col,ink,3);
  oval(c,x,y,r-5,r-5,null,marks);
  for(let i=0;i<n;i++){
    const a=TAU*i/n;
    line(c,[[x+(r-6)*Math.cos(a),y+(r-6)*Math.sin(a)],[x+(r-10)*Math.cos(a),y+(r-10)*Math.sin(a)]],marks,3);
  }
  oval(c,x,y,4,4,marks);
}
function star(c,x,y,r,col){
  poly(c,[[x,y-r],[x+2,y-2],[x+r,y],[x+2,y+2],[x,y+r],[x-2,y+2],[x-r,y],[x-2,y-2]],col,null);
}
function paper(c,x,y,t){
  at(c,x,y,()=>{
    c.rotate(t);
    rect(c,-10,-10,24,29,'#1b243e40');rect(c,-12,-12,23,28,snow);
    rect(c,-10,-9,10,3,coral);
    for(let i=0;i<4;i++)rect(c,-9,-3+i*4,i%2?14:18,1,steel);
  });
}
function planks(c,x,y,w,h,wood,light){
  floor(c,x,y,w,h,wood);
  for(let j=0;j<h-5;j+=14){
    rect(c,x+2,y+j+1,w-4,2,light);rect(c,x,y+j,w,1,ink+'aa');
    for(let n=6;n<w-10;n+=63){
      rect(c,x+n,y+j+5,3,3,ink+'88');
      rect(c,x+n+6,y+j+6,Math.min(w-n-9,24+j%30),1,light);
    }
  }
}

function underlay(c,u){
  const [col,rim]=colors[u];
  c.fillStyle=col;c.fillRect(0,-24,1800,1110);
  if(u===office || u===festival){
    const tiles=u===festival;
    for(let y=-24;y<1092;y+=52)for(let x=0;x<1800;x+=52){
      const offset=(x+y+24)%104;
      rect(c,x+1,y+1,50,50,tiles?(offset?'#c2978a':'#d7b49c'):(offset?'#639798':'#568887'));
      rect(c,x+2,y+1,48,2,'#ffffff40');
      if(tiles)poly(c,[[x-7,y],[x,y-7],[x+7,y],[x,y+7]],'#765370',null);
    }
    if(!tiles) {
      for(let x=74;x<1750;x+=386){
        floor(c,x,300,284,230,'#204352');
        for(let i=0;i<13;i++)rect(c,x+3+i*22,304,16,222,'#426771');
      }
    } else {
      for(let x=165;x<1710;x+=15){
        const y=918+Math.sin(x*.019)*18;
        rect(c,x,y,16,170,'#488c9e');rect(c,x,y,16,4,cream);
        rect(c,x,y+14,16,10,aqua);rect(c,x,y+56+x%23,16,3,'#c7ffff92');
      }
    }
  } else if(u===brigade){
    for(let n=0;n<870;n++){
      const x=n*431%1780,y=n*n*139%1087;
      poly(c,[[x-13,y-8],[x+4,y-8],[x+16,y+1],[x-9,y+7]],n%4?'#686658':'#33393b',null);
    }
    for(let x=42;x<1740;x+=273)bands(c,[[x,0],[x-34,186],[x+24,218],[x-43,596],[x+40,689],[x-6,1044]],[11,'#74674f'],[6,'#282d30']);
    for(let i=0;i<4;i++)oval(c,881,527,159+i*100,68+i*65,null,rim+'80',4);
  } else if(u===attic){
    for(let i=0;i<10;i++)planks(c,180*i,-23+(i%2)*-15,178,1120,i%3?'#834446':'#874a45','#b4654d');
    for(let x=18;x<1800;x+=291)bands(c,[[x,-16],[x+150,636],[x+34,1081]],[25,ink],[18,'#522c39'],[6,'#8e4a46']);
  } else if(u===tribe){
    for(let n=0;n<2600;n++){
      const x=n*233%1800,y=n*517%1087;
      line(c,[[x-7,y-4],[x,y],[x+5,y-7]],n%4?'#6e8644':'#3e5a44',3);
    }
    const creek=[[233,-27],[307,220],[212,425],[260,547],[205,872],[0,1051]];
    bands(c,creek,[150,'#92693a'],[125,'#deb661'],[107,'#9bdebf'],[90,'#3b8f91']);
    for(let i=0;i<43;i++)rect(c,199+i*43%61,458+i*9,13+i%20,3,'#b3f3d9a8');
    oval(c,831,674,227,144,'#ba854c','#90723c',11);
  } else if(u===news){
    for(let r=820;r>0;r-=66){
      oval(c,853,589,r,r*.79,null,'#476693',4);
      oval(c,853,589,r+19,r*.79+15,null,'#263455',12);
    }
    for(let i=0;i<16;i++){
      const a=i*TAU/16;
      line(c,[[853,589],[853+900*Math.cos(a),589+590*Math.sin(a)]],'#507fb185',5);
    }
    for(let n=0;n<42;n++)star(c,n*497%1760,n*257%1080,6+n%7,'#aadcf98c');
  } else {
    for(let y=-12;y<1096;y+=60){
      rect(c,1,y,1790,54,'#2d6270');
      for(let n=0;n<51;n++)rect(c,n*79%1730,y+(n*17+y)%47,7+n%25,3,'#568789');
    }
    for(let i=0;i<4;i++){
      const x=i*433+145;
      bands(c,[[x,16],[x,365],[x+134,439],[x+134,777],[x,848],[x,1044]],[47,ink],[40,'#6b4243'],[32,'#99523b'],[14,'#c37e48']);
    }
  }
}

function roads(c,u,paths){
  const [,rim,sill,pave]=colors[u];
  c.lineCap=u===tribe?'round':'square';
  c.lineJoin=u===tribe||u===news?'round':'bevel';
  for(const [extra,col] of [[15,ink+'af'],[10,rim],[5,sill],[-6,pave]])
    for(const p of paths)line(c,p.points,col,p.width+extra);
  for(const {points,width,id} of paths){
    const edge=width/2-9;
    for(let i=1;i<points.length;i++){
      const [x,y]=points[i-1],[a,b]=points[i],len=Math.hypot(a-x,b-y);
      at(c,x,y,()=>{
        c.rotate(Math.atan2(b-y,a-x));
        if(u===city || u===attic || u===office){
          const step=u===office?42:u===city?15:24;
          for(let j=step/2;j<len;j+=step){
            rect(c,j,-edge,2,edge*2,ink+'75');rect(c,j+2,-edge,2,edge*2,cream+'65');
            if(u!==office)for(const d of [-edge+3,edge-5])rect(c,j+6,d,3,3,ink);
          }
          if(u===city)for(const d of [-edge,edge])rect(c,0,d,len,2,cream);
        } else if(u===festival){
          for(const d of [-edge,edge]){
            rect(c,0,d,len,3,gold);
            for(let j=27;j<len;j+=44)oval(c,j,d+1,4,4,cream,walnut);
          }
          if(id==='carpet')for(let j=0;j<len;j+=22){
            rect(c,j,-edge+4,5,edge*2-8,'#942c46');rect(c,j+5,-edge+4,2,edge*2-8,'#ff8366');
          }
        } else if(u===brigade){
          for(let j=12;j<len-12;j+=48)rect(c,j,-2,23+j%7,4,'#e6c77e');
          for(let j=18;j<len;j+=63)line(c,[[j,edge],[j-8,edge-6],[j-4,edge-8],[j-10,edge-17]],'#474447',2);
        } else if(u===news){
          rect(c,0,-6,len,12,'#273b63');rect(c,0,-2,len,4,'#87dbe2');
          for(let j=22;j<len;j+=38)oval(c,j,0,4,4,j%3?cream:coral);
        } else {
          for(let j=7;j<len;j+=13){
            const dy=Math.sin(j*j*.021)*edge;
            oval(c,j,dy,3+(j%8),3,j%3?'#dfaa5b':'#9a6442');
            if(j%4===0)rect(c,j,-dy,3,3,cream);
          }
        }
      });
    }
  }
}

function details(c,u){
  if(u===office){
    for(let i=0;i<19;i++)paper(c,224+i*33,727+Math.sin(i*.34)*61,-i*.25);
    for(const x of [723,971,1008]){
      oval(c,x,588+(x%71),20,16,null,'#67423183',4);
      oval(c,x+15,612+(x%71),5,4,'#70422b95');
    }
  }else if(u===festival){
    for(const d of [-1,1])for(let n=0;n<5;n++){
      const x=851+d*77-4*n,y=653+n*64;
      if(n<4)line(c,[[x,y],[x+3*d,y+35],[x-4,y+64]],wine,6);
      oval(c,x,y+18,11,5,gold,ink);floor(c,x-2,y,4,19,gold);
      oval(c,x,y,6,6,gold,ink);
    }
  }else if(u===brigade){
    for(let i=0;i<4;i++)oval(c,870,698,82+i*21,39+i*13,null,i%2?mint+'90':ink+'87',4);
    for(let i=0;i<12;i++){
      const a=i*TAU/12;
      line(c,[[870+114*Math.cos(a),698+58*Math.sin(a)],[870+136*Math.cos(a),698+74*Math.sin(a)]],mint,4);
    }
  }else if(u===attic){
    for(const d of [-1,1])for(let i=0;i<9;i++){
      const x=846+d*(109+i*29),y=556+i*23;
      line(c,[[x,y-9],[x+6*d,y],[x,y+9]],'#fac870',4);
    }
    for(let i=0;i<5;i++)oval(c,840,691,36+i*35,15+i*19,null,i%2?'#eea25c':'#f3d09b',3);
  }else if(u===tribe){
    // Mark out the missing stone. The three lines of tracks end at the circle.
    for(let i=0;i<15;i++){
      const a=i*TAU/15;
      oval(c,824+134*Math.cos(a),681+67*Math.sin(a),12,8,i%3?'#dbb378':'#a9754d',walnut);
    }
    poly(c,[[759,700],[811,653],[886,674],[851,706],[799,711]],'#d79a5e',cream,5);
    for(let i=0;i<10;i++)oval(c,688-24*i,668+i%2*13,8,4,'#794230');
  }else if(u===news){
    for(let i=0;i<6;i++)paper(c,831+i*22,690+Math.cos(i*.83)*37,i);
    for(const x of [372,573,1127,1300]){
      const y=x%51+686;
      line(c,[[x-11,y-11],[x+11,y+11]],gold,6);line(c,[[x-11,y+11],[x+11,y-11]],gold,6);
    }
  }else{
    for(const [x,y] of [[344,564],[437,793],[1007,700],[1365,798],[1592,798],[836,783]]){
      dial(c,x,y,28,8,amber);
      for(let n=-2;n<=2;n++)rect(c,x-11,y+n*5,22,3,ink);
    }
    for(let i=0;i<12;i++){
      const x=394+i*94;
      rect(c,x,546+i%3*24,9,10,cream);rect(c,x+3,548+i%3*24,3,5,ink);
    }
  }
}

function ground(c,room,layout){
  drawBiomeGround(c,room,layout);
  c.save();
  c.translate(0,FOOT);
  const u=room.universe;
  c.beginPath();
  c.rect(0,-FOOT,1800,1090+FOOT);
  c.clip();
  underlay(c,u);
  const local=layout.paths.filter(p=>!p.id.startsWith('outer-'));
  // Repaint the first stretch covered by the inset, including the Gallery
  // connections in the south. Their coordinates belong to the outer plan.
  const joins=layout.paths.filter(p=>p.id.startsWith('outer-') &&
    (p.points[0][0]===1740 || p.points[0][1]===1040));
  roads(c,u,[...local,...joins]);
  details(c,u);
  c.restore();
}

// Local origin at the centre of a footprint's front edge.
function cabinet(c,x,y,w,h,body,lip=cream){
  floor(c,x,y,w,h,body);
  rect(c,x+2,y,4,h,lip);
  rect(c,x+w-10,y,10,h,ink+'65');
  rect(c,x,y+h-8,w,8,ink+'89');
  poly(c,[[x-1,y],[x+9,y-12],[x+w-10,y-12],[x+w+1,y]],body);
  rect(c,x+4,y-5,w-8,3,lip);
}
function knobs(c,x,y,n,col=gold,dx=13){
  for(let i=0;i<n;i++){
    oval(c,x+i*dx,y,5,5,i===0?coral:col,ink);
    rect(c,x-2+i*dx,y-3,3,2,snow);
  }
}
function vents(c,x,y,w,n=5,col=ink){
  for(let i=0;i<n;i++){
    rect(c,x,y+i*6,w,3,col);rect(c,x,y+3+i*6,w,1,cream+'7a');
  }
}
function glass(c,x,y,w,h,col=aqua){
  floor(c,x,y,w,h,col);rect(c,x,y,w,4,ink+'66');rect(c,x,y+h-4,w,4,snow+'99');
  poly(c,[[x+w*.1,y+h-5],[x+w*.5,y+5],[x+w*.71,y+5],[x+w*.31,y+h-5]],'#ffffff5e',null);
  line(c,[[x+w*.46,y+h-6],[x+w*.86,y+6]],'#ffffff80',2);
}
function cup(c,x,y,s=1){
  at(c,x,y,()=>{
    poly(c,[[-21,-42],[21,-42],[16,-1],[-16,-1]],snow);
    poly(c,[[-19,-32],[19,-32],[18,-16],[-18,-16]],coral,null);
    oval(c,0,-42,21,5,cream,ink);oval(c,0,-41,18,3,walnut);
    rect(c,-15,-38,4,31,snow+'99');
    oval(c,0,-25,7,5,cream);
  },s);
}
function telephone(c,x,y,s,col){
  at(c,x,y,()=>{
    poly(c,[[-52,0],[-45,-34],[-28,-55],[29,-55],[43,-34],[52,0]],col,ink,4);
    floor(c,-50,-12,100,10,col);
    dial(c,0,-30,20,10,snow);
    bands(c,[[-43,-52],[-33,-63],[33,-63],[43,-52]],[22,ink],[15,col],[3,cream]);
    for(const d of [-1,1])oval(c,39*d,-50,17,11,col,ink,3);
  },s);
}
function officeArt(c,{id,w}){
  const r=w/2;
  switch(id){
    case 'coffee':
      cabinet(c,-132,-213,264,210,'#a84332',gold);
      floor(c,-122,-207,238,53,walnut);
      for(let i=0;i<14;i++){
        const x=-114+i*16;
        oval(c,x,-185+Math.sin(i)*10,6,9,amber,ink);
        rect(c,x-1,-191+Math.sin(i)*10,2,12,walnut);
      }
      oval(c,1,-182,54,34,coral,cream,5);
      cup(c,0,-163,.8);
      for(const x of [-10,2,13])line(c,[[x,-202],[x-3,-206],[x,-212]],snow,3);
      floor(c,-120,-148,142,127,cream);floor(c,-112,-141,125,109,'#3b292d');
      floor(c,-104,-130,110,91,'#694137');rect(c,-103,-126,109,23,ink);
      floor(c,-63,-112,28,21,steel);floor(c,-57,-94,16,6,cream);
      vents(c,-102,-53,107,3);
      cup(c,-50,-47,.82);
      floor(c,32,-145,79,123,'#efca92');
      glass(c,39,-138,65,21,'#2c665a');rect(c,46,-129,26,4,mint);
      for(let i=0;i<5;i++){
        floor(c,40,-107+i*15,41,9,snow);rect(c,43,-104+i*15,21+i%3*5,3,walnut);
        oval(c,95,-103+i*15,6,6,i===2?mint:amber,ink);
      }
      floor(c,38,-33,64,5,ink);
      break;
    case 'lift':
      cabinet(c,-r,-180,w,177,steel);
      floor(c,-r+22,-148,w-44,143,ink);
      for(const x of [-r+27,2]){
        rect(c,x,-143,r-29,137,'#abbabb');rect(c,x+4,-134,4,122,snow);
        rect(c,x+r-42,-142,8,135,steel);
        rect(c,x+19,-142,19,135,'#c7d1c5');
      }
      floor(c,-33,-174,66,21,ink);
      for(const d of [-1,1])poly(c,[[d*15,-164+d*7],[d*8,-164-d*6],[d*22,-164-d*6]],d===1?coral:mint,null);
      knobs(c,r-14,-76,1);
      break;
    case 'clock':
      dial(c,0,-47,44,12,snow);
      line(c,[[0,-82],[0,-47],[27,-47]],ink,5);
      line(c,[[0,-47],[-23,-24]],coral,3);
      break;
    case 'archives':
      cabinet(c,-r,-145,w,140,walnut);
      for(const y of [-133,-69]){
        floor(c,-r+12,y,w-24,53,ink);
        for(let i=0;i<8;i++){
          const x=-r+14+15*i;
          rect(c,x,y+7,13,46,[aqua,coral,cream,amber][i%4]);
          rect(c,x+2,y+13,9,16,snow);oval(c,x+6,y+44,4,4,ink);
        }
      }
      break;
    case 'water':
      cabinet(c,-48,-90,96,88,'#dcd5b7');
      floor(c,-32,-166,64,61,aqua);oval(c,0,-167,32,12,'#8bdadf',ink);
      oval(c,0,-104,32,11,'#4685ae',ink);
      rect(c,-24,-163,8,57,'#fcfff5a8');
      for(const y of [-156,-125])floor(c,-36,y,72,5,'#89dce9');
      floor(c,-30,-80,60,54,steel);
      for(const d of [-1,1])floor(c,d*15-5,-76,10,19,d===1?coral:blue);
      vents(c,-27,-22,54,3);
      break;
    case 'glass':
      cabinet(c,-r,-158,w,156,'#ead3b0');
      for(let x=-108;x<100;x+=72){
        glass(c,x,-146,67,109,'#588386');
        for(let j=0;j<13;j++)rect(c,x,-132+j*7,67,3,cream+'af');
        rect(c,x+51,-145,2,100,ink);
      }
      floor(c,-r-4,-35,w+8,9,walnut);
      break;
    case 'printer':
      cabinet(c,-r,-105,w,102,'#dbdeb9');
      for(let y=-68;y<-8;y+=30){
        floor(c,-r+16,y,w-33,24,'#adb5ad');rect(c,-17,y+5,35,6,ink);
      }
      floor(c,-r+9,-99,91,21,ink);knobs(c,22,-89,4,mint);
      floor(c,-r+6,-119,w-10,15,'#527182');
      poly(c,[[-72,-123],[-42,-167],[48,-167],[72,-123]],cream);
      vents(c,-32,-157,66,4,steel);
      break;
    case 'paper':
      for(let j=0;j<14;j++){
        const x=-45+j%3*4;
        floor(c,x,-7-j*5,82,6,snow,walnut);
      }
      for(let i=0;i<4;i++)paper(c,-18+i*12,-80+i%2*4,i*.4);
      break;
    case 'bin':
      poly(c,[[-30,-73],[30,-73],[21,0],[-20,0]],blue);
      for(let i=-2;i<=2;i++)line(c,[[i*12,-69],[i*9,-4]],steel,4);
      oval(c,0,-72,32,9,ink,aqua,4);
      paper(c,2,-81,.4);paper(c,-12,-79,-.4);
      break;
    case 'desk':
      cabinet(c,-r,-65,w,64,walnut);floor(c,-r-3,-83,w+6,25,'#d39b60');
      floor(c,-61,-142,92,60,steel);glass(c,-54,-136,78,42,blue);
      vents(c,-42,-126,43,3,mint);
      paper(c,63,-74,.36);cup(c,96,-71,.65);
      break;
    case 'cups':
      floor(c,-r,-18,w,16,walnut);
      for(const x of [-39,0,39]){
        cup(c,x,-15,.82);
        for(let i=0;i<(x===0?10:5);i++)oval(c,x,-52-i*5,17,4,cream,ink);
      }
      break;
    case 'phone':
      cabinet(c,-r,-43,w,40,walnut);
      telephone(c,0,-45,1.08,steel);
      break;
    case 'chair':
      for(const d of [-1,1])floor(c,42*d,-47,7,46,ink);
      cabinet(c,-54,-58,108,24,'#47786d');
      cabinet(c,-49,-120,98,68,'#77ad92');rect(c,-42,-87,83,4,'#335b5b');
      break;
  }
}

function reel(c,x,y,r,col=steel){
  oval(c,x,y,r,r,col,ink,4);
  oval(c,x,y,r-5,r-5,null,cream,2);
  for(let i=0;i<6;i++)oval(c,x+r*.57*Math.cos(i*TAU/6),y+r*.57*Math.sin(i*TAU/6),r*.2,r*.2,ink);
  oval(c,x,y,r*.2,r*.2,ink,cream);
}
function palm(c,x,y,s){
  at(c,x,y,()=>{
    bands(c,[[0,0],[12,-87],[0,-135]],[26,ink],[20,walnut],[9,amber]);
    for(let i=0;i<10;i++)line(c,[[i<7?i*2-10:2,-9-i*13],[i<7?i*2+9:18,-16-i*13]],walnut,4);
    for(let j=0;j<7;j++){
      const a=j*.65-1.96;
      at(c,0,-135,()=>{
        c.rotate(a);
        poly(c,[[0,0],[-18,-27],[-19,-53],[-10,-46],[-14,-63],[3,-83],[28,-95],[16,-69],[15,-52],[6,-61],[12,-39],[8,-13]],j%2?'#4b9976':'#288674');
        line(c,[[0,0],[-3,-44],[12,-76]],'#a8ca75',3);
      });
    }
    for(const i of [-1,0,1])oval(c,11*i,-136+Math.abs(i)*7,8,9,'#a25735',ink);
  },s);
}
function cinemaArt(c,{id,w}){
  const r=w/2;
  switch(id){
    case 'booth':
      cabinet(c,-166,-149,332,147,'#f1cb9f');
      floor(c,-176,-151,352,17,wine);floor(c,-145,-130,290,111,plum);
      floor(c,-137,-123,274,98,ink);
      for(const d of [-1,1]){
        poly(c,[[136*d,-121],[62*d,-121],[81*d,-80],[119*d,-57],[92*d,-25],[136*d,-25]],'#bb3046');
        line(c,[[79*d,-120],[87*d,-93],[124*d,-57],[106*d,-28]],coral,5);
        floor(c,113*d-17,-65,34,8,gold);
        reel(c,d*44,-184,42,'#e3ac56');
      }
      cabinet(c,-64,-121,128,92,'#3c475d');
      dial(c,0,-80,40,10,steel);
      oval(c,0,-80,29,29,'#29859a',ink,4);
      glow(c,0,-80,72,'#fffdaeec');oval(c,0,-80,15,15,snow,mint,4);
      for(let x=-160;x<=160;x+=16)oval(c,x,-142,4,4,snow);
      for(let i=0;i<3;i++)floor(c,-146-i*10,-19+i*7,292+20*i,7,cream);
      break;
    case 'palm':palm(c,0,-9,.82);oval(c,0,-10,52,10,walnut,gold);break;
    case 'grove':palm(c,40,-7,.67);palm(c,-42,-16,.86);break;
    case 'banner':case 'poster': {
      const first=id==='banner',col=first?wine:blue;
      cabinet(c,-r,-174,w,170,col,gold);
      floor(c,-r+9,-159,w-18,136,cream);
      floor(c,-r+16,-151,w-32,119,col);
      if(first){
        line(c,[[-40,-47],[25,-128]],gold,4);
        for(let i=0;i<7;i++){
          const x=-33+i*9,y=-54-i*11;
          poly(c,[[x,y],[x-16,y-20],[x-13,y-32]],gold,null);
          poly(c,[[x,y],[x+24,y+3],[x+31,y-4]],gold,null);
        }
      }else{
        reel(c,0,-97,40,gold);
        poly(c,[[-46,-40],[-8,-81],[21,-59],[44,-107],[39,-48]],coral);
      }
      for(const d of [-1,1])for(let i=0;i<7;i++)oval(c,(r-5)*d,-37-19*i,3,3,snow);
      break;
    }
    case 'can':case 'case':
      for(let i=0;i<(id==='can'?3:5);i++){
        const y=-13-i*16;
        floor(c,-r+7,y-9,w-14,16,steel);oval(c,0,y-9,r-6,9,cream,ink);
        rect(c,-r+17,y-5,25,9,gold);rect(c,r-29,y-5,13,9,blue);
      }
      break;
    case 'steps':
      for(let i=0;i<6;i++){
        floor(c,-r+i*6,-13-i*13,w-i*12,12,cream);
        rect(c,-37,-13-i*13,74,12,i%2?wine:coral);
      }
      break;
    case 'rope':
      for(const d of [-1,1]){
        oval(c,28*d,-7,14,7,gold,ink);
        floor(c,28*d-4,-83,8,75,amber);
        oval(c,28*d,-82,11,11,gold,ink);
      }
      bands(c,[[-28,-71],[-16,-52],[0,-48],[16,-52],[28,-71]],[10,ink],[6,coral]);break;
    case 'camera':
      for(const d of [-1,0,1])bands(c,[[0,-80],[d*50,-3]],[10,ink],[5,steel]);
      cabinet(c,-43,-127,86,54,blue);
      poly(c,[[-42,-110],[-69,-127],[-69,-81],[-42,-96]],ink);
      for(const d of [-1,1])reel(c,23*d,-149,23);
      knobs(c,-20,-93,4);
      break;
    case 'car':limousine(c,false);break;
    case 'clap':
      cabinet(c,-r,-80,w,78,'#302b3e');
      for(let i=0;i<4;i++)rect(c,-58,-58+i*14,115,2,cream);
      for(let i=0;i<2;i++)at(c,-65,-71,()=>{
        c.rotate(i*-.31);
        floor(c,0,-19,128,19,ink);
        for(let k=0;k<5;k++)poly(c,[[4+k*25,0],[13+k*25,-19],[25+k*25,-19],[16+k*25,0]],cream,null);
      });break;
    case 'sail':
      poly(c,[[-77,-36],[73,-36],[45,-4],[-44,-4]],cream,ink,3);
      floor(c,-3,-132,5,98,amber);
      poly(c,[[-7,-126],[-56,-49],[-7,-49]],snow);
      poly(c,[[5,-111],[49,-49],[5,-49]],aqua);
      rect(c,-47,-30,90,9,coral);
      break;
  }
}
function limousine(c,ruin){
  const paint=ruin?'#816044':'#242641';
  at(c,0,0,()=>{
    poly(c,[[-122,-18],[-126,-51],[-69,-64],[-40,-93],[56,-93],[85,-60],[121,-54],[125,-17]],paint,ink,4);
    poly(c,[[-57,-62],[-33,-87],[7,-87],[7,-62]],ruin?ink:aqua);
    poly(c,[[16,-87],[51,-87],[77,-62],[16,-62]],ruin?walnut:aqua);
    rect(c,-121,-44,240,4,gold);
    floor(c,-128,-44,14,13,cream);floor(c,112,-45,12,14,coral);
    for(const d of [-1,1]){
      oval(c,d*77,-19,22,22,ink,steel,4);oval(c,d*77,-19,10,10,steel,cream);
      rect(c,d*30,-55,13,4,steel);
    }
    if(ruin)for(let i=0;i<6;i++)rect(c,-65+i*20,-42+i%3*6,18,6,amber);
  },ruin ? .66 : 1);
}

function broken(c,x,y,r){
  at(c,x,y,()=>{
    poly(c,[[-r,0],[-r*.87,-r*.55],[-r*.46,-r*.82],[r*.3,-r*.75],[r,-r*.28],[r*.92,0]],'#796b5e');
    poly(c,[[-r,0],[-r*.87,-r*.55],[-r*.46,-r*.82],[r*.05,-r*.34]],'#a9977c',null);
    line(c,[[-r*.78,-r*.54],[-r*.4,-r*.73],[r*.18,-r*.66]],cream,2);
  });
}
function gong(c,x,y,r,col){
  dial(c,x,y,r,12,ink,col);
  line(c,[[x+r*.62,y+r*.25],[x,y],[x-r*.21,y-r*.6]],col,4);
  oval(c,x,y,4,4,snow);
}
function futureArt(c,{id,w}){
  const r=w/2;
  switch(id){
    case 'iris':
      floor(c,-154,-22,308,22,steel);floor(c,-131,-33,262,12,ink);
      oval(c,0,-118,119,119,steel,ink,6);
      oval(c,0,-118,109,109,ink,'#ceb57e',3);
      oval(c,0,-118,96,96,'#3c726e',mint,4);
      glow(c,0,-118,93,'#cffff3');
      for(let i=0;i<32;i++)at(c,0,-118,()=>{
        c.rotate(i*TAU/32);
        floor(c,-5,-120,10,i%4?15:23,i%4?'#5ea4a3':gold);
        if(i%4===0)rect(c,-1,-114,2,8,cream);
      });
      // Disjointed rooftops suspended inside the portal.
      for(let i=0;i<5;i++){
        const x=-76+i*31,y=[-98,-139,-86,-151,-124][i];
        floor(c,x,y,26,47,blue);
        poly(c,[[x-3,y],[x+5,y-9],[x+20,y-9],[x+29,y]],ink);
        for(let j=0;j<3;j++)for(const a of [5,16])rect(c,x+a,y+5+j*13,5,8,j%2?mint:cream);
      }
      for(const d of [-1,1]){
        cabinet(c,129*d-18,-98,36,81,'#467077');
        vents(c,129*d-13,-67,24,6);
        oval(c,d*129,-84,8,8,mint,ink);
        line(c,[[d*77,-124],[d*59,-148],[d*19,-147]],snow,3);
      }
      gong(c,0,-118,37,gold);
      break;
    case 'subway':
      for(const d of [-1,1]){
        floor(c,d*92-7,-114,14,109,'#46644d');
        oval(c,d*92,-127,12,18,coral,ink);
        line(c,[[d*92,-78],[d*62,-96],[d*30,-92]],ink,8);
      }
      floor(c,-75,-112,150,29,'#536049');
      for(let i=0;i<7;i++)rect(c,-63+i*19,-106,12,15,cream);
      poly(c,[[-111,0],[-62,-70],[62,-70],[111,0]],ink);
      for(let i=0;i<7;i++)rect(c,-64-i*6,-66+i*10,128+i*12,6,steel);
      broken(c,77,0,29);broken(c,44,0,16);
      break;
    case 'spire':
      for(const d of [-1,1]){
        poly(c,[[d*67,0],[d*25,-88],[d*17,-197],[-5*d,-190],[d*7,-85],[d*40,0]],'#826450');
        line(c,[[d*38,-111],[d*14,-94],[d*34,-81],[d*19,-67],[d*47,-49],[d*30,-34],[d*58,-17]],ink,4);
        line(c,[[d*28,-193],[d*10,-214],[d*34,-231]],ink,6);
      }
      floor(c,-54,-88,108,14,walnut);floor(c,-27,-161,54,10,walnut);
      broken(c,-36,0,25);broken(c,51,0,18);
      break;
    case 'shell':
      poly(c,[[-r,0],[-r,-124],[-53,-121],[-34,-166],[11,-141],[16,-123],[37,-116],[37,-72],[r,-89],[r,0]],'#a98765',ink,4);
      for(let i=0;i<3;i++)for(let j=0;j<2;j++){
        const x=-64+i*48,y=-59-j*53;
        if(i===2&&j===1)continue;
        floor(c,x,y,26,42,ink);rect(c,x,y+41,29,4,cream);
        line(c,[[x+2,y+7],[x+23,y+28]],steel,4);
      }
      broken(c,47,0,30);broken(c,-38,0,22);break;
    case 'bunker':
      cabinet(c,-r,-121,w,119,'#616552');
      floor(c,-64,-101,128,26,ink);vents(c,-55,-97,110,3,steel);
      for(let i=0;i<2;i++)floor(c,-72,-58+i*19,144,14,'#968564');
      for(let i=0;i<6;i++)rect(c,-64+i*24,-22,11,16,amber);
      break;
    case 'drum':
      for(const d of [-1,1]){
        const x=d*28;
        floor(c,x-25,-71,50,59,'#92543b');oval(c,x,-72,26,9,amber,ink);
        oval(c,x,-72,17,5,ink);
        for(const y of [-55,-27])floor(c,x-28,y,56,4,steel);
      }
      break;
    case 'engine':
      cabinet(c,-46,-125,92,122,blue);gong(c,0,-81,35,mint);vents(c,-31,-37,62);break;
    case 'roadblock':
      for(let i=0;i<3;i++){
        floor(c,-r,-35-i*35,w,34,steel);
        for(let j=0;j<3;j++)line(c,[[-28+j*20,-8-i*35],[-16+j*20,-29-i*35]],amber,8);
      }
      break;
    case 'car':limousine(c,true);break;
    case 'crater':case 'debris':
      if(id==='crater')oval(c,0,-29,51,26,ink,amber);
      for(let i=0;i<5;i++)broken(c,(i-2)*r*.35,-i%2*13,r*(i%2 ? .46 : .29));
      break;
    case 'dish':
      cabinet(c,-48,-36,96,35,'#65555a');
      floor(c,-8,-83,16,62,ink);
      at(c,0,-82,()=>{
        c.rotate(-.43);
        oval(c,0,0,63,38,steel,ink);
        oval(c,0,-17,63,28,'#aababc',ink,3);
        for(const d of [-1,1])line(c,[[55*d,-14],[0,-55],[0,-18]],blue,4);
        oval(c,0,-55,8,8,coral,ink);
      });break;
    case 'track':
      for(let i=0;i<5;i++)floor(c,-r+i*37,-78,14,72,walnut);
      for(let i=0;i<2;i++)floor(c,-r,-67+i*40,w,11,steel);
      broken(c,46,0,32);break;
  }
}

function trunk(c,x,y,s,col){
  at(c,x,y,()=>{
    cabinet(c,-66,-69,132,67,col,cream);
    floor(c,-68,-59,136,9,walnut);
    for(const d of [-1,1]){
      floor(c,42*d-7,-71,14,69,amber);
      for(const i of [-65,-34,-10])oval(c,42*d,i,3,3,cream);
    }
    floor(c,-10,-61,20,24,gold);oval(c,0,-52,4,4,ink);rect(c,-2,-50,4,7,ink);
  },s);
}
function flue(c,x,y,s){
  at(c,x,y,()=>{
    floor(c,-51,-178,102,175,walnut);
    for(let i=0;i<10;i++)for(let j=0;j<3;j++){
      const left=Math.max(0,j*45-(i%2?23:0)),right=Math.min(100,(j+1)*45-(i%2?23:0));
      rect(c,-50+left,-173+i*17,right-left-3,14,i%3?'#ae5045':'#c36e43');
    }
    floor(c,-64,-187,128,18,'#c87951');
    for(let i=0;i<2;i++){
      floor(c,-43+i*48,-219,36,30,walnut);oval(c,-25+i*48,-219,22,8,ink,amber,4);
    }
  },s);
}
function atticArt(c,{id,w}){
  const r=w/2;
  switch(id){
    case 'saucer':
      for(const d of [-1,1]){
        line(c,[[d*156,-174],[d*156,-14],[d*102,-95]],ink,16);
        line(c,[[d*156,-174],[d*156,-14],[d*102,-95]],amber,10);
      }
      bands(c,[[-176,-161],[0,-246],[176,-161]],[30,ink],[23,walnut],[13,amber]);
      bands(c,[[-175,-150],[0,-220],[175,-150]],[9,ink],[5,cream]);
      for(const d of [-1,1]){
        line(c,[[d*59,-52],[d*92,-15]],ink,13);floor(c,d*92-22,-18,44,13,steel);
      }
      oval(c,0,-75,113,48,'#556c95',ink,4);
      oval(c,0,-89,143,39,'#95cee0',ink,4);
      oval(c,0,-104,136,32,steel,ink,3);
      oval(c,0,-119,79,63,'#51bfab',ink,5);
      oval(c,0,-125,68,52,'#7ae7bb');
      oval(c,-24,-153,23,11,'#ffffff8e');
      oval(c,0,-98,84,21,blue,ink,3);
      oval(c,0,-90,141,25,'#4e538c',ink,3);
      for(let i=-5;i<=5;i++){
        const x=i*24,y=-87-12*(i/5)**2;
        oval(c,x,y,8,8,i%2?gold:coral,ink);
        rect(c,x-4,y-5,6,4,snow);
      }
      floor(c,-42,-49,84,22,plum);vents(c,-37,-47,74,3,mint);
      glow(c,0,-29,46,mint+'64');
      break;
    case 'flue':flue(c,0,0,.91);break;
    case 'console':
      cabinet(c,-r,-100,w,99,'#4b5969');glass(c,-64,-165,126,69,'#24476c');
      line(c,[[-58,-134],[-37,-136],[-17,-148],[1,-114],[17,-156],[29,-136],[57,-142]],mint,4);
      for(const d of [-1,1]){
        line(c,[[53*d,-87],[68*d,-118]],ink,6);oval(c,68*d,-118,10,10,coral,ink);
        knobs(c,49*d-19,-66,4,mint);vents(c,50*d-19,-43,39);
      }
      dial(c,0,-46,24,8,gold);break;
    case 'window':
      floor(c,-65,-118,130,110,walnut);
      poly(c,[[-76,-113],[0,-190],[76,-113]],'#c06748',ink,4);
      bands(c,[[-85,-107],[0,-193],[85,-107]],[16,ink],[10,amber]);
      oval(c,0,-87,53,53,mint,ink,4);oval(c,0,-87,45,45,aqua,cream,3);
      oval(c,15,-107,17,17,snow);rect(c,-49,-92,98,9,walnut);rect(c,-5,-138,10,104,walnut);
      floor(c,-72,-20,144,15,amber);break;
    case 'stove':
      bands(c,[[0,-95],[0,-149],[40,-166],[40,-218]],[32,ink],[25,steel],[9,'#b1dae1']);
      cabinet(c,-58,-120,116,112,blue);
      floor(c,-41,-105,82,72,ink);vents(c,-31,-91,62,8,amber);
      break;
    case 'tyre':oval(c,0,-29,44,28,ink,steel);oval(c,0,-30,24,11,walnut,plum);break;
    case 'roll':
      floor(c,-67,-55,122,48,wine);
      for(const x of [-40,36])floor(c,x,-55,14,47,amber);
      oval(c,57,-31,20,25,coral,ink);
      for(const i of [12,7,3])oval(c,57,-30,i,i+4,null,walnut);
      break;
    case 'boxes':trunk(c,0,0,.75,amber);trunk(c,4,-56,.55,blue);break;
    case 'dryer':
      cabinet(c,-r,-125,w,122,'#d7c3a9');
      dial(c,0,-55,36,8,blue,mint);knobs(c,-30,-107,5);
      break;
    case 'crate':trunk(c,0,0,1.22,'#ac574a');break;
    case 'bag':
      cabinet(c,-81,-62,162,59,'#418d8c');floor(c,-29,-84,58,14,walnut);
      for(const x of [-52,36])floor(c,x,-67,16,62,'#ce703d');
      floor(c,-14,-44,28,22,gold);
      break;
    case 'fan':
      floor(c,-53,-13,106,11,blue);floor(c,-7,-82,14,78,steel);
      oval(c,0,-71,56,56,ink,steel,5);
      for(let i=0;i<4;i++)at(c,0,-71,()=>{
        c.rotate(i*TAU/4);
        oval(c,9,-26,14,21,mint);
      });
      for(let i=0;i<7;i++)at(c,0,-71,()=>{
        c.rotate(i*TAU/7);line(c,[[0,0],[0,-54]],steel,3);
      });
      oval(c,0,-71,11,11,gold,ink);break;
    case 'bath':
      poly(c,[[-r,-63],[r,-63],[r-15,-9],[-r+15,-9]],cream);
      oval(c,0,-62,r,14,aqua,ink,3);
      for(let i=-3;i<=3;i++)oval(c,19*i,-63+i%2*6,10,10,snow,blue);
      break;
  }
}

function branch(c,x,y,u,v,s=7){
  bands(c,[[x,y],[u,v]],[s+4,ink],[s,walnut],[s/3,'#c98041']);
}
function leaves(c,x,y,s){
  at(c,x,y,()=>{
    for(let i=0;i<9;i++){
      const a=i*TAU/9;
      at(c,0,0,()=>{
        c.rotate(a);
        poly(c,[[0,0],[-13,-22],[-11,-37],[0,-55],[9,-44],[12,-28],[2,-9]],i%2?'#68984e':'#41855e');
        line(c,[[0,0],[0,-42]],'#b2cd56',2);
      });
    }
  },s);
}
function thatch(c,x,y,s){
  at(c,x,y,()=>{
    // Reed roof, bone ridge and a circular opening under the eaves.
    planks(c,-100,-96,200,89,'#a6663d','#cb8c54');
    for(let i=-4;i<=4;i++)branch(c,i*24,-91,i*24,-6,9);
    for(const d of [-1,1])branch(c,0,-103,d*51,-213,10);
    poly(c,[[-128,-79],[-61,-139],[-11,-192],[20,-184],[69,-131],[127,-80],[93,-84],[48,-73],[0,-80],[-40,-73],[-81,-83]],'#db9740',ink,4);
    for(let i=-11;i<=11;i++){
      const x=i*10,y=-82+Math.cos(i*3)*6;
      line(c,[[i*1.1,-177],[x*.45,-136],[x,y]],i%2?'#975433':'#f9c862',5);
    }
    branch(c,-35,-158,35,-158,6);
    branch(c,-86,-110,86,-110,5);
    oval(c,0,-46,46,46,walnut,ink,4);oval(c,0,-42,33,38,'#291f2a');
    rect(c,-32,-36,65,33,ink);
    for(const d of [-1,1]){
      branch(c,d*62,-9,d*61,-116,6);
      oval(c,d*61,-102,11,14,cream,ink);
      oval(c,d*61,-102,5,6,coral);
      leaves(c,d*103,-14,.56);
      line(c,[[d*77,-68],[d*82,-44],[d*90,-64]],snow,4);
    }
    for(const i of [-1,0,1])oval(c,i*29,-6,20,7,'#c8996e',walnut);
    for(let i=0;i<2;i++)oval(c,0,-175,19,4,null,walnut,4);
  },s);
}
function fire(c,x,y,s){
  at(c,x,y,()=>{
    for(let i=0;i<10;i++)broken(c,44*Math.cos(i*TAU/10),-20+14*Math.sin(i*TAU/10),14);
    for(const d of [-1,1])branch(c,-35*d,-6,35*d,-36,9);
    glow(c,0,-51,70,'#ffb620a0');
    poly(c,[[-18,-20],[-37,-47],[-23,-73],[-13,-56],[3,-111],[13,-66],[29,-80],[32,-43],[21,-21]],'#f76636',walnut,3);
    poly(c,[[-8,-24],[-20,-44],[0,-77],[7,-44],[16,-52],[16,-25]],gold,null);
    oval(c,1,-35,7,10,cream);
  },s);
}
function villageArt(c,{id,w}){
  const r=w/2;
  switch(id){
    case 'falls':
      for(let i=0;i<3;i++)broken(c,0,-i*43,96-i*6);
      for(let i=0;i<10;i++){
        const x=-47+i*9;
        bands(c,[[x,-144],[x+5,-82],[x-8+i*2,-10]],[12,'#207e8d'],[9,i%2?mint:aqua],[3,snow+'a9']);
      }
      oval(c,0,-17,93,15,aqua,mint,4);
      for(let j=0;j<7;j++)oval(c,-45+j*15,-20+j%2*4,11,7,snow);
      for(const d of [-1,1]){
        leaves(c,d*64,-148,.6);
        broken(c,d*71,-3,26);
      }
      break;
    case 'shrine':
      for(const d of [-1,1]){
        poly(c,[[d*75,-4],[d*69,-100],[d*47,-150],[d*26,-119],[d*26,-4]],'#a59b79',ink,3);
        line(c,[[d*62,-14],[d*56,-99],[d*47,-134]],'#ded399',4);
        line(c,[[d*35,-56],[d*46,-74],[d*58,-51]],walnut,4);
        leaves(c,d*60,-15,.4);
      }
      poly(c,[[-83,-126],[-93,-150],[-22,-168],[82,-155],[89,-129]],'#c1b07b');
      oval(c,0,-142,12,10,coral,walnut);break;
    case 'tent':
      thatch(c,0,-3,1.08);
      for(const d of [-1,1]){
        branch(c,d*142,-9,d*136,-84,7);
        oval(c,d*136,-85,8,7,gold,ink);
        broken(c,d*138,-3,16);
      }
      break;
    case 'hearth':
      for(const d of [-1,1])branch(c,d*58,-9,d*34,-151,9);
      branch(c,-58,-130,58,-130,8);
      line(c,[[0,-128],[0,-108]],walnut,5);
      oval(c,0,-102,39,23,ink,cream);
      oval(c,0,-113,36,9,'#73bc69',ink);
      for(let i=0;i<3;i++)oval(c,-17+i*17,-117-i%2*6,7,7,snow,blue);
      fire(c,0,0,.7);break;
    case 'pines':
      for(const d of [-1,1]){
        const x=d*56;
        branch(c,x,-8,x+d*6,-127,18);
        for(let i=0;i<3;i++){
          const y=-56-i*31,a=55-i*8;
          poly(c,[[x-a,y],[x,y-69],[x+a,y],[x+18,y-5],[x,y+11],[x-24,y-6]],i%2?'#41804a':'#5f9a49');
          line(c,[[x-a+7,y-4],[x,y-63],[x+15,y-40]],'#a3bd57',4);
        }
        leaves(c,x,-29,.61);
      }
      break;
    case 'boulder':broken(c,0,0,65);broken(c,25,0,24);break;
    case 'ford':
      for(let i=-1;i<=1;i++)broken(c,49*i,-23+(i%2)*14,32);
      for(let i=0;i<5;i++)line(c,[[-67+i*30,-18],[-48+i*30,-18]],mint,4);
      break;
    case 'rocks':
      for(const i of [1,-1,0])broken(c,i*27,i===0?-38:-4,i===0?36:31);
      leaves(c,32,-50,.49);break;
    case 'log':
      for(const d of [-1,1]){
        branch(c,d*15,-7,d*14,-113,22);
        oval(c,d*14,-113,12,6,cream,ink);
      }
      for(const i of [-70,-61,-52])line(c,[[-27,i],[28,i-6]],gold,5);
      break;
    case 'canoe':
      poly(c,[[-r,-71],[-56,-40],[54,-40],[r,-71],[78,-13],[45,-4],[-41,-4],[-86,-18]],amber);
      line(c,[[-r,-71],[-55,-40],[55,-40],[r,-71]],cream,4);
      for(let i=-3;i<=3;i++)line(c,[[i*18-6,-31],[i*18,-19],[i*18+6,-31]],walnut,4);
      branch(c,-54,-16,67,-93,5);
      poly(c,[[53,-85],[62,-76],[87,-93],[77,-106]],walnut);
      break;
    case 'rack':
      for(const d of [-1,1])branch(c,d*62,0,d*54,-114,7);
      for(let i=0;i<2;i++)branch(c,-72,-24-i*69,72,-24-i*69);
      poly(c,[[-43,-93],[-23,-80],[10,-85],[45,-93],[32,-63],[43,-24],[0,-39],[-43,-24],[-30,-63]],'#eec06a');
      for(const i of [-1,0,1])oval(c,i*15,-59+i*4,5,7,walnut);
      break;
    case 'soap':
      poly(c,[[-71,-48],[71,-48],[54,-8],[-54,-8]],walnut);
      for(const i of [-1,0,1])line(c,[[30*i,-42],[24*i,-10]],amber,5);
      oval(c,0,-51,69,14,'#5ed1a3',ink);
      for(let i=0;i<11;i++)oval(c,-45+i*9,-53-i%3*9,8,8,cream,mint);
      leaves(c,43,-17,.4);
      break;
    case 'camp':fire(c,0,0,.89);break;
  }
}

function microphone(c,x,y,s){
  at(c,x,y,()=>{
    oval(c,0,-7,34,8,ink,steel);floor(c,-5,-80,10,77,steel);
    bands(c,[[-35,-97],[-35,-63],[-15,-44],[15,-44],[35,-63],[35,-97]],[11,ink],[6,gold]);
    oval(c,0,-115,24,24,steel,ink);
    oval(c,0,-85,24,24,steel,ink);
    rect(c,-24,-117,48,31,steel);rect(c,-25,-116,2,32,ink);rect(c,23,-116,2,32,ink);
    vents(c,-17,-122,34,8);
    rect(c,-4,-129,8,59,snow);
    oval(c,0,-65,5,5,coral,ink);
  },s);
}
function studioLamp(c,x,y,s,col){
  at(c,x,y,()=>{
    for(const d of [-1,1])bands(c,[[0,-80],[d*42,-5]],[10,ink],[4,steel]);
    oval(c,0,-98,43,43,ink,steel,4);
    oval(c,0,-98,35,35,col);oval(c,0,-98,23,23,snow);
    for(let i=0;i<4;i++)at(c,0,-98,()=>{
      c.rotate(i*TAU/4);
      poly(c,[[-26,-37],[26,-37],[16,-57],[-16,-57]],blue);
    });
    glow(c,0,-98,70,col+'86');
  },s);
}
function crt(c,x,y,s){
  at(c,x,y,()=>{
    for(const d of [-1,1])line(c,[[0,-114],[d*44,-158]],ink,6);
    cabinet(c,-88,-110,176,107,'#b44d42',gold);
    floor(c,-76,-99,121,84,ink);glass(c,-70,-93,109,72,blue);
    for(let i=0;i<7;i++)rect(c,-67+i*14,-83,14,44,[snow,gold,aqua,mint,coral,plum,ink][i]);
    for(let i=0;i<13;i++)rect(c,-66,-88+i*5,98,1,'#1114317a');
    for(const y of [-86,-55])dial(c,62,y,13,6,steel);
    vents(c,49,-35,26,3);
  },s);
}
function newsArt(c,{id,w}){
  const r=w/2;
  switch(id){
    case 'lights':
      studioLamp(c,-33,-29,.75,coral);studioLamp(c,28,-1,.87,gold);
      break;
    case 'crt':crt(c,0,0,1.08);break;
    case 'desk':
      // Two empty seats, one light above the stand, desk objects facing the viewer.
      for(const d of [-1,1]){
        oval(c,d*84,-129,52,55,plum,ink,4);
        floor(c,d*84-51,-130,102,37,wine);
        for(let i=-2;i<=2;i++)rect(c,d*84+i*15,-159,3,44,coral+'95');
      }
      floor(c,-19,-185,38,86,steel);
      floor(c,-42,-205,84,29,ink);
      floor(c,-34,-201,68,21,coral);
      for(let i=0;i<6;i++)rect(c,-27+i*10,-197,5,12,cream);
      poly(c,[[-r,-93],[r,-93],[r-13,-15],[69,-4],[-69,-4],[-r+13,-15]],'#9e4e41',ink,4);
      for(let i=-9;i<=9;i++)rect(c,i*15,-78,9,59,walnut);
      poly(c,[[-r-8,-85],[-r+18,-115],[r-18,-115],[r+8,-85],[r+8,-76],[-r-8,-76]],'#e59750',ink,4);
      rect(c,-r-6,-85,w+12,6,cream);
      oval(c,0,-42,52,34,blue,gold,4);
      oval(c,0,-42,33,26,null,mint,2);
      oval(c,0,-42,13,26,null,mint,2);
      oval(c,0,-42,33,11,null,mint,2);
      telephone(c,99,-89,.75,coral);microphone(c,-34,-92,.67);
      for(let i=0;i<4;i++)paper(c,-112+i*7,-100,i*.41);
      cup(c,31,-87,.75);
      break;
    case 'radio':
      cabinet(c,-r,-118,w,115,'#d7a260');
      bands(c,[[-48,-129],[39,-175]],[7,ink],[3,cream]);
      glass(c,-58,-103,111,25,'#4c635b');
      for(let i=0;i<12;i++)rect(c,-53+i*9,-100,2,i%2?10:15,cream);
      rect(c,27,-99,4,19,coral);
      oval(c,-24,-45,31,31,walnut,ink,3);vents(c,-43,-63,38,7);
      for(const y of [-59,-29])dial(c,34,y,14,8,cream);
      break;
    case 'mic':microphone(c,0,0,1.36);break;
    case 'tape':
      cabinet(c,-r,-79,w,77,blue);
      for(const d of [-1,1])reel(c,d*57,-41,34);
      line(c,[[-57,-10],[-18,-7],[18,-7],[57,-10]],gold,3);
      knobs(c,-16,-56,3,cream);
      break;
    case 'boom':
      for(const d of [-1,1])line(c,[[0,-88],[d*47,-8]],ink,8);
      bands(c,[[-54,-77],[59,-142]],[12,ink],[6,steel]);
      line(c,[[52,-140],[52,-107]],ink,4);
      oval(c,52,-89,17,28,plum,ink,4);vents(c,42,-106,20,6);
      break;
    case 'cord':
      for(let i=0;i<5;i++)oval(c,0,-21-i*10,39,19,null,ink,7);
      line(c,[[0,-3],[28,-18],[32,-53]],coral,4);
      floor(c,28,-71,9,23,steel);break;
    case 'lens':case 'light':studioLamp(c,0,0,id==='light' ? .76 : .85,id==='light'?gold:mint);break;
    case 'camera':
      cabinet(c,-74,-100,148,72,'#76939e');floor(c,-66,-75,132,18,coral);
      floor(c,-24,-31,48,31,blue);floor(c,-46,-6,92,7,steel);
      poly(c,[[-66,-76],[-109,-93],[-109,-39],[-66,-59]],ink);
      oval(c,-109,-66,10,28,aqua,ink);vents(c,2,-86,58,8);
      floor(c,47,-124,37,29,'#3f5069');floor(c,-34,-116,55,15,coral);break;
    case 'reel':reel(c,0,-56,55,gold);break;
    case 'dial':
      cabinet(c,-r,-98,w,95,blue);knobs(c,-48,-81,7,gold,16);
      for(let k=0;k<8;k++){
        const x=-57+k*16;
        rect(c,x,-67,4,50,ink);
        floor(c,x-4,-67+(k*29)%40,11,7,k%2?coral:cream);
      }
      break;
  }
}

const copper='#c37741', verdigris='#488882';
function elbow(c,points,width,oxidised=false){
  bands(c,points,[width+6,ink],[width,oxidised?'#346266':'#773e37'],
    [width*.77,oxidised?verdigris:copper],[width*.21,oxidised?mint:'#ffbf52']);
}
function lip(c,x,y,r,s=1){
  at(c,x,y,()=>{
    floor(c,-r,-2,2*r,12,'#9b5034');
    oval(c,0,9,r,7,copper,ink);
    oval(c,0,0,r,8,gold,ink);oval(c,0,0,r-6,5,ink);
  },s);
}
function gear(c,x,y,r,col=gold){
  at(c,x,y,()=>{
    for(let i=0;i<12;i++)at(c,0,0,()=>{
      c.rotate(i*TAU/12);
      floor(c,-7,-r-6,14,16,col);
    });
    oval(c,0,0,r,r,col,ink,3);oval(c,0,0,r-8,r-8,walnut,ink);
    for(let i=0;i<6;i++)at(c,0,0,()=>{
      c.rotate(i*TAU/6);rect(c,-4,-r+6,8,r-4,col);
    });
    oval(c,0,0,r*.32,r*.32,col,ink);oval(c,0,0,r*.14,r*.14,ink);
  });
}
function vat(c,x,y,s,col){
  at(c,x,y,()=>{
    floor(c,-46,-84,92,78,col);
    oval(c,0,-6,46,6,col,ink);oval(c,0,-85,46,12,cream,ink);
    oval(c,0,-86,39,9,'#7ae189',ink);
    for(const i of [-69,-30]){
      floor(c,-48,i,96,10,walnut);
      for(let j=0;j<6;j++)oval(c,-38+j*15,i+5,3,3,gold);
    }
    rect(c,-36,-78,9,65,cream+'7a');
    for(let i=0;i<4;i++)oval(c,-26+i*13,-91-i%2*13,6,6,mint,blue);
  },s);
}
function pipesArt(c,{id,w}){
  const r=w/2;
  c.lineJoin='round';
  switch(id){
    case 'forest':
      for(let i=-3;i<=3;i++){
        const x=i*41,y=-147-Math.cos(4*i)*72;
        elbow(c,[[x,-33],[x,y]],32,i%3===0);
        lip(c,x,y,23);
        if(i!==0)floor(c,x-20,y+26,40,9,amber);
      }
      elbow(c,[[-128,-47],[-128,-141],[-66,-141],[-66,-103],[119,-103],[119,-136],[155,-136]],23,true);
      elbow(c,[[86,-217],[86,-151],[29,-151],[29,-52],[-31,-52],[-31,-176],[-99,-176]],21);
      lip(c,86,-219,20);
      for(const d of [-1,1]){
        cabinet(c,d*94-50,-59,100,55,'#8e483d');
        vents(c,d*94-37,-45,74);
        oval(c,d*155,-136,12,19,gold,ink);oval(c,d*155,-136,7,13,ink);
      }
      gear(c,0,-57,46);gear(c,57,-88,18,coral);gear(c,-48,-111,23,mint);
      floor(c,-156,-14,312,13,walnut);
      for(let i=0;i<14;i++)oval(c,-143+i*22,-7,3,3,gold);
      break;
    case 'cask':
      elbow(c,[[-55,-9],[-55,-98],[24,-98],[24,-160]],21,true);
      lip(c,24,-160,18);
      vat(c,8,-2,1.14,copper);
      break;
    case 'eye':
      elbow(c,[[58,-6],[58,-151],[-29,-151],[-29,-103]],22);
      elbow(c,[[-56,-2],[-56,-128],[3,-128],[3,-176]],27,true);
      lip(c,3,-176,23);
      cabinet(c,-78,-71,156,67,walnut);vents(c,-57,-36,116,4);
      oval(c,0,-88,65,56,gold,ink,4);oval(c,0,-88,53,45,cream,ink,3);
      oval(c,-14,-89,32,31,aqua,ink,4);oval(c,-13,-89,18,21,ink);
      oval(c,-4,-101,7,7,snow);
      for(const d of [-1,1])gear(c,d*70,-61,20,verdigris);
      break;
    case 'kettle':
      elbow(c,[[45,-27],[73,-54],[73,-102],[45,-112]],18,true);
      elbow(c,[[-36,-59],[-68,-64],[-76,-124],[-106,-124]],21);
      oval(c,0,-66,66,59,copper,ink,5);
      oval(c,0,-115,52,16,gold,ink,3);
      floor(c,-9,-145,18,25,verdigris);oval(c,0,-145,16,7,cream,ink);
      gong(c,0,-66,32,cream);
      for(const d of [-1,1])floor(c,d*33-10,-22,20,21,walnut);
      break;
    case 'hut':
      elbow(c,[[37,-85],[37,-164]],28,true);lip(c,37,-164,23);
      poly(c,[[-71,0],[-86,-108],[53,-145],[72,-2]],walnut,ink,4);
      bands(c,[[-96,-102],[73,-153]],[18,ink],[12,copper],[4,gold]);
      for(const d of [-1,1]){
        const x=39*d,y=-75-d*9;
        oval(c,x,y,23,23,verdigris,ink,3);oval(c,x,y,15,15,gold,ink);
        rect(c,x-4,y-15,8,30,walnut);
      }
      floor(c,-21,-48,42,46,ink);vents(c,-13,-39,26,6,amber);
      break;
    case 'valve':gear(c,0,-33,28,coral);break;
    case 'sink':
      oval(c,0,-55,r,38,walnut,ink);
      oval(c,0,-55,r-12,31,ink,amber);
      for(let j=0;j<6;j++)line(c,[[-41,-76+j*8],[41,-76+j*8]],steel,4);
      break;
    case 'grill':
      cabinet(c,-r,-122,w,119,verdigris);
      vents(c,-r+14,-103,w-28,14);
      gear(c,15,-42,25);break;
    case 'drip':
      elbow(c,[[0,-11],[0,-110]],43,true);lip(c,0,-116,29);
      for(const i of [-67,-24])floor(c,-28,i,56,11,copper);
      break;
    case 'boat':
      elbow(c,[[39,-38],[39,-83]],21);lip(c,39,-86,19);
      poly(c,[[-r,-52],[r,-52],[66,-5],[-58,-5]],walnut,ink,4);
      for(let i=-2;i<=2;i++)oval(c,i*27,-32,7,7,ink,cream,3);
      rect(c,-84,-52,169,6,gold);
      break;
    case 'pump':
      cabinet(c,-r,-61,w,58,verdigris);
      elbow(c,[[-39,-38],[-39,-95],[29,-95],[29,-39]],20);
      gear(c,10,-53,34,coral);
      break;
    case 'gear':gear(c,-26,-55,42,amber);gear(c,35,-28,24,mint);break;
    case 'vats':
      vat(c,31,-16,.92,verdigris);vat(c,-35,-5,.93,copper);break;
  }
}

// Visual state is driven solely by the saved gate. Twins at either end
// remain in the open sprite and frame the crossing between them.
function barrier(c,b,u){
  const r=b.w/2-9,light=b.opened?'#7aff97':coral;
  for(const d of [-1,1]){
    const x=r*d;
    oval(c,x,-6,15,7,ink);
    if(u===tribe){
      branch(c,x,-6,x,-68,12);
      leaves(c,x,-6,.23);
    }else if(u===festival){
      floor(c,x-5,-70,10,64,gold);
      oval(c,x,-61,13,10,gold,ink);
    }else if(u===city){
      elbow(c,[[x,-6],[x,-69]],19,true);
      lip(c,x,-69,17);
    }else if(u===attic)planks(c,x-10,-60,20,55,walnut,amber);
    else cabinet(c,x-11,-52,22,50,u===office?steel:u===brigade?blue:plum);
    const y=u===city||u===festival?-76:-67;
    glow(c,x,y,20,light+'95');oval(c,x,y,9,9,light,ink,3);
    rect(c,x-4,y-5,4,3,cream);
  }
  if(b.opened)return;
  switch(u){
    case office:
      floor(c,-r,-45,r*2,19,steel);floor(c,-19,-55,38,35,blue);
      rect(c,-14,-48,28,8,coral);vents(c,-9,-36,18,2,cream);
      break;
    case festival:bands(c,[[-r,-49],[-23,-24],[0,-19],[23,-24],[r,-49]],[12,ink],[8,coral],[2,gold]);break;
    case brigade:
      for(let i=0;i<3;i++)bands(c,[[-r,-18-i*13],[r,-18-i*13]],[6,ink],[3,coral]);
      gong(c,0,-31,17,cream);break;
    case attic:
      for(const d of [-1,1])branch(c,-r,-30-16*d,r,-30+16*d,11);
      floor(c,-10,-40,20,25,gold);break;
    case tribe:
      for(let i=0;i<7;i++)branch(c,-r+13+i*13,-12,-r+13+i*13,-55,7);
      branch(c,-r,-37,r,-37,6);
      break;
    case news:
      floor(c,-r,-49,r*2,23,ink);
      for(let i=0;i<6;i++)poly(c,[[i*16-r+6,-30],[i*16-r+14,-45],[i*16-r+22,-45],[i*16-r+14,-30]],cream,null);
      break;
    case city:
      elbow(c,[[-r,-36],[r,-36]],18);gear(c,0,-36,20,coral);break;
  }
}

const artists={
  [office]:officeArt,[festival]:cinemaArt,[brigade]:futureArt,[attic]:atticArt,
  [tribe]:villageArt,[news]:newsArt,[city]:pipesArt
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
  const t=reducedMotion?0:time;
  c.save();c.translate(0,FOOT);
  switch(room.universe){
    case office:
      for(let i=0;i<9;i++){
        const v=(t*.35+i/9)%1;
        const x=771+Math.sin(v*9+i)*16,y=481-v*72;
        c.globalAlpha=(1-v)*.55;oval(c,x,y,4+4*v,5+7*v,snow);
      }
      break;
    case festival:
      for(let d=-1;d<=1;d+=2){
        const x=850+d*318+Math.cos(t*.8)*135;
        poly(c,[[854,440],[x+54,814],[x-54,814]],'#ffeca334',null);
        glow(c,x,814,87,'#ffe89850');
      }
      for(let n=0;n<16;n++)star(c,712+n*19,446,4+2*Math.cos(n+t*2),cream);
      break;
    case brigade:
      for(let i=0;i<28;i++){
        const a=t*.3+i*TAU/28;
        star(c,881+Math.cos(a)*139,390+Math.sin(a)*114,6+i%3,mint);
      }
      break;
    case attic:
      for(let j=0;j<4;j++){
        const v=(t*.52+j*.25)%1;
        c.globalAlpha=1-v;oval(c,845,483+v*113,19+v*91,6+v*19,null,mint,3);
      }
      break;
    case tribe:
      for(let i=0;i<27;i++){
        const x=310+i*44+Math.cos(i+t*.57)*32,y=740+Math.sin(i*12+t*.9)*105;
        glow(c,x,y,14,'#ffc47176');rect(c,x-2,y-2,4,4,cream);
      }
      break;
    case news:
      for(const d of [-1,1]){
        const x=854+d*(435+68*Math.cos(t*.64));
        poly(c,[[854,321],[x-135,782],[x+135,782]],'#c5fbff14',null);
        oval(c,x,782,134,41,'#aff7ff19');
      }
      break;
    case city:
      for(const x of [710,857,958]){
        for(let i=0;i<7;i++){
          const v=(t*.45+i/7)%1;
          c.globalAlpha=(1-v)*.34;
          oval(c,x+Math.sin(v*7+x)*16,315-v*91,8+14*v,8+8*v,mint);
        }
      }
      break;
  }
  c.restore();
}

// Individual descriptions accompany the same prop IDs and ground pivots in
// the offline workshop. The open variant is exported from the same origin.
const sprites={
  [office]:{
    lift:'Ascenseur du palier. Deux portes jointives en acier gris clair strié de reflets verticaux, large linteau, indicateurs triangulaires vert et rouge et bouton d’appel à droite.',
    clock:'Pendule du courrier. Disque ivoire cerclé de bleu noir, douze graduations, deux aiguilles perpendiculaires et trotteuse vermillon vers le bas gauche.',
    archives:'Bibliothèque de service. Deux rayons en chêne verni chargés de classeurs turquoise, brique, crème et caramel à œillets noirs et étiquettes vierges.',
    coffee:'Distributeur à gobelets. Large armoire rouge sombre à liseré vanille. Grains de café et médaillon ovale à la tasse fumante sur le bandeau. Niche de service brune à gauche, bec en acier et gobelet blanc cerclé de rouge sur grille. Afficheur vert, cinq touches rondes et fente du monnayeur à droite.',
    water:'Fontaine de bureau. Socle ivoire à grille basse, deux robinets bleu et rouge devant un bac gris. Bonbonne translucide cyan à double cerclage et reflet blanc vertical.',
    glass:'Cloison vitrée. Trois larges fenêtres bleu pétrole, fines lames crème de stores vénitiens et cordons sombres, longue tablette basse en bois verni.',
    printer:'Photocopieur du couloir. Caisson gris beige à deux tiroirs et voyants menthe, couvercle d’ardoise et grande feuille blanche striée dans le chargeur incliné.',
    paper:'Pile des photocopies. Haute stratification horizontale de feuilles blanches décalées, bords sombres et feuillets en éventail marqués de gris et de rouge.',
    pass:'Badgeuse du personnel. Deux plots en acier à témoins rouges reliés par une traverse et un lecteur bleu à fente rouge. Escamoter la traverse et son lecteur et allumer les témoins verts au déverrouillage.',
    bin:'Corbeille à papier. Panier ajouré bleu nuit au bord turquoise et deux feuillets blancs pliés dépassant en sens opposés.',
    desk:'Bureau de l’accueil. Comptoir en bois miel à façade brune. Écran bleu à lignes de texte simulé menthe, fiche volante et gobelet rouge au bord droit.',
    cups:'Réserve du distributeur. Sur une tablette de bois sombre, trois colonnes de gobelets écrus à bande rouge. Surélever la pile centrale et souligner chaque rebord de bleu noir.',
    phone:'Poste du standard. Téléphone gris ardoise à combiné incurvé, cadran circulaire ivoire et touches radiales sur meuble bas brun.',
    chair:'Chaise de pause. Dossier haut en tissu vert sauge souligné d’une couture, assise foncée et deux pieds tubulaires noirs.'
  },
  [festival]:{
    palm:'Palmier du Palais. Tronc courbe à écailles de cuir ocre planté dans un socle ovale, petites noix et sept palmes découpées de deux verts aux nervures chartreuse.',
    banner:'Panneau d’entrée. Totem bordeaux et ivoire bordé de petites ampoules chaudes, motif végétal oblique en feuilles d’or géométriques sur la face centrale.',
    booth:'Cabine du Palais. Édicule crème coiffé de deux larges bobines de laiton ajourées. Frise d’ampoules au-dessus de rideaux cramoisis aux embrasses dorées. Projecteur frontal bleu ardoise, lentille circulaire turquoise à cœur lumineux, trois longues marches de pierre claire.',
    poster:'Affiche de séance. Boîtier bleu nuit bordé d’ampoules, encadrement écru, bobine or à six ouvertures et éclair découpé rouge vermillon dans le bas du panneau.',
    grove:'Palmeraie de la terrasse. Deux palmiers tropicaux de tailles décalées aux troncs ocre écailleux et aux grandes feuilles vert jade fortement découpées. Couronne gauche la plus haute.',
    can:'Boîtes de la cabine. Trois boîtes de pellicule plates en acier empilées, dessus ovales pâles et petites étiquettes or et indigo.',
    steps:'Volée de la sortie. Six marches en pierre claire de largeur croissante, arêtes sombres et bande de velours écarlate continue au milieu.',
    pass:'Cordon des invités. Deux potelets de laiton à base ovale, boule dorée et témoin rouge, épais velours rouge ourlé d’or décrivant une courbe basse. Retirer le cordon et passer les témoins au vert à l’ouverture.',
    rope:'Guidage de la file. Deux colonnettes minces en or à socle bombé et à pommeau rond, séparées par une corde de velours rouge en feston.',
    camera:'Caméra du tapis. Corps bleu à voyants colorés sur trépied d’acier écarté, deux petites bobines perforées sur le dessus et pare-soleil noir pointant à gauche.',
    car:'Voiture de gala. Longue berline couleur encre vue de profil. Vitres cyan, jonc d’or sur les portières, phare crème à gauche, roues à moyeu gris clair.',
    clap:'Clap du tournage. Ardoise bleu noir à minces lignes vierges blanches, deux lattes à bandes ivoire obliques. Latte supérieure relevée vers la droite.',
    case:'Réserve du quai. Cinq larges boîtes de film métalliques à couvercles clairs, liserés noirs, pastilles rectangulaires jaunes et bleues sur la tranche.',
    sail:'Voilier du vieux port. Coque ivoire à bandeau corail, fin mât ocre et deux voiles triangulaires dissymétriques, grande blanche côté gauche, petite cyan à droite.'
  },
  [brigade]:{
    subway:'Bouche de métro. Deux réverbères verts à globes rouges, bandeau ancien de faïence crème, escalier gris en éventail vers un souterrain noir. Tas de gravats à droite.',
    spire:'Vestige métallique. Deux jambes effilées de fer rouillé en treillis brisés. Deux plateformes horizontales subsistent sous les fers tordus du sommet. Blocs de roche au pied.',
    iris:'Porte du futur. Large anneau mécanique vertical aux trente-deux segments d’acier turquoise et d’or. Horloge noire au centre du tourbillon menthe et cinq fragments de façades parisiennes en suspension dans le cercle. Pieds latéraux ventilés à voyants lumineux et grande traverse basse en métal.',
    shell:'Façade éventrée. Mur de pierre ocre à pignon arraché et niveaux incomplets. Hautes fenêtres noires barrées de planches obliques, appuis clairs et moellons au pied.',
    bunker:'Abri de la Brigade. Bloc kaki trapu à large meurtrière grillagée, deux renforts de pierre et rangée de marques orange sur la plinthe.',
    crater:'Impact ancien. Petite dépression elliptique bleu nuit cerclée de rouille, cinq blocs anguleux gris brun veinés de sable disposés en bordure.',
    drum:'Bidons de récupération. Paire de fûts ouverts de métal rouillé à rebords orangés, deux cerclages gris par cylindre et intérieur noir.',
    engine:'Horloge de contrôle. Grand cadran noir à graduations et aiguilles vert menthe posé sur un boîtier indigo, fentes de refroidissement à la base.',
    pass:'Barrage temporel. Deux balises indigo à sommets rouges, trois rayons parallèles corail et petit cadran noir cerclé d’ivoire au centre. Supprimer le cadran et les rayons et éclairer les extrémités en vert à l’ouverture.',
    roadblock:'Barrage de voirie. Trois petits blocs superposés de béton bleu gris à hachures obliques orange en relief, contours presque noirs.',
    car:'Taxi abandonné. Silhouette basse de berline brun rouille de profil, carreaux arrière brisés, plaques de rouille couleur cuivre et roues noires à jante métallique.',
    debris:'Éboulis du boulevard. Cinq blocs anguleux en deux plans alternés, facettes brunes et grises, fines lignes de lumière crème sur les arêtes hautes.',
    dish:'Antenne du passé. Parabole bleu gris inclinée à droite, coupelle claire à trois supports tendus vers un récepteur rouge et pied court sur caisson brun.',
    track:'Ligne arrachée. Deux rails clairs en travers de cinq petites traverses de bois, bloc de maçonnerie effondré à droite.'
  },
  [attic]:{
    flue:'Cheminée du toit. Conduit rectangulaire en briques rouges à joints sombres décalés. Couronnement de terre cuite et deux petits tuyaux cylindriques à orifice noir.',
    console:'Pupitre de lancement. Moniteur bleu à signal brisé menthe sur boîtier d’ardoise. Deux manches à tête rouge inclinés vers l’extérieur, boutons colorés et cadran or.',
    saucer:'Hangar sous les combles. Haute ferme en bois orangé formant un toit triangulaire au-dessus d’une soucoupe sur béquilles. Large dôme vert d’eau à reflet blanc sur disques superposés en métal bleu, ceinture indigo à hublots ronds rouges et jaunes. Propulseur central à grille menthe.',
    window:'Lucarne ronde. Petit pignon de charpente brune coiffé d’un triangle de tuiles orange et cadre rond turquoise à croisée de bois sombre, reflet crème en haut à droite.',
    stove:'Poêle à tuyau. Coffre bleu nuit et foyer strié de braises orange. Conduit d’acier en baïonnette déporté à droite au-dessus du couvercle.',
    tyre:'Roue de rechange. Pneu couché en ellipse épaisse, gomme bleue presque noire, cerclage gris clair et ouverture centrale brune.',
    roll:'Tapis remisé. Rouleau horizontal de tissu grenat à deux sangles ocre et coupe circulaire rouge à spirale sombre sur le côté droit.',
    pass:'Trappe verrouillée. Deux montants à planches de bois brun, deux madriers croisés et verrou carré en laiton, voyants rouges. Retirer les madriers et le verrou en gardant les montants à lampes vertes une fois ouverte.',
    boxes:'Malles du grenier. Petite malle indigo sur un coffre couleur miel plus large, sangles de cuir à rivets clairs et serrures carrées couleur or.',
    dryer:'Vieille machine à laver. Coffre vertical de tôle ivoire à grand tambour rond bleu bordé de menthe, boutons rouges et dorés en façade haute.',
    crate:'Coffre de la charpente. Large malle de bois rouge sanglée de cuir orange à clous couleur laiton, traverse brune et imposante serrure centrale dorée.',
    bag:'Bagage des locataires. Valise rectangulaire turquoise à poignée sombre, double sangle orange et plaque de laiton centrée sur la face avant.',
    fan:'Ventilateur du grenier. Quatre pales menthe en hélice derrière sept rayons d’acier, moyeu or et pied court bleu sombre.',
    bath:'Baignoire remisée. Cuve ancienne ivoire à flancs inclinés et bord ovale. Surface cyan recouverte de bulles de savon blanches aux contours bleus.'
  },
  [tribe]:{
    falls:'Source du village. Rideau de filets turquoise et blancs tombant de trois étages de rochers dans une vasque bleue. Bouquets verts en haut et écume à la base.',
    shrine:'Portique de pierre. Deux pierres levées effilées gris sable à marques ocre. Long linteau brut portant un disque vermillon. Petites touffes de feuilles au pied.',
    tent:'Hutte de la clairière. Toiture conique à brins de paille dorés liés par deux courroies, perches croisées au sommet. Palissade de bois et entrée circulaire dans l’ombre. Deux torches, deux fanions à disque rouge, pierres de seuil et fougères.',
    hearth:'Foyer du shampoing. Deux perches obliques et une traverse suspendent un chaudron noir rempli de mousse verte au-dessus d’un feu de camp orange.',
    pines:'Bosquet du village. Deux conifères verts à branches étagées et troncs bruns apparents. Buissons de feuilles pointues au sol.',
    boulder:'Pierre de la crête. Grand rocher trapu à facettes de schiste brun ourlées de sable, petit éclat anguleux à droite.',
    ford:'Pas du ruisseau. Trois pierres brunes aux faces supérieures claires alignées sur des filets d’écume menthe.',
    rocks:'Cairn de la chasse. Trois rocs superposés formant une pyramide basse à reflets crème et bouquet de feuilles vertes sur le côté droit.',
    pass:'Clôture du gué. Sept pieux serrés attachés par une traverse entre deux piquets fleuris à témoins rouges. Réserver les deux extrémités et allumer deux feux verts après ouverture.',
    log:'Réserve de bois. Deux troncs écorcés dressés à la verticale, dessus ovales clairs et triple corde ocre au milieu.',
    canoe:'Pirogue du ruisseau. Fine coque ambre aux extrémités relevées, marques en chevrons bruns, pagaie croisée pointant vers le haut à droite.',
    rack:'Séchoir du camp. Quatre rondins assemblés en cadre et peau jaune tendue portant trois petites marques brunes oblongues.',
    soap:'Cuve de shampoing. Bassine en bois sombre à lattes ocre, bain vert clair et grosses bulles blanches, feuilles vertes à droite.',
    camp:'Bivouac. Flamme orange à noyau jaune et blanc au-dessus de bûches croisées. Petite couronne de pierres anguleuses à la base.'
  },
  [news]:{
    lights:'Paire de projecteurs. Spots sur pieds métalliques écartés avec volets bleus, premier verre corail à gauche et second jaune à droite.',
    crt:'Retour de contrôle. Grand téléviseur de bois rouge à deux antennes et cadrans métalliques. Mire à sept bandes verticales vives et fines lignes de balayage.',
    desk:'Table du journal. Long pupitre trapézoïdal en bois brun à façade rayée et globe bleu à méridiens menthe. Deux fauteuils bordeaux vides encadrent une lampe de direct. Sur le plateau ambré, feuilles éparses à gauche, microphone chromé, gobelet et téléphone rouge à droite.',
    radio:'Récepteur du journal. Radio ocre à antenne inclinée, bande graduée sous verre vert, grille circulaire et deux boutons ivoire superposés.',
    mic:'Microphone du plateau. Capsule chromée à barrettes horizontales sur berceau en laiton et socle noir, voyant rouge en bas de grille.',
    tape:'Magnétophone de régie. Deux larges bobines argentées à six évidements reliées par une bande dorée sur un châssis indigo à trois boutons.',
    boom:'Perche du studio. Longue tige inclinée vers le haut à droite sur trépied sombre, capsule prune rainurée suspendue par un fil.',
    pass:'Clap du direct. Barrière noire à rayures obliques ivoire et montants prune à lampes rouges. Faire disparaître la traverse et passer les deux témoins au vert à l’ouverture.',
    cord:'Câble de prise de son. Cinq boucles de fil noir superposées, sortie rouge terminée par une prise argentée à droite.',
    lens:'Spot de régie. Disque lumineux menthe entouré de quatre volets bleu nuit sur deux pieds obliques, noyau blanc et halo vert pâle.',
    camera:'Caméra du studio. Large caisson bleu gris à bande rouge, grille latérale et viseur supérieur, objectif conique noir à verre cyan tourné à gauche.',
    reel:'Bobine des archives. Grande roue de métal doré aux six trous ronds et axe noir bordé de crème.',
    dial:'Table de mixage. Huit curseurs de niveau rouges et blancs à hauteurs décalées sur console bleu ardoise, sept petites touches rondes au-dessus.',
    light:'Spot du public. Petit projecteur jaune doré à halo doux et quatre volets bleus sur pied d’acier.'
  },
  [city]:{
    cask:'Chaudière des canaux. Cuve cuivrée à cerclages bruns rivetés, bulles vertes en surface et conduit vert-de-gris coudé derrière.',
    eye:'Vigie mécanique. Lentille géante à iris turquoise dans une monture ronde en laiton, deux engrenages verts et tuyaux entrelacés au-dessus du socle ventilé.',
    forest:'Forêt de tuyaux. Sept cheminées de cuivre et de bronze patiné de hauteurs irrégulières aux orifices ovales cerclés d’or. Conduites coudées entrecroisées et trois roues dentées or, vermillon et menthe au-dessus d’une large traverse rivetée.',
    kettle:'Bouilloire de pression. Cuve ronde en cuivre à couvercle doré et cadran noir. Long bec coudé vers la gauche et poignée turquoise à droite.',
    hut:'Échoppe de la ville basse. Façade brune penchée à toit oblique cuivré, cheminée verte et deux hublots dorés à hauteurs différentes.',
    valve:'Volant de réglage. Petite roue crantée rouge, six rayons et moyeu percé sur fond brun sombre.',
    sink:'Bouche de drainage. Large ellipse de fer rouillé bordée de laiton, six barreaux horizontaux en acier au-dessus du trou noir.',
    grill:'Refroidisseur. Boîte verticale vert-de-gris à fines lames noires horizontales et roue dentée dorée en bas à droite.',
    pass:'Conduite amovible. Tuyau de cuivre à vanne rouge reliant deux coudes vert-de-gris à témoins rouges. Escamoter le tuyau et la vanne et allumer les témoins verts à l’ouverture.',
    drip:'Conduite de sortie. Tuyau de bronze vertical patiné vert, embouchure ovale noire cerclée de laiton et deux frettes de cuivre.',
    boat:'Navette de canal. Petite coque brune à liseré doré, cinq hublots noirs cerclés de crème et cheminée de cuivre à droite.',
    pump:'Pompe du quai. Tuyau coudé en U inversé sur caisson turquoise à grande roue dentée rouge.',
    gear:'Transmission du quai. Grande roue dentée de cuivre à gauche, petite roue menthe à droite, axes creux et six rayons chacune.',
    vats:'Réservoirs du collecteur. Deux cuves rivetées à cerclages bruns et rebords ovales, une cuivrée et une turquoise. Bulles vertes sur les deux surfaces.'
  }
};
const district=(key,plan,brief)=>({plan,ground,prop,air,sprites:sprites[key],brief});
export default {
  [office]:district(office,offices,'Entre les cloisons vitrées du couloir, la file de photocopies rejoint les gobelets du distributeur rouge. Suivre la moquette blonde entre les deux ailes sur sol vert quadrillé. À droite, la badgeuse commande le raccourci vers la pointeuse.'),
  [festival]:district(festival,cannes,'Depuis le quai et ses vedettes, remonter les marches sur le tapis écarlate. Les cordons d’or cadrent la cabine aux bobines jumelles. Les files latérales bifurquent vers les palmiers et les affiches puis rejoignent le balcon du Palais.'),
  [brigade]:district(brigade,timeRift,'Dans le Paris dévasté de 2555, routes fendues et marquages jaunes divergent entre la bouche du métro et le bunker de la Brigade. Les arcs de l’horloge au sol annoncent la porte suspendant des pans de façades. Franchir les rayons à l’est pour écourter la boucle.'),
  [attic]:district(attic,rafters,'Monter entre les cheminées par les fermes en zigzag. Les deux diagonales de madriers se croisent devant le hangar de la soucoupe et sa lucarne ronde. Les malles encadrent la trappe des combles, au couchant.'),
  [tribe]:district(tribe,clearing,'Le sentier de la source descend entre cascade et portique de pierre. Dans la clairière, des empreintes mènent au cercle de l’enquête devant la hutte. Le chemin contourne le chaudron puis gagne la clôture du gué.'),
  [news]:district(news,broadcast,'Sous les projecteurs du journal des objets, deux rails bleus en arc de cercle entourent la table aux sièges vides. De la mire au poste de radio, les marques au sol et les feuilles de conduite signalent les emplacements du direct.'),
  [city]:district(city,lowerCity,'Au-dessus du canal de la ville basse, les passerelles en lattes ferrées tournent à angle droit entre chaudières et cuves. La forêt de tuyaux polychromes surplombe la station de pompage. La vanne de droite commande le passage entre les deux rives.')
};
