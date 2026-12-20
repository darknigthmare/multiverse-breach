// Original City courtyards. Plans describe the actor centre while roads,
// shadows and raised drawings meet the sprite at its feet.
import { path, block, run, site } from './mosaicStreetPlans.js';
import { STREET_ROUTES } from './mosaicStreetRoutes.js';
import { MOSAIC_PERSON_FOOT_OFFSET as FOOT } from './mosaicCityRuntime.js';

const academy='Final Fantasy VIII', viaduct='Final Fantasy XIII', skyline='Final Fantasy XV';
const roses='Guilty Gear', fortress='Soul Calibur', bells='Sword Art Online';
const route=(key,...points)=>run(...STREET_ROUTES[key].slice(3),...points);

function campusPlan() {
  // The circular hall has three exits to the student balconies.
  const balcony=[[180,245],[356,245],[466,135],[698,135],[805,242],[933,242],
    [990,185],[1104,185],[1160,129],[1353,129],[1483,259],[1634,259],[1740,245]];
  const ring=[[534,438],[572,339],[677,268],[805,242],[933,242],[1062,272],[1165,342],
    [1205,439],[1165,548],[1066,608],[936,676],[802,676],[677,608],[571,541],[534,438]];
  return {
    landmarks:[
      block('atrium','stacks',860,439,253,154),
      block('pool','fountain',367,425,209,171),
      block('school','kiosk',1372,465,212,105),
      block('library','stacks',1628,419,104,161),
      block('prefect','turbine',620,411,61,75),
      block('guides','turbine',1118,424,64,101),
      block('lounge','kiosk',572,236,108,58),
      block('lift','stacks',874,101,132,91),
      block('hedge','planter',197,681,132,124),
      block('rose','planter',1423,676,48,98),
      block('pass','gate',1520,676,106,43),
      block('bamboo','planter',1623,676,74,114),
      block('pond','plinth',529,921,307,100),
      block('bridge','plinth',1261,923,445,110),
      block('direction','turbine',225,924,98,93)
    ],
    paths:[
      path('balcony',65,...balcony),
      path('rotunda',73,...ring),
      path('students',54,[698,135],[698,245],[677,268]),
      path('map',58,[990,185],[990,237],[1062,272]),
      path('lessons',56,[1353,129],[1250,232],[1250,311],[1165,342]),
      path('garden',76,[180,245],[180,517],[235,572],[483,572],[534,521],[534,438]),
      path('west',65,[483,572],[413,642],[413,700],[458,745],[525,745],[594,812],[1740,812]),
      path('lower',60,[413,700],[301,812],[69,812]),
      path('glass',57,[301,812],[594,812]),
      path('studio',59,[571,541],[641,471],[693,471],[693,333],[1022,333],[1022,455],[1036,477],[1165,548]),
      path('exit',79,[1165,548],[1232,572],[1740,572]),
      path('hall',58,[1483,259],[1520,296],[1520,812]),
      path('kiosk',61,[1066,608],[1194,736],[1298,736],[1374,812]),
      path('foyer',92,[870,676],[870,710],[820,760],[820,1040]),
      path('quad',62,[180,245],[69,356],[69,929],[180,1040],[1740,1040],[1740,245]),
      path('bridge',53,[301,812],[301,1040]),
      path('cards',57,[1548,812],[1548,1040])
    ],
    sites:[site('A',180,245,'Entrée des jardins','Garden entrance'),site('B',1740,1040,'Parvis des cours','Classroom terrace')],
    flow:route(academy,balcony[1],balcony[3],balcony[5],balcony[7],balcony[10])
  };
}

function viaductPlan() {
  const splice=[[180,245],[296,129],[548,129],[689,270],[925,270],[1086,109],
    [1218,109],[1379,270],[1506,270],[1625,151],[1740,151],[1740,245]];
  return {
    landmarks:[
      block('cab','stacks',1035,449,396,136),
      block('car','stacks',573,452,377,135),
      block('tether','turbine',798,447,52,174),
      block('engine','turbine',1375,451,149,102),
      block('pylon','stacks',1612,430,119,164),
      block('truss','turbine',269,445,77,143),
      block('pass','gate',167,445,105,45),
      block('cradle','turbine',69,445,64,140),
      block('abyss','plinth',906,119,165,94),
      block('lower','plinth',575,912,358,98),
      block('service','plinth',1292,915,475,93),
      block('relay','kiosk',246,690,138,101),
      block('generator','turbine',1680,651,66,100),
      block('spindle','turbine',225,903,116,124),
      block('coil','turbine',1188,232,115,91)
    ],
    paths:[
      path('spur',63,...splice),
      path('local',64,[180,245],[167,258],[167,582],[85,664],[85,945],[180,1040],[1740,1040],[1740,245]),
      path('express',100,[167,582],[1328,582],[1445,699],[1554,699],[1667,812],[1740,812]),
      path('parallel',60,[296,129],[296,252],[348,304],[348,582]),
      path('branch',53,[548,129],[548,207],[671,330],[1027,330],[1086,271],[1086,109]),
      path('trestle',51,[348,304],[374,330],[671,330]),
      path('west',69,[85,812],[1740,812]),
      path('interchange',57,[1086,271],[1179,364],[1266,364],[1266,582],[1496,812]),
      path('buffer',55,[1506,270],[1506,543],[1506,603],[1675,772],[1740,772]),
      path('bridge',51,[1506,543],[1373,543],[1334,582]),
      path('rails',56,[469,582],[699,812],[823,812],[1053,582]),
      path('ramp',60,[348,582],[578,812]),
      path('switch',88,[820,582],[820,1040]),
      path('cross',50,[699,812],[820,691],[941,812]),
      path('repair',49,[342,812],[342,965],[417,1040]),
      path('far',51,[1576,812],[1576,1040])
    ],
    sites:[site('A',1740,245,'Aiguille du convoi','Convoy switch'),site('B',180,1040,'Palier de maintenance','Service landing')],
    flow:route(viaduct,splice[1],splice[3],splice[4],splice[6],splice[8])
  };
}

function plazaPlan() {
  const walk=[[180,245],[337,245],[473,109],[638,109],[740,211],[984,211],[1086,109],
    [1251,109],[1386,244],[1583,244],[1643,184],[1740,184],[1740,245]];
  return {
    landmarks:[
      block('crown','stacks',851,438,254,144),
      block('east','stacks',1187,443,145,145),
      block('west','stacks',509,440,153,149),
      block('arch','kiosk',287,417,168,173),
      block('annex','stacks',1479,429,216,157),
      block('oculus','turbine',864,90,103,84),
      block('lobby','kiosk',582,234,137,68),
      block('flood','plinth',225,707,162,100),
      block('mirror','plinth',1578,601,91,65),
      block('column','turbine',1077,915,82,129),
      block('pass','gate',1198,915,112,44),
      block('riot','turbine',1316,915,82,129),
      block('rubble','stacks',519,908,303,85),
      block('sunken','plinth',246,916,121,99),
      block('rain','plinth',1524,907,174,94)
    ],
    paths:[
      path('citadel',65,...walk),
      path('midnight',74,[180,245],[123,302],[123,549],[183,609],[647,609],[750,712],[950,712],[1053,609],[1455,609],[1561,715],[1740,715]),
      path('crown',65,[740,211],[650,301],[650,510],[742,602],[958,602],[1050,510],[1050,301],[984,211]),
      path('shield',46,[650,307],[747,307],[999,307],[1040,348],[1050,348]),
      path('western',59,[337,245],[402,310],[402,609]),
      path('eastern',60,[1386,244],[1315,315],[1315,609]),
      path('palace',101,[850,602],[850,730],[820,760],[820,1040]),
      path('esplanade',87,[64,812],[1740,812]),
      path('side',62,[402,609],[605,812]),
      path('park',65,[1315,609],[1112,812]),
      path('long',61,[123,549],[64,608],[64,924],[180,1040],[1740,1040],[1740,245]),
      path('vault',62,[1198,812],[1198,1040]),
      path('rubble',51,[332,812],[332,1040]),
      path('approach',44,[1646,812],[1646,1040]),
      path('gutter',41,[1740,715],[1647,715],[1647,474],[1740,381])
    ],
    sites:[site('A',180,245,'Rempart des reflets','Reflecting rampart'),site('B',1740,1040,'Cour de la garde','Guard court')],
    flow:route(skyline,walk[1],walk[3],walk[5],walk[7],walk[9])
  };
}

function gardenPlan() {
  const terrace=[[180,245],[304,121],[586,121],[658,193],[798,193],[873,268],
    [1073,268],[1220,121],[1404,121],[1521,238],[1740,238],[1740,245]];
  return {
    landmarks:[
      block('glass','stacks',787,445,256,134),
      block('kinetic','turbine',459,438,185,158),
      block('rose','fountain',1185,436,186,142),
      block('ivory','stacks',1547,441,207,146),
      block('lilac','planter',192,428,128,168),
      block('mint','planter',396,255,124,80),
      block('peach','planter',1270,247,103,84),
      block('roseLake','plinth',966,110,184,80),
      block('canal','plinth',1593,678,182,155),
      block('western','turbine',511,906,85,110),
      block('pass','gate',630,906,107,48),
      block('eastern','turbine',739,906,63,109),
      block('beds','planter',1302,918,290,95),
      block('pond','plinth',270,920,205,121),
      block('bell','turbine',383,645,79,79)
    ],
    paths:[
      path('rampart',61,...terrace),
      path('entry',58,[180,245],[72,353],[72,927],[185,1040],[1740,1040],[1740,238]),
      path('glass',83,[72,561],[503,561],[613,671],[724,561],[926,561],[1037,671],[1147,561],[1740,561]),
      path('scroll',58,[304,121],[304,571],[270,605],[270,740],[342,812],[598,812],[708,702],[926,702],[1037,812],[1740,812]),
      path('fountain',65,[1220,121],[1099,242],[1099,314],[1005,408],[1005,528],[924,609],[924,702]),
      path('pergola',66,[658,193],[605,246],[605,491],[724,610],[724,702]),
      path('tea',61,[605,319],[1005,319],[1099,314]),
      path('summer',58,[613,671],[503,781],[383,781],[342,812]),
      path('winter',58,[1037,671],[1147,781],[1267,781],[1342,706],[1342,332],[1404,270],[1404,121]),
      path('echo',57,[1342,706],[1448,812]),
      path('side',54,[270,740],[198,812],[72,812]),
      path('crossing',86,[820,561],[820,1040]),
      path('roses',71,[598,812],[1037,812]),
      path('wheel',68,[630,812],[630,1040]),
      path('dawn',50,[416,812],[416,1040]),
      path('music',54,[1091,812],[1091,1040]),
      path('bank',51,[1650,812],[1650,1040])
    ],
    sites:[site('A',1740,245,'Parvis du palais','Palace court'),site('B',185,1040,'Jardin des automates','Automaton garden')],
    flow:route(roses,terrace[1],terrace[3],terrace[5],terrace[7],terrace[9])
  };
}

function castlePlan() {
  const summit=[[180,245],[299,245],[367,313],[505,175],[687,175],[814,302],
    [870,302],[960,212],[1122,212],[1254,80],[1394,80],[1559,245],[1740,245]];
  return {
    landmarks:[
      block('throne','stacks',858,437,234,151),
      block('bastion','stacks',552,435,187,154),
      block('forge','kiosk',1143,443,160,154),
      block('cage','turbine',1379,448,135,105),
      block('wall','stacks',261,447,253,148),
      block('spire','turbine',1608,435,94,152),
      block('well','plinth',861,109,128,97),
      block('torn','plinth',1310,218,122,98),
      block('pit','plinth',319,647,213,101),
      block('breach','plinth',1618,639,126,87),
      block('chains','stacks',600,917,137,121),
      block('pass','gate',466,917,108,48),
      block('spikes','stacks',313,917,184,104),
      block('shard','turbine',1136,916,106,116),
      block('chasm','plinth',1396,920,302,90)
    ],
    paths:[
      path('summit',67,...summit),
      path('fracture',73,[80,566],[471,566],[602,697],[741,697],[877,561],[1080,561],[1218,699],[1479,699],[1602,822],[1740,822]),
      path('ruin',55,[180,245],[80,345],[80,945],[175,1040],[1740,1040],[1740,245]),
      path('throne',82,[814,302],[719,302],[694,327],[694,546],[820,672],[820,1040]),
      path('wall',54,[367,313],[418,364],[418,566]),
      path('crown',58,[687,175],[687,270],[719,302]),
      path('watch',64,[960,212],[1008,260],[1008,507],[1062,561]),
      path('anvil',55,[1122,212],[1255,345],[1255,556],[1341,642],[1479,642]),
      path('shadow',51,[1559,245],[1508,296],[1508,657],[1479,699]),
      path('siege',72,[80,812],[437,812],[549,700],[690,700],[802,812],[1740,812]),
      path('garrison',56,[270,740],[532,740],[603,811],[802,812]),
      path('puits',45,[80,740],[270,740]),
      path('gates',67,[466,783],[466,1040]),
      path('climb',58,[1224,699],[1111,812]),
      path('eastern',50,[1650,812],[1650,1040])
    ],
    sites:[site('A',180,245,'Porte de la herse','Portcullis gate'),site('B',1740,1040,'Fossé des chaînes','Chain moat')],
    flow:route(fortress,summit[1],summit[3],summit[5],summit[8],summit[10])
  };
}

