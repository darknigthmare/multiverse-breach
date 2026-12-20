// The routes are authored in actor coordinates. Each solid is drawn
// from the centre of its near edge, with the same foot offset as the city.
import { path, block, run, site } from './mosaicStreetPlans.js';
import { STREET_ROUTES } from './mosaicStreetRoutes.js';
import { MOSAIC_PERSON_FOOT_OFFSET as FOOT } from './mosaicCityRuntime.js';

const convoy='Doom Sweeper — Safe Apocalypse', chip='Spider: The Video Game';
const gates='Quake', assembly='Titanfall 2', geo='Neon Genesis Evangelion';
const forge='Warhammer 40,000: Space Marine';

function overpass() {
  const turns=[[87,305],[178,175],[368,125],[564,248],[677,248],[878,133],
    [1039,133],[1232,278],[1360,326],[1516,187],[1657,187],[1740,245]];
  return {
    landmarks:[
      block('sink','plinth',294,357,253,172),
      block('van','kiosk',607,442,237,146),
      block('canopy','stacks',989,439,279,154),
      block('spares','turbine',1230,439,74,125),
      block('cabin','kiosk',1529,430,168,139),
      block('car','kiosk',864,258,109,66),
      block('wheels','turbine',588,131,101,64),
      block('blockade','plinth',278,631,246,110),
      block('tar','plinth',1270,124,165,101),
      block('broken','plinth',1530,690,142,107),
      block('shack','stacks',201,908,115,98),
      block('pass','gate',320,913,108,55),
      block('bus','kiosk',532,917,294,94),
      block('store','stacks',1161,914,201,97),
      block('drum','turbine',1530,923,107,71)
    ],
    paths:[
      path('slalom',72,...turns),
      path('viaduct',105,[87,305],[87,463],[160,536],[463,562],[871,562],[1317,562],[1434,534],[1660,581],[1740,661],[1740,812]),
      path('highway',93,[87,842],[231,769],[439,769],[820,760],[1228,706],[1345,706],[1451,812],[1740,812]),
      path('returns',72,[87,463],[87,1040],[1740,1040],[1740,812]),
      path('ramp',66,[463,562],[448,349],[564,248]),
      path('split',54,[463,562],[452,670],[439,769]),
      path('flyover',68,[763,199],[763,344],[801,440],[801,562],[820,760],[820,1040]),
      path('spares',68,[1006,133],[985,270],[1149,270],[1149,562]),
      path('exit',76,[1360,326],[1395,365],[1317,562],[1345,706],[1345,1040]),
      path('span',74,[1740,245],[1660,327],[1660,581],[1660,812]),
      path('depot',60,[320,769],[320,1040]),
      path('landing',60,[1020,562],[1072,614],[1210,614],[1345,706]),
      path('lower',53,[1120,721],[1274,812],[1451,812])
    ],
    sites:[site('A',1360,326,'Rampe du convoi','Convoy ramp'),
      site('B',87,842,'Bretelle de secours','Emergency slip road')],
    flow:run(...STREET_ROUTES[convoy].slice(3),turns[2],turns[4],turns[6],turns[7],turns[9])
  };
}

function circuits() {
  const pins=[[102,245],[231,245],[348,128],[476,128],[607,259],[764,259],[878,145],
    [1005,145],[1111,251],[1312,251],[1443,120],[1571,120],[1696,245],[1740,245]];
  return {
    landmarks:[
      block('memory','stacks',666,428,278,173),
      block('led','turbine',965,428,114,141),
      block('capacitor','turbine',1190,404,138,178),
      block('jack','kiosk',286,403,217,197),
      block('fusible','kiosk',1589,275,78,83),
      block('pins','stacks',1373,423,110,141),
      block('pass','gate',1494,415,112,54),
      block('diodes','turbine',1611,411,86,118),
      block('solder','plinth',690,129,107,103),
      block('south','plinth',323,646,155,113),
      block('pad','plinth',1526,640,222,127),
      block('quartz','stacks',520,916,282,98),
      block('copper','plinth',1153,914,150,95),
      block('jumper','turbine',1419,910,115,120),
      block('coil','kiosk',244,913,118,92)
    ],
    paths:[
      path('links',61,...pins),
      path('outer-trace',70,[102,245],[102,946],[196,1040],[1740,1040],[1740,245]),
      path('bus',70,[102,550],[854,550],[889,585],[1255,585],[1300,540],[1740,540]),
      path('anode',52,[476,128],[476,628],[606,758],[820,758]),
      path('clock',64,[855,168],[855,550],[820,585],[820,1040]),
      path('film',59,[1111,251],[1068,294],[1068,585],[1165,682],[1298,682],[1298,1040]),
      path('via',61,[1312,251],[1290,273],[1290,550]),
      path('gap',66,[1494,120],[1494,540]),
      path('reflow',56,[1298,682],[1428,812],[1740,812]),
      path('ground',70,[102,758],[395,758],[449,812],[1428,812]),
      path('crystal',52,[102,550],[174,622],[174,758]),
      path('return',60,[1255,585],[1082,758],[820,758]),
      path('fork',58,[820,758],[766,812],[725,812],[725,1040]),
      path('south-via',55,[1714,812],[1586,940],[1586,1040])
    ],
    sites:[site('A',102,550,'Plot de mesure','Test pad'),
      site('B',1586,1040,'Retour de masse','Ground return')],
    flow:run(...STREET_ROUTES[chip].slice(3),pins[2],pins[4],pins[6],pins[8],pins[10])
  };
}

function slipgates() {
  const ledge=[[180,245],[279,146],[530,146],[652,268],[861,268],[960,169],
    [1141,169],[1246,274],[1421,274],[1543,152],[1647,152],[1740,245]];
  return {
    landmarks:[
      block('furnace','stacks',825,443,258,145),
      block('westPyre','turbine',520,422,105,143),
      block('eastPyre','turbine',1149,425,115,137),
      block('runoff','plinth',345,375,148,185),
      block('brazier','turbine',78,432,75,132),
      block('pass','gate',180,437,108,58),
      block('chasm','plinth',1398,420,112,151),
      block('bone','stacks',1585,438,153,172),
      block('shackle','turbine',751,142,118,90),
      block('throat','plinth',958,33,1910,66),
      block('bridge','plinth',342,675,113,80),
      block('watch','stacks',330,923,164,101),
      block('vat','plinth',590,918,195,108),
      block('east','stacks',1218,915,228,109),
      block('gargoyle','turbine',1579,843,106,108)
    ],
    paths:[
      path('ledge',68,...ledge),
      path('wound',74,[180,245],[180,812],[248,812],[413,812],[571,654],[714,654],[820,760]),
      path('rim',69,[180,812],[180,1040],[1740,1040],[1740,245]),
      path('cloister',78,[180,561],[440,561],[498,619],[580,619],[656,543],[992,543],[1079,630],[1279,630],[1356,553],[1740,553]),
      path('shaft',66,[530,146],[440,236],[440,561]),
      path('hook',55,[180,245],[279,245],[378,146]),
      path('vent',68,[652,268],[625,295],[625,574],[714,654]),
      path('basalt',71,[960,169],[1013,222],[1013,564],[904,673],[904,812]),
      path('magma',55,[1246,274],[1235,285],[1235,630]),
      path('spine',80,[824,543],[824,756],[820,760],[820,1040]),
      path('croft',63,[1740,812],[1677,812],[1677,702],[1495,702],[1385,812],[413,812]),
      path('stairs',65,[1279,630],[1385,736],[1385,812],[1453,880],[1453,1040]),
      path('plunge',58,[1495,702],[1495,553]),
      path('coil',54,[820,760],[950,760],[1080,630])
    ],
    sites:[site('A',1543,152,'Autel des chaînes','Altar of chains'),
      site('B',180,1040,'Coursive du gouffre','Chasm walk')],
    flow:run(...STREET_ROUTES[gates].slice(3),ledge[1],ledge[2],ledge[4],ledge[6],ledge[8])
  };
}

function factory() {
  const rail=[[137,245],[231,151],[448,151],[572,275],[717,275],[717,116],
    [990,116],[990,237],[1136,237],[1272,101],[1480,101],[1624,245],[1740,245]];
  return {
    landmarks:[
      block('handler','turbine',496,438,196,154),
      block('front','stacks',782,446,229,132),
      block('grab','turbine',1110,427,174,166),
      block('pass','gate',844,275,116,54),
      block('ram','stacks',1348,445,100,93),
      block('cross','kiosk',1578,448,182,117),
      block('pit','plinth',251,479,129,269),
      block('reservoir','kiosk',294,284,111,76),
      block('basement','plinth',590,111,131,107),
      block('skip','turbine',1355,246,114,100),
      block('basin','plinth',1589,660,134,148),
      block('cabin','stacks',368,912,190,115),
      block('trench','plinth',647,916,157,113),
      block('dock','kiosk',1220,913,299,110),
      block('lift','stacks',1605,890,136,102)
    ],
    paths:[
      path('rail',67,...rail),
      path('pivot',69,[844,116],[844,334],[948,334],[948,566]),
      path('shift',65,[717,275],[634,358],[634,566],[552,648],[427,648],[350,725],[137,725]),
      path('conveyor',95,[355,566],[1227,566],[1415,566],[1740,566]),
      path('crate',77,[137,245],[137,1040],[1740,1040],[1740,245]),
      path('mould',57,[572,275],[440,275],[349,366],[349,643],[457,812]),
      path('cantilever',69,[1136,237],[1227,328],[1227,566],[1144,649],[1044,649],[937,756],[702,756],[512,756],[456,812],[137,812]),
      path('return',58,[1480,101],[1438,143],[1438,566],[1438,1040]),
      path('van',70,[1740,812],[1175,812],[1119,756],[937,756]),
      path('switch',65,[844,566],[844,732],[820,756],[820,1040]),
      path('upper',59,[844,732],[678,566]),
      path('bay',60,[1438,709],[1273,709],[1170,812]),
      path('ladder',49,[512,756],[512,1040])
    ],
    sites:[site('A',137,245,'Chaîne des panneaux','Panel line'),
      site('B',1740,812,'Quai des contrôleurs','Inspection platform')],
    flow:run(...STREET_ROUTES[assembly].slice(3),rail[2],rail[4],rail[6],rail[8],rail[10])
  };
}

function geofront() {
  const hexes=[[128,245],[204,114],[389,114],[465,245],[586,245],[659,118],[851,118],
    [917,232],[1048,232],[1114,118],[1300,118],[1374,245],[1520,245],[1597,112],[1663,112],[1740,245]];
  return {
    landmarks:[
      block('pyramid','stacks',835,434,304,168),
      block('tower','stacks',503,408,169,170),
      block('hotel','stacks',1178,397,151,195),
      block('east','kiosk',1525,440,209,127),
      block('shaft','plinth',782,227,119,76),
      block('twin','stacks',232,451,114,140),
      block('transformer','turbine',303,237,101,107),
      block('inlet','plinth',1251,235,91,95),
      block('service','kiosk',242,663,191,85),
      block('westWell','plinth',604,918,224,98),
      block('depot','kiosk',270,908,175,88),
      block('rail','stacks',1133,908,132,100),
      block('pass','gate',1281,930,114,46),
      block('relay','turbine',1408,921,122,89),
      block('eastWell','plinth',1583,653,136,109)
    ],
    paths:[
      path('hex',76,...hexes),
      path('outer-lift',68,[128,245],[89,312],[89,976],[126,1040],[1740,1040],[1740,245]),
      path('spine',80,[89,562],[603,562],[721,766],[918,766],[1036,562],[1740,562]),
      path('ramps',92,[350,562],[470,766],[721,766],[820,766],[820,1040]),
      path('axis',65,[820,766],[820,562],[604,562]),
      path('plate',62,[820,562],[1036,562]),
      path('transfer',70,[350,562],[350,346],[465,245]),
      path('well',67,[586,245],[640,338],[640,626]),
      path('upper',63,[1048,232],[1048,562]),
      path('rise',60,[1374,245],[1345,295],[1345,562],[1450,744],[1584,744],[1623,812],[1740,812]),
      path('lower',75,[918,766],[1000,812],[1623,812]),
      path('return',59,[89,796],[439,796],[439,1040]),
      path('switch',65,[1281,812],[1281,1040]),
      path('riser',66,[1179,562],[1281,739],[1281,812])
    ],
    sites:[site('A',204,114,'Plaque du premier niveau','First level plate'),
      site('B',1450,744,'Baie de rétraction','Retraction bay')],
    flow:run(...STREET_ROUTES[geo].slice(3),hexes[2],hexes[4],hexes[6],hexes[8],hexes[10])
  };
}

