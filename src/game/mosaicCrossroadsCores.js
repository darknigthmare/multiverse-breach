// Four crossings. The street plan supplies the navigable lines, floor details
// and minimap. Every painted volume has its own removable footprint.
import { path, block, run, site } from './mosaicStreetPlans.js';
import { STREET_ROUTES } from './mosaicStreetRoutes.js';
import { MOSAIC_PERSON_FOOT_OFFSET as FOOT } from './mosaicCityRuntime.js';

const RAIN='Blade Runner', ROOF="Mirror's Edge", NOON='Meridian Clockwork', NIGHT='Aevum Fracture';

function avenues(){
  const tram=[[180,245],[279,245],[331,193],[548,193],[631,276],[941,276],[1013,204],
    [1141,204],[1249,312],[1410,312],[1540,182],[1625,182],[1688,245],[1740,245]];
  return {
    landmarks:[
      block('iris','stacks',813,448,264,135),
      block('planet','kiosk',495,417,165,178),
      block('tower','stacks',1180,449,162,136),
      block('coil','turbine',808,122,169,113),
      block('east','stacks',1697,440,144,122),
      block('vent','turbine',1376,444,78,143),
      block('pass','gate',1471,444,110,46),
      block('pump','turbine',1566,444,78,143),
      block('arcade','kiosk',218,409,146,183),
      block('stacks','stacks',225,906,165,116),
      block('diner','kiosk',565,911,197,88),
      block('taxi','plinth',1167,920,233,84),
      block('fumes','turbine',1479,928,77,117),
      block('news','kiosk',300,653,69,76)
    ],
    paths:[
      path('night-tram',70,...tram),
      path('underpass',54,[331,193],[345,335],[345,531],[381,567],[381,734]),
      path('camera',58,[631,276],[631,574]),
      path('cinema',78,[1013,204],[1013,575],[910,676],[910,820]),
      path('eye',72,[85,581],[213,581],[278,536],[339,536],[380,574],[1256,574],[1288,542],[1773,542]),
      path('channel',61,[1320,312],[1300,332],[1300,543]),
      path('alley',51,[1471,251],[1471,542]),
      path('detour',59,[1625,182],[1625,266],[1559,332],[1559,344],[1773,344],[1814,385],[1814,542],[1773,542]),
      path('express',100,[85,774],[381,734],[651,734],[756,770],[1388,770],[1514,716],[1773,716]),
      path('pavement',50,[381,734],[468,821],[1388,821],[1514,716]),
      path('viaduct',64,[180,245],[85,340],[85,958],[167,1040],[1740,1040],[1740,812],[1773,716],[1773,542]),
      path('newsstand',54,[85,774],[192,667],[192,581]),
      path('lofts',72,[377,1040],[377,734],[593,574]),
      path('centre',71,[813,574],[813,1040]),
      path('terminal',67,[1388,1040],[1388,770],[1215,574]),
      path('docks',63,[1773,716],[1557,863],[1557,1040]),
      path('arc-light',49,[1740,245],[1773,344])
    ],
    flow:run(...STREET_ROUTES[RAIN].slice(3),tram[2],tram[4],tram[6],tram[9],tram[11]),
    sites:[site('A',180,245,'Rive du canal','Canal bank'),site('B',1740,1040,'Dépose des taxis','Taxi rank')]
  };
}

function skyline(){
  const redline=[[159,1040],[159,685],[330,514],[330,272],[476,126],[704,126],[838,260],
    [1085,260],[1203,142],[1420,142],[1420,259],[1655,259],[1740,344],[1740,812]];
  return {
    landmarks:[
      block('shard','stacks',897,440,170,152),
      block('hoist','turbine',541,394,162,187),
      block('ice','stacks',1187,413,146,197),
      block('air','turbine',1528,432,188,109),
      block('relay','kiosk',188,426,110,156),
      block('antenna','turbine',906,124,159,85),
      block('walkway','plinth',1364,447,45,127),
      block('drums','plinth',1054,447,52,115),
      block('pass','gate',704,435,96,39),
      block('posts','turbine',782,435,55,163),
      block('fan','turbine',296,898,118,133),
      block('ramp','plinth',621,904,223,105),
      block('heli','kiosk',1166,922,256,95),
      block('crate','plinth',1531,918,97,77),
      block('vent','plinth',1653,544,93,66)
    ],
    paths:[
      path('red-line',77,...redline),
      path('bridge',58,[330,445],[384,445],[384,561],[704,561],[704,126]),
      path('south',63,[159,1040],[1740,1040],[1740,812]),
      path('runners',87,[330,514],[490,674],[696,674],[782,760],[1000,760],[1176,584],[1523,584],[1740,801]),
      path('landing',66,[159,685],[255,781],[526,781],[651,656],[704,603],[704,543],[1217,543],[1258,584]),
      path('fire-stair',56,[1085,260],[1097,272],[1097,570],[1200,673],[1474,673],[1600,799],[1740,799]),
      path('roofline',72,[1258,584],[1297,545],[1297,381],[1420,259]),
      path('footbridge',58,[1740,245],[1740,344]),
      path('hatch',67,[820,760],[820,1040]),
      path('platform',57,[454,1040],[454,674]),
      path('vault',56,[1097,570],[909,758],[968,817],[1368,817],[1454,731],[1454,673]),
      path('tip',58,[1396,1040],[1396,789]),
      path('wire',53,[159,685],[86,612],[86,302],[194,194],[407,194])
    ],
    flow:run(...STREET_ROUTES[ROOF].slice(3),redline[2],redline[4],redline[6],redline[8],redline[10]),
    sites:[site('A',159,1040,'Départ des toits','Roof access'),site('B',1740,245,'Héliport nord','North helipad')]
  };
}

function meridian(){
  const arc=[[180,245],[247,170],[421,170],[527,276],[673,276],[780,169],[1018,169],
    [1109,260],[1369,260],[1460,169],[1664,169],[1740,245]];
  return {
    landmarks:[
      block('astrarium','stacks',827,444,279,138),
      block('escapement','turbine',526,423,164,154),
      block('winder','turbine',1140,438,153,148),
      block('chapel','stacks',239,391,189,147),
      block('court','stacks',1473,417,186,148),
      block('gears','turbine',1204,115,148,105),
      block('dial','plinth',860,77,143,69),
      block('counter','turbine',191,598,104,97),
      block('pass','gate',301,598,106,43),
      block('case','turbine',411,610,104,75),
      block('glass','kiosk',1647,700,82,69),
      block('press','kiosk',222,921,178,101),
      block('springs','plinth',620,909,218,87),
      block('balance','plinth',1216,920,154,103),
      block('hours','kiosk',1515,907,134,92)
    ],
    paths:[
      path('high-arc',59,...arc),
      path('dial',89,[426,727],[577,575],[1110,575],[1280,745],[1179,816],[533,816],[426,727]),
      path('crown',67,[180,245],[87,338],[87,714],[145,772],[371,772],[426,727]),
      path('case',58,[87,500],[380,500],[380,170]),
      path('out',65,[301,500],[301,772]),
      path('minute',68,[673,276],[649,300],[649,575],[820,743],[820,1040]),
      path('hour',68,[1018,169],[1018,575],[820,743]),
      path('east',56,[1369,260],[1292,337],[1292,551],[1520,772],[1740,772]),
      path('loge',58,[1110,575],[1268,575],[1292,551],[1631,551],[1740,660]),
      path('axes',79,[371,772],[504,717],[1280,717],[1391,645]),
      path('weights',64,[1740,245],[1740,1040],[405,1040],[405,772]),
      path('aux',52,[1364,1040],[1364,833],[1280,745]),
      path('vestibule',57,[1664,169],[1664,477],[1590,551]),
      path('hub',59,[820,575],[820,743])
    ],
    flow:run(...STREET_ROUTES[NOON].slice(3),arc[2],arc[4],arc[5],arc[7],arc[9]),
    sites:[site('A',1740,245,'Palier des échappements','Escapement walk'),site('B',405,1040,'Cour des ressorts','Spring court')]
  };
}

