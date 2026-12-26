// Six neighbourhoods. Every crossing, including the shortcut opened by the
// two relays, is drawn from the same world coordinates as the walkable graph.
import { path, block, run, site } from './mosaicStreetPlans.js';
import { STREET_ROUTES } from './mosaicStreetRoutes.js';
import { MOSAIC_PERSON_FOOT_OFFSET as FOOT } from './mosaicCityRuntime.js';

const SPACE='Futurama', SPRING='The Simpsons', PAINT='Jet Set Radio';
const COFFEE='Tokyo Ghoul', STORM='Back to the Future', THEATRE='Yakuza';

function pneumatic(){
  const loop=[[127,424],[127,288],[222,193],[387,193],[510,316],[646,316],
    [803,159],[1001,159],[1172,330],[1347,330],[1483,194],[1689,194],[1740,245]];
  return {
    landmarks:[
      block('bay','stacks',828,452,262,126),
      block('rings','stacks',531,436,192,132),
      block('spindle','turbine',1142,459,169,112),
      block('depot','kiosk',300,418,146,153),
      block('pipe','turbine',561,127,162,100),
      block('cargo','plinth',1221,142,189,118),
      block('capsule','turbine',1466,447,108,116),
      block('parcels','plinth',1643,404,138,178),
      block('pump','turbine',179,637,73,102),
      block('pass','gate',272,637,106,38),
      block('meter','turbine',365,637,73,102),
      block('desk','kiosk',217,924,170,92),
      block('hopper','turbine',591,917,155,108),
      block('skiff','plinth',1201,919,235,91),
      block('locker','kiosk',1507,929,163,75)
    ],
    paths:[
      path('tube',78,...loop),
      path('sort',67,[127,424],[127,490],[190,553],[410,553],[485,628],[606,628],[657,577],[1020,577],
        [1095,652],[1296,652],[1395,553],[1756,553],[1797,512],[1797,302],[1740,245]),
      path('lobby',61,[387,193],[406,213],[406,553]),
      path('cylinder',59,[646,316],[660,330],[660,577]),
      path('delivery',65,[1001,159],[1001,577]),
      path('lift',52,[1347,330],[1347,601]),
      path('belt',96,[92,720],[190,818],[488,818],[592,714],[1034,714],[1145,825],[1554,825],[1756,623],[1756,553]),
      path('tunnel',60,[272,553],[272,818]),
      path('lunar',55,[127,490],[92,525],[92,720]),
      path('express',68,[820,577],[820,1040]),
      path('collector',52,[1554,825],[1296,652],[1190,546],[1040,546],[1020,577]),
      path('dock',73,[1740,812],[1740,1040],[400,1040],[400,818]),
      path('hangar',59,[1554,825],[1669,825],[1740,812],[1756,623]),
      path('post',56,[485,628],[485,818]),
      path('exchange',56,[1034,714],[1357,714],[1357,1040])
    ],
    flow:run(...STREET_ROUTES[SPACE].slice(3),loop[2],loop[4],loop[6],loop[8],loop[10]),
    sites:[site('A',127,424,'Entrée des tubes','Tube inlet'),site('B',1740,1040,'Sortie du fret','Cargo exit')]
  };
}

function suburb(){
  const bus=[[118,285],[291,285],[378,198],[513,198],[649,334],[903,334],[1000,237],
    [1108,129],[1307,129],[1397,219],[1573,219],[1678,324],[1740,324]];
  return {
    landmarks:[
      block('orchard','stacks',529,439,191,145),
      block('home','stacks',855,450,247,132),
      block('lawn','stacks',1194,385,176,213),
      block('plant','turbine',756,134,144,122),
      block('oak','planter',194,434,109,153),
      block('school','kiosk',1497,428,169,147),
      block('stop','kiosk',1664,418,64,96),
      block('cedar','planter',320,446,76,139),
      block('garden','planter',247,676,139,145),
      block('yellow','plinth',578,919,232,101),
      block('blue','plinth',1195,919,219,94),
      block('sign','plinth',1058,914,48,67),
      block('hedge','planter',1574,639,85,134),
      block('pass','gate',1672,639,106,42),
      block('fence','planter',1777,639,100,132)
    ],
    paths:[
      path('school-run',78,...bus),
      path('estate',94,[118,285],[82,321],[82,505],[142,565],[550,565],[672,687],[1039,687],
        [1161,565],[1442,565],[1530,531],[1672,531]),
      path('express',82,[1672,531],[1672,715],[1575,812],[439,812],[341,812],[184,812],[82,710],[82,505]),
      path('subway',55,[378,198],[406,226],[406,565]),
      path('driveway',55,[649,334],[685,370],[685,687]),
      path('corner',57,[1397,219],[1356,260],[1356,565]),
      path('parks',55,[406,305],[387,324],[387,565],[432,610],[432,737],[357,812]),
      path('turn',64,[1000,237],[1046,283],[1046,683]),
      path('lawn',57,[432,662],[601,662],[753,812]),
      path('trail',50,[1104,622],[1279,797],[1279,812]),
      path('porch',51,[820,687],[820,1040]),
      path('plant-bus',66,[373,812],[373,1040],[1740,1040],[1740,775],[1672,715]),
      path('highway',66,[1740,245],[1740,476],[1672,531]),
      path('detour',62,[1740,423],[1879,562],[1879,703],[1770,812],[1740,812]),
      path('mailboxes',51,[1356,565],[1356,1040])
    ],
    flow:run(...STREET_ROUTES[SPRING].slice(3),bus[1],bus[3],bus[5],bus[7],bus[9]),
    sites:[site('A',118,285,'Terminus des écoliers','School terminus'),site('B',1740,1040,'Sortie du lotissement','Estate exit')]
  };
}

function skatepark(){
  const grind=[[180,245],[273,152],[571,152],[692,273],[936,273],[1083,126],
    [1259,126],[1417,284],[1600,284],[1740,144]];
  return {
    landmarks:[
      block('sound','stacks',855,451,223,136),
      block('board','kiosk',550,398,193,166),
      block('bus','plinth',1167,430,185,159),
      block('drain','turbine',810,122,140,121),
      block('high','stacks',251,441,162,128),
      block('turn','plinth',415,398,48,175),
      block('shop','kiosk',1616,432,138,140),
      block('pylon','turbine',1377,455,39,120),
      block('pass','gate',1450,443,103,43),
      block('drum','turbine',1522,443,31,116),
      block('mural','stacks',206,666,87,130),
      block('letters','kiosk',1719,651,68,70),
      block('ramp','plinth',594,916,193,93),
      block('rail','plinth',1161,914,230,82),
      block('lamp','turbine',263,906,69,101)
    ],
    paths:[
      path('railhead',69,...grind),
      path('rush',96,[91,683],[91,565],[418,565],[649,796],[1137,796],[1376,557],[1740,557]),
      path('graffiti',83,[318,823],[558,583],[1139,583],[1377,821],[1740,821]),
      path('banks',55,[180,245],[362,245],[362,565]),
      path('stair',62,[692,273],[692,617],[891,816],[1377,816]),
      path('bridge',62,[1083,126],[1029,180],[1029,583]),
      path('service',60,[1417,284],[1304,397],[1304,629]),
      path('grind',72,[1450,284],[1450,557],[1346,661],[1346,790]),
      path('poster',62,[1600,284],[1740,284],[1740,557]),
      path('east',77,[1740,144],[1740,245],[1817,322],[1817,736],[1740,812],[1740,1040],[155,1040],[91,976],[91,683]),
      path('loop',54,[1740,821],[1514,595],[1514,557]),
      path('trail',63,[318,823],[445,950],[445,1040]),
      path('power',76,[820,583],[820,1040]),
      path('north',58,[180,245],[91,334],[91,565]),
      path('spur',63,[1377,821],[1377,1040]),
      path('cross',64,[375,766],[479,662],[1330,662],[1489,821])
    ],
    flow:run(...STREET_ROUTES[PAINT].slice(3),grind[1],grind[3],grind[4],grind[6],grind[8]),
    sites:[site('A',180,245,'Rebord des quais','Platform ledge'),site('B',1377,1040,'Piste du dépôt','Depot lane')]
  };
}

function ward(){
  const route=[[162,245],[360,245],[360,119],[609,119],[609,243],[739,243],
    [739,292],[945,292],[945,144],[1222,144],[1222,274],[1563,274],[1563,151],[1724,151],[1740,245]];
  return {
    landmarks:[
      block('cafe','stacks',835,446,260,134),
      block('books','kiosk',525,430,192,170),
      block('glass','stacks',1154,428,200,163),
      block('tree','planter',277,403,132,142),
      block('bridge','kiosk',853,129,109,148),
      block('court','stacks',1373,435,78,133),
      block('pass','gate',1462,435,91,46),
      block('boxes','kiosk',1546,435,64,119),
      block('wing','stacks',1658,435,113,119),
      block('tower','turbine',267,632,89,126),
      block('cabinet','kiosk',1615,682,109,127),
      block('vines','planter',232,934,188,82),
      block('basin','plinth',630,910,156,97),
      block('shelter','kiosk',1132,916,197,91),
      block('vases','planter',1462,911,136,87)
    ],
    paths:[
      path('alleys',48,...route),
      path('stairs',44,[162,245],[162,536],[387,536],[387,586],[706,586],[706,659],[1005,659],
        [1005,579],[1321,579],[1321,534],[1663,534],[1663,577],[1740,577]),
      path('garden',45,[360,245],[387,272],[387,536]),
      path('mist',49,[609,243],[660,294],[660,586]),
      path('service',46,[945,292],[1005,352],[1005,579]),
      path('glass',46,[1301,274],[1301,579]),
      path('side',54,[1462,274],[1462,534]),
      path('lane',61,[162,536],[162,809],[387,809],[387,586]),
      path('corner',55,[387,809],[555,809],[622,742],[905,742],[988,825],[1321,825],[1321,579]),
      path('walk',53,[1321,825],[1531,825],[1531,534]),
      path('return',62,[820,659],[820,1040]),
      path('loft',46,[387,704],[571,704],[571,586]),
      path('tram',56,[1740,245],[1793,298],[1793,531],[1740,577],[1740,1040],[387,1040],[387,809]),
      path('basin',59,[1321,825],[1321,1040]),
      path('phone',55,[1531,825],[1680,825],[1740,765]),
      path('awning',47,[820,742],[995,742],[1102,635],[1321,635])
    ],
    flow:run(...STREET_ROUTES[COFFEE].slice(3),route[2],route[4],route[6],route[9],route[11]),
    sites:[site('A',162,245,'Passage des feuilles','Leaf passage'),site('B',1740,1040,'Impasse de la pluie','Rain alley')]
  };
}

function hill(){
  const promenade=[[180,245],[345,245],[456,134],[579,134],[678,233],[976,233],
    [1066,143],[1210,143],[1309,242],[1543,242],[1630,155],[1740,155],[1740,245]];
  return {
    landmarks:[
      block('clock','stacks',820,429,272,169),
      block('soda','kiosk',486,423,202,166),
      block('records','kiosk',1170,421,186,169),
      block('storm','turbine',821,111,170,104),
      block('flowers','kiosk',1482,412,177,177),
      block('motel','stacks',204,428,141,130),
      block('car','plinth',1690,483,133,66),
      block('left','planter',207,671,79,115),
      block('right','planter',1590,677,125,126),
      block('van','plinth',560,912,174,88),
      block('oak','planter',1329,927,89,90),
      block('pass','gate',1176,927,116,43),
      block('lamp','turbine',1083,927,66,119),
      block('post','turbine',347,929,65,112)
    ],
    paths:[
      path('shops',68,...promenade),
      path('avenue',89,[95,556],[1769,556],[1769,774],[1705,838],[189,838],[95,744],[95,556]),
      path('north',68,[180,245],[95,330],[95,556]),
      path('lot',65,[345,245],[345,556]),
      path('square',69,[678,233],[635,276],[635,556],[1176,838]),
      path('green',72,[976,233],[1014,271],[1014,556],[472,838]),
      path('flower',55,[1309,242],[1341,274],[1341,556]),
      path('lane',64,[1630,155],[1630,339],[1599,370],[1599,556]),
      path('boulevard',62,[1740,245],[1820,325],[1820,505],[1769,556]),
      path('promenade',58,[338,556],[338,838],[820,556],[1305,838],[1434,838],[1434,556]),
      path('clock',83,[820,556],[820,1040]),
      path('pavement',63,[338,702],[1434,702]),
      path('drive',73,[1176,838],[1176,1040]),
      path('entrance',71,[189,838],[189,1040],[1740,1040],[1740,812]),
      path('lower',62,[1434,838],[1434,1040])
    ],
    flow:run(...STREET_ROUTES[STORM].slice(3),promenade[1],promenade[3],promenade[5],promenade[7],promenade[9]),
    sites:[site('A',180,245,'Allée du fleuriste','Florist lane'),site('B',1740,1040,'Parking des utilitaires','Van parking')]
  };
}