function squarePlan() {
  const inn=[[180,245],[256,169],[450,169],[565,284],[697,284],[828,153],
    [1068,153],[1185,270],[1296,270],[1430,136],[1628,136],[1737,245],[1740,245]];
  return {
    landmarks:[
      block('tower','stacks',719,446,124,144),
      block('crystal','fountain',963,439,152,149),
      block('tavern','kiosk',463,443,210,155),
      block('cloth','kiosk',1200,454,156,118),
      block('bakery','kiosk',1494,432,214,164),
      block('vault','stacks',209,427,119,160),
      block('cypress','planter',383,287,100,95),
      block('green','planter',926,89,162,63),
      block('moat','plinth',211,646,219,94),
      block('western','stacks',1515,674,87,90),
      block('pass','gate',1615,674,95,43),
      block('eastern','stacks',1699,674,47,90),
      block('fruit','kiosk',1190,917,138,97),
      block('bread','kiosk',1413,915,147,105),
      block('pond','plinth',526,916,342,112)
    ],
    paths:[
      path('inn',65,...inn),
      path('city',70,[180,245],[52,373],[52,912],[180,1040],[1740,1040],[1740,245]),
      path('centre',93,[52,568],[401,568],[475,642],[655,642],[729,568],[979,568],[1053,642],[1233,642],[1307,568],[1740,568]),
      path('staff',60,[256,169],[312,225],[312,568]),
      path('tower',52,[565,284],[609,328],[609,642],[700,733],[820,733]),
      path('spire',49,[609,328],[938,328],[1069,328],[1091,350],[1091,642],[1000,733],[820,733]),
      path('junction',47,[960,153],[960,218],[820,358],[820,1040]),
      path('cross',53,[1296,270],[1335,309],[1335,568]),
      path('fruit',65,[1335,568],[1434,667],[1434,757],[1379,812],[1740,812]),
      path('village',58,[52,740],[270,740],[342,812],[1379,812]),
      path('spout',65,[475,642],[475,741],[546,812]),
      path('mill',57,[1233,642],[1233,740],[1161,812]),
      path('exit',58,[1615,568],[1615,812]),
      path('river',62,[270,740],[270,1040]),
      path('docks',56,[1052,812],[1052,1040]),
      path('echelon',50,[1560,812],[1560,950],[1650,1040])
    ],
    sites:[site('A',1740,245,'Seuil des auberges','Inn gate'),site('B',180,1040,'Rampe du marché','Market ramp')],
    flow:route(bells,inn[1],inn[3],inn[5],inn[7],inn[9])
  };
}

const tau=Math.PI*2,round=Math.round;
const ink='#11142b',pearl='#fff6d8',gold='#ffd379',blue='#56dfff',lime='#81fbdf',berry='#ae143e';
function noise(seed) {
  let n=seed;
  return ()=>((n=(Math.imul(n,1664525)+1013904223)>>>0)/4294967296);
}
function rect(c,x,y,w,h,tint) {
  c.fillStyle=tint;c.fillRect(round(x),round(y),round(w),round(h));
}
function pathInk(c,tint,points,size=0) {
  c.beginPath();
  for(const [x,y] of points)c.lineTo(round(x),round(y));
  if(size){c.strokeStyle=tint;c.lineWidth=size;c.stroke();}
  else {c.closePath();c.fillStyle=tint;c.fill();}
}
function polygon(c,tint,points,edge=ink,weight=4) {
  pathInk(c,edge,[...points,points[0]],weight);pathInk(c,tint,points);
}
function oval(c,x,y,r,h,fill,edge,t=2) {
  c.beginPath();c.ellipse(x,y,r,h,0,0,tau);
  if(fill){c.fillStyle=fill;c.fill();}
  if(edge){c.lineWidth=t;c.strokeStyle=edge;c.stroke();}
}
function glass(c,x,y,w,h,colors) {
  const g=c.createLinearGradient(x,y,x+w,y+h);
  colors.forEach((value,i)=>g.addColorStop(i/(colors.length-1),value));
  return g;
}
function glow(c,x,y,r,tint) {
  const g=c.createRadialGradient(x,y,0,x,y,r);
  g.addColorStop(0,tint);g.addColorStop(1,tint.slice(0,7)+'00');
  rect(c,x-r,y-r,r*2,r*2,g);
}
function panel(c,x,y,w,h,tint,lit=pearl,dark=ink,b=2) {
  rect(c,x-2,y-2,w+4,h+4,ink);rect(c,x,y,w,h,tint);
  rect(c,x,y,w,b,lit);rect(c,x,y,b,h,lit);
  rect(c,x+w-b,y+b,b,h-b,dark);rect(c,x+b,y+h-b,w-b,b,dark);
}
function jewel(c,x,y,r,tint,edge=ink) {
  polygon(c,tint,[[x-r,y],[x,y-r],[x+r,y],[x,y+r]],edge);
  rect(c,x-2,y-3,3,4,pearl);
}
function lamp(c,x,y,r,tint) {
  oval(c,x,y,r+2,r+2,ink);oval(c,x,y,r,r,tint);
  oval(c,x-1,y-1,r*.48,r*.48,pearl);
  glow(c,x,y,5*r,tint+'72');
}
function ring(c,x,y,r,h,tint,count) {
  c.save();c.translate(x,y);c.scale(1,h/r);
  oval(c,0,0,r,r,null,tint,3);
  oval(c,0,0,r*.8,r*.8,null,tint,2);
  for(let i=0;i<count;i++) {
    rect(c,-2,-r,4,i%4?r*.08:r*.2,tint);
    c.rotate(tau/count);
  }
  c.restore();
}
function grit(c,rand,x,y,w,h,n,tint) {
  for(let i=0;i<n;i++)rect(c,x+rand()*w,y+rand()*h,2+rand()*6,1+rand()*3,tint);
}
function floor(c,room,seed,colors,dx,dy) {
  const random=noise(seed);
  const {worldW:w,worldH:h}=room;
  rect(c,0,0,w,h,colors[0]);
  for(let j=0;j*dy<h;j++) {
    for(let x=j%2?-dx*.5:0;x<w;x+=dx) {
      const y=j*dy;
      rect(c,x,y,dx-1,dy-1,colors[1+Math.floor(random()*(colors.length-1))]);
      rect(c,x,y,dx-2,2,'#fffada28');
      rect(c,x,y,2,dy-3,'#fffada14');
      rect(c,x,y+dy-3,dx-2,2,'#1c102426');
      grit(c,random,x+4,y+5,dx-13,dy-11,3,'#150c2c24');
    }
  }
  c.translate(0,FOOT);
  return random;
}
function steps(c,x,y,r,n,tint,lit,dark,dy=7) {
  for(let j=0;j<n;j++) {
    const b=r-j*6,v=y-dy*(j+1);
    panel(c,x-b,v,b*2,dy,tint,lit,dark,2);
    for(let u=28;u<2*b;u+=49)rect(c,x-b+u,v,2,dy,dark);
  }
}
function pool(c,b,tint,rim,rnd) {
  const x=b.x-b.w*.5,y=b.y-b.h*.5;
  panel(c,x,y,b.w,b.h,tint,rim,ink,5);
  rect(c,x+7,y+6,b.w-14,b.h-13,glass(c,0,y,0,b.h,['#102950',tint]));
  for(let k=0;k<b.w*b.h/150;k++) {
    const u=x+10+rnd()*(b.w-43),v=y+10+rnd()*(b.h-23);
    rect(c,u,v,3+rnd()*27,rnd()*3+1,k%3?'#131a446c':'#bbfffe7e');
    if(k%5===0)rect(c,u+3,v-1,10,1,pearl);
  }
}
function ravine(c,b,ember,rnd) {
  const x=b.x-b.w*.5,y=b.y-b.h*.5;
  panel(c,x,y,b.w,b.h,ink,ember?'#8b4e48':'#5f7597','#282033',5);
  rect(c,x+6,y+5,b.w-11,b.h-12,glass(c,0,y,0,b.h,[ink,ember?'#9d2832':'#184775']));
  for(let j=12;j<b.w-19;j+=17) {
    const h=b.h*(.15+rnd()*.54);
    rect(c,x+j,y+5,12,h,'#101327');rect(c,x+j,y+7,2,h,ember?'#53333b':'#354c7f');
    if(!ember)rect(c,x+j+5,y+h,5,3,blue);
  }
  grit(c,rnd,x+5,y+b.h*.4,b.w-18,b.h*.44,round(b.w*.27),ember?'#ff8b38a0':'#75d9ff84');
}

const lanes={
  [academy]:['#135066','#45939b','#f4eec6','#1b96aa','#d0dfcf','#347581'],
  [viaduct]:['#080e23','#40507c','#ed853c','#151a32','#414561','#a1b5cc'],
  [skyline]:['#090f21','#8d7994','#bdad8e','#232741','#444466','#c1ccdf'],
  [roses]:['#50304a','#a25238','#ffdf94','#835336','#d59e62','#8b4937'],
  [fortress]:['#111121','#4b3040','#cb6552','#251f35','#615266','#352b44'],
  [bells]:['#4d3834','#a16e42','#f8ca77','#815e4c','#d4ad74','#a57854']
};
// The minimap uses the same polylines. Stack all outer edges before joining
// the inner paving so each crossing stays continuous in every direction.
function roads(c,layout,key) {
  const [ink,shade,rim,channel,pave,trim]=lanes[key];
  c.lineJoin=key===academy||key===roses?'round':'bevel';
  c.lineCap=key===academy||key===roses?'round':'square';
  for(const [add,col] of [[13,ink],[10,shade],[6,rim],[1,channel],[-6,pave]]) {
    for(const road of layout.paths)pathInk(c,col,road.points,road.width+add);
  }
  c.lineCap='butt';
  const step=key===skyline?45:key===viaduct?13:key===bells?20:27;
  c.setLineDash([key===viaduct?4:2,step]);
  for(const road of layout.paths)pathInk(c,channel+'65',road.points,road.width-8);
  c.setLineDash([]);
  for(const p of layout.paths)for(let k=1;k<p.points.length;k++) {
    const [x,y]=p.points[k-1],[u,v]=p.points[k],len=Math.hypot(u-x,v-y);
    if(len<55)continue;
    c.save();c.translate(x,y);c.rotate(Math.atan2(v-y,u-x));
    for(const s of [-1,1]) {
      const a=s*(p.width*.5-8);
      if(key===viaduct) {
        const rail=a*.61;
        rect(c,6,rail-4,len-12,8,ink);rect(c,6,rail-2,len-12,4,trim);
      } else rect(c,22,a,len-44,2,trim);
      for(let j=36;j<len-23;j+=58) {
        if(key===viaduct) {
          for(let n=0;n<3;n++)pathInk(c,rim,[[j+7*n,a-4],[j+7*n+4,a+4]],4);
        } else if(key===skyline) {
          rect(c,j-10,a-3,20,7,channel);rect(c,j-9,a-1,18,3,rim);
        } else if(key===academy) {
          oval(c,j,a,11,4,rim,trim,2);oval(c,j,a,6,2,channel);
        } else if(key===roses) {
          jewel(c,j,a,6,berry,rim);
        } else if(key===bells) {
          rect(c,j-7,a-4,14,9,trim);rect(c,j-5,a-3,10,6,rim);
        } else {
          const broken=(x+y+j)%7;
          if(broken<4)pathInk(c,channel,[[j,a],[j+3,a-7*s],[j-5,a-13*s],[j+7-broken*4,a-17*s]],2);
          else rect(c,j,a-3,6,6,channel);
        }
      }
    }
    c.restore();
  }
}

// Opaque architecture sorts with the player. A cache per drawing context
// keeps both door states and releases its images when a map is closed.
function painter(draw) {
  const cache=new WeakMap();
  return function prop(c,room,b,time,{player}={}) {
    if(b.kind==='plinth')return;
    c.save();
    c.translate(b.x,b.y+FOOT+b.h/2);
    if(player && Math.abs(player.x-b.x)<b.w/2+21 && player.y<b.y && player.y>b.y-302)c.globalAlpha*=.35;
    if(!b.opened)oval(c,5,-4,b.w*.54,16,'#080e2394');
    const doc=c.canvas?.ownerDocument;
    if(!doc)draw(c,b);
    else {
      let atlas=cache.get(c);
      if(!atlas){atlas=new Map();cache.set(c,atlas);}
      const key=b.id+(b.opened?'-open':'');
      const px=Math.ceil(b.w*.5)+84;
      if(!atlas.has(key)) {
        const layer=doc.createElement('canvas');
        layer.width=2*px;layer.height=414;
        const brush=layer.getContext('2d');
        brush.translate(px,364);
        draw(brush,b);
        atlas.set(key,layer);
      }
      c.drawImage(atlas.get(key),-px,-364);
    }
    c.restore();
  };
}