function midnight(){
  const commute=[[175,245],[278,245],[365,332],[576,332],[576,210],[704,210],
    [807,107],[1020,107],[1123,210],[1328,210],[1328,322],[1502,322],[1579,245],[1740,245]];
  return {
    landmarks:[
      block('west-station','stacks',371,445,177,128),
      block('mist-station','stacks',664,441,186,128),
      block('blue-station','stacks',1040,436,201,155),
      block('red-station','stacks',1334,458,142,108),
      block('vault','turbine',490,131,110,93),
      block('press','kiosk',1220,112,152,87),
      block('post','turbine',209,433,61,160),
      block('signal','turbine',796,430,67,156),
      block('pass','gate',883,430,103,40),
      block('barrier','turbine',1676,378,72,127),
      block('train','plinth',544,909,213,94),
      block('car','plinth',1246,919,215,100),
      block('plaque','plinth',235,654,132,90),
      block('dispatch','kiosk',1580,667,114,106),
      block('lamp','turbine',1621,920,82,111)
    ],
    paths:[
      path('concourse',66,...commute),
      path('westbound',50,[175,245],[109,311],[109,493],[176,560],[523,560],[523,332]),
      path('express',78,[176,560],[523,560],[758,795],[995,795],[1230,560],[1634,560],[1740,454],[1740,245]),
      path('northbound',65,[883,107],[883,560],[820,623],[820,1040]),
      path('local',61,[523,560],[1230,560],[1230,210]),
      path('southbound',79,[109,493],[109,810],[394,810],[677,560],[1072,560],[1353,810],[1740,810],[1740,454]),
      path('eastbound',55,[1502,322],[1591,322],[1591,560]),
      path('junction',47,[682,716],[682,566]),
      path('luggage',55,[394,810],[394,1040],[1740,1040],[1740,810]),
      path('plaza',66,[394,810],[1353,810]),
      path('transfer',73,[319,560],[319,718],[1478,718],[1478,1040]),
      path('tram',59,[1478,718],[1478,560]),
      path('plaque',54,[109,810],[109,990],[159,1040],[394,1040]),
      path('shuttle',46,[1740,454],[1799,513],[1799,753],[1740,812])
    ],
    flow:run(...STREET_ROUTES[NIGHT].slice(3),commute[2],commute[4],commute[6],commute[8],commute[10]),
    sites:[site('A',175,245,'Quai des brumes','Mist platform'),site('B',1740,1040,'Arrêt des témoins','Witness halt')]
  };
}

const TAU=Math.PI*2;
const black='#0d1426', slate='#22334a', chalk='#fcfdfc', red='#ef262b', sky='#47cbff';
const gold='#f6d68a', sun='#fff1bc', brass='#bb7c34', oak='#4a3728', lapis='#1b528a';
const colors=['#ffc16f','#9ce9bd','#4cc9f0','#ff6d36'];
const sections=['#282333','#244344','#18334d','#54262e'];
const cuts=[505,880,1248];
const sides=[-1,1];
const px=Math.round;
function box(c,x,y,w,h,fill){
  c.fillStyle=fill;c.fillRect(px(x),px(y),px(w),px(h));
}
function pathInk(c,pts,color,width=0){
  c.beginPath();
  for(const [x,y] of pts)c.lineTo(px(x),px(y));
  if(!width){c.closePath();c.fillStyle=color;c.fill();}
  else{c.strokeStyle=color;c.lineWidth=width;c.stroke();}
}
function line(c,x,y,u,v,color,w=2){
  pathInk(c,[[x,y],[u,v]],color,w);
}
function lens(c,x,y,w,h,color,width=0){
  c.beginPath();
  c.ellipse(x,y,w,h,0,0,TAU);
  if(width){c.strokeStyle=color;c.lineWidth=width;c.stroke();}
  else{c.fillStyle=color;c.fill();}
}
function dot(c,x,y,r,color,width=0){
  lens(c,x,y,r,r,color,width);
}
function flare(c,x,y,r,color){
  const g=c.createRadialGradient(x,y,0,x,y,r);
  g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+'00');
  box(c,x-r,y-r,2*r,2*r,g);
}
function dice(seed){
  let x=seed;
  return ()=>((x=(Math.imul(x,1664525)+1013904223)>>>0)/4294967296);
}
function nation(x){
  return x<cuts[0]?0:x<cuts[1]?1:x<cuts[2]?2:3;
}
function stroke(c,layout,color,offset){
  for(const {points,width} of layout.paths)pathInk(c,points,color,width+offset);
}

// All four places use different paving modules, including the outer streets.
function panels(c,d,rnd){
  const u=d.universe,mirror=u===ROOF,rain=u===RAIN,noon=u===NOON;
  const w=mirror?147:noon?56:rain?77:86,h=mirror?91:noon?36:rain?43:53;
  const tint=mirror?'#a1bccf':noon?oak:rain?'#0c1820':'#101320';
  box(c,0,0,d.worldW,d.worldH,tint);
  for(let j=0;j<d.worldH+h;j+=h)for(let k=0;k<d.worldW+w;k+=w){
    const x=k-(noon||rain?j/h%2*w/2:0), y=j;
    const value=rnd();
    if(mirror){
      box(c,x,y,w-2,h-2,value<.75?'#dce9ef':'#d2dee6');
      box(c,x+2,y,3,h-2,'#f8fdfd');
      for(const a of [9,w-9])for(const b of [9,h-9])box(c,x+a,y+b,3,3,'#acc0c6');
      if(value<.12)for(let n=0;n<11;n++)box(c,x+16+n*11,y+20,6,h-40,'#b4cbd7');
    }else if(noon){
      box(c,x,y,w-2,h-2,['#926140','#9d6943','#8d5837'][Math.floor(value*3)]);
      box(c,x+1,y,w-4,2,'#cd9952');box(c,x+1,y+1,2,h-2,'#c18346');
      box(c,x+w-5,y+5,3,h-7,'#66391e');
      if(value<.2)box(c,x+9,y+7,2,2,gold);
    }else if(rain){
      box(c,x,y,w-2,h-2,value<.56?'#152734':'#1b303a');
      box(c,x,y+1,w-4,1,'#47636d');
      if(value<.09)for(let i=8;i<70;i+=6)box(c,x+i,y+8,4,26,'#081921');
    }else{
      box(c,x,y,w-2,h-2,sections[nation(x)]);
      box(c,x,y,w-2,h-2,value>.58?'#03071453':'#22233845');
      box(c,x+3,y,w-8,2,colors[nation(x)]+'55');
      box(c,x+7,y+6,3,3,black);
    }
  }
}