function theatre(){
  const signs=[[178,245],[271,152],[438,152],[438,299],[589,299],[716,172],[939,172],
    [1073,306],[1204,306],[1332,178],[1536,178],[1536,267],[1740,267]];
  return {
    landmarks:[
      block('theatre','stacks',830,441,261,156),
      block('tower','stacks',540,441,182,156),
      block('karaoke','kiosk',1158,443,179,156),
      block('bar','kiosk',1491,448,180,144),
      block('pachinko','kiosk',211,411,147,155),
      block('posters','kiosk',353,439,81,135),
      block('gallery','stacks',1122,130,141,113),
      block('elevator','turbine',1667,454,71,99),
      block('lanterns','kiosk',300,659,90,81),
      block('club','kiosk',1631,687,126,103),
      block('west','turbine',587,924,90,120),
      block('pass','gate',691,924,106,40),
      block('east','turbine',767,924,36,110),
      block('noodles','kiosk',1129,916,163,94),
      block('box','kiosk',1475,916,160,103)
    ],
    paths:[
      path('district',63,...signs),
      path('theatre',116,[124,581],[691,581],[779,669],[1027,669],[1115,581],[1762,581]),
      path('alley',50,[178,245],[86,337],[86,543],[124,581]),
      path('west',52,[438,299],[418,319],[418,581]),
      path('tower',52,[716,172],[666,222],[666,581]),
      path('east',57,[939,172],[1014,247],[1014,669]),
      path('signs',50,[1332,178],[1332,581]),
      path('arch',58,[1740,245],[1740,559],[1762,581],[1762,790],[1740,812]),
      path('night',79,[124,581],[124,820],[343,820],[487,676],[729,676],[863,810],[1740,810]),
      path('back',62,[418,581],[418,817],[865,817],[1115,581]),
      path('lights',69,[1027,669],[1214,669],[1355,810]),
      path('plot',61,[1434,581],[1434,810]),
      path('stalls',61,[124,820],[124,949],[215,1040],[1740,1040],[1740,810]),
      path('shortcut',61,[691,817],[691,1040]),
      path('taxi',68,[1298,810],[1298,1040]),
      path('show',56,[889,669],[889,1040])
    ],
    flow:run(...STREET_ROUTES[THEATRE].slice(3),signs[2],signs[4],signs[6],signs[8],signs[10]),
    sites:[site('A',1740,245,'Boulevard des écrans','Screen boulevard'),site('B',215,1040,'Porte des taxis','Taxi gate')]
  };
}

const TAU=Math.PI*2;
const ink='#11162b', chalk='#fff9e8', cream='#ffdf95', steel='#537588', butter='#ffca40';
const mint='#37cbb7', sky='#71dffa', coral='#ff6753', navy='#224468', fern='#448848';
const slate='#394050', red='#ef2c44', blush='#fd367a', teal='#49ede1', violet='#65409d';
const lime='#baff20', orange='#ff922c', oak='#5b302c', caramel='#ce7b42', bronze='#ac7742';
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
function frame(c,x,y,w,h,tint,edge=ink,trim=3){
  box(c,x,y,w,h,edge);box(c,x+trim,y+trim,w-trim*2,h-trim*2,tint);
}
function face(c,pts,color,edge=ink,w=3){
  pathInk(c,pts,color);pathInk(c,[...pts,pts[0]],edge,w);
}
function orb(c,x,y,w,h,tint,trim=3,color=ink){
  lens(c,x,y,w,h,color);lens(c,x,y,w-trim,h-trim,tint);
}
function stripe(c,x,y,w,h,one,two,step){
  box(c,x,y,w,h,two);
  for(let i=0;i<w-step;i+=step)
    pathInk(c,[[x+i,y+h],[x+i+step*.39,y],[x+i+step*.92,y],[x+i+step*.53,y+h]],one);
}
function layers(c,layout,strokes){
  for(const [offset,color] of strokes)for(const road of layout.paths)
    pathInk(c,road.points,color,road.width+offset);
}
function dashed(c,points,width,color,paint,gap){
  c.save();c.lineCap='butt';
  c.setLineDash([paint,gap]);pathInk(c,points,color,width);c.restore();
}
function stripeRoad(c,layout,id,...strokes){
  const road=layout.paths.find(item=>item.id===id);
  if(!road)return;
  for(const [w,tint] of strokes)pathInk(c,road.points,tint,w);
}
function slab(c,room,w,h,colors,rnd,groove,edge){
  box(c,0,0,room.worldW,room.worldH,groove);
  for(let j=0;j<=room.worldH;j+=h)for(let k=0;k<room.worldW+w;k+=w){
    const x=k-(j/h%2)*w/2;
    box(c,x,j,w-2,h-2,colors[Math.floor(rnd()*colors.length)]);
    box(c,x+1,j,w-4,2,edge);
  }
}
function chevrons(c,x,y,angle,col,n=3){
  c.save();c.translate(x,y);c.rotate(angle);
  for(let i=0;i<n;i++)pathInk(c,[[i*13,-11],[i*13+7,0],[i*13,11]],col,5);
  c.restore();
}

// Translucent pneumatic tubes and diverging express lanes.
function spaceFloor(c,room,layout,rnd){
  slab(c,room,105,66,['#a0c1bb','#accec8','#a7c7c1'],rnd,'#628b83','#cce6db');
  for(let i=0;i<221;i++){
    const x=rnd()*room.worldW,y=rnd()*room.worldH;
    frame(c,x,y,32,14,'#5d8990','#67919a',2);
    for(let n=0;n<5;n++)box(c,x+4+n*5,y+3,2,8,'#92c4b8');
  }
  c.translate(0,FOOT);
  layers(c,layout,[[19,navy],[14,'#4c999b'],[7,'#e1fff1'],[2,'#83bdc3'],[-5,'#c7e9e3']]);
  for(const id of ['tube','belt','tunnel']){
    stripeRoad(c,layout,id,[52,'#2d6376'],[47,'#d9fff6'],[40,'#319fa9'],[34,'#5cdace'],[24,'#77f1df']);
    const road=layout.paths.find(p=>p.id===id);
    dashed(c,road.points,45,'#2a616d',2,74);
    dashed(c,road.points,38,'#e5ffff',1,75);
    pathInk(c,road.points,'#cdfcec',5);
  }
  for(const [x,y,r] of [[820,714,104],[127,424,45],[1001,577,52],[272,818,48],[1296,652,42],[1554,825,38],[803,159,55]]){
    c.save();c.translate(x,y);c.scale(1,.61);
    for(const [f,tint] of [[1,navy],[.96,chalk],[.91,steel],[.76,navy],[.68,'#86ffe9']])dot(c,0,0,r*f,tint);
    for(let i=0;i<16;i++){
      c.rotate(TAU/16);box(c,-2,-r*.91,5,r*.13,i%4?sky:cream);
    }
    dot(c,0,0,r*.5,'#45bcb2',3);
    c.restore();
  }
  for(const [x,y,a] of [[820,875,-1.57],[563,624,0],[1200,652,0],[1357,918,1.57],[400,960,1.57]])
    chevrons(c,x,y,a,navy);
}

function grass(c,room,rnd,calm){
  const field=calm?'#678153':'#9ecb56';
  box(c,0,0,room.worldW,room.worldH,field);
  const a=calm?'#425d3f':'#76b64a',b=calm?'#85995e':'#c6e762';
  for(let i=0;i<420;i++){
    lens(c,rnd()*room.worldW,rnd()*room.worldH,20+rnd()*113,11+rnd()*31,i%3?a+'4d':b+'39');
  }
  for(let i=0;i<5400;i++){
    const x=rnd()*room.worldW,y=rnd()*room.worldH;
    line(c,x,y,x+2,y-5,a,2);line(c,x-1,y,x-5,y-3,b,2);
    if(i%11===0){
      box(c,x+2,y-6,5,4,i%2?chalk:butter);box(c,x+3,y-5,2,2,coral);
    }
  }
}
function zebra(c,x,y,w,h,color){
  for(let i=0;i<w-9;i+=16)box(c,x+i,y,9,h,color);
}
function suburbFloor(c,room,layout,rnd){
  grass(c,room,rnd,false);
  c.translate(0,FOOT);
  for(const x of [529,855,1194,1497]){
    frame(c,x-39,455,78,112,'#e8c99a','#7f9957',3);
    for(let y=482;y<566;y+=21)box(c,x-34,y,68,2,'#c19c75');
  }
  layers(c,layout,[[24,'#4d8043'],[19,'#ecdbb1'],[12,'#d7bb93'],[7,'#343c51'],[0,'#616778']]);
  for(const road of layout.paths){
    if(road.width>=78)dashed(c,road.points,3,'#f9d875',23,20);
    else if(road.width<60) {
      pathInk(c,road.points,'#c4ab93',road.width+6);
      pathInk(c,road.points,'#f4e3bf',road.width);
      dashed(c,road.points,road.width-1,'#c4a589',1.8,31);
    }
  }
  zebra(c,760,768,126,85,chalk);
  zebra(c,428,531,75,69,'#fff6d0');
  zebra(c,1243,531,75,69,'#fff6d0');
  for(const x of [578,1195]){
    const y=812;
    frame(c,x-61,y-22,122,44,'#707786',butter,3);
    for(const i of [-1,0,1])box(c,x-45+i*13+45,y-12,7,24,butter);
    for(const s of sides)line(c,x+s*47,y-10,x+s*31,y+10,butter,4);
  }
}

// Abstract spray-paint emblems, used both on masonry and on the asphalt.
function spray(c,x,y,k,light,shade,angle=0){
  c.save();c.translate(x,y);c.rotate(angle);c.scale(k,k);
  const burst=[[-60,7],[-88,-19],[-37,-9],[-40,-45],[-20,-30],[12,-53],[13,-34],[70,-45],
    [45,-20],[82,10],[44,12],[32,42],[9,27],[-15,47],[-23,20],[-68,35]];
  face(c,burst,shade,ink,8);
  const wings=[[-61,5],[-25,-24],[-10,-4],[14,-30],[48,-14],[17,18],[-5,9],[-36,20],[-26,4]];
  face(c,wings,light,ink,6);
  pathInk(c,[[-45,-2],[-25,-17],[-12,0],[16,-22],[33,-15]],chalk,3);
  for(const [a,b,r] of [[-57,-30,6],[66,22,6],[-75,17,5],[41,34,4],[73,-37,4]]){
    dot(c,a,b,r+2,ink);dot(c,a,b,r,light);
  }
  for(const a of [-44,-37,24,29])line(c,a,20,a,36+Math.abs(a%8)*3,shade,4);
  c.restore();
}
function skateFloor(c,room,layout,rnd){
  slab(c,room,82,54,['#6d628c','#675f86','#5c567f'],rnd,'#473c68','#817395');
  c.translate(0,FOOT);
  for(let j=0;j<110;j++){
    const x=rnd()*1900,y=rnd()*1140;
    line(c,x,y,x+33,y-46,'#23255368',23);
    line(c,x+19,y,x+52,y-46,'#25234e68',7);
  }
  layers(c,layout,[[21,'#1b1638'],[16,'#ffb334'],[7,'#1c1c36'],[0,'#434056'],[-13,'#525167']]);
  for(const id of ['railhead','rush','graffiti']){
    const hue=id==='rush'?lime:id==='graffiti'?blush:sky;
    stripeRoad(c,layout,id,[29,ink],[23,hue],[11,ink],[6,'#67657a']);
    const road=layout.paths.find(p=>p.id===id);
    dashed(c,road.points,7,chalk,21,59);
  }
  for(const [x,y,a] of [[820,914,-1.57],[1365,909,1.57],[495,661,0],[967,664,0],[1304,499,-1.57]]){
    chevrons(c,x,y,a,lime,4);
  }
  spray(c,817,714,.93,lime,blush,-.2);spray(c,1448,670,.61,butter,mint,.32);
  spray(c,361,750,.54,sky,violet,-.38);
}