function graia() {
  const presses=[[110,245],[286,245],[389,142],[603,142],[603,244],[771,244],
    [867,148],[1046,148],[1142,244],[1327,244],[1327,142],[1521,142],[1624,245],[1740,245]];
  return {
    landmarks:[
      block('pressA','stacks',620,418,173,187),
      block('organ','stacks',857,434,202,166),
      block('pressB','stacks',1096,418,165,187),
      block('brass','kiosk',366,412,147,173),
      block('incense','turbine',1380,420,100,152),
      block('well','plinth',131,432,172,184),
      block('coolant','plinth',1465,638,85,75),
      block('flue','turbine',446,236,87,98),
      block('pits','plinth',956,30,1906,60),
      block('statue','turbine',1636,620,74,114),
      block('pass','gate',1740,619,109,47),
      block('guard','turbine',1835,620,66,100),
      block('foundry','kiosk',406,917,271,89),
      block('altar','stacks',1168,916,181,95),
      block('cargo','plinth',1397,922,127,90),
      block('fume','turbine',1660,916,111,79)
    ],
    paths:[
      path('hammers',68,...presses),
      path('aisle',79,[259,245],[259,568],[1548,568],[1548,169]),
      path('service',55,[771,244],[730,285],[730,568]),
      path('service-b',55,[956,148],[987,179],[987,568]),
      path('procession',92,[857,568],[857,723],[820,760],[820,1040]),
      path('relief',73,[1740,245],[1740,1040],[110,1040],[110,568],[259,568]),
      path('temple',67,[259,568],[405,714],[603,714],[709,820],[1500,820],[1548,772],[1548,568]),
      path('entry',58,[110,820],[709,820]),
      path('east',67,[1740,820],[1500,820]),
      path('smelt',61,[603,244],[485,317],[485,568],[485,714]),
      path('pipes',57,[1327,244],[1255,316],[1255,568],[1255,705],[1140,820]),
      path('cloister',69,[1025,568],[1025,820]),
      path('balcony',63,[603,714],[857,714],[1025,714],[1255,705]),
      path('gantry',63,[626,820],[626,1040]),
      path('hatch',59,[1548,772],[1548,1040])
    ],
    sites:[site('A',110,1040,'Tribune de la forge','Forge gallery'),
      site('B',1740,245,'Treuil du Portique Ajakis','Ajakis gantry winch')],
    flow:run(...STREET_ROUTES[forge].slice(3),presses[2],presses[4],presses[6],presses[8],presses[10])
  };
}

// Layering and palette. A static painted base is cached by the scene.
// For moving machinery, cache the frame and move just the carried part.
const tau=2*Math.PI;
const black='#0d1020',night='#182338',iron='#425067',rust='#a64934',amber='#ffb440';
const ivory='#ffe7ac',ice='#a6ecff',aqua='#31ead9',white='#efffff',red='#ff5444';
function scatter(seed) {
  return ()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
}
function box(c,x,y,w,h,fill) {
  c.fillStyle=fill;
  c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));
}
function shape(c,points,color,width=0) {
  c.beginPath();
  for(const [x,y] of points)c.lineTo(x,y);
  if(width) { c.lineWidth=width;c.strokeStyle=color;c.stroke(); }
  else { c.fillStyle=color;c.fill(); }
}
function oval(c,x,y,rx,ry,fill,edge,width=2) {
  c.beginPath();c.ellipse(x,y,rx,ry,0,0,tau);
  if(fill) { c.fillStyle=fill;c.fill(); }
  if(edge) {c.lineWidth=width;c.strokeStyle=edge;c.stroke();}
}
function gradient(c,x,y,w,h,colors,horizontal=false) {
  const g=c.createLinearGradient(x,y,x+(horizontal?w:0),y+(horizontal?0:h));
  colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));
  box(c,x,y,w,h,g);
}
function glow(c,x,y,r,color) {
  const g=c.createRadialGradient(x,y,0,x,y,r);
  g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+'00');
  box(c,x-r,y-r,2*r,2*r,g);
}
function panel(c,x,y,w,h,fill) {
  box(c,x-3,y-3,w+6,h+6,black);box(c,x,y,w,h,fill);
  box(c,x,y,w,2,'#eeffff74');box(c,x,y+h-3,w,3,'#020a224e');
  for(const u of [x+3,x+w-6])for(const v of [y+3,y+h-6])box(c,u,v,3,3,black);
}
function danger(c,x,y,w,h,color=amber) {
  box(c,x,y,w,h,black);
  for(let i=3;i<w-17;i+=19)shape(c,[[x+i,y+h-2],[x+i+8,y+2],[x+i+17,y+2],[x+i+9,y+h-2]],color);
}
function route(c,layout,layers,detail) {
  c.save();
  c.lineCap=c.lineJoin='round';
  for(const [offset,color] of layers) {
    for(const p of layout.paths)shape(c,p.points,color,p.width+offset);
  }
  c.restore();
  for(const p of layout.paths) {
    for(let i=1;i<p.points.length;i++) {
      const [x,y]=p.points[i-1],[u,v]=p.points[i];
      const n=Math.hypot(u-x,v-y);
      if(n<36)continue;
      c.save();c.translate(x,y);c.rotate(Math.atan2(v-y,u-x));
      // Leave the painted junction underneath visible at each end.
      const inset=Math.min(19,n*.19);
      c.translate(inset,0);detail(n-2*inset,p.width/2,p.id);
      c.restore();
    }
  }
}
function ground(paint) {
  return (ctx,d,layout)=>{
    ctx.save();ctx.translate(0,FOOT);
    paint(ctx,d.worldW,d.worldH,layout);
    ctx.restore();
  };
}
function terrain(layout) {
  return layout.landmarks.filter(b=>b.kind==='plinth' && !b.id.startsWith('outer-'));
}
function building(paint,animate) {
  const stores=new WeakMap();
  return (ctx,d,b,time,{player,reducedMotion}={})=>{
    if(b.kind==='plinth')return;
    let store=stores.get(ctx);
    if(!store) {store=new Map(); stores.set(ctx,store);}
    const id=b.opened?'open':b.id;
    let tile=store.get(id);
    const mid=Math.ceil(b.w/2)+64;
    if(!tile && ctx.canvas?.ownerDocument) {
      const surface=ctx.canvas.ownerDocument.createElement('canvas');
      surface.width=2*mid;surface.height=360;
      const pen=surface.getContext('2d');
      if(pen) {
        pen.translate(mid,300);
        paint(pen,b,b.w/2);
        store.set(id,surface);tile=surface;
      }
    }
    ctx.save();ctx.translate(b.x,b.y+FOOT+b.h/2);
    if(player && player.y<b.y && player.y>b.y-235 && Math.abs(player.x-b.x)<b.w/2+17)ctx.globalAlpha*=.38;
    if(!b.opened)oval(ctx,3,-4,b.w*.54,17,'#02051794');
    if(tile)ctx.drawImage(tile,-mid,-300);
    else paint(ctx,b,b.w/2);
    if(animate)animate(ctx,b,b.w/2,reducedMotion?0:time);
    ctx.restore();
  };
}

