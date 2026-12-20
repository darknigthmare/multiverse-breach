// The seven rooftop networks share the City's interaction coordinates.
// Their floors follow the same center lines as the minimap and timed routes.
import { path, block, run, site } from './mosaicStreetPlans.js';
import { STREET_ROUTES } from './mosaicStreetRoutes.js';
import { MOSAIC_PERSON_FOOT_OFFSET as FOOT } from './mosaicCityRuntime.js';

const HEAT='Predator 2', RAMP='Cyberpunk: Edgerunners', DRAGON='Like a Dragon';
const DENVER='Metal Gear Rising', LAB='Steins;Gate', RUIN='Terminator', DECO='The Dark Knight';

function heatwave(){
  const vents=[[161,245],[282,124],[508,124],[660,276],[887,276],[887,184],[1104,184],
    [1208,288],[1411,288],[1577,122],[1722,122],[1722,245],[1740,245]];
  return {
    landmarks:[
      block('fridge','stacks',853,448,254,134),
      block('water','turbine',548,410,154,182),
      block('condenser','turbine',1166,428,157,160),
      block('chiller','turbine',1676,431,124,165),
      block('lofts','stacks',1400,432,126,150),
      block('tower','turbine',713,117,131,101),
      block('back','plinth',1261,117,142,101),
      block('head','turbine',192,435,92,140),
      block('pass','gate',297,435,108,44),
      block('tail','turbine',404,435,101,140),
      block('duct','plinth',241,636,145,103),
      block('panels','plinth',1574,679,119,124),
      block('ice','plinth',582,912,177,106),
      block('freight','kiosk',1143,919,180,111),
      block('mesh','plinth',1543,920,162,77)
    ],
    paths:[
      path('vents',65,...vents),
      path('loading',97,[161,245],[87,319],[87,550],[370,550],[434,614],[818,614],[884,548],[1307,548],[1394,575],[1790,575],[1790,295],[1740,245]),
      path('tanks',49,[508,124],[508,243],[421,330],[297,330],[297,550]),
      path('pump',51,[660,276],[660,614]),
      path('plates',53,[1057,184],[1032,209],[1032,548]),
      path('spray',52,[1307,288],[1307,548]),
      path('district',69,[1790,575],[1740,725],[1740,1040],[101,1040],[101,805],[87,550]),
      path('warehouse',72,[101,805],[303,805],[393,715],[807,715],[909,817],[1740,817]),
      path('rail',65,[370,550],[370,739],[401,770],[401,1040]),
      path('fan',59,[1403,575],[1488,660],[1488,817]),
      path('thaw',64,[818,614],[818,1040]),
      path('loop',52,[1032,548],[1128,644],[1336,644],[1336,1040]),
      path('cage',53,[524,614],[524,715],[615,806],[920,806],[1032,694],[1032,548]),
      path('bay',60,[303,805],[401,805],[422,826],[590,826],[615,806]),
      path('factory',57,[1395,575],[1395,817])
    ],
    flow:run(...STREET_ROUTES[HEAT].slice(3),vents[1],vents[3],vents[5],vents[7],vents[9]),
    sites:[site('A',161,245,'Rue des glacières','Icehouse row'),site('B',1740,1040,'Retour au dépôt','Depot return')]
  };
}

function viaduct(){
  const exit=[[180,245],[314,111],[517,111],[659,253],[830,253],[948,135],[1178,135],
    [1356,313],[1529,313],[1640,202],[1740,202],[1740,245]];
  return {
    landmarks:[
      block('core','stacks',849,449,251,127),
      block('estate','stacks',512,410,171,166),
      block('screen','kiosk',1190,404,150,185),
      block('pylon','turbine',224,427,149,123),
      block('coolant','turbine',676,103,127,83),
      block('block','stacks',1344,116,117,101),
      block('pier','turbine',1382,450,86,120),
      block('pass','gate',1483,450,106,43),
      block('sign','turbine',1585,450,86,115),
      block('duct','plinth',1720,457,81,123),
      block('toll','kiosk',195,654,118,119),
      block('train','plinth',532,911,241,100),
      block('rail','plinth',1195,913,257,89),
      block('ramp','plinth',1599,668,169,123)
    ],
    paths:[
      path('expressway',84,...exit),
      path('eastbound',108,[90,552],[458,552],[657,751],[1128,751],[1329,550],[1817,550]),
      path('westbound',94,[1817,818],[1356,818],[1090,552],[723,552],[451,824],[91,824]),
      path('north',65,[180,245],[89,336],[89,1040],[1740,1040],[1740,812],[1817,739],[1817,322],[1740,245]),
      path('east-pier',65,[1483,313],[1483,550],[1411,622],[1411,818]),
      path('northwest',54,[314,111],[378,175],[378,552]),
      path('stairs',57,[659,253],[659,615]),
      path('hotel',61,[948,135],[1055,242],[1055,552]),
      path('switch',55,[1356,313],[1304,365],[1304,575]),
      path('roadworks',66,[657,751],[558,652],[558,552],[723,552]),
      path('arrival',78,[820,552],[820,1040]),
      path('store',53,[319,552],[319,1040]),
      path('bank',63,[1356,818],[1356,1040]),
      path('south',60,[451,824],[820,824],[850,794],[1128,794],[1171,835],[1356,835])
    ],
    flow:run(...STREET_ROUTES[RAMP].slice(3),exit[2],exit[3],exit[5],exit[7],exit[9]),
    sites:[site('A',1740,245,'Bretelle du ciel','Sky ramp'),site('B',319,1040,'Rue des foules','Crowd street')]
  };
}

function summit(){
  const ledge=[[180,245],[296,245],[420,369],[550,239],[725,239],[838,126],[1082,126],
    [1214,258],[1365,258],[1520,103],[1627,103],[1740,216],[1740,245]];
  return {
    landmarks:[
      block('roost','stacks',813,442,267,148),
      block('sky','stacks',538,436,134,137),
      block('lift','stacks',1141,414,184,184),
      block('wings','stacks',270,466,140,106),
      block('west','turbine',579,119,150,90),
      block('east','plinth',1282,111,135,90),
      block('lounge','kiosk',1470,456,211,136),
      block('beacon','turbine',1685,427,67,177),
      block('pool','plinth',1612,698,94,105),
      block('guard','turbine',121,652,86,125),
      block('pass','gate',218,652,103,42),
      block('desk','kiosk',333,652,113,127),
      block('screen','plinth',624,924,183,89),
      block('glass','plinth',1184,926,245,89),
      block('sill','turbine',1511,925,106,80)
    ],
    paths:[
      path('ledge',63,...ledge),
      path('penthouse',79,[445,707],[584,568],[1148,568],[1291,711],[1153,839],[577,839],[445,707]),
      path('ornament',60,[445,707],[620,707],[692,779],[927,779],[999,707],[1291,711]),
      path('left',55,[420,369],[420,731],[483,794],[483,1040]),
      path('stair',62,[725,239],[638,326],[638,568]),
      path('panorama',62,[1082,126],[995,213],[995,568]),
      path('roof',59,[1365,258],[1307,316],[1307,568],[1148,568]),
      path('meridian',76,[820,568],[820,1040]),
      path('rooflight',56,[180,245],[100,325],[100,556],[420,556]),
      path('side',62,[218,556],[218,808],[344,808],[445,707]),
      path('west-walk',61,[218,808],[218,1040],[1740,1040],[1740,245]),
      path('gallery',55,[1307,568],[1616,568],[1706,658],[1706,778],[1740,812]),
      path('pier',61,[1521,568],[1521,807],[1740,807]),
      path('rim',68,[1291,711],[1379,799],[1521,799]),
      path('return',64,[1379,799],[1379,1040])
    ],
    flow:run(...STREET_ROUTES[DRAGON].slice(3),ledge[1],ledge[3],ledge[5],ledge[7],ledge[9]),
    sites:[site('A',1740,245,'Balcon du levant','Eastern balcony'),site('B',218,1040,'Loge de réception','Reception lounge')]
  };
}

function marshal(){
  const slant=[[180,245],[295,245],[400,140],[618,140],[751,273],[887,273],[989,171],
    [1269,171],[1372,274],[1498,274],[1619,153],[1740,153],[1740,245]];
  return {
    landmarks:[
      block('prism','stacks',925,448,186,128),
      block('glass','stacks',528,401,172,174),
      block('rotor','turbine',1191,410,133,191),
      block('fork','turbine',674,433,77,164),
      block('pass','gate',771,433,104,42),
      block('pad','turbine',1514,437,114,142),
      block('station','stacks',272,430,168,173),
      block('glasshouse','kiosk',835,119,163,103),
      block('pivot','turbine',1694,472,85,110),
      block('truss','plinth',1607,696,145,107),
      block('series','plinth',332,643,90,120),
      block('runner','plinth',626,920,158,105),
      block('dispatch','kiosk',1200,924,211,99),
      block('block','plinth',1616,906,140,94)
    ],
    paths:[
      path('roof',69,...slant),
      path('delta',111,[137,807],[376,807],[637,546],[1045,546],[1311,812],[1740,812]),
      path('pulse',69,[376,807],[654,807],[897,564],[1309,564],[1510,765],[1740,765]),
      path('east',65,[1740,245],[1805,310],[1805,746],[1740,812]),
      path('tram',60,[1510,765],[1240,765],[1038,563]),
      path('west',67,[180,245],[107,318],[107,765],[137,807],[137,1040],[1740,1040],[1740,812]),
      path('blast',59,[771,273],[771,546],[832,607]),
      path('rail',61,[400,140],[400,572],[555,572],[583,600]),
      path('slats',64,[989,171],[1076,258],[1076,546]),
      path('duct',63,[1372,274],[1372,564],[1309,564]),
      path('belt',61,[1619,153],[1619,564],[1372,564]),
      path('walk',59,[421,1040],[421,807]),
      path('middle',70,[820,641],[820,1040]),
      path('tail',57,[1510,765],[1510,1040]),
      path('guide',55,[107,556],[400,556])
    ],
    flow:run(...STREET_ROUTES[DENVER].slice(3),slant[2],slant[4],slant[6],slant[8],slant[10]),
    sites:[site('A',180,245,'Coursive de verre','Glass walkway'),site('B',1510,1040,'Plateau des équipes','Crew deck')]
  };
}

function timelines(){
  const cable=[[180,245],[236,301],[380,301],[380,210],[641,210],[695,156],[861,156],
    [861,273],[1068,273],[1179,162],[1284,162],[1410,288],[1664,288],[1740,212],[1740,245]];
  return {
    landmarks:[
      block('clock','stacks',814,449,235,125),
      block('radio','turbine',492,443,169,146),
      block('dish','stacks',1189,438,158,143),
      block('board','kiosk',251,441,131,128),
      block('spares','plinth',596,110,126,78),
      block('twin','turbine',1058,115,93,76),
      block('terrace','kiosk',1547,435,160,151),
      block('relay','turbine',1381,446,74,128),
      block('gatepost','turbine',204,660,61,103),
      block('pass','gate',290,660,101,44),
      block('console','kiosk',397,660,106,110),
      block('bottles','plinth',268,928,172,94),
      block('south','plinth',608,914,154,91),
      block('receiver','turbine',1176,927,178,98),
      block('rail','plinth',1446,926,111,91)
    ],
    paths:[
      path('cable',53,...cable),
      path('clock',58,[128,553],[474,553],[525,604],[765,604],[821,548],[1259,548],[1310,599],[1497,599],[1544,552],[1690,552]),
      path('return',64,[180,245],[103,322],[103,528],[128,553],[128,801],[395,801],[485,711],[635,711],[721,797],[1114,797],[1207,704],[1472,704],[1579,811],[1740,811]),
      path('workshop',46,[380,301],[356,325],[356,553]),
      path('transmit',54,[641,210],[641,604],[641,717]),
      path('receive',55,[1068,273],[1032,309],[1032,548],[1087,603],[1087,797]),
      path('case',51,[1410,288],[1310,388],[1310,599]),
      path('attic',55,[1740,245],[1690,295],[1690,552],[1740,602],[1740,1040]),
      path('inventors',62,[290,553],[290,801]),
      path('cross',61,[821,548],[821,1040]),
      path('copper',45,[485,711],[485,564]),
      path('diode',47,[821,712],[924,609],[1087,609]),
      path('valve',55,[1207,704],[1207,548]),
      path('lab',52,[1472,704],[1472,599]),
      path('rail',59,[460,736],[460,1040],[1740,1040]),
      path('bypass',48,[1334,704],[1334,1040])
    ],
    flow:run(...STREET_ROUTES[LAB].slice(3),cable[2],cable[4],cable[6],cable[9],cable[11]),
    sites:[site('A',180,245,'Toit des ondes','Radio roof'),site('B',1740,1040,'Sortie des ateliers','Workshop exit')]
  };
}

