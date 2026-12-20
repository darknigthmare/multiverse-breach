// The six walks are hand laid in actor coordinates. Scenery and road
// surfaces use the feet datum, so bends coincide with their minimap traces.
import { path, block, run, site } from './mosaicStreetPlans.js';
import { STREET_ROUTES } from './mosaicStreetRoutes.js';
import { MOSAIC_PERSON_FOOT_OFFSET as FOOT } from './mosaicCityRuntime.js';

function fruitSlalom() {
  const high=[[180,245],[310,140],[464,140],[597,273],[752,273],[889,136],[1059,136],[1172,249],[1260,249],[1373,136],[1590,136],[1740,245]];
  return {
    landmarks:[
      block('shore','plinth',940,36,1880,72),
      block('orchard','planter',263,404,186,171),
      block('tier','stacks',559,425,131,164),
      block('sun','stacks',861,432,356,144),
      block('ledge','stacks',1166,451,112,107),
      block('palm','planter',1424,407,112,159),
      block('cart','kiosk',1687,400,165,116),
      block('surf','plinth',287,659,182,156),
      block('pedestal','stacks',1575,657,82,151),
      block('pass','gate',1680,658,109,42),
      block('post','stacks',1789,657,83,151),
      block('pit','plinth',306,920,218,101),
      block('crop','planter',624,930,216,99),
      block('stash','kiosk',1223,931,170,102),
      block('quay','stacks',1547,894,208,83),
      block('spray','fountain',1797,903,115,93)
    ],
    paths:[
      path('slalom',72,...high),
      path('pulp',62,[180,245],[96,329],[96,471],[186,561],[425,561],[538,603],[670,563]),
      path('shell',58,[464,140],[421,183],[421,384],[425,561],[425,702],[527,804]),
      path('ascent',61,[752,273],[654,304],[654,547],[670,563]),
      path('steps',76,[670,563],[837,563],[957,683],[880,760],[820,760]),
      path('landslide',66,[837,563],[1091,563],[1091,168],[1059,136]),
      path('bank',64,[1091,563],[1278,563],[1278,267],[1260,249]),
      path('crawl',68,[1278,563],[1587,503],[1796,503],[1869,430],[1869,374],[1740,245]),
      path('ramp',55,[1590,136],[1547,179],[1547,511]),
      path('shortcut',62,[1680,503],[1680,812]),
      path('sea',66,[1796,503],[1874,581],[1874,782],[1844,812],[1740,812],[1436,812],[1345,767],[1154,767],[1050,814],[957,814],[880,760]),
      path('rope',56,[186,561],[112,635],[112,729],[187,804],[527,804],[766,804],[820,760]),
      path('wave',63,[112,729],[112,952],[200,1040],[1114,1040],[1221,1040],[1701,1040],[1701,812]),
      path('grove',55,[457,804],[457,1040]),
      path('back',59,[820,760],[820,1040]),
      path('haul',61,[1050,814],[1050,976],[1114,1040]),
      path('rapids',56,[1345,767],[1367,789],[1367,1040]),
      path('dock',54,[1531,514],[1489,556],[1489,812])
    ],
    flow:run(...STREET_ROUTES['Crash Bandicoot'].slice(3),high[1],high[3],high[6],high[8],high[10]),
    sites:[site('A',180,245,'Entrée des vergers','Orchard entrance'),site('B',1740,812,'Ponton des caisses','Crate pier')]
  };
}

function jungleSweep() {
  const creek=[[180,245],[228,197],[478,197],[537,138],[726,138],[820,232],[1020,232],[1138,114],[1389,114],[1525,250],[1740,245]];
  return {
    landmarks:[
      block('canopy','plinth',435,48,870,96),
      block('jetty','stacks',267,380,157,150),
      block('screen','planter',530,404,143,166),
      block('wreck','stacks',874,439,372,136),
      block('radar','turbine',1190,406,142,201),
      block('thicket','planter',1431,404,103,156),
      block('hut','kiosk',1644,432,138,121),
      block('falls','fountain',175,647,104,121),
      block('log','stacks',364,632,126,99),
      block('bog','plinth',1694,645,229,178),
      block('camp','kiosk',278,917,146,101),
      block('nets','stacks',619,913,122,107),
      block('antenna','turbine',1140,938,92,92),
      block('pass','gate',1251,929,112,46),
      block('cover','planter',1368,929,94,115),
      block('drums','kiosk',1707,920,171,103)
    ],
    paths:[
      path('vine',64,...creek),
      path('cut',62,[180,245],[110,315],[110,417],[201,508],[403,508],[462,567],[593,567],[736,554],[931,554],[1029,571],[1195,571],[1360,533],[1488,533],[1580,533],[1750,533],[1834,449],[1834,339],[1740,245]),
      path('tree',54,[478,197],[403,272],[403,508]),
      path('smoke',52,[726,138],[645,219],[645,559]),
      path('sweep',55,[1020,232],[1085,297],[1085,571]),
      path('hill',61,[1389,114],[1330,173],[1330,540]),
      path('barracks',55,[1525,250],[1547,272],[1547,533]),
      path('marsh',63,[1750,533],[1866,533],[1866,812],[1740,812],[1350,812],[1251,859],[1050,853],[951,760],[820,760]),
      path('mud',57,[1488,533],[1529,574],[1529,694],[1411,812]),
      path('snare',56,[1251,859],[1251,1040]),
      path('creek',61,[462,567],[487,592],[487,673],[400,760],[354,806],[163,806],[67,710],[67,443],[110,400]),
      path('cover',73,[951,760],[973,738],[973,611],[931,554]),
      path('climb',58,[736,554],[699,591],[699,704],[755,760],[820,760]),
      path('lowland',64,[820,760],[708,817],[558,817],[400,760]),
      path('cross',56,[487,673],[558,744],[558,817]),
      path('mire',72,[163,806],[95,874],[95,973],[162,1040],[1547,1040],[1854,1040],[1854,812]),
      path('return',61,[400,760],[439,799],[439,1040]),
      path('trail',62,[755,760],[755,940],[855,1040]),
      path('camouflage',57,[1547,1040],[1547,812])
    ],
    flow:run(...STREET_ROUTES.Predator.slice(3),creek[1],creek[3],creek[5],creek[7],creek[9]),
    sites:[site('A',180,245,'Lisière du ravin','Ravine edge'),site('B',1740,812,'Bord du marais','Marsh bank')]
  };
}

function rootTrails() {
  const spiral=[[180,245],[301,245],[395,151],[559,151],[719,261],[862,261],[990,133],[1187,133],[1330,276],[1489,276],[1608,157],[1740,245]];
  return {
    landmarks:[
      block('mist','plinth',1097,43,798,86),
      block('spire','stacks',229,416,179,132),
      block('fans','planter',504,407,217,184),
      block('home','stacks',875,439,383,141),
      block('bells','planter',1191,439,135,156),
      block('hollow','planter',1416,417,149,164),
      block('weave','kiosk',1620,421,158,120),
      block('west','planter',182,632,90,144),
      block('pass','gate',293,632,111,43),
      block('east','planter',406,650,96,111),
      block('glow','plinth',1698,669,224,145),
      block('seeds','fountain',325,920,230,110),
      block('flute','planter',619,931,155,108),
      block('nest','kiosk',1224,923,201,97),
      block('roots','stacks',1535,903,165,83),
      block('moon','planter',1753,908,113,89)
    ],
    paths:[
      path('blue',65,...spiral),
      path('root',65,[180,245],[87,338],[87,493],[135,541],[367,541],[482,577],[649,577],[684,612],[684,724],[820,760]),
      path('falls',54,[301,245],[357,301],[357,541]),
      path('lower',62,[87,493],[64,516],[64,726],[149,811],[359,811],[485,765],[684,724]),
      path('vine',59,[293,541],[293,811]),
      path('orchid',60,[719,261],[648,332],[648,577]),
      path('cap',68,[649,577],[777,549],[1019,549],[1097,627],[982,742],[820,760]),
      path('corolla',57,[990,133],[1095,238],[1095,568],[1037,568]),
      path('perch',61,[1095,568],[1280,568],[1430,552],[1740,552],[1827,465],[1827,332],[1740,245]),
      path('hush',55,[1330,276],[1300,306],[1300,565]),
      path('beads',47,[1489,276],[1517,304],[1517,552]),
      path('tide',63,[1827,407],[1876,456],[1876,747],[1811,812],[1740,812],[1558,812],[1489,744],[1489,552]),
      path('loop',68,[1558,812],[1339,812],[1159,768],[982,742]),
      path('dusk',57,[1811,812],[1867,868],[1867,963],[1790,1040],[162,1040],[64,942],[64,726]),
      path('seed',56,[485,765],[485,1040]),
      path('shell',62,[820,760],[844,784],[844,1040]),
      path('cantilever',54,[1159,768],[1050,877],[1050,1040]),
      path('river',60,[1339,812],[1405,878],[1405,977],[1342,1040])
    ],
    flow:run(...STREET_ROUTES["Avatar (Na'vi)"].slice(3),spiral[2],spiral[4],spiral[6],spiral[8],spiral[10]),
    sites:[site('A',180,245,'Seuil des racines','Root threshold'),site('B',1740,812,'Rive phosphorescente','Glowing bank')]
  };
}

function petalHops() {
  const leap=[[180,245],[346,245],[476,115],[579,115],[706,242],[829,242],[938,133],[1086,243],[1267,243],[1390,120],[1537,120],[1662,245],[1740,245]];
  return {
    landmarks:[
      block('sky','plinth',154,52,291,104),
      block('bell','planter',250,390,156,147),
      block('trumpet','fountain',535,420,142,163),
      block('bud','planter',865,443,368,144),
      block('twin','planter',1182,409,132,195),
      block('harp','kiosk',1377,403,94,189),
      block('pass','gate',1497,415,124,39),
      block('stalk','planter',1623,414,105,159),
      block('pad','planter',249,650,112,96),
      block('drops','plinth',1670,665,173,141),
      block('hill','stacks',285,914,207,129),
      block('pod','planter',633,928,163,91),
      block('pool','plinth',1199,926,212,105),
      block('waterbell','fountain',1507,906,116,74),
      block('bow','planter',1723,920,133,78)
    ],
    paths:[
      path('pink',68,...leap),
      path('puff',77,[180,245],[93,332],[93,425],[208,540],[539,540],[684,574],[937,574],[1052,540],[1299,540],[1377,578],[1497,578],[1791,531],[1855,467],[1855,360],[1740,245]),
      path('star',56,[346,245],[401,300],[401,540]),
      path('step',53,[706,242],[650,298],[650,565]),
      path('stair',62,[1086,243],[1086,540]),
      path('harp',53,[1267,243],[1287,263],[1287,540]),
      path('short',59,[1537,120],[1497,160],[1497,578]),
      path('frog',57,[1662,245],[1748,331],[1748,538]),
      path('dew',63,[208,540],[83,665],[83,769],[147,833],[309,833],[417,725],[417,540]),
      path('bubble',60,[417,725],[513,821],[662,821],[748,735],[748,638],[684,574]),
      path('tune',67,[748,735],[820,760],[922,734],[1002,654],[1002,559]),
      path('shade',68,[1791,531],[1835,575],[1835,717],[1740,812],[1600,812],[1500,712],[1500,578]),
      path('dewfall',62,[820,760],[951,823],[1321,823],[1428,780],[1500,712]),
      path('hush',62,[147,833],[74,906],[74,976],[138,1040],[1756,1040],[1854,942],[1854,787],[1818,751]),
      path('swing',57,[513,821],[456,878],[456,1040]),
      path('pinkpool',55,[748,735],[773,760],[773,976],[837,1040]),
      path('song',62,[1002,654],[1044,696],[1044,1040]),
      path('pond',62,[1321,823],[1381,883],[1381,1040]),
      path('fall',60,[1600,812],[1610,822],[1610,995],[1655,1040])
    ],
    flow:run(...STREET_ROUTES.Rayman.slice(3),leap[2],leap[4],leap[6],leap[8],leap[10]),
    sites:[site('A',180,245,'Balcon des pétales','Petal balcony'),site('B',1740,812,'Bassin des bulles','Bubble basin')]
  };
}

function meridianHeights() {
  const steps=[[180,245],[273,152],[561,152],[663,254],[808,254],[920,142],[1092,142],[1204,254],[1398,254],[1488,164],[1659,164],[1740,245]];
  return {
    landmarks:[
      block('mesa','plinth',1041,41,1737,82),
      block('gondola','turbine',242,408,117,166),
      block('arcade','stacks',489,427,217,150),
      block('needle','stacks',837,435,340,145),
      block('lens','turbine',1188,424,151,154),
      block('drum','kiosk',1451,408,147,173),
      block('wing','stacks',1665,406,129,111),
      block('gear','turbine',205,666,90,90),
      block('pass','gate',351,638,116,52),
      block('lock','stacks',455,666,77,116),
      block('bridge','stacks',1664,661,195,169),
      block('salt','plinth',243,934,242,96),
      block('market','kiosk',621,926,177,106),
      block('fig','planter',1220,930,191,102),
      block('cistern','fountain',1604,911,271,99)
    ],
    paths:[
      path('rim',67,...steps),
      path('west',59,[180,245],[119,306],[119,523],[183,587],[351,587]),
      path('walk',69,[351,587],[489,552],[651,552],[730,582],[946,582],[1061,552],[1333,552],[1443,526],[1718,526],[1852,392],[1852,357],[1740,245]),
      path('court',56,[273,152],[339,218],[339,533],[351,545],[351,587]),
      path('spire',54,[663,254],[635,282],[635,552]),
      path('lookout',56,[1092,142],[1056,178],[1056,552]),
      path('iris',60,[1398,254],[1314,338],[1314,552]),
      path('south',63,[1659,164],[1570,253],[1570,526]),
      path('lift',66,[351,587],[351,793]),
      path('canyon',60,[119,523],[69,573],[69,743],[119,793],[351,793],[636,793],[709,720],[709,582]),
      path('neck',74,[709,720],[820,760],[981,720],[981,582]),
      path('bridge',68,[981,720],[1074,813],[1740,812],[1852,701],[1852,392]),
      path('hook',55,[1443,526],[1488,571],[1488,813]),
      path('alley',56,[351,793],[480,922],[480,1040]),
      path('port',62,[119,793],[54,858],[54,978],[116,1040],[1740,1040],[1815,965],[1815,738]),
      path('yard',62,[1074,813],[1074,1040]),
      path('split',61,[820,760],[820,1040]),
      path('orchard',55,[1488,813],[1384,917],[1384,1040])
    ],
    flow:run(...STREET_ROUTES['Horizon Zero Dawn'].slice(3),steps[1],steps[3],steps[5],steps[7],steps[9]),
    sites:[site('A',180,245,'Palier du câble','Cable landing'),site('B',1740,812,'Parvis des arches','Arch forecourt')]
  };
}