function tramLines(c,layout,rnd){
  stroke(c,layout,'#0b141a',17);
  stroke(c,layout,'#728382',11);
  stroke(c,layout,'#10202a',6);
  stroke(c,layout,'#243643',0);
  stroke(c,layout,'#21313e',-17);
  const road=layout.paths.find(p=>p.id==='night-tram');
  pathInk(c,road.points,'#8ca9a8',41);pathInk(c,road.points,'#15222d',36);
  c.setLineDash([6,19]);
  pathInk(c,road.points,'#47606a',34);c.setLineDash([]);
  for(let x=473;x<1550;x+=211){
    for(let i=0;i<8;i++){
      const y=x<1211?574:542;
      box(c,x+8*i,y-22,4,40,'#dad1a446');
    }
    for(const dy of [0,6])box(c,x+88,752+dy,64,3,'#d7ad6e76');
  }
  for(const b of layout.landmarks){
    if(b.id==='pass')continue;
    const hue=b.id==='iris'?sky:b.id==='planet'||b.id==='diner'?'#ff7850':'#ffb456';
    const y=b.y+b.h/2+13;
    for(const side of [-1,0,1]){
      const x=b.x+side*b.w*.35;
      c.save();c.translate(x,y);c.scale(.67,1.3);
      flare(c,0,23,91,hue+'62');
      for(let i=0;i<17;i++) {
        const vx=rnd()*31,vy=rnd()*82;
        box(c,vx-35,vy,rnd()*36+3,1+rnd()*3,hue+'67');
      }
      c.restore();
    }
  }
  for(let i=0;i<380;i++) {
    const x=rnd()*1900,y=rnd()*1110;
    lens(c,x,y,13+rnd()*24,4+rnd()*8,'#0a1a276a');
    box(c,x-11,y-1,rnd()*18,1,'#bdd6d97f');
  }
  // Taxi beacon reflected in the long wet median.
  for(let x=69;x<1700;x+=83){
    const y=712+Math.sin(x*.006)*26;
    box(c,x,y,39,2,'#9b7656');
    box(c,x,y+4,39,2,'#dab37375');
  }
}
function rooftop(c,layout){
  stroke(c,layout,'#7ba1b1',16);
  stroke(c,layout,'#bacdd7',12);
  stroke(c,layout,'#d3e2e8',5);
  stroke(c,layout,'#f9fcff',0);
  // Raised glass strips let the roof runners see the stories below.
  for(const [x,y,w,h] of [[445,592,92,41],[767,593,219,72],[1261,607,174,42],[1067,726,141,32],[1500,986,134,29]]){
    box(c,x-5,y-5,w+10,h+10,'#93b7c8');
    box(c,x,y,w,h,'#4ab6e1');
    for(let p=10;p<w-20;p+=29){
      pathInk(c,[[x+p,y],[x+p+16,y],[x+p+7,y+h],[x+p-8,y+h]],'#86d8f6');
      box(c,x+p,y,4,h,'#d6f1ff');
    }
    box(c,x-7,y-7,w+14,4,chalk);box(c,x-7,y-7,4,h+10,chalk);
  }
  for(const b of layout.landmarks){
    if(b.id==='pass')continue;
    const x=b.x-b.w/2,y=b.y+b.h/2;
    pathInk(c,[[x,y],[x+b.w,y],[x+b.w-73,y+38],[x-65,y+38],[x-68,y-b.h+45],[x,y-b.h]],'#47789b57');
    box(c,x-5,y-b.h,b.w+10,b.h+2,'#809db5');
  }
  for(const road of layout.paths){
    if(road.id==='red-line'){
      pathInk(c,road.points,'#f9f9ff',43);
      pathInk(c,road.points,'#e42c32',19);
      pathInk(c,road.points,'#fc5b51',3);
    }else if(road.id==='runners'||road.id==='landing'){
      c.setLineDash([48,31]);pathInk(c,road.points,'#eb282b',8);c.setLineDash([]);
    }
  }
  for(const [x,y,angle] of [[820,862,-1.57],[740,718,.8],[1092,669,-.78],[1392,584,0],[330,416,-1.57],[947,260,0],[1266,142,0]]){
    c.save();c.translate(x,y);c.rotate(angle);
    for(let i=-1;i<=1;i++)pathInk(c,[[i*14-6,-14],[i*14+4,0],[i*14-6,14]],red,6);
    c.restore();
  }
}
function paving(c,layout){
  stroke(c,layout,'#433025',20);
  stroke(c,layout,'#bc7737',16);
  stroke(c,layout,'#efc477',11);
  stroke(c,layout,'#583622',6);
  stroke(c,layout,'#755339',1);
  stroke(c,layout,'#986f4a',-12);
  for(const road of layout.paths){
    if(road.id==='dial'||road.id==='high-arc'){
      pathInk(c,road.points,'#563721',29);
      pathInk(c,road.points,gold,23);
      pathInk(c,road.points,'#745430',18);
      c.setLineDash([4,12]);pathInk(c,road.points,'#cc9a50',16);c.setLineDash([]);
    }
  }
  for(const [x,y,r] of [[820,743,202],[145,772,42],[1280,745,67],[527,276,66],[1018,169,56],[405,1040,52]]){
    c.save();c.translate(x,y);c.scale(1,.51);
    for(const [k,col] of [[1,oak],[.98,brass],[.95,gold],[.93,oak],[.9,lapis],[.74,gold],[.73,'#19395c'],[.46,brass],[.43,'#254a6b']])dot(c,0,0,k*r,col);
    for(let i=0;i<48;i++){
      c.rotate(TAU/48);
      box(c,-2,-r*.91,4,r*(i%4?.07:.15),gold);
      if(i%4===0){
        line(c,0,-r*.7,0,0,'#dfa44e',2);
        pathInk(c,[[-r*.042,-r*.37],[0,-r*.71],[r*.042,-r*.37],[0,0]],brass);
        pathInk(c,[[0,-r*.71],[r*.042,-r*.37],[0,0]],gold);
      }
    }
    for(const k of [.6,.35,.29])dot(c,0,0,r*k,'#ecbd6c',2);
    dot(c,0,0,r*.18,gold);dot(c,0,0,r*.13,'#c2863d');
    c.restore();
  }
}
function rift(c,i,rnd){
  const x=cuts[i],pts=[];
  let u=x;
  for(let y=-15;y<1240;y+=12){
    u+=(x-u)*.3+(rnd()-.5)*27;
    pts.push([u,y]);
    if(rnd()<.18){
      const offset=rnd()<.5?-29:29;
      pathInk(c,[[u,y],[u+offset,y+5],[u+offset*.9,y+22],[u+offset*1.7,y+44]],'#56b9f299',3);
    }
  }
  for(const [w,col] of [[27,'#007bdc37'],[12,'#3099ec87'],[5,sky],[2,'#ccfbff']])pathInk(c,pts,col,w);
}
function railways(c,layout,rnd){
  stroke(c,layout,'#0e1221',13);stroke(c,layout,'#57637d',7);
  stroke(c,layout,'#151c2d',3);stroke(c,layout,'#3d405b',-5);
  for(const road of layout.paths)if(['concourse','express','local','southbound'].includes(road.id)){
    pathInk(c,road.points,black,39);
    c.setLineDash([8,15]);pathInk(c,road.points,'#676579',39);c.setLineDash([]);
    pathInk(c,road.points,'#adb3c7',27);
    pathInk(c,road.points,'#26293c',21);
    pathInk(c,road.points,'#4cc9f0a1',3);
  }
  for(let i=0;i<3;i++)rift(c,i,rnd);
  for(const [i,x] of [371,664,1040,1334].entries()){
    const hue=colors[i];
    for(let y=590;y<820;y+=22)for(const s of sides)box(c,x+23*s,y,5,14,hue+'9d');
    for(const y of [572,718,810]){
      lens(c,x,y,26,15,black);lens(c,x,y,24,13,hue,3);
      for(let j=0;j<=i;j++)box(c,x+6*j-3*i,y-5,3,10,hue);
    }
  }
}
function ground(c,room,layout){
  c.save();
  const rnd=dice(306);
  panels(c,room,rnd);
  c.translate(0,FOOT);c.lineJoin='round';c.lineCap='round';
  if(room.universe===ROOF)rooftop(c,layout);
  else if(room.universe===NOON)paving(c,layout);
  else if(room.universe===NIGHT)railways(c,layout,rnd);
  else tramLines(c,layout,rnd);
  for(const b of layout.landmarks)if(b.id!=='pass'&&room.universe!==ROOF)
    flare(c,b.x,b.y+b.h/3,b.w*.69+23,'#0d131db3');
  for(let i=0;i<15000;i++){
    const tint=i%2?'#ffede520':'#0110231c';
    box(c,rnd()*room.worldW,rnd()*room.worldH-FOOT,1+rnd()*5,1+rnd()*2,tint);
  }
  c.restore();
}