function wasteland(){
  const gully=[[180,245],[305,120],[500,120],[573,193],[573,300],[731,300],[911,120],
    [1073,120],[1216,263],[1381,263],[1449,331],[1610,331],[1740,201],[1740,245]];
  return {
    landmarks:[
      block('shelter','stacks',834,447,253,140),
      block('hulk','stacks',529,438,168,133),
      block('charge','turbine',1164,424,141,174),
      block('wall','stacks',226,425,126,187),
      block('rubble','plinth',360,405,85,143),
      block('spire','turbine',745,115,122,109),
      block('bunker','stacks',1311,120,143,97),
      block('wreck','plinth',1479,454,194,129),
      block('support','turbine',1578,664,84,98),
      block('pass','gate',1678,664,107,39),
      block('blockade','plinth',1780,664,82,108),
      block('gun','turbine',287,657,110,93),
      block('rail','plinth',575,914,209,94),
      block('rig','turbine',1220,930,133,86),
      block('trench','plinth',1534,916,189,86)
    ],
    paths:[
      path('gully',66,...gully),
      path('cover',81,[180,245],[105,320],[105,532],[147,574],[412,574],[511,673],[826,673],[944,555],[1233,555],[1328,650],[1473,650],[1579,544],[1740,544],[1740,245]),
      path('refuge',69,[573,300],[655,382],[655,571],[559,667]),
      path('power',57,[1073,120],[1021,172],[1021,555]),
      path('hollow',61,[1381,263],[1322,322],[1322,644]),
      path('left',59,[147,574],[147,787],[351,787],[378,814],[1249,814],[1315,748],[1518,748],[1599,829],[1740,829]),
      path('bars',55,[380,574],[380,814],[431,865],[431,1040]),
      path('run',64,[655,571],[826,571],[826,1040]),
      path('sweep',50,[1182,814],[1289,707],[1289,611]),
      path('rescue',54,[1678,544],[1678,829]),
      path('pier',59,[431,1040],[1740,1040],[1740,812]),
      path('side',48,[1387,748],[1387,1040]),
      path('fence',55,[1740,544],[1874,544],[1874,812],[1740,812]),
      path('yard',57,[911,588],[938,615],[1122,615],[1194,687],[1194,802]),
      path('rack',52,[538,814],[538,673],[603,608])
    ],
    flow:run(...STREET_ROUTES[RUIN].slice(3),gully[2],gully[4],gully[6],gully[8],gully[10]),
    sites:[site('A',180,245,'Tranchée du nord','North trench'),site('B',1740,1040,'Issue de secours','Escape tunnel')]
  };
}

function gotham(){
  const ridge=[[180,245],[315,245],[315,131],[578,131],[708,261],[994,261],
    [1112,143],[1391,143],[1391,251],[1678,251],[1740,189],[1740,245]];
  return {
    landmarks:[
      block('spire','stacks',818,448,242,137),
      block('crown','stacks',499,413,183,187),
      block('watch','stacks',1161,422,146,165),
      block('lamp','turbine',265,426,108,148),
      block('tanks','turbine',809,123,128,100),
      block('upper','stacks',1520,433,161,143),
      block('lift','kiosk',1363,450,61,144),
      block('cable','plinth',1668,412,72,112),
      block('ramp','plinth',274,649,123,94),
      block('pier','turbine',1612,684,91,89),
      block('desk','plinth',527,922,142,108),
      block('pass','gate',661,922,106,40),
      block('post','turbine',752,922,66,107),
      block('bridge','plinth',1149,917,171,91),
      block('vault','kiosk',1467,918,158,77)
    ],
    paths:[
      path('ridge',59,...ridge),
      path('board',81,[373,559],[1279,559],[1279,816],[373,816],[373,559]),
      path('east',60,[1279,559],[1645,559],[1740,654],[1740,812],[1279,812]),
      path('west',61,[180,245],[128,297],[128,754],[190,816],[373,816]),
      path('arch',67,[1645,559],[1740,464],[1740,245]),
      path('light',55,[315,245],[363,293],[363,559]),
      path('gargoyle',64,[708,261],[643,326],[643,559]),
      path('shaft',67,[994,261],[994,559]),
      path('under',49,[1391,251],[1284,358],[1284,559]),
      path('square',62,[661,559],[661,816],[661,1040]),
      path('square-east',65,[1046,559],[1046,816]),
      path('chess',61,[373,685],[1492,685],[1492,812]),
      path('plaza',70,[820,559],[820,1040]),
      path('glass',62,[128,559],[373,559]),
      path('south',58,[1740,812],[1740,1040],[357,1040],[357,816]),
      path('docks',53,[1284,812],[1322,850],[1322,1040])
    ],
    flow:run(...STREET_ROUTES[DECO].slice(3),ridge[2],ridge[4],ridge[6],ridge[8],ridge[10]),
    sites:[site('A',180,245,'Toit des réservoirs','Water tower roof'),site('B',1740,1040,'Palier des ascenseurs','Lift landing')]
  };
}

const TAU=Math.PI*2;
const ink='#0e1324',ash='#222c3f',steel='#5b708d',ice='#9abed8',white='#fffcf0';
const bronze='#b87b42',rust='#9a482c',sand='#e9aa64',toast='#623127',pale='#ffdfab',gold='#eabc57';
const cobalt='#234697',blue='#23bfff',cyan='#47f8ff',slate='#3d4f67',pink='#ff4772';
const acid='#e9fc2b',scarlet='#ff292e',orange='#ff7027',wine='#8b1733',jade='#268378';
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