function feastWalk() {
  const fence=[[180,245],[297,146],[512,146],[623,217],[844,217],[934,127],[1085,127],[1230,272],[1352,272],[1481,143],[1638,143],[1740,245]];
  return {
    landmarks:[
      block('stockade','plinth',981,37,1776,74),
      block('fish','kiosk',291,401,165,136),
      block('stones','stacks',542,414,167,174),
      block('hall','stacks',836,440,317,144),
      block('fire','fountain',1173,433,158,143),
      block('smith','kiosk',1413,422,161,151),
      block('oak','planter',1698,408,205,149),
      block('well','fountain',237,637,171,134),
      block('wall','stacks',1607,650,94,164),
      block('pass','gate',1715,650,112,38),
      block('tower','stacks',1829,650,94,164),
      block('hut','kiosk',246,916,142,101),
      block('bench','stacks',610,927,275,107),
      block('kettle','turbine',1205,926,174,113),
      block('wood','stacks',1525,905,144,79),
      block('wheat','planter',1752,916,121,96)
    ],
    paths:[
      path('smoke',67,...fence),
      path('lane',63,[180,245],[120,305],[120,458],[205,543],[440,543],[583,563],[720,563],[818,605],[899,605],[1033,548],[1285,548],[1427,531],[1785,531],[1860,456],[1860,365],[1740,245]),
      path('market',54,[297,146],[414,263],[414,543]),
      path('stone',55,[623,217],[650,244],[650,563]),
      path('forge',60,[1085,127],[1047,165],[1047,548]),
      path('board',57,[1352,272],[1291,333],[1291,547]),
      path('grove',55,[1638,143],[1543,238],[1543,531]),
      path('yard',60,[205,543],[84,543],[84,716],[160,792],[397,792],[525,833],[709,833],[820,760]),
      path('bench',61,[440,543],[394,589],[394,792]),
      path('feast',72,[720,563],[708,575],[708,694],[820,760],[1001,697],[1001,561]),
      path('road',71,[820,760],[1006,821],[1446,821],[1582,796],[1715,796],[1842,796]),
      path('well',54,[1427,531],[1488,592],[1488,813]),
      path('postern',62,[1715,531],[1715,796]),
      path('drum',65,[1785,531],[1900,531],[1900,738],[1842,796],[1879,833],[1879,944],[1783,1040],[130,1040],[64,974],[64,748],[84,716]),
      path('wood',60,[397,792],[397,1040]),
      path('return',72,[820,760],[846,786],[846,1040]),
      path('potion',58,[1006,821],[1053,868],[1053,1040]),
      path('oak',62,[1446,821],[1363,904],[1363,1040]),
      path('stockade',52,[1715,796],[1648,863],[1648,1040])
    ],
    flow:run(...STREET_ROUTES['Asterix & Obelix'].slice(3),fence[1],fence[3],fence[5],fence[7],fence[9]),
    sites:[site('A',180,245,'Sentier des chasseurs','Hunters’ path'),site('B',1740,796,'Porte du village','Village gate')]
  };
}

const TAU=Math.PI*2;
const ink='#251a34', light='#ffefb0', gold='#ffc043', moon='#abfeff';
const round=Math.round;
function noise(seed) {
  let n=seed;
  return ()=>((n=(Math.imul(n,1664525)+1013904223)>>>0)/4294967296);
}
function box(c,x,y,w,h,tint) {
  c.fillStyle=tint;
  c.fillRect(round(x),round(y),round(w),round(h));
}
function oval(c,x,y,w,h,color,edge,size=2) {
  c.beginPath();c.ellipse(x,y,w,h,0,0,TAU);
  if(color) { c.fillStyle=color;c.fill(); }
  if(edge) {c.strokeStyle=edge;c.lineWidth=size;c.stroke();}
}
function shape(c,points,color,weight=0) {
  c.beginPath();
  for(const [x,y] of points)c.lineTo(x,y);
  if(weight){ c.strokeStyle=color;c.lineWidth=weight;c.stroke(); }
  else {c.closePath();c.fillStyle=color;c.fill();}
}
function fade(c,x,y,r,tint) {
  const g=c.createRadialGradient(x,y,0,x,y,r);
  g.addColorStop(0,tint);g.addColorStop(1,tint.slice(0,7)+'00');
  box(c,x-r,y-r,2*r,2*r,g);
}
function vertical(c,y,h,top,bottom) {
  const g=c.createLinearGradient(0,y,0,y+h);
  g.addColorStop(0,top);g.addColorStop(1,bottom);return g;
}
function lozenge(c,x,y,r,color) {
  shape(c,[[x-r,y],[x,y-r*.6],[x+r,y],[x,y+r*.6]],color);
}
function sunburst(c,x,y,r,tint) {
  shape(c,[[x-r,y],[x-1,y-2],[x,y-r],[x+2,y-2],[x+r,y],[x+2,y+2],[x,y+r],[x-1,y+2]],tint);
}

// Bake high-detail architecture once per rendering surface. The two gate
// states have separate images. Transparent occlusion still tracks the walker.
function painter(draw,skip,animate) {
  const sheets=new WeakMap();
  return (c,room,b,time=0,{player,reducedMotion}={})=>{
    if(skip.includes(b.id))return;
    c.save();c.translate(b.x,b.y+FOOT+b.h/2);
    if(player&&player.y<b.y&&player.y>b.y-235&&Math.abs(player.x-b.x)<b.w/2+22)c.globalAlpha*=.35;
    const doc=c.canvas?.ownerDocument;
    if(doc?.createElement) {
      if(!sheets.has(c))sheets.set(c,new Map());
      const sheet=sheets.get(c),key=b.opened?b.id+'-open':b.id;
      let tile=sheet.get(key);
      if(!tile) {
        tile=doc.createElement('canvas');
        tile.width=2*(Math.ceil(b.w/2)+65);tile.height=376;
        const g=tile.getContext('2d');
        g.translate(tile.width/2,342);draw(g,b);
        sheet.set(key,tile);
      }
      c.drawImage(tile,-tile.width/2,-342);
    } else draw(c,b);
    animate?.(c,b,reducedMotion?0:time);
    c.restore();
  };
}
function weather(draw) {
  return (c,room,layout,time=0,{reducedMotion}={})=>{
    c.save();c.translate(0,FOOT);draw(c,room,layout,reducedMotion?0:time);c.restore();
  };
}
function groundPlane(base) {
  return (c,d,l)=>{
    c.save();c.translate(0,FOOT);base(c,d.worldW,d.worldH,l);c.restore();
  };
}
function floor(c,w,h,top,bottom) {
  box(c,0,-FOOT,w,h,vertical(c,0,h,top,bottom));
}
function borders(c,paths,layers,corner='round') {
  c.save();c.lineJoin=corner;c.lineCap=corner==='round'?'round':'square';
  for(const [delta,tint] of layers)for(const p of paths)shape(c,p.points,tint,p.width+delta);
  c.restore();
}
// Align steps, planks and stones to actual walking segments. Only the
// interior of a span carries transverse decoration, leaving its forks clear.
function spans(c,paths,detail) {
  for(const p of paths) {
    for(let i=1;i<p.points.length;i++){
      const [x,y]=p.points[i-1],[u,v]=p.points[i],len=Math.hypot(u-x,v-y);
      const angle=Math.atan2(v-y,u-x);
      c.save();c.translate(x,y);c.rotate(angle);
      detail(c,p.id,len,p.width,angle);c.restore();
    }
  }
}
function baseShadow(c,w) {
  for(const [f,y,tint] of [[.61,3,'#0c102342'],[.53,1,'#0b0c1e7a']])oval(c,0,y,w*f,Math.min(15,4+w*.05),tint);
}
function bands(c,x,y,w,stripes) {
  for(const [height,tint] of stripes){box(c,x,y,w,height,tint);y+=height;}
}

function arcLine(c,x,y,u,v,a,b,tint,width) {
  c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(u,v,a,b);
  c.strokeStyle=tint;c.lineWidth=width;c.stroke();
}
function starDisk(c,x,y,r,n,inner,color) {
  const edge=[];
  for(let i=0;i<2*n;i++) {
    const a=TAU*i/(2*n),d=i%2?r*inner:r;
    edge.push([x+d*Math.sin(a),y-d*Math.cos(a)]);
  }
  shape(c,edge,color);
}
function rocky(c,x,y,w,h,unit,palette,seed) {
  const rnd=noise(seed);
  box(c,x,y,w,h,palette[0]);
  for(let i=0;i<h/unit;i++){
    const v=y+i*unit,dy=Math.min(unit,h-i*unit);
    for(let j=-(i%2)*unit;j<w;j+=2*unit){
      const u=x+Math.max(0,j),a=Math.min(w,j+2*unit)-Math.max(0,j)-2;
      if(a<3||dy<3)continue;
      box(c,u,v,a,dy-1,palette[1+Math.floor(rnd()*(palette.length-1))]);
      box(c,u+1,v,a-2,2,'#ffffcd50');
      if(dy>8&&rnd()<.6)box(c,u+2,v+6,a*.33,3,'#291c3239');
    }
  }
}
function blade(c,x,y,u,v,k,colors) {
  const dx=u-x,dy=v-y,len=Math.hypot(dx,dy);
  if(!len)return;
  const a=-dy*k/len,b=dx*k/len;
  shape(c,[[x,y],[x+dx*.44+a,y+dy*.44+b],[u,v]],colors[0]);
  shape(c,[[x,y],[x+dx*.52-a,y+dy*.52-b],[u,v]],colors[1]);
}
function misty(c,w,h,seed,tints,n) {
  const rnd=noise(seed);
  for(let i=0;i<n;i++)fade(c,rnd()*w,rnd()*h,51+215*rnd(),tints[i%tints.length]);
}