function wet(c,layout,rnd,advert){
  for(const b of layout.landmarks){
    if(b.id==='pass')continue;
    const hue=advert?[red,teal,blush,cream][b.x%4]:b.id==='cafe'?cream:'#d07292';
    const y=b.y+b.h/2+13;
    for(const n of [-1,0,1]){
      const x=b.x+n*b.w*.31;
      c.save();c.translate(x,y);c.scale(.7,1.34);flare(c,0,12,76,hue+'5c');
      for(let j=0;j<24;j++)box(c,-rnd()*31,j*2.7,rnd()*42,1+rnd()*2,hue+'57');
      c.restore();
    }
  }
  for(let j=0;j<125;j++){
    const x=rnd()*1870,y=154+rnd()*845;
    lens(c,x,y,19+rnd()*33,2+rnd()*6,'#0c102758');box(c,x-13,y,26,1,'#8dc1cd6f');
  }
}
function wardFloor(c,room,layout,rnd){
  slab(c,room,69,39,['#242132','#322a3f','#302839'],rnd,'#191a2d','#534858');
  c.translate(0,FOOT);
  layers(c,layout,[[14,'#100e1e'],[9,'#817380'],[2,'#403349'],[-4,'#4d4755']]);
  for(const {points,width} of layout.paths){
    c.lineCap='butt';
    dashed(c,points,width-5,'#27233586',2,25);
    c.lineCap='round';
  }
  for(const y of [537,721,900]) {
    for(let i=0;i<5;i++){
      const x=198+i*376;
      frame(c,x,y,39,13,slate);
      for(let n=4;n<36;n+=5)box(c,x+n,y+2,3,9,ink);
    }
  }
  for(const [x,y] of [[387,809],[820,742],[1321,579],[660,586],[1462,274]]){
    for(const [r,col] of [[28,ink],[24,'#866677'],[21,slate]])lens(c,x,y,r,r*.66,col);
    for(let i=-2;i<=2;i++)box(c,x-13,y+i*4,26,2,ink);
  }
  wet(c,layout,rnd,false);
  for(let j=0;j<330;j++){
    const x=308+rnd()*1210, y=627+Math.sin(x*.009)*88+rnd()*102;
    pathInk(c,[[x,y],[x+5,y-4],[x+9,y-4],[x+3,y+1]],j%3?'#ae263e':'#e25355');
  }
}
function squareFloor(c,room,layout,rnd){
  grass(c,room,rnd,true);
  c.translate(0,FOOT);
  layers(c,layout,[[18,'#546052'],[13,'#b3b0a1'],[4,'#675d5d'],[0,'#464853']]);
  for(const road of layout.paths)if(['green','promenade','pavement','square','clock'].includes(road.id)){
    pathInk(c,road.points,'#aaa79a',road.width);
    pathInk(c,road.points,'#d5c6a9',road.width-7);
  }else if(road.width>=68){
    dashed(c,road.points,3,'#e3ce83',25,27);
  }
  for(const [x,y,r] of [[820,702,113],[338,702,38],[1434,702,38]]){
    c.save();c.translate(x,y);c.scale(1,.57);
    for(const [k,col] of [[1,'#655653'],[.95,'#e1cfa1'],[.9,'#95877a'],[.84,'#ad6245'],[.6,'#d9c39d']])
      dot(c,0,0,r*k,col);
    for(let j=0;j<24;j++){
      c.rotate(TAU/24);box(c,-1,-r*.84,2,r*.24,'#794934');
      if(j%3===0)pathInk(c,[[0,-r*.6],[-r*.11,0],[r*.11,0]],j%2?'#7b6658':'#bb8161');
    }
    c.restore();
  }
  zebra(c,756,516,134,79,'#ecdfb0');
  zebra(c,620,801,94,75,'#ecdfb0');
  for(const y of [624,744])for(const x of [255,1359]){
    box(c,x,y,38,5,'#bfac92');box(c,x,y,4,43,'#bfac92');
  }
}
function nightFloor(c,room,layout,rnd){
  slab(c,room,34,29,['#2d3749','#283144','#293245'],rnd,'#201e33','#3b425b');
  c.translate(0,FOOT);
  layers(c,layout,[[15,'#151326'],[10,'#b0948a'],[6,'#4a3646'],[0,'#493847']]);
  c.lineCap='butt';
  for(const {points,width} of layout.paths)dashed(c,points,width,'#211d338a',2,22);
  c.lineCap='round';
  for(const [x,y] of [[830,699],[418,581],[1434,581]]) {
    c.save();c.translate(x,y);c.scale(1,.5);
    const r=x===830?149:51;
    for(let i=0;i<5;i++){
      const half=r*(1-i*.17);
      box(c,-half,-half,half*2,half*2,['#231932','#907154','#67323d','#472540','#2d2135'][i]);
    }
    for(let i=0;i<4;i++){
      c.rotate(TAU/4);
      for(let j=-4;j<=4;j++)box(c,j*r*.18,-r*.94,5,5,'#ecbf6c');
      pathInk(c,[[-r*.53,-r*.31],[-r*.53,-r*.53],[-r*.31,-r*.53]],cream,3);
    }
    c.restore();
  }
  zebra(c,1063,539,126,84,'#d0c3b48a');
  zebra(c,234,540,121,84,'#d0c3b48a');
  wet(c,layout,rnd,true);
}
const floors={
  [SPACE]:spaceFloor,[SPRING]:suburbFloor,[PAINT]:skateFloor,
  [COFFEE]:wardFloor,[STORM]:squareFloor,[THEATRE]:nightFloor
};
function ground(c,room,layout){
  const rnd=dice(478);
  c.save();c.lineCap='round';c.lineJoin='round';
  floors[room.universe](c,room,layout,rnd);
  for(const b of layout.landmarks){
    if(b.id==='pass')continue;
    const x=b.x-b.w*.5,y=b.y+b.h*.5;
    pathInk(c,[[x,y],[x-31,y+9],[x-24,y+16],[x+b.w-20,y+16],[x+b.w,y]],'#0a112849');
    flare(c,b.x,b.y+b.h/3,b.w*.65+30,'#0a0b216e');
  }
  for(let i=0;i<14800;i++)box(c,rnd()*room.worldW,rnd()*room.worldH-FOOT,1+rnd()*4,1+rnd()*2,i%2?'#e7d3b51d':'#12082f21');
  c.restore();
}

// New New York. Air mail, glass bubble roofs and a spiral of glowing pipes.
function parcel(c,x,y,size,shade){
  frame(c,x,y,size,size*.8,shade,ink,2);
  box(c,x+3,y+3,size-6,4,cream);box(c,x+size*.43,y+2,5,size*.8-4,cream);
  box(c,x+size*.66,y+size*.45,6,6,'#efede6');
}
function roundTower(c,x,y,r,h,light,dark){
  orb(c,x,y,r,r*.34,dark);
  frame(c,x-r,y-h,r*2,h,light);
  box(c,x+r*.55,y-h+5,r*.45-3,h-9,dark);box(c,x-r+7,y-h+5,5,h-10,'#fffed9ac');
  for(let j=25;j<h-9;j+=24){
    frame(c,x-r+4,y-j,r*2-8,16,navy);
    for(let i=-r+11;i<r-10;i+=15)box(c,x+i,y-j+4,7,7,(i+j)%3?sky:cream);
  }
  orb(c,x,y-h,r+1,r*.35+4,dark);
  lens(c,x,y-h-2,r*.81,r*.26,light);
}
function tubeColumn(c,x,y,h){
  frame(c,x-14,y,28,h,'#368c86');
  box(c,x-7,y+3,13,h-6,'#7ff7c8');
  box(c,x-6,y+3,5,h-6,'#ebfff6');
  for(let j=0;j<h-8;j+=32)frame(c,x-19,y+j,38,10,mint,ink,2);
  orb(c,x,y,18,8,'#236583');
}
function liftoff(c,r){
  for(const s of sides){
    lens(c,r*s*.51,-16,27,15,ink);lens(c,r*s*.51,-13,23,8,teal);
    flare(c,r*s*.51,-13,24,'#57ffeb88');
  }
  face(c,[[-r,-83],[-r+17,-93],[-r*.49,-55],[-r*.73,-39]],coral);
  orb(c,13,-55,r*.54,43,sky,4);
  lens(c,-8,-76,24,7,chalk);
  face(c,[[-r,-54],[-r*.63,-63],[r*.75,-54],[r,-37],[r*.58,-22],[-r*.73,-25]],mint);
  face(c,[[-r*.73,-37],[r,-37],[r*.52,-22],[-r*.73,-25]],'#367c89');
  for(let x=-r*.55;x<r*.61;x+=18)dot(c,x,-47,4,cream);
  face(c,[[-r*.61,-36],[8,-35],[-31,-12],[-r*.6,-11]],'#ee704f');
}
function future(c,b){
  const r=b.w/2,id=b.id;
  if(id==='skiff')return liftoff(c,r);
  if(['pump','meter','hopper','pipe'].includes(id)){
    const count=id==='pipe'?3:id==='hopper'?2:1;
    for(let j=0;j<count;j++){
      const x=(j-(count-1)*.5)*39;
      tubeColumn(c,x,-118+j*17,103-j*17);
    }
    roundTower(c,0,-12,r-4,37,mint,steel);
    if(id==='meter'){
      frame(c,-5,-158,10,44,steel);
      dot(c,0,-159,11,ink);dot(c,0,-159,8,coral);dot(c,-2,-162,3,chalk);
      dot(c,0,-107,29,ink);dot(c,0,-107,25,mint);dot(c,0,-107,21,chalk);
      for(let i=-3;i<=3;i++){
        const a=i*.49;
        dot(c,16*Math.sin(a),-107-16*Math.cos(a),2,navy);
      }
      line(c,0,-107,10,-118,coral,4);dot(c,0,-107,4,ink);
      for(const x of [-19,0,19]){
        dot(c,x,-32,7,navy);dot(c,x,-32,4,sky);dot(c,x-1,-34,2,chalk);
      }
    }
    return;
  }
  if(id==='rings'){
    roundTower(c,0,-29,36,154,'#f8ae43','#b64036');
    for(let j=0;j<3;j++){
      c.save();c.translate(0,-153+j*42);c.rotate(-.16);
      orb(c,0,0,r-10*j,20,j===1?butter:'#ed6648');
      lens(c,0,-1,r*.69-j*7,12,navy);box(c,-24,-10,48,18,sky);
      for(let x=-r*.65;x<r*.65-j*8;x+=17)dot(c,x,11,3,cream);
      c.restore();
    }
    line(c,0,-179,0,-217,ink,5);dot(c,0,-219,8,ink);dot(c,0,-219,5,coral);
    roundTower(c,0,-14,59,38,cream,caramel);
    return;
  }
  if(id==='spindle'||id==='capsule'){
    const h=id==='spindle'?174:124;
    roundTower(c,0,-28,r*.55,h-31,'#70dbc3','#2e8589');
    for(const s of sides)tubeColumn(c,s*r*.73,-h*.83,h*.79);
    orb(c,0,-h,r*.36,42,sky);lens(c,-6,-h-21,8,12,chalk);
    orb(c,0,-h+23,r*.67,17,coral);orb(c,0,-h+33,r*.58,8,cream);
    roundTower(c,0,-14,r,33,'#f1ac55','#db5934');
    return;
  }
  if(id==='bay'){
    for(const s of sides)tubeColumn(c,s*(r-8),-167,148);
    orb(c,0,-102,r*.82,89,'#da5543',5);
    orb(c,0,-100,72,71,'#a9e3db',5);
    frame(c,-116,-105,232,99,'#eb7850',ink,4);
    // Suspended shipping badge. A parcel and orbital ring instead of a wordmark.
    orb(c,0,-139,46,46,'#215477',5);
    c.save();c.translate(0,-139);c.rotate(-.32);
    lens(c,0,0,62,20,ink,10);lens(c,0,0,62,20,butter,5);c.restore();
    parcel(c,-19,-156,38,orange);
    frame(c,-75,-83,150,76,navy,ink,5);
    for(let i=0;i<6;i++)box(c,-69,-79+i*7,138,4,mint);
    stripe(c,-76,-13,152,11,butter,ink,15);
    for(const s of sides){
      frame(c,92*s-14,-78,28,49,sky);box(c,92*s-8,-74,5,40,chalk);
      box(c,92*s-12,-55,24,4,ink);dot(c,92*s,-19,6,cream);
    }
    for(let j=0;j<3;j++)parcel(c,-63+j*29,-37,29,j%2?'#b55b3d':orange);
    parcel(c,-48,-58,26,'#df7641');
    return;
  }
  if(id!=='cargo'){
    roundTower(c,0,-24,r*.78,87,cream,'#d7894f');
    orb(c,0,-115,r*.54,22,sky);lens(c,-8,-124,r*.28,4,chalk);
  }
  frame(c,-r,-54,b.w,54,mint);
  stripe(c,-r+4,-13,b.w-8,9,sky,navy,16);
  for(let x=-r+7;x<r-35;x+=39)parcel(c,x,-47,36,caramel);
}