// Floor bands, seams, surface damage and landmarks painted at foot contact.
function flakes(c,x,y,r,n,col,rnd){
  for(let i=0;i<n;i++){
    const u=x+(rnd()-.5)*r*2,v=y+(rnd()-.5)*r,a=2+rnd()*7;
    pathInk(c,[[u-a,v+2],[u,v-a*.65],[u+a*.77,v+1],[u+a*.89,v+4]],col[i%col.length]);
  }
}
function fracture(c,x,y,size,color,rnd){
  for(let n=0;n<3;n++){
    const a=TAU*(n/3+rnd()*.12),pts=[[x,y]];
    let u=x,v=y;
    for(let i=0;i<5;i++){
      const b=a+rnd()-.5;
      u+=size*.2*Math.sin(b);v+=size*.12*Math.cos(b);
      pts.push([u,v]);
    }
    pathInk(c,pts,color,n%2?1:2);
  }
}
function panels(c,room,rnd,w,h,body,shade,rim){
  box(c,0,0,room.worldW,room.worldH,shade);
  for(let y=0;y<room.worldH;y+=h)for(let x=0;x<room.worldW;x+=w){
    box(c,x+2,y+2,w-4,h-4,body);
    box(c,x+2,y+2,w-4,2,rim);
    box(c,x+2,y+2,2,h-4,rim);
    if(rnd()<.46)box(c,x+4,y+4,w-8,h-8,'#080d2526');
    for(const a of [9,w-9])for(const b of [8,h-8])box(c,x+a-1,y+b-1,3,3,shade);
    if(rnd()<.06){
      for(let j=0;j<7;j++)box(c,x+w*.25+j*w*.067,y+h*.31,4,h*.38,shade);
    }
  }
}
function ledge(c,pts,tint,trim,width){
  pathInk(c,pts,ink,width+7);
  pathInk(c,pts,tint,width+3);
  pathInk(c,pts,trim,width);
}
function landing(c,x,y,r,col,edge){
  c.save();c.translate(x,y);c.scale(1,.57);
  dot(c,0,0,r,edge);
  dot(c,0,0,r-4,col,5);
  dot(c,0,0,r*.75,col,2);
  for(let i=0;i<8;i++){
    c.rotate(TAU/8);box(c,-3,r*.79,6,r*.12,col);
  }
  for(const s of sides)box(c,s*r*.34-r*.08,-r*.51,r*.16,r*1.02,col);
  box(c,-r*.31,-r*.09,r*.62,r*.18,col);
  c.restore();
}
function warmFloor(c,room,layout,rnd){
  slab(c,room,85,58,['#8d5b41','#8d583f','#986040'],rnd,'#5b3731','#cb8050');
  for(let i=0;i<195;i++){
    const x=rnd()*room.worldW,y=rnd()*room.worldH;
    fracture(c,x,y,32,'#40192a8c',rnd);
    flakes(c,x,y,53,9,['#582f2c','#c48652','#dea072'],rnd);
  }
  c.translate(0,FOOT);
  layers(c,layout,[[19,'#41262a'],[14,'#dc9c55'],[8,'#674538'],[1,'#a56547'],[-9,'#69423c']]);
  for(const road of layout.paths){
    if(road.width>=70){
      dashed(c,road.points,4,'#ffb35a9c',47,32);
    }else if(['vents','rail','pump','plates'].includes(road.id)){
      dashed(c,road.points,road.width-12,'#bb73546c',3,29);
    }
  }
  for(const [x,y,w] of [[848,563,167],[1127,570,88],[545,555,98],[170,539,76],[462,789,130]]){
    box(c,x-w/2-2,y-18,w+4,36,toast);
    box(c,x-w/2,y-16,w,32,'#413137');
    for(let j=4;j<w-4;j+=8)box(c,x-w/2+j,y-14,4,28,'#9b7463');
    box(c,x-w/2,y-18,w,2,'#e3985a');
    for(let i=0;i<5;i++)lens(c,x+rnd()*w-w/2,y+12,21,5,'#bee9eb21');
  }
  for(const pts of [[[381,607],[396,667],[647,667],[711,604]],[[1213,582],[1182,612],[1062,612]],[[1400,730],[1484,730],[1516,760]]]){
    for(const [w,col] of [[12,toast],[7,'#ad7558'],[3,'#e8ae6d']])pathInk(c,pts,col,w);
  }
  landing(c,818,715,98,'#ffb66f','#68453c');
  for(let j=0;j<170;j++) {
    const x=6+rnd()*1863,y=338+rnd()*679;
    box(c,x,y,2+rnd()*11,2,rnd()<.5?'#462f3862':'#ebb15a39');
  }
}
function rampFloor(c,room,layout,rnd){
  panels(c,room,rnd,127,83,'#2c2145','#15162b','#4a416c');
  c.translate(0,FOOT);
  for(let i=0;i<155;i++){
    const x=rnd()*1920,y=rnd()*1120;
    for(let j=0;j<4;j++)box(c,x,y+j*8,2+rnd()*31,4,j%2?'#da2e5a56':'#275ba68e');
  }
  layers(c,layout,[[19,ink],[12,'#574778'],[5,'#856786'],[0,'#2f2c4d'],[-8,'#382951']]);
  for(const road of layout.paths){
    if(['westbound','eastbound','expressway'].includes(road.id)){
      const tint=road.id==='westbound'?cyan:road.id==='eastbound'?acid:pink,w=road.width;
      const shadow=road.points.map(([x,y])=>[x-5,y+13]);
      pathInk(c,shadow,'#0e071ea8',w+10);
      ledge(c,road.points,tint,'#17192e',w);
      pathInk(c,road.points,'#35314f',w-19);
      dashed(c,road.points,4,tint,32,28);
    }
  }
  for(const [x,y,a,tint] of [[498,590,.785,acid],[1254,625,-.785,acid],[1263,719,.785,cyan],[625,649,-.785,cyan],[845,552,0,cyan],[820,905,-1.57,acid]])chevrons(c,x,y,a,tint);
  for(const [x,y] of [[850,751],[1490,550],[330,552],[516,111]]) {
    lens(c,x,y,52,29,ink);lens(c,x,y,47,25,pink,3);
    for(let j=-1;j<2;j++)line(c,x+j*15-5,y+11,x+j*15+5,y-11,acid,7);
    flare(c,x,y,68,'#ed3b7c42');
  }
  for(let i=0;i<8;i++){
    const x=708+i*30;
    box(c,x,593,18,4,acid);box(c,x+9,699,16,5,cyan);
  }
}
function summitFloor(c,room,layout,rnd){
  slab(c,room,69,39,['#1e1932','#281d38','#33213a'],rnd,'#121329','#5d3649');
  c.translate(0,FOOT);
  layers(c,layout,[[14,'#120d22'],[9,'#b57648'],[4,'#5c3448'],[0,'#62313c'],[-7,'#382339']]);
  stripeRoad(c,layout,'penthouse',[49,'#b68748'],[45,'#50162c'],[29,'#7c2638']);
  for(const road of layout.paths){
    if(road.id==='penthouse'||road.id==='ledge')dashed(c,road.points,5,'#ffdb75ac',4,19);
  }
  // Inlaid brass sunburst, matched to a second, smaller wind rose upstairs.
  for(const [x,y,r] of [[820,718,174],[838,126,69],[1521,568,46],[420,731,46]]){
    c.save();c.translate(x,y);c.scale(1,.53);
    for(const [k,col] of [[1,'#17142a'],[.97,gold],[.93,'#6a2832'],[.79,'#291c2d'],[.73,'#96364a'],[.41,'#501f33']])dot(c,0,0,k*r,col);
    for(let i=0;i<32;i++){
      c.rotate(TAU/32);
      box(c,-2,r*.81,4,r*.10,gold);
      if(i%2)pathInk(c,[[-r*.055,r*.39],[0,r*.71],[r*.055,r*.39],[0,r*.24]],i%4===1?'#bd7139':'#f1cb66');
    }
    for(const k of [.89,.75,.32])dot(c,0,0,k*r,gold,2);
    dot(c,0,0,r*.23,gold);dot(c,0,0,r*.17,wine);
    c.restore();
  }
  for(const b of layout.landmarks){
    if(b.id==='pass')continue;
    for(const s of sides){
      const x=b.x+s*b.w*.31,y=b.y+b.h*.5+7;
      flare(c,x,y,68,'#ff664066');
      for(let i=0;i<14;i++)box(c,x-12+rnd()*29,y+6*i,5+rnd()*16,2,i%2?'#f3794566':'#f93e6c6d');
    }
  }
}
function glassFloor(c,room,layout,rnd){
  panels(c,room,rnd,103,63,'#617d8b','#253e51','#93afb6');
  c.translate(0,FOOT);
  for(const [x,y,w] of [[379,619,65],[682,592,114],[883,655,170],[1135,603,92],[1379,627,119]]){
    frame(c,x,y,w,42,'#3986a0',ink,4);
    for(let k=6;k<w-15;k+=18){
      pathInk(c,[[x+k,y+4],[x+k+13,y+4],[x+k+6,y+37],[x+k,y+37]],ice);
      box(c,x+k,y,3,42,'#2e5568');
    }
    box(c,x,y,w,4,'#dbedf0');
  }
  layers(c,layout,[[18,'#142d40'],[11,'#3f6172'],[6,'#efffff'],[1,'#9fb5b8'],[-14,'#acbdc1']]);
  for(const road of layout.paths){
    if(road.id==='delta'||road.id==='pulse'||road.id==='roof'){
      pathInk(c,road.points,'#536e7b',22);pathInk(c,road.points,'#f1fff8',13);
      dashed(c,road.points,7,road.id==='delta'?orange:cobalt,27,19);
    }else dashed(c,road.points,road.width-9,'#20374879',2,45);
  }
  for(const [x,y,a] of [[490,700,-.78],[1061,565,.79],[1295,798,.79],[771,319,1.57],[820,886,-1.57],[1307,558,0]])
    chevrons(c,x,y,a,'#123b54');
  for(const [x,y,w] of [[458,524,106],[865,524,107],[1159,541,109],[1511,530,103],[555,847,120],[1108,849,163]])stripe(c,x,y,w,11,'#f7ac48',ash,18);
  for(let j=-2;j<=2;j++){
    const x=820+37*j;
    box(c,x,710,23,4,'#d7f0ff');box(c,x,785,23,4,'#d7f0ff');
  }
  landing(c,820,739,88,'#e5f8ee','#315b71');
}
function wire(c,a,b,height,body,w){
  const pts=[];
  for(let i=0;i<=24;i++){
    const t=i/24;
    pts.push([a[0]*(1-t)+t*b[0],a[1]*(1-t)+t*b[1]+4*t*(1-t)*height]);
  }
  pathInk(c,pts,body,w);
}
function labFloor(c,room,layout,rnd){
  slab(c,room,73,53,['#897864','#877e75','#918071'],rnd,'#5f554d','#b39e85');
  c.translate(0,FOOT);
  for(let i=0;i<83;i++){
    const x=rnd()*1880,y=rnd()*1130;
    fracture(c,x,y,22,'#60453687',rnd);
    for(let j=0;j<5;j++)box(c,x+j*13,y,6,6,'#72615a');
  }
  layers(c,layout,[[13,'#433939'],[9,'#8e7662'],[4,'#c7af86'],[0,'#ab9a88']]);
  for(const road of layout.paths){
    if(road.id==='cable'||road.id==='clock'||road.id==='return'){
      pathInk(c,road.points,'#49362d',11);
      pathInk(c,road.points,'#e49c46',7);
      dashed(c,road.points,8,'#754633',4,46);
    }
  }
  for(const [a,b,n] of [[[512,492],[806,545],46],[[895,493],[1207,492],74],[[814,588],[820,911],25],[[492,543],[392,688],48],[[1138,811],[1470,774],38]]){
    for(let k=0;k<3;k++){
      wire(c,a,b,n+k*8,ink,4);
      wire(c,a,b,n+k*8,k===1?'#aa4b35':'#756047',2);
    }
  }
  for(const [x,y] of [[641,604],[1032,548],[821,712],[1472,704],[380,301],[290,801]]){
    lens(c,x,y,32,21,'#2f2c2e');lens(c,x,y,30,18,'#7f7060');lens(c,x,y,24,14,'#e5a156',2);
    for(let k=-2;k<=2;k++)box(c,x+k*7-1,y-9,3,18,'#3c3133');
  }
  for(let i=0;i<41;i++){
    const x=291+rnd()*1350,y=490+rnd()*375;
    if(i%2===0)box(c,x-4,y-4,11,8,'#886a4e');
    box(c,x,y,7+rnd()*6,9,i%2?'#eee0bd9e':'#c57442');
  }
}
function rubbleFloor(c,room,layout,rnd){
  slab(c,room,114,83,['#26283d','#242c43','#262a40'],rnd,'#141727','#333a4f');
  c.translate(0,FOOT);
  for(let i=0;i<240;i++){
    const x=rnd()*room.worldW,y=rnd()*room.worldH;
    lens(c,x,y,50+rnd()*73,22+rnd()*25,'#070d235e');
    flakes(c,x,y,91,36,['#0f1422','#3b3e50','#424157','#4e5269','#212536'],rnd);
  }
  layers(c,layout,[[24,'#0c112279'],[11,'#58637b'],[7,'#313e5e'],[2,'#161b31'],[-4,'#293350']]);
  for(const road of layout.paths){
    if(road.width>64){
      pathInk(c,road.points,'#1c2236',26);
      dashed(c,road.points,22,'#364261',13,9);
    }
  }
  for(let j=0;j<161;j++){
    const x=rnd()*1890,y=rnd()*1070;
    fracture(c,x,y,11+rnd()*58,'#101625',rnd);
    if(j%5===0){
      lens(c,x,y,27,12,'#17182a');lens(c,x,y,15,7,'#0e0e1a');
      flare(c,x,y,52,'#ff412426');box(c,x-6,y,10,2,orange);
    }
  }
  for(const [x,y] of [[820,765],[338,525],[1150,597],[1525,846]]){
    lens(c,x,y,53,28,'#132038');
    for(let j=0;j<6;j++)box(c,x-37,y-15+j*6,74,3,'#325882');
    lens(c,x,y,53,28,'#789ebc',3);flare(c,x,y,73,'#1579ff3a');
  }
}
function nightFloor(c,room,layout,rnd){
  panels(c,room,rnd,73,67,'#122333','#09101b','#334358');
  c.translate(0,FOOT);
  // A set of office windows just below the glass roof.
  for(let y=0;y<room.worldH;y+=87)for(let x=0;x<room.worldW;x+=122){
    box(c,x+8,y,111,83,'#091625');
    for(let j=0;j<4;j++)for(let i=0;i<6;i++) {
      const col=rnd()<.53?'#162438':rnd()<.77?'#386379':'#968164';
      box(c,x+12+18*i,y+j*20+5,13,13,col);
    }
  }
  layers(c,layout,[[19,'#060e1a'],[14,'#59647b'],[9,'#17243a'],[3,'#21324a'],[-4,'#31445a']]);
  for(const road of layout.paths){
    if(road.id==='ridge'||road.id==='board'){
      dashed(c,road.points,road.width*.82,'#1b2b40',28,23);
      pathInk(c,road.points,'#bf9865',2);
    }
  }
  for(const [x,y,k] of [[820,681,41],[315,245,21],[1280,694,21]]){
    frame(c,x-k*4-12,y-k*2-12,k*8+24,k*4+24,'#bc955f',ink,5);
    for(let i=0;i<8;i++)for(let j=0;j<8;j++){
      const u=x+(i-4)*k,v=y+(j-4)*k/2;
      box(c,u,v,k+1,k/2+1,(i+j)%2?'#53657b':'#1c273f');
      if((i+j)%3===0)box(c,u+3,v+2,k-7,1,'#c2d4d775');
    }
    for(const s of sides){
      for(let i=0;i<8;i++)dot(c,x+(i-3.5)*k,y+(k*2+4)*s,2,ink);
    }
  }
}
const floors={
  [HEAT]:warmFloor,[RAMP]:rampFloor,[DRAGON]:summitFloor,[DENVER]:glassFloor,
  [LAB]:labFloor,[RUIN]:rubbleFloor,[DECO]:nightFloor
};
function ground(c,room,layout){
  const rnd=dice(799);
  c.save();c.lineJoin='round';c.lineCap='round';
  floors[room.universe](c,room,layout,rnd);
  for(const b of layout.landmarks)if(b.id!=='pass'){
    const x=b.x-b.w*.5,y=b.y+b.h*.5;
    pathInk(c,[[x,y],[x+b.w,y],[x+b.w-28,y+14],[x-24,y+14]],'#07091f64');
    flare(c,b.x,b.y+b.h*.4,b.w*.7+37,'#08091c91');
  }
  for(let i=0;i<15000;i++)box(c,rnd()*room.worldW,rnd()*room.worldH-FOOT,1+rnd()*5,1+rnd()*2,i%2?'#ffebc11f':'#0a0a231d');
  c.restore();
}