// Ruins in ochre lava stone. The recesses are stepped, the fruit markers
// follow the slalom and three isolated crates bob above the western ledge.
const volcanic=['#421f38','#ae5433','#9e4832','#be673c','#86412e'];
const jungle=['#198734','#85ce38'];
function moss(c,x,y,w,seed) {
  const rnd=noise(seed);
  box(c,x,y,w,10,'#205638');
  for(let i=0;i<w-6;i+=6){
    const length=4+round(rnd()*8);
    box(c,x+i,y-4,9,length+6,'#2c7d25');
    box(c,x+i,y-4,9,6,'#7cbe28');
    box(c,x+i,y-5,8,2,'#d7e83c');
    if(rnd()<.2)box(c,x+i,y,4,length*2,'#529928');
  }
}
function fruit(c,x,y,r) {
  const tone=vertical(c,y-r,2*r,'#ee3833','#fff061');
  oval(c,x,y,r,r*.91,tone,'#90301f',Math.max(1,r*.14));
  oval(c,x-r*.28,y-r*.33,r*.24,r*.18,light);
  blade(c,x,y-r*.75,x-r*.86,y-r*1.52,r*.25,jungle);
  blade(c,x+1,y-r*.64,x+r,y-r*1.39,r*.27,jungle);
}
function fronds(c,x,y,r,colors=jungle) {
  for(let i=-5;i<=5;i++){
    const a=i*.314;
    const d=r*(i%2?.83:1);
    blade(c,x,y,x+d*Math.sin(a),y-d*Math.cos(a),r*.12,colors);
  }
}
function banana(c,x,y,h,s) {
  c.save();c.translate(x,y);c.scale(s*h/150,h/150);
  for(let j=0;j<13;j++){
    const x=round(j*j*.16);
    shape(c,[[x-9,-j*11],[x-8,-j*11-10],[x+13,-j*11-13],[x+12,-j*11]],'#844124');
    box(c,x-4,-j*11-9,6,6,'#de8435');
  }
  c.translate(25,-136);
  for(const side of [-1,1]){
    c.save();c.scale(side,1);
    for(const [w,h,tip] of [[48,-56,-49],[83,-33,-17],[78,-5,30],[54,25,53]]) {
      const points=[[0,0],[w*.32,h-11],[w*.7,h],[w,tip],[w*.8,tip-3],[w*.63,h+8],[w*.61,tip],[w*.46,h+12],[w*.4,tip-2]];
      shape(c,points,'#184e2e');shape(c,[points[0],points[1],points[2],points[3],[w*.6,h+7]],'#79c927');
      arcLine(c,0,0,w*.5,h-16,w,tip,'#adea33',3);
    }
    c.restore();
  }
  for(const i of [-1,0,1])oval(c,i*9,8-Math.abs(i)*7,9,9,'#98442a','#542339',3);
  c.restore();
}
function crate(c,x,y,n,color='#cd6230') {
  const u=x-n/2,v=y-n;
  box(c,u-2,v-2,n+4,n+4,'#592637');
  box(c,u,v,n,n,color);
  for(let i=0;i<4;i++)box(c,u+i*n/4,v+3,2,n-6,'#622729a6');
  for(const [k,tint] of [[7,'#713029'],[5,'#ffb344']]){
    shape(c,[[u+3,v+3],[u+n-3,y-3]],tint,k);shape(c,[[u+n-3,v+3],[u+3,y-3]],tint,k);
  }
  for(const s of [-1,1]){
    box(c,x+s*(n/2-2)-2,v,4,n,'#ef8e39');
    box(c,u,v+(s+1)*(n/2-2),n,4,'#ffc460');
    for(const j of [4,n-5])box(c,x+s*(n/2-4)-1,v+j-1,3,3,'#6a3427');
  }
}
function totem(c,x,h,r) {
  rocky(c,x-r,-h,2*r,h,13,volcanic,33+x);
  box(c,x-r+4,-h,4,h,'#f29845');
  box(c,x-r*.46,-h+16,r*.92,h-32,'#632938');
  for(let y=-h+33;y<-14;y+=25){
    lozenge(c,x,y,r*.54,'#ec9237');lozenge(c,x,y,r*.25,'#703843');
  }
  moss(c,x-r-5,-h-7,2*r+10,x);
}
function ruinArch(c) {
  for(let j=0;j<4;j++) {
    const w=175-18*j,y=-15-j*14;
    box(c,-w,y,w*2,16,'#64303b');
    box(c,-w,y,w*2,8,'#d37636');
    box(c,-w,y,w*2,3,'#f5b053');
  }
  rocky(c,-136,-156,272,99,15,volcanic,55);
  for(const side of [-1,1]){
    c.save();c.translate(side*114,-12);
    totem(c,0,143,24);fronds(c,side*27,-4,43);c.restore();
  }
  for(let j=0;j<4;j++){
    const w=76-j*12,h=48+j*15;
    box(c,-w,-55-h,2*w,h,'#472233');
    box(c,-w+4,-55-h+4,2*w-8,h-4,'#1c2032');
    for(const s of [-1,1])box(c,s*w-2,-55-h,4,h,'#efa34b');
  }
  rocky(c,-92,-178,184,30,15,volcanic,7);moss(c,-100,-182,200,69);
  starDisk(c,0,-154,46,12,.69,'#ec7c27');oval(c,0,-154,29,29,'#752d25',gold,6);
  fruit(c,0,-152,15);
  for(const s of [-1,1]){
    box(c,s*52-3,-106,6,47,'#743127');
    shape(c,[[s*52-12,-92],[s*52,-131],[s*52+12,-92]],'#ff6c22');
    oval(c,s*52,-98,6,10,light);
  }
  for(let j=0;j<3;j++)fruit(c,0,-77-j*19,7);
}
function ruinPiece(c,b) {
  const {w,id}=b;
  if(id==='pass'){
    for(const s of [-1,1]){
      totem(c,s*47,58,8);lozenge(c,s*47,-33,7,b.opened?moon:gold);
    }
    if(!b.opened)for(let j=-1;j<2;j++)crate(c,j*26,-6,25,'#bd3334');
    return;
  }
  baseShadow(c,w);
  if(id==='sun')return ruinArch(c);
  if(id==='pedestal'||id==='post'){
    totem(c,0,id==='post'?119:148,w*.35);fronds(c,-15,0,34);
  } else if(id==='orchard'||id==='palm'){
    banana(c,0,0,id==='palm'?142:115,id==='palm'?1:-1);
    fronds(c,-w*.22,0,w*.34);fronds(c,w*.27,0,37);
    if(id==='orchard')banana(c,45,-8,94,1);
    for(let i=-1;i<2;i++)fruit(c,i*19,-15,10);
  } else if(id==='cart'||id==='stash'){
    const n=id==='cart'?3:4;
    for(let j=0;j<n;j++)for(let i=0;i<n-j;i++)crate(c,(i-(n-j-1)/2)*38,-2-j*38,36,j%2?'#ce3735':'#de7130');
  } else if(id==='tier'||id==='ledge'){
    const n=id==='tier'?3:2;
    for(let j=0;j<n;j++){
      rocky(c,-w/2+6*j,-31-31*j,w-12*j,33,12,volcanic,43+j);
      moss(c,-w/2+6*j,-32-31*j,w-12*j,81+j);
    }
  } else if(id==='quay'){
    for(let i=-2;i<=2;i++)totem(c,i*41,55,16);
    rocky(c,-w/2,-70,w,22,11,volcanic,23);moss(c,-w/2,-78,w,15);
    crate(c,-59,-81,32);crate(c,-21,-81,32);fronds(c,64,-80,33);
  } else if(id==='spray'){
    totem(c,0,105,w*.41);
    box(c,-15,-78,30,73,'#27bace');box(c,-5,-78,6,71,'#a4fcfc');
    oval(c,0,-8,36,9,'#3aabc0',moon);
  } else {
    for(let i=-2;i<=2;i++){
      const x=i*36;fronds(c,x,-4,39+(i%2)*11);
      fruit(c,x,-32,15);fruit(c,x+12,-15,12);
    }
  }
}
function island(c,w,h,l) {
  floor(c,w,h,'#177755','#73b842');
  const rnd=noise(782);
  misty(c,w,h,116,['#cff84155','#0c4e458c'],171);
  for(let i=0;i<2100;i++){
    const x=rnd()*w,y=rnd()*h;
    box(c,x,y,5+rnd()*14,4,i%2?'#8fdf493a':'#07583442');
    if(i%13===0)fronds(c,x,y,9+12*rnd());
    if(i%23===0)starDisk(c,x,y-9,7,5,.5,'#ff9755');
  }
  for(const b of l.landmarks) {
    if(['surf','shore'].includes(b.id)){
      const x=b.x-b.w*.5,y=b.id==='shore'?-FOOT:b.y-b.h*.5;
      box(c,x,y,b.w,b.h+17,'#e6c584');box(c,x,y,b.w,b.h,'#0e939f');
      for(let j=0;j<b.w*.4;j++)box(c,x+rnd()*(b.w-21),y+rnd()*b.h,18,3,j%3?moon:'#34ccda');
      moss(c,x,y+b.h+8,b.w,371);
    }else if(b.id==='pit'){
      oval(c,b.x,b.y,b.w/2,b.h/2,'#452034','#83604c',7);
      oval(c,b.x,b.y,b.w*.38,b.h*.37,'#182231','#5b3640',5);
    }
  }
  borders(c,l.paths,[[21,'#255e3b'],[14,'#96c734'],[7,'#502b39'],[1,'#c27b45'],[-11,'#ebaa59']]);
  spans(c,l.paths,(g,id,len,width,angle)=>{
    for(let x=6;x<len-6;x+=8)box(g,x,(rnd()-.5)*(width-20),4,3,x%3?'#713d3044':'#fff79a55');
    if(['steps','ascent','bank','dock'].includes(id))for(let x=16;x<len-18;x+=16){
      box(g,x,6-width/2,15,width-12,'#b66b3e');box(g,x,6-width/2,4,width-12,'#f4b161');
    }
    if(['slalom','sea','rope'].includes(id))for(let x=39;x<len-28;x+=65){
      g.save();g.translate(x,0);g.rotate(-angle);fruit(g,0,0,8);g.restore();
    }
  });
  for(const [x,y,r] of [[820,760,68],[670,563,36],[1091,563,35],[1740,812,43]]){
    oval(c,x,y,r,r*.69,'#6c2f31',gold,6);starDisk(c,x,y,r*.65,10,.64,'#df7135');
    fruit(c,x,y+3,r*.35);
  }
}
function ruinMotion(c,b,t) {
  if(b.id==='tier'||b.id==='ledge'){
    const y=b.id==='tier'?-105:-73;
    for(let i=-1;i<=1;i++)crate(c,i*34,y-12*Math.abs(Math.sin(t*2.7+i)),31,i?'#c55724':'#9d2838');
  }
  if(b.id==='sun')for(const s of [-1,1])fade(c,52*s,-102,28+7*Math.sin(t*6+s),'#ffb03298');
}
function islandAir(c,d,l,t) {
  for(let i=0;i<54;i++)lozenge(c,(i*351+t*36)%d.worldW,(i*136+t*16)%d.worldH,4+i%4,i%2?'#ddf258':'#ffeeb8');
}

// A drying clearing reclaimed by the jungle. The short timber crossings
// float above a dark, boot-marked trail leading to the downed helicopter.
const tar='#121c20',field='#5a623d',khaki='#ab9e63',red='#ff4937';
function fern(c,x,y,size,seed) {
  const rand=noise(seed);
  for(let n=-2;n<=2;n++){
    c.save();c.translate(x,y);c.rotate(n*.61-.28+rand()*.45);
    const h=size*(.72+rand()*.43);
    box(c,-1,-h,2,h,'#728534');
    for(let i=1;i<7;i++){
      const v=-h*i/7,a=h*.23*Math.sin(i*.45);
      for(const s of [-1,1])blade(c,0,v,s*a,v-h*.19,h*.053,['#233c28',s<0?'#69742c':'#52692d']);
    }
    c.restore();
  }
}
function ropeCurtain(c,x,y,w,height,seed) {
  const rnd=noise(seed);
  for(let i=5;i<w;i+=8){
    const len=height*(.3+rnd()*.7),u=x+i;
    arcLine(c,u,y,u+6,y+.43*len,u-2,y+len,'#101e17',3);
    for(let j=7;j<len;j+=10)if(rnd()<.7)blade(c,u+1,y+j,u+(j%4?7:-7),y+j+11,4,[field,'#899840']);
  }
}
function bough(c,x,y,h,s) {
  c.save();c.translate(x,y);c.scale(s,1);
  shape(c,[[-37,0],[-13,-h*.58],[-26,-h],[16,-h+5],[30,-h*.52],[15,0]],'#2a231c');
  for(let j=0;j<7;j++){
    const u=j*6-23;
    shape(c,[[u-11,0],[u+8,-h*.57],[u,-h+11]],j%2?'#584433':'#443229',4);
  }
  for(const [u,v] of [[-36,-h+28],[2,-h],[32,-h+23]]) {
    oval(c,u,v,38,26,'#1a2e1a');
    oval(c,u-7,v-9,28,21,'#304822');
    for(let i=-3;i<=3;i++)blade(c,u,v,u+11*i,v-27-9*Math.cos(i),9,['#40541d','#5f702b']);
  }
  ropeCurtain(c,-62,-h+31,115,h*.65,43);
  c.restore();
}
function caseBox(c,x,y,w,h) {
  box(c,x,y,w,h,tar);
  box(c,x+3,y+3,w-6,h-6,field);
  box(c,x+3,y+3,w-6,h*.25,'#83834e');
  box(c,x+2,y+h*.37,w-4,2,tar);
  for(const a of [.16,.8]){
    box(c,x+w*a-2,y,6,h,'#292e28');
    box(c,x+w*a-1,y+h*.2,4,7,khaki);
  }
  box(c,x+w*.4,y+h*.57,w*.2,5,'#c9b97e');
}
function oilBarrel(c,x,y) {
  box(c,x-15,y-43,30,42,'#513830');
  box(c,x-11,y-42,13,39,'#9b5130');
  box(c,x-9,y-42,4,39,'#ca7144');
  oval(c,x,y-42,15,7,'#6b5440',tar,3);
  for(let i=0;i<3;i++)box(c,x-16,y-34+i*15,32,4,tar);
  oval(c,x-4,y-42,4,2,tar);
}
function canopyNet(c,x,y,w,h) {
  const rnd=noise(w+h);
  box(c,x,y,6,h,'#3e2e22');box(c,x+w-6,y,6,h,'#443424');
  for(let i=0;i<9;i++){
    const v=y+h*i/10;
    arcLine(c,x,v,x+w*.55,v+32,x+w,v,i%2?khaki:'#615c35',2);
  }
  for(let i=4;i<w;i+=12){
    const drop=Math.sin(i/w*Math.PI)*15;
    box(c,x+i,y+drop,2,h*.85,'#847448');
    for(let j=0;j<6;j++){
      const u=x+i,v=y+drop+h*j*.14;
      if(rnd()<.64)shape(c,[[u,v],[u+11,v+6],[u+7,v+13],[u-3,v+11]],j%2?'#3b4d2e':'#445330');
    }
  }
}
function downed(c) {
  bough(c,85,-12,158,1);
  c.save();c.translate(14,-66);c.rotate(-.16);
  // Tail boom split at the end, one surviving three-bladed tail rotor.
  shape(c,[[-24,-17],[-147,-37],[-170,-82],[-180,-80],[-159,-12],[-45,11]],tar);
  shape(c,[[-29,-13],[-150,-32],[-164,-65],[-153,-17],[-35,3]],'#637254');
  c.save();c.translate(-153,-33);
  for(let j=0;j<3;j++){box(c,-3,-33,6,36,'#1e2a2a');box(c,-3,-33,6,6,khaki);c.rotate(TAU/3);}
  oval(c,0,0,7,7,'#6a7160',tar);c.restore();
  shape(c,[[-51,27],[-49,49],[89,49],[105,39]],tar,7);
  for(const x of [-35,65])box(c,x,30,7,16,'#3b4844');
  oval(c,11,0,90,45,tar);
  oval(c,83,1,47,38,tar);
  box(c,-64,-36,143,72,'#394735');
  oval(c,80,2,46,32,'#414a37');
  box(c,-18,-49,84,15,'#2d392e');box(c,-11,-53,43,9,'#667055');
  box(c,11,-64,10,16,tar);
  shape(c,[[-124,-81],[21,-67],[108,-80]],'#243130',8);
  shape(c,[[-117,-84],[13,-70],[83,-81]],'#6f795b',2);
  box(c,-49,-23,76,58,'#10191c');
  box(c,-43,-18,65,41,'#282826');
  for(let j=0;j<4;j++)box(c,-37+j*14,-8,3,33,tar);
  shape(c,[[44,-29],[75,-31],[72,4],[42,4]],'#0b242a');
  shape(c,[[80,-29],[102,-26],[121,0],[78,3]],'#12262d');
  shape(c,[[84,-26],[99,-21],[116,-4],[101,-10]],'#628283');
  shape(c,[[50,-24],[66,-26],[49,-14]],'#839e8a');
  shape(c,[[80,-28],[90,-17],[87,-13],[95,-4]],'#809599',2);
  for(let i=0;i<8;i++)box(c,-43+8*i,-36,4,6,tar);
  for(let j=0;j<7;j++)box(c,45+j*8,24,3,3,'#9f9e75');
  box(c,118,9,7,6,red);
  c.restore();
  ropeCurtain(c,-103,-108,113,97,186);
  fern(c,-111,-7,68,61);fern(c,132,-7,58,224);
  caseBox(c,-77,-41,52,36);
  fern(c,23,-4,43,487);
}
function riverCabin(c,w,h) {
  const x=-w/2;
  for(let i=x+9;i<w/2;i+=30)box(c,i,-h,7,h,'#422a1b');
  for(let j=0;j<10;j++) {
    box(c,x,-h+j*7,w,7,'#332a23');box(c,x,-h+j*7,w,4,j%2?'#61452e':'#71513a');
  }
  box(c,-23,-h+26,46,43,tar);
  shape(c,[[x-9,-h+12],[x+13,-h-29],[w/2-2,-h-29],[w/2+8,-h+12]],'#5a4530');
  for(let i=x-6;i<w/2+5;i+=6)shape(c,[[i,-h+10],[i+6,-h-24]],i%4?'#a58249':'#725d3a',3);
  box(c,x-12,-h+10,w+24,6,tar);ropeCurtain(c,x,-h+11,w*.48,60,8);
}
function junglePiece(c,b) {
  const {w,id}=b;
  if(id==='pass'){
    for(const s of [-1,1]){
      const x=s*46;
      box(c,x-5,-65,11,66,'#553b25');box(c,x-3,-63,3,61,khaki);
      box(c,x-6,-61,13,11,b.opened?'#80eeac':red);
    }
    if(!b.opened)canopyNet(c,-46,-57,92,55);
    return;
  }
  baseShadow(c,w);
  if(id==='wreck')return downed(c);
  if(id==='jetty'||id==='hut'){
    riverCabin(c,w-12,id==='jetty'?103:81);
    if(id==='jetty')oilBarrel(c,-38,-5);
    fern(c,w*.36,-4,56,w);
  }else if(['screen','thicket','cover'].includes(id)){
    bough(c,0,-12,id==='cover'?76:146,w%2?1:-1);
    fern(c,-w*.31,-3,54,625);fern(c,w*.31,-6,72,111);
  }else if(id==='radar'||id==='antenna'){
    for(const s of [-1,1])shape(c,[[s*28,0],[0,-108]],'#423a31',6);
    box(c,-3,-155,6,136,'#526359');
    if(id==='radar'){
      c.save();c.translate(0,-95);c.rotate(.57);
      oval(c,0,0,54,27,'#415046',tar,5);oval(c,0,-8,48,21,'#6f7a68',khaki,3);
      for(let j=-1;j<2;j++)shape(c,[[j*39,-5],[0,-46]],tar,3);
      box(c,-6,-53,12,10,tar);c.restore();
    }else{
      for(let j=0;j<4;j++)box(c,-20,-146+j*16,40,4,khaki);
    }
    caseBox(c,-37,-41,73,39);fern(c,35,-4,36,101);
  }else if(id==='falls'){
    bough(c,-33,-8,133,-1);
    box(c,-32,-119,79,118,'#373329');
    for(let j=0;j<8;j++)box(c,-27+j*7,-116,7,108,j%3?'#3a7773':'#86baba');
    oval(c,0,-11,48,12,'#8dc1b0');
    ropeCurtain(c,-43,-117,90,54,561);
  }else if(id==='log'){
    for(let j=0;j<3;j++){
      box(c,-w*.46,-22-17*j,w*.92,20,'#3b231e');
      box(c,-w*.45,-21-17*j,w*.86,7,'#845736');
      oval(c,w*.4,-13-17*j,10,9,'#bd935e',tar);
    }
    fern(c,-31,-7,69,101);
  }else if(id==='camp'){
    canopyNet(c,-w*.4,-82,w*.8,72);
    caseBox(c,-53,-44,67,44);caseBox(c,12,-32,45,33);
    fern(c,-52,-2,31,17);
  }else if(id==='nets'){
    canopyNet(c,-w*.5,-71,w,67);fern(c,-30,-7,53,98);
  }else {
    for(let j=-2;j<3;j++)oilBarrel(c,j*29,-13-11*(j%2));fern(c,36,-4,41,23);
  }
}
function jungleFloor(c,w,h,l) {
  floor(c,w,h,'#1b281e','#334829');
  const rnd=noise(795);
  misty(c,w,h,76,['#70913641','#011819ae','#12352272'],183);
  for(let j=0;j<1270;j++){
    const x=rnd()*w,y=rnd()*h;
    oval(c,x,y,17+rnd()*24,4+rnd()*14,j%2?'#0c231753':'#60883229');
    if(j%6===0)fern(c,x,y,15+24*rnd(),131*j);
  }
  for(const b of l.landmarks){
    if(b.id==='canopy')for(let x=45;x<846;x+=68)bough(c,x,112,91,1);
    if(b.id==='bog') {
      oval(c,b.x,b.y,b.w*.5,b.h*.5,'#362f20','#1e261d',8);
      oval(c,b.x,b.y,b.w*.46,b.h*.44,'#1a413b');
      for(let j=0;j<31;j++)box(c,b.x+Math.sin(j)*78,b.y+Math.cos(j*17)*43,17,2,'#83b28864');
    }
  }
  borders(c,l.paths,[[17,'#162a20'],[11,'#645733'],[4,'#42331c'],[-3,'#826444']]);
  spans(c,l.paths,(g,id,len,width)=>{
    const bridge=['creek','snare','marsh','sweep'].includes(id);
    for(let x=4;x<len-6;x+=8){
      if(bridge){
        box(g,x,4-width/2,7,width-8,x%3?'#41392b':'#635036');
        box(g,x+1,5-width/2,2,width-10,'#b0985f');
      }else{
        oval(g,x,(rnd()-.5)*(width-25),3+5*rnd(),2+4*rnd(),x%3?'#26191731':'#c3975339');
        if(x%24===4){
          const y=(Math.floor(x/24)%2?1:-1)*8;
          oval(g,x+3,y,6,4,'#38241b89');box(g,x-7,y-3,5,7,'#38241b9a');
          for(let k=0;k<3;k++)box(g,x+k*3,y-3,1,6,'#a5885469');
        }
      }
    }
    if(bridge)for(const s of [-1,1])box(g,1,s*(width/2-8)-1,len-2,3,khaki);
  });
  for(const [x,y,r] of [[820,760,68],[487,673,39],[1488,533,37]]) {
    oval(c,x,y,r,r*.74,'#50452d','#1b281d',5);
    oval(c,x,y,r-7,(r-7)*.74,'#876744',khaki,2);
    for(const [u,v] of [[-1,-1],[1,-1],[0,1]])oval(c,x+u*r*.27,y+v*r*.19,r*.058,r*.058,'#ffb49a',red,2);
  }
}
function jungleAir(c,d,l,t) {
  for(let i=0;i<140;i++){
    const x=(i*919+t*21)%d.worldW,y=(i*111+t*322)%d.worldH;
    shape(c,[[x,y],[x+2,y+11]],'#a6d8cf62',1);
  }
  const b=l.landmarks.find(m=>m.id==='bog');
  if(b)for(let i=0;i<6;i++)oval(c,b.x+64*Math.sin(i*3),b.y+49*Math.cos(i*13),3+(t*11+i*23)%17,4,null,'#7cafa65f',1);
}
function jungleMotion(c,b,t) {
  if(b.id==='radar'||b.id==='antenna'){
    const glow=Math.cos(t*2.7)>0;
    box(c,-4,-157,8,7,glow?red:'#8f3a24');
    if(glow)fade(c,0,-150,22,'#ff4937c6');
  }
  if(b.id==='wreck'){
    const x=47+Math.sin(t*.72)*55,y=-65+Math.cos(t*1.72)*17;
    for(const [u,v] of [[-6,-5],[6,-5],[0,6]]) {
      fade(c,x+u,y+v,9,'#ff331ec9');box(c,x+u-1,y+v-1,3,3,'#fff0ab');
    }
  }
}