function campusGround(c,room,layout) {
  c.save();
  const rnd=floor(c,room,21,['#376e79','#729998','#73a3a0','#659ca5','#7ea3a4'],92,42);
  glow(c,851,463,619,'#fcfff453');
  for(const [x,y,r] of [[864,437,355],[864,437,483],[864,437,604],[525,745,120],[1630,397,243]]) {
    oval(c,x,y,r,r*.62,null,'#28586d91',18);
    ring(c,x,y,r,r*.62,'#d5e7d5aa',48);
    oval(c,x,y,r+6,r*.62+6,null,'#fffaaeaf',3);
  }
  for(const b of layout.landmarks) {
    glow(c,b.x,b.y,Math.max(b.w,85),'#002b4651');
    if(b.id==='pond'||b.id==='bridge')pool(c,b,'#44d0d5',pearl,rnd);
  }
  roads(c,layout,academy);
  for(const [x,y,r] of [[820,760,119],[990,185,51],[525,745,53],[1340,1040,54]]) {
    c.save();c.translate(x,y);c.scale(1,.64);
    oval(c,0,0,r,r,'#238ca1',ink,4);ring(c,0,0,r,r,pearl,32);
    for(let i=0;i<8;i++) {
      polygon(c,i%2?gold:pearl,[[0,-r*.76],[r*.14,-r*.35],[0,-r*.16],[-r*.06,-r*.31]],'#206a7c',2);
      c.rotate(tau/8);
    }
    oval(c,0,0,r*.18,r*.18,'#136684',pearl,3);c.restore();
  }
  c.restore();
}
function viaductGround(c,room,layout) {
  c.save();
  const rnd=floor(c,room,43,['#10152a','#19213a','#1c223b','#192445','#252646'],86,29);
  for(let i=0;i<39;i++) {
    const x=rnd()*2880,y=rnd()*1800;
    glow(c,x,y,145,'#2772d232');
    for(let n=0;n<10;n++)rect(c,x+n*9,y,5,4,n%3?'#3d61a7':'#6da4c9');
  }
  for(let j=0;j<2880;j+=190) {
    const span=[[j,40],[j+152,250],[j,464],[j+152,790],[j,1130],[j+152,1580]];
    pathInk(c,'#0608208a',span,25);pathInk(c,'#7297c457',span,3);
  }
  for(const b of layout.landmarks) {
    glow(c,b.x,b.y,Math.max(b.w,90),'#070a249a');
    if(['abyss','service','lower'].includes(b.id))ravine(c,b,false,rnd);
  }
  // The stalled train occupies its own fenced track, never a playable lane.
  for(const y of [461,503]) {
    rect(c,372,y,878,11,ink);rect(c,372,y,878,4,'#748897');
    for(let x=390;x<1250;x+=33)rect(c,x,y,9,10,'#42517e');
  }
  roads(c,layout,viaduct);
  for(const [x,y,r] of [[820,760,116],[1395,270,66],[1445,695,44],[510,1005,52]]) {
    c.save();c.translate(x,y);c.scale(1,.64);
    const pts=Array.from({length:8},(_,i)=>[r*Math.cos((i+.5)*tau/8),r*Math.sin((i+.5)*tau/8)]);
    polygon(c,'#222641',pts,'#e5853a',6);
    ring(c,0,0,r*.82,r*.82,'#6e94b4',32);
    for(const s of [-1,1])pathInk(c,s>0?'#ffa452':blue,[[s*r*.36,r*.49],[s*r*.36,-r*.31],[s*r*.55,-r*.08]],6);
    c.restore();
  }
  c.restore();
}
function plazaGround(c,room,layout) {
  c.save();
  const rnd=floor(c,room,911,['#12192f','#22243a','#262c45','#292946','#28334c'],120,53);
  for(const b of layout.landmarks) {
    if(['flood','sunken','mirror','rain'].includes(b.id))pool(c,b,'#355873','#adb6cb',rnd);
  }
  roads(c,layout,skyline);
  // Long staggered window reflections reach down the polished forecourt.
  for(const [x,w,h] of [[287,154,192],[509,140,270],[851,239,348],[1187,140,270],[1479,176,219]]) {
    for(let i=0;i<h;i+=4) {
      const t=i/h,v=516+i;
      const a=w*(.5-.32*Math.floor(t*4)/4);
      const shift=Math.cos(i*.83)*3+rnd()*3;
      rect(c,x-a+shift,v,2*a,4,'#09162a45');
      for(let j=-3;j<=3;j++) {
        const col=j%2?'#bcd5ff40':'#ffe6af55';
        if(rnd()>.28+t*.6)rect(c,x+shift+j*18,v,6+rnd()*5,3,col);
      }
    }
  }
  for(const [x,y,r] of [[820,760,103],[1040,355,41],[1585,715,51],[705,1040,52]]) {
    c.save();c.translate(x,y);c.scale(1,.66);c.rotate(Math.PI*.25);
    for(const k of [1,.93,.8,.67])panel(c,-r*k,-r*k,2*r*k,2*r*k,'#1c203c','#cdb288','#7c87a2',2);
    for(let j=0;j<4;j++) {
      pathInk(c,'#afc4ef',[[0,0],[-r*.46,-r*.46],[-r*.46,r*.44]],3);
      c.rotate(tau*.25);
    }
    jewel(c,0,0,r*.27,gold,'#8097ce');c.restore();
  }
  for(let j=0;j<1100;j++){
    const x=rnd()*2100,y=rnd()*1200;
    rect(c,x,y,4+19*rnd(),1,'#c7e9ff48');
  }
  c.restore();
}
function flower(c,x,y,r,color) {
  for(let i=0;i<6;i++) {
    const a=i*tau/6;
    oval(c,x+Math.cos(a)*r*.58,y+Math.sin(a)*r*.58,r*.52,r*.52,color);
  }
  oval(c,x,y,r*.36,r*.36,gold);
}
function gardenGround(c,room,layout) {
  c.save();
  const rnd=floor(c,room,71,['#19353e','#376548','#3e704b','#44643f','#4f7b50'],83,46);
  for(let j=0;j<9200;j++) {
    const x=rnd()*2880,y=rnd()*1800;
    rect(c,x,y,4,8,j%2?'#656d32ab':'#b0c4547e');
    rect(c,x+4,y-4,2,9,'#172a305c');
    if(j%41===0)flower(c,x,y,4,j%3?pearl:'#db4763');
  }
  for(const b of layout.landmarks) {
    glow(c,b.x,b.y,b.w+30,'#06172873');
    if(['canal','pond','roseLake'].includes(b.id))pool(c,b,'#289890','#f0c882',rnd);
  }
  roads(c,layout,roses);
  for(const [x,y,r] of [[820,760,126],[270,740,51],[960,212,51],[1650,1010,56]]) {
    oval(c,x,y,r,r*.62,'#70364b',gold,5);
    ring(c,x,y,r*.91,r*.56,'#ffa961',40);
    c.save();c.translate(x,y);c.scale(1,.65);
    for(let j=0;j<12;j++) {
      polygon(c,j%2?'#cb3053':'#ab1c3c',[[0,0],[-r*.15,-r*.58],[0,-r*.67],[r*.16,-r*.5]],'#ffd477',2);
      c.rotate(tau/12);
    }
    flower(c,0,0,r*.27,'#f34d6d');c.restore();
  }
  c.restore();
}
function castleGround(c,room,layout) {
  c.save();
  const rnd=floor(c,room,77,['#101025','#2b2339','#3a2e3c','#352739','#402b3b'],60,31);
  for(const b of layout.landmarks) {
    glow(c,b.x,b.y,Math.max(119,b.w),'#0a0a23ac');
    if(b.kind==='plinth'&&!b.id.startsWith('outer-'))ravine(c,b,true,rnd);
  }
  for(let j=0;j<54;j++) {
    const x=rnd()*2350,y=rnd()*1330;
    const fault=[];
    let a=x,v=y;
    const slope=rnd()*27-14;
    for(let i=0;i<13;i++) {
      a+=slope+37*(rnd()-.5);v+=9+6*rnd();
      fault.push([a,v]);
      if(i===5||i===8) {
        const d=(i===5?1:-1)*21;
        const split=[[a,v],[a+d,v+9],[a+d*1.1,v+21],[a+d*2,v+27]];
        pathInk(c,ink,split,7);pathInk(c,'#c7443a',split,2);
      }
    }
    c.lineJoin='bevel';
    pathInk(c,'#090719',fault,14);pathInk(c,'#932539',fault,5);pathInk(c,'#ff8156',fault,2);
    glow(c,fault[7][0],fault[7][1],61,'#ed4e253e');
  }
  roads(c,layout,fortress);
  for(const [x,y,r] of [[820,760,117],[270,740,50],[960,212,50],[1650,1010,45]]) {
    oval(c,x,y,r,r*.59,'#30243e',ink,6);
    ring(c,x,y,r*.95,r*.56,'#be6357',40);
    for(const s of [-1,1]) {
      pathInk(c,ink,[[x+r*.5*s,y-r*.29],[x-r*.5*s,y+r*.29]],12);
      pathInk(c,'#dc664d',[[x+r*.5*s,y-r*.29],[x-r*.5*s,y+r*.29]],4);
    }
    glow(c,x,y,r*.7,'#ff402b79');
  }
  c.restore();
}
function squareGround(c,room,layout) {
  c.save();
  const rnd=floor(c,room,941,['#5c4d42','#9b825d','#af9160','#9d865f','#b7966d'],44,24);
  for(const b of layout.landmarks) {
    glow(c,b.x,b.y,Math.max(130,b.w),'#6227248c');
    if(['moat','pond'].includes(b.id))pool(c,b,'#459ad2','#f8ca77',rnd);
  }
  for(let j=0;j<72;j++) {
    const x=rnd()*2000,y=rnd()*1770;
    for(let i=0;i<12;i++){
      const u=x+rnd()*95,v=y+rnd()*49;
      oval(c,u,v,13,7,'#55874a');
      if(i%3===0)flower(c,u,v,4,i%2?gold:pearl);
    }
  }
  roads(c,layout,bells);
  for(const [x,y,r] of [[820,760,128],[270,740,59],[960,212,57],[1650,1010,60]]) {
    oval(c,x,y,r,r*.65,'#995d38',ink,4);
    oval(c,x,y,r*.9,r*.58,'#b3c5a1',gold,5);
    ring(c,x,y,r*.8,r*.51,'#337a87',32);
    for(const s of [-1,1]) {
      polygon(c,s>0?'#168dba':'#28cce2',[[x,y-r*.39],[x+r*.36*s,y],[x,y+r*.39]],pearl);
    }
  }
  c.restore();
}