// Los Angeles, summer. Dusty brick roof houses, corrugated tin and frost.
function louver(c,x,y,w,h,tint,trim){
  frame(c,x,y,w,h,ink,trim,3);
  for(let n=5;n<h-6;n+=6){
    box(c,x+3,y+n,w-6,3,tint);box(c,x+3,y+n,w-6,1,trim);
  }
}
function rotor(c,x,y,r,n,tint,blade){
  dot(c,x,y,r,ink);dot(c,x,y,r*.89,tint);dot(c,x,y,r*.78,ash);
  c.save();c.translate(x,y);
  for(let i=0;i<n;i++){
    c.rotate(TAU/n);
    face(c,[[0,0],[r*.1,-r*.71],[r*.33,-r*.58],[r*.32,-r*.33]],blade,ink,1.3);
  }
  for(const k of [.27,.43,.63,.79])dot(c,0,0,r*k,'#ecf0dcad',1.2);
  dot(c,0,0,r*.18,tint);dot(c,0,0,r*.1,ink);
  c.restore();
}
function masonry(c,r,h,rnd){
  frame(c,-r,-h,2*r,h,toast);
  for(let j=0;j<h-10;j+=9)for(let x=-r+(j%2?7:2);x<r-16;x+=18){
    box(c,x,-h+j+4,17,8,['#994f37','#894634','#a8583b','#8b4637'][Math.floor(rnd()*4)]);
    box(c,x,-h+j+4,13,1,'#da8855');
  }
  frame(c,-r-3,-h-3,2*r+6,11,rust,toast,2);
  box(c,-r-2,-h,2*r+2,3,sand);
}
function freeze(c,r,rnd){
  frame(c,-r,-84,2*r,82,'#a8b7b0',toast,4);
  for(let i=-r+8;i<r-8;i+=11)box(c,i,-80,3,69,steel);
  for(const s of sides){
    const x=s*r*.47;
    frame(c,x-r*.41,-77,r*.82,72,'#71919a',ash,3);
    box(c,x-r*.33,-72,r*.23,58,'#89bfc6');
    box(c,x-4,-55,9,23,ink);box(c,x-1,-53,8,19,'#bcdde1');
    box(c,x-9,-66,18,3,white);
  }
  for(let x=-r+5;x<r-10;x+=12){
    pathInk(c,[[x,-80],[x+10,-80],[x+6,-71+14*rnd()]],'#ddffff');
  }
  stripe(c,-r,-10,r*2,9,sand,ash,16);
  flare(c,0,-38,83,'#50c0d638');
}
function heatRoof(c,b){
  const r=b.w/2,id=b.id,rnd=dice(b.x);
  if(id==='water'||id==='tower'){
    for(const s of sides){
      const x=s*r*.65;
      line(c,x,-82,-x,-9,toast,8);
      frame(c,x-5,-103,10,101,bronze,toast,2);
      frame(c,x-13,-15,26,15,steel);
    }
    const w=r*.89;
    orb(c,0,-83,w,19,toast);
    frame(c,-w,-185,w*2,104,'#bc6840',toast,4);
    for(let i=-w+3;i<w-9;i+=9){
      box(c,i,-181,3,99,'#79422e');
      box(c,i+4,-181,2,99,i<0?'#df9f60':'#974635');
    }
    for(const y of [-167,-124,-96]){
      box(c,-w-2,y,w*2+4,8,'#393438');box(c,-w,y,w*2,3,'#b89b71');
    }
    face(c,[[-w-9,-181],[-w,-193],[0,-224],[w,-193],[w+9,-181]],'#824332',toast);
    for(let i=-2;i<=2;i++)line(c,i*w*.44,-185,0,-222,'#d58b5d',2);
    frame(c,-11,-231,22,10,bronze);
    for(const i of [0,15])box(c,w-16+i,-186,4,162,ash);
    for(let y=-177;y<-36;y+=12)box(c,w-14,y,18,3,ash);
    return;
  }
  if(id==='fridge'){
    masonry(c,r-5,151,rnd);
    for(let i=-2;i<=2;i++){
      const x=i*47,h=167+rnd()*17;
      frame(c,x-16,-h,32,h-146,steel,toast);
      box(c,x-14,-h+4,28,5,sand);
      louver(c,x-19,-138,38,47,steel,'#df9e70');
    }
    for(const s of sides){
      const x=s*(r-19);
      frame(c,x-6,-96,12,89,orange,toast);
      box(c,x-9,-96,18,4,pale);
      box(c,x-4,-51,9,13,steel);
    }
    freeze(c,r*.61,rnd);
    orb(c,0,-123,35,34,cobalt,4,toast);
    c.save();c.translate(0,-123);
    for(let i=0;i<6;i++){
      c.rotate(TAU/6);
      line(c,0,0,0,-25,cyan,3);
      pathInk(c,[[-7,-18],[0,-12],[7,-18]],white,2);
    }
    c.restore();
  }else if(['condenser','chiller','duct'].includes(id)){
    const h=id==='duct'?83:145;
    frame(c,-r,-h,b.w,h,'#98897c',toast,4);
    frame(c,-r+6,-h+7,b.w-12,65,'#51454a',toast,2);
    for(const s of sides)rotor(c,r*.44*s,39-h,Math.min(31,r*.4),7,'#c7c7bc',steel);
    if(h>110)louver(c,-r+9,-65,b.w-18,54,steel,'#cdab80');
    for(let i=0;i<5;i++)box(c,-r+6+i*11,-7,7,3,sand);
  }else if(id==='head'||id==='tail'){
    for(const i of [-1,0,1]){
      const x=i*26,h=108+i*17;
      frame(c,x-13,-h,26,h-8,steel,toast,3);
      for(let j=0;j<4;j++)box(c,x-10,-h+9+22*j,21,5,'#c7ac87');
      orb(c,x,-h,13,7,'#dcc292');
    }
    louver(c,-r,-37,b.w,36,steel,toast);
  }else if(id==='ice'||id==='freight')freeze(c,r,rnd);
  else if(id==='mesh'||id==='panels'||id==='back'){
    frame(c,-r,-69,b.w,68,'#52434a',toast,4);
    for(let x=-r+4;x<r-13;x+=10){
      line(c,x,-65,x+12,-5,'#b5855c',2);
      line(c,x+12,-65,x,-5,'#b5855c',2);
    }
    box(c,-r,-67,b.w,5,sand);
  }else{
    masonry(c,r,162,rnd);
    for(let y=-143;y<-23;y+=42)for(let x=-r+7;x<r-19;x+=26){
      frame(c,x,y,23,36,ash,toast);box(c,x+4,y+4,15,12,'#85858a');
      box(c,x+10,y,3,32,toast);box(c,x-2,y+34,28,4,sand);
    }
    for(let y=-115;y<-25;y+=42)line(c,-r*.73,y,r*.73,y+36,ink,6);
  }
}

// Santo Domingo. Split-level viaduct around a red core and a row of apartments.
function facade(c,x,y,w,h,tint,seed){
  const rnd=dice(seed);
  frame(c,x,y,w,h,'#282546',ink,4);
  for(let v=y+9;v<y+h-12;v+=13) {
    for(let u=x+6;u<x+w-13;u+=10){
      const color=rnd()<.48?tint:rnd()<.42?'#684264':'#34315b';
      box(c,u,v,7,7,color);box(c,u,v+5,7,2,'#0e133b69');
    }
    box(c,x+4,v-3,w-8,2,'#101327');
  }
  box(c,x+1,y+1,w-2,4,tint);
}
function beacon(c,x,y,h,tint){
  frame(c,x-3,y-h,6,h,steel,ink,2);
  box(c,x-4,y-h-6,8,6,tint);
  flare(c,x,y-h-4,17,tint+'79');
}
function diode(c,x,y,w,h,tint){
  frame(c,x-4,y-4,w+8,h+8,tint,ink,4);
  frame(c,x,y,w,h,'#1c1028',tint,3);
  box(c,x,y,w,2,white);
  flare(c,x+w/2,y+h/2,Math.max(w,h)*.63,tint+'54');
}
function rapid(c,b){
  const r=b.w/2,id=b.id;
  if(id==='core'){
    for(let i=-2;i<=2;i++){
      const x=i*47,h=248-Math.abs(i)*54;
      facade(c,x-26,-h,52,h,scarlet,b.x+i);
      beacon(c,x,-h,35,pink);
      box(c,x-19,-h+10,4,h-16,scarlet);
      box(c,x+21,-h,3,h,pink);
    }
    frame(c,-49,-207,98,202,'#101427');
    for(const s of sides){
      box(c,s*41-3,-201,6,193,scarlet);box(c,s*41-1,-200,2,193,white);
      const x=s*24;
      pathInk(c,[[x,-174],[0,-152],[0,-118],[x,-143]],'#cc284d');
      pathInk(c,[[x,-137],[0,-115],[0,-87],[x,-112]],scarlet);
    }
    frame(c,-r,-59,b.w,59,'#38334c');
    for(let x=-r+10;x<r-18;x+=17)box(c,x,-47,13,32,'#13122d');
    for(let i=-1;i<=1;i++)frame(c,i*27-13,-50,25,48,wine);
    stripe(c,-r,-63,b.w,10,acid,ink,17);
    flare(c,0,-137,95,'#f721394e');
    return;
  }
  if(id==='estate'||id==='block'){
    const h=id==='estate'?208:118;
    facade(c,-r,-h,b.w,h,acid,b.x);
    for(let v=0;v<h-35;v+=34){
      box(c,-r+2,v-h+9,b.w-4,5,'#615985');
      box(c,-r-4,v-h+27,b.w+8,8,ink);
      box(c,-r-4,v-h+29,r*.93,3,'#ffe326');
    }
    for(const s of sides)box(c,s*r*.72-4,-h+3,9,h-7,'#754767');
    diode(c,-r+6,-103,35,87,cyan);chevrons(c,-r+24,-84,1.57,cyan,4);
    return;
  }
  if(id==='train'){
    face(c,[[-r,-64],[-r+17,-82],[r-34,-82],[r,-37],[r,-13],[-r,-13]],'#9c3156');
    for(let i=-r+9;i<r-39;i+=22)frame(c,i,-68,18,27,cyan);
    box(c,-r,-35,b.w-15,5,acid);box(c,-r,-17,b.w,7,ink);
    for(const s of sides)frame(c,s*r*.71-27,-17,54,19,ash);
    return;
  }
  if(id==='rail'||id==='ramp'){
    for(let n=-2;n<=2;n++)frame(c,r*n*.4-8,-59,16,59,steel);
    frame(c,-r,-61,b.w,34,ash);
    stripe(c,-r+3,-57,b.w-6,12,acid,ink,14);
    box(c,-r,-35,b.w,4,pink);
    return;
  }
  if(id==='screen'||id==='sign'||id==='toll'){
    const h=id==='screen'?174:113;
    facade(c,-r,-h+24,b.w,h-24,cyan,b.x);
    diode(c,-r+6,-h,b.w-12,h*.61,acid);
    c.save();c.translate(0,-h*.7);c.scale(r/68,h/150);
    pathInk(c,[[-53,8],[-36,8],[-25,-17],[-12,29],[0,-36],[17,20],[31,-9],[45,-9]],acid,6);
    dot(c,48,-10,5,cyan);c.restore();
    for(let y=-h+6;y<-h*.44;y+=5)box(c,-r+11,y,b.w-22,2,'#2d1f4f73');
    box(c,-r+3,-22,b.w-6,6,cyan);
    return;
  }
  for(const s of sides){
    const x=s*r*.46;
    frame(c,x-r*.36,-133,r*.72,121,ash);
    for(let j=-117;j<-22;j+=15)box(c,x-r*.27,j,r*.56,6,j%2?acid:'#594568');
    box(c,x-3,-129,6,123,cyan);
  }
  frame(c,-r,-32,b.w,31,ink);
  stripe(c,-r,-30,b.w,12,acid,ink,13);
}

// Kamurocho seen from the summit. Crimson lanterns and gilded roof ornaments.
function cylinder(c,x,y,w,h,tint){
  frame(c,x-w/2,y-h,w,h,tint);
  box(c,x-w/2+5,y-h+5,4,h-12,'#fff8dd81');
  box(c,x+w*.16,y-h+6,w*.2,h-12,'#13162281');
  for(const s of [-h,-13]){
    frame(c,x-w*.62,y+s,w*1.24,13,gold,ink,2);
    box(c,x-w*.57,y+s+2,w*1.14,2,pale);
  }
}
function lantern(c,x,y,shade){
  box(c,x-2,y-32,4,62,ink);
  orb(c,x,y,14,20,shade);
  for(let i=-1;i<=1;i++)box(c,x-10,y+i*7,20,2,'#80203197');
  box(c,x-6,y-11,4,19,pale);
  for(const s of sides)frame(c,x-8,y+16*s-3,16,6,gold,ink,1);
  flare(c,x,y,31,'#ffb5456c');
}
function curvedRoof(c,w,y){
  face(c,[[-w,y-19],[-w*.69,y-10],[-w*.34,y-28],[0,y-54],[w*.34,y-28],[w*.69,y-10],[w,y-19],
    [w-12,y+4],[0,y-5],[-w+12,y+4]],'#20374a',ink,4);
  for(let i=-9;i<=9;i++){
    const x=i*w*.09,h=Math.max(9,43-Math.abs(i)*6);
    line(c,x,y-5,x*.83,y-3-h,'#567282',3);
  }
  pathInk(c,[[-w,y-16],[-w*.69,y-8],[-w*.34,y-26],[0,y-53],[w*.34,y-26],[w*.69,y-8],[w,y-16]],gold,4);
  for(const i of [-1,0,1])dot(c,w*i,y+(i?-16:-55),5,gold);
}
function dragonPlate(c,x,y,r){
  c.save();c.translate(x,y);c.scale(r/48,r/48);
  for(const [a,tint] of [[48,ink],[45,gold],[41,wine],[36,'#52202d']])dot(c,0,0,a,tint);
  const coil=[[17,-21],[4,-33],[-14,-28],[-29,-15],[-29,3],[-15,25],[8,30],[24,22],[27,6],[12,-5],[-4,-3],[-11,7]];
  for(const [n,col] of [[12,'#48262b'],[9,'#c37838'],[4,gold]])pathInk(c,coil,col,n);
  for(const [u,v] of coil)dot(c,u-1,v-1,2.4,pale);
  face(c,[[-6,-15],[8,-13],[19,-27],[19,-18],[31,-11],[13,-4],[2,4],[-14,1],[-25,6],[-18,-9]],gold,'#80402a',2);
  line(c,14,-13,28,-27,pale,2);line(c,3,-10,11,-22,pale,2);
  dot(c,-7,-7,3,ink);dot(c,-7,-7,1,pale);
  wire(c,[-19,0],[-38,9],8,gold,2);wire(c,[-19,-1],[-40,-9],8,pale,2);
  dot(c,-18,14,6,'#ff6926');flare(c,-18,14,14,'#ffc75260');
  c.restore();
}
function penthouse(c,b){
  const id=b.id,r=b.w/2;
  if(id==='roost'){
    facade(c,-r+10,-127,b.w-20,127,gold,b.x);
    for(const s of sides){
      cylinder(c,s*99,-3,19,141,wine);
      lantern(c,s*64,-63,scarlet);
      cylinder(c,s*39,-5,13,121,scarlet);
      for(const q of [-1,0,1])box(c,s*83+q*7,-116,3,44,gold);
    }
    curvedRoof(c,r+1,-133);
    frame(c,-33,-104,66,100,'#3c1629',gold,4);
    for(let i=-2;i<=2;i++)box(c,i*12-3,-86,6,74,'#b12d35');
    for(let n=0;n<3;n++)frame(c,-r+16-7*n,-20+n*7,b.w-32+14*n,8,'#945844',ink,1);
    dragonPlate(c,0,-121,53);
    return;
  }
  if(id==='lift'||id==='sky'||id==='west'||id==='east'){
    const tall=id==='lift'||id==='sky',h=id==='sky'?195:id==='lift'?165:94;
    const hue=id==='lift'?gold:cyan;
    facade(c,-r,-h,b.w,h,hue,b.x);
    if(tall){
      facade(c,-r*.55,-h-29,r*1.1,h+27,hue,b.y);
      for(const s of sides){
        beacon(c,s*r*.33,-h-23,24,scarlet);
        cylinder(c,s*(r-8),0,17,h-26,'#491e3c');
      }
    }
    if(id==='lift'||id==='east'){
      frame(c,-r*.69,-h+31,r*1.38,h-29,'#341d34',gold,3);
      for(const s of sides){
        frame(c,s*r*.29-r*.24,-h+44,r*.48,h-46,'#775f63',ink,3);
        box(c,s*r*.29-r*.19,-h+52,r*.12,h-65,'#efc378');
      }
    }else{
      diode(c,-r*.52,-h+18,r*1.04,h*.58,pink);
      for(let j=0;j<4;j++) {
        const y=-h+33+j*(h*.105);
        pathInk(c,[[-r*.37,y-6],[0,y+3],[r*.37,y-6]],gold,3);
      }
    }
    return;
  }
  if(id==='pool'||id==='glass'){
    for(const [a,tint] of [[1,ink],[.94,gold],[.9,ash],[.78,jade]])lens(c,0,-b.h/2,a*r,a*b.h/2,tint);
    for(let j=0;j<6;j++){
      const x=Math.sin(j*3.4)*r*.37,y=-b.h*.68+j*b.h*.074;
      lens(c,x,y,14,5,'#4fcac3',1.8);
      box(c,x-8,y,13,2,j%2?pink:pale);
    }
    return;
  }
  if(id==='screen'||id==='lounge'||id==='desk'){
    frame(c,-r,-67,b.w,67,wine,ink,4);
    for(let x=-r+11;x<r-15;x+=24){
      frame(c,x,-59,22,47,'#d7ad79',ink,2);box(c,x+9,-58,3,44,wine);box(c,x,-36,22,3,wine);
    }
    curvedRoof(c,r+2,-65);
    for(const s of sides)lantern(c,r*.83*s,-37,scarlet);
  }else{
    cylinder(c,0,-8,24,104,wine);
    frame(c,-r,-23,b.w,23,ash,gold,3);
    for(let i=-1;i<=1;i++)lantern(c,0,-109+i*31,scarlet);
  }
}