// Nocturnal alluvial forest. A lattice of living buttresses shelters the
// blue spring. Warm, suspended shelters are strung between the root tips.
const violet='#c08bfe',electric='#6af4ec',deep='#0e133b',iris='#fd9bd9';
function filament(c,x,y,u,v,len,seed) {
  const rnd=noise(seed);
  for(let px=x;px<u;px+=5){
    const py=y+(px-x)/(u-x)*(v-y);
    const h=(.3+.7*rnd())*len,tint=rnd()>.5?violet:iris;
    arcLine(c,px,py,px+4,py+h*.35,px-2,py+h,'#ae66e9b9',1);
    for(let i=8;i<h;i+=6)if(rnd()>.46)box(c,px,py+i,2,2,tint);
    oval(c,px-2,py+h,2,3,tint);box(c,px-3,py+h-1,2,2,moon);
  }
}
function fan(c,x,y,size,seed) {
  const rnd=noise(seed);
  fade(c,x,y-size*.4,size,'#245ed478');
  for(let j=-7;j<=7;j++){
    const a=j*.19,h=size*(.78+.22*rnd());
    const u=x+h*Math.sin(a),v=y-h*Math.cos(a);
    blade(c,x,y,u,v,h*.14,j%2?['#1b316e','#315d99']:['#036789','#0eabae']);
    shape(c,[[x,y],[u,v]],'#76edffac',2);
    for(let i=.45;i<1;i+=.17)oval(c,x+(u-x)*i,y+(v-y)*i,1,1,moon);
    oval(c,u,v,3,2,j%2?violet:electric);
  }
}
function penumbra(c,x,y,r) {
  oval(c,x,y,r,r*.44,deep);
  for(let j=0;j<4;j++)oval(c,x,y-j*4,r*(1-.11*j),r*.36,['#184975','#236a89','#176da0','#299eff'][j]);
  oval(c,x-4,y-15,r*.65,r*.24,'#45e5f7',moon);
  oval(c,x-9,y-14,r*.22,r*.14,'#dcfff5');
}
function luminousBell(c,x,y,h,s) {
  const u=x+s*h*.24,v=y-h;
  arcLine(c,x,y,x-s*h*.4,y-h*.7,u,v,deep,13);
  arcLine(c,x,y,x-s*h*.4,y-h*.7,u,v,'#1891ba',7);
  arcLine(c,x-2,y,x-s*h*.4-2,y-h*.7,u-2,v,electric,2);
  fade(c,u,v,h*.47,'#5871f6b3');
  filament(c,u-17,v+12,u+16,v+15,h*.37,h);
  penumbra(c,u,v,h*.27);
}
function cocoon(c,x,y,size) {
  oval(c,x,y,size*.53,size,'#523c5d','#162f56',4);
  for(let j=-3;j<=3;j++)arcLine(c,x,y-size,x+j*size*.34,y+10,x,y+size,'#bd8865',2);
  for(let j=-2;j<3;j++)oval(c,x,y+j*size*.26,size*.45,size*.12,null,'#8f5d6e',2);
  oval(c,x,y+6,size*.21,size*.39,'#492543',gold,2);
  oval(c,x,y+5,size*.13,size*.31,'#ffb457');
  fade(c,x,y+2,size*.83,'#ff913371');
}
function livingRoot(c,x,y,u,v,a,b,r) {
  for(const [k,col] of [[1,'#111531'],[.82,'#353568'],[.58,'#414979'],[.23,'#316d94'],[.063,'#5de4f4']])
    arcLine(c,x,y,u,v,a,b,col,Math.max(1.6,r*k));
}
function rootVault(c,w) {
  const rnd=noise(364);
  fade(c,0,-103,182,'#074f91ee');
  for(let j=-4;j<=4;j++){
    const x=j*22;
    livingRoot(c,x,-38,x*1.6,-135,x*.82,-213,36);
  }
  for(const s of [-1,1]) {
    livingRoot(c,s*42,-220,-s*16,-112,s*68,-72,55);
    livingRoot(c,-s*47,-232,s*15,-115,s*151,-11,48);
    for(let j=0;j<5;j++) {
      const px=37+29*j;
      livingRoot(c,s*(11+j*11),-143,s*(80+j*17),-102,s*px,-8-j%2*4,33-j*2);
    }
    arcLine(c,s*165,-140,s*84,-184,s*52,-157,'#217890',9);
    cocoon(c,s*119,-91,30);
    fan(c,s*138,-7,57,51+s);
  }
  oval(c,0,-68,37,67,'#121537','#39518b',6);
  oval(c,0,-39,19,45,'#213d87','#359fae',3);
  fade(c,0,-44,74,'#65e5fd8a');
  for(let j=-2;j<=2;j++) {
    const x=j*9;
    box(c,x,-80,5,69,j%2?'#5ad2fb':'#aeebfe');
    oval(c,x,-8,17,5,moon);
  }
  penumbra(c,0,-3,w*.14);
  for(let j=0;j<73;j++){
    const x=rnd()*w-w*.5,y=-166-rnd()*48+Math.abs(x)*.27;
    oval(c,x,y,19,12,'#143061');
    oval(c,x-3,y-5,16,10,j%2?'#1856a7':'#206892');
    for(let i=0;i<7;i++)box(c,x-15+rnd()*27,y-6-rnd()*9,5,2,j%2?'#569fff':'#46d8d1');
  }
  for(let i=-2;i<=2;i++)filament(c,i*69-31,-154+Math.abs(i)*16,i*69+31,-148+Math.abs(i)*16,66,i*741);
}
function floatingGarden(c,w) {
  const rnd=noise(w);
  for(let i=-4;i<=4;i++){
    const x=i*w*.091,h=71+rnd()*42-Math.abs(i)*13;
    shape(c,[[x-21,-128],[x,-128+h],[x+21,-130]],'#1b2554');
    shape(c,[[x-15,-128],[x,-128+h-7],[x+4,-131]],'#404686');
    if(i%2===0)filament(c,x-7,-114,x+10,-123,h+18,i+7);
  }
  oval(c,0,-128,w*.48,22,'#1c5e85');
  for(let j=-2;j<=2;j++)fan(c,j*w*.146,-122,j%2?38:54,194+j);
  fade(c,0,-27,w*.4,'#586ec346');
  oval(c,0,-6,w*.34,5,null,'#4db9fc',2);
}
function pandoraPiece(c,b) {
  const {w,id}=b;
  if(id==='pass'){
    for(const s of [-1,1]){
      luminousBell(c,s*44,-3,56,s);
      if(!b.opened)livingRoot(c,s*41,-2,0,-91,-s*41,-7,11);
    }
    if(!b.opened){filament(c,-23,-39,23,-39,31,78);sunburst(c,0,-40,9,moon);}
    return;
  }
  baseShadow(c,w);
  if(id==='home')rootVault(c,w);
  else if(id==='spire')floatingGarden(c,w);
  else if(id==='west'||id==='east'||id==='flute'){
    const s=id==='west'?-1:1;
    luminousBell(c,-s*6,0,124,s);luminousBell(c,-s*11,0,83,-s);fan(c,0,0,36,348);
  } else if(id==='fans'||id==='hollow'){
    fan(c,0,0,w*.51,w);fan(c,-w*.31,-2,47,37);
    for(let j=0;j<3;j++) {
      const x=w*.16+j*18,h=30+j*21;
      luminousBell(c,x,0,h,j%2?-1:1);
    }
  } else if(id==='bells'||id==='moon'){
    for(let j=-1;j<2;j++)luminousBell(c,j*w*.23,-4,j?92:147,j%2?-1:1);
    fan(c,0,-2,42,w);
  } else if(id==='weave'||id==='nest'){
    const h=id==='nest'?108:143;
    for(const s of [-1,1]){
      livingRoot(c,s*w*.42,-8,s*w*.35,-h,0,-h,21);
      fan(c,s*w*.35,0,31,s*61);
    }
    cocoon(c,0,-h*.55,h*.4);
    filament(c,-41,-h+6,30,-h,38,151);
  } else if(id==='roots'){
    for(let j=0;j<4;j++)livingRoot(c,-w*.41+j*5,-3,4,-202+26*j,w*.41-j*8,-3,21);
    fan(c,30,-3,56,28);
  } else {
    penumbra(c,0,-12,w*.37);
    for(let j=-2;j<=2;j++){
      const x=j*35,y=-68-13*Math.cos(j*2.7);
      arcLine(c,0,-20,x,-33,x,y,'#7292d2',3);
      for(let k=0;k<6;k++){
        const a=k*TAU/6;
        oval(c,x+9*Math.sin(a),y+9*Math.cos(a),8,8,'#94dae9');
      }
      oval(c,x,y,8,8,moon);fade(c,x,y,26,'#89f5fe88');
    }
  }
}
function pandoraFloor(c,w,h,l) {
  floor(c,w,h,'#091235','#131938');
  const rnd=noise(7183);
  misty(c,w,h,724,['#2276be55','#6734b652','#03594f77'],161);
  for(let j=0;j<1700;j++){
    const x=rnd()*w,y=rnd()*h;
    oval(c,x,y,8+rnd()*24,4+rnd()*11,'#08132f46');
    if(j%17===0)fan(c,x,y,15+15*rnd(),j);
    for(let i=0;i<3;i++)box(c,x+rnd()*44,y+rnd()*31,2,2,i%2?'#77dcf3a5':'#e26fde87');
  }
  for(const b of l.landmarks){
    if(b.id==='mist')for(let j=0;j<18;j++)filament(c,704+j*44,-FOOT,750+j*44,-FOOT,95,71*j);
    if(b.id==='glow'){
      oval(c,b.x,b.y,b.w*.46,b.h*.46,'#147ba3','#6fe1ee',4);
      for(let i=0;i<15;i++)oval(c,b.x+Math.sin(i)*68,b.y+Math.cos(i*13)*37,14,4,null,moon);
    }
  }
  borders(c,l.paths,[[18,'#0c1027'],[12,'#334177'],[8,'#31a3ac'],[4,'#2c244c'],[-4,'#4a3e73'],[-20,'#63538b']]);
  spans(c,l.paths,(g,id,len,width)=>{
    for(let i=4;i<len-5;i+=8){
      const y=(rnd()-.5)*(width-18);
      oval(g,i,y,5,2,i%3?'#3c326b7b':'#75e7f288');
      if(i%24===4)for(const s of [-1,1])lozenge(g,i,s*(width/2-6),4,s===1?violet:electric);
    }
  });
  for(const [x,y,r] of [[820,760,71],[649,577,45],[1489,744,44],[485,765,34]]){
    oval(c,x,y,r,r*.67,'#151946',electric,3);
    for(let j=0;j<11;j++){
      const a=j*TAU/11;
      blade(c,x,y,x+Math.cos(a)*r*.9,y+Math.sin(a)*r*.56,r*.15,j%2?['#723fb3',violet]:['#267aa8',electric]);
    }
    oval(c,x,y,r*.28,r*.18,moon,'#6756bc',5);
  }
}
function pandoraAir(c,d,l,t) {
  for(let j=0;j<97;j++) {
    const x=(j*733+t*15)%d.worldW,y=(j*172+t*11)%d.worldH;
    if(j%9===0)fade(c,x,y,24,'#77ccee72');
    oval(c,x,y,2,2,moon);
  }
}
function pandoraMotion(c,b,t) {
  if(b.id==='home'||b.id==='spire'){
    for(let i=0;i<13;i++){
      const x=Math.sin(9*i+t*.7)*b.w*.44,y=-102-49*Math.sin(i+t);
      sunburst(c,x,y,5+Math.cos(i+t*2)*3,moon);
    }
  } else if(b.id==='seeds'||b.id==='bells')fade(c,0,-74,44+10*Math.cos(t*2),'#f8caff66');
}