// Evergreen Terrace. A clipped hedge, two bus stops and three different houses.
function shrub(c,x,y,r,tint=fern){
  for(const [u,v,f] of [[-.53,0,.53],[0,-.27,.72],[.53,0,.53]])
    dot(c,x+u*r,y+v*r,r*f,ink);
  for(const [u,v,f] of [[-.53,0,.53],[0,-.27,.72],[.53,0,.53]])
    dot(c,x+u*r,y+v*r,r*f-3,tint);
  for(let i=0;i<4;i++)lens(c,x+r*(i-2)*.24,y-r*(.45-(i-2)**2*.08),r*.13,r*.06,'#abd44c');
}
function leafy(c,x,y,r,h,autumn=false){
  face(c,[[x-8,y],[x-3,y-h],[x+5,y-h],[x+7,y]],oak);
  for(const s of sides)line(c,x,y-h*.33,x+r*.46*s,y-h*.85,oak,7);
  shrub(c,x,y-h,r,autumn?'#547746':'#4a9e50');
  shrub(c,x-r*.08,y-h-r*.45,r*.72,autumn?'#71854a':'#76b750');
  shrub(c,x+7,y-8,r*.53,autumn?'#7b934e':'#8cc947');
}
function bus(c,r,school){
  const paint=school?'#ffbb19':'#58a7ce';
  face(c,[[-r,-20],[-r,-86],[-r+13,-96],[r-25,-96],[r-6,-75],[r,-24]],paint,ink,4);
  box(c,-r+14,-93,2*r-40,5,school?'#ffe075':'#89dfeb');
  for(let x=-r+7;x<r-47;x+=22){
    frame(c,x,-78,21,32,navy);
    box(c,x+3,-75,15,16,sky);
    pathInk(c,[[x+3,-74],[x+11,-74],[x+3,-61]],chalk);
  }
  box(c,-r+2,-42,2*r-6,6,ink);box(c,-r+4,-28,2*r-8,5,ink);
  frame(c,r-56,-79,29,59,navy);box(c,r-51,-74,6,37,sky);box(c,r-41,-74,7,37,sky);
  box(c,r-17,-57,16,11,cream);
  frame(c,r-15,-31,20,10,steel,ink,2);
  for(const s of sides){
    const x=r*s*.7;
    dot(c,x,-18,18,ink);dot(c,x,-18,10,steel);dot(c,x,-18,4,cream);
  }
  for(const x of [-r+12,-r+23,r-32])dot(c,x,-86,4,red);
  if(!school){
    frame(c,-32,-86,58,27,cream);
    pathInk(c,[[-4,-83],[-16,-69],[-6,-69],[-10,-61],[7,-75],[-3,-75],[3,-83]],ink);
  }
}
function windowPane(c,x,y,w,h,tint){
  frame(c,x,y,w,h,tint,ink,3);
  box(c,x+w*.42,y,3,h,ink);box(c,x,y+h*.52,w,3,ink);
  line(c,x+4,y+h*.39,x+w*.33,y+4,'#fff7e6ac',2);
  box(c,x-3,y+h-3,w+6,5,ink);
}
function house(c,b){
  const r=b.w/2,id=b.id,big=id==='home',rose=id==='orchard';
  const wall=big?'#ffb385':rose?'#f8df6b':'#9bd8f2';
  const tiles=big?'#a8444c':rose?'#528e85':'#9371aa';
  const h=big?132:rose?99:119;
  frame(c,-r+4,-h,b.w-8,h,wall,ink,4);
  frame(c,r*.47,-h-72,25,53,'#bf5a38');frame(c,r*.47-3,-h-77,31,9,'#d77856');
  face(c,[[-r-5,-h+7],[-r+30,-h-47],[r-37,-h-47],[r+4,-h+7]],tiles,ink,4);
  for(let i=0;i<3;i++)line(c,-r+24-i*9,-h-34+i*13,r-26+i*10,-h-34+i*13,'#212b425d',3);
  for(let x=-r+43;x<r-25;x+=21)line(c,x,-h-43,x+6,-h+1,'#291d365a',2);
  const x=rose?31:-r*.46;
  face(c,[[x-42,-h+17],[x,-h-38],[x+42,-h+17]],wall);
  pathInk(c,[[x-44,-h+17],[x,-h-40],[x+44,-h+17]],ink,8);
  pathInk(c,[[x-44,-h+15],[x,-h-42],[x+44,-h+15]],tiles,4);
  windowPane(c,x-12,-h-12,24,28,sky);
  if(big||!rose)windowPane(c,10,-h+16,57,32,'#d4f4ff');
  frame(c,rose?-r+21:-30,-54,34,52,rose?tiles:'#865455');
  dot(c,rose?-r+47:-4,-25,3,cream);
  windowPane(c,rose?7:-r+21,-52,36,33,sky);
  if(big||!rose){
    const w=r-16;
    frame(c,9,-62,w,60,'#ffdea4',ink,4);
    for(let j=-49;j<-8;j+=10)box(c,15,j,w-12,3,caramel);
    face(c,[[2,-60],[15,-76],[r-18,-76],[r,-60]],tiles);
  }
  for(const s of sides)shrub(c,r*s*.89,-12,21,s<0?'#84c641':'#6aa14a');
  const post=rose?1:r*.61;
  box(c,post-3,-31,6,32,oak);frame(c,post-10,-41,24,16,steel,ink,2);
  box(c,post+5,-46,3,16,red);box(c,post+6,-46,7,7,red);
}
function springfield(c,b){
  const id=b.id,r=b.w/2;
  if(['orchard','home','lawn'].includes(id))return house(c,b);
  if(['yellow','blue'].includes(id))return bus(c,r,id==='yellow');
  if(['oak','cedar','garden'].includes(id))return leafy(c,0,-6,r,96);
  if(id==='fence'||id==='hedge'){
    shrub(c,0,-61,r);
    for(let x=-r;x<=r-6;x+=12)face(c,[[x,-4],[x,-39],[x+6,-48],[x+12,-39],[x+12,-4]],chalk,ink,2);
    return;
  }
  if(id==='plant'){
    for(const s of sides){
      const x=r*.45*s,h=s<0?129:158;
      face(c,[[x-36,-5],[x-24,-56],[x-23,-h+25],[x-31,-h],[x+30,-h],[x+21,-h+27],[x+25,-54],[x+37,-5]],'#b2bed1');
      orb(c,x,-h,31,9,slate);
      line(c,x-13,-h+14,x-14,-23,'#d9ddec',7);
      box(c,x-30,-47,59,11,'#e79557');
    }
    shrub(c,0,-13,55);return;
  }
  if(id==='school'){
    frame(c,-r,-117,b.w,117,'#f4af72',ink,4);
    for(let x=-r+10;x<r-15;x+=27)windowPane(c,x,-95,22,39,sky);
    frame(c,-30,-44,60,44,'#457991');box(c,-2,-42,4,40,ink);
    face(c,[[-r-4,-113],[-r+22,-138],[r-22,-138],[r+5,-113]],'#bb3c50');
    orb(c,0,-126,21,21,chalk);line(c,0,-127,0,-137,ink,3);line(c,0,-127,8,-123,ink,3);
    return;
  }
  frame(c,-5,-101,10,99,steel);
  orb(c,0,-94,r,r,butter);
  frame(c,-r*.55,-106,r*1.1,23,navy);
  box(c,-r*.37,-102,r*.74,9,sky);
  for(const s of sides)dot(c,r*s*.31,-82,4,ink);
}