// A refugee convoy on a viaduct. Faded asphalt cuts across the seams
// of the collapsed concrete slabs. A patched canopy pulls at its lines.
function viaduct(c,w,h,l) {
  const rand=scatter(973);
  gradient(c,0,-FOOT,w,h,['#414149','#917467','#755c57','#665754']);
  for(let y=-72;y<h;y+=83) for(let x=0;x<w;x+=120) {
    box(c,x,y,118,81,rand()<.5?'#dfa36a30':'#302a382f');
    box(c,x,y,119,2,'#d7c7a132');box(c,x,y+80,118,2,'#30262e6a');
    for(let i=0;i<13;i++)box(c,x+rand()*100,y+rand()*78,rand()*8+2,2,i%2?'#36242a55':'#fbb67650');
    if(rand()<.4)shape(c,[[x,y],[x+38,y+34],[x+31,y+48],[x+63,y+81]],'#272a38a3',3);
  }
  for(const b of terrain(l)) {
    const x=b.x-b.w/2,y=b.y-b.h/2;
    gradient(c,x,y,b.w,b.h,['#141729','#362333','#675658']);
    for(let i=0;i<b.w;i+=19) {
      const v=y+rand()*24,u=x+i;
      box(c,u,v,17,5,'#40262c');
      shape(c,[[u,y],[u+11,v+26],[u+6,v+33]],'#d37544',3);
      if(i%2===0)box(c,u,y+22,8,b.h-32,'#232338');
      const bottom=y+b.h;
      shape(c,[[u,bottom],[u+7,bottom-19*rand()],[u+17,bottom-5]],'#97816e');
    }
    for(let i=0;i<3;i++) {
      const v=y+15+rand()*(b.h-45);
      shape(c,[[x,v],[x+b.w*.55,v+28],[x+b.w,v+4]],inkRoad,4);
    }
  }
  route(c,l,[[26,'#26263564'],[14,'#282638'],[9,'#b99c76'],[4,'#615760'],[0,inkRoad]],(n,r)=>{
    for(let i=0;i<n*.45;i++)box(c,rand()*n,rand()*r*2-r,2+rand()*6,1+rand()*2,rand()<.5?'#b9987842':'#2425366b');
    for(let x=7;x<n-13;x+=23) {
      for(const s of [-1,1])box(c,x,s*(r-5),19,2,'#f8d6a4b8');
      if(x%2 && r>34)box(c,x+2,-1,18,3,'#f8bd5ccc');
    }
    for(let x=45;x<n-30;x+=103) {
      shape(c,[[x,-r+1],[x+6,-7],[x+2,7],[x+13,r-2]],'#282738',2);
      if(r>39)for(const y of [-r+2,r-2])box(c,x,y-3,7,5,ivory);
    }
  });
  for(let i=0;i<420;i++) {
    const x=rand()*w,y=rand()*h;
    for(let j=0;j<7;j++)box(c,x+rand()*35,y+rand()*13,1+rand()*9,3,j%2?'#3b2e3770':'#b68e686f');
  }
  // Old keep-clear hatch in the highway crossing.
  c.save();c.translate(820,760);c.rotate(-.05);
  box(c,-102,-53,204,106,inkRoad);
  for(let x=-93;x<=93;x+=31)shape(c,[[x-24,44],[x+24,-44]],'#d3a25d',6);
  for(const s of [-1,1])box(c,-111,s*47,222,4,'#fad891');
  c.restore();
}
const inkRoad='#484550';
function tyre(c,x,y,r) {
  oval(c,x,y,r,r,'#272336',black,4);
  oval(c,x,y,r*.68,r*.68,'#665760','#a68266',2);
  oval(c,x,y,r*.36,r*.36,night,black,2);
  for(let i=0;i<5;i++) {
    const a=tau*i/5;
    box(c,x+r*Math.cos(a)*.5-1,y+r*Math.sin(a)*.5,2,2,ivory);
  }
}
function vehicle(c,b,r) {
  const bus=b.id==='bus',car=b.id==='car';
  const base=bus?'#c06f38':car?'#5c6872':'#447978';
  const h=car?65:bus?102:114;
  const bottom=car?14:21, top=-h+4;
  for(const s of [-1,1])tyre(c,s*r*.65,-bottom,car?13:22);
  if(bus)tyre(c,-r*.32,-bottom,22);
  const nose=[[-r,-bottom-8],[-r,top+9],[-r+9,top],[r*.52,top],[r*.84,top+h*.39],[r,top+h*.48],[r,-bottom-9]];
  shape(c,nose,black,9);shape(c,nose,base);
  const band=-bottom-19;
  box(c,-r,band,b.w,8,'#282537');box(c,-r,band,b.w,2,'#e4ad66');
  const count=bus?6:car?2:4,windowW=(r*1.35-8)/count;
  for(let i=0;i<count;i++) {
    const x=-r+8+i*windowW;
    const frame=h*.31;
    box(c,x,top+8,windowW-5,frame,black);
    gradient(c,x+3,top+11,windowW-11,frame-6,['#274454','#46778a']);
    shape(c,[[x+5,top+frame+3],[x+12,top+11],[x+20,top+11],[x+12,top+frame+3]],'#effff960');
    if(!car && i%3===0) {
      shape(c,[[x-3,top+frame],[x+windowW,top+14]],'#80553e',8);
      shape(c,[[x-3,top+frame-3],[x+windowW,top+11]],'#d59956',3);
    }
  }
  shape(c,[[r*.43,top+9],[r*.52,top+9],[r*.78,top+h*.42],[r*.43,top+h*.42]],'#142a3b');
  shape(c,[[r*.47,top+13],[r*.62,top+h*.35]],'#74b2c2',3);
  if(!car) {
    panel(c,-r*.17,top+5,r*.46,h-38,'#a95737');
    lanternStrip(c,-r*.1,top+14,r*.32,19,ice);
    box(c,r*.16,-51,10,3,ivory);
    for(let i=0;i<3;i++)box(c,r*.48,-61+6*i,r*.23,4,black);
    box(c,-r+4,top-5,r*1.57,6,black);
    for(let i=0;i<3;i++) {
      const x=-r+16+i*35;
      panel(c,x,top-26,32,20,i%2?'#686444':'#925a42');
      box(c,x+8,top-26,4,20,black);box(c,x+22,top-26,3,20,black);
    }
    box(c,r*.24,top-13,24,9,'#872e2c');box(c,r*.24+4,top-14,13,5,red);
    const rand=scatter(b.x);
    for(let i=0;i<38;i++) {
      const px=15-r+rand()*r*.63,py=-44-rand()*12;
      box(c,px,py,rand()*4+2,2,i%2?'#26253393':'#c9824694');
    }
    if(b.id==='van') {
      box(c,-41,-116,6,56,black);
      for(let j=0;j<4;j++)box(c,-64,j*14-112,49,5,'#74684f');
      shape(c,[[r-32,-65],[r-50,-52],[r-32,-40]],amber,4);
      shape(c,[[-55,top-30],[-60,top-48],[-37,top-54],[-33,top-31]],'#3c4f59');
      shape(c,[[-58,top-43],[-38,top-49]],ivory,3);
      box(c,-75,top-37,77,5,black);
    } else if(bus) {
      box(c,26-r,-57,80,5,'#f3d37e');
      box(c,26-r,-47,80,4,'#73423d');
    }
  }
  box(c,r-7,-bottom-20,13,7,ivory);box(c,r-11,-bottom-10,19,6,black);
  box(c,-r-3,-bottom-17,6,8,red);
}
function lanternStrip(c,x,y,w,h,color) {
  box(c,x-2,y-2,w+4,h+4,black);
  gradient(c,x,y,w,h,['#223344',color]);
  for(let u=x+9;u<x+w-3;u+=10)box(c,u,y,2,h,black);
}
function camp(c,b,r) {
  const high=b.id==='canopy',height=high?114:84;
  for(const s of [-1,1]) {
    const x=s*(r-12);
    panel(c,x-6,-height-25,12,height+22,'#ac7657');
    box(c,x-9,-height-15,18,7,night);
    box(c,x-9,-22,18,6,'#bec08d');
  }
  gradient(c,8-r,-height,b.w-16,height-6,['#27283a','#202637','#100f1f']);
  const rand=scatter(b.x);
  for(let x=15-r;x<r-11;x+=10) {
    const size=11+rand()*24;
    box(c,x,-size-9,8,size,rand()>.5?'#78513b':'#476970');
    box(c,x,-size-9,8,2,ivory);
  }
  panel(c,12-r,-19,b.w-24,16,'#864535');
  for(let j=0;j<2;j++) {
    const y=-height+10+j*19;
    shape(c,[[12-r,y],[0,y+23],[r-13,y]],black,3);
    for(let x=27-r;x<r-17;x+=21) {
      const v=y+23*(1-Math.abs(x)/(r-12));
      box(c,x-2,v,5,9,j%2?amber:ivory);glow(c,x,v+5,16,'#ffb44069');
    }
  }
  if(high) {
    for(const s of [-1,1]) {
      const x=s*(r-8);
      shape(c,[[x,-105],[s*97,-46],[x,-8]],'#7a543e',7);
      box(c,x-4,-141,8,98,iron);
      box(c,x-7,-87,14,24,black);
      box(c,x-5,-84,10,16,amber);
      glow(c,x,-76,27,'#ffb0407b');
    }
    box(c,-68,-53,136,18,black);
    danger(c,-63,-52,128,15);
    panel(c,-35,-86,70,26,'#424e66');
    for(let i=-1;i<=1;i++)shape(c,[[i*18-6,-67],[i*18,-78],[i*18+6,-67]],aqua,4);
  } else panel(c,-25,-51,51,32,'#80533d');
}
function overpassProp(c,b,r) {
  if(b.id==='pass') {
    for(const s of [-1,1]) {
      const x=s*46;
      panel(c,x-9,-49,18,48,'#99523b');
      box(c,x-5,-53,10,7,b.opened?aqua:amber);
    }
    if(!b.opened) {
      danger(c,-53,-45,106,21,ivory);
      box(c,-48,-16,96,7,'#994835');
    }
  } else if(b.kind==='kiosk')vehicle(c,b,r);
  else if(b.kind==='stacks')camp(c,b,r);
  else if(b.id==='wheels'||b.id==='spares') {
    for(let i=0;i<4;i++) {
      const x=(i%2-1)*r*.5;
      box(c,x-r*.6,-21*i-20,r*1.3,21,black);
      for(let j=-2;j<=2;j++)box(c,x+j*r*.25,-21*i-19,4,18,iron);
    }
    tyre(c,10,-29,26);
  } else {
    gradient(c,-r*.58,-73,r*1.16,67,['#552f36','#d86936','#632f37'],true);
    oval(c,0,-73,r*.58,9,rust,black,3);
    for(const y of [-59,-26,-9])panel(c,-r*.6,y,r*1.2,6,'#735d58');
    danger(c,-r*.54,-51,r*1.07,15);
  }
}
function fabric(c,b,r,t) {
  if(b.kind!=='stacks')return;
  const large=b.id==='canopy';
  const lift=large?109:82;
  const drape=(i)=>{
    const u=i/5,wave=Math.sin(t*2.35+i*.7+b.x)*3;
    return [r*u,-lift-8+wave+4*(1-u*u)];
  };
  for(let i=-5;i<5;i++) {
    const a=drape(i),z=drape(i+1);
    const top=u=>[u*r*.85+3*Math.sin(t),-lift-(large?63:36)+Math.pow(u,2)*(large?37:16)];
    const p=[a,top(i/5),top((i+.5)/5),top((i+1)/5),z,[(a[0]+z[0])/2,a[1]+6]];
    shape(c,p,i%3===0?'#ead9af':large?'#da6339':'#69816e');
    shape(c,p,'#553c3a',2);
    shape(c,[p[1],p[2],p[3]],ivory,3);
  }
  for(const s of [-1,1])shape(c,[drape(s*5),[s*(r-15),-22]],'#c5a36d',2);
}
function wind(c,d,l,t,{reducedMotion}={}) {
  if(reducedMotion)t=0;
  for(let i=0;i<120;i++) {
    const x=(i*947+t*(36+i%34))%d.worldW,y=i*223%d.worldH+5*Math.sin(i+t);
    box(c,x,y,6+i%9,2,'#ffce8b80');
  }
}

// On the circuit board, the only curved lines are component leads,
// solder pools and the silk threads draped over the edges of the board.
const copper='#c67545', porcelain='#ede3b8', solder='#9aadb8';
function pad(c,x,y,r) {
  oval(c,x,y,r,r*.75,'#915039','#512638',4);
  oval(c,x,y,r*.83,r*.59,'#543846','#ffc577',3);
  oval(c,x,y,r*.48,r*.36,'#10333a',solder,3);
  oval(c,x-1,y-2,r*.27,r*.19,'#031721');
}
function pcb(c,w,h,l) {
  const rand=scatter(7191);
  gradient(c,0,-FOOT,w,h,['#073331','#135344','#0c4d42','#073440']);
  for(let x=28;x<w;x+=105)for(let y=13;y<h;y+=120) {
    const start=rand()*53,reach=rand()*104+48;
    for(let i=0;i<3;i++) {
      const px=x+i*10;
      const trace=[[px,y+start],[px,y+start+32],[px+27,y+start+59],[px+27,y+start+reach]];
      shape(c,trace,'#062f2db3',7);shape(c,trace,'#2c886a',2);
      box(c,px-2,y+start,5,5,'#59ab79');
      if(!i)oval(c,px+27,y+start+reach,6,6,'#04302f','#89a972',2);
    }
    for(let i=0;i<10;i++)box(c,x+rand()*73,y+rand()*98,2,2,'#b1eca569');
  }
  for(const b of terrain(l)) {
    box(c,b.x-b.w*.5,b.y-b.h*.5,b.w,b.h,'#164746');
    for(let x=-b.w/2+21;x<b.w/2;x+=36)for(let y=-b.h/2+19;y<b.h/2;y+=37) {
      pad(c,b.x+x,b.y+y,16);
    }
  }
  route(c,l,[[21,'#063333'],[15,'#2d8967'],[10,'#482835'],[4,'#f3bf75'],[0,copper],[-10,'#573236'],[-15,'#cb7343']],(n,r)=>{
    for(let x=12;x<n-13;x+=35) {
      for(const s of [-1,1])box(c,x,s*(r-8),6,2,ivory);
      if(x%2 && r>29) {
        box(c,x-4,-7,14,14,'#794039');box(c,x-3,-6,12,12,'#ca8452');
        box(c,x,-3,6,6,'#f2b66e');
      }
    }
    if(n>430)pad(c,n*.49,0,r*.54);
  });
  for(const [x,y] of [[102,245],[476,550],[854,550],[1068,585],[1298,812],[1740,812],[1740,245],[725,1040]])pad(c,x,y,32);
  c.save();c.translate(820,758);c.scale(1,.75);
  oval(c,0,0,89,89,'#8e4835',black,6);oval(c,0,0,78,78,'#dd9956',ivory,4);
  for(let i=0;i<12;i++) {
    box(c,-8,-76,16,23,'#8b463b');box(c,-6,-74,12,17,porcelain);
    c.rotate(tau/12);
  }
  pad(c,0,0,49);
  c.restore();
  // Filaments hang over the low solder islands only.
  for(const b of terrain(l)) {
    c.save();c.translate(b.x,b.y);c.scale(b.w/2,b.h/2);
    for(let j=0;j<7;j++) {
      const a=j*tau/7;
      shape(c,[[0,0],[Math.cos(a),Math.sin(a)]],'#def8ff88',.023);
      for(let f=.25;f<1;f+=.24) {
        const v=u=>[f*Math.cos(u),f*Math.sin(u)];
        shape(c,[v(a),v(a+tau/7)],'#def8ff8d',.014);
      }
    }
    c.restore();
  }
}
function legs(c,r,h) {
  for(const s of [-1,1]) {
    const x=s*(r-12);
    for(let y=-h+12;y<-10;y+=21) {
      const lead=[[x-s*12,y],[x,y],[x+s*6,y+9],[x+s*13,y+9]];
      shape(c,lead,black,13);shape(c,lead,solder,9);
      shape(c,lead,white,2);
    }
  }
}
function microchip(c,b,r) {
  const h=b.id==='memory'?141:108;
  legs(c,r,h);
  panel(c,-r+18,-h,b.w-36,h-5,'#131d29');
  const cap=[[-r+25,-h+18],[-r+36,-h+6],[r-36,-h+6],[r-24,-h+18],[r-24,-25],[r-37,-13],[-r+36,-13],[-r+25,-26],[-r+25,-h+18]];
  shape(c,cap,iron);shape(c,cap,'#74828b',3);
  panel(c,-r+32,-h+17,b.w-64,h-42,'#202735');
  if(b.id==='quartz') {
    gradient(c,37-r,-h+24,b.w-74,h-56,['#718aa7','#efe6cf','#617c91']);
    for(let i=-1;i<=1;i++)oval(c,i*51,-57,13,9,iron,white);
  } else if(b.id==='pins') {
    for(let y=-h+24;y<-28;y+=21)panel(c,-10,y,20,11,copper);
  } else {
    for(let x=44-r;x<r-42;x+=10) {
      const y=-h+23;
      box(c,x,y,4,10,porcelain);box(c,x,-44,4,10,porcelain);
    }
    for(let j=-1;j<=1;j++) {
      const x=j*54;
      box(c,x-25,-104,49,49,black);box(c,x-22,-101,43,43,'#675244');
      for(let i=0;i<5;i++) {
        const u=x-18+i*8;
        box(c,u,-97,5,33,i%2?'#b49652':'#6dc8a5');
        box(c,u,-92+3*i,5,4,white);
      }
    }
    oval(c,51-r,-90,7,7,aqua,black);
  }
}
function cap(c,x,r,h,color) {
  oval(c,x,-15,r,13,'#273445',black,4);
  gradient(c,x-r,-h,r*2,h-15,[black,color,'#b1e2c3',color,black],true);
  box(c,x-r+7,-h,5,h-19,'#efffff6f');
  oval(c,x,-h,r,14,solder,black,4);oval(c,x,-h,r-8,11,'#e1e6d3','#8594ac');
  for(const s of [-1,1])shape(c,[[x+s*r*.47,-h-7],[x-s*r*.47,-h+7]],iron,2);
  for(const y of [-36,-23])box(c,x-r,y,r*2,4,night);
}
function redLight(c,r,h,color) {
  for(const s of [-1,1])panel(c,s*r*.46-5,-45,10,43,solder);
  const lens=-h+r*.78;
  oval(c,0,-39,r,15,'#4d192e',black,4);
  gradient(c,-r+5,lens,2*r-10,-lens-40,['#561f3e',color,'#e5504a','#5f122c'],true);
  oval(c,0,lens,r-5,r*.84,color);
  oval(c,-r*.23,lens-8,r*.4,r*.35,ivory);
  shape(c,[[-r*.67,lens+4],[-r*.41,lens+31],[r*.24,lens+36],[r*.39,lens+23]],'#ff988d',4);
  box(c,-r*.32,lens+4,7,-lens-47,'#ffa67291');
  box(c,r*.31,lens+7,7,-lens-53,'#86344388');
  oval(c,r*.36,lens-11,6,6,'#ffd3cb');
  box(c,5-r,-50,2*r-10,6,'#ffb566');
  glow(c,0,lens,r+33,color+'80');
}
function circuitProp(c,b,r) {
  if(b.kind==='stacks')microchip(c,b,r);
  else if(b.id==='led')redLight(c,r-6,156,'#ff3936');
  else if(b.id==='capacitor') {
    cap(c,-27,34,152,'#367cd2');cap(c,30,31,116,'#2047b9');
  } else if(b.id==='diodes')redLight(c,r-5,98,'#ff7925');
  else if(b.id==='jumper') {
    for(const s of [-1,1])panel(c,s*29-12,-68,24,64,solder);
    panel(c,-47,-94,94,58,'#b93c4c');panel(c,-30,-70,60,27,'#681b35');
    for(let x=-26;x<=26;x+=9)box(c,x,-86,4,12,'#ff8065');
  } else if(b.id==='pass') {
    for(const s of [-1,1]) {
      const x=s*(r-10);
      panel(c,x-8,-74,16,69,solder);
      box(c,x-6,-65,12,12,b.opened?aqua:red);
      if(b.opened)box(c,x-6,-97,11,26,copper);
    }
    if(!b.opened) {
      panel(c,-r,-60,b.w,36,'#ae653f');
      for(let i=-3;i<=3;i++)box(c,12*i-3,-57,6,30,ivory);
    }
  } else if(b.id==='jack') {
    const h=130;
    panel(c,-r,-h,b.w,h-2,solder);
    for(const s of [-1,1]) {
      panel(c,47*s-40,-116,80,87,'#223644');
      box(c,47*s-32,-101,64,50,black);
      for(let i=0;i<6;i++)box(c,47*s-27+i*10,-99,5,32,amber);
      box(c,47*s-13,-51,26,10,black);
    }
    for(const s of [-1,1])box(c,s*90-7,-23,14,8,aqua);
  } else {
    panel(c,-r,-28,b.w,20,solder);
    const count=Math.floor(b.w/16);
    for(let i=0;i<count;i++) {
      const x=-r+11+i*16;
      panel(c,x-6,-88,13,68,i%3===0?'#eabd76':'#b95131');
      box(c,x-4,-85,4,58,ivory);
    }
    if(b.id==='fusible')box(c,-r,-54,b.w,12,iron);
  }
}
function current(c,d,l,t,{reducedMotion}={}) {
  if(reducedMotion)t=0;
  c.save();c.translate(0,FOOT);
  for(const p of l.paths) {
    if(p.id.startsWith('outer-'))continue;
    for(let i=1;i<p.points.length;i++) {
      const [x,y]=p.points[i-1],[u,v]=p.points[i],n=Math.hypot(u-x,v-y);
      if(n<95)continue;
      const f=((t*116+i*41)%n)/n,a=x+(u-x)*f,b=y+(v-y)*f;
      glow(c,a,b,16,'#ffe2a184');box(c,a-3,b-3,6,6,ivory);
    }
  }
  c.restore();
}