// A soft forest of gramophone blooms and coiled fern tips. An ochre
// ribbon weaves between the high buds and the stepping leaves below.
const plum='#442354',pink='#fb5899',pale='#fff2ca',pear='#d8ea53',pine='#195546';
function spiralLine(c,x,y,r,s,tint,weight) {
  const arr=[];
  for(let i=0;i<42;i++){
    const a=TAU*1.65*i/42;
    arr.push([x+s*Math.sin(a)*r*(1-i/43),y-Math.cos(a)*r*(1-i/43)]);
  }
  shape(c,arr,tint,weight);
}
function pad(c,x,y,r) {
  oval(c,x,y+3,r,r*.27,plum);
  oval(c,x,y-1,r-2,r*.23,'#359f60');
  oval(c,x,y-r*.066,r*.91,r*.155,'#9bdb47');
  oval(c,x-r*.19,y-r*.111,r*.56,r*.063,'#daf35b');
  for(let i=-2;i<=2;i++)shape(c,[[x,y],[x+i*r*.3,y-r*.17]],'#6c9e39',2);
}
function curled(c,x,y,h,s,tint) {
  const u=x+s*h*.24,v=y-h,r=h*.25;
  arcLine(c,x,y,x-s*h*.49,y-h,u,v,plum,13);
  arcLine(c,x,y,x-s*h*.49,y-h,u,v,tint,7);
  spiralLine(c,u,v+r,r,s,plum,13);
  spiralLine(c,u,v+r,r,s,tint,7);
  oval(c,u,v+r,6,6,pale);
}
function petal(c,x,y,r,angle,col) {
  c.save();c.translate(x,y);c.rotate(angle);
  const a=r*.34;
  c.beginPath();c.moveTo(0,0);
  c.bezierCurveTo(-a*.4,-r*.51,-a*1.71,-r*.69,-a*.59,-r*.97);
  c.bezierCurveTo(a*.48,-r*1.25,a*1.7,-r*.75,.39*a,-r*.44);
  c.quadraticCurveTo(0,-r*.24,0,0);
  c.fillStyle=col;c.fill();c.strokeStyle=plum;c.lineWidth=3;c.stroke();
  arcLine(c,0,-r*.14,-a,-r*.77,0,-r*.9,'#ffbca8',3);
  oval(c,a*.31,-r*.86,a*.21,a*.13,pale);
  c.restore();
}
function floret(c,x,y,r) {
  for(let j=0;j<7;j++)petal(c,x,y,r,TAU*j/7,j%2?'#e83a76':pink);
  oval(c,x,y,r*.54,r*.52,'#f59b28',plum,4);
  oval(c,x-4,y-5,r*.41,r*.43,'#ffe552');
  spiralLine(c,x,y,r*.36,1,'#ce5c30',4);
  oval(c,x-r*.19,y-r*.4,r*.12,r*.087,pale);
}
function bloomPipe(c,x,y,h,s) {
  c.save();c.translate(x,y);c.scale(s*h/118,h/118);
  for(const [color,r] of [[plum,23],['#4ba944',16],['#bde54c',7]])arcLine(c,0,0,-48,-48,8,-85,color,r);
  c.translate(13,-73);c.rotate(.52);
  shape(c,[[-8,10],[-33,-44],[34,-44],[9,9]],plum);
  shape(c,[[-4,8],[-29,-42],[30,-42],[6,9]],pink);
  shape(c,[[-5,0],[-21,-42],[-12,-42]],'#ffba8d');
  oval(c,0,-44,43,23,'#ff93b9',plum,4);
  oval(c,1,-45,35,16,'#a22167','#ffe2a8',4);
  oval(c,5,-45,19,10,plum);
  for(let j=-1;j<2;j++){
    const u=j*13,v=-79+j*j*8;
    arcLine(c,4,-43,0,-62,u,v,'#ffd055',3);
    oval(c,u,v,6,6,'#ffe798',plum,2);
  }
  c.restore();
}
function spotted(c,x,h,r,tint) {
  const hatY=-h+r*.18;
  shape(c,[[x-r*.36,0],[x-r*.15,hatY],[x+r*.23,hatY],[x+r*.32,0]],plum);
  shape(c,[[x-r*.27,0],[x-r*.12,hatY],[x+r*.14,hatY],[x+r*.15,0]],'#fad99b');
  oval(c,x,hatY,r,r*.49,tint,plum,4);
  oval(c,x,hatY+7,r,r*.19,'#cd6478',plum,3);
  for(let j=-3;j<4;j++)oval(c,x+j*r*.23,hatY-r*(j%2?.2:.31),r*.084,r*.054,pale);
}
function bubble(c,x,y,r) {
  oval(c,x,y,r,r,'#b1fdff54','#c5f8ff',2);oval(c,x-r*.4,y-r*.4,r*.22,r*.16,pale);
}
function dreamPiece(c,b) {
  const {w,id}=b;
  if(id==='pass'){
    for(const s of [-1,1]){
      spotted(c,s*52,46,16,b.opened?'#44e8e9':pink);
      if(!b.opened)curled(c,s*28,-6,57,-s,pear);
    }
    if(!b.opened)floret(c,0,-26,20);
    return;
  }
  baseShadow(c,w);
  if(id==='bud'){
    const stems=[[-59,7,-158,-136,-105,-105],[17,-3,58,-62,0,-132],[52,0,166,-66,109,-82]];
    for(const p of stems)for(const [color,k] of [[plum,28],[pine,21],['#83c646',12],[pear,4]])arcLine(c,...p,color,k);
    for(const s of [-1,1]){
      curled(c,s*118,0,97,s,'#6ada6e');
      floret(c,s*105,s===1?-82:-105,s===1?41:49);
      pad(c,s*102,-7,68);
    }
    pad(c,0,-4,105);
    floret(c,0,-131,64);
    for(let i=-1;i<=1;i++)spotted(c,i*27,28+(i%2?7:0),16,i?pink:gold);
  } else if(id==='harp'){
    arcLine(c,-27,-134,-3,-98,32,-125,plum,9);
    for(let i=-2;i<=2;i++){
      const x=i*12;
      box(c,x,-109-i*i*3,3,95+i*i*3,gold);
      oval(c,x,-49-12*i,6,6,i%2?pink:pale);
    }
    for(const s of [-1,1])curled(c,s*24,0,139,s,pear);
    pad(c,0,0,w*.5);
  } else if(id==='trumpet'||id==='twin'||id==='waterbell'){
    for(const s of [-1,1])bloomPipe(c,s*w*.19,-3,s<0?107:83,s);
    if(id==='trumpet')bloomPipe(c,-5,-5,154,1);
    pad(c,0,0,w*.46);
    if(id==='waterbell')for(let j=0;j<3;j++)bubble(c,12+j*20,-79-j*21,8+j*4);
  } else if(id==='hill'){
    for(const j of [0,1,2]){
      const r=94-j*19,y=-41-j*32;
      oval(c,0,y+11,r-5,28,'#774670',plum,4);
      pad(c,0,y,r);
    }
    curled(c,0,-110,74,1,pink);
  } else if(id==='pad'||id==='stalk'||id==='bow'){
    for(const s of [-1,1])curled(c,s*18,-1,s===1?91:123,s,s===1?pink:pear);
    pad(c,0,-4,w*.54);
  } else {
    spotted(c,0,id==='bell'?143:96,w*.31,pink);
    for(const s of [-1,1])spotted(c,w*.32*s,59,w*.191,s===1?'#52c3df':'#ac81fa');
    pad(c,0,-1,w*.44);
  }
}
function dreamFloor(c,w,h,l) {
  floor(c,w,h,'#13505c','#21866c');
  const rnd=noise(1753);
  misty(c,w,h,733,['#93e93655','#40359a9d','#76da6485'],190);
  for(let i=0;i<2173;i++){
    const x=rnd()*w,y=rnd()*h;
    oval(c,x,y,8+rnd()*18,3+rnd()*7,i%2?'#123e4963':'#e4ff481b');
    if(i%13===0)spiralLine(c,x,y,9+12*rnd(),i%2?1:-1,'#b7ea7d7a',3);
    if(i%17===0)starDisk(c,x,y,6,5,.44,'#ffd0dd');
  }
  for(const b of l.landmarks) {
    if(b.id==='pool'||b.id==='drops'){
      oval(c,b.x,b.y,b.w*.51,b.h*.48,'#267dc4','#18456a',5);
      oval(c,b.x,b.y,b.w*.46,b.h*.39,'#50cbe5','#a4fcfa',3);
      pad(c,b.x+18,b.y-6,b.w*.23);
    }
    if(b.id==='sky'){
      c.save();c.translate(0,96);pad(c,154,0,145);
      for(let j=0;j<8;j++)spotted(c,31+j*35,41+round(rnd()*45),32,j%2?pink:'#b39af8');
      c.restore();
    }
  }
  borders(c,l.paths,[[19,pine],[12,'#65bd40'],[5,pear],[-1,'#94475e'],[-9,'#db8762'],[-21,'#efb476']]);
  spans(c,l.paths,(g,id,len,width)=>{
    for(let x=6;x<len-6;x+=8)oval(g,x,(rnd()-.5)*(width-26),4+rnd()*3,2,x%3?'#fff5b74c':'#a1444455');
    if(['pink','tune','dewfall','song'].includes(id))for(let x=33;x<len-16;x+=45){
      starDisk(g,x,0,9,6,.45,plum);starDisk(g,x,0,7,6,.56,pale);
    }
  });
  for(const [x,y,r] of [[820,760,59],[417,725,36],[1497,578,41],[1002,654,36]]){
    c.save();c.translate(x,y);c.scale(1,.74);floret(c,0,0,r);c.restore();
  }
}
function dreamMotion(c,b,t) {
  if(['trumpet','waterbell','twin'].includes(b.id))for(let j=0;j<4;j++){
    const p=(j*31+t*26)%97;
    bubble(c,b.w*.36+12*Math.sin(j+t*.7),-124-p,4+p*.063);
  }
  if(b.id==='bud')for(let i=0;i<4;i++){
    const a=i*TAU*.25+t*.5;
    sunburst(c,81*Math.cos(a),-109+68*Math.sin(a),6,pale);
  }
}
function dreamAir(c,d,l,t) {
  for(let i=0;i<46;i++){
    const x=(i*418+t*18)%d.worldW,y=(i*289+t*27)%d.worldH;
    oval(c,x+Math.sin(t+i)*17,y,3+i%4,3,i%2?'#f68db6':'#edff89');
  }
  for(const b of l.landmarks)if(['drops','pool'].includes(b.id)){
    for(let j=0;j<4;j++){
      const p=(j*21+t*17)%64;
      bubble(c,b.x+Math.cos(j*11+t)*61,b.y+30-p,5+p*.12);
    }
  }
}