// Shibuya-chō. Bold slanted borders, loudspeaker cones and spray-painted rails.
function cabinet(c,x,y,w,h,tint){
  face(c,[[x,y],[x+w-7,y],[x+w,y+8],[x+w-4,y+h],[x+8,y+h],[x,y+h-5]],tint,ink,5);
  box(c,x+3,y+4,5,h-10,chalk);
  box(c,x+w-10,y+10,5,h-15,'#3b135d7a');
}
function speaker(c,x,y,r,tint){
  for(const [a,shade] of [[1,ink],[.92,violet],[.82,ink],[.69,'#333365'],[.56,ink],[.45,tint],[.28,ink]])
    dot(c,x,y,a*r,shade);
  dot(c,x-r*.07,y-r*.09,r*.12,chalk);
  for(let i=0;i<8;i++){
    const a=TAU*i/8;
    dot(c,x+Math.sin(a)*r*.9,y+Math.cos(a)*r*.9,2,cream);
  }
}
function cans(c,r){
  const n=Math.max(1,Math.floor(r*2/32));
  for(let i=0;i<n;i++){
    const x=(i-(n-1)*.5)*29,h=63+(i*19)%34;
    const hue=[lime,blush,sky,orange][i%4];
    frame(c,x-14,-h,29,h,hue,ink,4);
    orb(c,x,-h,14,9,slate);
    frame(c,x-6,-h-13,12,12,sky,ink,2);
    box(c,x-8,-h+8,4,h-16,chalk);
    box(c,x-12,-h*.64,24,18,ink);
    box(c,x-8,-h*.64+7,17,5,hue);
  }
}
function terminal(c,b){
  const id=b.id,r=b.w/2;
  if(['lamp','drum','drain','pylon'].includes(id)){
    if(id==='drain')return cans(c,r);
    frame(c,-8,-137,16,134,orange);
    frame(c,-r*.73,-26,r*1.46,27,butter);
    orb(c,0,-122,r*.91,r*.91,ink);
    for(let i=-1;i<=1;i++)dot(c,0,-122+22*i,r*.24,[red,butter,lime][i+1]);
    stripe(c,-9,-71,18,37,lime,ink,12);
    return;
  }
  if(id==='sound'){
    cabinet(c,-r+4,-159,b.w-8,157,'#4e45ac');
    for(const s of sides){
      const x=s*74;
      frame(c,x-21,-187,43,122,blush,ink,5);
      speaker(c,x,-151,30,orange);
      speaker(c,x,-70,43,lime);
      line(c,x,-190,x+15*s,-222,ink,6);dot(c,x+15*s,-222,6,butter);
    }
    orb(c,0,-151,62,54,lime,6);
    orb(c,0,-151,44,40,ink);
    for(let i=-3;i<=3;i++){
      const n=14+(i+4)*17%33;
      box(c,i*9-3,-151-n*.5,6,n,i%2?butter:sky);
    }
    spray(c,0,-94,.73,orange,blush,-.2);
    frame(c,-r,-30,b.w,31,ink);
    for(let i=0;i<17;i++)box(c,-r+9+12*i,-24,8,7+i*13%14,i%3?sky:lime);
  }else if(id==='ramp'||id==='turn'){
    face(c,[[-r,-4],[-r,-24],[-r*.37,-35],[r*.24,-51],[r*.55,-81],[r,-85],[r,-4]],violet,ink,5);
    pathInk(c,[[-r,-26],[-r*.37,-37],[r*.24,-53],[r*.55,-83],[r,-87]],lime,6);
    if(id==='ramp'){
      chevrons(c,-8,-27,-.23,cream,4);
      stripe(c,-r,-10,r*2,8,blush,ink,16);
    }
  }else if(id==='rail'){
    for(let i=-2;i<=2;i++){
      const x=i*r*.4;
      frame(c,x-6,-59-i*4,12,59+i*4,lime,ink,3);
      frame(c,x-15,-13,30,14,orange);
    }
    for(const [h,tint] of [[19,ink],[11,lime],[4,chalk]])line(c,-r,-51,r,-72,tint,h);
  }else if(id==='bus'){
    cabinet(c,-r,-127,b.w,103,orange);
    for(let i=-r+9;i<r-22;i+=23) {
      frame(c,i,-113,23,39,navy);
      box(c,i+4,-109,15,12,sky);
      line(c,i+5,-92,i+11,-104,chalk,3);
    }
    frame(c,-r,-35,b.w,12,blush);
    for(const s of sides)speaker(c,r*.66*s,-25,23,mint);
    spray(c,0,-57,.64,lime,violet,-.21);
    stripe(c,-r,-130,b.w,12,lime,ink,18);
    frame(c,-55,-155,110,24,ink);chevrons(c,-25,-143,0,butter,4);
  }else if(id==='shop'||id==='letters'){
    cabinet(c,-r,-116,b.w,111,sky);
    stripe(c,-r,-87,b.w,31,blush,ink,28);
    cans(c,r-6);
  }else{
    const h=id==='board'?178:144;
    for(const s of sides)frame(c,r*.61*s-9,-h+12,18,h-14,orange);
    c.save();c.translate(0,-h*.6);c.rotate(-.07);
    cabinet(c,-r,-h*.4,r*2,h*.75,id==='board'?sky:lime);
    for(let x=-r+7;x<r-16;x+=24)box(c,x,-h*.36,17,6,ink);
    spray(c,0,0,r*.011,id==='board'?lime:butter,id==='high'?violet:blush,.13);
    c.restore();
    stripe(c,-r,-23,b.w,20,butter,ink,19);
  }
}

// Ward 20. Warm glass fronts; red leaves settle against the lock and ironwork.
function branches(c,x,y,w,h,seed){
  const rnd=dice(seed);
  pathInk(c,[[x,y],[x-8,y-h*.46],[x+3,y-h]],'#241829',9);
  for(let i=0;i<13;i++){
    const n=i/12,dir=i%2?-1:1;
    const a=x-8+n*7,b=y-h*.33-h*n*.62;
    const p=a+dir*rnd()*w*.49,v=b-(rnd()+.35)*h*.28;
    pathInk(c,[[a,b],[p,v],[p+dir*11,v-14]],'#301727',3);
    for(let j=0;j<21;j++){
      const tx=p+(rnd()-.5)*w*.36,ty=v+rnd()*24;
      box(c,tx,ty,3+rnd()*9,3+rnd()*6,['#5a1732','#8a2338','#c82d42','#f45e56'][j%4]);
    }
  }
}
function archPane(c,x,y,w,h){
  const r=w/2;
  dot(c,x,y, r,ink);dot(c,x,y,r-4,'#f9c68a');
  frame(c,x-r,y,w,h,'#e29858',ink,4);box(c,x-r+4,y-4,w-8,12,'#f9c68a');
  box(c,x-2,y-r+3,4,h+r-5,oak);
  for(let i=-3;i<=1;i++)box(c,x-r+3,y-3+i*(i<0?2:-16),w-6,1,'#4e24304a');
  box(c,x-r+3,y+13,w-6,4,oak);
  for(let j=-1;j<2;j++)box(c,x+j*9-3,y+h-17,6,11+3*j,oak);
  line(c,x-r+9,y+25,x-3,y+14,'#ffecb96e',4);
  flare(c,x,y,r*1.7,'#ffd88761');
}
function cup(c,x,y,k){
  c.save();c.translate(x,y);c.scale(k,k);
  lens(c,0,13,28,5,ink);lens(c,0,11,26,4,cream);
  lens(c,16,-4,12,9,cream,5);
  face(c,[[-21,-13],[19,-13],[16,5],[9,11],[-12,11],[-18,4]],'#ffdb9d');
  orb(c,-1,-13,21,6,oak,2,'#ffdaa0');
  for(const j of [-1,0,1]) {
    const u=j*9;
    pathInk(c,[[u,-23],[u+2,-28],[u-3,-35],[u+3,-41]],chalk,2);
  }
  c.restore();
}
function cafe(c,r){
  frame(c,-r+8,-163,r*2-16,162,'#754033',ink,5);
  for(let x=-r+15;x<r-18;x+=9)box(c,x,-157,3,155,'#48232b');
  face(c,[[-r-5,-157],[-r+27,-191],[r-31,-191],[r+5,-157]],'#3a3038');
  for(let i=0;i<3;i++)box(c,-r+22-i*7,-184+i*9,2*r-42+i*14,4,'#62515a');
  box(c,-r+4,-163,r*2-8,5,caramel);
  for(const s of sides){
    for(const i of [59,94])windowPane(c,i*s-14,-146,28,42,'#e7aa69');
    archPane(c,s*76,-60,64,49);
  }
  frame(c,-28,-83,56,81,oak);
  windowPane(c,-20,-79,40,52,cream);dot(c,18,-20,3,butter);
  frame(c,-r-4,-105,2*r+8,12,'#b67349');
  for(const side of sides){
    const x=side*109;
    box(c,x-3,-99,6,39,ink);orb(c,x,-72,9,13,cream);
    flare(c,x,-73,36,'#ffb56e7d');
    frame(c,x-16,-27,32,24,oak);shrub(c,x,-32,15,'#546d45');
  }
  orb(c,0,-130,47,45,bronze);
  orb(c,0,-130,41,39,'#492731',3);
  cup(c,0,-120,1.04);
  line(c,-24,-94,24,-94,cream,2);
}
function refuge(c,b){
  const id=b.id,r=b.w/2;
  if(id==='cafe')return cafe(c,r);
  if(['tree','vines','vases'].includes(id)){
    branches(c,0,-22,b.w-20,id==='tree'?132:62,b.x);
    frame(c,-r,-26,b.w,26,'#583b43');box(c,-r,-24,b.w,4,'#ae755a');
    for(let x=-r+6;x<r-8;x+=13)box(c,x,-21,5,15,oak);
  }else if(id==='tower'){
    for(const s of sides){
      const x=s*r*.54;
      frame(c,x-7,-138,15,135,slate);frame(c,x-13,-142,27,9,steel);
      box(c,x-2,-123,3,112,'#6d6e88');
    }
    for(let y=-115;y<-24;y+=26)line(c,-r,y,r,y,ink,5);
    frame(c,-r,-36,r*2,36,slate);return;
  }else if(id==='basin'){
    for(const [a,tint] of [[1,ink],[.92,'#78555a'],[.83,oak],[.74,'#31525c']])lens(c,0,-47,r*a,48*a,tint);
    for(const s of sides){
      lens(c,s*23,-42+s*9,14,5,red);
      lens(c,s*23,-42+s*9,26,10,'#ecd9ca7a',1);
      pathInk(c,[[s*32,-42+s*9],[s*44,-48+s*9],[s*43,-35+s*9]],coral);
    }
  }else if(id==='glass'||id==='bridge'||id==='shelter'){
    const h=id==='glass'?133:89;
    frame(c,-r,-h,r*2,h,slate);
    face(c,[[-r,-h],[-r*.45,-h-48],[r*.47,-h-48],[r,-h]],'#7896a4');
    for(let x=-r+8;x<r;x+=15){
      line(c,x,-h,x*.47,-h-48,ink,4);
      frame(c,x-4,-h+7,16,h-18,'#867183',ink,2);box(c,x,-h+12,5,h*.47,'#d0b7ad');
      box(c,x,-32,6,18,cream);
    }
    for(let i=-h+19;i<-12;i+=24)box(c,-r+3,i,b.w-6,4,ink);
    branches(c,r*.66,-9,45,74,b.x);
  }else{
    const h=id==='books'?179:id==='wing'?153:105;
    frame(c,-r,-h,b.w,h,'#5c3942',ink,4);
    for(let j=0;j<h-35;j+=13){
      for(let x=-r+6;x<r-23;x+=24){
        box(c,x,-h+j+6,21,11,'#714249');
        box(c,x,-h+j+6,18,2,'#895457');
      }
    }
    if(h>115)for(let x=-r+8;x<r-28;x+=33)windowPane(c,x,-h+14,28,59,'#954e51');
    frame(c,-r-7,-92,b.w+14,20,'#382337');
    for(let x=-r+10;x<r-9;x+=14)box(c,x,-85,8,5,cream);
    frame(c,-r+6,-69,b.w-12,65,ink);
    for(let x=-r+10,j=0;x<r-14;x+=12,j++){
      for(let i=0;i<2;i++)box(c,x,-63+i*28,9,16+(j*3+i)%7,[caramel,cream,'#8e3f44','#625757'][j%4]);
    }
  }
}