// Denver. Bevelled composite plate around mirrored curtain walls.
const alloy='#aabec3',shadow='#234051',glaze='#68c5e1';
function armour(c,x,y,w,h,col){
  face(c,[[x,y+9],[x+10,y],[x+w-7,y],[x+w,y+8],[x+w,y+h-12],[x+w-9,y+h],[x+9,y+h],[x,y+h-9]],col,shadow,4);
  line(c,x+10,y+3,x+w-9,y+3,white,3);
  box(c,x+5,y+9,4,h-19,'#ffffff8e');box(c,x+w-9,y+9,3,h-19,'#08183354');
  for(const u of [x+12,x+w-12])for(const v of [y+11,y+h-11])box(c,u-2,v-2,4,4,shadow);
}
function panes(c,x,y,w,h,tone){
  frame(c,x,y,w,h,tone,shadow,3);
  for(let i=8;i<w-17;i+=24){
    pathInk(c,[[x+i,y+4],[x+i+8,y+4],[x+i+3,y+h-4],[x+i-5,y+h-4]],'#d6f7ff6a');
    box(c,x+i+12,y+3,3,h-6,shadow);
  }
  for(let j=17;j<h-4;j+=18)box(c,x+4,y+j,w-8,3,shadow);
  line(c,x+7,y+6,x+w-8,y+6,white,2);
}
function turbines(c,r){
  armour(c,-r,-85,2*r,85,alloy);
  const n=r>68?2:1;
  for(let j=0;j<n;j++){
    const u=n===1?0:(j-.5)*r;
    rotor(c,u,-44,Math.min(33,r*.75),8,ice,steel);
  }
  stripe(c,-r*.68,-10,r*1.36,9,orange,ash,18);
}
function denver(c,b){
  const id=b.id,r=b.w/2;
  if(id==='prism'){
    face(c,[[-r,-4],[-r,-147],[-r*.32,-223],[r*.31,-214],[r,-176],[r,-8]],shadow);
    face(c,[[-r+9,-22],[-r+10,-139],[-33,-209],[6,-201],[6,-31]],glaze,alloy,4);
    face(c,[[6,-34],[6,-201],[r-10,-169],[r-11,-26]],steel,alloy,4);
    pathInk(c,[[-r+11,-138],[-35,-204],[-16,-204],[-r+11,-93]],'#bff7ff');
    pathInk(c,[[9,-171],[r-12,-103],[r-12,-72],[9,-133]],'#8daab2');
    for(let i=0;i<6;i++) {
      const y=-144+20*i;
      pathInk(c,[[-r+8,y],[8,y-18],[r-8,y]],shadow,3);
    }
    for(const s of sides){
      line(c,10,-202,s*r*.81,-43,alloy,8);
      line(c,10,-202,s*r*.81,-43,white,2);
    }
    armour(c,-r,-59,2*r,59,alloy);
    frame(c,-36,-53,72,49,shadow);
    for(const s of sides){
      box(c,s*23-4,-44,9,31,glaze);
      box(c,s*10-5,-44,11,31,steel);
      box(c,s*55-9,-35,16,7,orange);
    }
    stripe(c,-39,-9,78,8,orange,ash,13);
    return;
  }
  if(id==='glass'||id==='station'||id==='glasshouse'){
    const h=id==='glass'?171:124;
    armour(c,-r,-h,b.w,h,alloy);
    panes(c,-r+13,-h+9,b.w-26,h-21,glaze);
    for(const s of sides) {
      const x=r*.68*s;
      line(c,x,-h+13,-x,-12,shadow,9);line(c,x,-h+13,-x,-12,alloy,5);
    }
    frame(c,-r-4,-h*.5,b.w+8,15,alloy,shadow);
    box(c,-r+9,-h*.5+4,36,7,orange);
    for(let n=0;n<5;n++)box(c,r-14-n*6,-h*.5+4,3,7,shadow);
    return;
  }
  if(id==='rotor'){
    for(const s of sides){
      armour(c,s*(r-13)-11,-140,23,138,steel);
      beacon(c,s*(r-14),-141,22,orange);
    }
    frame(c,-r+9,-97,b.w-18,90,shadow);
    rotor(c,0,-98,r*.99,11,alloy,glaze);
    armour(c,-r,-33,b.w,33,alloy);
    stripe(c,-r+19,-21,b.w-38,10,orange,ash,16);
  }else if(['fork','pivot','series','pad'].includes(id)){
    const h=id==='pad'?114:146;
    armour(c,-r,-h,b.w,h,alloy);
    louver(c,-r+12,-h+20,b.w-24,h-53,shadow,steel);
    box(c,-r+13,-23,b.w-26,9,orange);
    beacon(c,0,-h,29,scarlet);
  }else if(id==='truss'||id==='runner'){
    armour(c,-r,-68,b.w,64,shadow);
    for(let j=-r+8;j<r-33;j+=33){
      line(c,j,-59,j+26,-11,alloy,6);line(c,j,-11,j+26,-59,steel,4);
    }
    box(c,-r+6,-62,b.w-13,6,orange);
  }else turbines(c,r);
}

// Akihabara. Patched aerials, dish and amber discharge tubes.
function aerial(c,x,y,h,n){
  frame(c,x-4,y-h,8,h,steel,ink,2);
  for(let j=0;j<n;j++){
    const u=y-h+9+j*14,r=12+j*4;
    line(c,x-r,u+3,x+r,u-3,ink,4);line(c,x-r,u+2,x+r,u-4,pale,1);
  }
  dot(c,x,y-h-2,4,scarlet);
}
function vacuum(c,x,y,r,n){
  orb(c,x,y-r*1.6,r,r*1.4,'#432633',3,toast);
  box(c,x-r+1,y-r*1.55,2*r-2,r*1.38,'#422a2d');
  box(c,x-r+4,y-r*1.75,2,r*1.46,'#ffb77d99');
  box(c,x+r-6,y-r*1.75,2,r*1.46,'#ffb77d88');
  frame(c,x-r-2,y-9,r*2+4,11,slate,ink,2);
  const a=r*.42,h=r*.66,v=y-r*1.39;
  const seg=[
    [[-a,-h],[a,-h]],[[a,-h],[a,0]],[[a,0],[a,h]],
    [[-a,h],[a,h]],[[-a,0],[-a,h]],[[-a,-h],[-a,0]],[[-a,0],[a,0]]
  ];
  c.save();c.translate(x,v);
  for(const k of ['012345','12','01643','01236','5612','05236','052346','012','0123456','012356'][n]){
    pathInk(c,seg[k],orange,4);pathInk(c,seg[k],pale,1);
  }
  c.restore();
  flare(c,x,v,r*1.66,'#ff782d49');
}
function satellite(c,x,y,r){
  c.save();c.translate(x,y);
  c.rotate(-.43);
  orb(c,0,0,r,r*.49,'#6f6356');
  orb(c,-2,-5,r-3,r*.4,'#cac4b1',4,steel);
  lens(c,-1,-6,r*.56,r*.26,'#999d98');
  for(const s of [-1,0,1])line(c,r*.8*s,-3,0,-r*.77,'#413d47',3);
  orb(c,0,-r*.78,12,8,orange);box(c,-3,-r*.96,6,9,ash);
  c.restore();
}
function laboratory(c,b){
  const r=b.w/2,id=b.id;
  if(id==='clock'){
    frame(c,-r,-118,r*2,117,'#b99568',toast,4);
    for(const s of sides)aerial(c,r*.68*s,-119,79+s*16,4);
    wire(c,[-r*.67,-169],[r*.67,-185],41,ink,3);
    wire(c,[-r*.63,-162],[r*.63,-169],26,rust,2);
    frame(c,-r+11,-144,b.w-22,49,ink,toast);
    for(let i=0;i<5;i++)vacuum(c,(i-2)*38,-108,17,[0,3,7,5,9][i]);
    for(let y=-88;y<-11;y+=18){
      frame(c,-r+4,y,b.w-8,20,'#a88053',toast,2);
      for(let x=-r+11;x<r-14;x+=13)box(c,x,y+6,10,6,(x+y)%3?ash:sand);
    }
    frame(c,-r-6,-30,b.w+12,22,steel,ink,3);
    for(let i=0;i<15;i++)box(c,-r+11+i*14,-23,10,9,[orange,pale,ash,jade][i%4]);
    return;
  }
  if(id==='radio'||id==='twin'||id==='relay'){
    for(const s of sides){
      const x=r*.45*s,h=121+(s+1)*32;
      aerial(c,x,-38,h,id==='radio'?6:4);
      wire(c,[x,-h-13],[0,-17],38,'#3f2a2d',2);
    }
    frame(c,-r,-71,b.w,70,'#9b795a');
    louver(c,-r+5,-65,b.w-10,52,slate,'#ad9a79');
    box(c,-r,-10,b.w,6,'#dec088');
    return;
  }
  if(id==='dish'||id==='receiver'){
    const h=id==='dish'?123:73;
    for(const s of sides)line(c,0,-h,r*.46*s,-14,slate,11);
    frame(c,-r*.7,-44,r*1.4,44,steel);
    for(let i=-1;i<=1;i++)frame(c,r*.4*i-13,-35,27,24,toast);
    satellite(c,0,-h,r*.9);
    return;
  }
  if(id==='bottles'||id==='spares'||id==='south'){
    frame(c,-r,-41,b.w,40,steel);
    for(let x=-r+22,i=0;x<r-7;x+=29,i++){
      vacuum(c,x,-36,12,(i*3+b.x)%10);
      box(c,x-8,-29,16,22,i%2?toast:bronze);
    }
  }else if(id==='gatepost'||id==='console'){
    frame(c,-r,-104,b.w,102,'#6c5348');
    frame(c,-r+6,-92,b.w-12,44,'#17464b');
    for(let i=-r+10;i<r-12;i+=8){
      box(c,i,-60,5,-11-Math.cos(i)*8,'#75edbd');
      box(c,i,-33,6,6,sand);
    }
    frame(c,-r+4,-20,b.w-8,17,steel);aerial(c,2,-105,59,3);
  }else if(id==='rail'){
    for(let x=-r+6;x<r-9;x+=14)frame(c,x,-51,9,50,bronze);
    frame(c,-r,-54,b.w,12,steel);
  }else{
    frame(c,-r,-146,b.w,146,'#cd995d');
    for(let i=0;i<3;i++){
      const y=-135+i*42;
      frame(c,-r+9,y,b.w-18,39,slate);
      for(let x=-r+14;x<r-22;x+=18){
        box(c,x,y+5,16,28,i===1?'#e79b56':'#85969b');box(c,x+3,y+7,4,16,pale);
      }
    }
    frame(c,-r-8,-154,b.w+16,16,'#753841');
    for(const s of sides)aerial(c,r*s*.66,-154,46,3);
    frame(c,-r+7,-151,30,112,rust);
    for(let y=-142;y<-49;y+=20)box(c,-r+14,y,16,8,pale);
  }
}