const teal='#167e90',deep='#154962',porcelain='#f8edd4';
function ceramic(c,x,y,r,h,cap) {
  rect(c,x-r-2,y-h,r*2+4,h,ink);
  rect(c,x-r,y-h,r*2,h,glass(c,x-r,0,r*2,0,[deep,teal,'#68bfbd',porcelain,'#5c9b9e',deep]));
  oval(c,x,y,r,6,teal,ink);
  for(const p of [y-12,y-h+5]) {
    oval(c,x,p,r+3,r*.24,deep,ink,3);oval(c,x,p-4,r+3,r*.23,porcelain,deep,2);
  }
  oval(c,x,y-h,r,r*.18,cap,deep,3);
}
function schoolWing(c,r,y) {
  polygon(c,deep,[[-r,y+7],[-r*.87,y-52],[-r*.62,y-82],[r*.67,y-82],[r*.9,y-56],[r,y+7]]);
  const pane=glass(c,0,y-76,0,66,['#0f4868','#178094','#8ddfd4']);
  for(let j=0;j<7;j++) {
    const dx=(2*r-29)/7;
    const x=-r+14+j*dx;
    const u=x*.82;
    polygon(c,pane,[[u,y-69],[u+dx*.75,y-69],[x+dx-3,y-9],[x,y-9]],teal,2);
    pathInk(c,'#eefffc9d',[[u+4,y-64],[x+4,y-12]],3);
    rect(c,x,y-19,dx-3,3,porcelain);
  }
  pathInk(c,porcelain,[[-r+4,y],[-r*.82,y-61],[-r*.62,y-77],[r*.67,y-77],[r*.83,y-61],[r-4,y]],8);
  panel(c,-r,y-8,r*2,12,teal,porcelain,ink);
}
function orbitalHall(c,r) {
  steps(c,0,0,r,4,'#86b4a7',porcelain,deep);
  schoolWing(c,r-9,-33);
  for(const s of [-1,1]) {
    const rail=[[r*s,-51],[r*.92*s,-136],[r*.48*s,-193],[r*.35*s,-229]];
    pathInk(c,ink,rail,16);pathInk(c,teal,rail,12);pathInk(c,porcelain,rail,5);
    lamp(c,r*.35*s,-231,6,gold);
  }
  ceramic(c,0,-34,29,157,gold);
  for(const [y,radius] of [[-188,r*.64],[-136,r*.9]]) {
    oval(c,0,y+6,radius,29,deep,ink,4);
    oval(c,0,y,radius,28,porcelain,teal,2);
    oval(c,0,y,radius-7,22,'#1c9cae',gold);
    for(let i=0;i<22;i++) {
      const t=i*tau/22;
      const x=Math.cos(t)*(radius-13),v=y+Math.sin(t)*18;
      rect(c,x,v,5,4,i%2?lime:pearl);
    }
  }
  const shade=glass(c,-40,-207,60,55,['#b7fff8','#20cfda','#005780',deep]);
  oval(c,0,-159,57,59,shade,ink,4);
  ring(c,0,-159,53,55,pearl,32);
  for(let j=0;j<6;j++) {
    const a=j*tau/6;
    const x=30*Math.cos(a),y=30*Math.sin(a)-159;
    oval(c,x,y,10,10,j%2?gold:pearl);
    pathInk(c,pearl,[[0,-159],[x,y]],4);
  }
  jewel(c,0,-159,16,lime,deep);
  oval(c,-22,-194,12,6,'#ffffffaa');
  for(const s of [-1,1]) {
    const x=s*25;
    panel(c,x-23,-96,46,67,'#136c89',porcelain,deep,4);
    rect(c,x-14,-83,28,39,glass(c,x,-86,0,39,['#ffb847','#ffeeb3']));
    rect(c,x-3,-87,5,53,teal);
  }
  panel(c,-65,-43,130,13,deep,gold,teal);
}
function basin(c,r) {
  const g=glass(c,-r,-100,r*2,0,[deep,teal,'#d7f6ec','#5ab9bc',deep]);
  oval(c,0,-23,r,28,g,ink,4);
  oval(c,0,-33,r,26,'#2baecb',porcelain,7);
  for(let j=0;j<3;j++)oval(c,0,-38,r*(.75-j*.18),13-j*3,null,'#c6fbff',2);
  ceramic(c,0,-43,22,112,lime);
  for(const y of [-96,-153]) {
    const w=y===-96?r*.74:r*.52;
    oval(c,0,y,w,16,g,deep,4);oval(c,0,y-8,w,13,teal,porcelain,3);
    for(const j of [-3,-2,-1,1,2,3]) {
      const x=j*w*.28;
      pathInk(c,'#70edffad',[[x,y-2],[x*1.12,y+18],[x*1.27,y+52]],5);
      rect(c,x*1.16,y+16,2,26,pearl);
    }
  }
  oval(c,0,-181,22,22,teal,gold,3);jewel(c,0,-181,12,blue);
}
function shrub(c,x,y,r,seed,colors,flowers) {
  const rnd=noise(seed);
  for(let j=0;j<27;j++) {
    const a=j*tau/10,k=rnd()*.82;
    const u=x+r*k*Math.cos(a),v=y+r*k*Math.sin(a)*.67;
    for(let h=0;h<3;h++)oval(c,u-h*2,v-h*4,r*(.37-.067*h),r*(.32-.065*h),colors[h]);
    if(flowers && j%3===0)flower(c,u-4,v-8,r*.16,j%2?flowers:pearl);
  }
}
function campusProp(c,b) {
  const r=b.w/2;
  switch(b.id){
    case 'atrium':orbitalHall(c,r);break;
    case 'pool':basin(c,r);break;
    case 'school':
      steps(c,0,0,r,3,'#4e8d92',pearl,deep);
      schoolWing(c,r-17,-94);schoolWing(c,r,-26);
      panel(c,-33,-104,66,79,'#d3753b',gold,'#763b39',4);
      for(const s of [-1,1]) {
        rect(c,14*s-9,-94,18,37,porcelain);
        ceramic(c,77*s,-21,8,113,gold);
      }
      rect(c,-2,-99,4,73,deep);break;
    case 'library':case 'lift':
      ceramic(c,0,-11,r-5,b.id==='lift'?78:163,teal);
      for(let j=0;j<(b.id==='library'?5:2);j++) {
        const y=-29-j*31;
        panel(c,-r*.7,y-17,r*1.4,22,deep,porcelain,teal);
        for(let k=-2;k<=2;k++)rect(c,k*r*.24-3,y-12,7,10,j%2?lime:gold);
      }
      break;
    case 'prefect':case 'guides':case 'direction': {
      const sign=b.id==='prefect'?-1:1;
      ceramic(c,0,-6,9,83,blue);
      for(const j of [0,1]) {
        c.save();c.scale(sign*(j?1:-1),1);c.translate(0,-95+j*32);
        polygon(c,j?teal:'#ef933e',[[-r,0],[-r,-27],[r-9,-27],[r+4,-13],[r-9,0]]);
        pathInk(c,pearl,[[-6,-22],[5,-14],[-6,-6]],4);c.restore();
      }
      break;
    }
    case 'lounge':
      schoolWing(c,r,-12);oval(c,0,-70,r-3,13,porcelain,deep,4);
      oval(c,0,-74,r*.67,8,teal);break;
    case 'hedge':case 'rose':case 'bamboo':
      ceramic(c,0,-6,r-4,38,teal);
      shrub(c,0,-61,r,b.x,['#0e4546','#2a8163','#90c658'],b.id==='rose'?berry:gold);
      break;
    case 'pass':
      if(!b.opened)for(const y of [-14,-35,-56])panel(c,-46,y,92,11,teal,lime,deep);
      for(const s of [-1,1]) {
        ceramic(c,45*s,-4,9,66,teal);lamp(c,45*s,-77,6,b.opened?lime:'#ff884b');
      }
      break;
  }
}

const alloy='#515777',steel='#aebccd',rust='#c64a29',ember='#ff6c36';
function stripes(c,x,y,w) {
  rect(c,x,y,w,12,ink);
  for(let k=4;k<w-7;k+=13)pathInk(c,'#fdb44b',[[x+k,y+11],[x+k+6,y+1]],6);
}
function girder(c,x,y,w,h,tint) {
  panel(c,x-w/2,y-h,w,h,alloy,steel,ink,4);
  rect(c,x-w*.31,y-h+5,w*.62,h-10,ink);
  const a=w*.29,n=Math.floor(h/27);
  for(let j=0;j<n;j++){
    const u=j%2?a:-a;
    pathInk(c,steel,[[x+u,y-8-j*26],[x-u,y-33-j*26]],6);
    rect(c,x+u-2,y-13-j*26,5,5,tint);
  }
  stripes(c,x-w*.5,y-20,w);lamp(c,x,y-h-5,6,tint);
}
function wheel(c,x,y,r,tint) {
  oval(c,x,y,r,r,ink,alloy,5);
  ring(c,x,y,r*.76,r*.76,tint,16);
  oval(c,x,y,r*.29,r*.29,steel,ink,4);
}
function carriage(c,r,cab) {
  const offset=cab?68:11;
  const lo=-r+8,hi=r-offset;
  for(let j=0;j<4;j++) {
    const x=lo+35+j*(hi-lo-63)/3;
    panel(c,x-31,-49,62,29,alloy,steel,ink);
    for(const s of [-1,1])wheel(c,x+14*s,-21,14,'#738eae');
  }
  const body=glass(c,0,-169,0,131,[steel,'#8188a2','#393e63','#797e94','#2b2941']);
  const roof=[[lo-4,-46],[lo-4,-135],[lo+18,-165],[hi-38,-165],[hi,-137],[r-4,-65],[r-23,-41]];
  polygon(c,body,roof,ink,8);
  pathInk(c,steel,roof.slice(1,5),4);
  for(let j=0;j<15;j++)rect(c,lo+40+j*15,-164,9,13,'#485675');
  panel(c,lo+6,-134,hi-lo-16,56,'#141634','#0a1a39',alloy);
  const n=cab?6:9,w=(hi-lo-28)/n;
  for(let j=0;j<n;j++) {
    const x=lo+11+j*w;
    const pane=[[x,-89],[x+5,-126],[x+w-5,-126],[x+w-7,-89]];
    polygon(c,glass(c,0,-128,0,43,['#175f95',j%3?'#7ee2fc':'#eebb58','#2a4275']),pane);
    pathInk(c,'#e1fcff85',[[x+7,-91],[x+w-13,-123]],4);
    rect(c,x,-86,w-5,4,blue);
  }
  rect(c,lo,-76,hi-lo,17,rust);rect(c,lo,-77,hi-lo,4,ember);
  rect(c,lo+4,-54,hi-lo-10,2,steel);
  for(let i=0;i<5;i++) {
    const x=lo+12+i*(hi-lo-35)/4;
    rect(c,x,-70,12,5,gold);
  }
  if(cab) {
    const canopy=[[hi-17,-139],[hi+13,-132],[r-8,-74],[hi+22,-81],[hi-11,-104]];
    polygon(c,'#092546',canopy,ink,5);
    pathInk(c,blue,[[hi-7,-135],[hi+8,-130],[r-13,-77]],4);
    pathInk(c,rust,[[hi,-68],[r-13,-57]],14);
    lamp(c,r-22,-67,7,gold);lamp(c,r-40,-68,5,gold);
    polygon(c,alloy,[[-83,-166],[-59,-193],[12,-193],[53,-166]]);
    for(let i=0;i<4;i++)rect(c,-47+i*16,-186,10,16,ink);
    pathInk(c,steel,[[-40,-192],[-19,-223],[57,-223]],5);lamp(c,57,-223,5,ember);
  } else {
    for(const x of [-111,100]) {
      panel(c,x-23,-143,46,101,alloy,steel,ink,3);
      rect(c,x-16,-135,32,63,ink);rect(c,x-14,-133,28,44,blue);
      rect(c,x-2,-143,5,98,ink);stripes(c,x-19,-60,39);
    }
    for(const j of [-2,-1,0,1,2])panel(c,j*53-22,-178,44,12,alloy,steel);
    lamp(c,lo+6,-64,6,ember);
  }
}
function reactor(c,r,h,tint) {
  steps(c,0,-2,r,3,alloy,steel,ink);
  for(const s of [-1,1]) {
    const side=[[s*(r-8),-17],[s*(r-12),-h*.82],[s*18,-h],[s*5,-h-21]];
    pathInk(c,ink,side,23);pathInk(c,alloy,side,17);pathInk(c,tint,side,4);
  }
  const y=-h*.54;
  const gem=[[0,y-54],[r*.63,y-3],[0,y+48],[-r*.63,y-3]];
  polygon(c,'#463976',gem);
  polygon(c,tint,[gem[0],gem[3],[3,y+19]],steel,2);
  polygon(c,pearl,[gem[0],[r*.4,y-8],[2,y-3]],tint,1);
  glow(c,0,y,83,tint+'57');
  ring(c,0,y,r*.92,r*.92,steel,24);
}
function viaductProp(c,b) {
  const r=b.w/2;
  switch(b.id){
    case 'cab':case 'car':carriage(c,r,b.id==='cab');break;
    case 'pylon':case 'cradle':case 'truss':case 'tether': {
      const h=b.id==='tether'?233:b.id==='pylon'?192:123;
      girder(c,0,-3,r*1.27,h,ember);
      panel(c,-r,-h+6,b.w,19,alloy,steel,ink);
      for(const s of [-1,1])lamp(c,s*r*.68,-h+14,4,b.id==='tether'?blue:ember);
      break;
    }
    case 'engine':reactor(c,r,155,'#ab83ff');break;
    case 'coil':reactor(c,r,109,blue);break;
    case 'spindle':case 'generator':
      girder(c,0,-9,44,95,blue);
      panel(c,-r,-84,2*r,61,alloy,steel,ink);wheel(c,0,-54,r*.73,ember);
      stripes(c,-r,-15,2*r);break;
    case 'relay':
      panel(c,-r,-99,2*r,95,alloy,steel,ink,4);
      panel(c,-r+6,-87,2*r-12,54,ink,steel);
      for(let j=-3;j<=3;j++) {
        const h=21+14*Math.sin(j+2);
        rect(c,j*15-4,-41-h,8,h,j%3?blue:ember);
      }
      stripes(c,-r+7,-24,r*2-14);lamp(c,0,-106,6,ember);break;
    case 'pass':
      if(!b.opened) {
        for(const y of [-26,-56]) {
          panel(c,-44,y,88,17,rust,steel,ink);stripes(c,-43,y+4,86);
        }
      }
      for(const s of [-1,1])girder(c,s*43,-4,18,79,b.opened?lime:ember);
      break;
  }
}