// Hill Valley in 1955. Copper roofs, octagonal street clocks and chrome trim.
function townHall(c,r){
  frame(c,-r+7,-127,r*2-14,126,'#a27e60',oak,4);
  for(let i=0;i<8;i++){
    box(c,-r+10,-118+i*13,2*r-20,2,'#765358');
    for(let x=-r+11+i%2*14;x<r-10;x+=32)box(c,x,-118+i*13,2,13,'#815b51');
  }
  for(const s of sides){
    for(let x=49;x<r-18;x+=32)windowPane(c,x*s-11,-86,23,54,'#978566');
    frame(c,s*14-13,-85,26,70,oak);box(c,s*14-8,-79,16,24,cream);
    dot(c,s*6,-34,3,butter);
    for(const x of [32,68,101]){
      const u=x*s;
      frame(c,u-8,-107,17,94,'#eecfa3',oak,2);
      box(c,u+2,-97,4,77,'#b88c69');box(c,u-5,-98,2,74,chalk);
      frame(c,u-13,-112,26,12,'#f1d3a6',oak,2);
      frame(c,u-12,-26,24,11,'#ebccaa',oak,2);
    }
  }
  for(let i=0;i<3;i++)frame(c,-r+12-i*5,-19+i*6,2*r-24+i*10,7,'#dfba91',oak,1);
  face(c,[[-r,-117],[-r+22,-143],[r-22,-143],[r,-117]],'#4e615c');
  for(let x=-r+33;x<r-9;x+=17)line(c,x,-142,x+5,-116,'#779487',2);
  frame(c,-r,-118,r*2,11,'#d7ad83',oak,2);
  face(c,[[-76,-113],[0,-164],[76,-113]],'#d5ac84',oak,4);
  pathInk(c,[[-65,-120],[0,-161],[65,-120]],'#f7ddac',4);
  frame(c,-45,-185,90,68,'#93634f',oak,3);
  face(c,[[-56,-183],[-34,-204],[34,-204],[56,-183]],'#57766d');
  for(let i=-1;i<=1;i++)box(c,i*27-2,-199,5,16,'#92ac91');
  for(const s of sides)box(c,s*33,-219,3,20,slate);
  orb(c,0,-148,40,40,cream,5,oak);
  c.save();c.translate(0,-148);
  for(let j=0;j<12;j++){c.rotate(TAU/12);box(c,-1,-33,3,7,oak);}
  const hands=[[(10+4/60)/12,21],[4/60,30]];
  for(const [f,radius] of hands)line(c,0,0,Math.sin(TAU*f)*radius,-Math.cos(TAU*f)*radius,ink,3);
  dot(c,0,0,4,red);c.restore();
  flare(c,0,-148,50,'#f7d18435');
}
function classic(c,r,van){
  const tone=van?'#96c4b4':'#c65650';
  face(c,[[-r,-20],[-r,-55],[-r*.67,-64],[-r*.35,-85],[r*.34,-85],[r*.64,-58],[r,-42],[r,-19]],tone);
  if(van)frame(c,-r,-100,r*1.16,60,'#a3b9a2');
  else face(c,[[-r*.52,-58],[-r*.32,-80],[0,-80],[0,-58]],steel);
  face(c,[[r*.19,-79],[r*.32,-79],[r*.57,-57],[r*.19,-57]],navy);
  box(c,-r+3,-44,r*2-9,6,chalk);box(c,-r,-24,r*2,7,steel);
  box(c,r-14,-41,11,9,cream);box(c,-r+1,-53,8,11,coral);
  for(const s of sides){
    dot(c,s*r*.61,-18,17,ink);dot(c,s*r*.61,-18,12,chalk);dot(c,s*r*.61,-18,8,steel);
  }
  if(van){
    for(let i=0;i<4;i++)box(c,-r+11,-86+7*i,44,3,'#678e87');
  }
}
function hillShops(c,b){
  const r=b.w/2,id=b.id;
  if(id==='clock')return townHall(c,r);
  if(id==='car'||id==='van')return classic(c,r,id==='van');
  if(['left','right','oak'].includes(id))return leafy(c,0,-6,r,74,true);
  if(['post','lamp','storm'].includes(id)){
    for(const s of (id==='storm'?sides:[1])){
      const x=r*.71*s*(id==='storm'?1:0);
      frame(c,x-6,-123,12,121,steel);
      frame(c,x-14,-24,28,21,slate);
      for(const u of sides)line(c,x,-112,x+u*23,-137,slate,6);
      if(id==='storm'){
        for(let i=-1;i<=1;i++)frame(c,x-18,-119+20*i,36,9,slate);
      }else{
        orb(c,x,-137,18,24,cream);flare(c,x,-136,55,'#ffb97474');
        frame(c,x-17,-163,35,11,slate);
      }
    }
    if(id==='storm')for(const v of [-134,-114,-94])pathInk(c,[[-r*.71,v],[0,v+9],[r*.71,v]],ink,2);
    return;
  }
  const tone=id==='soda'?'#36b4af':id==='flowers'?'#cb7a68':id==='motel'?'#ca674e':'#467396';
  frame(c,-r,-121,r*2,121,tone);
  for(let y=-115;y<-12;y+=9)box(c,-r+4,y,r*2-8,3,'#ffeaca72');
  for(let x=-r+8;x<r-25;x+=29)windowPane(c,x,-71,25,46,'#ffdf95');
  frame(c,-18,-73,36,72,'#624249');
  box(c,-12,-64,24,41,sky);dot(c,12,-27,3,cream);
  for(let j=0;j<3;j++)frame(c,-r-6,-96+j*8,2*r+12,9,j===1?tone:chalk,ink,1);
  frame(c,-r+5,-132,r*2-10,46,cream,oak,4);
  for(const s of sides)for(let i=0;i<3;i++)box(c,s*r*.62-15,-120+i*9,30,4,tone);
  if(id==='records'){
    dot(c,0,-121,41,ink);
    for(const d of [23,29,34])dot(c,0,-121,d,steel,2);
    dot(c,0,-121,16,red);dot(c,0,-121,6,chalk);
  } else if(id==='soda'){
    orb(c,0,-120,38,38,tone);
    face(c,[[-16,-136],[16,-136],[9,-98],[-8,-98]],chalk);
    box(c,-12,-129,24,11,coral);line(c,7,-131,14,-154,red,4);
    for(let j=-1;j<2;j++)dot(c,10*j,-137,9,'#ffc0af');
    dot(c,-1,-146,6,red);
  } else if(id==='flowers'){
    for(let i=0;i<7;i++)dot(c,Math.sin(i*TAU/7)*18,-121+Math.cos(i*TAU/7)*18,13,red);
    dot(c,0,-121,14,butter);
    for(const s of sides)shrub(c,r*s*.75,-13,28);
  }else{
    orb(c,0,-119,28,28,tone);box(c,-15,-122,32,8,cream);
    pathInk(c,[[5,-136],[20,-119],[5,-102]],cream,5);
  }
}

// Kamurocho. Signs use light motifs rather than embedded font glyphs.
function marquee(c,x,y,w,h,tint){
  frame(c,x-5,y-5,w+10,h+10,tint,ink,4);
  frame(c,x,y,w,h,'#20162e',tint,3);
  flare(c,x+w/2,y+h/2,w*.68,tint+'57');
}
function verticalSign(c,x,y,w,h,tint){
  frame(c,x,y,w,h,tint,ink,4);box(c,x+4,y+6,3,h-12,chalk);
  for(let j=0;j<4;j++){
    const u=x+w/2,v=y+13+j*19;
    line(c,u-6,v,u+6,v,chalk,3);
    line(c,u+(j%2?3:-3),v-5,u+(j%2?3:-3),v+7,chalk,2);
    if(j%2)line(c,u-6,v+5,u+6,v+5,chalk,2);
  }
  flare(c,x+w/2,y+h*.63,h*.5,tint+'65');
}
function lamp(c,x,y,tint){
  box(c,x-1,y-22,3,44,ink);orb(c,x,y,10,16,tint);
  for(let i=-1;i<=1;i++)box(c,x-7,y+i*7,14,2,'#66152fc7');
  box(c,x-5,y-8,2,14,cream);
  flare(c,x,y,28,tint+'88');
}
function screenBlock(c,r,h,tint,seed){
  const rnd=dice(seed);
  frame(c,-r,-h,2*r,h,'#16223a',ink,5);
  for(let j=-h+10;j<-29;j+=14) {
    for(let x=-r+9;x<r-16;x+=12){
      const col=rnd()<.48?tint:rnd()<.5?'#5e6577':'#333757';
      box(c,x,j,8,10,col);box(c,x,j+2,8,2,'#21152f80');
    }
    box(c,-r+7,j+11,r*2-14,2,'#334061');
  }
  box(c,-r,-h,r*2,6,tint);box(c,-r,-h+2,r*2,2,chalk);
  for(const s of sides){
    box(c,s*(r-5)-1,-h+8,3,h-10,tint);
    box(c,s*r*.69,-h-27,3,29,ink);dot(c,s*r*.69+1,-h-29,3,red);
  }
}
function cinema(c,r){
  screenBlock(c,r-6,183,blush,111);
  marquee(c,-92,-164,184,91,butter);
  for(let x=-79;x<=79;x+=11){
    box(c,x,-158,7,5,cream);box(c,x,-84,7,5,cream);
  }
  for(const s of sides){
    face(c,[[s*84,-149],[s*49,-149],[s*73,-91],[s*84,-91]],red,blush,3);
    verticalSign(c,s*115-13,-154,26,91,red);
  }
  for(let j=0;j<2;j++){
    const x=-24+j*48;
    dot(c,x,-123,23,cream);dot(c,x,-123,20,bronze);
    for(let n=0;n<5;n++)dot(c,x+Math.sin(TAU*n/5)*12,-123+Math.cos(TAU*n/5)*12,5,ink);
    dot(c,x,-123,4,ink);
  }
  box(c,-33,-101,90,4,cream);flare(c,0,-122,87,'#ffb23153');
  frame(c,-r+3,-65,r*2-6,65,'#350e29');
  for(let j=-3;j<=3;j++){
    const x=j*31;
    frame(c,x-14,-48,29,48,'#81213b',bronze,2);box(c,x-10,-44,20,33,'#281628');
    box(c,x-8,-43,4,27,'#f29758');box(c,x+4,-28,3,12,cream);
  }
  face(c,[[-r+4,-72],[r-4,-72],[r+9,-51],[-r-9,-51]],red,ink,3);
  for(let x=-r+7;x<r;x+=10){
    dot(c,x,-62,3,cream);dot(c,x,-55,2,'#ffb54e');
  }
  box(c,-r-11,-52,r*2+22,4,butter);
}
function nightCity(c,b){
  const id=b.id,r=b.w/2;
  if(id==='theatre')return cinema(c,r);
  if(id==='west'||id==='east'||id==='elevator'){
    const w=Math.min(r*2,53);
    frame(c,-w/2,-132,w,130,'#721335');
    verticalSign(c,-w*.44,-130,w*.88,97,red);
    frame(c,-w*.5,-25,w,24,slate);box(c,-w*.4,-18,w*.8,4,cream);
    return;
  }
  const club=id==='club'||id==='karaoke',bar=['noodles','lanterns','bar'].includes(id);
  const tower=id==='tower',h=tower?243:club?174:bar?110:137;
  const tint=club?blush:bar?red:tower?teal:butter;
  screenBlock(c,r,h,tint,b.x);
  if(tower){
    screenBlock(c,r*.62,h+24,sky,b.x+9);
    marquee(c,-64,-164,128,83,teal);
    for(let i=-5;i<=5;i++){
      const n=14+Math.abs(Math.cos(i))*33+i;
      box(c,i*10-3,-112-n*.45,7,n,teal);
    }
    lens(c,0,-124,51,30,chalk,2);
  }else if(club){
    marquee(c,-r*.76,-148,r*1.52,78,blush);
    for(const i of [-1,1]){
      const u=i*18;
      dot(c,u,-103-i*8,10,chalk);box(c,u+5,-133-i*8,5,30,chalk);
    }
    line(c,-13,-125,23,-141,chalk,6);
  }else if(!bar){
    verticalSign(c,-r*.31,-125,r*.62,86,tint);
  }
  frame(c,-r,-62,r*2,61,'#281224');
  for(let x=-r+9;x<r-13;x+=16){
    box(c,x,-45,10,38,bar?'#692833':slate);box(c,x,-41,7,13,bar?cream:tint);
  }
  if(bar){
    box(c,-r-3,-70,b.w+6,9,red);
    for(let x=-r+15;x<r-6;x+=24)lamp(c,x,-59,coral);
  }else{
    box(c,-r,-57,b.w,8,tint);
    for(const s of sides)verticalSign(c,s*(r-7)-12,-109,24,93,tower?red:blush);
  }
}