// Sun terraces cut out of red sandstone. Copper vanes echo the facets of
// the dark metal spire and turn independently of the masonry below.
const sunstone=['#602c2b','#bf613b','#c66a3d','#cb7342','#b75d3e'];
const bronze='#b86d29',sunlight='#fce294',wine='#832d40',azure='#44bdca',metal='#232c3d';
function parapet(c,x,y,w) {
  bands(c,x-4,y,w+8,[[4,sunlight],[3,'#eb9950'],[10,wine],[4,'#ed9841'],[3,'#62273a']]);
  for(let i=7;i<w;i+=14)lozenge(c,x+i,y+12,6,i%3?gold:light);
}
function pennant(c,x,y,h,s) {
  const edge=[[x-10,y],[x+10,y],[x+10,y+h-14],[x,y+h],[x-10,y+h-14]];
  shape(c,edge,s>0?'#80293a':'#25808a');
  shape(c,[...edge,edge[0]],'#f6b454',2);
  box(c,x-2,y+5,4,h-26,'#e1ac59');
  lozenge(c,x,y+h*.54,9,light);lozenge(c,x,y+h*.54,5,wine);
}
function carja(c,x,h,r) {
  c.save();c.translate(x,0);
  rocky(c,-r,-h,2*r,h,11,sunstone,h+x);
  box(c,-r,-h,r*.3,h,'#faab5688');box(c,r*.3,-h,r*.7,h,'#60213266');
  box(c,-r+4,-h,3,h,'#ffd57b');
  parapet(c,-r,-h-9,2*r);
  bands(c,-r-3,-18,2*r+6,[[3,'#f9b250'],[5,'#824536'],[12,'#703734']]);
  if(r>14)pennant(c,0,-h+23,h-47,x>0?1:-1);
  c.restore();
}
function sunDisc(c,x,y,r) {
  starDisk(c,x,y,r,16,.68,'#762d29');
  starDisk(c,x,y,r*.92,16,.71,gold);
  oval(c,x,y,r*.58,r*.58,'#6f3731',light,3);
  oval(c,x,y,r*.39,r*.39,bronze,gold,2);
  lozenge(c,x,y,r*.34,light);
}
function span(c,x,h,r) {
  c.save();c.translate(x,-h);
  c.beginPath();c.arc(0,0,r,Math.PI,TAU);c.strokeStyle='#8e4430';c.lineWidth=16;c.stroke();
  c.lineTo(r,h);c.lineTo(-r,h);c.closePath();c.fillStyle='#552429b3';c.fill();
  for(let i=0;i<11;i++){
    const a=TAU/22;
    c.save();c.rotate(-Math.PI/2+a*(i+.5));const k=(r+9)*.13;
    shape(c,[[-k,-r-9],[k,-r-9],[k*.6,-r+6],[-k*.6,-r+6]],i%2?'#f7b264':'#d78344');
    c.restore();
  }
  c.restore();
}
function meridianSpire(c) {
  for(let i=0;i<4;i++){
    const w=308-i*39;
    rocky(c,-w/2,-18-14*i,w,19,10,sunstone,76+i);
    box(c,-w/2,-18-14*i,w,4,'#f69746');
  }
  for(const s of [-1,1]){
    c.save();c.scale(s,1);
    carja(c,125,108,23);
    shape(c,[[26,-52],[104,-56],[52,-102],[32,-148]],metal);
    shape(c,[[57,-63],[97,-61],[53,-96]],'#455060');
    for(let i=0;i<4;i++)shape(c,[[79-i*9,-53],[50-i*7,-100-i*15]],'#9c763e',3);
    shape(c,[[13,-180],[52,-217],[44,-170],[18,-122]],'#273144');
    shape(c,[[24,-178],[45,-207],[39,-166],[24,-149]],'#475168');
    box(c,89,-157,4,91,'#572a31');
    pennant(c,91,-153,65,s);
    c.restore();
  }
  const silhouette=[[-46,-61],[-18,-179],[-19,-217],[-6,-260],[0,-302],[7,-259],[19,-217],[21,-173],[45,-61]];
  shape(c,silhouette,'#141c2b');
  shape(c,[[-41,-62],[-11,-172],[-11,-216],[0,-273],[3,-102]],'#465465');
  shape(c,[[8,-89],[7,-226],[16,-206],[18,-156],[27,-87]],'#2f394f');
  for(const s of [-1,1]){
    shape(c,[[s*31,-67],[s*7,-171],[s*6,-216]],'#dda654',3);
    shape(c,[[s*13,-169],[s*12,-210],[s*2,-263]],'#75c2cf',2);
  }
  for(let i=0;i<9;i++)lozenge(c,0,-232+i*11,4,'#86e0e6');
  sunDisc(c,0,-105,58);
  parapet(c,-74,-61,148);
  for(let i=0;i<8;i++){
    box(c,-24-i*4,-38+i*5,48+i*8,5,'#653833');
    box(c,-24-i*4,-38+i*5,48+i*8,2,'#daa564');
  }
}
function liftHouse(c,w,id) {
  const h=id==='gondola'?167:118;
  for(const s of [-1,1]){
    const x=s*(w/2-9);
    box(c,x-6,-h,12,h,metal);
    box(c,x-4,-h,4,h,bronze);
    shape(c,[[x,-68],[0,-h+18]],metal,6);
    box(c,s*17-2,-h,4,h-5,'#65432e');
    oval(c,x,-h+8,13,13,metal,gold,4);
  }
  bands(c,-w/2,-h+4,w,[[4,metal],[7,bronze],[4,metal]]);
  rocky(c,-w/2,-23,w,24,12,sunstone,81);
}
function meridianPiece(c,b) {
  const {w,id}=b;
  if(id==='pass'){
    for(const s of [-1,1]){
      carja(c,s*47,71,10);lozenge(c,s*47,-43,10,b.opened?moon:gold);
    }
    if(!b.opened){
      for(let j=-3;j<=3;j++) {
        const x=j*10;
        box(c,x-4,-57,8,56,metal);box(c,x-4,-57,3,56,bronze);
      }
      sunDisc(c,0,-28,28);
    }
    return;
  }
  baseShadow(c,w);
  if(id==='needle')return meridianSpire(c);
  if(id==='gondola'||id==='gear')return liftHouse(c,w,id);
  if(id==='arcade'||id==='bridge') {
    const h=id==='arcade'?84:49,unit=w/3;
    for(let i=-1;i<=1;i++)span(c,unit*i,h,unit*.5);
    for(let i=-1.5;i<2;i++)carja(c,(unit-9)*i,h+4,11);
    rocky(c,-w*.5,-h-56,w,24,12,sunstone,b.x);
    parapet(c,-w*.5,-h-65,w);
    if(id==='arcade')for(let j=-2;j<3;j++)pennant(c,j*41,-h-35,40,j);
  } else if(id==='lens'){
    carja(c,0,97,32);
    oval(c,0,-127,58,58,metal,bronze,6);
    oval(c,0,-127,51,51,'#202e48',light,3);
    for(let j=0;j<20;j++){
      const a=j*TAU/20;
      lozenge(c,44*Math.cos(a),-127+44*Math.sin(a),6,azure);
    }
  } else if(id==='wing'||id==='lock'){
    carja(c,0,id==='wing'?167:127,w*.34);
    const y=id==='wing'?-187:-147;
    for(const s of [-1,1]){
      shape(c,[[0,y],[s*w*.49,y+5],[s*w*.29,y-23]],wine);
      shape(c,[[0,y-1],[s*w*.49,y+5],[0,y+11]],gold);
    }
    sunDisc(c,0,y-3,23);
  } else if(id==='cistern'){
    for(let j=0;j<3;j++)oval(c,0,-11-j*9,w*.5,18,j%2?'#ad5339':'#da7541','#763131',2);
    oval(c,0,-29,w*.42,14,azure,sunlight,4);
    carja(c,0,97,22);
    for(const s of [-1,1])arcLine(c,s*19,-81,s*64,-64,s*73,-30,moon,4);
  } else if(id==='fig'){
    for(let i=-2;i<=2;i++){
      const x=i*33;
      box(c,x-4,-49,8,49,wine);
      for(let k=0;k<8;k++){
        const a=k*2.35;
        oval(c,x+Math.sin(a)*16,-44-8*(k%3)+31*Math.cos(a),11,18,k%2?'#4c6330':'#838936');
        oval(c,x+Math.sin(a)*16,-49-8*(k%3)+31*Math.cos(a),4,7,'#eb9043');
      }
    }
  } else {
    const color=id==='drum'?wine:'#287774';
    rocky(c,-w*.42,-49,w*.84,48,11,sunstone,w);
    for(const s of [-1,1])carja(c,s*w*.38,82,12);
    shape(c,[[-w*.53,-74],[0,-148],[w*.53,-74]],color);
    for(let i=-3;i<=3;i++)shape(c,[[0,-146],[i*w*.17,-74]],'#f1b753',3);
    for(let i=-3;i<=3;i++)pennant(c,i*w*.15,-76,39,i%2);
    sunDisc(c,0,-147,17);
  }
}
function heightFloor(c,w,h,l) {
  floor(c,w,h,'#86412e','#bb6e42');
  const rnd=noise(134);
  misty(c,w,h,4,['#efb64164','#a234397a','#59233063'],170);
  for(let i=0;i<890;i++){
    const x=rnd()*w,y=rnd()*h;
    for(let j=0;j<4;j++)box(c,x+j*12,y-j*4,24+rnd()*21,3,i%2?'#eca76836':'#41262f39');
    if(i%18===0)fronds(c,x,y,15,['#475a28','#a7963e']);
  }
  for(const b of l.landmarks){
    if(b.id==='mesa'){
      for(let x=184;x<1860;x+=36){
        const y=-18+rnd()*38,a=26+rnd()*38;
        box(c,x,y,a,87-y,'#6c2f35');box(c,x,y,a*.47,81-y,'#ab5034');box(c,x,y,a,7,'#e19248');
      }
    } else if(b.id==='salt'){
      for(let i=0;i<4;i++)oval(c,b.x,b.y,b.w*(.5-i*.06),b.h*(.5-i*.075),i%2?'#c27954':'#f3d09e');
    } else if(b.id!=='pass')rocky(c,b.x-b.w*.5,b.y-b.h*.5,b.w,b.h,16,sunstone,b.x);
  }
  borders(c,l.paths,[[17,'#572735'],[11,'#e99848'],[7,'#943d2c'],[1,'#edc274'],[-12,'#c38a56']]);
  spans(c,l.paths,(g,id,len,width)=>{
    for(let j=12;j<len-12;j+=15){
      const step=['court','lift','port','rim'].includes(id);
      box(g,j,5-width/2,step?4:2,width-10,'#773d2c99');
      box(g,j+4,5-width/2,step?3:2,width-10,'#ffe69299');
      if(!step)box(g,j,(rnd()-.5)*8,15,2,'#69343055');
      if(j%45===12)for(const s of [-1,1])lozenge(g,j+5,(width/2-7)*s,6,wine);
    }
  });
  for(const [x,y,r] of [[820,760,69],[351,793,47],[1061,552,39],[1488,813,37]]){
    c.save();c.translate(x,y);c.scale(1,.74);
    oval(c,0,0,r+6,r+6,wine,gold,4);sunDisc(c,0,0,r);c.restore();
  }
}
function heightMotion(c,b,t) {
  if(b.id==='lens'||b.id==='gear'){
    const r=b.id==='lens'?39:31;
    c.save();c.translate(0,b.id==='lens'?-127:-63);c.rotate(.36*t);
    for(let i=0;i<8;i++){
      shape(c,[[0,0],[-8,-r],[6,-r*.87]],i%2?gold:azure);
      c.rotate(TAU/8);
    }
    sunDisc(c,0,0,12);c.restore();
  }
  if(b.id==='gondola'){
    const y=-75+33*Math.cos(t*.91);
    bands(c,-33,y-19,66,[[4,metal],[9,bronze],[3,light],[16,wine],[5,metal]]);
    for(let j=-2;j<=2;j++)box(c,j*13,y-17,4,33,gold);
  }
  if(b.id==='needle')fade(c,0,-102,50+8*Math.sin(t*2),'#ffa4315e');
}
function heightAir(c,d,l,t) {
  for(let j=0;j<60;j++){
    const x=(j*337+t*64)%d.worldW,y=(j*251+t*9)%d.worldH;
    box(c,x,y,7+j%7,2,'#ffd888af');
  }
}