// Basalt, charred wood and iron. Raised causeways ring the glowing
// reservoirs. The central threshold is visible from both lower bridges.
const basalt='#372737',ore='#843d32',fire='#ff7633',molten='#ffcc5d';
function coals(c,b,rand) {
  const x=b.x-b.w*.5,y=b.y-b.h*.5;
  box(c,x,y,b.w,b.h,black);
  gradient(c,x+6,y+6,b.w-12,b.h-12,['#70222b','#fe5c11','#ffad31','#c3341e']);
  for(let i=0;i<b.w;i++) {
    const u=x+6+rand()*(b.w-21),v=y+7+rand()*(b.h-16);
    box(c,u,v,3+rand()*11,3,i%2?molten:'#b21e19');
  }
  for(const s of [-1,1]) {
    const v=s<0?y:y+b.h;
    for(let i=0;i<b.w-17;i+=15) {
      const px=x+i;
      const rock=[[px,v],[px+2,v-s*11],[px+13,v-s*rand()*26],[px+22,v]];
      shape(c,rock,basalt);shape(c,rock,black,3);
    }
  }
}
function lavaFloor(c,w,h,l) {
  const rand=scatter(720);
  gradient(c,0,-FOOT,w,h,['#260c23','#6c2922','#401721']);
  for(let y=-66;y<h;y+=46)for(let x=-46;x<w;x+=62) {
    const u=x+((y+66)%92===0?0:31);
    const tile=[[u+3,y],[u+48,y+2],[u+60,y+8],[u+58,y+37],[u+48,y+44],[u+11,y+42],[u,y+36],[u,y+9]];
    shape(c,tile,rand()<.4?'#31212c':'#3e2d38');shape(c,tile,black,2);
    shape(c,tile.slice(0,3),'#77423e',2);
    if(rand()<.24)shape(c,[[u+23,y+4],[u+17,y+14],[u+24,y+22],[u+20,y+26]],'#1c1524',2);
    for(let i=0;i<5;i++)box(c,u+rand()*41+6,y+rand()*27+5,4,2,'#170c1a8b');
  }
  for(const b of terrain(l)) {
    if(b.id!=='throat')glow(c,b.x,b.y,b.w*.95,'#ff401eaf');
    coals(c,b,rand);
  }
  route(c,l,[[21,'#120d1b'],[14,'#713530'],[9,'#bb774b'],[5,black],[0,'#705240']],(n,r)=>{
    for(let x=14;x<n-13;x+=26) {
      box(c,x,-r+1,2,r*2-2,'#35222b');box(c,x+2,-r+2,2,r*2-4,'#a7815d');
      for(const s of [-1,1])box(c,x-4,s*(r-5),8,3,'#20141f');
      if(x%52===14)box(c,x,-3,25,2,'#392933');
      for(let j=0;j<5;j++)box(c,x+5+rand()*14,rand()*r*1.6-r*.8,3+rand()*4,2,'#915f47');
    }
    for(let x=44;x<n-23;x+=86)for(const s of [-1,1]) {
      const y=s*(r+4);
      box(c,x-9,y-5,17,10,black);box(c,x-6,y-2,11,4,fire);
      glow(c,x,y,18,'#ff591961');
    }
  });
  // An eight-sided iron grate over the lower crucible.
  c.save();c.translate(820,760);c.scale(1,.74);
  const corners=Array.from({length:9},(_,i)=>[105*Math.cos((i+.5)*tau/8),105*Math.sin((i+.5)*tau/8)]);
  shape(c,corners,basalt);shape(c,corners,black,9);shape(c,corners,'#af7346',3);
  oval(c,0,0,73,73,black,ore,6);
  for(let i=0;i<8;i++) {
    shape(c,[[-21,-53],[-8,-67],[10,-57],[6,-17]],fire);
    shape(c,[[3,-29],[1,-56],[-12,-50]],molten);
    panel(c,-6,-93,12,15,'#875546');c.rotate(tau/8);
  }
  oval(c,0,0,20,20,black,ore,3);glow(c,0,0,91,'#ef38176e');c.restore();
}
function masonry(c,x,y,w,h,rand) {
  box(c,x-3,y-3,w+6,h+6,black);
  const n=Math.ceil(h/17),rh=h/n;
  for(let j=0;j<n;j++) {
    const v=y+rh*j;
    box(c,x,v,w,rh-2,rand()<.45?'#574353':'#704e48');
    box(c,x,v,w,2,'#a57a5a');
    for(let i=11+(j%2)*18;i<w;i+=36)box(c,x+i,v,2,rh,black);
    for(let i=0;i<5;i++)box(c,x+rand()*(w-7),v+3+rand()*(rh-5),5,2,'#32263486');
  }
}
function lancet(c,x,y,r,h,fill,edge) {
  const pts=[[x-r,y],[x-r,y-h*.62],[x-r*.68,y-h*.85],[x,y-h],[x+r*.68,y-h*.85],[x+r,y-h*.62],[x+r,y]];
  shape(c,pts,fill);
  if(edge)shape(c,pts,edge,4);
}
function redArch(c,r,major) {
  const rand=scatter(411),h=major?168:128;
  const wall=r*.62;
  for(const s of [-1,1]) {
    const x=s*(r-24);
    masonry(c,x-21,-h+31,42,h-32,rand);
    for(let j=0;j<3;j++)panel(c,x-25,-h+38+j*(h-61)*.5,50,12,'#64413d');
    const horn=[[x-20,-h+24],[x+5*s,-h-21],[x+20,-h+24]];
    shape(c,horn,'#896349');shape(c,horn,black,4);
  }
  lancet(c,0,-2,wall+13,h+15,black,black);
  lancet(c,0,-3,wall+8,h+9,'#5b222b','#c5844c');
  lancet(c,0,-5,wall-2,h-2,'#cc331f',black);
  for(let i=0;i<5;i++)lancet(c,0,-6,wall-8-i*wall*.12,h-14-i*17,i%2?'#310d24':'#6d151e',i%2?'#9b1831':fire);
  for(const s of [-1,1]) {
    for(let j=0;j<3;j++) {
      const x=s*(17+j*20),y=-h-4+7*j;
      const claw=[[x-9,y],[x+9,y],[x-3*s,y+30-j*4]];
      shape(c,claw,ivory);shape(c,claw,black,2);
    }
  }
  const crown=[[0,-h-19],[17,-h-4],[0,-h+21],[-17,-h-4],[0,-h-19]];
  shape(c,crown,ore);shape(c,crown,black,5);
  shape(c,[[0,-h-11],[6,-h-3],[0,-h+9],[-6,-h-3]],molten);
  for(let i=0;i<3;i++) {
    const w=wall+5+i*8;
    box(c,-w,-16+6*i,w*2,8,black);box(c,-w,-16+6*i,w*2,3,'#a26947');
  }
}
function brazier(c,b,r) {
  const wide=Math.min(48,r),h=b.id==='gargoyle'?76:91,rand=scatter(b.x);
  masonry(c,-wide*.58,-h,wide*1.16,h,rand);
  for(let j=0;j<3;j++) {
    const w=wide-j*6;
    panel(c,-w,-8-j*9,2*w,7,'#723d37');
  }
  panel(c,-wide,-h,wide*2,20,'#9b6447');
  for(let i=-1;i<=1;i++) {
    const x=i*wide*.65;
    shape(c,[[x-5,-h],[x,-h-22],[x+5,-h]],black);
  }
  shape(c,[[0,-h+23],[12,-h+37],[0,-h+54],[-12,-h+37],[0,-h+23]],'#ef7840',3);
}
function chains(c,r,y) {
  for(const s of [-1,1])for(let i=0;i<7;i++) {
    const x=s*r*(.6+i*.11),v=y+i*7;
    oval(c,x,v,5,7,null,black,5);
    oval(c,x,v,5,7,null,i%2?'#a07660':'#73606a',2);
  }
}
function gateProp(c,b,r) {
  if(b.id==='pass') {
    for(const s of [-1,1]) {
      const x=s*(r-8);
      panel(c,x-9,-84,18,80,'#8e5943');
      oval(c,x,-78,9,9,b.opened?aqua:fire,black,3);
    }
    if(!b.opened) {
      for(let i=-2;i<=2;i++) {
        const x=i*17;
        box(c,x-4,-67,8,48,iron);
        shape(c,[[x-7,-26],[x+7,-26],[x,-3]],'#b49d7d');
      }
      panel(c,-47,-57,94,12,'#774b3d');
    }
  } else if(b.id==='watch') {
    masonry(c,6-r,-111,b.w-12,106,scatter(b.x));
    for(let i=0;i<5;i++) {
      const x=17-r+i*(b.w-26)/5;
      panel(c,x,-128,18,24,'#755044');
      box(c,x+3,-128,11,4,'#cca77e');
    }
    for(const s of [-1,1]) {
      lancet(c,s*39,-29,18,56,black,'#93634e');
      lancet(c,s*39,-30,10,46,fire,ore);
      box(c,s*39-2,-81,4,50,black);
    }
    panel(c,-r,-18,b.w,16,ore);
  } else if(b.id==='east') {
    const rand=scatter(b.x);
    masonry(c,10-r,-87,b.w-20,84,rand);
    for(const s of [-1,1]) {
      masonry(c,s*(r-22)-17,-104,34,101,rand);
      const x=s*(r-22);
      shape(c,[[x-15,-105],[x,-139],[x+15,-105]],'#c5a781');
    }
    for(let i=-1;i<=1;i++) {
      const x=i*45;
      panel(c,x-18,-92,36,73,basalt);
      const h=i*8;
      shape(c,[[x-9,-62+h],[x,-79],[x+11,-50],[x-8,-36+h],[x+8,-29]],fire,4);
      glow(c,x,-53,33,'#f44e2e5b');
    }
  } else if(b.id==='furnace'||b.id==='bone')redArch(c,r,b.id==='furnace');
  else {
    brazier(c,b,r);
    if(b.id==='shackle'||b.id==='westPyre')chains(c,r,-80);
    if(b.id==='eastPyre'||b.id==='gargoyle') {
      for(const s of [-1,1]) {
        const horn=[[s*25,-53],[s*(r+6),-71],[s*(r+12),-104],[s*(r-11),-83],[s*25,-83]];
        shape(c,horn,'#997459');shape(c,horn,black,3);
      }
    }
  }
}
function pyres(c,b,r,t) {
  if(b.id==='furnace'||b.id==='bone') {
    const z=4*Math.sin(t*2+b.x);
    glow(c,0,-49+z,61+z,'#fc2b24a1');
    oval(c,0,-55+z,6,14+z,molten,'#fa4716');
  } else if(b.kind==='turbine') {
    const y=b.id==='gargoyle'?-76:-91;
    glow(c,0,y-16,65,'#ef3b11b9');
    for(let i=-2;i<=2;i++) {
      const x=i*r*.23,v=y-(30+9*Math.sin(5*t+i+b.x))*(1-Math.abs(i)*.15);
      shape(c,[[x-7,y],[x-10,y-12],[x+4*Math.sin(4*t+i),v],[x+9,y-10],[x+7,y]],i%2?fire:molten);
    }
    box(c,-r*.54,y-4,r*1.08,4,ivory);
  }
}
function embers(c,d,l,t,{reducedMotion}={}) {
  if(reducedMotion)t=0;
  c.save();c.translate(0,FOOT);
  for(const b of terrain(l))for(let j=0;j<b.w/9;j++) {
    const x=b.x-b.w*.5+7+(j*73)%(b.w-14);
    const y=b.y+b.h*.4-(j*41+t*23)%(b.h*.73+52);
    box(c,x+4*Math.cos(j+t),y,3,j%3+3,j%2?'#ff9b37c3':'#ffce658a');
  }
  c.restore();
}