const renderers={
  [SPACE]:future,[SPRING]:springfield,[PAINT]:terminal,
  [COFFEE]:refuge,[STORM]:hillShops,[THEATRE]:nightCity
};
const tints={
  [SPACE]:mint,[SPRING]:butter,[PAINT]:lime,
  [COFFEE]:red,[STORM]:sky,[THEATRE]:blush
};
function gate(c,b,u){
  const r=b.w/2-5,tint=tints[u];
  for(const s of sides){
    const x=r*s;
    if(u===SPACE)tubeColumn(c,x,-86,86);
    else if(u===THEATRE){
      frame(c,x-7,-103,14,103,red);
      lamp(c,x,-84,coral);frame(c,x-11,-19,22,18,slate);
    }else if(u===COFFEE){
      frame(c,x-8,-98,16,92,oak);
      frame(c,x-11,-102,22,9,bronze);frame(c,x-11,-19,22,19,slate);
      branches(c,x,-7,31,43,b.x+s);
    }else{
      frame(c,x-7,-78,14,78,tint);
      frame(c,x-11,-14,22,14,slate);
      if(u===PAINT)stripe(c,x-6,-70,12,39,blush,ink,9);
    }
    const lit=b.opened?'#50f7bc':red;
    const dy=u===COFFEE||u===THEATRE?-109:u===SPACE?-96:-82;
    orb(c,x,dy,8,7,lit);flare(c,x,dy,23,lit+'8a');
  }
  if(b.opened)return;
  if(u===SPACE){
    frame(c,-r+4,-64,2*r-8,58,navy);
    for(let i=0;i<5;i++)box(c,-r+8,-58+i*10,2*r-16,5,mint);
    orb(c,0,-37,24,24,coral);parcel(c,-13,-45,27,orange);
  }else if(u===SPRING){
    frame(c,-r,-60,2*r,50,ink);
    stripe(c,-r+3,-56,2*r-6,43,butter,slate,19);
    orb(c,0,-40,24,24,red);box(c,-12,-44,24,8,chalk);
  }else if(u===PAINT){
    cabinet(c,-r,-67,2*r,63,violet);
    spray(c,0,-37,.55,lime,blush,-.2);
  }else if(u===COFFEE){
    for(let x=-r+6;x<=r-6;x+=11){
      box(c,x,-75,5,72,ink);
      pathInk(c,[[x-3,-74],[x+2,-88],[x+6,-74]],bronze);
    }
    for(const y of [-62,-20])box(c,-r,y,2*r,6,oak);
    lens(c,0,-45,19,18,ink);lens(c,0,-45,19,18,bronze,3);
    cup(c,0,-40,.5);
  }else if(u===STORM){
    for(const y of [-62,-37]){
      frame(c,-r,y,2*r,18,ink);
      stripe(c,-r+3,y+3,2*r-6,12,red,cream,16);
    }
    orb(c,0,-65,17,17,butter);
    pathInk(c,[[6,-77],[-7,-65],[0,-65],[-6,-52],[9,-67],[2,-67]],ink);
  }else {
    frame(c,-r,-78,r*2,76,'#48122d');
    for(let i=-2;i<=2;i++)frame(c,i*17-8,-72,17,66,red,'#7c142c',2);
    lens(c,0,-46,27,20,butter,3);
    for(let n=-1;n<=1;n++)line(c,n*12-3,-39,n*12+3,-53,cream,4);
    box(c,-r,-81,r*2,5,bronze);
  }
}

// Cache only one district per destination context. A gate's open and closed
// silhouettes must be independent when the studio renders the two in turn.
const atlas=new WeakMap();
function paint(c,u,b){
  c.lineJoin='round';
  if(b.id==='pass')gate(c,b,u);
  else renderers[u](c,b);
}
function prop(c,room,b,time=0,{player,reducedMotion}={}){
  const u=room.universe;
  c.save();
  c.translate(b.x,b.y+FOOT+b.h/2);
  if(player&&player.y<b.y&&player.y>b.y-259&&Math.abs(player.x-b.x)<b.w/2+27)c.globalAlpha*=.35;
  if(!b.opened)lens(c,1,-5,b.w*.54,17,'#0e122778');
  let group=atlas.get(c);
  if(!group||group.u!==u){
    group={u,images:new Map()};
    atlas.set(c,group);
  }
  const key=b.opened?'open':b.id,mid=Math.ceil(b.w/2)+79;
  let img=group.images.get(key);
  if(!img&&c.canvas?.ownerDocument) {
    const layer=c.canvas.ownerDocument.createElement('canvas');
    layer.width=2*mid;layer.height=369;
    const brush=layer.getContext('2d');
    if(brush){
      brush.translate(mid,312);paint(brush,u,b);
      img=layer;group.images.set(key,img);
    }
  }
  if(img)c.drawImage(img,-mid,-312);
  else paint(c,u,b);
  const t=reducedMotion?0:time;
  if(b.id==='theatre'){
    for(let i=0;i<9;i++){
      const x=-130+(i*29+px(t*28)%29);
      dot(c,x,-62,3,chalk);flare(c,x,-62,14,'#ffc5546c');
    }
  }else if(b.id==='cafe') {
    for(const s of sides){
      for(let j=0;j<3;j++){
        const phase=(j/3+t*.24)%1;
        lens(c,s*77+Math.sin(j+t*2)*4,-40-phase*32,7+phase*13,8+phase*7,'#fff6cf2a');
      }
    }
  }else if(b.id==='sound'){
    for(const s of sides)dot(c,s*74,-70,15+2*Math.sin(t*7),lime,3);
  }
  c.restore();
}

// Animated accents use seconds, and all return to a single frame when the
// reduced motion setting is selected. No floor data is mutated at runtime.
function air(c,room,layout,time=0,{reducedMotion}={}){
  const u=room.universe,t=reducedMotion?0:time;
  c.save();c.translate(0,FOOT);
  if(u===SPACE){
    for(const road of layout.paths.filter(p=>p.id==='belt'||p.id==='tube')){
      for(let j=1;j<road.points.length;j++){
        const [x,y]=road.points[j-1],[a,b]=road.points[j];
        const distance=Math.hypot(a-x,b-y);
        if(distance<82)continue;
        const f=(t*125/distance+j*.23)%1;
        c.save();c.translate(x+(a-x)*f,y+(b-y)*f);c.rotate(Math.atan2(b-y,a-x));
        orb(c,0,0,19,12,j%2?coral:cream);box(c,-5,-9,7,17,navy);box(c,-9,-6,9,3,chalk);
        c.restore();
      }
    }
  }else if(u===SPRING){
    for(let i=0;i<28;i++){
      const x=(i*673+t*12)%2130-115,y=i*387%1370;
      for(let j=-1;j<=1;j++)lens(c,x+j*46,y+18*j*j,65,41,'#2436560c');
    }
    for(let i=0;i<60;i++){
      const x=(i*537+t*39)%1904,y=263+i*489%779+Math.sin(t*4+i)*7;
      line(c,x,y,x+5,y+2,cream,2);
    }
  }else if(u===PAINT){
    for(const p of layout.paths.filter(p=>['rush','graffiti'].includes(p.id))){
      c.save();c.lineDashOffset=-t*175;
      dashed(c,p.points,4,'#ffffe8da',11,145);c.restore();
    }
  }else if(u===COFFEE){
    for(let i=0;i<100;i++){
      const x=(i*677+t*49)%1910,y=(i*967+t*27)%1159;
      const d=Math.sin(i+t*2)*7;
      pathInk(c,[[x,y],[x+3,y+d],[x+10,y+d],[x+4,y]],i%2?'#d9444daf':'#a32e48ba');
    }
    for(let j=0;j<7;j++){
      const x=(j*361+t*15)%2010-100,y=236+j*115;
      lens(c,x,y,205,27,'#ebd5eb0e');
    }
  }else if(u===STORM){
    for(let j=0;j<135;j++){
      const x=(j*591+t*119)%2026-60,y=j*107%1190+Math.sin(t*4+j)*7;
      line(c,x,y,x+7,y-3,j%2?'#edd0819c':'#6549348b',3);
    }
    const phase=t%11;
    if(phase>8&&phase<10){
      c.globalAlpha*=.7*Math.sin((phase-8)*Math.PI/2);
      pathInk(c,[[681,-9],[754,112],[722,143],[858,256],[803,258],[851,318]],'#8396fa',7);
      pathInk(c,[[681,-9],[754,112],[722,143],[858,256],[803,258],[851,318]],chalk,3);
      flare(c,851,318,161,'#9bafff7a');
    }
  }else{
    for(let i=0;i<94;i++){
      const x=139+i*391%1630,y=553+i*163%318;
      const v=1+Math.sin(t*2+i);
      box(c,x,y,3+v*5,2,i%2?'#ffeea595':'#ff358f80');
    }
    for(const s of sides){
      const x=827+s*148;
      pathInk(c,[[x,623],[x+s*(81+51*Math.cos(t)),449],[x+s*(171+48*Math.cos(t)),447]],'#ffda9919');
    }
  }
  c.restore();
}