// A ring of crooked country cottages, staves, smoke and laden tables.
// The common house has a deep thatched mane and two swept, carved finials.
const bark='#683d29',oak='#9c5931',wheat='#f3bd49',ivory='#fff4c4',blue='#25758a';
const granite=['#4b3b38','#978e73','#807d6b','#a9a080','#b4aa84'];
function stave(c,x,y,h,n) {
  shape(c,[[x-n,y],[x-n,y-h+16],[x,y-h],[x+n,y-h+16],[x+n,y]],'#47281f');
  box(c,x-n+2,y-h+16,n*2-4,h-16,oak);
  box(c,x-n+3,y-h+16,4,h-16,'#d58a48');
  shape(c,[[x-n+1,y-h+16],[x,y-h+3],[x+n-1,y-h+16]],'#efbb77');
  box(c,x+n-5,y-h+41,2,23,bark);
  oval(c,x+2,y-h+29,2,4,bark);
}
function wall(c,w,h,seed) {
  const rand=noise(seed);
  for(let i=8;i<w-3;i+=18)stave(c,i-w/2,0,h+rand()*19,10);
  for(let j=0;j<2;j++) {
    bands(c,-w*.5,-25-j*38,w,[[3,'#e1a564'],[6,bark],[4,'#402423']]);
    for(let i=9;i<w;i+=18)box(c,i-w*.5,-21-j*38,4,4,'#aa9480');
  }
}
function straw(c,x,y,w,h,seed) {
  const rnd=noise(seed);
  shape(c,[[x-w*.54,y],[x-w*.14,y-h],[x+w*.15,y-h],[x+w*.55,y]],bark);
  for(let j=0;j<4;j++){
    const d=w*(.16+.1*j),v=y-h+j*h*.23;
    for(let u=-d;u<d;u+=4){
      const size=.28*h+rnd()*8;
      const end=x+u+u/d*w*.091;
      shape(c,[[x+u,v],[end,v+size]],'#683726',9);
      shape(c,[[x+u,v],[end,v+size-4]],['#d18324','#bd661d','#d89627'][Math.floor(rnd()*3)],7);
      shape(c,[[x+u-1,v],[end-1,v+size-7]],j%2?'#faba3b':'#f1a833',3);
      if(rnd()<.46)box(c,end,v+size-13,2,7,ivory);
    }
  }
  box(c,x-w*.16,y-h-5,w*.32,7,bark);
  for(let i=0;i<5;i++)box(c,x-w*.15+w*i*.07,y-h-7,5,11,wheat);
}
function shield(c,x,y,r,tint) {
  oval(c,x,y,r,r,'#6b301f','#46251d',4);
  oval(c,x,y,r-3,r-3,tint,wheat,3);
  for(let i=0;i<8;i++){
    const a=TAU*i/8;
    oval(c,x+r*.66*Math.cos(a),y+r*.66*Math.sin(a),1.5,1.5,ivory);
  }
  oval(c,x,y,r*.33,r*.33,'#f3a133',bark,2);
  oval(c,x-r*.11,y-r*.11,3,3,ivory);
}
function cottage(c,w,h,roof) {
  const r=w*.42;
  rocky(c,-r,-30,2*r,30,10,granite,w);
  box(c,-r,-h,2*r,h-26,'#ffe69b');
  for(const s of [-1,1]){
    shape(c,[[s*r,-29],[s*r*.97,-h]],bark,9);
    const x=s*r*.66;
    box(c,x-13,-58,26,27,bark);box(c,x-9,-56,18,19,'#523c2a');
    box(c,x-6,-53,7,11,'#ffb545');box(c,x+2,-54,5,16,'#d28620');
    box(c,x-16,-35,32,5,oak);
    shape(c,[[x-15,-46],[x+15,-46]],bark,3);
  }
  oval(c,0,-38,24,24,bark);box(c,-24,-39,48,38,bark);
  for(let j=-2;j<3;j++)box(c,j*8-3,-54+Math.abs(j)*4,7,51-Math.abs(j)*4,oak);
  for(const y of [-12,-36])box(c,-20,y,40,4,'#5b3324');
  oval(c,12,-26,4,4,wheat);
  rocky(c,w*.23,-h-roof-15,23,roof+15,8,granite,w);
  straw(c,0,-h,w,roof,w);
}
function hearth(c,x,y,r) {
  for(let i=0;i<11;i++) {
    const a=TAU*i/11;
    oval(c,x+r*Math.cos(a),y+r*.39*Math.sin(a),r*.24,r*.19,'#887459',bark,2);
  }
  for(const s of [-1,1])shape(c,[[x-s*r*.8,y-5],[x+s*r*.8,y+1]],bark,8);
  for(let j=-2;j<=2;j++){
    const u=x+j*r*.25;
    shape(c,[[u-11,y],[u+j*4,y-r*1.39+Math.abs(j)*9],[u+9,y]],'#eb5422');
    shape(c,[[u-7,y],[u-3,y-r*.82+Math.abs(j)*6],[u+6,y]],wheat);
  }
}
function barrel(c,x,y,r) {
  oval(c,x,y-r,r,r*1.19,oak,bark,3);
  for(let j=-1;j<2;j++)box(c,x+j*r*.5,y-r*2,3,2*r,bark);
  oval(c,x,y-r*2,r,r*.44,'#e0ad5d',bark,3);
  for(const p of [.4,1.6])box(c,x-r,y-p*r,2*r,4,'#323137');
}
function feastPiece(c,b) {
  const {w,id}=b;
  if(id==='pass'){
    for(const s of [-1,1]){
      stave(c,s*47,0,85,11);
      shield(c,s*47,-49,14,b.opened?blue:'#b1422b');
    }
    if(!b.opened){
      wall(c,84,66,7);shape(c,[[-39,-54],[39,-8]],'#5d301d',9);shield(c,0,-31,17,'#b33e23');
    }
    return;
  }
  baseShadow(c,w);
  if(id==='hall'){
    cottage(c,w*.85,92,102);
    for(const s of [-1,1]){
      const x=s*127;
      stave(c,x,0,147,10);
      shield(c,x,-109,24,s===1?blue:'#b63822');
      arcLine(c,s*30,-189,s*68,-168,s*81,-207,bark,14);
      arcLine(c,s*32,-192,s*68,-172,s*81,-211,ivory,7);
      barrel(c,s*93,-4,19);
      shape(c,[[s*49,-61],[s*55,-70],[s*71,-67],[s*65,-58]],'#a53223');
    }
    shield(c,0,-105,30,blue);
  } else if(id==='hut'||id==='smith'){
    cottage(c,w,76,69);
    if(id==='smith'){
      barrel(c,44,-4,17);
      box(c,-55,-21,34,21,bark);box(c,-48,-38,19,21,metal);
      shape(c,[[-74,-48],[-12,-48],[-24,-35],[-56,-35]],metal);
    }
  } else if(id==='fish'){
    for(const s of [-1,1])stave(c,s*58,0,98,7);
    straw(c,0,-75,w*.9,54,93);
    bands(c,-w*.42,-32,w*.84,[[5,bark],[17,'#bb7035'],[6,bark]]);
    for(let j=-2;j<=2;j++){
      const x=22*j;
      box(c,x,-70,2,23,bark);oval(c,x,-47,6,13,'#6db7b7',metal,2);
      shape(c,[[x-6,-68],[x+6,-68],[x,-57]],blue);
      oval(c,x+1,-39,2,2,ivory);
    }
  }else if(id==='wall'||id==='tower'){
    wall(c,w,98,w);
    if(id==='tower'){
      for(const s of [-1,1])stave(c,s*29,-42,116,8);
      straw(c,0,-145,w*1.14,58,21);shield(c,0,-93,19,blue);
    }
  }else if(id==='stones'){
    for(let j=-1;j<=1;j++){
      const x=j*44,h=j===0?153:j<0?86:111;
      shape(c,[[x-19,0],[x-24,-h*.64],[x-7,-h],[x+11,-h+6],[x+24,-h*.37],[x+19,0]],'#3c4748');
      shape(c,[[x-16,-4],[x-19,-h*.64],[x-5,-h+4],[x+9,-h+9],[x+10,-5]],'#859a9a');
      shape(c,[[x-12,-19],[x-16,-h*.65],[x-5,-h+9],[x+2,-h+12]],'#b2c0a9');
      fronds(c,x,-1,22,['#46842f','#91ba33']);
    }
  }else if(id==='fire'||id==='kettle'){
    hearth(c,0,-13,46);
    for(const s of [-1,1])stave(c,s*55,-10,98,7);
    box(c,-68,-103,136,7,bark);
    if(id==='fire'){
      box(c,-55,-76,110,6,'#392b23');
      oval(c,0,-74,36,16,'#a54423',bark,3);
      oval(c,-10,-81,14,4,'#ffb055');
      for(const x of [-21,21])oval(c,x,-66,10,10,'#c45b29');
    }else{
      arcLine(c,-28,-68,0,-135,28,-68,metal,4);
      oval(c,0,-53,32,23,'#283042',ink,4);
      oval(c,0,-73,34,9,'#73bc3d',metal,5);
      box(c,-21,-58,6,11,'#586776');
    }
  }else if(id==='well'){
    for(let j=0;j<3;j++)oval(c,0,-14*j-12,w*.42,18,'#8e8671',bark,3);
    oval(c,0,-42,w*.34,14,blue,ivory,2);
    for(const s of [-1,1])stave(c,s*47,-22,82,7);
    straw(c,0,-99,w*.85,60,w);box(c,-1,-104,3,63,bark);
    barrel(c,0,-41,11);
  }else if(id==='bench'){
    for(const s of [-1,1])box(c,s*w*.37-8,-42,14,43,bark);
    for(let j=0;j<4;j++)bands(c,-w*.5,-52+j*9,w,[[2,bark],[6,'#b57233'],[2,wheat]]);
    for(let j=-3;j<=3;j++){
      const x=j*33;
      oval(c,x,-36,14,7,ivory,bark,2);
      oval(c,x,-40,11,6,j%2?'#b94321':'#f0aa36');
      box(c,x-4,-44,7,3,'#ffdc7f');
    }
    for(const x of [-104,-65,36,96])barrel(c,x,-46,10);
  }else if(id==='oak'){
    shape(c,[[-32,0],[-13,-109],[12,-113],[36,0]],bark);
    for(let i=0;i<38;i++){
      const x=Math.cos(i*13)*68,y=-67-Math.sin(i*3.1)*69;
      oval(c,x,y,32,30,'#265734');oval(c,x-6,y-8,28,21,i%2?'#428a2e':'#87ad33');
      oval(c,x-6,y-15,8,4,'#a7c747');
    }
  }else if(id==='wood'){
    for(let i=0;i<4;i++){
      box(c,-61,-19-i*18,123,18,bark);box(c,-57,-16-i*18,111,8,oak);
      oval(c,-52,-10-i*18,11,10,'#d79e55',bark,2);
    }
    barrel(c,41,-2,24);
  }else {
    for(let i=-1;i<=1;i++){
      const x=i*33;
      for(let j=-4;j<=4;j++)shape(c,[[x+j*2,-2],[x+j*3,-52-j%2*13]],j%2?'#d78524':'#f8bd46',5);
      box(c,x-12,-32,25,7,bark);
    }
  }
}
function villageFloor(c,w,h,l) {
  floor(c,w,h,'#4e8d34','#afc440');
  const rnd=noise(541);
  misty(c,w,h,171,['#dfe04f55','#1c623450'],185);
  for(let i=0;i<2400;i++){
    const x=rnd()*w,y=rnd()*h;
    for(let j=-2;j<=2;j++)box(c,x+j*3,y-j%2*3,3,5,'#32582746');
    if(i%8===0)starDisk(c,x,y-4,5,6,.47,i%3?ivory:wheat);
  }
  c.save();c.translate(981,78);wall(c,1776,81,39);c.restore();
  for(const b of l.landmarks)if(!['pass','stockade'].includes(b.id)){
    oval(c,b.x,b.y,b.w*.61,b.h*.54,'#5f752e');
    oval(c,b.x,b.y+2,b.w*.56,b.h*.51,'#af9c4a');
  }
  borders(c,l.paths,[[16,'#516935'],[9,'#91a438'],[4,'#8b6834'],[-3,'#d5964a'],[-15,'#edb75d']]);
  spans(c,l.paths,(g,id,len,width)=>{
    for(let i=6;i<len-11;i+=11){
      const y=(rnd()-.5)*(width-24);
      oval(g,i,y,5+rnd()*5,3,i%3?'#834a285a':'#ffe6a581');
      if(['feast','smoke','drum'].includes(id))for(const s of [-1,1])box(g,i,s*12,8,2,'#9b562e80');
    }
  });
  for(const [x,y,r] of [[820,760,69],[397,792,42],[1006,821,45],[1047,548,39]]){
    c.save();c.translate(x,y);c.scale(1,.73);shield(c,0,0,r,blue);
    c.restore();
  }
}
function villageAir(c,d,l,t) {
  for(const b of l.landmarks)if(['hut','hall','smith'].includes(b.id)){
    for(let j=0;j<11;j++){
      const p=(j*7+t*23)%74,large=b.id==='hall';
      oval(c,b.x+b.w*(large?.19:.23)+12-p*.52,b.y+b.h*.5-(large?207:161)-p,5+p*.16,7+p*.16,'#fff5cd50');
    }
  }
  for(let i=0;i<49;i++)lozenge(c,(i*178+t*18)%d.worldW,(i*627+t*31)%d.worldH,4,i%2?'#ffcd58':'#ceeb71');
}
function villageMotion(c,b,t) {
  if(b.id==='fire'||b.id==='kettle'){
    fade(c,0,-32,44+Math.sin(t*7)*5,'#ff9821a8');
    if(b.id==='kettle')for(let j=0;j<8;j++){
      const x=Math.sin(7*j+t)*20,y=-73-(t*26+11*j)%39;
      oval(c,x,y,2+j%3,3,'#c3ef79');
    }
  }
}