// A moving slice of a house hangs between the two assembly arms.
// Concrete rails follow the freight belts and double back through the
// gap in the elevated crossfeed once both control stations are active.
const safety='#ed792e',factoryWhite='#dcddd2',factoryBlue='#426e8a';
function machinePit(c,b) {
  const x=b.x-b.w*.5,y=b.y-b.h*.5;
  box(c,x,y,b.w,b.h,night);
  for(let i=0;i<6;i++) {
    const w=b.w-i*10,h=b.h-i*14;
    if(h<9)break;
    const px=x+i*5,py=y+i*9;
    box(c,px,py,w,h,i%2?black:'#1b3042');
    for(const s of [-1,1])box(c,b.x+s*w*.25-6,py+1,12,2,i%2?iron:ice);
  }
  for(const s of [-1,1]) {
    const x0=s===1?x+b.w-9:x;
    box(c,x0,y,9,b.h,'#4e6770');box(c,x0+3,y,3,b.h,black);
  }
  danger(c,x,y,b.w,13);
}
function imcFloor(c,w,h,l) {
  const rand=scatter(815);
  gradient(c,0,-FOOT,w,h,['#172941','#243a50','#294453']);
  for(let y=-60;y<h;y+=58)for(let x=0;x<w;x+=105) {
    const body=rand()<.46?'#394f5f':'#324a59';
    box(c,x,y,102,55,body);box(c,x,y,102,2,'#597384');
    for(const i of [4,94])for(const j of [4,47])box(c,x+i,y+j,3,3,night);
    if(rand()>.74)for(let i=0;i<6;i++)box(c,x+12,y+10+i*7,81,3,'#1c3445');
    if(rand()<.15)box(c,x+10,y+47,34,2,ice);
  }
  for(const b of terrain(l))machinePit(c,b);
  route(c,l,[[21,black],[14,'#678599'],[10,'#b3d2c8'],[4,night],[0,'#677f86']],(n,r,id)=>{
    const main=id==='conveyor'||id==='rail'||id==='switch';
    if(main) {
      box(c,0,4-r,n,r*2-8,'#1c3041');
      for(let x=4;x<n-13;x+=16) {
        gradient(c,x,6-r,13,2*r-12,['#4a5967','#9ea8a7','#485668'],true);
        box(c,x,r-11,13,3,'#283749');
      }
    } else {
      for(let x=5;x<n-34;x+=35) {
        box(c,x,4-r,34,2*r-8,'#617782');
        box(c,x+1,4-r,2,2*r-8,'#93a9ac');
        for(const y of [6-r,r-9])for(const i of [4,26])box(c,x+i,y,3,3,night);
      }
    }
    for(let x=36;x<n-38;x+=129) {
      for(const s of [-1,1]) {
        const y=s*(r+4);
        box(c,x-14,y-3,28,6,night);box(c,x-11,y-2,22,3,main?amber:ice);
      }
    }
  });
  // An inset transfer table turns the line towards the receiving dock.
  c.save();c.translate(820,756);c.scale(1,.74);
  oval(c,0,0,99,99,night,'#91bdcf',6);
  oval(c,0,0,81,81,'#567483',black,6);
  for(let i=0;i<16;i++) {
    box(c,-10,-95,20,7,i%4===0?amber:factoryWhite);
    box(c,-3,-77,6,7,black);c.rotate(tau/16);
  }
  c.rotate(-.27);
  for(const s of [-1,1]) {
    const y=s*39;
    box(c,-64,y-5,128,10,black);box(c,-61,y-3,122,4,'#a8c6ce');
  }
  for(const x of [-30,-5,20])shape(c,[[x,-22],[x+15,0],[x,22]],ivory,9);
  c.restore();
}
function crate(c,x,y,w,h,body) {
  panel(c,x,y,w,h,body);
  const a=[[x+7,y+6],[x+w-7,y+h-6]];
  shape(c,a,black,7);shape(c,a,'#9bafb4',3);
  for(const s of [0,1])box(c,x+w*s-5,y,9,h,iron);
  box(c,x+w*.46,y+6,10,5,factoryWhite);
}
function knuckle(c,x,y,r) {
  oval(c,x,y,r,r,night,black,5);
  oval(c,x,y,r*.76,r*.76,safety,amber,2);
  oval(c,x,y,r*.52,r*.52,iron,black,3);
  for(let i=0;i<6;i++)box(c,x+Math.cos(i*tau/6)*r*.35-1,y+Math.sin(i*tau/6)*r*.35-1,3,3,white);
}
function armLink(c,x,y,u,v,r) {
  c.save();c.translate(x,y);c.rotate(Math.atan2(v-y,u-x));
  const n=Math.hypot(u-x,v-y);
  panel(c,4,-r,n-5,r*2,safety);
  box(c,9,-r+4,n-15,4,'#f9b255');
  box(c,10,r-7,n-20,5,'#aa4634');
  box(c,12,-2,n-24,4,'#683c35');
  box(c,n*.42,-r+4,15,2*r-7,black);box(c,n*.45,-r+5,4,2*r-10,ivory);
  box(c,12,r+3,n-18,8,black);box(c,17,r+5,n-29,3,ice);
  c.restore();
}
function crane(c,b,r,t) {
  const side=b.id==='handler'?1:-1;
  c.save();c.scale(side,1);
  const v=7*Math.sin(t*1.65),x=r*.89+7*Math.cos(t*1.65);
  armLink(c,-18,-46,-r*.52,-144+v,21);
  armLink(c,-r*.52,-144+v,x,-113+v,17);
  armLink(c,x,-113+v,x+17,-74+v,12);
  const cable=[[-24,-41],[-r*.74,-52],[-r*.95,-104],[-r*.72,-167+v],[-r*.24,-175+v],[x,-132+v]];
  shape(c,cable,black,6);shape(c,cable,'#61707a',2);
  knuckle(c,-18,-46,27);knuckle(c,-r*.52,-144+v,29);knuckle(c,x,-113+v,21);
  for(const s of [-1,1]) {
    const jaw=[[x+17,-76+v],[x+17+s*15,-61+v],[x+17+s*12,-42+v]];
    shape(c,jaw,black,9);shape(c,jaw,factoryWhite,4);
  }
  box(c,x+11,-77+v,12,10,ice);c.restore();
}
function house(c,w,h) {
  panel(c,-w/2,-h,w,h,factoryWhite);
  box(c,-w/2,-h,w,12,factoryBlue);
  box(c,-w/2,-11,w,12,'#61788a');
  const count=Math.floor(w/62);
  for(let j=0;j<count;j++) {
    const span=(w-10)/count,x=5-w/2+j*span;
    box(c,x,-h+15,span-3,h-29,'#9badb4');
    const height=h-42;
    gradient(c,x+5,-h+20,span-14,height,[night,'#447c91','#92e6e9']);
    shape(c,[[x+span*.49,-h+21],[x+span*.74,-h+21],[x+17,-28],[x+10,-28]],'#ffffff33');
    box(c,x+span*.49,-h+20,3,height,night);
    box(c,x+3,-h*.6,span-9,3,night);
    if(j%2)box(c,x+6,-27,span-15,5,ivory);
  }
  for(const s of [-1,1])panel(c,s*(w/2-3)-5,-h,10,h,iron);
}
function assemblyProp(c,b,r) {
  if(b.id==='front'||b.id==='lift') {
    for(const s of [-1,1]) {
      const x=s*(r-8);
      panel(c,x-9,-176,18,168,iron);
      box(c,x-4,-174,7,154,ice);
      box(c,x-2,-165,3,144,night);
    }
    for(const s of [-1,1]) {
      const x=s*(r-5);
      box(c,x-13,-168,26,13,black);
      box(c,x-9,-164,18,6,amber);
      box(c,x-7,-136,14,88,night);
      for(let i=0;i<7;i++)box(c,x-5,-132+i*11,10,5,safety);
    }
    panel(c,-r,-181,b.w,19,factoryBlue);
    danger(c,9-r,-175,b.w-18,12,safety);
    panel(c,4-r,-26,b.w-8,20,iron);
    for(let j=0;j<5;j++)box(c,14-r+j*(b.w-21)/5,-20,11,5,amber);
  } else if(b.id==='handler'||b.id==='grab') {
    panel(c,5-r,-28,b.w-10,26,iron);
    panel(c,20-r,-56,b.w-40,25,factoryBlue);
    danger(c,9-r,-22,b.w-18,15,safety);
  } else if(b.id==='pass') {
    for(const s of [-1,1]) {
      const x=s*(r-10);
      panel(c,x-10,-68,20,66,factoryBlue);
      box(c,x-4,-64,8,32,b.opened?aqua:amber);
    }
    if(!b.opened) {
      panel(c,-39,-53,78,43,iron);
      danger(c,-38,-34,76,15,safety);
    }
  } else if(b.id==='cabin')house(c,b.w-5,108);
  else if(b.id==='ram') {
    for(const s of [-1,1]) {
      panel(c,s*26-14,-133,28,124,black);
      gradient(c,s*26-12,-129,24,103,[iron,factoryWhite,night],true);
    }
    for(const y of [-136,-71,-22])panel(c,-r,y,b.w,19,safety);
  } else {
    const count=Math.max(1,Math.floor(b.w/67)),span=(b.w-4)/count;
    for(let j=0;j<count;j++) {
      const x=2-r+j*span;
      crate(c,x,-61,span,57,j%2?safety:factoryBlue);
      if(!j||b.id==='dock')crate(c,x,-113,span,48,j%2?factoryBlue:'#8c7c53');
    }
  }
}
function conveyor(c,b,r,t) {
  if(b.id==='front'||b.id==='lift') {
    const y=-48+7*Math.sin(t*1.65);
    for(const s of [-1,1]) {
      const x=s*r*.54;
      box(c,x-4,-159,8,43,black);box(c,x-2,-159,4,43,safety);
    }
    c.save();c.translate(0,y);
    house(c,b.w-40,95);c.restore();
  } else if(b.id==='handler'||b.id==='grab')crane(c,b,r,t);
}
function belt(c,d,l,t,{reducedMotion}={}) {
  if(reducedMotion)t=0;
  c.save();c.translate(0,FOOT);
  for(let i=0;i<11;i++) {
    const x=382+(i*119+t*70)%1318;
    for(let j=0;j<2;j++) {
      const u=x+j*12;
      shape(c,[[u,552],[u+9,566],[u,580]],'#f6f7ce97',4);
    }
  }
  c.restore();
}