const slate='#373756',moon='#b9daef',black='#0c1123';
function decoTower(c,x,y,r,h,light,offset) {
  const rand=noise(offset);
  const facade=glass(c,x-r,0,r*2,0,['#19203c','#4f5c80','#262d49','#4c4766','#191a30']);
  const cap=round(r*.42);
  // Successive setbacks put the illuminated fins above the parapet.
  polygon(c,facade,[[x-r,y],[x-r,y-h+cap],[x-r*.66,y-h+cap],
    [x-r*.66,y-h+cap*.39],[x-r*.39,y-h+cap*.39],[x-r*.39,y-h],[x+r*.39,y-h],
    [x+r*.39,y-h+cap*.39],[x+r*.66,y-h+cap*.39],[x+r*.66,y-h+cap],[x+r,y-h+cap],[x+r,y]],black,6);
  const n=Math.max(2,Math.floor(r/9));
  for(let i=-n;i<=n;i++) {
    const u=x+i*r*.84/n;
    const top=y-h+cap*(Math.abs(i)>.75*n?1.31:Math.abs(i)>.4*n?.62:.18);
    rect(c,u-3,top,7,y-top,black);
    rect(c,u-3,top,1,y-top,'#63729b');
    for(let v=top+4;v<y-11;v+=13)rect(c,u-2,v,4,8,rand()<.4?light:'#29375a');
  }
  for(const s of [-1,1]) {
    const u=x+s*r*.7;
    rect(c,u-3,y-h+cap-11,6,h-cap+11,'#727493');
    rect(c,u-1,y-h+cap,2,h-cap,light);
    rect(c,x+s*r-4,y-h+cap,4,h-cap,'#515979');
  }
  rect(c,x-1,y-h-23,2,31,moon);lamp(c,x,y-h-24,3,light);
}
function wallArch(c,r,h,tint) {
  for(const s of [-1,1]) {
    const x=(r-18)*s;
    const side=[[x,-7],[x,-h*.66],[x*.5,-h*.87],[0,-h]];
    pathInk(c,black,side,36);pathInk(c,slate,side,30);
    pathInk(c,moon,side,6);pathInk(c,tint,side,2);
    panel(c,x-15,-43,32,36,slate,moon,ink);
    lamp(c,x,-h*.67,6,tint);
    for(let i=0;i<4;i++)rect(c,x-9,-48-i*14,18,4,black);
  }
  jewel(c,0,-h,15,tint,black);
}
function citadel(c,r) {
  for(const s of [-1,1]) {
    decoTower(c,82*s,-43,34,170,moon,s+3);
    decoTower(c,46*s,-46,31,206,gold,s+99);
  }
  decoTower(c,0,-38,42,242,gold,37);
  for(const s of [-1,1]) {
    polygon(c,'#22233c',[[s*6,-250],[s*36,-286],[s*28,-221],[s*7,-187]],moon,3);
    pathInk(c,gold,[[s*8,-250],[s*24,-271],[s*17,-233]],3);
  }
  steps(c,0,0,r,6,'#4e5476',moon,black);
  panel(c,-92,-123,184,80,'#3b3e62',gold,black,4);
  for(let j=-4;j<=4;j++) {
    panel(c,j*20-7,-114,14,66,'#151931',moon,black);
    rect(c,j*20-2,-109,4,54,j%2?'#d8964a':'#ffeeb1');
  }
  wallArch(c,73,177,gold);
  panel(c,-24,-108,48,68,black,gold,ink);
  for(const s of [-1,1]) {
    rect(c,s*11-6,-99,12,57,gold);
    rect(c,s*11-3,-94,6,52,slate);
  }
  ring(c,0,-138,23,23,gold,16);
  jewel(c,0,-138,13,blue);
}
function lightPost(c,x,r,h,tint) {
  steps(c,x,0,r,2,slate,moon,black);
  panel(c,x-11,-h,22,h-15,slate,moon,black,3);
  polygon(c,slate,[[x-17,-h-12],[x-11,-h-44],[x,-h-60],[x+11,-h-44],[x+17,-h-12],[x,-h+2]],ink,6);
  jewel(c,x,-h-25,13,tint);
  rect(c,x-2,-h,4,h-23,tint);
  glow(c,x,-h-24,41,tint+'86');
}
function plazaProp(c,b) {
  const r=b.w/2;
  switch(b.id){
    case 'crown':citadel(c,r);break;
    case 'east':case 'west':
      decoTower(c,0,-23,r-8,b.id==='east'?211:182,b.id==='west'?moon:gold,b.x);
      for(const s of [-1,1])decoTower(c,49*s,-18,23,108,moon,b.x+s);
      steps(c,0,0,r,3,slate,moon,black);
      panel(c,-21,-68,42,46,ink,gold,black);
      for(const x of [-10,3])rect(c,x,-59,7,33,gold);
      break;
    case 'annex':
      for(let j=-1;j<=1;j++)decoTower(c,j*65,-29,36,j===0?162:111,moon,b.x+j);
      steps(c,0,0,r,4,slate,moon,black);
      wallArch(c,53,102,blue);
      break;
    case 'arch':
      wallArch(c,r,162,blue);
      for(let i=0;i<7;i++) {
        const d=43-i*5;
        rect(c,-d,-26-i*14,d*2,2,'#83d8ff88');
      }
      glow(c,0,-76,75,'#3577fb4d');break;
    case 'oculus':
      lightPost(c,0,r,55,blue);ring(c,0,-80,47,47,gold,24);break;
    case 'column':case 'riot':
      lightPost(c,0,r,86,b.id==='riot'?gold:blue);break;
    case 'lobby':
      steps(c,0,0,r,3,slate,moon,ink);
      panel(c,-r+6,-79,b.w-12,59,'#181933',moon,ink);
      for(let j=-3;j<=3;j++)rect(c,j*14-4,-67,8,38,j%2?gold:moon);
      panel(c,-r,-88,b.w,16,slate,gold,ink);
      break;
    case 'rubble': {
      const rnd=noise(102);
      for(let i=0;i<6;i++)pathInk(c,ink,[[-124+i*49,-13],[-112+i*46,-63-rnd()*53]],6);
      for(let i=0;i<55;i++){
        c.save();c.translate(rnd()*(b.w-43)-r+18,-22-rnd()*55);
        c.rotate(rnd()-.5);
        panel(c,-18,-9,36,18,i%3?slate:'#656476','#8c8f9f',black);c.restore();
      }
      for(const s of [-1,1])lamp(c,134*s,-30,6,ember);
      break;
    }
    case 'pass':
      if(!b.opened) {
        for(const s of [-1,1])pathInk(c,gold,[[s*44,-8],[-44*s,-61]],6);
        jewel(c,0,-34,19,moon);
      }
      for(const s of [-1,1])lightPost(c,s*46,12,51,b.opened?blue:gold);
      break;
  }
}

const bronze='#b56633',roseRed='#ee3553',leaf='#96b754';
function roseHead(c,x,y,r) {
  const tones=['#5c1741','#962141','#e22d52','#ff6370','#bc2846'];
  for(let i=0;i<5;i++) {
    const radius=r*(.86-i*.145);
    for(let j=0;j<5;j++) {
      const t=j*tau/5+i*.45;
      const u=x+Math.sin(t)*radius*.55,v=y+Math.cos(t)*radius*.52;
      oval(c,u,v,radius*.61,radius*.56,tones[i]);
    }
    pathInk(c,'#ffb785',[[x-radius*.74,y-radius*.29],[x-radius*.5,y-radius*.8],[x-radius*.13,y-radius*.88]],Math.max(1,r*.057));
  }
  rect(c,x-2,y-2,4,4,gold);
}
function gear(c,x,y,r,spin) {
  c.save();c.translate(x,y);c.rotate(spin);
  for(let i=0;i<20;i++) {
    panel(c,-r*.09,-r,r*.18,r*.21,bronze,gold,ink);
    if(i%2===0) {
      rect(c,-r*.064,-r*.79,r*.128,r*.75,ink);
      rect(c,-r*.045,-r*.79,r*.086,r*.75,bronze);
      rect(c,-r*.045,-r*.79,r*.03,r*.75,gold);
    }
    c.rotate(tau/20);
  }
  oval(c,0,0,r*.78,r*.78,null,ink,r*.21);
  oval(c,0,0,r*.78,r*.78,null,bronze,r*.14);
  oval(c,0,0,r*.835,r*.835,null,gold,3);
  oval(c,0,0,r*.7,r*.7,null,gold,1);
  oval(c,0,0,r*.35,r*.35,berry,gold,4);
  jewel(c,0,0,r*.17,pearl);c.restore();
}
function roseBed(c,x,y,r,seed) {
  const random=noise(seed);
  panel(c,x-r,y-24,2*r,23,'#b66944',gold,'#683440');
  for(let i=0;i<2*r-26;i+=25)rect(c,x-r+i+5,y-17,16,11,'#974534');
  for(let u=-r+14;u<=r-7;u+=26) {
    oval(c,x+u,y-34,20,19,'#1d5351');
    oval(c,x+u-8,y-42,14,12,'#489459');
    oval(c,x+u+7,y-42,11,8,leaf);
    roseHead(c,x+u,y-39+random()*11,9+random()*6);
  }
}
function ivorySpire(c,x,y,r,h) {
  const wall=glass(c,x-r,0,r*2,0,['#734147','#d59f65',pearl,'#ffe584','#aa674c']);
  panel(c,x-r,y-h,r*2,h,wall,gold,'#59283c',3);
  for(let j=-1;j<=1;j++){
    const u=x+j*r*.55;
    const slit=[[u-4,y-h+36],[u,y-h+26],[u+4,y-h+36],[u+4,y-h+69],[u-4,y-h+69]];
    polygon(c,'#21435b',slit);
    rect(c,u-1,y-h+34,2,31,gold);
  }
  panel(c,x-r-5,y-h+7,r*2+10,13,bronze,pearl,'#673137');
  const peak=y-h-r*1.78;
  polygon(c,'#711c40',[[x-r-9,y-h+6],[x,peak],[x+r+9,y-h+6]],ink,6);
  polygon(c,roseRed,[[x-r,y-h+4],[x,peak+3],[x+5,y-h+4]],berry,2);
  for(let j=0;j<4;j++) {
    const w=r*(j+1)*.27;
    rect(c,x-w,peak+(j+1)*r*.43,w*2,2,gold);
  }
  jewel(c,x,peak-7,7,gold);
}
function glasshouse(c,r) {
  const canopy=glass(c,-95,-155,168,0,['#226864','#8bdfb9','#d3ffe2','#54a897','#24637d']);
  for(const s of [-1,1])ivorySpire(c,s*95,-21,23,138);
  c.save();c.beginPath();c.rect(-r,-258,2*r,227);c.clip();
  oval(c,0,-98,91,113,canopy,ink,6);
  for(const k of [.31,.65,.91])oval(c,0,-98,91*k,113,null,'#755134',5);
  for(const k of [.31,.65,.91])oval(c,0,-98,91*k+2,112,null,gold,2);
  for(let j=0;j<4;j++){
    const y=-185+j*29;
    const w=91*Math.sqrt(1-((y+98)/113)**2);
    rect(c,-w,y,w*2,6,'#80402a');rect(c,-w,y,w*2,2,gold);
  }
  c.restore();
  steps(c,0,0,r,4,'#b3694b',gold,'#4e2941');
  gear(c,0,-177,59,.18);
  roseHead(c,0,-177,27);
  panel(c,-94,-113,188,85,'#215054',gold,ink,4);
  for(let i=-4;i<=4;i++) {
    const x=i*20;
    polygon(c,'#359f88',[[x-7,-39],[x-7,-88],[x,-104],[x+7,-88],[x+7,-39]],gold,3);
    rect(c,x-3,-90,3,44,'#c7ffbe');
  }
  for(const s of [-1,1])roseBed(c,s*77,-13,48,s);
  polygon(c,'#27203f',[[-28,-28],[-28,-73],[0,-110],[28,-73],[28,-28]],gold,6);
  pathInk(c,gold,[[0,-28],[0,-93]],3);
  roseHead(c,0,-64,15);
}
function gardenProp(c,b) {
  const r=b.w/2;
  switch(b.id){
    case 'glass':glasshouse(c,r);break;
    case 'kinetic':
      gear(c,0,-101,91,.18);gear(c,-48,-48,32,1.08);gear(c,61,-45,36,.87);
      roseHead(c,0,-101,39);roseBed(c,0,-1,r,77);break;
    case 'rose':
      oval(c,0,-21,r,26,'#90453c',ink,4);oval(c,0,-28,r-2,20,teal,gold,4);
      for(const s of [-1,1]) {
        const spray=[[0,-116],[s*19,-146],[s*39,-155],[s*59,-138],[s*78,-34]];
        pathInk(c,'#359a9c',spray,8);pathInk(c,'#afffe9',spray,4);
        oval(c,s*75,-28,18,6,null,pearl);
        polygon(c,'#306849',[[0,-32],[s*56,-99],[s*46,-51]],gold,3);
      }
      panel(c,-6,-99,12,74,'#346445',leaf);
      roseHead(c,0,-113,42);
      break;
    case 'ivory':
      ivorySpire(c,0,-27,39,156);
      for(const s of [-1,1])ivorySpire(c,s*66,-17,27,118);
      roseBed(c,0,0,r,11);break;
    case 'lilac':case 'mint':case 'peach': {
      const colors=b.id==='lilac'?['#54284e','#915385','#de7bad']:['#20533d','#6b9d51','#bdc951'];
      const petals=b.id==='peach'?'#ff8b67':'#ffbeec';
      for(const s of [-1,1])pathInk(c,'#633445',[[0,-12],[4,-72],[s*31,-120]],16);
      shrub(c,0,-127,r,b.x,colors,petals);
      roseBed(c,0,-2,r,b.x);break;
    }
    case 'beds':roseBed(c,0,-42,r-17,68);roseBed(c,0,-1,r,32);break;
    case 'bell':
      ivorySpire(c,0,-2,25,83);gear(c,0,-46,35,.23);break;
    case 'western':case 'eastern':
      panel(c,-10,-112,20,108,bronze,pearl,'#603041');
      gear(c,0,-83,r,.31);roseHead(c,0,-83,15);
      roseBed(c,0,0,r,3);break;
    case 'pass':
      if(!b.opened) {
        for(let i=-4;i<=4;i++) {
          const y=-49-18*Math.cos(i*.38);
          rect(c,i*10-2,y,4,-y-5,ink);
          jewel(c,i*10,y,4,gold);
        }
        gear(c,0,-36,25,.4);
      }
      for(const s of [-1,1]) {
        panel(c,45*s-5,-68,10,64,bronze,gold);
        roseHead(c,45*s,-72,12);
        lamp(c,45*s,-51,4,b.opened?lime:roseRed);
      }
      break;
  }
}