// 2029. Broken retaining walls, a concealed steel entrance and generator arcs.
const cinder='#40485a',steelBlue='#808dab',arc='#7299ff';
function debris(c,r,y,rnd){
  for(let i=0;i<19;i++){
    const x=(rnd()-.5)*r*1.8,b=y-rnd()*18,h=rnd()*16;
    face(c,[[x-11,b],[x-8,b-h],[x+9,b-h*.7],[x+14,b+5],[x-11,b+7]],i%3?cinder:ash,ink,1);
    line(c,x-8,b-h,x+8,b-h*.7,steelBlue,1);
  }
  c.save();c.translate(0,y);c.scale(1,.42);
  flakes(c,0,0,r,px(r*.91),[ink,'#575670','#293042','#152333'],rnd);
  c.restore();
}
function ruinedWall(c,r,h,rnd){
  for(let i=-r+8;i<r-12;i+=13){
    const y=h+5+rnd()*41;
    line(c,i,-61,i,-y,ash,3);line(c,i,-y,i-6,-y-8,ash,3);
  }
  let x=-r;
  while(x<r-19) {
    const w=Math.min(r-x,31+px(rnd()*13)),y=h*(.55+rnd()*.45);
    face(c,[[x,-16],[x+3,-y+4],[x+8,-y-6],[x+w-6,-y+8],[x+w,-27]],ash);
    line(c,x+2,-y+5,x+4,-31,steelBlue,2);
    for(let j=18;j<y-23;j+=26) {
      frame(c,x+6,-y+j,w-11,23,ink,cinder,2);
      if(rnd()<.44)box(c,x+11,-y+j+7,w-22,9,'#395489');
      if(rnd()<.19)box(c,x+7,-y+j+15,w-16,3,orange);
    }
    x+=w;
  }
  for(const s of sides)line(c,r*s*.73,-h*.35,-r*s*.81,-21,cinder,8);
  debris(c,r,-9,rnd);
}
function battery(c,x,y,r,h,active){
  frame(c,x-r,y-h,r*2,h,ash);
  for(let j=8;j<h-9;j+=10){
    box(c,x-r+3,y-h+j,r*2-6,5,steelBlue);
    box(c,x-r+7,y-h+j,r*1.1,4,active?arc:slate);
  }
  frame(c,x-r*.6,y-h-19,r*1.2,22,steelBlue);
  box(c,x-3,y-h-28,6,16,active?cyan:ink);
  if(active)flare(c,x,y-h-24,46,'#459aff9a');
}
function ruins(c,b){
  const id=b.id,r=b.w/2,rnd=dice(b.x);
  if(id==='shelter'){
    ruinedWall(c,r,159,rnd);
    face(c,[[-r,-4],[-r,-74],[-r*.69,-120],[r*.7,-120],[r,-79],[r,0]],cinder);
    face(c,[[-r+8,-6],[-r+8,-68],[-r*.65,-113],[r*.68,-113],[r-8,-73],[r-8,-6]],ash);
    for(const s of sides){
      line(c,r*.65*s,-109,r*.94*s,-72,steelBlue,6);
      line(c,54*s,-103,78*s,-78,steelBlue,6);
      frame(c,r*.82*s-12,-62,24,52,slate);
      for(let j=0;j<4;j++)box(c,r*.82*s-8,-31+j*6,16,4,ink);
      box(c,r*.82*s-7,-56,14,7,scarlet);
      flare(c,r*.82*s,-52,32,'#ff30228b');
    }
    frame(c,-71,-89,142,87,ink,cinder,5);
    for(let j=0;j<8;j++){
      box(c,-63,-79+j*9,126,6,slate);box(c,-62,-79+j*9,123,2,'#626e8c');
    }
    box(c,-58,-103,116,7,arc);box(c,-41,-102,82,3,white);
    for(let j=-1;j<=1;j++)box(c,j*31-9,-57,18,16,ink);
    box(c,-66,-13,132,6,blue);
    flare(c,0,-24,87,'#116aff81');debris(c,r,-9,rnd);
  }else if(['hulk','wall','bunker'].includes(id)){
    ruinedWall(c,r,id==='hulk'?188:137,rnd);
  }else if(['charge','rig','spire'].includes(id)){
    for(const s of sides)battery(c,s*r*.45,-22,r*.31,id==='charge'?135:95,id!=='spire');
    if(id==='charge'){
      pathInk(c,[[-r*.45,-185],[-8,-168],[-12,-177],[8,-165],[12,-184],[r*.45,-185]],blue,6);
      pathInk(c,[[-r*.45,-185],[-8,-168],[-12,-177],[8,-165],[12,-184],[r*.45,-185]],white,2);
    }
    frame(c,-r,-46,b.w,39,cinder);debris(c,r,-11,rnd);
  }else if(id==='wreck'){
    frame(c,-r,-75,b.w,53,cinder);
    for(let x=-r+8;x<r-12;x+=20){
      frame(c,x,-70,18,23,ash);
      line(c,x,-42,x+5,-23,steelBlue,3);
    }
    for(const s of sides){
      dot(c,s*r*.58,-22,23,ink);dot(c,s*r*.58,-22,13,slate);
    }
    for(let i=-1;i<=1;i++)line(c,i*46,-66,i*37-18,-102,ash,7);
    debris(c,r,-10,rnd);
  }else if(id==='gun'){
    frame(c,-r,-55,b.w,49,ash);
    for(const s of sides){
      line(c,s*14,-46,s*14-20,-121,ink,14);line(c,s*14,-46,s*14-20,-121,cinder,7);
      box(c,s*14-15,-46,24,14,'#5d698c');
    }
    dot(c,0,-62,24,cinder);dot(c,0,-62,15,ink);dot(c,0,-62,9,blue);
    flare(c,0,-64,51,'#304dff85');
    debris(c,r,-8,rnd);
  }else{
    for(let x=-r+14;x<r-8;x+=29){
      const h=32+rnd()*48;
      line(c,x-8,-5,x+8,-h,ash,10);line(c,x-8,-5,x+8,-h,steelBlue,2);
    }
    frame(c,-r,-43,b.w,17,cinder);
    debris(c,r,-11,rnd);
  }
}

// Gotham. Stepped limestone setbacks, rooftop parapets and window grids.
const coal='#101927',limestone='#56657b',haze='#9cabb7',ochre='#d89e55';
function ribs(c,x,y,w,h,tint,seed){
  const rnd=dice(seed);
  frame(c,x,y,w,h,coal,ink,4);
  for(let i=0;i<w-9;i+=12){
    const u=x+i;
    box(c,u+3,y+1,4,h-3,limestone);
    box(c,u+3,y+1,1,h-3,haze);
    for(let j=11;j<h-9;j+=12){
      const col=rnd()<.48?tint:rnd()<.5?'#25405a':'#303952';
      box(c,u+7,y+j,7,9,col);box(c,u+7,y+j+2,7,2,'#1923365c');
    }
  }
  box(c,x-3,y,w+6,10,coal);box(c,x-2,y+2,w+4,3,haze);
  box(c,x,y+7,w,2,tint);
}
function lookout(c,x,y,w){
  frame(c,x-6,y-51,12,52,limestone);
  frame(c,x-w*.71,y-15,w*1.42,16,coal);
  for(const s of sides)line(c,x,y-19,x+s*w*.56,y-55,steel,4);
  frame(c,x-w*.77,y-82,w*1.54,39,coal);
  orb(c,x,y-61,w*.67,w*.67,haze,5);
  dot(c,x,y-61,w*.43,white);dot(c,x,y-61,w*.28,'#beebff');
  flare(c,x,y-61,w*1.48,'#83cfff65');
}
function gothic(c,b){
  const r=b.w/2,id=b.id;
  if(id==='spire'){
    ribs(c,-r,-118,b.w,118,haze,b.x);
    ribs(c,-r*.79,-151,b.w*.79,149,pale,b.y);
    ribs(c,-r*.54,-199,b.w*.54,196,ice,b.x+9);
    ribs(c,-r*.32,-223,b.w*.32,222,pale,b.y+11);
    face(c,[[-36,-224],[0,-263],[36,-224]],coal,limestone,4);
    beacon(c,0,-253,23,scarlet);
    for(const s of sides){
      for(const x of [44,70,95]){
        const v=x===44?184:x===70?141:96;
        const u=x*s;
        line(c,u,-v,u,-17,coal,13);line(c,u,-v,u,-17,haze,5);
        face(c,[[u-7,-v+4],[u,-v-28],[u+7,-v+4]],limestone);
      }
    }
    frame(c,-48,-133,96,134,coal,limestone,4);
    for(let i=0;i<4;i++){
      const n=39-i*7;
      pathInk(c,[[-n,-18],[-n,-95],[0,-129+i*11],[n,-95],[n,-18]],i%2?pale:ochre,3);
    }
    frame(c,-23,-58,46,57,'#26324a',ochre,3);
    box(c,-2,-55,4,50,ochre);
    for(let j=0;j<3;j++)frame(c,-r+18-j*6,-15+j*6,b.w-36+j*12,6,limestone,coal,1);
    return;
  }
  if(['watch','crown','upper','vault'].includes(id)){
    const h=id==='crown'?191:id==='vault'?76:146,tint=id==='watch'?ice:pale;
    ribs(c,-r,-h,b.w,h,tint,b.x);
    if(id==='crown'||id==='upper'){
      ribs(c,-r*.54,-h-24,r*1.08,h+24,tint,b.y);
      for(const s of sides)beacon(c,r*.41*s,-h-19,31,scarlet);
    }
    if(id==='watch'||id==='upper')lookout(c,0,-h+31,46);
    frame(c,-r,-41,b.w,41,coal);
    for(let x=-r+7;x<r-15;x+=19)frame(c,x,-38,17,35,tint,limestone,4);
  }else if(['lamp','pier','post'].includes(id)){
    ribs(c,-r,-61,b.w,59,pale,b.x);
    lookout(c,0,-59,Math.min(r,43));
  }else if(['cable','lift','tanks'].includes(id)){
    ribs(c,-r,-84,b.w,84,haze,b.y);
    for(const s of sides){
      const x=r*.43*s;
      cylinder(c,x,-81,r*.68,54,limestone);
      beacon(c,x,-135,s===1?52:34,scarlet);
    }
  }else{
    frame(c,-r,-34,b.w,34,coal);
    for(let x=-r+6;x<r-15;x+=22){
      frame(c,x,-63,16,52,limestone);
      box(c,x+3,-60,3,47,haze);
      box(c,x-3,-64,21,6,ochre);
    }
    frame(c,-r-6,-71,b.w+12,14,limestone);
    box(c,-r-6,-68,b.w+12,3,haze);
  }
}