// Tokyo-3. Hexagonal shield plates surround a faceted control block.
// Four tower cradles slide independently into the deck. Their rims,
// warning bars and shadows stay fixed when the superstructure descends.
const geored='#ee4a3e',jade='#57d8b2',plate='#42506b',purple='#75609a';
function hex(x,y,r) {
  return Array.from({length:7},(_,i)=>[x+r*Math.cos(i*tau/6),y+r*Math.sin(i*tau/6)]);
}
function cradle(c,x,y,w,h) {
  c.save();c.translate(x,y);
  for(let i=0;i<6;i++) {
    const n=w/2-i*7,m=h/2-i*5;
    const frame=[[-n+12,-m],[n-12,-m],[n,-m+12],[n,m-12],[n-12,m],[-n+12,m],[-n,m-12],[-n,-m+12],[-n+12,-m]];
    shape(c,frame,i%2?black:'#273448');
    if(!i)shape(c,frame,'#9b9ba0',3);
    if(i>1 && m>5)for(const s of [-1,1])box(c,s*n-4,-m+9,7,5,i%2?geored:amber);
  }
  for(const s of [-1,1]) {
    const v=s*(h/2-6);
    box(c,-w*.22,v-2,w*.44,4,s>0?geored:jade);
  }
  c.restore();
}
function shield(c,w,h,l) {
  const rand=scatter(3007);
  gradient(c,0,-FOOT,w,h,['#14182e','#28394f','#2a1e39']);
  for(let row=0;row<Math.ceil(w/63)+2;row++)for(let y=-85;y<h+50;y+=73) {
    const x=row*63,v=y+row%2*36.5;
    const cell=hex(x,v,41);
    shape(c,cell,rand()<.52?'#30445b':'#384e63');
    shape(c,cell,black,2);
    shape(c,cell.slice(3,6),'#63849a',2);
    for(let i=0;i<3;i++) {
      const px=x+(i-1)*15;
      box(c,px-2,v+23,4,3,'#1b243e');
    }
    if(rand()<.18) {
      shape(c,hex(x,v,23),night,2);
      shape(c,hex(x,v,18),rand()<.5?'#84c4a4':'#bb655a',2);
    }
  }
  for(const b of terrain(l))cradle(c,b.x,b.y,b.w,b.h);
  route(c,l,[[23,black],[18,'#80747f'],[11,'#211831'],[6,'#fa5d4c'],[2,'#303044'],[0,'#677085']],(n,r)=>{
    for(let x=28;x<n-12;x+=41) {
      box(c,x,-r+1,2,2*r-2,'#414057');
      box(c,x+3,-r+1,1,2*r-2,'#99a9b5');
      for(const s of [-1,1]) {
        box(c,x-12,s*(r-5),8,2,night);
        box(c,x+6,s*(r-5),9,2,night);
      }
    }
    for(let x=57;x<n-30;x+=121) {
      const p=hex(x,0,12);
      shape(c,p,'#4a4e68');shape(c,p,'#bdb6a9',2);
      box(c,x-3,-3,6,6,jade);
    }
  });
  c.save();c.translate(820,770);c.scale(1,.75);
  for(const [r,color] of [[115,black],[109,geored],[104,'#351d32'],[98,'#694d6a'],[76,'#253950'],[69,jade],[62,'#14223a']])shape(c,hex(0,0,r),color);
  for(let i=0;i<6;i++) {
    danger(c,-38,-84,76,15,'#fe975a');
    shape(c,[[0,-46],[13,-31],[0,-16],[-13,-31],[0,-46]],i%2?ice:jade,3);
    c.rotate(tau/6);
  }
  shape(c,hex(0,0,12),geored);c.restore();
}
function pyramid(c,r) {
  // Front ridge leans left, keeping the prism between the two red rails.
  const peak=[-13,-187],corner=[r-5,-57],tip=[-40,-8],left=[-r,-60];
  const base=[left,tip,corner,[r-6,-37],[-40,3],[-r,-35]];
  shape(c,base,black);
  shape(c,[peak,left,tip],'#655373');
  shape(c,[peak,tip,corner],'#34465b');
  for(const p of [left,tip,corner])shape(c,[peak,p],black,5);
  for(let j=1;j<=6;j++) {
    const p0=j%2?left:tip,p1=j%2?tip:corner;
    const u=j/7;
    const p=[p0[0]+u*(p1[0]-p0[0]),p0[1]+u*(p1[1]-p0[1])];
    shape(c,[peak,p],'#201c3888',2);
  }
  const along=(f,p)=>[peak[0]*(1-f)+p[0]*f,peak[1]*(1-f)+p[1]*f];
  for(let i=1;i<13;i++) {
    const f=i/13;
    shape(c,[along(f,left),along(f,tip),along(f,corner)],i===11?jade:'#1a263586',i===11?3:2);
  }
  shape(c,[left,peak,corner],geored,3);shape(c,[peak,tip],'#ec8e9b',2);
  shape(c,[left,tip,corner],black,9);shape(c,[left,tip,corner],red,3);
  for(const s of [-1,1]) {
    const x=s*(r-18);
    panel(c,x-10,-102,20,91,'#495573');
    box(c,x-3,-96,6,74,geored);
    box(c,x-13,-103,26,6,black);
    box(c,x-3,-115,6,11,ivory);
  }
  const x=41;
  box(c,x-30,-47,60,30,night);
  box(c,x-28,-45,56,4,jade);
  for(let i=0;i<5;i++)box(c,x-26+i*11,-38,8,18,'#478260');
  haloPeak(c);
}
function haloPeak(c) {
  box(c,-16,-194,6,10,geored);
  glow(c,-13,-188,24,'#fe5037aa');
}
function tower(c,r,h,tint,seed) {
  const rand=scatter(seed);
  const x=-r+6,w=2*r-10;
  box(c,x-2,-h,w+4,h,black);
  box(c,x,-h,w*.68,h,tint);
  box(c,x+w*.68,-h,w*.32,h,'#233348');
  for(let j=0;j<h-10;j+=12) {
    box(c,x+2,-h+5+j,w-4,9,'#122637');
    for(let i=5;i<w-8;i+=9) {
      const lit=rand();
      box(c,x+i,j-h+7,6,5,lit<.23?ivory:lit<.5?aqua:'#46677b');
    }
  }
  for(const i of [1,w*.68,w-5])box(c,x+i,-h,5,h,tint);
  box(c,x+2,-h,w-4,6,ice);box(c,x+2,-h+6,w-4,4,night);
  panel(c,x+6,-h-12,w*.66,11,'#5e667c');
  for(const a of [.28,.38,.8]) {
    box(c,x+w*a,-h-27,3,28,black);box(c,x+w*a,-h-26,3,5,red);
  }
}
function cityProp(c,b,r) {
  if(b.id==='pyramid')pyramid(c,r);
  else if(b.kind==='stacks')cradle(c,0,-19,b.w,53);
  else if(b.id==='pass') {
    for(const s of [-1,1]) {
      const x=s*(r-9);
      panel(c,x-10,-68,20,65,'#784868');
      box(c,x-5,-61,10,34,b.opened?jade:geored);
    }
    if(!b.opened) {
      panel(c,-r+16,-51,b.w-32,38,'#9a2c39');
      for(let j=-1;j<=1;j++)shape(c,[[j*23-9,-42],[j*23,-25],[j*23+9,-42]],ivory,4);
    }
  } else if(b.kind==='kiosk') {
    const h=b.id==='east'?98:72;
    const body=[[-r,-9],[-r,-h+35],[-r+36,-h],[r-36,-h],[r,-h+35],[r,-9]];
    shape(c,body,'#555272');shape(c,body,black,5);
    shape(c,body.slice(1,5),red,5);
    lanternStrip(c,11-r,-h+37,b.w-22,16,jade);
    box(c,-28,-h+14,56,8,night);
    box(c,-24,-h+16,29,3,ivory);
    danger(c,-r,-18,b.w,15,geored);
  } else {
    for(let i=-1;i<=1;i++) {
      const x=i*r*.55;
      const h=i?89:119;
      panel(c,x-9,-h+8,18,h-17,'#7c637e');
      for(let j=-h+13;j<-14;j+=10)box(c,x-12,j,24,5,j%3===0?red:plate);
      box(c,x-3,-h,6,16,amber);
    }
    panel(c,-r,-21,b.w,18,'#393951');
  }
}
function retract(c,b,r,t) {
  if(b.id==='pyramid') {
    glow(c,-13,-189,26+7*Math.cos(t*3),'#ff68698a');
    return;
  }
  if(b.kind!=='stacks')return;
  const h=b.id==='tower'?162:b.id==='hotel'?142:115;
  const depth=.5+.5*Math.cos(t*.78+b.x*.07);
  c.save();c.beginPath();c.rect(-r,-270,b.w,249);c.clip();
  c.translate(0,-18+depth*h*.51);
  if(b.id==='tower'||b.id==='hotel') {
    c.save();c.translate(-r*.29,0);tower(c,r*.62,h,'#72899b',b.x);c.restore();
    c.translate(r*.41,0);tower(c,r*.48,h*.72,purple,b.x+9);
  } else tower(c,r-7,h,'#63778a',b.x);
  c.restore();
}
function evacuation(c,d,l,t,{reducedMotion}={}) {
  if(reducedMotion)t=0;
  c.save();c.translate(0,FOOT);
  for(const b of terrain(l)) {
    const turn=Math.sin(t*1.7+b.x);
    const y=b.y+turn*b.h*.27;
    box(c,b.x-b.w*.34,y,b.w*.68,2,geored);
    for(const s of [-1,1])glow(c,b.x+s*b.w*.34,y,15,'#ff5539b0');
  }
  c.restore();
}