const rock='#524258',scar='#ff4b37',ash='#947b85';
function masonry(c,x,y,w,h,seed) {
  const rand=noise(seed);
  const colors=['#463648','#45394c','#5a4855','#665160'];
  rect(c,x-3,y-3,w+6,h+6,'#160e22');
  for(let j=0;j<h;j+=13) {
    for(let i=j%2?-13:0;i<w;i+=27) {
      const px=x+Math.max(i,0),ww=Math.min(x+w-px,25+Math.min(i,0));
      const hh=Math.min(h-j,11);
      if(ww<1)continue;
      rect(c,px,y+j,ww,hh,colors[Math.floor(rand()*colors.length)]);
      rect(c,px,y+j,ww,2,'#ac828177');
      if(ww>10 && rand()>.7)rect(c,px+5,y+j+5,4,2,'#190e2590');
    }
  }
}
function torch(c,x,y,r) {
  glow(c,x,y-r,r*7,'#ff432487');
  polygon(c,'#733444',[[x-r,y],[x+r,y],[x+r*2,y-r],[x-r*2,y-r]]);
  rect(c,x-2*r,y-r*1.3,4*r,4,bronze);
  const fire=[[x-r*1.4,y-r],[x-r*2,y-3*r],[x-r*.6,y-r*2.7],[x-r,y-6*r],
    [x+r*.7,y-r*3],[x+r*2,y-r*4],[x+r*1.24,y-r]];
  pathInk(c,scar,fire);
  pathInk(c,gold,[[x-r,y-r],[x,y-r*3.6],[x+r,y-r]]);
  rect(c,x-2,y-r*2,4,r,pearl);
}
function lancet(c,x,y,w,h,tint) {
  const hole=[[x-w,y],[x-w,y-h+16],[x,y-h],[x+w,y-h+16],[x+w,y]];
  polygon(c,tint,hole,ink,6);
  rect(c,x-2,y-h+4,4,h-4,ink);rect(c,x-w,y-h+22,w*2,4,ink);
  rect(c,x-w-4,y,2*w+8,5,ash);
}
function battlements(c,x,y,w,n) {
  const step=w/n;
  for(let i=0;i<n;i++) {
    const u=x+i*step;
    panel(c,u,y-20,step*.62,23,rock,ash,ink);
    rect(c,u+3,y-11,6,5,'#252441');
  }
  panel(c,x-5,y,w+10,12,rock,ash,ink);
}
function guardTower(c,x,y,r,h,roof) {
  masonry(c,x-r,y-h,r*2,h,round(x+r));
  if(roof){
    const high=y-h-r*1.87;
    polygon(c,'#58213a',[[x-r-9,y-h+19],[x,high],[x+r+9,y-h+19]],ink,7);
    polygon(c,'#95263e',[[x-r-5,y-h+12],[x,high+5],[x-3,y-h+13]],ink,2);
    for(let j=0;j<6;j++) {
      const a=(r+6)*(j+1)/6;
      rect(c,x-a,high+(j+1)*r*.34,2*a,3,'#29132d');
    }
    rect(c,x-2,high-26,4,35,ink);
    pathInk(c,'#a62b32',[[x,high-25],[x+47,high-33],[x+39,high-24],[x+46,high-19],[x,high-11]]);
  }
  battlements(c,x-r-5,y-h+17,r*2+10,r>25?4:3);
  for(const s of [-1,1]) {
    lancet(c,x+s*r*.47,y-h*.33,round(r*.16),round(h*.42),'#f7622e');
    rect(c,x+s*(r-5)-3,y-h+29,6,h-30,'#2c1e39');
  }
  panel(c,x-r-6,y-15,2*r+12,14,rock,ash,ink);
}
function spikes(c,r,y,n) {
  for(let j=0;j<=n;j++) {
    const x=(j/n*2-1)*r,h=j%2?37:61;
    polygon(c,'#71404e',[[x-7,y],[x,y-h],[x+7,y]]);
    pathInk(c,'#daa398',[[x-6,y-2],[x,y-h+6]],2);
  }
  panel(c,-r-6,y,r*2+12,13,rock,ash,ink);
}
function throne(c,r) {
  steps(c,0,0,r,4,rock,ash,ink);
  for(const s of [-1,1])guardTower(c,s*88,-31,22,146,true);
  masonry(c,-71,-177,142,147,457);
  spikes(c,65,-180,8);
  const arch=[[-58,-27],[-58,-103],[-45,-133],[0,-171],[45,-133],[58,-103],[58,-27]];
  pathInk(c,ink,arch,18);pathInk(c,ash,arch,11);pathInk(c,'#ae493d',arch,5);
  pathInk(c,black,arch);
  for(let i=-4;i<=4;i++) {
    const y=-161+Math.abs(i)*11;
    const h=57-5*Math.abs(i);
    polygon(c,'#524057',[[i*11-3,y],[i*11+3,y],[i*11,y+h]],'#27172e',4);
  }
  glow(c,0,-80,68,'#f019427b');
  spikes(c,27,-75,6);
  panel(c,-27,-83,54,49,'#641731',bronze,ink);
  panel(c,-20,-54,40,9,berry,gold,ink);
  for(const s of [-1,1]) {
    panel(c,25*s-6,-65,12,33,bronze,ash,ink);
    torch(c,53*s,-48,8);
    for(let i=0;i<6;i++)oval(c,s*(38+9*i),-174-i*2-i*i,6,8,null,bronze,3);
  }
  jewel(c,0,-161,15,scar,ink);glow(c,0,-161,43,'#ff3e3582');
  rect(c,-19,-34,38,34,'#7d1634');rect(c,-17,-32,2,32,bronze);rect(c,15,-32,2,32,bronze);
}
function scaffold(c,r) {
  panel(c,-r,-18,r*2,17,'#6c3e3f',bronze,ink);
  for(const s of [-1,1])panel(c,s*(r-10)-6,-159,12,145,'#623339',bronze,ink);
  panel(c,-r,-168,r*2,16,'#60313e',bronze,ink);
  for(let i=0;i<5;i++)oval(c,0,-151+i*9,4,7,null,'#a78e86',2);
  const a=r*.47;
  for(const y of [-111,-41])oval(c,0,y,a,8,'#24192e',ash,3);
  for(let i=0;i<7;i++) {
    const x=(i/3-1)*a;
    pathInk(c,ink,[[x,-105],[x,-34]],9);pathInk(c,ash,[[x,-105],[x,-34]],3);
  }
  for(const s of [-1,1])torch(c,(r-10)*s,-54,5);
}
function castleProp(c,b) {
  const r=b.w/2;
  switch(b.id){
    case 'throne':throne(c,r);break;
    case 'bastion':
      masonry(c,-r,-128,b.w,113,47);battlements(c,-r,-126,b.w,8);
      guardTower(c,-39,-9,41,185,true);
      for(const x of [18,44,70])lancet(c,x,-32,9,64,'#ff9944');
      panel(c,-r,-20,b.w,19,rock,ash,ink);break;
    case 'spire':guardTower(c,0,-2,r*.76,157,true);break;
    case 'wall':
      masonry(c,-r,-100,b.w,99,67);battlements(c,-r,-109,b.w,10);
      for(let j=-3;j<=3;j++)lancet(c,j*33,-28,8,51,'#170d24');
      pathInk(c,ink,[[-42,-114],[-8,-81],[-26,-47],[-9,-10]],7);
      break;
    case 'forge':
      guardTower(c,45,-8,26,164,false);
      masonry(c,-r,-111,b.w,105,66);
      battlements(c,-r,-112,b.w,6);
      lancet(c,-12,-15,43,86,'#fc5423');
      for(let j=-2;j<=2;j++) {
        rect(c,-15+13*j,-69,5,54,ink);
        torch(c,-12+13*j,-19,4);
      }
      glow(c,-12,-44,73,'#ff4a328c');break;
    case 'cage':scaffold(c,r);break;
    case 'chains':
      masonry(c,-r,-54,b.w,52,45);
      for(const s of [-1,1])panel(c,r*.72*s-6,-105,12,99,rock,ash,ink);
      for(let i=-5;i<=5;i++)oval(c,i*10,-72-i*i,9,6,null,bronze,3);
      break;
    case 'spikes':
      masonry(c,-r,-58,b.w,55,383);
      spikes(c,r-6,-62,12);break;
    case 'shard':
      steps(c,0,0,r,3,rock,ash,ink);
      polygon(c,'#70183d',[[-24,-22],[-37,-63],[11,-151],[32,-64],[17,-27]]);
      polygon(c,scar,[[4,-27],[-22,-61],[9,-134]],berry,2);
      pathInk(c,gold,[[13,-58],[24,-70],[9,-121]],2);glow(c,0,-78,58,'#fc343880');break;
    case 'pass':
      if(!b.opened) {
        for(let i=-4;i<=4;i++)polygon(c,ash,[[i*10-3,-63],[i*10+3,-63],[i*10,-4]]);
        for(const y of [-64,-34])panel(c,-47,y,94,8,rock,ash,ink);
      }
      for(const s of [-1,1]) {
        panel(c,46*s-6,-82,12,79,rock,ash,ink);
        lamp(c,46*s,-79,5,b.opened?lime:scar);
      }
      break;
  }
}