// Los Angeles. Monumental illuminated advertisements above old metal stalls.
const apricot='#ff974d', coral='#ff4b3b', silver='#8eb0bf';
function neon(c,x,y,w,h,tint){
  box(c,x-4,y-4,w+8,h+8,black);box(c,x,y,w,h,tint);
  box(c,x+3,y+3,w-6,h-6,'#08151e');
  flare(c,x+w/2,y+h/2,w*.64,tint+'51');
}
function slats(c,x,y,w,h,tint){
  box(c,x,y,w,h,black);
  for(let n=3;n<h-2;n+=6){
    box(c,x+3,y+n,w-6,3,tint);
    box(c,x+3,y+n,w-6,1,silver);
  }
}
function pyramid(c,r,h,rnd){
  const n=Math.floor(h/24);
  for(let j=0;j<n;j++){
    const w=r*(1-j/(n*1.6)),y=-24*(j+1);
    box(c,-w,y,w*2,24,black);box(c,-w+4,y+2,w*2-8,20,'#253441');
    box(c,-w,y,w*2,2,silver);
    for(let i=-w+6;i<w-10;i+=9) {
      box(c,i,y+5,6,9,rnd()<.3?'#1a2636':rnd()<.3?apricot:'#45809a');
      box(c,i,y+6,3,3,rnd()<.5?'#5c6872':'#ffe6ad');
    }
    for(const s of sides)box(c,s*w*.86,y+16,4,4,coral);
  }
  for(const s of sides){
    box(c,s*r*.28-4,-24*n-28,8,31,black);
    box(c,s*r*.28-2,-24*n-33,3,34,silver);
    dot(c,s*r*.28,-24*n-34,3,coral);
  }
}
function cab(c,r){
  for(const s of sides) {
    lens(c,s*r*.64,-16,27,13,black);
    box(c,s*r*.64-12,-19,24,5,sky);
    flare(c,s*r*.64,-17,33,'#58c8ff6a');
  }
  pathInk(c,[[-r,-50],[-r*.67,-55],[-r*.4,-85],[r*.38,-85],[r*.61,-53],[r,-45],[r,-24],[-r,-24]],'#d38d38');
  pathInk(c,[[-r*.59,-53],[-r*.36,-80],[r*.32,-80],[r*.55,-53]],slate);
  box(c,-3,-81,7,30,'#ce8435');box(c,-15,-90,30,8,apricot);box(c,-13,-90,26,3,sun);
  box(c,-r,-47,r*2,4,apricot);box(c,-r,-29,r*2,8,black);
  for(let i=-r+9;i<r-12;i+=15)box(c,i,-45,7,7,slate);
  for(const s of sides){
    box(c,s*(r-10)-9,-42,17,10,s<0?coral:sun);
    flare(c,s*(r-10),-37,33,s<0?'#ff3e398a':'#ffe3bd81');
  }
}
function neonCity(c,b){
  const id=b.id,r=b.w/2,rnd=dice(b.x),iris=id==='iris',planet=id==='planet';
  if(id==='taxi')return cab(c,r);
  if(['coil','pump','vent','fumes'].includes(id)){
    for(let i=-1;i<2;i++){
      const x=r*i*.61,h=(i?80:117)+rnd()*24;
      box(c,x-r*.3,-h,r*.6,h,slate);
      box(c,x-r*.25,-h,5,h,silver);
      for(let y=-h;y<-10;y+=16)box(c,x-r*.31,y,r*.62,6,black);
      lens(c,x,-h,r*.34,9,silver);lens(c,x,-h,r*.29,6,black);
      box(c,x-3,-h-9,6,3,coral);
    }
    slats(c,-r,-43,r*2,43,'#405768');
    return;
  }
  const main=planet||iris||id==='tower';
  const h=iris?244:main?198:id==='east'||id==='arcade'?157:102;
  pyramid(c,r,h,rnd);
  if(iris){
    neon(c,-r+18,-192,2*r-36,117,sky);
    c.save();c.translate(0,-134);
    const pts=[];
    for(const side of sides)for(let i=-10;i<=10;i++)pts.push([i*9*side,side*Math.cos(i*.157)*42]);
    pathInk(c,pts,'#add5d9');pathInk(c,pts,sky,4);
    for(const [w,col] of [[43,black],[37,'#d67528'],[33,apricot],[23,'#0e2833']])dot(c,0,0,w,col);
    for(let i=0;i<38;i++){
      c.rotate(TAU/38);box(c,-1,22,2,9+rnd()*6,i%2?sun:'#b74e21');
    }
    dot(c,-8,-14,9,chalk);dot(c,-20,-6,3,chalk);
    for(let y=-51;y<=51;y+=5)box(c,-113,y,226,2,'#06052456');
    c.restore();
  } else if(planet){
    neon(c,-r+12,-171,r*2-24,109,coral);
    dot(c,0,-118,37,apricot);
    c.save();c.translate(0,-118);c.rotate(-.43);
    lens(c,0,0,64,15,coral,8);lens(c,0,0,64,15,sun,2);c.restore();
    for(let y=-164;y<-66;y+=6)box(c,-r+16,y,r*2-32,2,'#100d274d');
  } else if(main){
    neon(c,-r*.55,-175,r*1.1,101,apricot);
    for(let i=-1;i<=1;i++) {
      const x=i*19;
      pathInk(c,[[x-9,-145],[x+2,-153],[x+8,-136],[x+3,-106],[x-8,-101],[x-10,-137]],i===0?coral:apricot);
      box(c,x-6,-135,12,8,sun);
    }
  }
  if(id==='east'||id==='stacks')return;
  const tint=id==='diner'||iris?apricot:sky;
  box(c,-r,-67,b.w,67,black);box(c,-r+4,-62,b.w-8,58,'#172431');
  for(let i=-r+9;i<r-16;i+=22){
    box(c,i,-42,19,23,'#51616a');box(c,i,-39,19,15,black);
    box(c,i,-32,7,8,tint);box(c,i+9,-36,5,12,'#dc9d68');
    box(c,i,-13,16,6,'#465566');
  }
  pathInk(c,[[-r,-67],[r,-67],[r+8,-48],[-r-8,-48]],'#713331');
  for(let j=-r;j<r;j+=12)line(c,j,-66,j+j/r*8,-48,'#bb5d3d',5);
  box(c,-r-6,-51,b.w+12,6,tint);box(c,-r-5,-51,b.w+10,2,sun);
  for(const s of sides){
    const x=(r-5)*s;
    box(c,x-5,-116,10,106,black);box(c,x-2,-113,4,98,tint);
    flare(c,x,-52,54,tint+'83');
  }
}

// A white roofline. The red trail remains readable without any signage.
const ice='#c5dfea', blue='#1687c2', cloud='#82bade', steel='#446f8b', orange='#ff9817';
function fascia(c,r,h,tint){
  box(c,-r,-h,2*r,h,steel);
  box(c,-r+4,-h+6,2*r-8,h-12,ice);
  box(c,-r+8,-h+9,r*1.52,h-15,chalk);
  box(c,-r-4,-h-3,2*r+8,9,chalk);
  box(c,-r,-h+6,2*r,5,tint);
  box(c,-r+3,-9,2*r-6,5,'#6291aa');
}
function shard(c,r){
  const pane=[[-r,-24],[-r+9,-207],[15,-286],[r-6,-195],[r,-24]];
  pathInk(c,pane,chalk);
  pathInk(c,[[-r+7,-37],[-r+14,-199],[9,-270],[-12,-41]],'#8be1f8');
  pathInk(c,[[-5,-38],[16,-266],[r-14,-192],[r-8,-42]],blue);
  pathInk(c,[[-r+13,-122],[6,-243],[0,-198],[-r+10,-67]],'#c5f7ff');
  pathInk(c,[[16,-244],[r-14,-178],[r-10,-140],[14,-204]],cloud);
  for(let i=0;i<8;i++){
    const y=-185+i*19;
    line(c,-r+14,y,9-i*2.7,y-14,chalk,4);
    line(c,9-i*2.7,y-14,r-10,y,chalk,3);
  }
  for(const s of sides)line(c,s*r*.55,-38,s*r*.46+6,-226,'#ffffff8d',3);
  fascia(c,r,59,blue);
  for(let x=-r+13;x<r-17;x+=23){
    box(c,x,-38,17,28,blue);box(c,x,-38,17,9,cloud);
  }
  box(c,-12,-50,24,44,red);box(c,-8,-46,16,6,'#ffb9b4');
}
function crane(c,r){
  const x=-r*.35;
  box(c,x-17,-210,34,205,orange);box(c,x-11,-203,22,179,ice);
  for(let j=0;j<7;j++){
    const y=-194+23*j;
    line(c,x-12,y,x+12,y+23,orange,5);line(c,x+12,y,x-12,y+23,orange,5);
  }
  const span=r+38;
  for(let j=-r;j<span-9;j+=19){
    line(c,j,-173,j+12,-192,orange,4);line(c,j+12,-192,j+19,-173,orange,4);
  }
  for(const y of [-197,-174])box(c,-r,y,span+r,6,orange);
  for(const u of [-r,span])line(c,u,-196,x,-229,steel,2);
  box(c,x-6,-232,12,52,orange);box(c,x-7,-235,14,7,red);
  box(c,x+17,-178,31,34,orange);box(c,x+20,-173,25,20,steel);
  box(c,x+20,-173,8,20,cloud);
  for(const u of [span-23,span-16])box(c,u,-169,2,76,slate);
  dot(c,span-19,-88,7,orange);line(c,span-19,-84,span-19,-71,steel,3);
  pathInk(c,[[span-19,-77],[span-24,-71],[span-22,-66],[span-14,-69]],slate,3);
  fascia(c,r*.8,45,red);
}
function rooftopProp(c,b){
  const r=b.w/2,id=b.id;
  if(id==='shard')return shard(c,r);
  if(id==='hoist')return crane(c,r);
  if(id==='ramp'||id==='walkway'){
    const h=id==='ramp'?62:116;
    pathInk(c,[[-r,-5],[-r,-h*.5],[r*.3,-h],[r,-h*.81],[r,-5]],steel);
    pathInk(c,[[-r,-5],[-r,-h*.5],[r*.3,-h],[r,-h*.81],[-r*.37,-8]],red);
    for(let i=0;i<5;i++){
      const x=-r+r*i*.25,y=-h*(.5+i*.094);
      line(c,x,y,x+r*.57,y+14,'#ff8b76',3);
    }
    return;
  }
  if(id==='posts'||id==='drums'){
    for(let i=-1;i<=1;i++) {
      const x=i*r*.58,h=i?91:123;
      box(c,x-7,-h,14,h,steel);box(c,x-6,-h,9,h,ice);
      box(c,x-7,-h+6,14,26,red);lens(c,x,-h,7,4,chalk);
      box(c,x-4,-h+6,3,26,'#ffb7a7');
    }
    fascia(c,r,32,red);
    return;
  }
  if(id==='fan'||id==='vent'||id==='air'){
    fascia(c,r,86,blue);
    const n=id==='air'?2:1;
    for(let i=0;i<n;i++) {
      const x=n===1?0:(i-.5)*r;
      dot(c,x,-44,31,ice);dot(c,x,-44,28,steel);
      c.save();c.translate(x,-44);
      for(let j=0;j<7;j++){
        c.rotate(TAU/7);
        pathInk(c,[[-2,0],[5,-24],[-5,-21],[-9,-13],[1,1]],cloud);
      }
      dot(c,0,0,7,chalk);
      for(const size of [13,20,26])dot(c,0,0,size,'#bae4ee',1.2);
      c.restore();
    }
    return;
  }
  if(id==='antenna'||id==='relay'){
    for(const s of sides){
      const x=r*s*.51,h=s===1?122:175;
      box(c,x-3,-h,6,h,steel);box(c,x-3,-h,3,h,chalk);
      for(let i=0;i<4;i++)box(c,x-11,-h+24+i*12,22,4,steel);
      dot(c,x,-h,5,red);
    }
  }
  const tall=id==='ice',h=tall?188:id==='heli'?80:97;
  fascia(c,r,h,tall?blue:red);
  if(tall){
    for(let y=-h+17;y<-48;y+=22){
      box(c,-r+11,y,b.w-22,16,blue);
      for(let i=-r+19;i<r-10;i+=18)box(c,i,y,5,16,ice);
      box(c,6,y,r-17,16,'#c7eaf593');
    }
    box(c,-r+12,-h+13,13,h-30,red);
  } else {
    for(let x=-r+11;x<r-20;x+=17)box(c,x,-h+21,10,h-40,cloud);
    box(c,-18,-h+19,36,h-27,red);
    box(c,8,-h*.42,4,7,chalk);
    if(id==='heli'){
      box(c,-r+66,-65,8,41,chalk);box(c,-r+98,-65,8,41,chalk);
      box(c,-r+66,-48,40,9,chalk);
    }
  }
}