// A processional nave scales up into a foundry. Brass studs mark the
// side aisles. Each press on the north wall has its own ram and anvil.
const brass='#ca9251',burgundy='#822138',plum='#412534';
function furnace(c,b) {
  const x=b.x-b.w*.5,y=b.y-b.h*.5;
  box(c,x,y,b.w,b.h,black);
  gradient(c,x+6,y+6,b.w-12,b.h-12,['#61182e','#fb5023','#ffcf59','#a63224']);
  for(let i=8;i<b.w;i+=16) {
    box(c,x+i,y,8,b.h,black);
    box(c,x+i,y+4,2,b.h-8,iron);
    for(const v of [y+7,y+b.h-14])box(c,x+i+2,v,4,4,brass);
  }
  for(const s of [-1,1]) {
    const v=b.y+s*b.h*.45;
    box(c,x,v,b.w,8,black);box(c,x,v,b.w,2,brass);
  }
}
function naveFloor(c,w,h,l) {
  const rand=scatter(88123);
  gradient(c,0,-FOOT,w,h,['#1a1120','#412332','#372433']);
  for(let y=-58;y<h;y+=58)for(let x=0;x<w;x+=69) {
    const p=[[x,y+8],[x+9,y],[x+58,y],[x+67,y+8],[x+67,y+46],[x+58,y+56],[x+8,y+56],[x,y+46],[x,y+8]];
    shape(c,p,rand()<.52?'#443137':'#3e2d38');shape(c,p,'#180f1d',3);
    shape(c,p.slice(0,4),'#85604a',2);
    for(const u of [x+9,x+55])for(const v of [y+8,y+44])box(c,u,v,3,3,brass);
    if(rand()<.43) {
      for(let j=0;j<4;j++) {
        const v=y+13+j*8;
        box(c,x+18,v,31,5,black);box(c,x+18,v,31,1,'#674c48');
      }
    } else for(let j=0;j<4;j++)box(c,x+rand()*43+10,y+rand()*37+9,7,2,'#765448');
  }
  for(const b of terrain(l))furnace(c,b);
  route(c,l,[[24,'#150e19'],[17,'#915639'],[12,'#dcac61'],[6,black],[0,'#80584b']],(n,r,id)=>{
    if(id==='procession'||id==='aisle') {
      box(c,0,-r+4,n,2*r-8,burgundy);
      for(const s of [-1,1])box(c,0,s*(r-11),n,3,brass);
      for(let x=34;x<n-15;x+=45) {
        const burst=[[x-10,0],[x,-12],[x+10,0],[x,12],[x-10,0]];
        shape(c,burst,'#ad5840',3);box(c,x-3,-3,6,6,'#edbd73');
      }
    } else for(let x=12;x<n-8;x+=28) {
      box(c,x,-r,3,2*r,'#3f2a30');box(c,x+3,-r,3,2*r,'#a57a55');
      for(const s of [-1,1])box(c,x+11,s*(r-5),8,3,black);
    }
    for(let x=51;x<n-28;x+=90)for(const s of [-1,1]) {
      const y=s*(r+4);
      box(c,x-9,y-6,18,12,black);box(c,x-6,y-3,12,6,brass);
      box(c,x-3,y-2,6,4,ivory);
    }
  });
  c.save();c.translate(820,760);c.scale(1,.7);
  gear(c,0,0,86,true);
  for(let i=0;i<8;i++) {
    shape(c,[[0,-54],[8,-35],[0,-17],[-8,-35]],brass);
    c.rotate(tau/8);
  }
  oval(c,0,0,12,12,black,amber,3);c.restore();
}
function gear(c,x,y,r,large=false) {
  c.save();c.translate(x,y);
  const count=large?20:14;
  for(let i=0;i<count;i++) {
    const t=r*.13;
    box(c,-t,-r-t,2*t,2*t+3,black);
    box(c,2-t,-r-t+3,2*t-4,2*t,brass);
    c.rotate(tau/count);
  }
  oval(c,0,0,r,r,'#7c4331',black,4);
  oval(c,0,0,r*.88,r*.88,iron,brass,4);
  oval(c,0,0,r*.73,r*.73,plum,black,3);
  for(let j=0;j<8;j++) {
    box(c,-2,-r*.87,5,5,ivory);c.rotate(tau/8);
  }
  if(!large) {
    for(let j=0;j<6;j++) {
      box(c,-3,-r*.68,6,r*.67,brass);c.rotate(tau/6);
    }
    oval(c,0,0,r*.28,r*.28,black,brass,2);
    oval(c,0,0,r*.13,r*.13,fire);
  }
  c.restore();
}
function buttress(c,x,h,r) {
  gradient(c,x-r,-h,r*2,h,[night,'#73665d','#9f785c','#60453f',black],true);
  for(let i=-1;i<=1;i++)box(c,x+i*r*.51-1,-h+6,3,h-14,'#291d28');
  for(const y of [-h,-h+24,-25,-11]) {
    box(c,x-r-3,y,2*r+6,9,black);box(c,x-r-3,y+1,2*r+6,4,brass);
  }
  const cap=[[x-r,-h],[x,-h-32],[x+r,-h]];
  shape(c,cap,iron);shape(c,cap,black,3);shape(c,[[x,-h-32],[x,-h]],brass,2);
}
function stainedGlass(c,x,y,r,h) {
  lancet(c,x,y,r+4,h+4,black,brass);
  lancet(c,x,y,r,h,'#b52f20',black);
  lancet(c,x,y,r*.75,h*.84,'#ffb337',fire);
  for(let i=0;i<3;i++) {
    const v=y-h*.25*i;
    box(c,x-r,v,2*r,3,black);
  }
  box(c,x-1,y-h+5,3,h,black);
  glow(c,x,y-h*.39,r*2,'#ff64349c');
}
function organ(c,r,major) {
  const h=major?167:109;
  box(c,-r+5,-h,2*r-10,h,black);
  for(let j=-4;j<=4;j++) {
    const x=(r-13)*j/4,v=-h-(4-Math.abs(j))*9;
    gradient(c,x-8,v,16,-v-12,[night,brass,'#624339',black],true);
    box(c,x-9,v,18,7,black);box(c,x-8,v,16,2,brass);
    box(c,x-4,v+12,8,12,black);
  }
  const top=[[-r,-h+34],[0,-h-16],[r,-h+34]];
  shape(c,top,black,14);shape(c,top,brass,5);
  for(const s of [-1,1]) {
    buttress(c,(r-16)*s,h+3,13);
    const x=s*(r-39);
    shape(c,[[x-11,-h+45],[x+11,-h+45],[x+11,-29],[x,-17],[x-11,-29]],burgundy);
    box(c,x-11,-h+45,22,4,brass);
    box(c,x-1,-h+56,3,28,ivory);
    if(major)stainedGlass(c,x,-34,8,47);
  }
  stainedGlass(c,0,-11,27,major?98:67);
  gear(c,0,-h+38,major?37:23);
  for(let j=0;j<3;j++) {
    box(c,-44-j*5,-17+j*6,88+10*j,7,black);box(c,-44-j*5,-17+j*6,88+10*j,2,brass);
  }
}
function press(c,r) {
  box(c,16-r,-157,2*r-32,149,black);
  gradient(c,22-r,-81,2*r-44,64,['#481729','#982318','#f87629']);
  for(const s of [-1,1]) {
    const x=s*(r-16);
    buttress(c,x,143,16);
    box(c,x-5,-109,10,69,black);box(c,x-2,-106,4,64,fire);
    gear(c,x,-133,19);
  }
  panel(c,-r+11,-165,2*r-22,27,'#794336');
  for(let i=0;i<4;i++) {
    const w=2*r-8*i;
    box(c,-w/2,-7-i*8,w,9,black);box(c,-w/2,-7-i*8,w,3,brass);
  }
  for(let i=-2;i<=2;i++)box(c,i*14-4,-36,8,6,ivory);
}
function manufactorumProp(c,b,r) {
  if(b.id==='pressA'||b.id==='pressB')press(c,r);
  else if(b.id==='organ'||b.id==='altar')organ(c,r,b.id==='organ');
  else if(b.id==='pass') {
    for(const s of [-1,1]) {
      const x=s*(r-9);
      buttress(c,x,77,8);
      oval(c,x,-59,6,7,b.opened?aqua:amber,black);
      if(!b.opened)shape(c,[[x,-62],[0,-22]],brass,9);
    }
    if(!b.opened)gear(c,0,-39,23);
  } else if(b.kind==='kiosk') {
    const n=b.id==='brass'?2:4;
    box(c,-r,-102,b.w,101,black);
    for(let i=0;i<n;i++) {
      const x=-r+(i+.5)*b.w/n;
      stainedGlass(c,x,-19,17,76);
      if(b.id==='brass')gear(c,x,-91,16);
    }
    for(let j=0;j<=n;j++)buttress(c,-r+j*b.w/n,87,9);
    panel(c,-r,-11,b.w,11,ore);
  } else {
    const h=b.id==='flue'||b.id==='fume'?132:91;
    buttress(c,0,h,r*.6);
    for(const s of [-1,1]) {
      const x=s*r*.69;
      box(c,x-7,-h,14,h,black);box(c,x-4,-h,8,h,brass);
      for(let j=0;j<6;j++)box(c,x-8,-h+8+j*14,16,5,black);
    }
    gear(c,0,-h*.55,r*.57);
    box(c,-r,-10,b.w,12,black);box(c,-r,-10,b.w,3,brass);
  }
}
function strike(c,b,r,t) {
  if(b.id!=='pressA' && b.id!=='pressB')return;
  const phase=(b.id==='pressA'?0:Math.PI)+t*2.85;
  const stroke=Math.pow((Math.cos(phase)+1)*.5,2);
  const y=-101+46*stroke;
  gradient(c,-21,-143,42,y+143,[black,'#887771',ivory,'#a38064',iron],true);
  for(let j=0;j<3;j++)box(c,-22,-137+9*j,44,4,night);
  const w=r-34;
  panel(c,-w,y,w*2,16,'#975032');
  box(c,5-w,y+10,w*2-10,5,brass);
  gear(c,0,-149,21);
  if(stroke>.68) {
    glow(c,0,-34,64,'#ffac34a9');
    for(let j=0;j<14;j++) {
      const u=(j%2?1:-1)*j*4*(1.9-stroke);
      box(c,u,-36-(j%5)*30*(1-stroke),3,3,ivory);
    }
  }
}
function ash(c,d,l,t,{reducedMotion}={}) {
  if(reducedMotion)t=0;
  for(let i=0;i<169;i++) {
    const x=i*751%d.worldW+4*Math.sin(t+i),y=d.worldH-(i*433+t*(9+i%25))%d.worldH;
    box(c,x,y,2+i%3,4,i%2?'#f7b348ab':'#ff623f8e');
  }
}