export default {
  [SPACE]:{
    plan:pneumatic,ground,prop,air,
    brief:'À New New York, la ligne de tubes décrit deux grandes boucles en verre menthe. Le ruban supérieur franchit les dépôts. Le second descend sur un aiguillage circulaire dans l’axe du hangar. La trappe à colis permet de passer directement du quai nord à la boucle sud, entre deux pompes.',
    sprites:{
      bay:'Hangar postal. Large demi-dôme vermillon souligné par deux colonnes de verre vert. Enseigne en forme de colis en orbite au-dessus du volet bleu et d’une pile de cartons.',
      rings:'Tour des anneaux. Trois soucoupes inclinées de diamètres décroissants, bandes corail et jaune et rangées de hublots sous une petite antenne.',
      spindle:'Tour de tri pneumatique. Fût menthe nervuré de bandeaux bleus, couronne orange et bulle de verre allongée entre deux tubes vert clair.',
      depot:'Bureau des arrivées. Deux étages de guichets arrondis sous une lentille en verre bleu pâle. Comptoir rempli de colis sur bande alternée.',
      pipe:'Collecteur du nord. Trois tubes de tailles décroissantes, reflets blancs et colliers de cuivre vert sur une cuve de métal à hublots.',
      cargo:'Quai de chargement. Caisses brunes fermées par des bandes crème et étiquetées, alignées sur une plateforme turquoise marquée de rayures obliques.',
      capsule:'Centre de contrôle. Petite tour au sommet bleu translucide, double soucoupe orange et crème. Deux tubes grimpent le long du pied cylindrique.',
      parcels:'Annexe des colis. Guichet jaune paille à corniche elliptique et petites fenêtres lumineuses. Cartons aux rubans croisés en façade.',
      pump:'Aspiration ouest. Tube unique à ouverture elliptique bleu sombre, colliers turquoise et filet de lumière blanche sur un socle circulaire.',
      pass:'Sas des livraisons. Volet bleu rayé de vert et emblème de caisse sur disque orange. Le volet rentre sous le sol et les deux tubes latéraux passent au vert.',
      meter:'Manomètre est. Haute conduite vitrée dont les bagues épaisses laissent voir un courant turquoise. Trois hublots en pied, manomètre rond à aiguille et balise rouge au sommet.',
      desk:'Réception du fret. Rotonde à trois rangées de petites baies bleues. Dôme transparent, rive jaune et colis à la sortie du tapis.',
      hopper:'Bifurcation des tubes. Deux canalisations décalées montent au-dessus du collecteur circulaire, avec raccords verts et embouchures bleu marine.',
      skiff:'Navette de livraison. Coque turquoise effilée, grande verrière ronde et ailerons corail au-dessus de deux patins à sustentation bleue.',
      locker:'Consigne orbitale. Caisses de plusieurs largeurs contre une tour basse jaune et bleue. Réverbération blanche sur la coupole en verre.'
    }
  },
  [SPRING]:{
    plan:suburb,ground,prop,air,
    brief:'À Springfield, deux boucles de bus contournent les maisons à pignon et les massifs de la rue. Un chemin à travers les pelouses relie les perrons au passage piéton central. Le bus des écoliers et la navette de la centrale attendent face aux deux arrêts. Le portail à l’est évite le détour par la bretelle.',
    sprites:{
      orchard:'Pavillon du verger. Crépi jaune, toiture verte à tuiles quadrillées, petite fenêtre de chien-assis et deux massifs arrondis de part et d’autre du seuil.',
      home:'Maison du carrefour. Façade abricot et haut pignon décentré, garage crème à lames horizontales, toiture rouge et boîte aux lettres sur poteau.',
      lawn:'Pavillon des pelouses. Mur bleu pastel et toiture violette. Baie divisée en quatre au-dessus du garage, volets clairs et buissons courts.',
      plant:'Tours de refroidissement. Deux silhouettes gris perle évasées au sommet. Larges bouches ovales et bandes orange au-dessus d’une haie vert vif.',
      oak:'Chêne du quartier. Tronc fourchu et feuillage en boules imbriquées. Reflets vert citron sur la cime et buisson compact devant les racines.',
      school:'École de la boucle est. Petite horloge ronde sur une frise rouge, hautes fenêtres à croisillons, murs pêche et double porte bleue.',
      stop:'Arrêt des écoliers. Poteau d’acier gris et disque jaune bordé d’encre. Le pare-brise bleu et les deux roues noires se lisent à distance.',
      cedar:'Petit arbre du perron. Deux branches épaisses en V, cime vert pomme au contour sombre et petites touffes de gazon devant le tronc.',
      garden:'Jardin du virage. Large feuillage en deux niveaux ponctué de touches jaunes. Buisson rond au pied du tronc en biais.',
      yellow:'Car des écoliers. Carrosserie jaune et noire, fenêtres à reflet bleu, petits feux rouges, pare-chocs chromé et grandes roues sombres.',
      blue:'Navette de la centrale. Autobus bleu clair aux vitres fumées. Éclair sombre sur plaque crème, double porte étroite et feux rouges sur le pavillon.',
      sign:'Panneau de la navette. Petit arrêt jaune sur mât gris, pictogramme de bus avec vitre bleue et deux roues sous le disque.',
      hedge:'Haie du portail. Massif arrondi vert foncé aux reflets clairs derrière une clôture courte à pointes blanches.',
      pass:'Portail du lotissement. Panneau à bandes jaunes et anthracite portant un disque rouge barré de blanc. Ouvert, le panneau libère la rue entre les balises vertes.',
      fence:'Clôture du tournant. Planches blanches jointives à extrémités triangulaires. La haie dépasse en trois lobes de tailles inégales.'
    }
  },
  [PAINT]:{
    plan:skatepark,ground,prop,air,
    brief:'La gare routière de Shibuya-chō est traversée par deux rails, rose et citron, qui se coupent devant le mur des enceintes. La boucle du haut longe les panneaux peints. Au sud les rampes et les rambardes signalent le retour. Le panneau amovible dégage la descente vers les quais de l’est.',
    sprites:{
      sound:'Mur du son. Quatre enceintes à membranes concentriques, un indicateur circulaire aux barres turquoise, deux antennes et un graffiti orange sur caisse violette.',
      board:'Panneau du toit. Affiche azur inclinée sur deux piliers orange, éclat fuchsia aux contours noirs et trait vert acide dégoulinant.',
      bus:'Bus du terminus. Caisse orange trapue sur roues en forme de haut-parleurs. Baies bleues, chevrons jaunes et fresque verte en travers du parement.',
      drain:'Réserve de peinture. Groupe de bombes aérosols de hauteurs différentes. Bouchons métalliques, buses bleu ciel et étiquettes sombres à trait assorti.',
      high:'Affiche des hauteurs. Grand panneau vert citron à motif violet et jaune. Éclats blancs sur peinture fraîche et socle rayé noir et orange.',
      turn:'Tremplin de service. Rampe haute et étroite à joue violette et bande de roulement vert acide, profil en trois segments.',
      shop:'Boutique de sprays. Marquise rayée rose et noire sur fond turquoise, alignement d’aérosols orange, verts et roses devant la vitrine.',
      pylon:'Signal du quai. Mât orange avec manchon à bandes violettes et vertes, feu rond et petit socle jaune à bord noir.',
      pass:'Affiche coulissante. Graffiti rose et citron sur petite affiche violette. Après déverrouillage, deux poteaux rayés à feux verts marquent le passage.',
      drum:'Feu de sortie. Fin support orange sur embase jaune, trois touches colorées autour du boîtier rond en tête du pilier.',
      mural:'Mur peint du virage. Double contour noir épais, motif jaune et rose sur plaque vert acide, gouttes au bas du dessin, traverse rayée.',
      letters:'Comptoir des marqueurs. Petit volume cyan au bandeau oblique magenta, paire de bombes de peinture à reflet blanc devant le volet.',
      ramp:'Rampe des quais. Face latérale prune, liseré vert citron suivant le profil concave et quatre chevrons clairs sous la lèvre.',
      rail:'Rambarde à roulettes. Longue barre jaune vert inclinée et soulignée de blanc sur cinq montants aux patins orange.',
      lamp:'Balise de départ. Disque de signalisation noir aux feux rouge, or et vert sur perche orange. Rayures fluorescentes au milieu du mât.'
    }
  },
  [COFFEE]:{
    plan:ward,ground,prop,air,
    brief:'Dans le vingtième arrondissement, la venelle des libraires s’élargit au pied du café. La verrière et le bassin encadrent la descente vers le sud. Une traînée de feuilles rouges traverse les reflets des vitrines sur les pavés sombres. La grille de fer à l’est raccourcit le trajet vers le jardin haut.',
    sprites:{
      cafe:'Refuge du café. Devanture de bois brun à deux arches éclairées. La buée monte sur les vitres sous une enseigne en forme de tasse fumante, entre deux lanternes.',
      books:'Librairie du passage. Briques aubergine et étroites fenêtres hautes. Sous un bandeau de petites lampes, deux étagères de livres en tons ambrés.',
      glass:'Verrière du vingtième. Toit en éventail sur une ossature noire à croisillons. Lueurs mauves, rangée de fenêtres chaudes et branches de feuillage rouge à droite.',
      tree:'Érable du jardin. Branches anguleuses aux fines feuilles rouille et écarlates au-dessus d’une jardinière de bois sombre cerclée de cuivre.',
      bridge:'Galerie couverte. Petit pavillon de verre à chevrons bleutés, fines montées d’acier noir et fenêtres éclairées en bas de façade.',
      court:'Échoppe de la cour. Étagères brun et crème dans une baie en retrait. Bandeau de lanternes minuscules sur soubassement de brique violette.',
      pass:'Grille du jardin. Pointes en bronze sur barreaux noirs et médaillon de tasse au centre. Après ouverture, les poteaux de bois et leurs branches rouges restent en place.',
      boxes:'Boutique des casiers. Petit module de brique aux étroites niches sur deux niveaux. Des touches de cuir roux et de papier clair accrochent la lumière.',
      wing:'Aile des archives. Hautes fenêtres à croisillons, allège de brique, dos de livres de hauteurs différentes sur deux étages.',
      tower:'Support de passerelle. Deux montants gris ardoise cerclés de traverses noires et posés sur une base d’acier basse.',
      cabinet:'Armoire des manuscrits. Petite façade rouge sombre percée d’une large niche noire, casiers ambrés et liseré de lumière au-dessus.',
      vines:'Jardinière de la cour. Long bac aux lames de bois verticales, branches basses entrelacées et petites feuilles écarlates à reflets roses.',
      basin:'Bassin des carpes. Deux poissons vermillon opposés dans un ovale d’eau bleu sombre. Petites ondes claires à l’intérieur d’une épaisse margelle.',
      shelter:'Abri de verre. Grand toit trapézoïdal bleu fumé. Vitrage quadrillé et tache de rouge sur le montant droit, fenêtres illuminées à hauteur de banc.',
      vases:'Parterre des érables. Jardinière aux planches couleur acajou et fines branches recourbées, feuillage de quatre nuances de rouge sur fond sombre.'
    }
  },
  [STORM]:{
    plan:hill,ground,prop,air,
    brief:'Hill Valley, 1955. Les passants traversent le gazon en diagonale entre le disquaire et le bar à milkshakes. Les allées se croisent sur une rose des vents sous l’horloge de 22 h 04. Un passage entre un lampadaire et un chêne permet de retrouver la rue de stationnement une fois la barrière escamotée.',
    sprites:{
      clock:'Hôtel de ville. Clocher à couverture cuivrée au-dessus d’un portique à six colonnes. Aiguilles à 22 h 04, fenêtres ambrées et large emmarchement clair.',
      soda:'Bar à milkshakes. Façade turquoise à bandes chromées. Verre de crème glacée rose à paille rouge et cerise dans une grande enseigne ronde.',
      records:'Disquaire. Grand vinyle noir strié de sillons bleus sur enseigne crème, étiquette rouge. Porte turquoise et baies lumineuses sous la corniche.',
      storm:'Alimentation de la place. Deux poteaux à traverses superposées, trois câbles suspendus en arcs peu profonds au-dessus de la venelle.',
      flowers:'Fleuriste. Fleur rouge à pétales ronds et cœur jaune sur fronton crème, devanture de bois rose et deux massifs verts sous la vitrine.',
      motel:'Motel du boulevard. Flèche jaune sur panneau rond vermillon, bardage horizontal et guichet lumineux en retrait sous des bandes blanches.',
      car:'Berline de 1955. Pavillon anguleux, vitres d’acier, carrosserie rouge à baguette crème et roues à flancs blancs autour des enjoliveurs.',
      left:'Arbre du parc ouest. Tronc court, branches écartées et cime arrondie en deux plans de feuillage vert olive.',
      right:'Arbre du parc est. Masse large de feuilles aux pointes jaunes. Le tronc brun est à demi masqué par un buisson court.',
      van:'Fourgonnette du parking. Coffre à panneaux vert sauge, quatre ouïes, cabine vitrée et deux roues à flancs crème sous la bande chromée.',
      oak:'Petit chêne de la barrière. Tronc fourchu et frondaison à deux étages. Quelques touches de jaune sur une silhouette vert mousse.',
      pass:'Barrage de l’orage. Deux lattes à bandes rouges et crème, disque jaune marqué d’un éclair. Les lattes relevées laissent deux potelets gris à feux verts.',
      lamp:'Lampadaire du parc. Globe ovoïde couleur miel coiffé d’un chapeau gris, double soutien en métal et halo diffus au-dessus de la rue.',
      post:'Réverbère du stationnement. Mât sobre bleu ardoise, bras courts en V sous une lampe de verre jaune et base rectangulaire renforcée.'
    }
  },
  [THEATRE]:{
    plan:theatre,ground,prop,air,
    brief:'À Kamurocho, l’avenue contourne le parvis du cinéma et rejoint la tour aux écrans bleus. Les ruelles croisent une allée de lanternes au sud. Sur la place du Théâtre, le dallage grenat reflète les feux de la marquise et les enseignes de karaoké. Le rideau écarlate ouvre sur les taxis.',
    sprites:{
      theatre:'Cinéma du parvis. Deux bobines de film entourées de rideaux rouges et d’ampoules dorées. Sept portes vitrées sous une grande marquise écarlate.',
      tower:'Tour des écrans. Deux blocs de bureaux effilés à fenêtres cyan. Grand écran d’analyse sonore, filets de lumière bleue et caissons verticaux rouges.',
      karaoke:'Salle de karaoké. Grande paire de notes blanches sur enseigne rose. Barres verticales de lumière et vitrine de fenêtres magenta.',
      bar:'Bar des habitués. Façade basse bordée de néons rouges. Lanternes en papier orange suspendues en ligne devant les battants de bois sombre.',
      pachinko:'Salle de jeu. Cartouches or et magenta sur un fond de petites baies colorées. Panneau d’entrée souligné par une ligne d’ampoules jaunes.',
      posters:'Kiosque des affiches. Caisse étroite à petites fenêtres d’or. Enseigne centrale jaune et plaques roses latérales sous deux courtes antennes.',
      gallery:'Galerie de l’étage. Baies dorées sur une structure bleu nuit. Triple ligne de panneaux colorés, devanture striée de jaune et de noir.',
      elevator:'Accès aux ascenseurs. Haute colonne à panneau rouge, pictogrammes blancs empilés sur un caisson de métal sombre à base lumineuse.',
      lanterns:'Comptoir des lanternes. Trois lanternes rondes aux stries bordeaux devant une rangée de petits carreaux miel et bois brun.',
      club:'Club du carrefour. Écran fuchsia à motifs de notes, montants roses à glyphes blancs et larges portes de verre aux reflets violets.',
      west:'Borne de la voie des taxis. Enseigne écarlate à quatre motifs de lumière sur coffret de métal, étroit liseré doré en bas.',
      pass:'Rideau des taxis. Cinq lés de tissu rouge et médaillon ovale d’or barré de trois traits. Les lés remontés dégagent la voie entre deux lanternes rouges.',
      east:'Borne de la sortie est. Plaque rouge et blanche haute et mince sur socle noir à ouverture éclairée, reflet écarlate sur la tranche.',
      noodles:'Échoppe de nouilles. Rideau de lampions orangés contre une corniche de bois laqué rouge. Baies lumineuses entre les montants sombres.',
      box:'Guichet des spectacles. Panneau central doré, deux bandes d’enseignes roses et comptoir sombre en retrait sous une ligne de lumière.'
    }
  }
};