// Méridiana. The large dial is held at noon while its mechanism runs.
function gear(c,x,y,r,n,tint,angle=0){
  c.save();c.translate(x,y);c.rotate(angle);
  for(let i=0;i<n;i++){
    c.rotate(TAU/n);
    const w=TAU*r/n*.54;
    box(c,-w/2,-r,w,r*.19,tint);
    box(c,-w/2,-r,w,2,gold);
    if(i%3===0)box(c,-w*.31,-r*.77,w*.62,r*.7,tint);
  }
  dot(c,0,0,r*.78,'#6a4026',r*.21);
  dot(c,0,0,r*.8,tint,r*.15);
  dot(c,0,0,r*.83,'#ffecaa',1.8);
  dot(c,0,0,r*.27,oak);dot(c,0,0,r*.21,tint);dot(c,0,0,r*.11,black);
  c.restore();
}
function regalia(c,x,y,w,h){
  pathInk(c,[[x-w,y],[x+w,y],[x+w,y+h-9],[x,y+h],[x-w,y+h-9]],gold);
  pathInk(c,[[x-w+2,y],[x+w-2,y],[x+w-2,y+h-11],[x,y+h-3],[x-w+2,y+h-11]],lapis);
  dot(c,x,y+h*.47,w*.56,gold,2);
  line(c,x,y+5,x,y+h-8,gold,2);line(c,x-w+5,y+h*.47,x+w-5,y+h*.47,gold,2);
}
function arcade(c,r,h){
  box(c,-r,-h,2*r,h,oak);
  box(c,-r+4,-h+6,2*r-8,h-12,'#233149');
  const n=Math.max(2,Math.floor(r*2/33)),step=(2*r-16)/n;
  for(let i=0;i<=n;i++){
    const x=-r+8+i*step;
    if(i<n){
      const u=x+step/2,y=-h+13+step/2;
      dot(c,u,y,step*.5,brass);
      dot(c,u,y,step*.42,black);
      box(c,x+3,y,step-6,-y-10,black);
      box(c,u-2,y-5,4,9,gold);flare(c,u,y,18,'#ffad546e');
    }
    box(c,x-4,-h+22,8,h-26,'#784a25');
    box(c,x-3,-h+22,3,h-28,gold);
    box(c,x-6,-h+19,12,8,brass);box(c,x-6,-h+19,12,2,gold);
  }
  for(const y of [-h,-11]){
    box(c,-r-4,y,2*r+8,12,'#693b25');
    box(c,-r-4,y,2*r+8,4,gold);
    box(c,-r-2,y+7,2*r+4,2,brass);
  }
}
function dome(c,x,y,r){
  dot(c,x,y,r,brass);dot(c,x,y,r-5,'#193d61');
  for(const s of [-1,0,1])lens(c,x,y,r*(.62+s*.22),r,gold,1.4);
  box(c,x-3,y-r-15,6,16,brass);dot(c,x,y-r-15,5,gold);
  for(let i=-1;i<=1;i++)box(c,x-r-4,y+i*4,r*2+8,4,i===0?oak:gold);
}
function astrolabe(c,x,y,r){
  c.save();c.translate(x,y);
  for(const [m,col] of [[1,oak],[.96,gold],[.93,brass],[.87,'#122a47'],[.7,gold],[.66,'#263f66']])dot(c,0,0,r*m,col);
  for(let i=0;i<48;i++){
    c.rotate(TAU/48);
    box(c,-1,-r*.84,i%4?2:3,r*(i%4?.07:.14),gold);
    if(i%4===0){
      pathInk(c,[[0,-r*.66],[-4,-r*.26],[4,-r*.26]],brass);
      dot(c,0,-r*.55,3,sun);
    }
  }
  for(const s of sides){
    c.save();c.rotate(.61*s);lens(c,0,0,r*.38,r*.63,gold,1.7);c.restore();
  }
  dot(c,0,0,r*.35,'#c28742');dot(c,0,0,r*.27,gold);
  box(c,-2,-r*.82,4,r*.82,sun);
  pathInk(c,[[0,-r*.88],[-6,-r*.65],[6,-r*.65]],sun);
  dot(c,0,0,r*.16,sun);dot(c,0,0,r*.085,brass);
  flare(c,0,0,r*.86,'#ffbf3d5a');
  c.restore();
}
function weight(c,x,y,h){
  box(c,x-2,y,4,h,oak);box(c,x-1,y,2,h,gold);
  for(let i=3;i<h-8;i+=9)lens(c,x,y+i,3,5,brass,2);
  lens(c,x,y+h,12,20,brass);box(c,x-12,y+h,24,17,lapis);
  lens(c,x,y+h+16,12,6,brass);
  for(const v of [-10,0,14])box(c,x-13,y+h+v,26,4,gold);
  box(c,x-7,y+h-15,3,34,sun);
}
function clockCity(c,b){
  const r=b.w/2,id=b.id;
  if(id==='astrarium'){
    for(const s of sides){
      const x=s*96;
      box(c,x-8,-188,16,163,oak);box(c,x-5,-190,5,155,brass);
      box(c,x-3,-195,2,155,sun);
      dot(c,x,-195,7,gold);
      gear(c,s*74,-70,43,21,brass);
      gear(c,s*46,-42,23,15,gold);
    }
    box(c,-129,-179,258,8,oak);box(c,-129,-179,258,3,gold);
    for(const s of sides){
      line(c,39*s,-224,114*s,-180,gold,2);
      dot(c,s*118,-177,6,gold);
      weight(c,s*119,-174,s<0?53:72);
    }
    astrolabe(c,0,-141,88);
    arcade(c,r,58);
    for(const s of [-1,0,1])regalia(c,s*87,-56,14,49);
  } else if(id==='chapel'||id==='court'||id==='hours'){
    const h=id==='hours'?57:126;
    dome(c,0,-h-8,r*.52);arcade(c,r*.66,h+6);
    if(h>60){
      astrolabe(c,0,-h+32,36);
      for(const s of sides)regalia(c,s*r*.56,-h+13,11,45);
    }
    arcade(c,r,53);
  } else if(id==='escapement'||id==='winder'){
    for(const s of sides){
      const x=r*.67*s;
      dome(c,x,-128,21);
      box(c,x-15,-125,30,109,oak);
      box(c,x-13,-124,26,101,lapis);
      regalia(c,x,-114,12,42);
      box(c,x-16,-128,32,5,gold);
    }
    if(id==='escapement'){
      gear(c,0,-88,49,21,brass);
      astrolabe(c,0,-88,24);
      gear(c,32,-45,22,12,gold);
    }else{
      box(c,-r,-146,2*r,6,gold);
      for(let i=-1;i<=1;i++)weight(c,i*27,-144,61+17*i);
    }
    arcade(c,r,57);
  } else if(id==='glass'||id==='counter'||id==='case'){
    if(id==='case'){
      // Twin cogs turn the lower glass on its two lateral trunnions.
      for(const d of sides){
        box(c,d*40-5,-108,10,88,oak);
        gear(c,d*38,-68,19,12,brass);
        dot(c,d*40,-108,6,sun);
      }
      box(c,-41,-117,82,9,brass);
      box(c,-39,-117,78,3,sun);
      astrolabe(c,0,-128,21);
    }
    box(c,-r*.55,-103,r*1.1,89,lapis);
    for(const s of sides)box(c,r*.48*s-3,-104,6,74,gold);
    for(const [y,v,shade] of [[-98,-65,'#86ddff'],[-34,-65,sky]]){
      pathInk(c,[[-r*.37,y],[r*.37,y],[0,v]],shade);
      line(c,0,y,0,v,sun,2);
    }
    box(c,-r*.63,-107,r*1.26,9,brass);box(c,-r*.63,-108,r*1.26,4,sun);
    arcade(c,r,38);
  } else {
    if(id==='dial'||id==='press')astrolabe(c,0,-72,r*.48);
    else for(const i of [-1,0,1])gear(c,i*r*.6,i===0?-69:-52,r*(i?.33:.39),15,i?brass:gold);
    arcade(c,r,51);
  }
}