const paintBuilding={
  [HEAT]:heatRoof,[RAMP]:rapid,[DRAGON]:penthouse,[DENVER]:denver,
  [LAB]:laboratory,[RUIN]:ruins,[DECO]:gothic
};
const accents={
  [HEAT]:sand,[RAMP]:acid,[DRAGON]:gold,[DENVER]:glaze,[LAB]:orange,[RUIN]:arc,[DECO]:pale
};
function gate(c,u,b){
  const r=b.w/2-5,tint=accents[u];
  for(const s of sides){
    const x=r*s;
    if(u===DRAGON){
      cylinder(c,x,-2,16,112,wine);
      lantern(c,x,-83,scarlet);
    }else if(u===DENVER){
      armour(c,x-10,-106,20,104,alloy);
      stripe(c,x-8,-81,16,21,orange,ash,10);
    }else if(u===DECO){
      frame(c,x-10,-89,20,86,limestone);
      box(c,x-4,-83,7,76,coal);
      face(c,[[x-9,-89],[x,-115],[x+10,-89]],haze);
    }else if(u===RUIN){
      frame(c,x-7,-103,14,98,cinder);
      for(let y=-88;y<-12;y+=18)box(c,x-9,y,18,6,steelBlue);
      box(c,x-2,-83,5,39,arc);
    }else{
      frame(c,x-9,-87,18,86,u===HEAT?steel:ash);
      box(c,x-5,-82,8,58,tint);frame(c,x-11,-24,22,22,steel);
    }
    const led=b.opened?'#68ffcc':scarlet;
    box(c,x-5,-16,10,6,led);flare(c,x,-13,22,led+'97');
  }
  if(b.opened)return;
  if(u===HEAT){
    freeze(c,r-5,dice(21));
  }else if(u===RAMP){
    diode(c,-r+3,-77,2*r-6,64,scarlet);
    for(let k=-1;k<=1;k++)line(c,k*18-6,-35,k*18+6,-56,acid,7);
    stripe(c,-r,-13,2*r,10,acid,ink,15);
  }else if(u===DRAGON){
    frame(c,-r+3,-86,r*2-6,85,wine,gold,2);
    for(let k=-3;k<=3;k++)box(c,k*10,-80,4,76,'#c83536');
    dragonPlate(c,0,-46,32);
  }else if(u===DENVER){
    armour(c,-r+5,-81,2*r-10,81,alloy);
    for(const s of sides)line(c,s*29,-65,-s*29,-18,shadow,5);
    stripe(c,-r,-20,2*r,11,orange,ash,18);
  }else if(u===LAB){
    frame(c,-r,-64,r*2,55,toast);
    for(let i=-1;i<=1;i++)vacuum(c,i*27,-20,12,i+1);
    wire(c,[-r,-82],[r,-82],13,ink,4);
  }else if(u===RUIN){
    louver(c,-r,-79,2*r,76,cinder,ice);
    for(let j=-1;j<2;j++)box(c,-r+3,j*19-43,2*r-6,3,arc);
    flare(c,0,-48,66,'#343aff83');
  }else{
    for(let i=-3;i<=3;i++)box(c,i*11-2,-74,5,73,limestone);
    for(let j=-1;j<=1;j++){
      const x=j*22;
      pathInk(c,[[x,-78],[x+12,-52],[x,-27],[x-12,-52],[x,-78]],ochre,3);
    }
    for(const v of [-81,-21])frame(c,-r,v,2*r,9,haze);
  }
}
function sprite(c,u,b){
  c.lineJoin='round';
  if(b.id==='pass')gate(c,u,b);
  else paintBuilding[u](c,b);
}
// Reuse a single district of static prop layers. Keep the two gate poses separate.
const atlas=new WeakMap();
function prop(c,room,b,time=0,{player,reducedMotion}={}){
  const u=room.universe;
  c.save();
  c.translate(b.x,b.y+FOOT+b.h/2);
  if(player&&player.y<b.y&&player.y>b.y-270&&Math.abs(player.x-b.x)<b.w/2+27)c.globalAlpha*=.35;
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
      brush.translate(mid,312);sprite(brush,u,b);
      img=layer;group.images.set(key,img);
    }
  }
  if(img)c.drawImage(img,-mid,-312);
  else sprite(c,u,b);
  const t=reducedMotion?0:time;
  if(u===HEAT&&b.id==='fridge'){
    for(let i=0;i<5;i++){
      const f=(t*.33+i*.2)%1;
      lens(c,(i-2)*22+f*10,-13-f*39,24+f*12,6+f*6,'#ebffff1d');
    }
  }else if(u===RUIN&&b.id==='charge'){
    flare(c,0,-177,43+12*Math.sin(t*5),'#53acff68');
  }else if(u===DRAGON&&b.id==='roost'){
    flare(c,-20,-104,19+7*Math.sin(t*2),'#fbb03f79');
  }else if(u===LAB&&b.id==='clock'){
    const n=px(t*3)%15;
    box(c,-b.w/2+11+n*14,-23,10,9,pale);
  }else if(u===RAMP&&b.id==='screen'){
    box(c,-b.w/2+9,-163+(t*34)%81,b.w-18,3,'#e7ff6578');
  }
  c.restore();
}
function air(c,room,layout,time=0,{reducedMotion}={}){
  const u=room.universe,t=reducedMotion?0:time;
  c.save();c.translate(0,FOOT);
  if(u===HEAT){
    for(let i=0;i<29;i++){
      const x=114+(i*351)%1560,y=394+(i*229)%490;
      const f=(t*.32+.71*i)%1;
      wire(c,[x,y-56*f],[x+65,y-56*f-3],4*Math.sin(i+t*2),'#f8cb953e',2);
    }
    for(let i=0;i<66;i++){
      const x=(i*369+t*57)%1960,y=i*281%1030+Math.sin(i+t)*7;
      box(c,x,y,3,2,'#ffd9a68f');
    }
  }else if(u===RAMP){
    c.lineDashOffset=-t*179;
    for(const road of layout.paths)if(['eastbound','westbound','expressway'].includes(road.id))
      dashed(c,road.points,4,'#ffffeec7',16,151);
    for(let i=0;i<39;i++){
      const x=(i*317+t*84)%1833,y=574+i*183%328;
      box(c,x,y,16,2,i%2?'#f266885c':'#60f3fd63');
    }
  }else if(u===DRAGON){
    for(let i=0;i<80;i++){
      const x=(i*317+t*27)%1874,y=(i*869+t*17)%1144;
      const z=4*Math.cos(t*2+i);
      pathInk(c,[[x,y],[x-3,y+z],[x+6,y-z],[x+6,y+z]],i%2?'#ff64899c':'#ffce87bf');
    }
    for(const s of sides){
      const x=812+s*103,y=535;
      lens(c,x,y,3,10+Math.sin(t*2+s)*5,'#ffb34e7d');
    }
  }else if(u===DENVER){
    for(let i=0;i<64;i++){
      const x=(i*281+t*153)%1910,y=i*639%1142;
      line(c,x,y,x+33,y-16,'#ebffff72',1.5);
    }
    c.lineDashOffset=t*101;
    for(const road of layout.paths)if(['delta','pulse'].includes(road.id))
      dashed(c,road.points,4,'#daffffc4',9,161);
  }else if(u===LAB){
    for(let i=0;i<89;i++){
      const x=(i*241+t*17)%1863,y=(i*113+t*11)%1131;
      box(c,x,y,2+i%4,2,'#ffdfb69e');
    }
    for(const x of [491,1189])for(let i=0;i<3;i++){
      const f=(i/3+t*.3)%1;
      lens(c,x,506,46*f+5,28*f+5,'#ffc98067',1.4);
    }
  }else if(u===RUIN){
    for(const x of [507,1193,1617]){
      const target=x+Math.sin(t*.62+x)*228;
      pathInk(c,[[x,434],[target-60,841],[target+60,841]],'#2a6dff21');
      lens(c,target,841,61,23,'#6692ff3f');
    }
    for(let i=0;i<113;i++){
      const x=i*397%1898+4*Math.sin(i+t),y=1130-(i*87+t*(16+i%18))%1110;
      box(c,x,y,2,3,i%4?'#aabaff79':'#ff733994');
    }
  }else{
    for(const x of [265,1161,1612]){
      const target=x+307*Math.sin(t*.43+x);
      pathInk(c,[[x,534],[target-77,922],[target+77,922]],'#a5c8ef21');
      lens(c,target,922,77,21,'#c7e4f72b');
    }
    c.beginPath();
    for(let j=0;j<320;j++){
      const y=(j*337+t*(346+j%17))%1174,x=j*373%1950-y*.14;
      c.moveTo(x,y);c.lineTo(x-3,y+18);
    }
    c.strokeStyle='#9dc4dd46';c.lineWidth=1;c.stroke();
  }
  c.restore();
}