export default {
  [convoy]: {
    plan:overpass,ground:ground(viaduct),prop:building(overpassProp,fabric),air:wind,
    brief:'Le viaduc se divise en deux chaussées fissurées. Depuis les hachures de la bretelle, viser la guirlande du camp sous son parachute orange, passer entre les capots encombrés de caisses et rejoindre le belvédère du convoi. Plus au nord, la route saute de dalle en dalle entre les trous du tablier. La petite barrière près du bus relie directement la voie de secours au dépôt.',
    sprites:{
      van:'Fourgon du convoi. Carrosserie vert pétrole de profil, portière rouille, fenêtre condamnée par une planche, galerie chargée de caisses et petit phare ambré au bout du capot.',
      canopy:'Camp de ravitaillement. Grand parachute rayé orange brûlé et écru, ficelles obliques, deux rangées d’ampoules chaudes, comptoir de fortune et panneau à trois chevrons turquoise. Séparer la toile qui bat au vent.',
      spares:'Réserve de pièces. Colonne décalée de quatre pneus noirs à larges crampons, une roue debout en appui avec jante de métal brun et moyeu sombre.',
      cabin:'Fourgonnette du belvédère. Silhouette courte aux vitres bleu fumée, compartiment latéral en métal orange, trois ballots sanglés sur le toit et petite balise rouge.',
      car:'Voiture de liaison. Petite caisse bleu ardoise à museau en pente, pare-brise sombre marqué d’un reflet étroit, roues basses et mince bande dorée sur le flanc.',
      wheels:'Dépôt de pneumatiques. Quatre pneus empilés de travers contre la bretelle nord et roue de secours verticale, bord de jante patiné de sable.',
      shack:'Abri de la bretelle. Toit improvisé en toile de parachute kaki et crème, étal étroit entre deux pieux renforcés et petites lampes accrochées en feston.',
      pass:'Barrière du dépôt. Fermée, une poutre sombre à larges bandes ivoire surplombe un second madrier rouille. Ouverte, deux bornes métalliques aux veilleuses turquoise encadrent la chaussée dégagée.',
      bus:'Bus des rescapés. Long châssis ocre à trois essieux, six petites vitres dont deux barrées de bois, deux traits de peinture sur le flanc et galerie de toit renforcée.',
      store:'Comptoir du retour. Large abri de récupération sur poteaux cerclés, toile olive tendue en dôme, lampes et conserves autour d’une caisse de vente en bois brut.',
      drum:'Fût de carburant. Bidon ventru rouge et ocre, trois anneaux de tôle terne, fond supérieur ovale et bande noire à hachures jaunes au milieu.'
    }
  },
  [chip]: {
    plan:circuits,ground:ground(pcb),prop:building(circuitProp),air:current,
    brief:'À hauteur du circuit imprimé, les broches de la mémoire dessinent une façade entière. Une piste de cuivre part de la pastille centrale vers la diode rouge et une autre longe les condensateurs. Des fils de soie relient les îlots de soudure. Boucler le bord du laboratoire par les angles à quarante-cinq degrés ou emprunter la coupure du fusible lorsque le cavalier se lève.',
    sprites:{
      memory:'Mémoire ouverte. Boîtier rectangulaire noir aux coins coupés, pattes d’argent coudées, rangées de contacts dorés et trois matrices aux minces lames vertes visibles dans le capot.',
      led:'Diode de contrôle. Grand dôme translucide rubis sur deux broches étamées, patte interne visible par transparence, croissant d’or dans le verre et points de reflet ivoire.',
      capacitor:'Condensateurs jumelés. Deux boîtes cylindriques bleu cobalt de hauteurs différentes, reflets vert pâle sur les gaines, couvercles d’argent marqués de deux rainures croisées.',
      jack:'Double prise de laboratoire. Large cadre de métal mat, deux ouvertures rectangulaires noires, six languettes de cuivre par alvéole et voyant vert d’eau sous chaque prise.',
      fusible:'Fusible de la dérivation. Bloc compact de bandes de céramique beige et d’orange cuivré, petite bride d’acier transversale et assise de métal clair.',
      pins:'Bloc de broches. Puce étroite de résine anthracite aux pattes argentées, centre ouvert sur trois contacts rectangulaires de cuivre riveté.',
      pass:'Cavalier amovible. Fermé, barrette de cuivre à sept contacts crème reliant les deux supports à témoin rouge. Ouvert, retirer la barrette et montrer les broches découvertes avec voyant vert.',
      diodes:'Diode du retour. Petit voyant orange à sommet arrondi et base grenat sur deux pattes métalliques, point de lumière clair décalé à droite.',
      quartz:'Oscillateur à quartz. Capsule métallique allongée enchâssée dans un support sombre, surface satinée percée de trois pastilles ovales et rangées de pattes argentées.',
      jumper:'Pont de mesure. Deux broches larges en étain coiffées d’une pièce plastique rouge à relief nervuré, encoche bordeaux à la base du capot.',
      coil:'Bobine de la piste basse. Lames verticales jaune pâle et cuivre chaud serrées sur un support argenté, reflets rectilignes sur chaque spire.'
    }
  },
  [gates]: {
    plan:slipgates,ground:ground(lavaFloor),prop:building(gateProp,pyres),air:embers,
    brief:'Le complexe des Slipgates s’organise autour d’une grille octogonale chauffée au rouge. Deux volées obliques rejoignent la grande ogive entre les feux de fonte. La corniche suit les brasiers vers la porte orientale. Le pont ouest file vers la tour de garde à travers la herse, tandis que le chemin haut longe le bassin de lave et retrouve le parvis entre les dalles.',
    sprites:{
      furnace:'Seuil des fournaises. Haute ogive noire à cinq retraits incandescents, pierre en losange au sommet, crocs d’ivoire, deux tours de basalte cerclées de fer et noyau de braise suspendu.',
      westPyre:'Brasier enchaîné. Petit autel de pierre violacée à base étagée, rune en losange, grille à pointes et chaînes de fer pendantes autour du foyer orange.',
      eastPyre:'Vasque cornue. Colonne de blocs sombres portant une cuve de fer, deux cornes brunes dressées de part et d’autre de la flamme, gravure rouge sur le fût.',
      brazier:'Feu de la herse. Support de maçonnerie court et étroit, coupelle de fer à trois griffes, hautes langues orange et cœur jaune au sommet.',
      pass:'Herse de la coulée. Fermée, cinq barreaux à pointes claires renforcés par une traverse de fer entre deux gemmes orange. Ouverte, vider le passage et éclairer les gemmes latérales en vert d’eau.',
      bone:'Portail de la corniche. Arche compacte bordée de rouge et de noir, couronne de dents claires sous un rubis, deux aiguilles de pierre et trois marches basses.',
      shackle:'Entrave du chemin haut. Bloc de pierre rouge coiffé de feu, deux chaînes aux anneaux sombres et reflets cuivrés retombant dans le vide sur les côtés.',
      watch:'Tour du guet. Rempart crénelé à cinq merlons, deux fines ogives de feu derrière des barreaux verticaux, pierre gris brun et bande de fer rouillé au sol.',
      east:'Stèles du brasier. Trois dalles encadrées de pointes de pierre claire, entailles anguleuses de lave sur fond de basalte et mur de soutènement à joints épais.',
      gargoyle:'Gueule du pont. Vasque basse dont les deux cornes recourbées dépassent le feu, pied maçonné orné d’un losange incandescent et de trois marches de fer.'
    }
  },
  [assembly]: {
    plan:factory,ground:ground(imcFloor),prop:building(assemblyProp,conveyor),air:belt,
    brief:'Dans la baie de l’usine de l’IMC, les rouleaux traversent le hall d’ouest en est. Depuis le plateau tournant, remonter la bande transversale vers la façade suspendue entre deux bras de montage. La file intérieure passe sous les rails supérieurs si le verrou est libéré. Deux coursives contournent les fosses pour rejoindre les piles de caisses et le quai des contrôleurs.',
    sprites:{
      handler:'Bras de pose ouest. Deux poutres orange articulées vers la droite, vérins argentés, nappe de câbles en retrait et pince claire, large socle bleu à bandes de sécurité.',
      front:'Façade suspendue. Pan de maison blanc cassé à trois grandes fenêtres bleu clair et reflets obliques, suspendu à deux câbles devant une baie de manutention à glissières orange. Isoler la façade pour sa course verticale.',
      grab:'Pince de reprise est. Articulation principale rivetée, coude dirigé à gauche, flexibles d’acier au dos, petites mâchoires à voyant cyan au-dessus du socle à bandes.',
      pass:'Verrou du convoyeur. Fermé, panneau gris à hachures orange pris entre deux voyants ambre. Ouvert, retirer le panneau et éclairer en vert les fentes des montants bleus.',
      ram:'Vérins du moulage. Deux longs pistons métalliques polis sur fond noir, tenus par trois traverses orange aux extrémités boulonnées.',
      cross:'Stock du croisement. Deux caisses basses sous une troisième plus sombre, angles de métal brut et sangles diagonales sur les panneaux bleu et orange.',
      reservoir:'Bac d’alimentation. Deux larges caissons superposés, celui du bas bleu de travail et celui du haut kaki, armatures diagonales et petites plaques de contrôle claires.',
      skip:'Benne du rail. Deux coffres carrés à montants d’acier, plaque d’identification blanche en haut, renfort peint sur la diagonale et couvercle kaki.',
      cabin:'Cabine du contremaître. Long mur clair percé de vitrages bleutés à petits croisillons, bandeau bleu au sommet, lumière jaune au bas de la baie centrale.',
      dock:'Quai de livraison. Mur de huit caisses en deux rangées, panneaux ocre, orange et bleu alternés, cornières verticales et traverses obliques en acier pâle.',
      lift:'Élévateur de contrôle. Petit pan vitré suspendu dans une cage métallique haute à feux orange, deux rails lumineux cyan et seuil à cinq balises ambrées.'
    }
  },
  [geo]: {
    plan:geofront,ground:ground(shield),prop:building(cityProp,retract),air:evacuation,
    brief:'Sous Tokyo-3, les lignes de circulation suivent les joints à soixante degrés des blindages hexagonaux. Depuis la plaque à chevrons, rejoindre la pyramide entre deux groupes de tours qui descendent dans leur socle. Le pourtour du Géofront laisse une issue par le nord même lorsque la barrière entre la tour de service et le relais reste déployée.',
    sprites:{
      pyramid:'Centre de commande. Deux faces vitrées asymétriques, l’une prune et l’autre ardoise, arêtes vermillon, ligne jade au-dessus du socle, petit sas décentré et deux balises rouges au pied.',
      tower:'Îlot rétractable ouest. Haute tour gris acier et petit volume violet au premier plan, fenêtres turquoise et miel, mâts rouges sur le toit. Séparer la paire de tours de la fosse de descente.',
      hotel:'Îlot rétractable est. Deux immeubles en gradins, bandeaux d’acier bleuté et mauve, fenêtres irrégulièrement éclairées, antennes rouges et socle de plaques concentriques fixe.',
      east:'Salle des treuils. Large bunker bas aux pans coupés soulignés d’un filet rouge, verrière horizontale verte à meneaux fins et pied balisé de bandes vermillon.',
      twin:'Tour de raccordement. Immeuble étroit en acier bleu gris, rangs de fenêtres minuscules sur deux faces, toit plat à trois antennes et cuvette de descente fixe.',
      transformer:'Transformateur du bouclier. Trois isolateurs violets et gris à ailettes cerclées de rouge, pointe supérieure ambre et large traverse blindée au pied.',
      service:'Entrée de maintenance. Toit polygonal à liseré rouge, indicateur lumineux horizontal sur la pente et baie nervurée vert d’eau juste au-dessus du seuil rayé.',
      depot:'Dépôt du niveau bas. Dalle de toiture violacée à bords rouges rabattus, bande vitrée couleur jade et rail de fermeture noir à diagonales vermillon.',
      rail:'Tour de service. Façade bleu froid à fenêtres ponctuées d’or, trois balises rouges et gaine de translation sombre dont le bord reste visible pendant la descente.',
      pass:'Barrière de secteur. Fermée, trois chevrons crème sur une traverse rouge et deux veilleuses vermillon. Ouverte, supprimer la traverse et laisser les montants à feux jade.',
      relay:'Relais de la porte. Trois colonnes de céramique aux ailettes violettes et rouges, élément central plus haut, terminaisons ambrées et socle commun en acier bleu.'
    }
  },
  [forge]: {
    plan:graia,ground:ground(naveFloor),prop:building(manufactorumProp,strike),air:ash,
    brief:'Dans le manufactorum de Graia, la voie d’apparat écarlate croise l’allée des marteaux devant un buffet de tuyaux de bronze. Deux presses monumentales frappent à tour de rôle de part et d’autre du vitrail. La galerie du haut conduit au Portique Ajakis entre les cheminées. À l’est, la coursive de refroidissement contourne les bras verrouillés qui barrent le passage du fret.',
    sprites:{
      pressA:'Presse de l’ouest. Bélier de bronze guidé entre des colonnes à pilastres nervurés, trois engrenages en tête, enclume rougeoyante à cinq fentes claires. Séparer le piston de sa traverse.',
      organ:'Buffet du manufactorum. Faisceau de tuyaux dorés sous un fronton en pointe, grand rouage central, trois lancettes de feu et deux bannières cramoisies terminées en pointe.',
      pressB:'Presse de l’est. Haute traverse brunie et roue dentée au sommet, montants de bronze aux ouïes orange, plaque de frappe au-dessus de la forge ouverte. Décaler la descente du bélier face à la presse ouest.',
      brass:'Chapelle des fondeurs. Deux hautes verrières ambrées à petits bois sombres, une roue de laiton au-dessus de chacune, trois contreforts terminés en aiguilles.',
      incense:'Encensoir mécanique. Colonne trapue nervurée de cuivre et encadrée de deux conduits annelés, grande roue à six branches avec point de braise au cœur.',
      flue:'Cheminée du nord. Haut fût à sommet pointu, deux tubulures parallèles baguées d’acier sombre, rouage de laiton fixé à mi-hauteur.',
      statue:'Pilier de la porte ouest. Faisceau de tubes cerclés autour d’un axe coiffé d’une flèche, roue de bronze au moyeu orange, large sabot de fer.',
      pass:'Pince du portique. Fermée, deux bielles de laiton en V rejoignent un rouage central sous des feux ambre. Ouverte, retirer le mécanisme et laisser deux fines colonnes aux feux turquoise.',
      guard:'Pilier de la porte est. Tourelle serrée de conduits dorés à brides noires, axe renforcé d’une petite roue à point de feu, couronnement d’acier en pointe.',
      foundry:'Fours de la tribune. Longue façade à quatre baies en arc brisé dont les vitres passent du jaune au rouge, contreforts de cuivre coiffés de pointes d’acier.',
      altar:'Autel de fonte. Petit orgue de tubes évasé à son sommet, broche circulaire en laiton au-dessus d’une fenêtre de flammes et bannières rouges sur les côtés.',
      fume:'Échappement du fret. Colonne de cuivre cannelée prolongée par une haute pointe, conduits à colliers noirs, engrenage central patiné et soubassement de fonte.'
    }
  }
};