export default {
  'Crash Bandicoot':{
    plan:fruitSlalom,ground:groundPlane(island),
    prop:painter(ruinPiece,['shore','surf','pit'],ruinMotion),air:weather(islandAir),
    brief:'Aux ruines de N. Sanity, les Wumpas tracent trois V sur la crête au-dessus des caisses bondissantes. Descendre les marches moussues depuis le balcon, rejoindre la face en gradins du sanctuaire puis bifurquer vers le ponton oriental. La barricade raccourcit le trajet de la palmeraie au quai.',
    sprites:{
      orchard:'Verger du couchant. Deux troncs segmentés de tailles différentes penchent en sens opposé. Palmes effilées citron et vert sombre, touffes basses et trois fruits rouges à pointe jaune en façade.',
      tier:'Escalier des caisses. Trois marches de pierre volcanique à rebord de mousse, trois petites caisses de bois en suspens, renforts croisés dorés et centre grenat.',
      sun:'Sanctuaire des vergers. Grand portail en gradins de roche ocre, encadrement en escalier, niche obscure et frise verte. Un disque à douze rayons porte un fruit au-dessus des deux flambeaux.',
      ledge:'Balcon des Wumpas. Deux assises hautes de blocs orangés à joints foncés, gazon retombant au rebord et trois caisses légères à ferrures brunes en quinconce.',
      palm:'Palmier du virage. Tronc courbe à écailles ambrées, longue couronne découpée vers la droite, fruits et fougères en éventail à la base.',
      cart:'Chargement du plateau. Six caisses étagées en triangle sur trois rangs, planches orange et vermillon, doubles croisillons et clous aux quatre angles.',
      pedestal:'Stèle de la passe. Haute colonne de lave rouge à incrustations géométriques en losanges, liseré de lumière sur la gauche et bande de mousse au sommet.',
      pass:'Barricade du ponton. Trois caisses rouges à traverses d’or entre deux petites stèles. À l’ouverture, supprimer la rangée et colorer en bleu les cabochons latéraux.',
      post:'Borne de la rive. Pilier trapu d’andésite à bandeau sombre, losanges en creux, chapiteau vert et palmes fines en contrebas.',
      crop:'Récolte des basses terres. Cinq touffes de feuillage pointu portant deux rangs de fruits brillants à dégradé rouge et citron, petites feuilles aux extrémités.',
      stash:'Réserve du quai. Dix caisses en pyramide large de quatre unités, bordures safran, liens en X et lattes de deux teintes chaudes.',
      quay:'Quai des expéditions. Cinq petites piles portant un tablier maçonné couvert de mousse, deux caisses à gauche et un jeune palmier à droite.',
      spray:'Déversoir du rivage. Petite stèle de blocs ocre coiffée de mousse, eau turquoise striée de blanc sur le devant et vasque d’écume ovale.'
    }
  },
  'Predator':{
    plan:jungleSweep,ground:groundPlane(jungleFloor),
    prop:painter(junglePiece,['canopy','bog'],jungleMotion),air:weather(jungleAir),
    brief:'Dans la clairière tropicale, des traces alternées dans la boue disparaissent sous les fougères au pied de la carlingue. Longer le ravin pour rejoindre les passerelles, puis repérer l’antenne à travers le rideau de pluie. Le filet relevé permet de couper vers le sud sans contourner le marais.',
    sprites:{
      jetty:'Abri du ravin. Planches brunes sur pilotis inégaux, auvent en fibres délavées, lianes aux poutres, fût rouillé à gauche et fougère à droite.',
      screen:'Rideau du camp. Tronc incliné aux racines apparentes, canopée sombre en trois masses et lianes pendantes au-dessus de deux larges fougères dentelées.',
      wreck:'Carlingue dans la clairière. Hélicoptère olive échoué de biais, queue à gauche, rotor tordu, cockpit sombre à verre fendu vers la droite et porte ouverte. Lianes, palmes mouillées et trois points rouges dans la pénombre.',
      radar:'Antenne du campement. Parabole elliptique inclinée au-dessus de trois montants, tête de réception au bout des haubans, valise étanche kaki et voyant rouge.',
      thicket:'Couvert du promontoire. Tronc brun vrillé et frondaison épaisse, lianes de longueur inégale, feuilles jaune olive à contre-jour et deux fougères au sol.',
      hut:'Baraque du sentier. Paroi en bois alterné, large ouverture sombre, toit de palmes sèches à débord asymétrique et quelques lianes effilées.',
      falls:'Rideau du torrent. Rideau d’eau vert bouteille traversé de reflets gris clair, grand arbre à gauche, racines sur la corniche et remous au premier plan.',
      log:'Troncs de la berge. Trois billes de bois superposées, tranches ambrées tournées vers la droite, bande d’écorce claire et fougère dressée en façade.',
      camp:'Bivouac sous filet. Toile ajourée de camouflage entre deux piquets, deux caisses étanches de hauteur différente et touffe basse sur le côté gauche.',
      nets:'Cache du ravin. Filet brun lesté, trame légèrement incurvée entre deux poteaux, morceaux de tissu irréguliers olive et fougère humide au coin inférieur.',
      antenna:'Relais à balises. Mât de métal vert-de-gris sur jambes obliques, quatre traverses près du sommet, petite veilleuse rouge et radio dans une caisse kaki.',
      pass:'Filet de barrage. Quadrillage souple à pièces de toile verte tendu entre deux mâts avec témoins rouges. En position ouverte, conserver les piquets et allumer deux témoins vert pâle.',
      cover:'Repli des guetteurs. Petit arbre sombre aux branches basses, frondes découpées de deux hauteurs et lianes fines autour du tronc du côté du raccourci.',
      drums:'Dépôt de carburant. Cinq fûts décalés en profondeur, acier rouillé, opercules gris brun, bandes de maintien noires et fougère sur la droite.'
    }
  },
  "Avatar (Na'vi)":{
    plan:rootTrails,ground:groundPlane(pandoraFloor),
    prop:painter(pandoraPiece,['mist','glow'],pandoraMotion),air:weather(pandoraAir),
    brief:'Dans le sous-bois de Pandora, les nervures bleues du sol suivent le grand lacet des fougères. Sous les racines de l’Arbre-Maison, deux chemins entourent la source et rejoignent la berge des nids tressés. Le rideau de filaments à l’ouest donne accès à l’îlot suspendu.',
    sprites:{
      spire:'Jardin suspendu. Fragment rocheux à neuf pointes minérales vers le bas, crête de fougères turquoise et filaments lilas suspendus dans le vide. Laisser un anneau lumineux au sol.',
      fans:'Éventail de la rive. Grande fougère à quinze pales nervurées de lumière avec points blancs et turquoise, seconde touffe en bas à gauche et trois petites cloches à droite.',
      home:'Voûte de l’Arbre-Maison. Racines monumentales indigo à veines cyan, arches nouées de part et d’autre d’une chute turquoise. Deux nids suspendus orangés sous une couronne de feuillage bleu et de fils roses.',
      bells:'Corolles de la source. Trois grands chapeaux turquoise brillants sur tiges courbées, celui du centre très haut, filaments mauves et éventail dentelé en contrebas.',
      hollow:'Fougères du passage haut. Gerbe de palmes bleu lagon, nervures terminées par de petites lumières, trois chapeaux en escalier étirés vers la droite.',
      weave:'Abri des tisserands. Cocon ovale à lanières croisées, seuil d’ambre et deux grands arcs de racines bleues. Filaments roses et fougères basses aux deux pieds.',
      west:'Cloche de la lisière. Deux tiges nacrées de hauteurs différentes partent d’une fougère bleue. La plus haute porte un disque lumineux vers la gauche, au-dessus du sentier.',
      pass:'Arche des filaments. Deux corolles bleutées aux extrémités, branches croisées et voile rose ponctué d’un éclat clair. Dissocier les branches pour ne garder que les deux plantes latérales à l’ouverture.',
      east:'Cloche du sous-bois. Deux grands plateaux turquoise aux filets translucides, tige haute courbée vers la droite et petit bouquet de palmes au bord du passage.',
      seeds:'Source aux graines. Cinq fleurs ivoire à six pétales ronds sur des filaments partant d’un large réceptacle bleu, halo laiteux autour des graines.',
      flute:'Jumelles de la rive. Deux fûts arqués porteurs de grands chapeaux bleus à franges mauves, plis blancs dans les disques supérieurs et palmes pointues au sol.',
      nest:'Nid de la berge. Alcôve ovale aux fibres de cuivre, intérieur d’ambre, arc de bois indigo aux reflets bleus et deux bouquets de palmes phosphorescentes.',
      roots:'Arceaux de la rivière. Quatre racines courbées en voûtes de hauteurs dégressives à stries cyan, sombre intervalle entre les arceaux et fougère étalée sur la droite.',
      moon:'Bouquet lunaire. Trois grandes ombelles en disques superposés, filets violet pâle et tiges flexibles couleur de mer, couronne centrale en hauteur.'
    }
  },
  'Rayman':{
    plan:petalHops,ground:groundPlane(dreamFloor),
    prop:painter(dreamPiece,['sky','drops','pool'],dreamMotion),air:weather(dreamAir),
    brief:'Dans la forêt des Songes, les feuilles roses s’enroulent autour d’un sentier ocre. Les deux petites boucles du sud passent sous le bouquet géant, puis les étoiles guident vers la crête des corolles. Entre la harpe et les tiges spiralées se cache la traversée du bassin.',
    sprites:{
      bell:'Cloche aux pois. Grand champignon rose à taches crème encadré de deux chapeaux violets et bleus, pieds incurvés clairs sur une feuille ovale.',
      trumpet:'Orchestre de corolles. Trois trompettes végétales à tiges coudées, pavillons fuchsia à lèvres roses, étamines jaunes et bulles translucides sortant du bouquet.',
      bud:'Bosquet des plantes roses. Trois corolles à sept pétales roses et cœur spiralé d’or. Tiges épaisses dansantes, feuilles roulées en crosse sur les côtés, trois petits chapeaux sur de larges nénuphars.',
      twin:'Duo du talus. Deux fleurs en trompe tournées vers l’extérieur au-dessus d’une feuille vert pomme. Bords retroussés roses et étamines crème sur fond prune.',
      harp:'Harpe des lianes. Deux crosses vert citron portent cinq petites cordes jaunes à perles alternées roses et ivoire, base de feuille vernie.',
      pass:'Rosace des tiges. Entre deux petits champignons roses, deux pousses enroulées ferment la voie sous une corolle rose. À l’ouverture, retirer le bouton et ses pousses, colorer les deux chapeaux en cyan.',
      stalk:'Crosses du sentier. Deux tiges effilées partent d’une feuille ovale, la plus haute dessine une boucle verte à gauche, la seconde une boucle rose à droite.',
      pad:'Feuille du bassin. Nénuphar étiré aux reflets citron, deux fines pousses en spirale à centre crème inclinées de part et d’autre de la nervure.',
      hill:'Monticule des pousses. Trois tertres de terre mauve diminuant vers le haut, lèvres vertes en nénuphar et longue crosse rose au sommet.',
      pod:'Clairière des chapeaux. Trois champignons tachés de points ivoire sur un plateau de feuillage vert anis. Grand chapeau rose au centre, large bordure prune en dessous.',
      waterbell:'Fontaine des bulles. Deux corolles retroussées aux étamines dorées, tiges de jade, bouche violette et chapelet de bulles claires sur la droite.',
      bow:'Révérence des fougères. Deux tiges de hauteur décalée, longue crosse anis et courte crosse rose, grandes boucles sur une feuille basse aux nervures rayonnantes.'
    }
  },
  'Horizon Zero Dawn':{
    plan:meridianHeights,ground:groundPlane(heightFloor),
    prop:painter(meridianPiece,['mesa','salt'],heightMotion),air:weather(heightAir),
    brief:'Sur les hauteurs de Méridian, les marches de grès relient la corniche à deux places ensoleillées. La Flèche sombre émerge entre les pignons de cuivre et les voiles carja. Le monte-charge occidental raccourcit la descente vers les terrasses basses. Un sentier longe le canyon en cas de fermeture.',
    sprites:{
      gondola:'Nacelle de la corniche. Haut portique de métal sombre à poulies de cuivre, deux câbles parallèles et nacelle grenat à barreaux dorés au-dessus du quai de pierre.',
      arcade:'Galerie du Soleil. Trois arches à claveaux de grès clair et piliers minces, corniche orangée à losanges, cinq longues bannières rouges et turquoise bordées d’or.',
      needle:'Pied de la Flèche. Aiguille centrale noire à facettes d’acier, lignes de cuivre et petites ouvertures turquoise. Contreforts inclinés, disque solaire à seize pointes, deux mâts et escalier sur quatre gradins.',
      lens:'Lentille de l’observatoire. Grand cadran de bronze à tracés turquoise sur pied de grès, couronne de vingt repères et huit ailettes alternées bleu ciel et or.',
      drum:'Pavillon de la corniche. Toit triangulaire grenat à nervures d’or, soleil de cuivre au sommet, sept pennons courts et soubassement de grès aux piliers fins.',
      wing:'Pylône du levant. Haute tour de pierre solaire, bannière turquoise en façade, deux ailes grenat en métal à tranche dorée et disque solaire au-dessus du faîte.',
      gear:'Treuil du palier. Châssis de métal aux reflets de cuivre, deux poulies hautes et roue à huit pales dorées et bleues sur le devant du mécanisme.',
      pass:'Grille du monte-charge. Sept barreaux de métal doublés de cuivre, grand sceau solaire entre deux piles basses. Rétracter le panneau et le sceau, puis illuminer les losanges cyan à l’ouverture.',
      lock:'Tour de verrouillage. Pile carja de grès à parement ombragé, pennon turquoise étiré, paire d’ailerons rouges et petite couronne solaire centrée.',
      bridge:'Arches du canyon. Pont de grès blond à trois ouvertures basses entre quatre piles, tablier de pierre rouge en deux assises et frise à losanges orangés.',
      market:'Marché du palier bas. Auvent triangulaire turquoise à sept pans garnis de fanions alternés. Base maçonnée ocre, nervures claires et petite enseigne solaire.',
      fig:'Figuiers des terrasses. Cinq touffes de raquettes ovales vert olive piquées de fruits orangés, troncs bruns et silhouettes arrondies en couches décalées.',
      cistern:'Citerne de la corniche. Vasque large en trois anneaux de terre cuite, eau turquoise, pilier axial et deux arcs d’eau blanche vers les bords.'
    }
  },
  'Asterix & Obelix':{
    plan:feastWalk,ground:groundPlane(villageFloor),
    prop:painter(feastPiece,['stockade'],villageMotion),air:weather(villageAir),
    brief:'Au village des irréductibles, la rue du marché contourne les menhirs et rejoint les deux côtés de la grande maison. Les fumées des toits de chaume conduisent vers le banquet sous les chênes. La poterne entre palissade et tour mène directement aux réserves. La ronde extérieure contourne la clôture.',
    sprites:{
      fish:'Étal de la pêche. Cinq poissons argent et turquoise suspendus sous le chaume incliné, large comptoir roux et deux poteaux irréguliers.',
      stones:'Réserve des menhirs. Trois pierres brutes à pans dissymétriques gris bleuté. Pierre centrale élancée, sommet clair à gauche et touffes d’herbe au pied.',
      hall:'Grande maison du banquet. Long toit de chaume en quatre couches épaisses sur maison de torchis et de granit. Deux cornes de bois, trois boucliers peints, porte cintrée, tonneaux et cheminée à droite.',
      fire:'Broche des festivités. Deux fourches de bois portant la broche. Rôti brun aux reflets de miel, flammes en pointes orange et cercle de pierres grises.',
      smith:'Forge du village. Maison de torchis basse à charpente sombre, toiture de paille rousse et cheminée de granit. Enclume en métal sur billot à gauche et fût sur la droite.',
      oak:'Chêne du village. Large pied de bois brun et couronne irrégulière en touffes arrondies superposées. Ombres vert profond et petites touches de lumière chartreuse.',
      well:'Puits commun. Trois anneaux de granit, eau bleue, charpente à deux montants, toit de chaume débordant, seau de douves et corde centrale.',
      wall:'Palissade intérieure. Pieux de bois taillés en pointe à hauteurs inégales, veinures sombres, tranche claire et deux traverses clouées.',
      pass:'Poterne des réserves. Barrière de pieux avec renfort oblique et trois boucliers rouge brique. Après ouverture, laisser les deux poteaux latéraux et remplacer leurs boucliers par deux bleus.',
      tower:'Guérite de bois. Palissade basse portant deux poteaux de guet, petit toit de paille dorée aux bords irréguliers et bouclier rond bleu à clous d’or.',
      hut:'Chaumière de l’enclos. Toit de chaume ambré couronné de liens de paille, cheminée de pierre, porte de bois cintrée et deux fenêtres éclairées.',
      bench:'Table du banquet. Long plateau de planches brunes, sept assiettes de grès clair garnies de pain et de viande rôtie, quatre gobelets cerclés de fer.',
      kettle:'Camp du chaudron. Marmite de fonte suspendue sous une traverse de bois, potion vert clair et bulles. Disposer le foyer au centre d’un anneau de pierres.',
      wood:'Réserve de bois. Quatre gros rondins empilés à écorce rousse et coupe blonde sur la gauche, tonneau brun à deux cerclages à droite.',
      wheat:'Gerbes des réserves. Trois bottes de céréales ouvertes en éventail, tiges d’or alternées avec des brins ocre et liens de cuir sombre.'
    }
  }
};