// Aevum's stations all announce midnight. The number of lit date panes,
// the crown and the light distinguish four incompatible histories.
function midnightDial(c,x,y,r,tint){
  dot(c,x,y,r,black);dot(c,x,y,r-3,tint);dot(c,x,y,r-5,'#182539');
  c.save();c.translate(x,y);
  for(let i=0;i<12;i++){
    c.rotate(TAU/12);
    box(c,-1,-r+6,3,i%3?4:6,tint);
  }
  box(c,-2,7-r,4,r-7,chalk);
  dot(c,0,0,4,tint);
  c.restore();
}
function stack(c,x,y,w,h,tint,shade,n){
  box(c,x-w/2,y-h,w,h,black);
  box(c,x-w/2+3,y-h+5,w-6,h-6,shade);
  box(c,x-w/2+3,y-h+4,3,h-6,tint+'80');
  box(c,x-w/2,y-h,w,3,tint);
  box(c,x+w*.17,y-h+7,w*.22,h-12,'#080e2180');
  for(let j=0;j<h-23;j+=14)for(let i=0;i<w-9;i+=9) {
    const hue=(i+j+n)%7<3?tint:slate;
    box(c,x-w/2+6+i,y-h+j+10,4,8,hue);
    if(hue===tint)box(c,x-w/2+6+i,y-h+j+10,3,3,sun);
  }
}
function station(c,r,i){
  const hue=colors[i],base=sections[i];
  for(const s of sides){
    const x=r*.72*s,h=[137,170,157,122][i]+s*8;
    if(i===0){
      pathInk(c,[[x-14,-h],[x,-h-46],[x+14,-h]],base);
      box(c,x-1,-h-58,2,43,hue);
    }else if(i===1){
      box(c,x-8,-h-30,16,30,slate);
      for(let j=0;j<3;j++)box(c,x-10,-h-30+j*8,20,3,hue);
    }else if(i===2){
      line(c,x,-h-41,x,-h,hue,5);dot(c,x,-h-41,4,sky);
      line(c,x-8,-h-28,x-8,-h,hue,2);
    }else{
      box(c,x-5,-h-64,11,69,black);box(c,x-2,-h-61,3,62,hue);
      dot(c,x,-h-67,4,coral);
    }
    stack(c,x,-40,r*.44,h-40,hue,base,i);
  }
  if(i===0){
    dot(c,0,-169,r*.48,base);
    lens(c,0,-169,r*.43,r*.46,hue,2);
    line(c,0,-229,0,-169,hue,3);
  } else if(i===1){
    for(let n=-2;n<=2;n++)stack(c,n*14,-165,13,56-Math.abs(n)*11,hue,base,n);
    box(c,-r*.78,-159,r*1.56,6,hue);
  } else if(i===2){
    pathInk(c,[[-45,-140],[0,-269],[46,-140]],base);
    for(let x=-2;x<=2;x++)line(c,x*13,-172,x*5,-254+Math.abs(x)*22,hue,3);
  }else{
    stack(c,0,-161,33,57,hue,base,i);
    dot(c,0,-217,14,black);dot(c,0,-217,11,hue,3);
    for(const s of sides)line(c,0,-211,s*r*.72,-161,hue,2);
  }
  stack(c,0,-41,r*1.22,131,hue,base,i);
  for(const s of sides){
    const x=s*r*.69;
    pathInk(c,[[x-9,-114],[x+9,-114],[x+9,-51],[x,-60],[x-9,-51]],base);
    line(c,x,-114,x,-66,hue,2);dot(c,x,-94,6,base);dot(c,x,-94,6,hue,2);
  }
  flare(c,0,-124,r*.87,hue+'52');
  midnightDial(c,0,-121,44,hue);
  box(c,-31,-80,62,18,black);
  for(let n=0;n<=i;n++)box(c,n*13-i*6.5-4,-76,8,11,hue);
  box(c,-r,-60,r*2,60,black);
  box(c,-r-4,-60,r*2+8,5,hue);
  for(let j=-2;j<=2;j++){
    const x=j*r*.384,w=r*.32;
    box(c,x-w/2,-51,w,46,base);
    box(c,x-w/2+3,-43,w-6,32,black);
    box(c,x-w/2+3,-42,w-6,8,hue);
    box(c,x-1,-42,2,31,base);
    box(c,x-w/2,-9,w,3,hue+'80');
    flare(c,x,-40,29,hue+'64');
  }
}
function carriage(c,r,tint,shade){
  for(const s of sides){
    box(c,s*r*.61-22,-21,44,19,black);
    for(const t of sides)dot(c,s*r*.61+t*12,-10,8,slate);
  }
  pathInk(c,[[-r,-15],[-r,-60],[12-r,-81],[r-13,-81],[r,-65],[r,-15]],black);
  box(c,-r+5,-66,r*2-10,46,shade);box(c,-r+4,-28,r*2-8,5,tint);
  box(c,-r+15,-77,r*2-29,3,tint);
  for(let x=-r+11;x<r-26;x+=23){
    box(c,x,-68,19,32,black);box(c,x+3,-63,13,19,tint);
    box(c,x+4,-48,11,4,'#0e20358a');box(c,x+4,-61,4,11,sun);
  }
  box(c,-15,-69,30,53,slate);box(c,-9,-64,17,21,black);
  box(c,-2,-66,3,48,tint);
  flare(c,0,-56,r*.65,tint+'36');
}
function capital(c,b){
  const i=nation(b.x),tint=colors[i],base=sections[i],r=b.w/2;
  if(b.id.endsWith('-station'))return station(c,r,i);
  if(['car','train'].includes(b.id))return carriage(c,r,tint,base);
  if(b.kind==='turbine'){
    for(const s of sides)box(c,s*r*.61-3,-85,6,78,tint);
    stack(c,0,-5,r,118,tint,base,b.x);
    box(c,-r*.47,-147,r*.94,83,black);
    for(let n=0;n<3;n++) {
      const hue=n===0?coral:n===1?tint:slate;
      dot(c,0,-131+25*n,10,hue);dot(c,-2,-133+25*n,4,'#ffffff90');
    }
    box(c,-r,-25,b.w,25,black);box(c,-r,-24,b.w,4,tint);
  }else{
    stack(c,0,-8,b.w,91,tint,base,b.x);
    midnightDial(c,0,-74,33,tint);
    box(c,-r,-36,b.w,36,black);
    for(let x=-r+6;x<r-9;x+=14)box(c,x,-28,9,16,tint);
  }
}