export default {
  [HEAT]:{
    plan:heatwave,ground,prop,air,
    brief:'La chaleur de Los Angeles fait onduler l’air des toits de brique. Le tracé part du bitume ouest, passe entre des cuves sur pilotis puis suit les gaines de ventilation. Le froid s’échappe sous les portes bleues de l’entrepôt. Une chambre isolante entre deux faisceaux de conduits donne accès au quai de l’héliport.',
    sprites:{
      fridge:'Entrepôt frigorifique. Flocon bleu vif entre des grilles d’aération, cinq bouches de toiture et deux grands battants métalliques ourlés de glace. Brume à hauteur du sol.',
      water:'Château d’eau. Lattes de bois brun sous trois cerclages de fer, toit conique couleur cuivre, échelle sur le flanc droit et croisillons au-dessus des dalles.',
      condenser:'Groupe de condensation. Deux ventilateurs sous grille métallique, ailettes bleu acier et grande prise d’air à lames au pied du coffret.',
      chiller:'Refroidisseur du toit est. Deux turbines grises prises dans une tôle mate. Grille basse et cinq petits voyants ambrés près du sol.',
      lofts:'Immeuble des combles. Brique chauffée à blanc aux arêtes usées. Volets sombres à croisillons et barres obliques d’un escalier de secours.',
      tower:'Cuve des hauteurs. Réservoir de bois roux sous un chapeau pointu. Trois feuillards sombres, montants de fer et bases de béton.',
      back:'Grille des compresseurs. Long treillis en losanges aux reflets de cuivre tendu dans un cadre bas surmonté d’une fine traverse claire.',
      head:'Conduites de l’ouest. Trois tubes de métal aux hauteurs décalées, colliers rouillés et ouvertures elliptiques au-dessus d’une grille de prise d’air.',
      pass:'Sas de dégivrage. Doubles battants en acier bleuté et dents de givre sous la traverse. Ouvert, le sas laisse deux piliers à bandes orange et témoins verts.',
      tail:'Conduites de l’est. Trois échappements d’acier aux reflets chauds avec bouches en saillie et lames de refroidissement près du sol.',
      duct:'Conduit de reprise. Boîtier rectangulaire très bas contenant deux rotors à pales fines. Reflets bleus sur les arceaux de protection.',
      panels:'Panneaux en treillis. Montants brunis, fils de fer tendus en diagonale et bord supérieur éclairé par le soleil couchant.',
      ice:'Casier à glace. Large porte à double vantail bleu pâle, deux poignées verticales et bande de sécurité sous une frise de glace.',
      freight:'Quai réfrigéré. Porte étanche à deux battants avec arêtes bleu acier et reflets gelés sur les charnières. Rayures ambrées sur le seuil.',
      mesh:'Séparation du quai. Filet de métal à mailles serrées aux reflets laiton entre deux profilés sombres et une cornière claire.'
    }
  },
  [RAMP]:{
    plan:viaduct,ground,prop,air,
    brief:'À Santo Domingo la bretelle du haut rejoint deux voies qui se croisent en hauteur. Les pointillés citron suivent les voies basses, le cyan file sur le tablier supérieur et le rose longe les immeubles. La tour cramoisie s’élève entre une barre de logements et un écran de contrôle. Le péage ouvre la sortie est.',
    sprites:{
      core:'Tour de commandement. Cinq volumes étagés couverts de baies rouges, double chevron en façade, antennes de balisage et large plateforme rayée noir et jaune.',
      estate:'Logements du viaduc. Longues coursives violettes aux fenêtres jaune acide. Une enseigne turquoise à flèches indique la descente.',
      screen:'Écran de contrôle. Impulsion jaune sur panneau presque noir à fines lignes de balayage, point lumineux cyan et coffret de fenêtres bleues.',
      pylon:'Pile de la rocade. Deux colonnes sombres à nervures turquoise, petites fentes jaunes et traverse de sécurité à rayures obliques.',
      coolant:'Échangeur de chaleur. Deux montants à ailettes sur base d’acier. Filets verticaux cyan et semelle jaune citron.',
      block:'Résidence haute. Façade de fenêtres fluorescentes répétées derrière des coursives en saillie. Une balise à flèches coupe la trame des logements.',
      pier:'Appui du tablier. Paire de jambes rainurées aux bandes bleues, orifices jaune vif et socle hachuré sur le bord de l’autoroute.',
      pass:'Péage lumineux. Trois traits jaunes obliques dans une plaque rouge entre deux potelets sombres. Le panneau se rétracte, les lampes du bas deviennent vertes.',
      sign:'Balise de bretelle. Pic de télémétrie jaune et pastille turquoise sur un écran vertical, mince bande bleue au pied des logements.',
      duct:'Double gaine. Deux faisceaux de tuyaux bleus très droits séparés par des fentes de refroidissement, plinthe jaune et noire.',
      toll:'Tableau des circulations. Petit affichage acide à impulsion sur des baies lumineuses. Bande de contrôle bleue au-dessus du soubassement.',
      train:'Rame du viaduc. Voiture rouge violacé à nez oblique, vitres turquoise en bandeau, baguette citron et bogies sombres.',
      rail:'Glissière de la voie basse. Cinq montants en acier froid sous une longue poutre jaune hachurée. Liseré rose visible au pied.',
      ramp:'Rambarde de la sortie. Plaque horizontale anthracite sur poteaux métalliques, biseau fluorescent au bord et reflet magenta en dessous.'
    }
  },
  [DRAGON]:{
    plan:summit,ground,prop,air,
    brief:'Au sommet de la Millennium Tower, un anneau de tapis carmin épouse la verrière et le bassin. La grande rose de laiton désigne le pavillon d’accueil entre des rangées de fenêtres miniatures. La corniche nord zigzague au-dessus de Kamurocho. Deux lanternes signalent le passage dérobé à l’ouest.',
    sprites:{
      roost:'Pavillon du sommet. Couronnement sombre à angles relevés, poteaux laqués, rideau rouge et grand dragon enroulé en bas-relief dans un disque doré.',
      sky:'Panorama des enseignes. Deux corps vitrés aux fenêtres bleues et roses, quatre chevrons dorés sur un caisson lumineux, antennes à feux rouges.',
      lift:'Ascenseur du sommet. Double porte métallique à bandes ambrées sous deux étages de baies couleur miel. Bords arrondis et montants de laiton.',
      wings:'Colonne des lanternes. Trois lanternes de papier écarlate superposées sur un pilier verni. Socle rectangulaire bleu nuit souligné d’or.',
      west:'Écran de la corniche. Courte tour aux fenêtres turquoise, plaque verticale rose et or portant quatre pointes descendantes.',
      east:'Cabine du toit. Deux panneaux bronze derrière une baie bordée d’or. Petites fenêtres éclairées en partie haute et seuil brillant.',
      lounge:'Salon du toit. Fenêtres de papier doré quadrillé et lanternes rouges sous des tuiles bleu nuit à faîtage retroussé.',
      beacon:'Feu du belvédère. Trois globes chauds sur fût rouge sombre. Anneaux dorés sous le papier et base noire bordée de laiton.',
      pool:'Bassin de la galerie. Margelle ovale sombre à double liseré doré. Six minuscules sillages turquoise et roses sur une eau couleur jade.',
      guard:'Veilleuse de la corniche. Colonne rouge à trois lanternes superposées, ligatures dorées sur le pourtour et piédestal massif.',
      pass:'Rideau du dragon. Plis rouges et médaillon de bronze devant le passage. Le rideau relevé révèle deux colonnes de laque éclairées par des lanternes.',
      desk:'Loge du portier. Petite toiture en éventail aux lignes or et bleu sombre. Panneau de papier rétroéclairé entre deux globes écarlates.',
      screen:'Paravent de la terrasse. Long écran de papier à treillage brun sous corniche courbe. Une lanterne éclaire chaque extrémité.',
      glass:'Miroir d’eau du sud. Large ovale de verre jade encadré d’or sombre, points de lumière et ondes étirées en surface.',
      sill:'Borne de la rive sud. Socle d’ardoise à filet d’or, colonne rouge et trois luminaires de papier strié au-dessus du vide.'
    }
  },
  [DENVER]:{
    plan:marshal,ground,prop,air,
    brief:'À Denver, les toits de World Marshal alternent panneaux composites et grandes verrières. Une diagonale orange part des baies vitrées et rejoint le toit principal. Les marques bleues indiquent la seconde traversée vers les rotors. Une porte renforcée entre le prisme et la ventilation raccourcit le trajet vers le nord.',
    sprites:{
      prism:'Tour prismatique. Deux pans de verre bleu décalés à nervures blanches convergent vers un faîte coupé en biseau. Sas bas sur plaque d’alliage clair.',
      glass:'Verrière ouest. Mur de baies cyan sous un double renfort diagonal. Profilés blancs, bandeau d’acier et touches de sécurité orange.',
      rotor:'Extracteur principal. Grande hélice bleu glacier à onze pales sous grille concentrique. Deux jambes blindées à feux orange et soubassement hachuré.',
      fork:'Bloc de la coursive. Haut carter à coins chanfreinés et grille d’extraction sous une antenne de signalisation. Encoche orange à la base.',
      pass:'Porte blindée. Plaque grise à croix d’acier et bande d’avertissement orange. Les deux montants aux lampes vertes restent seuls lorsque la plaque est escamotée.',
      pad:'Borne de piste. Large caisson de ventilation aux pans coupés et aérations graphite. Un feu rouge surplombe la façade argentée.',
      station:'Poste de contrôle. Verrière bleue, charpente en croix à relief blanc et boîtier de capteurs orange sur la traverse horizontale.',
      glasshouse:'Serre technique. Façade en pavés de verre turquoise derrière deux larges diagonales métalliques. Feu de service au bord de la traverse.',
      pivot:'Pivot du toit. Boîte haute en tôle nervurée, grille aux fines ailettes sombres et petite antenne à voyant rouge.',
      truss:'Poutre de liaison. Panneau bas à barres en croix gris perle et acier bleu. Filet orange continu sur le rebord supérieur.',
      series:'Prise d’air latérale. Caisson mat à quatre rivets et ouverture rectangulaire à lames. Bande de marquage orange sur la plaque inférieure.',
      runner:'Treillis du retour. Renforts en croix sur plaque en acier sombre à angles coupés, rail orange et arête blanche longitudinale.',
      dispatch:'Centrale du plateau. Deux rotors bleutés sous des cercles d’acier sur un large caisson blanc aux quatre coins biseautés.',
      block:'Module des équipes. Deux ventilateurs affleurants à pales claires, liseré de sécurité et rivets sombres sur un bloc d’alliage.'
    }
  },
  [LAB]:{
    plan:timelines,ground,prop,air,
    brief:'Sur les toits d’Akihabara, la ligne de cuivre monte d’un atelier à l’autre par petites marches. Un grand compteur à décharge surplombe la bifurcation du milieu. Un faisceau de fils tendus relie les antennes à la parabole de la terrasse. À l’ouest le verrou à trois chiffres ouvre le retour au laboratoire.',
    sprites:{
      clock:'Laboratoire des horloges. Cinq tubes en verre brun à chiffres orange sur une armoire de relais, boutons colorés et deux antennes reliées par des câbles lâches.',
      radio:'Antenne du marché. Deux mâts de hauteurs différentes et leurs râteaux métalliques sous deux feux rouges. Long coffret à ailettes sur le toit.',
      dish:'Récepteur des ondes. Grande parabole de tôle ivoire inclinée à gauche. Trois tiges convergent vers une tête orange. Équerres fixées dans un bloc de béton.',
      board:'Tour des boutiques. Trois rangées de baies ambre et grises, deux antennes de télévision et une enseigne vermillon portant des barres de lumière.',
      spares:'Réserve du laboratoire. Ampoules chiffrées à reflets chauds alignées sur une longue caisse bleu gris avec petits logements en cuivre.',
      twin:'Double râteau. Deux tiges d’acier à trois traverses étagées, câbles suspendus et grille rectangulaire couleur laiton.',
      terrace:'Atelier des composants. Colonnes de vitrines gris bleu et orange sous des antennes fines. Une enseigne rouge se détache de la corniche.',
      relay:'Relais du tournant. Deux mâts métalliques minces de longueurs inégales avec trois antennes horizontales. Base grillagée aux reflets ambrés.',
      gatepost:'Poste de mesure. Petit oscilloscope à barres couleur menthe dans un boîtier de bois sombre. Antenne et lampe de veille au-dessus.',
      pass:'Verrou à décharge. Trois lampes à chiffres derrière une vitre brune et un câble lâche au-dessus. Une fois ouvert, seules les deux bornes et leurs témoins verts bordent la voie.',
      console:'Console du passage. Écran vert bouteille avec spectre lumineux, série de boutons couleur miel et antenne en haut du châssis.',
      bottles:'Caisse des tubes. Longue caisse en acier gris portant plusieurs tubes chiffrés en verre ambré, plaques de cuivre à la base.',
      south:'Banc de test. Rangée de chiffres à segments orange dans des ampoules de verre fumé. Panneau arrière gris bleuté et douilles carrées.',
      receiver:'Parabole de poche. Coupole ivoire inclinée sur un châssis en V. Petit point orange à la convergence des trois tiges.',
      rail:'Rambarde du toit sud. Barreaux réguliers peints couleur bronze, montants noir mat et traverse d’acier bleu au-dessus du vide.'
    }
  },
  [RUIN]:{
    plan:wasteland,ground,prop,air,
    brief:'À Los Angeles en 2029, les dalles éclatées cèdent la place à des passages renforcés entre les carcasses. Les faisceaux bleus balayent la cour devant l’entrée du refuge. Les crêtes de gravats du nord mènent à un groupe de batteries. La herse électrique de l’est ouvre un passage à travers les barricades.',
    sprites:{
      shelter:'Refuge de la Résistance. Bunker chanfreiné sous une façade calcinée, rideau d’acier entre deux lampes rouges et fente de lumière bleue sous les décombres.',
      hulk:'Immeuble éventré. Pans de béton de hauteurs inégales hérissés de tiges métalliques, fenêtres éteintes et quelques braises sous les poutres tordues.',
      charge:'Batterie de secours. Deux grands isolateurs striés de bleu. Un arc électrique saute entre les contacts au-dessus d’un socle dans les gravats.',
      wall:'Mur de l’ouest. Trois à quatre flancs de béton sombre aux sommets cassés, montants arrachés et débris agglutinés au pied des fenêtres.',
      rubble:'Dalle renversée. Armatures d’acier en biais fixées dans des blocs de béton anguleux. Traverse grise à demi ensevelie.',
      spire:'Station hors tension. Deux colonnes électriques cerclées de métal aux électrodes éteintes, petites dalles éclatées sous le caisson.',
      bunker:'Ruine des hauteurs. Fenêtres rectangulaires dans les restes d’une façade basse. Tiges d’armature à nu, montants d’acier et gravats au contact du sol.',
      wreck:'Carcasse sur la crête. Châssis de transport à grandes roues noires. Trois fers tordus ressortent du toit, parements déchirés sous les fenêtres.',
      support:'Appui de la ligne est. Deux traverses de métal inclinées derrière une poutre courte, éclats de gravier et petits blocs bleutés à terre.',
      pass:'Herse du refuge. Trois barres électriques bleues sur un volet de métal à lames. Le volet se relève entre deux piliers striés dont les voyants virent au vert.',
      blockade:'Extrémité de barricade. Poutrelle transversale et tiges de hauteurs différentes sur un tas de gravats aux reflets gris froid.',
      gun:'Tourelle abandonnée. Deux longs tubes inclinés et une optique circulaire bleue sur un bâti gris cabossé. Débris jusqu’à la base des supports.',
      rail:'Rail écrasé. Long profilé de métal gris derrière une ligne de béton brisé, fers en biais et éclats de pierre sur les bords.',
      rig:'Groupe de batteries. Deux électrodes bleues au-dessus d’empilements de petites ailettes métalliques identiques sur coffre en acier.',
      trench:'Tranchée sud. Ligne de gravats formée de plaques sombres à arêtes bleues, ancienne barrière renversée et fers dépassant du remblai.'
    }
  },
  [DECO]:{
    plan:gotham,ground,prop,air,
    brief:'Les terrasses du centre de Gotham dessinent un échiquier au-dessus des bureaux allumés. La coursive rectangulaire entoure un damier de verre, entre trois faisceaux de surveillance. Des pans de calcaire encadrent la flèche centrale. Le portillon à losanges relie la corniche sud au cœur de la place.',
    sprites:{
      spire:'Flèche du centre-ville. Quatre retraits successifs de calcaire, fines pointes latérales et portail à arcs brisés emboîtés. Arête de laiton sur les baies froides.',
      crown:'Couronnement ouest. Deux corps de bureaux aux baies couleur crème sous une double antenne. Fins montants de pierre claire entre les fenêtres.',
      watch:'Tour de guet. Projecteur rond au-dessus d’une grille de fenêtres bleutées, paire de bras obliques et rangée de baies claires au pied.',
      lamp:'Projecteur de la corniche. Grande lentille couleur glace dans un épais bâti de métal, au-dessus d’une petite loge aux fenêtres ambrées.',
      tanks:'Réservoirs du toit nord. Deux cuves grises ceinturées de cuivre sur un pavillon étroit. Deux antennes à feux rouges dominent la terrasse.',
      upper:'Belvédère de l’est. Corps de pierre à deux étages en retrait, fenêtres jaune pâle et projecteur monté sur une fourche de métal.',
      lift:'Cabine des terrasses. Étroit fronton de calcaire nervuré portant deux fûts à bagues dorées et deux petits mâts.',
      cable:'Poste des câbles. Deux réservoirs cylindriques de faible diamètre sur une façade basse. Deux feux rouges sur des tiges décalées.',
      ramp:'Balustrade ouest. Piles de calcaire à chapeaux ocres reliées par une main courante en acier bleu et une arête de pierre claire.',
      pier:'Veilleuse de la terrasse. Lentille bleue et cercle de verre blanc sur un petit poste de commande côtelé. Halo pâle et bras de maintien.',
      desk:'Parapet d’entrée. Pilettes de pierre bleutée sous une dalle horizontale, liseré doré en partie haute et soubassement sombre.',
      pass:'Portillon à losanges. Trois losanges de laiton sur un panneau de barreaux noirs. Quand le passage est ouvert, deux piles coiffées de pierre restent debout.',
      post:'Lampe du portillon. Fût étroit à fenêtres chaudes, projecteur bleu et tête circulaire sur console triangulée.',
      bridge:'Parapet du pont. Alignement de piliers courts de pierre sombre sous une dalle de calcaire, petits chapiteaux aux arêtes de laiton.',
      vault:'Hall des ascenseurs. Pavillon bas à façade côtelée, fenêtres jaunes sous entablement de pierre et série de hautes portes lumineuses.'
    }
  }
};