const oak='#7f4131',plaster='#ffdf98',moss='#218785';
function shingles(c,r,y,h,green) {
  const edge=green?'#20575b':'#84313b';
  const face=green?'#29867d':'#bb4437';
  const tip=green?'#7cc5a0':'#f68443';
  const a=[[-r,y],[0,y-h],[r,y]];
  polygon(c,edge,a,ink,7);
  for(let j=0;j<h-9;j+=9) {
    const w=r*(h-j-9)/h;
    for(let i=0;i<2*w;i+=12) {
      const x=-w+i,span=Math.min(10,2*w-i);
      rect(c,x,y-j-9,span,7,face);
      rect(c,x,y-j-9,span,2,tip);
      rect(c,x,y-j-9,2,5,tip);
    }
  }
  pathInk(c,oak,a,6);pathInk(c,plaster,a,2);
  panel(c,-r,y-3,2*r,10,oak,plaster,'#462134');
}
function beam(c,x,y,u,v) {
  pathInk(c,'#472233',[[x,y],[u,v]],10);
  pathInk(c,oak,[[x,y],[u,v]],6);
}
function house(c,r,y,h,n,green) {
  panel(c,-r+4,y-h,r*2-8,h,plaster,pearl,oak,4);
  const step=(2*r-14)/n;
  for(let j=0;j<n;j++){
    const x=-r+7+step*j;
    const t=y-h;
    beam(c,x,y,x,t+2);
    beam(c,x,t+3,x+step,t+h*.39);
    beam(c,x+step,t+3,x,t+h*.39);
    const u=x+step*.5,v=t+h*.4;
    panel(c,u-11,v,23,29,moss,plaster,oak,2);
    rect(c,u-7,v+5,14,20,'#a4eff2');
    rect(c,u-2,v+2,4,26,oak);rect(c,u-9,v+12,18,3,oak);
    panel(c,u-14,v+28,28,5,oak,gold,ink);
  }
  beam(c,r-6,y,r-6,y-h+3);beam(c,-r,y-6,r,y-6);
  beam(c,-r,y-h*.61,r,y-h*.61);
  if(r>60) {
    panel(c,r*.46,y-h-57,16,58,'#995c46',gold,oak);
    panel(c,r*.46-3,y-h-61,22,9,'#b06043',pearl,oak);
  }
  shingles(c,r+5,y-h,Math.min(65,r*.74),green);
}
function bronzeBell(c,x,y,r) {
  c.save();c.translate(x,y);
  const bell=glass(c,-r,0,r*2,0,['#73422a','#dfa03f','#ffee95','#db8927','#9c5030','#f8c962']);
  oval(c,0,2,r*.18,r*.19,bronze,ink);
  const silhouette=[[-r,0],[-r,-6],[-r*.67,-r*.51],[-r*.51,-r*1.21],[-r*.23,-r*1.56],
    [0,-r*1.67],[r*.23,-r*1.56],[r*.51,-r*1.21],[r*.67,-r*.51],[r,-6],[r,0]];
  polygon(c,bell,silhouette,ink,7);
  rect(c,-r,-7,r*2,4,gold);
  rect(c,-r*.6,-r*.51,r*1.2,3,'#793829');
  rect(c,-r*.48,-r*1.16,r*.96,3,pearl);
  jewel(c,0,-r*.84,r*.19,moss);c.restore();
}
function bellTower(c,r) {
  steps(c,0,0,r,3,oak,plaster,ink);
  panel(c,-r+14,-183,r*2-28,161,'#55302e',plaster,oak);
  for(const s of [-1,1]) {
    const x=s*(r-18);
    panel(c,x-6,-185,12,164,oak,plaster,ink);
    beam(c,x,-143,0,-177);
  }
  panel(c,-r,-90,r*2,19,oak,plaster,ink);
  rect(c,-3,-168,6,40,ink);
  bronzeBell(c,0,-98,36);
  panel(c,-r+2,-192,2*r-4,38,plaster,pearl,oak);
  for(let j=-3;j<=3;j++)jewel(c,14*j,-173,5,moss);
  shingles(c,r+4,-194,73,true);
  rect(c,-2,-296,5,32,oak);
  pathInk(c,'#e53a3e',[[0,-296],[43,-289],[28,-283],[38,-274],[0,-278]]);
  oval(c,0,-47,27,27,pearl,gold,3);
  ring(c,0,-47,23,23,oak,12);
  pathInk(c,ink,[[0,-64],[0,-47],[11,-42]],4);
}
function awning(c,r,y,tint) {
  const dx=2*r/8;
  for(let i=0;i<8;i++){
    const x=-r+i*dx,col=i%2?tint:pearl;
    polygon(c,col,[[x,y],[(x+dx),y],[(x+dx)*.8,y-35],[x*.8,y-35]],oak,2);
    oval(c,x+dx*.5,y+4,dx*.5,9,col);
    rect(c,x,y,dx,3,'#ffecaf84');
  }
  panel(c,-r*.86,y-39,r*1.72,7,oak,gold,ink,1);
}
function stall(c,r,tint,stock) {
  for(const s of [-1,1])panel(c,s*(r-13)-5,-102,10,95,oak,gold,ink);
  panel(c,-r,-39,r*2,35,'#9b5032',plaster,ink);
  for(let j=0;j<7;j++)rect(c,-r+7+j*r*.265,-33,r*.195,25,'#703332');
  awning(c,r,-80,tint);
  for(let j=-3;j<=3;j++){
    const x=j*r*.25;
    if(stock==='cloth'){
      panel(c,x-9,-67,17,29,[moss,berry,gold,'#745292'][(j+3)%4],plaster,oak,2);
      rect(c,x-6,-46,11,3,pearl);
    } else if(stock==='fruit'){
      for(const s of [-1,1])oval(c,x+4*s,-44,7,7,j%2?'#ce2441':'#9faf2f',ink,1);
      oval(c,x,-54,7,7,'#f8ac3f',ink,1);
      rect(c,x,-62,5,3,'#438541');
    } else {
      oval(c,x,-46,8,17,'#e79732',oak);
      for(let k=0;k<3;k++)rect(c,x-4,-59+k*6,7,3,pearl);
    }
  }
}
function squareProp(c,b) {
  const r=b.w/2;
  switch(b.id){
    case 'tower':bellTower(c,r);break;
    case 'crystal':
      oval(c,0,-19,r,23,oak,ink,4);oval(c,0,-28,r-3,21,teal,plaster,6);
      ring(c,0,-36,r-19,13,'#c7ffff',12);
      for(const s of [-1,1]) {
        pathInk(c,blue,[[s*6,-76],[s*31,-91],[s*49,-75],[s*58,-26]],5);
        polygon(c,s>0?'#2799cd':'#78ffe1',[[0,-46],[s*41,-109],[0,-181]],pearl,4);
        polygon(c,s>0?'#1365ae':'#32bdcf',[[0,-46],[s*41,-109],[0,-89]],pearl,3);
      }
      glow(c,0,-105,68,'#65ebff6b');
      oval(c,0,-94,62,18,null,gold,3);break;
    case 'tavern':
      house(c,r,-3,122,5,false);awning(c,r*.55,-62,berry);
      panel(c,-20,-55,40,48,'#713238',plaster,ink);
      for(const s of [-1,1])lamp(c,s*34,-39,6,gold);
      break;
    case 'bakery':
      house(c,r,-4,102,5,true);house(c,r*.54,-21,91,2,false);
      awning(c,r*.57,-56,moss);break;
    case 'cloth':case 'fruit':case 'bread':
      stall(c,r,b.id==='fruit'?moss:b.id==='bread'?'#d9712e':'#8c56af',b.id);break;
    case 'vault':house(c,r,-8,105,3,false);jewel(c,0,-99,18,gold);break;
    case 'western':case 'eastern':
      panel(c,-r*.6,-79,r*1.2,76,oak,plaster,ink);
      shingles(c,r,-73,r*1.3,true);lamp(c,0,-52,7,blue);break;
    case 'cypress':case 'green':
      for(let j=-1;j<=1;j++){
        const x=j*r*.54;
        rect(c,x-5,-56,10,52,oak);
        for(let i=0;i<4;i++)polygon(c,i%2?'#618c39':'#30704e',[[x-23+i*3,-23-i*21],[x,-85-i*21],[x+23-i*3,-23-i*21]],'#244435',2);
        flower(c,x,-14,8,j===0?gold:pearl);
      }
      break;
    case 'pass':
      if(!b.opened) {
        for(let j=-4;j<=4;j++)panel(c,j*9-3,-59,7,53,oak,plaster,ink,1);
        beam(c,-34,-51,34,-14);beam(c,34,-51,-34,-14);
        jewel(c,0,-32,11,gold);
      }
      for(const s of [-1,1]){
        panel(c,39*s-5,-72,10,65,oak,gold,ink);
        lamp(c,39*s,-75,6,b.opened?blue:gold);
      }
      break;
  }
}

// These are laid over the paving before actor sorting. Freezing the clock
// preserves the highlights and the visual direction of each junction.
function campusAir(c,room,layout,time,{reducedMotion}={}) {
  const t=reducedMotion?0:time;
  c.save();c.translate(0,FOOT);
  for(let i=0;i<36;i++) {
    const a=t*.22+i*tau/36;
    const x=820+109*Math.cos(a),y=760+68*Math.sin(a);
    rect(c,x,y,6,3,i%3?pearl:blue);
  }
  for(const [x,y] of [[367,507],[529,938],[1261,935]]) {
    for(let i=0;i<24;i++) {
      const k=(i*.163+t*.33)%1;
      oval(c,x+83*Math.sin(i*1.6)+k*13,y-85*k,4*k+1,4*k+1,null,'#ddffffb0',1);
    }
  }
  c.restore();
}
function viaductAir(c,room,layout,time,{reducedMotion}={}) {
  const t=reducedMotion?0:time;
  c.save();c.translate(0,FOOT);
  for(let i=0;i<11;i++){
    const x=183+(t*211+i*97)%1093;
    rect(c,x,566,24,3,'#ffb573c7');rect(c,1460-x,597,24,3,'#6adbffcc');
  }
  for(const [x,y] of [[797,364],[585,874],[1107,873],[1374,456]]) {
    for(let i=0;i<18;i++) {
      const k=(t*.84+i*.136)%1;
      rect(c,x+48*Math.cos(i)*k,y+94*k*k-28*k,2,k*7+1,i%3?gold:ember);
    }
  }
  c.restore();
}
function plazaAir(c,room,layout,time,{reducedMotion}={}) {
  const t=reducedMotion?0:time;
  c.save();c.translate(0,FOOT);
  for(let j=0;j<90;j++) {
    const x=65+(j*273)%1694;
    const y=82+(j*111+t*160)%917;
    pathInk(c,'#b4d6ff80',[[x,y],[x-3,y+13]],1);
    const k=(j*.378+t*.81)%1;
    if(j%3===0)oval(c,x,578+(j*77)%435,k*18+1,k*5+1,null,'#bde6ff65',1);
  }
  for(let i=0;i<5;i++) {
    const a=t*.7+i*tau/5,x=851+510*Math.cos(a);
    const y=431+236*Math.sin(a);
    glow(c,x,y,75,'#68abff5e');
  }
  c.restore();
}
function gardenAir(c,room,layout,time,{reducedMotion}={}) {
  const t=reducedMotion?0:time;
  c.save();c.translate(0,FOOT);
  for(let i=0;i<85;i++) {
    const u=t+i*.45,x=60+(i*109+t*29)%1645+22*Math.cos(u),y=66+(i*313+t*47)%936;
    c.save();c.translate(x,y);c.rotate(u*1.46);
    oval(c,0,0,4.7,2.7,i%3?'#da214f':'#ffc4c3');rect(c,-1,-1,3,1,pearl);c.restore();
  }
  c.restore();
}
function castleAir(c,room,layout,time,{reducedMotion}={}) {
  const t=reducedMotion?0:time;
  c.save();c.translate(0,FOOT);
  for(const b of layout.landmarks) {
    if((b.kind!=='plinth' && b.id!=='forge')||b.id.startsWith('outer-'))continue;
    glow(c,b.x,b.y,b.w*(.61+.083*Math.cos(t*3+b.x)),'#ff342049');
    for(let i=0;i<23;i++){
      const k=(t*.27+i*.42)%1;
      const x=b.x+(b.w*.44)*Math.sin(i)+23*k;
      rect(c,x,b.y+30-134*k,3,2+i%4,i%3?'#fa6543b4':gold);
    }
  }
  c.restore();
}
function squareAir(c,room,layout,time,{reducedMotion}={}) {
  const t=reducedMotion?0:time;
  c.save();c.translate(0,FOOT);
  for(const [x,y,r] of [[820,760,124],[963,489,76],[270,740,51],[1650,1010,56]]) {
    for(let i=0;i<12;i++){
      const a=i*tau/12+t*.3,k=(i*.381+t*.33)%1;
      rect(c,x+r*Math.cos(a),y+r*.6*Math.sin(a)-k*47,4,4+4*k,i%2?pearl:blue);
    }
  }
  for(const x of [211,526])for(let i=0;i<17;i++){
    const u=x+((t*.12+i*.27)%1-.5)*175;
    rect(c,u,(x===211?614:884)+(i*47)%67,22,2,'#83deff98');
  }
  c.restore();
}