function crossing(c,b,u){
  const r=b.w/2-6;
  const tint=u===RAIN?apricot:u===ROOF?red:u===NOON?gold:sky;
  for(const s of sides){
    const x=r*s;
    const h=u===ROOF?51:89;
    box(c,x-7,-h,14,h,u===ROOF?ice:black);
    box(c,x-4,-h+6,7,h-12,tint);
    box(c,x-9,-11,18,11,u===NOON?brass:slate);
    if(u===NOON){
      gear(c,x,-86,17,12,brass);
      box(c,x-9,-35,18,18,lapis);
    }
    const led=b.opened?'#68fbb3':coral;
    box(c,x-5,-h-9,10,9,led);
    flare(c,x,-h-4,17,led+'96');
  }
  if(b.opened)return;
  if(u===ROOF){
    for(const y of [-47,-21]){
      box(c,-r,y,r*2,14,red);
      for(let x=-r+7;x<r-9;x+=17)line(c,x,y,x-5,y+13,chalk,7);
    }
  }else if(u===RAIN){
    slats(c,-r+4,-74,r*2-8,72,'#3f5460');
    neon(c,-r+5,-55,r*2-10,32,coral);
    for(let i=-1;i<=1;i++)line(c,i*19-6,-30,i*19+6,-48,coral,6);
  }else if(u===NOON){
    box(c,-r,-76,2*r,8,brass);
    for(let x=-r+11;x<r;x+=14){
      box(c,x,-74,5,64,oak);box(c,x,-74,2,64,gold);
      pathInk(c,[[x-3,-14],[x+7,-14],[x+2,0]],gold);
    }
    regalia(c,0,-74,17,60);box(c,-r,-19,2*r,6,brass);
  }else{
    box(c,-r,-74,r*2,74,'#121430af');
    for(let i=0;i<4;i++) {
      const x=-r+i*r*.5;
      box(c,x+3,-70,r*.5-5,64,sections[i]);
      pathInk(c,[[x+9,-7],[x+15,-27],[x+11,-38],[x+16,-69]],colors[i],4);
    }
    box(c,-r,-77,r*2,7,sky);
    midnightDial(c,0,-39,23,sky);
  }
}

function paint(c,b,u){
  if(b.id==='pass')crossing(c,b,u);
  else if(u===RAIN)neonCity(c,b);
  else if(u===ROOF)rooftopProp(c,b);
  else if(u===NOON)clockCity(c,b);
  else capital(c,b);
}

// Static tile art is cached separately from motion. Keep the two gate states
// independent, including when both are sampled for one studio export.
const textures=new WeakMap();
function prop(c,room,b,time=0,{player,reducedMotion}={}){
  c.save();
  c.translate(b.x,b.y+FOOT+b.h/2);
  if(player&&player.y<b.y&&player.y>b.y-280&&Math.abs(player.x-b.x)<b.w/2+27)c.globalAlpha*=.35;
  if(!b.opened)lens(c,2,-4,b.w*.54,16,room.universe===ROOF?'#38709366':'#070a1d78');
  let group=textures.get(c);
  if(!group||group.u!==room.universe){
    group={u:room.universe,images:new Map()};
    textures.set(c,group);
  }
  const key=b.opened?'open':b.id,mid=Math.ceil(b.w/2)+65;
  let img=group.images.get(key);
  if(!img&&c.canvas?.ownerDocument) {
    const layer=c.canvas.ownerDocument.createElement('canvas');
    layer.width=2*mid;layer.height=356;
    const brush=layer.getContext('2d');
    if(brush){
      brush.translate(mid,305);
      paint(brush,b,room.universe);
      img=layer;
      group.images.set(key,img);
    }
  }
  if(img)c.drawImage(img,-mid,-305);
  else paint(c,b,room.universe);
  const t=reducedMotion?0:time;
  if(b.id==='astrarium'){
    gear(c,-87,-60,19,12,brass,t*.48);
    gear(c,87,-60,19,12,brass,-t*.48);
  } else if(b.id==='iris'){
    box(c,-109,-186+(t*22)%102,218,3,'#c9ffff47');
  } else if(b.id==='hoist'){
    flare(c,-b.w*.175,-230,18+Math.sin(t*3)*6,'#ff432266');
  } else if(b.id.endsWith('-station')){
    flare(c,0,-121,17+12*Math.sin(t+b.x),'#edfaff59');
  }
  c.restore();
}
function air(c,room,layout,time=0,{reducedMotion}={}){
  const t=reducedMotion?0:time;
  c.save();c.translate(0,FOOT);
  if(room.universe===RAIN){
    for(let i=0;i<9;i++){
      const x=i*356%1770+90,y=i*331%660+245;
      for(let j=0;j<4;j++){
        const f=(t*.15+i*.43+j*.25)%1;
        lens(c,x-f*32,y-f*112,32+f*72,14+f*13,'#b2ccda10');
      }
    }
    c.beginPath();
    for(let i=0;i<530;i++){
      const y=(i*677+t*(361+i%14*11))%1200,x=i*711%2030-y*.098;
      c.moveTo(x,y);c.lineTo(x-2,y+15);
    }
    c.strokeStyle='#c8e9ff66';c.lineWidth=1;c.stroke();
    for(let i=0;i<70;i++){
      const f=(t*1.35+i*.71)%1;
      lens(c,i*577%1840,i*389%1030+38,2+f*11,1+f*4,'#a5e5ff51',1);
    }
  } else if(room.universe===ROOF){
    for(let i=0;i<8;i++){
      const x=i*913%2080-(t*24)%2400,y=105+i*129;
      for(const u of [x,x+2400])pathInk(c,[[u,y],[u+64,y],[u-94,y+122],[u-161,y+122]],'#70a3c413');
    }
    for(let i=0;i<36;i++){
      const x=(i*227+t*86)%1930,y=i*593%1040;
      line(c,x,y,x+29,y-6,'#ffffffaa',2);
    }
  }else if(room.universe===NOON){
    c.save();c.translate(820,743);c.scale(1,.51);
    // One tooth at a time. The solar face above the street never moves.
    c.rotate(Math.floor(t)*TAU/60);
    line(c,0,0,0,-135,'#ffef9fcc',4);dot(c,0,-135,6,gold);
    c.restore();
    for(let i=0;i<111;i++){
      const x=i*319%1870+10*Math.sin(t+i),y=(i*159+t*21)%1120;
      box(c,x,y,3,3,'#f8d579c2');
      if(i%4===0)box(c,x-2,y+1,7,1,sun);
    }
  }else{
    for(const [i,x] of cuts.entries())for(let j=0;j<39;j++){
      const y=1140-(j*379+t*(37+i*11))%1140;
      box(c,x+Math.sin(j*23+t*.7)*42,y,3,3+j%3,sky);
    }
    for(let i=0;i<4;i++){
      const x=[371,664,1040,1334][i],y=565+((t*.39+i*.18)%1)*253;
      lens(c,x,y,22,10,colors[i]+'af',2);
    }
  }
  c.restore();
}