export default {
  [academy]:{
    plan:campusPlan,ground:campusGround,prop:painter(campusProp),air:campusAir,
    brief:'Hall de Balamb Garden. La rotonde de céramique et de verre s’inscrit dans une galerie circulaire autour du kiosque des élèves. À l’ouest, le jet de la fontaine accompagne le chemin du jardin. Au nord, trois raccords donnent sur le balcon. Les panneaux conduisent à la salle de cours orientale. Un contrôle entre deux jardinières raccourcit le trajet vers les bassins du sud.',
    sprites:{
      atrium:'Rotonde des élèves. Deux galeries elliptiques en céramique ivoire suspendues autour d’un globe bleu lagon à six points. Verrière inclinée, deux portes d’ambre, arcs légers et emmarchement bas.',
      pool:'Fontaine des jardins. Deux vasques de taille décroissante sur un fût irisé. Filets d’eau cyan devant la colonne, orbe en losange au sommet et rides dans un bassin ovale.',
      school:'Salle de cours. Deux niveaux superposés de baies trapézoïdales bleu-vert à cadres blancs. Paire de grands battants orange sous la coursive et deux colonnes creuses.',
      library:'Tour de lecture. Fût de céramique turquoise à reflets nacrés et cinq bandeaux de verre sombre. Cinq petites fenêtres par rangée, alternance de jaune et de vert lumineux.',
      prefect:'Borne de la fontaine. Deux flèches superposées sur un pied cylindrique vert sombre. Flèche supérieure mandarine vers la droite et flèche inférieure bleue vers la gauche.',
      guides:'Borne des salles. Hampe turquoise à collerettes d’ivoire. Flèche mandarine vers la gauche, bleue vers la droite et chevrons clairs au centre.',
      lounge:'Loge du balcon. Kiosque de verre bas, baies en éventail et toit elliptique percé d’un puits de lumière bleu-vert. Reflets verticaux francs.',
      lift:'Ascenseur des élèves. Large capsule basse à couronne claire, plateau ovale de verre et deux bandeaux ajourés de dix voyants citron et menthe.',
      hedge:'Jardinière du jardin bas. Touffe large de feuilles stratifiées du vert pin au vert pomme, petites fleurs crème et or sur une cuve de porcelaine turquoise.',
      rose:'Bac de roses. Petit feuillage arrondi ponctué de fleurs carmin et ivoire, base cylindrique étroite à bords arrondis en céramique claire.',
      pass:'Contrôle du hall. Fermé, trois traverses turquoise à bord lumineux entre deux potelets de céramique aux feux orange. Ouvert, escamoter les trois lisses et garder les témoins vert menthe.',
      bamboo:'Jardinière du contrôle. Bosquet en boule vert tendre, minuscules fleurs blanches et jaunes. Pied émaillé plus large que le bac aux roses.',
      direction:'Panneau des bassins. Grande paire de lames à chevrons blancs, mandarine vers la gauche et bleu canard vers la droite, fixées sur un mât fin à reflets bleus.'
    }
  },
  [viaduct]:{
    plan:viaductPlan,ground:viaductGround,prop:painter(viaductProp),air:viaductAir,
    brief:'Voies de la Purge à Hanging Edge. Un convoi immobilisé sur son propre rail occupe la travée nord. La cabine pointe vers un réacteur mauve à l’est. Au pied du viaduc, deux voies en biais convergent sur un aiguillage octogonal. Entre les piles, trois ouvertures laissent voir les lumières de la ville inférieure. La barrière ouest double la voie de service longeant la voiture.',
    sprites:{
      cab:'Motrice suspendue. Nez en biseau vers la droite et grand pare-brise bleu nuit. Six baies éclairées, deux phares bas, ligne orange sur la caisse acier et antenne coudée sur le toit.',
      car:'Voiture arrêtée. Caisse longue gris bleuté, baies obliques cyan et jaunes entre deux doubles portes à seuil rayé. Quatre paires de roues, cinq aérateurs de toit, fanal arrière rouge.',
      tether:'Pylône de suspension. Mince treillis d’acier vertical à diagonales claires au joint entre les voitures. Deux feux bleus sur la traverse, feu rouge au sommet, bande de sécurité au pied.',
      engine:'Noyau du viaduc. Cristal facetté mauve en suspension entre deux montants d’acier inclinés. Large couronne graduée devant les facettes et liserés violets montant au sommet.',
      pylon:'Pile du grand pont. Large montant à évidement central, échelle de renforts alternés, tête de poutre surdimensionnée et trois feux orange. Hachures au bas de la structure.',
      truss:'Treillis de service. Pilier de taille moyenne à renforts en zigzag, balises vermillon aux deux bouts de la traverse et bandes jaunes du côté du passage.',
      pass:'Sécurité du convoi. Deux traverses orange et noires à chevrons de chantier relient les montants métalliques. En position ouverte, retirer les traverses et faire passer les deux feux au vert.',
      cradle:'Palée de rive. Support court et étroit de tôle gris violet, barres de renfort argentées, voyants de signalisation et bande de danger près du sol.',
      relay:'Tableau des bifurcations. Coffret blindé à sept colonnes lumineuses de hauteur variable, cyan et orange sur fond marine. Balise haute et rayures de sécurité en partie basse.',
      generator:'Générateur de rive. Coffret à roue annulaire cuivrée et axe en acier, mât de treillis à voyant bleu, semelle aux rayures diagonales jaunes.',
      spindle:'Treuil des réparations. Grande poulie sombre à graduations orange, traverse de métal riveté et couvercle gris clair. Témoin bleu au-dessus du montant central.',
      coil:'Bobine haute. Cristal bleu de petite taille au centre d’un anneau gradué en métal clair, deux bras en chevron et piédestal à trois niveaux.'
    }
  },
  [skyline]:{
    plan:plazaPlan,ground:plazaGround,prop:painter(plazaProp),air:plazaAir,
    brief:'Parvis de la Citadelle d’Insomnia. Le boulevard nocturne de Lucis s’ouvre en deux diagonales autour du grand losange du parvis. Des colonnes de fenêtres dorées et bleues se reflètent sur la pierre sombre. Le rempart de lumière se franchit à l’ouest des tours. Des gravats obstruent le sud-ouest, un portail à deux feux ouvre la traversée du sud-est.',
    sprites:{
      crown:'Couronnement de la Citadelle. Cinq volumes à ressauts verticaux, deux lames d’argent en V au faîte, baies étroites or et bleu de lune. Arche en ogive à médaillon de cristal au-dessus des degrés.',
      east:'Tour du levant. Haute tour de pierre bleu nuit à fenêtres verticales dorées et antenne fine, flanquée de deux ailes plus basses aux lumières froides. Porte étroite à deux lames de lumière.',
      west:'Tour du couchant. Corps central gris anthracite à contreforts d’argent, fenêtres bleu glacier et petits décrochements de toiture. Entrée or et trois degrés sombres.',
      arch:'Rempart de lumière. Arche ouverte à deux jambes noires, liseré argent et deux balises azur. Sept traits de lumière horizontaux dessinent la surface du champ protecteur.',
      annex:'Aile des gardes. Trois tours jointives en gradins, grande travée centrale à fenêtres pâles, arche bleu électrique sur quatre marches en pierre sombre.',
      oculus:'Oculus du rempart. Anneau doré gradué autour d’un cristal azur, serti dans une lampe facettée au sommet d’une courte colonne en gradins.',
      lobby:'Loge du balcon. Pavillon nocturne bas, sept hautes lumières alternées or et bleu sous un bandeau de métal anthracite. Trois marches de pierre claire.',
      column:'Balise de la garde. Grande lanterne azur en forme de pointe, montant mince en pierre fumée traversé d’une ligne lumineuse et deux degrés d’ardoise.',
      pass:'Portail du parvis. Deux hampes aux gemmes dorées reliées par une croix de lumière et un médaillon d’argent. Ouvert, ôter la croix et le médaillon, laisser les cristaux virer au bleu.',
      riot:'Borne du sud. Prisme ambré dans une pointe de pierre bleutée, éclairage vertical or jusqu’au socle en gradins doublé de métal poli.',
      rubble:'Entrée effondrée. Amoncellement bas de dalles rectangulaires anthracite et d’armatures saillantes. Quelques reflets d’argent et deux petites balises orange aux extrémités.'
    }
  },
  [roses]:{
    plan:gardenPlan,ground:gardenGround,prop:painter(gardenProp),air:gardenAir,
    brief:'Jardins d’Illyria. Deux promenades symétriques en pétale montent au pied de la serre des roses. À gauche s’étend la cour des mécanismes, à droite les jets encadrent la grande fleur. Une terrasse rejoint les remparts au nord. Le passage entre les roues ouvre directement sur le jardin bas, accessible aussi par la berge du bassin occidental.',
    sprites:{
      glass:'Serre royale. Coupole de verre menthe sur nervures dorées, deux flèches d’ivoire à toit rouge, rose carmin dans un pignon denté, fenêtres en lancette et jardinières encadrant la porte.',
      kinetic:'Roue de la roseraie. Grand engrenage de bronze à vingt dents et deux satellites plus petits. Au centre, rose écarlate déployée en spirale. Parterre fleuri devant la mécanique.',
      rose:'Fontaine en fleur. Immense rose rouge sur tige de métal vert entre deux feuilles pliées, jets d’eau symétriques et bassin de cuivre ovale à lèvre claire.',
      ivory:'Rempart du palais. Trois tourelles d’ivoire aux toits en pointe rouge cerise et aux baies étroites, plus haute au centre. Frise de roses couvrant les fondations.',
      lilac:'Arbre du couchant. Couronne en nuages mauve et lilas, petites fleurs rose clair et branches de bois bruni. Bac de roses vermillon au pied.',
      mint:'Bosquet du belvédère. Feuillage à contre-jour vert olive et jaune acide, petites taches roses et tronc bifurqué. Jardinière de briques roses.',
      peach:'Arbre des parfums. Large couronne vert mousse, fleurs pêche et crème au bord des houppiers, tronc ouvert en deux branches et bac de roses foncées.',
      western:'Treuil de la grille. Grande roue de laiton sur montant carré à bandes dorées. Rose rouge à la place du moyeu et jardinière étroite au premier plan.',
      pass:'Grille des automates. Neuf barreaux en arc à pointes dorées et pignon central ferment le jardin. Ouverte, seules les piles latérales coiffées de roses restent visibles avec leurs deux témoins verts.',
      eastern:'Treuil de rappel. Roue de cuivre de petit diamètre sur un fût étroit en laiton, cœur de rose vermillon, petite haie feuillue et bordure de terre cuite.',
      beds:'Parterre des remparts. Deux longs rangs de rosiers charnus à niveaux décalés, feuilles vert tendre sur vert sombre, bacs de terre cuite aux moulures claires.',
      bell:'Cloche de la roseraie. Petite flèche rouge sur tour ronde d’ivoire, meurtrières sombres et grand cadran denté de cuivre poli sur la façade.'
    }
  },
  [fortress]:{
    plan:castlePlan,ground:castleGround,prop:painter(castleProp),air:castleAir,
    brief:'Forteresse d’Ostrheinsburg. La montée du trône traverse une cour de dalles fendues entre des fossés rougeoyants. Après le bastion du couchant, les remparts brisés encadrent une forge et une potence. Le chemin de ronde serpente derrière les tours. Au sud, la herse donne sur l’allée des chaînes, avec un détour par la cour basse.',
    sprites:{
      throne:'Allée du trône. Haute niche ogivale bordée de fer et de pierre grise, trône écarlate à pointes sous deux chaînes de bronze et cristal rouge. Deux brasiers et deux tourelles à flèches sombres.',
      bastion:'Bastion éventré. Tour de guet à gauche sous une haute toiture lie-de-vin et un fanion déchiré. Muraille de blocs irréguliers, parapet crénelé et trois lancettes brûlantes à droite.',
      forge:'Forge du rempart. Foyer rouge à grande fenêtre en ogive barrée de fer, lueurs jaunes sur les pierres, cheminée massive crénelée à droite. Isoler les étincelles.',
      cage:'Potence de la cour. Cage de fer cylindrique suspendue à cinq maillons au milieu d’un lourd portique de madriers rouges. Une petite torche par montant.',
      wall:'Courtine fendue. Long rempart de pierre violette à dix créneaux, sept ouvertures gothiques noires. Large lézarde en escalier à gauche du milieu.',
      spire:'Tour de veille. Longue tour de moellons sombres à deux meurtrières, chapiteau crénelé sous un toit de bardeaux rouge noir. Fanion déchiré vers la droite.',
      chains:'Poteaux du fossé. Chaîne d’anneaux de bronze tombant en arc entre deux poteaux de fer rivetés. Assise courte de blocs en ardoise.',
      pass:'Herse du fossé. Neuf pointes de métal gris reliées par deux lisses, montants en fer et deux feux rouges. Ouverte, faire disparaître les pointes et les lisses puis allumer les feux verts.',
      spikes:'Mur des piques. Treize lances à hauteurs alternées sur un socle de pierres fendues violet sombre. Arêtes pâles sur le côté gauche des pointes.',
      shard:'Éclat de la cour. Cristal rouge tordu vers la droite, facette verticale de braise et reflet jaune. Trois niveaux de pierre au pied et halo grenat.'
    }
  },
  [bells]:{
    plan:squarePlan,ground:squareGround,prop:painter(squareProp),air:squareAir,
    brief:'Premier palier d’Aincrad. La Place du Départ s’organise autour du clocher et d’une fontaine à cristal suspendu. Les rues pavées se séparent devant les auberges avant de se retrouver dans la cour du marché. Au sud-est, le portillon de bois conduit aux étals de fruits et de pain. Une ruelle contourne sa guérite côté boulangerie.',
    sprites:{
      tower:'Clocher de la place. Cloche de bronze polie dans un beffroi de chêne à contreventements obliques. Horloge ronde crème sur la base, frise de sept losanges turquoise, flèche de tuiles vertes et fanion rouge.',
      crystal:'Fontaine du Départ. Long cristal azur à quatre facettes bordées de blanc en suspension dans un anneau horizontal doré. Deux jets rejoignent une vasque elliptique à margelle crème.',
      tavern:'Auberge de la place. Cinq travées à colombages bruns et enduit jaune, toit de tuiles rouges, auvent rayé crème et carmin. Deux lampes chaudes encadrent la porte sombre.',
      cloth:'Marchand de tissus. Comptoir de chêne sous un store violet et écru à festons arrondis. Sept rouleaux dressés, alternance de turquoise, cerise, or et violet.',
      bakery:'Boulangerie du palier. Deux pignons imbriqués. Grande maison à tuiles vertes, devanture de chêne clair à toit rouge et store de toile verte et crème.',
      vault:'Comptoir du quartier. Trois fenêtres à petits bois sous un toit rouge brique, enduit couleur miel et gemme dorée sur la traverse centrale.',
      cypress:'Bouquet du virage. Trois jeunes conifères serrés aux aiguilles superposées en étages vert clair et vert sombre. Fleurs jaunes et ivoire au pied.',
      green:'Jardin du haut. Trois sapins espacés à silhouette triangulaire, troncs bruns et fleurs couleur beurre sous les branches les plus basses.',
      western:'Guérite du marché. Poteau de bois haut et large, toit vert en pointe aux liserés crème et fanal bleu dans un cerclage de métal sombre.',
      pass:'Portillon des échoppes. Fermé, neuf lames verticales, traverses de chêne en croix, médaillon doré et lanternes jaunes. Ouvert, deux montants et deux lanternes bleu ciel.',
      eastern:'Borne du portillon. Fût de chêne étroit couronné par un petit chapeau de tuiles vertes, œil de lumière bleue au milieu du bois.',
      fruit:'Étal de fruits. Sept petits tas de pommes rouges et vertes et de fruits orange sous une toile verte et blanche. Comptoir de planches brunes à panneaux carrés.',
      bread:'Étal de pain. Sept miches verticales en croûte dorée marquées de trois grignes chacune, auvent de toile mandarine et ivoire sur deux supports de bois.'
    }
  }
};