export default {
  [RAIN]:{
    plan:avenues,ground,prop,air,
    brief:'Los Angeles, 2019. Au nord le tram longe les gradins des tours. Des venelles en biais percent la rue des enseignes et descendent vers le canal. Au centre, un œil ambré balaie la chaussée mouillée. Les reflets des panneaux traversent les caniveaux. Deux cheminées encadrent le raccourci de l’est.',
    sprites:{
      iris:'Écran de la rétine. Pupille ambrée cernée de turquoise, double reflet blanc et trame horizontale sur une montagne de bureaux en gradins. Cantine sous la corniche.',
      planet:'Publicité des anneaux. Planète orange sous un anneau oblique couleur corail, balayage vidéo et froides baguettes lumineuses sur la façade de nuit.',
      tower:'Tour des trois flacons. Enseigne verticale à fond noir portant trois éclats d’ambre aux bagues claires. Éventaire couvert de tôle et fenêtres orange.',
      coil:'Cheminées du tramway. Trois sorties de vapeur larges et étagées aux bouches elliptiques, cerclages charbon et feux d’obstacle rouges.',
      east:'Immeuble des archives. Six terrasses en retrait, cornières d’acier pâle et fenêtres minuscules sous deux antennes équipées de feux rouges.',
      vent:'Extraction ouest. Trois conduits serrés dont le plus haut émerge au centre, crépine frontale et faible lueur bleue sous les rebords.',
      pump:'Pompe du viaduc. Tubulures cannelées de hauteurs inégales, bagues métalliques et grille d’aspiration à lames obliques sur socle noir.',
      pass:'Rideau du passage couvert. Volet mécanique sombre et trois traits obliques en néon rouge. Une fois relevé, seuls les montants ambrés aux voyants verts restent visibles.',
      arcade:'Galerie du canal. Fenêtres en cascade, auvent cuivré plissé et devantures aux cadres bleus. Une rampe verticale éclaire chaque angle.',
      stacks:'Bureaux du quai. Petit volume pyramidal sombre percé de rangées de fenêtres couleur miel et de hublots noyés dans le brouillard.',
      diner:'Cantine des chauffeurs. Comptoir bas à lampes couleur abricot sous une marquise striée de rouille, petites tours de service sur le toit.',
      taxi:'Taxi suspendu. Long capot safran, vitre panoramique à montant central et deux patins noirs décollés de la rue sous une lueur bleue.',
      fumes:'Évent du canal. Colonnes de métal cannelé terminées par des ouvertures ovales, marqueurs rouges au ras des cheminées et socle ajouré.',
      news:'Kiosque des éditions de nuit. Petite vitrine glacée entre deux tubes bleu pâle, étroite tôle rouge plissée et antennes en retrait.'
    }
  },
  [ROOF]:{
    plan:skyline,ground,prop,air,
    brief:'Les toits blancs de la Cité s’étagent autour d’une flèche vitrée. La trace rouge suit les diagonales du bord ouest, vire au nord entre deux antennes puis plonge vers la terrasse est. Une barrière ouvre une liaison plus directe au pied de la grue. Les verrières bleues laissent voir les étages inférieurs.',
    sprites:{
      shard:'Flèche de verre. Deux pans vitrés asymétriques convergent à la pointe. Nervures blanches inclinées sur un pan bleu vif et un pan turquoise, entrée rouge en pied.',
      hoist:'Grue de chantier. Treillis orange en croix, contreventements tendus vers la flèche, cabine de verre et crochet au bout de deux câbles fins.',
      ice:'Tour de bureaux. Bande verticale rouge sur façade immaculée. Les baies en bandeau alternent reflets bleus et montants de béton clair.',
      air:'Centrale de ventilation. Deux grandes turbines encastrées dans un caisson blanc, pales bleu acier et cercles fins de protection.',
      relay:'Toit des transmissions. Antennes à traverses décalées, diodes de balisage et large accès de maintenance rouge dans un volume blanc.',
      antenna:'Poste de réception nord. Deux longs mâts blancs et gris de hauteurs différentes, quatre barreaux par mât, porte rouge entre les ailettes bleutées.',
      walkway:'Inclinaison de service. Volume haut et mince, longue pente rouge à rainures pâles sur une face latérale bleu pétrole.',
      drums:'Échappements de la tour. Trois tubes aux reflets clairs et colliers écarlates rangés par hauteur sur une traverse blanche.',
      pass:'Barrière de maintenance. Deux traverses rouges hachurées de bandes blanches. Lors du déverrouillage elles disparaissent, laissant deux balises basses à feu vert.',
      posts:'Piliers du raccourci. Trois bornes de ventilation blanches émergent d’un socle rouge. Un cerclage vermillon souligne chaque couvercle.',
      fan:'Aération du toit sud. Turbine à sept pales gris bleu sous trois arceaux circulaires, logée dans un discret boîtier blanc à bande bleue.',
      ramp:'Rampe rouge. Plan incliné strié de cinq bandes claires, rupture de pente en haut à droite et paroi latérale en tôle bleu gris.',
      heli:'Hangar de l’héliport. Face blanche horizontale, nervures bleu azur, repère de piste sur la gauche et battant de secours très rouge.',
      crate:'Coffre technique. Caisson carré à parois blanches lisses. Une trappe rectangulaire rouge vif interrompt les ailettes verticales.',
      vent:'Ventilateur de rive. Sept pales couleur ciel dans une cage à anneaux concentriques. Traverse bleue sous le couronnement blanc.'
    }
  },
  [NOON]:{
    plan:meridian,ground,prop,air,
    brief:'À Méridiana, la Place aux Mille Cadrans forme un grand anneau polygonal autour d’une rose en lapis et laiton. Les rues des minutes et des heures se rejoignent sous le cadran du midi éternel. À l’ouest, la herse des deux sabliers ouvre la voie vers les arcades et la Loge des remonteurs.',
    sprites:{
      astrarium:'Horloge astronomique. Cadran solaire à quatre anneaux et aiguille figée à midi. Deux contrepoids suspendus, engrenages et trois bannières bleues sur la galerie basse.',
      escapement:'Loge de l’échappement. Pignon ajouré entre deux tourelles à dôme bleu. Cadran au centre du pignon et petites arches éclairées par-dessous.',
      winder:'Loge des remonteurs. Trois masses bleues cerclées de cuivre suspendues à des maillons de longueur croissante, entre deux coupoles à fanions.',
      chapel:'Chapelle des minutes. Coupole nervurée, petite horloge et bannières frappées du méridien sur deux étages d’arcades au couchant.',
      court:'Palais des comptes. Dôme de lapis aux nervures de laiton, disque solaire central et oriflammes encadrant une rangée de loges illuminées.',
      gears:'Différentiel du haut. Trois roues à rayons et dents carrées dans un bâti de pierre brune à ouvertures cintrées. Douille dorée sur l’axe central.',
      dial:'Cadran des aurores. Petite horloge de marine en laiton ajouré, deux orbites elliptiques se croisent sur le fond bleu, arcade basse.',
      counter:'Sablier de l’amont. Deux cônes de verre couleur azur s’effleurent entre deux montants dorés. Socle sculpté en loggias miniatures.',
      pass:'Herse du méridien. Grille de lances en laiton sous deux engrenages latéraux, bannière centrale bleu roi. Grille et bannière remontées, les axes encadrent la voie libre.',
      case:'Sablier de l’aval. Large châssis de bronze sur socle à arcatures. Deux nappes de sable bleu clair convergent sur un mince filet blanc. Encadrer la verrine de rouages et la coiffer d’un astrolabe.',
      glass:'Mesure de verre. Petit sablier dressé entre deux montants qui prennent la lumière au sommet et sur le rebord de la loge.',
      press:'Presse des heures. Instrument solaire à large disque doré derrière la frise des arches, étoile à douze pointes et graduations en relief.',
      springs:'Maison des ressorts. Grand engrenage jaune entre deux roues de bronze, moyeux sombres et reflets sur les dents au-dessus des loges.',
      balance:'Balancier du sud. Trio de roues ajourées posé sur une courte galerie. La roue claire domine deux plus petites aux reflets roux.',
      hours:'Bureau des heures libres. Coupole aplatie aux méridiens d’or, petite boule sur la flèche et quatre arches lumineuses au ras du sol.'
    }
  },
  [NIGHT]:{
    plan:midnight,ground,prop,air,
    brief:'La Capitale aux Quatre Minuits superpose quatre histoires séparées par trois fractures cyan. En façade, les gares ambre, jade, azur et vermillon indiquent toutes minuit. Les dates se lisent par groupes de un à quatre voyants. Deux faisceaux de rails se coupent dans la cour. La grille de correspondance rouvre le trajet direct vers le nord.',
    sprites:{
      'west-station':'Gare d’ambre. Deux poivrières et un dôme aux reflets de cuivre. Grande horloge arrêtée à minuit, un voyant de date et cinq baies lumineuses.',
      'mist-station':'Gare des brumes. Cheminées cannelées et couronne de tours industrielles dans une brume jade. Deux voyants verts et drapeaux ajourés autour du cadran.',
      'blue-station':'Gare d’azur. Haute flèche parcourue de filets cyan. Horloge de minuit entourée de fenêtres bleues, trois voyants et cinq portes sous marquise.',
      'red-station':'Gare rouge. Deux antennes de garde et grand anneau sommital sous haubans. Quatre témoins de date couleur braise sous l’aiguille verticale.',
      vault:'Sémaphore des archives. Trois lentilles dans une boîte noire sur petit fût d’acier et de brique, garde-corps latéraux aux reflets cuivrés.',
      press:'Imprimerie de nuit. Fronton portant une horloge cerclée de lumière froide au-dessus d’une rangée de vitres cyan et de fenêtres étroites.',
      post:'Balise de l’ouest. Étroit signal aux feux rouge et ambre entre deux jambages de métal éclairé et une semelle à bord doré.',
      signal:'Sémaphore de correspondance. Trois feux superposés rouge, jade et ardoise sur pilastre percé de minuscules fenêtres vertes.',
      pass:'Grille des quatre lignes. Quatre panneaux zébrés de fractures sous le cadran de minuit. Les panneaux et le cadran s’effacent à l’ouverture, les deux piliers restent bleus.',
      barrier:'Feux du terminus. Fût à étages rouges sous une tête noire à trois disques, montants orangés et socle bas à liseré incandescent.',
      train:'Rame de la deuxième date. Voiture vert bouteille à pavillon biseauté et double porte centrale. Des baies jade éclairent les bogies sombres.',
      car:'Rame de la troisième date. Caisse indigo sous un toit gris anguleux. Fenêtres à reflets glacés, double porte et bande bleu clair au-dessus des roues.',
      plaque:'Registre des témoins. Pavillon nocturne en maçonnerie violette, alignement d’ouvertures ambrées et horloge en façade sous une mince corniche.',
      dispatch:'Bureau des départs. Petite gare de brique rouge aux baies orange, cadran circulaire à douze graduations et arche de lumière sous le fronton.',
      lamp:'Feu de sortie. Long pylône rouge sombre terminé par trois lentilles rondes à éclats blancs. Liseré rouge orangé sur les côtés du fût.'
    }
  }
};
