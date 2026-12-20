// Seven City districts, from the fairground to the rooftop market.
// Plans live in actor coordinates. Baked floors meet the actor at FOOT.
import { path, block, run, site } from './mosaicStreetPlans.js';
import { STREET_ROUTES } from './mosaicStreetRoutes.js';
import { MOSAIC_PERSON_FOOT_OFFSET as FOOT } from './mosaicCityRuntime.js';

const expo='Atomic Heart',sarif='Deus Ex',steelworks='RoboCop',pens='Oddworld';
const camp='NieR',creo='The Surge',roofs='Remember Me';
const course=(name,...pins)=>run(...STREET_ROUTES[name].slice(3),...pins);

function expoPlan() {
  const high=[[180,245],[298,245],[426,117],[674,117],[786,229],[987,229],
    [1108,108],[1286,108],[1417,239],[1584,239],[1674,149],[1740,215],[1740,245]];
  return {
    landmarks:[
      block('sky','stacks',490,430,181,146),
      block('exhibit','kiosk',763,447,126,126),
      block('atom','stacks',1096,438,286,136),
      block('arch','stacks',1493,453,181,125),
      block('tram','turbine',188,418,98,165),
      block('garden','planter',582,263,114,106),
      block('rail','turbine',837,97,163,84),
      block('pond','plinth',1227,241,165,100),
      block('west','plinth',261,652,238,91),
      block('left','turbine',1450,674,87,105),
      block('pass','gate',1563,674,110,44),
      block('right','turbine',1670,674,76,108),
      block('banners','kiosk',313,912,177,95),
      block('glass','plinth',608,914,264,103),
      block('museum','plinth',1310,911,455,90)
    ],
    paths:[
      path('rail',68,...high),
      path('show',100,[68,569],[1740,569]),
      path('parade',84,[298,245],[298,455],[411,568],[573,730],[764,730],[820,786],[975,786],[1258,569],[1327,500],[1327,246],[1417,239]),
      path('fair',54,[674,117],[674,516],[763,605],[763,730]),
      path('guide',58,[786,229],[883,326],[883,569],[1014,700],[1061,700]),
      path('district',53,[298,455],[298,321],[432,321],[490,319]),
      path('fold',54,[883,326],[1286,326],[1327,367]),
      path('elevator',53,[1584,239],[1652,307],[1652,569]),
      path('long',65,[180,245],[68,357],[68,928],[180,1040],[1740,1040],[1740,245]),
      path('return',69,[68,812],[1740,812]),
      path('south',79,[820,730],[820,1040]),
      path('line',52,[1327,434],[1327,812]),
      path('shutter',65,[1563,569],[1563,812]),
      path('basin',48,[270,812],[270,740],[583,740]),
      path('landing',48,[1650,812],[1650,1040]),
      path('belvedere',46,[960,229],[960,212])
    ],
    sites:[site('A',1740,245,'Entrée du monorail','Monorail entrance'),site('B',180,1040,'Balcon du défilé','Parade balcony')],
    flow:course(expo,high[1],high[3],high[5],high[7],high[9])
  };
}
function sarifPlan() {
  const transit=[[180,245],[309,116],[506,116],[602,212],[809,212],[916,105],
    [1129,105],[1269,245],[1483,245],[1597,131],[1740,131],[1740,245]];
  return {
    landmarks:[
      block('atrium','stacks',618,440,301,150),
      block('spire','turbine',341,412,84,188),
      block('ladder','stacks',969,430,104,121),
      block('lab','kiosk',1255,463,165,107),
      block('screen','kiosk',1569,444,191,135),
      block('lamp','turbine',165,436,85,155),
      block('pool','plinth',1188,298,124,71),
      block('shaft','plinth',658,97,121,73),
      block('copper','turbine',202,657,93,109),
      block('glass','plinth',1621,696,130,89),
      block('canopy','stacks',379,914,245,102),
      block('pass','gate',567,914,110,43),
      block('rail','turbine',694,914,103,112),
      block('water','plinth',1422,912,344,97),
      block('camera','turbine',1117,916,98,116)
    ],
    paths:[
      path('link',60,...transit),
      path('zinc',84,[78,572],[724,572],[921,769],[1350,769],[1547,572],[1740,572]),
      path('line',60,[506,116],[421,201],[421,309],[432,320],[432,571],[574,713],[792,713],[892,613],[1063,541],[1063,436],[1063,185],[1129,105]),
      path('amber',55,[809,212],[840,243],[840,688],[717,811],[78,811]),
      path('entrance',71,[602,212],[602,306],[840,306]),
      path('ramp',60,[1269,245],[1405,381],[1405,666],[1260,811],[717,811]),
      path('glass',66,[1063,436],[1166,573],[1547,573]),
      path('boulevard',62,[180,245],[78,347],[78,938],[180,1040],[1740,1040],[1740,245]),
      path('patrol',58,[1260,811],[1740,811]),
      path('underpass',66,[567,811],[567,1040]),
      path('building',75,[820,713],[820,1040]),
      path('west',55,[270,245],[270,740],[467,740],[538,811]),
      path('slope',46,[1063,301],[960,212],[960,105]),
      path('shelter',53,[1650,811],[1650,1040]),
      path('south',49,[1205,811],[1205,1040])
    ],
    sites:[site('A',180,245,'Rampe du tram','Tram ramp'),site('B',1740,1040,'Rue des laboratoires','Laboratory street')],
    flow:course(sarif,transit[1],transit[3],transit[5],transit[7],transit[9])
  };
}
function steelPlan() {
  const iron=[[180,245],[350,245],[484,111],[658,111],[795,248],[924,248],
    [1071,101],[1309,101],[1453,245],[1644,245],[1740,245]];
  return {
    landmarks:[
      block('stack','stacks',519,434,183,159),
      block('oven','kiosk',721,449,161,128),
      block('crane','stacks',1098,449,353,140),
      block('tower','turbine',1501,439,86,138),
      block('fuel','turbine',1653,444,88,157),
      block('silo','turbine',294,437,99,148),
      block('pass','gate',179,437,111,45),
      block('pier','stacks',76,437,80,152),
      block('pit','plinth',810,105,107,75),
      block('quench','plinth',1186,239,196,93),
      block('trolley','kiosk',1613,668,142,107),
      block('cinder','plinth',198,654,174,94),
      block('canal','plinth',446,910,351,90),
      block('hot','plinth',1434,910,351,88),
      block('roll','turbine',1114,913,141,108)
    ],
    paths:[
      path('blast',65,...iron),
      path('ladle',96,[77,570],[1740,570]),
      path('scrap',62,[180,245],[179,570],[77,570],[77,937],[180,1040],[1740,1040],[1740,245]),
      path('return',62,[350,245],[384,279],[384,570]),
      path('catwalk',56,[484,111],[484,301],[861,301],[861,570]),
      path('oven',56,[795,248],[795,301]),
      path('vessel',51,[924,248],[1006,330],[1371,330],[1371,570]),
      path('rails',77,[77,812],[1740,812]),
      path('transfer',61,[384,570],[626,812],[959,812],[1201,570]),
      path('casting',68,[411,812],[653,570]),
      path('pour',83,[820,570],[820,1040]),
      path('deck',51,[270,812],[270,740],[554,740]),
      path('riser',51,[1371,330],[1453,248],[1453,245]),
      path('spark',59,[1453,570],[1453,812]),
      path('drain',48,[1650,812],[1650,1040]),
      path('forged',53,[1223,812],[1223,1040])
    ],
    sites:[site('A',1740,245,'Rampe des silos','Silo ramp'),site('B',180,1040,'Quai des scories','Slag quay')],
    flow:course(steelworks,iron[1],iron[3],iron[5],iron[7],iron[9])
  };
}
function pensPlan() {
  const ramp=[[180,245],[296,129],[572,129],[679,236],[823,236],[930,129],
    [1125,129],[1238,242],[1358,242],[1477,123],[1618,123],[1740,245]];
  return {
    landmarks:[
      block('fence','stacks',546,441,313,151),
      block('siren','turbine',860,441,143,148),
      block('press','kiosk',1153,439,218,156),
      block('sump','stacks',1475,445,178,132),
      block('tank','turbine',180,414,163,166),
      block('post','turbine',433,238,93,91),
      block('toxic','plinth',728,98,206,74),
      block('wash','plinth',1195,319,168,56),
      block('drain','plinth',253,643,219,98),
      block('hook','turbine',1625,654,103,103),
      block('feeder','kiosk',336,917,228,104),
      block('quarry','plinth',600,915,191,99),
      block('cog','turbine',1142,914,136,105),
      block('pass','gate',1278,914,114,44),
      block('claw','turbine',1479,914,245,109)
    ],
    paths:[
      path('change',65,...ramp),
      path('back',62,[180,245],[54,245],[54,914],[180,1040],[1740,1040],[1740,245]),
      path('pen',75,[54,565],[502,565],[596,659],[721,659],[815,565],[1228,565],[1365,702],[1495,702],[1605,812],[1740,812]),
      path('service',59,[296,129],[296,340],[335,379],[335,565]),
      path('gantry',55,[572,129],[572,271],[749,271],[749,565],[655,659],[655,812]),
      path('sort',57,[930,129],[930,284],[985,339],[985,565],[1118,698],[1118,812]),
      path('sluice',62,[1358,242],[1325,275],[1325,583],[1209,699],[1209,812]),
      path('pens',62,[54,812],[1605,812]),
      path('tags',49,[270,812],[270,740],[554,740],[601,693],[601,659]),
      path('whistle',77,[820,565],[820,1040]),
      path('blocks',66,[1278,812],[1278,1040]),
      path('road',53,[1365,702],[1512,555],[1740,555]),
      path('detour',51,[1650,812],[1650,1040]),
      path('lift',56,[1477,123],[1644,290],[1644,555]),
      path('clock',45,[960,129],[960,212],[985,237],[985,339])
    ],
    sites:[site('A',180,245,'Escalier des enclos','Pen stair'),site('B',1740,1040,'Embarcadère des crochets','Hook landing')],
    flow:course(pens,ramp[1],ramp[3],ramp[5],ramp[7],ramp[9])
  };
}
function campPlan() {
  const high=[[180,245],[312,245],[412,145],[634,145],[710,221],[960,221],
    [1083,98],[1295,98],[1426,229],[1617,229],[1687,159],[1740,212],[1740,245]];
  return {
    landmarks:[
      block('ruin','stacks',522,433,192,140),
      block('awning','kiosk',891,434,333,151),
      block('water','turbine',1232,448,91,124),
      block('bough','planter',1571,431,195,154),
      block('radio','turbine',179,429,86,157),
      block('arch','stacks',778,106,108,76),
      block('rubble','plinth',1167,240,136,103),
      block('pool','plinth',460,220,101,63),
      block('canal','plinth',233,654,203,85),
      block('drum','turbine',1467,667,61,108),
      block('pass','gate',1564,667,104,43),
      block('cart','kiosk',1671,667,83,103),
      block('grass','planter',458,915,234,96),
      block('shelter','kiosk',1200,911,172,102),
      block('stream','plinth',1479,915,220,103)
    ],
    paths:[
      path('roots',68,...high),
      path('tarp',82,[65,569],[711,569],[792,650],[958,650],[1039,569],[1740,569]),
      path('forest',65,[180,245],[65,360],[65,925],[180,1040],[1740,1040],[1740,245]),
      path('pond',53,[312,245],[312,441],[440,569],[440,708],[544,812]),
      path('workshop',65,[634,145],[634,245],[669,280],[669,569],[748,648],[748,812]),
      path('bough',50,[669,308],[923,308],[1021,210],[1021,160]),
      path('twine',48,[923,308],[1128,308],[1128,569]),
      path('repair',57,[1426,229],[1361,294],[1361,569],[1219,711],[1019,711],[918,812]),
      path('fire',78,[820,650],[820,1040]),
      path('marsh',72,[65,812],[1740,812]),
      path('grass',54,[270,740],[472,740]),
      path('canvas',48,[270,740],[270,1040]),
      path('turn',62,[1564,569],[1564,812]),
      path('well',50,[1650,812],[1650,1040]),
      path('rise',47,[1361,569],[1361,812])
    ],
    sites:[site('A',1740,245,'Sous-bois des tours','Tower grove'),site('B',180,1040,'Sentier des tentes','Tent path')],
    flow:course(camp,high[1],high[3],high[5],high[7],high[9])
  };
}
function creoPlan() {
  const assembly=[[180,245],[368,245],[499,114],[687,114],[825,252],[967,252],
    [1105,114],[1293,114],[1424,245],[1587,245],[1740,245]];
  return {
    landmarks:[
      block('arm','turbine',583,443,206,138),
      block('belt','stacks',848,442,267,149),
      block('grip','turbine',1126,438,203,154),
      block('press','stacks',1465,447,190,126),
      block('battery','kiosk',203,441,146,153),
      block('lift','turbine',368,447,102,132),
      block('rack','kiosk',621,241,155,78),
      block('vat','plinth',1163,238,153,95),
      block('trench','plinth',299,653,179,93),
      block('fork','kiosk',1627,671,146,123),
      block('piston','turbine',401,915,110,95),
      block('pass','gate',524,915,111,44),
      block('cable','turbine',669,915,139,112),
      block('abyss','plinth',1286,918,426,108),
      block('coil','turbine',814,100,95,97)
    ],
    paths:[
      path('assembly',61,...assembly),
      path('loop',62,[180,245],[57,368],[57,917],[180,1040],[1740,1040],[1740,245]),
      path('inspection',91,[57,574],[1740,574]),
      path('service',63,[368,245],[452,329],[452,700],[564,812]),
      path('cage',56,[452,326],[819,326],[967,326],[1295,326],[1295,700],[1183,812]),
      path('short',53,[825,252],[825,326],[967,326],[967,252]),
      path('shift',65,[1587,245],[1655,313],[1655,574]),
      path('cut',53,[1295,326],[1376,245]),
      path('route',65,[57,812],[1740,812]),
      path('scrap',64,[524,812],[524,1040]),
      path('cross',85,[820,574],[820,1040]),
      path('crate',57,[270,812],[270,740],[492,740]),
      path('arc',61,[584,574],[584,747],[1103,747],[1103,574]),
      path('safety',55,[1471,574],[1471,812]),
      path('return',54,[1650,812],[1650,1040])
    ],
    sites:[site('A',180,245,'Passerelle des postes','Station gantry'),site('B',1740,1040,'Descente de maintenance','Service descent')],
    flow:course(creo,assembly[1],assembly[3],assembly[5],assembly[7],assembly[9])
  };
}
function roofsPlan() {
  const chase=[[180,245],[326,99],[572,99],[724,251],[822,251],[954,119],
    [1180,119],[1317,256],[1410,256],[1549,117],[1699,117],[1740,158],[1740,245]];
  return {
    landmarks:[
      block('cafe','kiosk',440,444,167,139),
      block('mansard','stacks',704,442,202,155),
      block('memory','stacks',1069,441,252,151),
      block('lift','turbine',1408,434,148,136),
      block('antenna','turbine',1615,433,88,150),
      block('roof','stacks',192,441,142,139),
      block('screen','kiosk',398,225,101,83),
      block('mist','plinth',1124,241,161,83),
      block('canal','plinth',190,663,184,80),
      block('stall','kiosk',1612,668,159,118),
      block('courtyard','plinth',627,916,252,113),
      block('neon','turbine',1107,911,100,109),
      block('pass','gate',1233,911,109,45),
      block('vent','stacks',1393,913,170,98),
      block('glass','plinth',315,907,142,91)
    ],
    paths:[
      path('chase',64,...chase),
      path('market',78,[65,570],[538,570],[669,701],[833,701],[964,570],[1740,570]),
      path('levels',58,[180,245],[65,360],[65,925],[180,1040],[1740,1040],[1740,245]),
      path('mansard',54,[326,99],[304,121],[304,570],[444,710],[444,1040]),
      path('cafe',64,[572,99],[572,421],[558,435],[558,570],[558,812]),
      path('projection',51,[572,314],[865,314],[865,570],[969,674],[969,812]),
      path('station',58,[822,251],[865,294],[865,314],[1272,314],[1272,570]),
      path('viaduct',55,[1317,256],[1272,301],[1272,314]),
      path('graffiti',60,[1549,117],[1549,558],[1393,714],[1251,714],[1109,572]),
      path('balcony',73,[65,812],[1740,812]),
      path('courtyard',54,[270,812],[270,740],[444,740]),
      path('red',67,[1233,812],[1233,1040]),
      path('drop',72,[820,701],[820,1040]),
      path('edge',58,[1650,812],[1650,1040]),
      path('sky',44,[960,119],[960,212],[865,307])
    ],
    sites:[site('A',1740,245,'Passage des antennes','Antenna walk'),site('B',180,1040,'Escalier du marché','Market stairs')],
    flow:course(roofs,chase[1],chase[3],chase[5],chase[7],chase[9])
  };
}

const tau=Math.PI*2,round=Math.round;
const coal='#121024',wax='#fff2be',amber='#ffc45d',bronze='#ae5b34';
const mint='#89ffd4',ice='#64e8ff';

function noise(seed) {
  let n=seed;
  return ()=>((n=(Math.imul(n,1664525)+1013904223)>>>0)/4294967296);
}
function box(c,x,y,w,h,tint) {
  c.fillStyle=tint;c.fillRect(round(x),round(y),round(w),round(h));
}
function shape(c,tint,points,size=0) {
  c.beginPath();
  for(const [x,y] of points)c.lineTo(round(x),round(y));
  if(size){c.strokeStyle=tint;c.lineWidth=size;c.stroke();}
  else {c.closePath();c.fillStyle=tint;c.fill();}
}
function plate(c,tint,points,edge=coal,width=4) {
  shape(c,edge,[...points,points[0]],width);shape(c,tint,points);
}
function oval(c,x,y,r,h,fill,edge,t=2) {
  c.beginPath();c.ellipse(x,y,r,h,0,0,tau);
  if(fill){c.fillStyle=fill;c.fill();}
  if(edge){c.lineWidth=t;c.strokeStyle=edge;c.stroke();}
}
function shade(c,x,y,w,h,colors) {
  const g=c.createLinearGradient(x,y,x+w,y+h);
  colors.forEach((value,i)=>g.addColorStop(i/(colors.length-1),value));
  return g;
}
function glow(c,x,y,r,tint) {
  const g=c.createRadialGradient(x,y,0,x,y,r);
  g.addColorStop(0,tint);g.addColorStop(1,tint.slice(0,7)+'00');
  box(c,x-r,y-r,r*2,r*2,g);
}
function slab(c,x,y,w,h,tint,lit=wax,dark=coal,b=2) {
  box(c,x-2,y-2,w+4,h+4,coal);box(c,x,y,w,h,tint);
  box(c,x,y,w,b,lit);box(c,x,y,b,h,lit);
  box(c,x+w-b,y+b,b,h-b,dark);box(c,x+b,y+h-b,w-b,b,dark);
}
function light(c,x,y,r,tint) {
  oval(c,x,y,r+2,r+2,coal);oval(c,x,y,r,r,tint);
  oval(c,x-1,y-1,r*.48,r*.48,wax);glow(c,x,y,4.4*r,tint+'72');
}
function sparks(c,rnd,x,y,w,h,n,tint) {
  for(let i=0;i<n;i++)box(c,x+rnd()*w,y+rnd()*h,2+rnd()*4,1+rnd()*2,tint);
}
function stairs(c,x,y,r,n,tint,lit,dark,dy=7) {
  for(let j=0;j<n;j++) {
    const b=r-j*5,v=y-dy*(j+1);
    slab(c,x-b,v,b*2,dy,tint,lit,dark,2);
    for(let u=22;u<2*b;u+=47)box(c,x-b+u,v,2,dy,dark);
  }
}
function star(c,x,y,r,n,tint,edge=coal) {
  const pts=[];
  for(let i=0;i<n*2;i++) {
    const a=i*tau/(2*n),d=r*(i%2?.4:1);
    pts.push([x+d*Math.sin(a),y-d*Math.cos(a)]);
  }
  plate(c,tint,pts,edge,2);
}
function groundTiles(c,room,seed,colors,dx,dy) {
  const rnd=noise(seed);
  const {worldW:w,worldH:h}=room;
  box(c,0,0,w,h,colors[0]);
  for(let j=0;j*dy<h;j++) {
    for(let x=j%2?-dx*.5:0;x<w;x+=dx) {
      const y=j*dy;
      box(c,x,y,dx-1,dy-1,colors[1+Math.floor(rnd()*(colors.length-1))]);
      box(c,x,y,dx-2,2,'#fffada22');
      box(c,x,y,2,dy-3,'#fffada18');
      box(c,x,y+dy-3,dx-2,2,'#1c102432');
      sparks(c,rnd,x+3,y+4,dx-13,dy-10,3,'#190f292c');
    }
  }
  c.translate(0,FOOT);
  return rnd;
}
function pool(c,b,rnd,color,rim) {
  const x=b.x-b.w*.5,y=b.y-b.h*.5;
  slab(c,x,y,b.w,b.h,color,rim,coal,6);
  box(c,x+6,y+6,b.w-12,b.h-12,shade(c,x,y,0,b.h,[coal,color]));
  for(let i=0;i<b.w*b.h/162;i++) {
    const u=x+9+rnd()*(b.w-43),v=y+9+rnd()*(b.h-18);
    box(c,u,v,3+rnd()*31,2+rnd()*2,i%3?'#1a184a83':'#8addf887');
    if(i%4===0)box(c,u+3,v-1,8,2,'#e5ffff85');
  }
}
function gap(c,b,rnd,tint,rim) {
  const x=b.x-b.w*.5,y=b.y-b.h*.5;
  slab(c,x,y,b.w,b.h,coal,rim,'#241d39',5);
  box(c,x+6,y+6,b.w-12,b.h-12,shade(c,x,y,0,b.h,['#050722',tint]));
  for(let j=0;j<b.w-23;j+=14) {
    const h=rnd()*b.h*.54+8;
    box(c,x+6+j,y+6,10,h,coal);
    box(c,x+7+j,y+6,3,h,rim+'80');
  }
  sparks(c,rnd,x+10,y+b.h*.37,b.w-25,b.h*.44,round(b.w*.26),'#fff4c682');
}

// Props are painted from the bottom middle of the collision rectangle.
// Cache both states independently. Actor fading stays outside the cache.
function raised(draw) {
  const cache=new WeakMap();
  return function prop(c,room,b,time,{player}={}) {
    if(b.kind==='plinth')return;
    c.save();c.translate(b.x,b.y+FOOT+b.h/2);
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
        brush.translate(px,364);draw(brush,b);
        atlas.set(key,layer);
      }
      c.drawImage(atlas.get(key),-px,-364);
    }
    c.restore();
  };
}

const red='#e13836',enamel='#ece6c9',teal='#26878f',steel='#8996a9',black='#0c1121';
const rust='#9b4534',orange='#fa721c',acid='#e5ff51',moss='#7a8a43',coral='#ff6b5b';
function tube(c,points,width,color,light) {
  shape(c,black,points,width+6);shape(c,color,points,width);
  shape(c,light,points.map(([x,y])=>[x-2,y-2]),Math.max(2,width*.27));
}
function stripes(c,x,y,w,h,tint) {
  box(c,x,y,w,h,black);
  for(let j=2;j<w-10;j+=15)shape(c,tint,[[x+j,y+h-2],[x+j+8,y+2]],6);
}
function beams(c,x,y,w,h,n,tint,lit) {
  const d=w/n;
  for(let j=0;j<n;j++){
    const u=x+j*d;
    tube(c,[[u,y],[u+d*.5,y+h],[u+d,y]],6,tint,lit);
  }
  for(const v of [y,y+h])slab(c,x-4,v-4,w+8,8,tint,lit,coal,2);
}
const pavement={
  [expo]:['#394952','#bc6253','#f9eddb','#438492','#dfbc8f'],
  [sarif]:['#080c18','#413546','#d6954b','#222330','#45424e'],
  [steelworks]:['#130b1b','#853530','#f88737','#301d2b','#69433b'],
  [pens]:['#0d131e','#365045','#b4c85d','#223432','#697048'],
  [camp]:['#3e4538','#7d7043','#a7aa76','#6e6f4f','#b4a57b'],
  [creo]:['#07152b','#415585','#ed801d','#142a47','#546782'],
  [roofs]:['#152041','#a85869','#ffbd93','#54698e','#c3c0c5']
};
function paving(c,layout,key) {
  const [outside,side,rim,gap,floor]=pavement[key];
  const natural=key===camp,roundEnds=natural||key===expo;
  c.lineCap=roundEnds?'round':'square';c.lineJoin=roundEnds?'round':'bevel';
  const layers=natural?[[16,outside],[13,side],[8,rim],[2,floor]]:
    [[14,outside],[11,side],[6,rim],[2,gap],[-6,floor]];
  for(const [delta,col] of layers) {
    for(const a of layout.paths)shape(c,col,a.points,a.width+delta);
  }
  c.lineCap='butt';
  const step=key===creo?22:key===pens?11:key===camp?61:key===sarif?49:29;
  c.setLineDash([key===pens?3:2,step]);
  for(const a of layout.paths)shape(c,gap+'6b',a.points,a.width-8);
  c.setLineDash([]);
  for(const a of layout.paths)for(let k=1;k<a.points.length;k++) {
    const [x,y]=a.points[k-1],[u,v]=a.points[k],len=Math.hypot(u-x,v-y);
    if(len<55)continue;
    c.save();c.translate(x,y);c.rotate(Math.atan2(v-y,u-x));
    for(const s of [-1,1]) {
      const rail=s*(a.width*.5-8);
      switch(key) {
        case camp:
          for(let j=42;j<len-32;j+=53) {
            box(c,j,rail,26,2,'#efe0b3b8');box(c,j+9,rail+2,12,2,'#e1d6a299');
          }
          break;
        case sarif:
          box(c,22,rail,len-44,2,'#746256');
          for(let j=49;j<len-30;j+=84)plate(c,rim,[[j-11,rail],[j+8,rail],[j+1,rail-6*s]],outside,2);
          break;
        case expo:
          box(c,22,rail,len-44,2,gap);
          for(let j=43;j<len-20;j+=75){
            box(c,j-10,rail-3,20,7,'#b53838');box(c,j-6,rail-1,12,3,enamel);
          }
          break;
        case steelworks:
          box(c,12,rail-4,len-24,8,outside);box(c,12,rail-2,len-24,3,'#ae7757');
          for(let j=38;j<len-13;j+=42)box(c,j-3,rail-3,7,6,'#4c2928');
          break;
        case pens:
          box(c,21,rail,len-42,2,gap);
          for(let j=42;j<len-20;j+=65) {
            box(c,j-8,rail-4,17,9,outside);
            oval(c,j-4,rail,2,2,rim);oval(c,j+4,rail,2,2,rim);
          }
          break;
        case creo:
          box(c,20,rail,len-40,3,'#c7cdd6');
          for(let j=41;j<len-36;j+=81)stripes(c,j-11,rail-5,36,10,rim);
          break;
        case roofs:
          box(c,18,rail,len-36,3,s===1?'#5889a8':'#ef6952');
          for(let j=40;j<len-21;j+=72) {
            box(c,j-3,rail-3,7,9,'#354877');box(c,j-2,rail-1,4,4,enamel);
          }
          break;
      }
    }
    c.restore();
  }
}

function expoGround(c,room,layout) {
  c.save();
  const rnd=groundTiles(c,room,143,['#415964','#668f91','#689b9d','#4d8787','#579693'],88,48);
  for(let i=0;i<54;i++){
    const x=rnd()*2840,y=rnd()*1770;
    for(let k=0;k<3;k++){
      c.save();c.translate(x,y);c.rotate(tau*k/6);
      oval(c,0,0,98,22,null,'#fff6c53f',3);c.restore();
    }
  }
  // An elevated rail on the outskirts and a tiled fan below the exhibition.
  const rail=[[12,213],[316,213],[441,88],[695,88],[789,182],[881,182],[1068,38],[1301,38],[1468,199],[1869,199]];
  tube(c,rail,19,'#29526a',enamel);
  for(const [x,y] of rail)slab(c,x-9,y-7,18,14,bronze,wax,coal);
  for(const b of layout.landmarks) {
    if(['pond','west','glass','museum'].includes(b.id))pool(c,b,rnd,'#35b6ba',enamel);
    else glow(c,b.x,b.y,Math.max(89,b.w),'#0c36456e');
  }
  paving(c,layout,expo);
  for(let i=-5;i<=5;i++){
    const u=815+i*68,v=644+2*i*i;
    const fan=[[820+i*5,809],[u-23,v],[u+18,v]];
    shape(c,i%2?'#bf423ac7':'#f9e3bc95',fan);
  }
  shape(c,enamel,[[504,699],[645,655],[818,644],[992,655],[1130,699]],6);
  for(const y of [790,802,814])box(c,565,y,515,5,y===802?red:wax);
  c.save();c.translate(820,774);c.scale(1,.67);star(c,0,0,65,5,red,wax);c.restore();
  c.restore();
}

function sarifGround(c,room,layout) {
  c.save();
  const rnd=groundTiles(c,room,89,['#101020','#211f2a','#282332','#1b1b28','#302735'],112,46);
  for(let i=0;i<230;i++) {
    const x=rnd()*2800,y=rnd()*1740;
    shape(c,i%2?'#cd83361f':'#bdcbda16',[[x,y],[x+169,y],[x+103,y-99]]);
    shape(c,'#f8b25c30',[[x,y],[x+104,y-99],[x+167,y]],1);
  }
  for(const b of layout.landmarks) {
    if(['pool','glass','water'].includes(b.id))pool(c,b,rnd,'#5e4e6a','#ddb077');
    else if(b.id==='shaft')gap(c,b,rnd,'#925339','#ba9455');
    else glow(c,b.x,b.y,Math.max(147,b.w),'#09091fca');
  }
  paving(c,layout,sarif);
  for(const [x,n,h] of [[359,5,199],[614,15,304],[945,6,137],[1226,10,165],[1560,10,133]]) {
    for(let j=0;j<h;j+=5){
      const k=1-j/h;
      const u=x+Math.sin(j*.73)*4+j*.34;
      box(c,u-n*7,512+j,n*14,5,'#100b223e');
      for(let i=0;i<n;i++)if(rnd()<k*.62)box(c,u-n*7+i*14,512+j,8,2+3*rnd(),i%3?'#ffc6647e':'#ffe6b269');
    }
  }
  for(const x of [386,1116,1632]) {
    const p=[[x,716],[x+132,581],[x+236,581]];
    shape(c,'#f9bd6639',p,9);shape(c,'#edb05da3',p,2);
  }
  for(let j=0;j<11;j++)box(c,770+j*11,732+j*2,5,61,'#f4cf885c');
  c.restore();
}

function steelGround(c,room,layout) {
  c.save();
  const rnd=groundTiles(c,room,172,['#160c1b','#352231','#402b2e','#492834','#40232d'],97,44);
  for(let j=0;j<410;j++) {
    const x=rnd()*2870,y=rnd()*1790;
    oval(c,x,y,17+rnd()*72,5+rnd()*31,'#15132646');
    sparks(c,rnd,x-27,y-6,55,18,10,'#b550307d');
  }
  for(const y of [655,675,691])tube(c,[[51,y],[689,y],[764,y+45],[1333,y+45],[1382,y],[1780,y]],9,'#703539','#db7741');
  for(const b of layout.landmarks){
    if(['pit','quench','cinder','canal','hot'].includes(b.id)){
      gap(c,b,rnd,'#ae2b15',rust);
      const x=b.x-b.w*.5+7,y=b.y+b.h*.5-31;
      box(c,x,y,b.w-14,21,'#fa5c19');
      box(c,x,y+11,b.w-14,9,'#ffb22b');
      sparks(c,rnd,x,y+6,b.w-19,13,round(b.w*.36),wax);
      glow(c,b.x,y,b.w*.75,'#fe4c236b');
    }
  }
  paving(c,layout,steelworks);
  for(const x of [639,880,1110])glow(c,x,517,176,'#ff7b2248');
  for(const j of [0,1,2]) {
    const p=[[820+j*19,599],[876+j*19,655],[1047+j*19,655],[1091+j*19,611]];
    tube(c,p,8,rust,'#fd9038');
  }
  stripes(c,524,798,198,13,amber);stripes(c,935,798,176,13,amber);
  c.restore();
}

function pensGround(c,room,layout) {
  c.save();
  const rnd=groundTiles(c,room,251,['#0d151e','#273b35','#303a32','#273431','#384229'],55,29);
  for(let j=0;j<113;j++){
    const x=rnd()*2880,y=rnd()*1800;
    oval(c,x,y,89,29,'#142d27a3');
    oval(c,x-20,y+4,44,13,'#60792a75');
    sparks(c,rnd,x-51,y-13,74,15,8,'#b3c94192');
  }
  for(let j=0;j<4;j++) {
    const y=712+j*12;
    tube(c,[[50,y],[414,y],[455,y-41],[669,y-41],[730,y+20],[972,y+20],[1033,y-41],[1620,y-41]],10,'#2e6d55','#8a9c45');
  }
  for(const b of layout.landmarks) {
    if(['drain','toxic','quarry','wash'].includes(b.id))pool(c,b,rnd,'#85a725','#a56d38');
    else glow(c,b.x,b.y,Math.max(89,b.w),'#071a1ac9');
  }
  paving(c,layout,pens);
  for(let j=0;j<3;j++){
    const x=1110-j*116,y=744;
    const pts=[[x-43,y],[x+2,y-35],[x+29,y-35],[x-11,y],[x+29,y+32],[x+2,y+32]];
    plate(c,'#90a733',pts,'#18241e',5);
    sparks(c,rnd,x-15,y-4,16,13,10,'#292d1e90');
  }
  c.restore();
}

function bush(c,x,y,r,seed) {
  const rand=noise(seed);
  oval(c,x,y,r,r*.64,'#243737');
  for(let i=0;i<34;i++){
    const a=i*tau/10,k=r*rand()*.84;
    const u=x+k*Math.cos(a),v=y+k*.68*Math.sin(a),w=r*(.19+rand()*.13);
    oval(c,u,v,w,w*.72,'#37523d');oval(c,u-2,v-3,w*.83,w*.61,'#647840');
    oval(c,u-3,v-6,w*.61,w*.52,'#93a257');
    if(i%3===0)box(c,u-5,v-8,5,4,'#c7c388');
  }
}
function campGround(c,room,layout) {
  c.save();
  const rnd=groundTiles(c,room,64,['#343b32','#62684b','#555d42','#60634a','#687053'],96,43);
  for(let j=0;j<258;j++){
    const x=rnd()*2880,y=rnd()*1800;
    bush(c,x,y,18+rnd()*48,j);
  }
  for(const [x,y,dir] of [[504,471,1],[1530,461,-1],[468,909,1]]) {
    for(let i=0;i<14;i++){
      const branch=[[x,y]];
      let u=x,v=y;
      for(let j=0;j<6;j++){
        u+=dir*(24+rnd()*47);v+=i<9?rnd()*72:-rnd()*53;
        branch.push([u,v]);
      }
      tube(c,branch,6+rnd()*8,'#5b4938','#8e7d51');
    }
  }
  for(const b of layout.landmarks) {
    if(['pool','canal','stream'].includes(b.id))pool(c,b,rnd,'#627564','#8c935f');
    else if(b.id==='rubble')gap(c,b,rnd,'#75533c','#8c886e');
    else glow(c,b.x,b.y,Math.max(112,b.w),'#182d28bd');
  }
  paving(c,layout,camp);
  for(let i=0;i<3900;i++) {
    const x=rnd()*2760,y=rnd()*1800;
    box(c,x,y,2,6,'#eed89277');box(c,x+3,y-3,3,7,'#132f2945');
    if(i%6===0)box(c,x-4,y+2,9,3,'#49362d58');
  }
  for(let j=0;j<10;j++) {
    box(c,732+j*19,740,10,39,'#eee0ab7c');
    sparks(c,rnd,732+j*19,742,8,35,5,'#84744b98');
  }
  c.restore();
}
function creoGround(c,room,layout) {
  c.save();
  const rnd=groundTiles(c,room,237,['#081732','#203450','#263d5e','#203f58','#26395f'],99,54);
  for(let i=0;i<120;i++){
    const x=rnd()*2690,y=rnd()*1800;
    for(let j=0;j<8;j++)box(c,x+j*9,y,5,28,'#0f1f3a90');
    sparks(c,rnd,x,y,83,27,6,'#58a1bf88');
  }
  for(const b of layout.landmarks) {
    if(['vat','trench','abyss'].includes(b.id))gap(c,b,rnd,'#0b537f','#e58227');
    else glow(c,b.x,b.y,Math.max(97,b.w),'#050a2196');
  }
  paving(c,layout,creo);
  for(const x of [584,1103]){
    for(let j=0;j<3;j++) {
      const s=x===584?1:-1;
      const line=[[x,533],[x,612+j*15],[x+38*s,650+j*15],[x+118*s,650+j*15]];
      tube(c,line,6,'#425576',j===1?orange:steel);
    }
  }
  // Loading bays flank a clear central lane between the two manipulators.
  for(const x of [643,904]){
    slab(c,x,718,116,106,'#203452','#a4bbd6','#183050',3);
    for(let j=0;j<8;j++){
      box(c,x+6+j*13,723,8,94,'#46617f');box(c,x+6+j*13,723,3,94,steel);
    }
    for(const y of [748,785])shape(c,'#f68e33',[[x+25,y],[x+56,y-19],[x+89,y]],9);
  }
  stripes(c,615,850,431,10,orange);
  c.restore();
}
function roofsGround(c,room,layout) {
  c.save();
  const rnd=groundTiles(c,room,319,['#13203c','#394e71','#45567d','#4b6986','#43557b'],31,66);
  for(let i=0;i<130;i++) {
    const x=75+rnd()*2780,y=54+rnd()*1700;
    for(let j=0;j<6;j++) {
      box(c,x+j*16,y+Math.sin(j*.6)*21,11,45,'#2c37667c');
      box(c,x+j*16,y+Math.sin(j*.6)*21,11,3,'#9cc1d77c');
    }
  }
  for(const b of layout.landmarks) {
    if(['mist','courtyard','glass','canal'].includes(b.id)){
      gap(c,b,rnd,'#457cba','#ab9cb1');
      for(let i=0;i<11;i++){
        const x=b.x+(rnd()-.5)*(b.w-21),y=b.y+rnd()*b.h*.29;
        box(c,x,y,5,3,i%2?coral:ice);
      }
    } else glow(c,b.x,b.y,Math.max(95,b.w),'#142242a4');
  }
  paving(c,layout,roofs);
  for(const [x,y] of [[820,720],[558,672],[1060,569],[1451,811]]) {
    for(let k=0;k<8;k++) {
      const v=y+9*k;
      box(c,x-34,v,68,6,'#525e77');box(c,x-33,v,66,2,'#ede7d2');
    }
    for(const s of [-1,1]) {
      box(c,x+32*s,y,5,73,coral);box(c,x+32*s,y,2,73,wax);
    }
  }
  for(const j of [0,1,2]) {
    const y=674+j*13;
    const cable=[[814,y],[1076,y],[1127,y-50],[1281,y-50],[1331,y],[1438,y]];
    shape(c,'#2e426e',cable,8);shape(c,j===0?coral:ice,cable,3);
  }
  c.restore();
}

// The pavilion parade and its machines. The bright porcelain and scarlet
// joints pick up the rhythm of the rails embedded in the courtyard.
function enamelColumn(c,x,y,r,h,accent) {
  const g=shade(c,x-r,0,r*2,0,['#486a7c','#9bb9bb',wax,'#efe5c2','#648ca0']);
  box(c,x-r-3,y-h,r*2+6,h,coal);box(c,x-r,y-h,r*2,h,g);
  oval(c,x,y,r,5,teal,coal,3);oval(c,x,y-h,r,6,enamel,coal,2);
  for(const v of [y-12,y-h+11]) {
    oval(c,x,v,r+4,7,accent,coal,3);oval(c,x,v-3,r+4,5,g,coal,1);
  }
}
function atomGlass(c,x,y,r) {
  c.save();c.translate(x,y);
  const lens=shade(c,-r,0,r*2,r,['#4a8095','#aae3e2','#2e7991','#14445c']);
  oval(c,0,0,r,r,lens,coal,5);oval(c,0,0,r-4,r-4,null,wax,2);
  for(let i=0;i<3;i++){
    oval(c,0,0,r*.86,r*.36,null,i===1?amber:enamel,3);
    oval(c,r*.86,0,5,5,red,coal,2);c.rotate(tau/3);
  }
  star(c,0,0,r*.35,5,red,wax);
  glow(c,-r*.45,-r*.43,r*.86,'#fffad17d');c.restore();
}
function fairHall(c,r) {
  stairs(c,0,0,r,5,'#859ca0',enamel,'#325773');
  const g=shade(c,0,-169,0,135,['#134166','#438b9e','#90d8cb','#255673']);
  slab(c,-r+18,-163,r*2-36,122,g,wax,coal);
  for(let j=-5;j<=5;j++){
    const x=j*22;
    box(c,x-3,-157,6,109,coal);box(c,x-2,-157,2,109,ice);
    box(c,x-16,-107,14,3,enamel);box(c,x-16,-68,14,3,enamel);
  }
  for(const s of [-1,1]){
    const p=[[49*s,-66],[99*s,-130],[133*s,-231],[126*s,-233],[87*s,-175],[36*s,-151]];
    plate(c,enamel,p,coal,6);shape(c,red,p.slice(0,3),5);
    for(const i of [68,113])enamelColumn(c,i*s,-37,10,116,red);
  }
  const cap=shade(c,-130,-144,260,0,['#892034',red,'#ea744d',red,'#892034']);
  oval(c,0,-158,r,20,cap,coal,4);
  oval(c,0,-167,r,14,enamel,teal,3);
  for(let j=-6;j<=6;j++)box(c,j*21-5,-152,10,7,amber);
  atomGlass(c,0,-150,69);
  slab(c,-40,-91,80,54,red,wax,coal);
  for(const s of [-1,1]){
    box(c,18*s-12,-85,24,36,'#ffd583');
    box(c,18*s-6,-85,6,36,'#fff6bb');
  }
}
function rocket(c,r) {
  for(const s of [-1,1]) {
    const wing=[[s*25,-90],[s*r*.87,-38],[s*r*.89,-5],[s*33,-32]];
    plate(c,red,wing);shape(c,wax,wing.slice(0,3),4);
  }
  const hull=shade(c,-43,0,86,0,['#354b62','#6c9194',wax,enamel,'#8ea5af','#304563']);
  plate(c,hull,[[-26,-40],[-44,-114],[-39,-184],[-19,-231],[0,-255],[19,-231],[39,-184],[44,-114],[26,-40]],coal,6);
  plate(c,red,[[-29,-210],[0,-258],[29,-210]],coal,4);
  for(const [y,w] of [[-178,38],[-89,36],[-69,30]])box(c,-w,y,w*2,8,red);
  oval(c,0,-135,27,27,'#143f5f',coal,4);oval(c,0,-135,21,21,teal,ice);
  oval(c,-6,-142,9,7,'#c9fffa');
  slab(c,-30,-44,60,21,teal,enamel,coal);
  stairs(c,0,0,r*.69,3,teal,wax,coal);
  for(let j=-2;j<=2;j++)box(c,j*10,-41,5,15,amber);
}
function displayArm(c,r,h) {
  enamelColumn(c,0,-7,r*.68,32,red);
  const pts=[[0,-40],[-r*.67,-h*.54],[r*.3,-h*.8],[r*.23,-h]];
  tube(c,pts,21,red,enamel);
  for(const [x,y] of pts) {
    oval(c,x,y,14,14,enamel,coal,3);light(c,x,y,6,teal);
  }
  atomGlass(c,r*.21,-h-9,r*.52);
}
function expoProp(c,b) {
  const r=b.w/2;
  switch(b.id){
    case 'sky':rocket(c,r);break;
    case 'atom':fairHall(c,r);break;
    case 'exhibit':displayArm(c,r,145);break;
    case 'arch':
      for(const s of [-1,1]) {
        enamelColumn(c,r*s*.73,-9,16,131,red);
        tube(c,[[r*s*.73,-112],[s*36,-167],[0,-171]],20,teal,wax);
      }
      star(c,0,-151,30,5,red,wax);break;
    case 'tram':case 'rail': {
      enamelColumn(c,0,-9,18,81,red);
      const y=b.id==='tram'?-116:-75;
      oval(c,0,y,r,42,enamel,coal,4);slab(c,-r+6,y-23,2*r-12,44,teal,wax,red);
      for(let j=-2;j<=2;j++)box(c,j*r*.32-5,y-18,11,27,ice);break;
    }
    case 'garden':
      slab(c,-r,-29,b.w,25,red,wax,bronze);
      bush(c,0,-58,r*.91,12);
      for(let i=-2;i<=2;i++)star(c,i*19,-59+Math.cos(i)*8,9,5,red,enamel);
      break;
    case 'left':case 'right':
      enamelColumn(c,0,-9,r*.48,84,red);
      atomGlass(c,0,-100,31);break;
    case 'banners':
      for(let j=-1;j<=1;j++){
        const x=j*56;
        enamelColumn(c,x,-5,7,109,teal);
        plate(c,red,[[x-24,-117],[x+24,-117],[x+24,-41],[x,-50],[x-24,-41]]);
        star(c,x,-85,15,5,amber,coal);
      }
      break;
    case 'pass':
      if(!b.opened){
        for(const y of [-27,-54])slab(c,-44,y,88,13,red,wax,bronze);
        star(c,0,-36,23,5,amber);
      }
      for(const s of [-1,1]){
        enamelColumn(c,s*46,-6,9,76,red);
        light(c,s*46,-85,6,b.opened?mint:red);
      }
      break;
  }
}

const sun='#ffab39',smoke='#3e3b4c',brass='#a86c34',honey='#ffe78b';
function prism(c,x,y,w,h,sign,seed){
  const rnd=noise(seed);
  const a=x-sign*w*.46,b=x+sign*w*.46;
  const outline=[[a,y],[a,y-h+38],[x,y-h],[b,y-h+17],[b,y]];
  plate(c,shade(c,a,0,b-a,0,[smoke,black,brass,'#503323',black]),outline,coal,7);
  for(let i=0;i<9;i++){
    const u=a+(b-a)*i/9;
    const top=y-h+41-4*Math.min(i,8-i);
    const wid=(b-a)/11;
    box(c,u,top,wid,y-top,black);
    for(let v=top+4;v<y-8;v+=11)box(c,u,v,wid,7,rnd()>.46?(i%2?sun:honey):'#755032');
  }
  for(const z of [.34,.78])shape(c,'#080c19',[[a,y-h*z],[b,y-h*z-22]],7);
  shape(c,brass,outline.slice(1,4),5);shape(c,sun,[[x,y-h],[x,y]],3);
  box(c,x-1,y-h-23,3,27,steel);light(c,x,y-h-24,3,sun);
}
function atrium(c,r) {
  prism(c,-77,-38,121,174,-1,37);prism(c,-11,-39,111,232,1,73);
  prism(c,87,-42,98,141,1,55);
  const facade=[[-r,-35],[-r,-79],[-78,-148],[47,-181],[137,-131],[r,-37]];
  plate(c,'#111423',facade,coal,8);
  const mesh=[[-139,-65],[-84,-133],[-9,-79],[34,-162],[67,-91],[123,-131],[137,-53]];
  shape(c,brass,mesh,8);shape(c,honey,mesh,2);
  for(let i=0;i<mesh.length-1;i++){
    const [x,y]=mesh[i],[u,v]=mesh[i+1];
    shape(c,i%2?'#603c24':'#8c5329',[[x,y+5],[u,v+5],[u,-54]]);
    box(c,x,y,2,-y-40,sun);
  }
  stairs(c,0,0,r,5,smoke,'#908378',black);
  const roof=[[-124,-89],[80,-115],[133,-99],[-76,-76]];
  plate(c,'#302a31',roof,coal,5);shape(c,sun,roof.slice(0,3),4);
  slab(c,-52,-83,111,47,'#181720',brass,coal);
  for(let j=0;j<5;j++)box(c,-44+j*20,-79-j*2,15,37+j*2,j%2?honey:'#ca7231');
  for(const s of [-1,1])light(c,s*80,-49,5,sun);
}
function helixSign(c,r) {
  stairs(c,0,-2,r,3,smoke,brass,black);
  plate(c,'#131724',[[-38,-24],[-38,-152],[44,-182],[44,-25]],steel,4);
  for(let i=0;i<11;i++) {
    const y=-146+i*11,w=24*Math.cos(i*.5);
    box(c,-Math.abs(w),y,2*Math.abs(w),2,brass);
    oval(c,w,y,5,5,honey);oval(c,-w,y,4,4,sun);
  }
  glow(c,0,-108,r+20,'#f3a3324e');
  shape(c,sun,[[-39,-147],[44,-176]],3);
}
function kiosk(c,r,h) {
  slab(c,-r,-h,2*r,h-4,'#272834',steel,black,4);
  slab(c,-r+6,-h+8,2*r-12,h*.61,'#131423',sun,black);
  for(let i=-4;i<=4;i++) {
    const v=h*(.26+Math.cos(i*.81)*.14);
    box(c,i*r*.18-3,-h*.35-v,7,v,i%2?honey:sun);
  }
  box(c,-r+13,-h*.29,2*r-26,3,sun);
  for(let j=0;j<4;j++)box(c,-r*.66+j*r*.37,-16,11,6,steel);
}
function sarifProp(c,b) {
  const r=b.w/2;
  switch(b.id){
    case 'atrium':atrium(c,r);break;
    case 'spire':prism(c,0,-9,b.w,214,-1,75);break;
    case 'ladder':helixSign(c,r);break;
    case 'lab':
      prism(c,-28,-36,116,132,-1,81);
      prism(c,41,-16,65,112,1,24);
      stairs(c,0,0,r,4,smoke,steel,black);
      for(const x of [-35,0,35])box(c,x-12,-72,24,39,x?brass:sun);
      shape(c,sun,[[-r,-51],[r,-92]],4);break;
    case 'screen':kiosk(c,r,124);break;
    case 'lamp':case 'camera':case 'copper':
      stairs(c,0,-5,r,2,smoke,steel,black);
      tube(c,[[0,-15],[0,-110],[22,-135]],14,smoke,brass);
      if(b.id==='copper')kiosk(c,r,65);
      else {
        const tint=b.id==='camera'?red:sun;
        plate(c,smoke,[[-13,-118],[29,-144],[42,-132],[12,-110]],steel,3);
        light(c,18,-122,6,tint);
        shape(c,tint+'37',[[18,-119],[67,-52],[16,-71]]);
      }
      break;
    case 'canopy':
      for(const s of [-1,1])slab(c,r*s*.76-4,-83,8,79,steel,brass,coal);
      slab(c,-r+16,-36,b.w-32,15,smoke,sun,coal);
      plate(c,'#241822',[[-r,-60],[-r,-83],[r,-129],[r,-87]],steel,6);
      shape(c,sun,[[-r,-72],[r,-98]],5);break;
    case 'rail':
      slab(c,-r,-55,2*r,52,smoke,steel,black);
      for(let j=-2;j<=2;j++)box(c,j*17-4,-47,8,30,sun);
      break;
    case 'pass':
      if(!b.opened){
        for(let i=-4;i<=4;i++)box(c,i*10-3,-52,6,45,brass);
        shape(c,honey,[[-48,-17],[45,-56]],5);
        shape(c,honey,[[-48,-55],[45,-16]],5);
      }
      for(const s of [-1,1]){
        slab(c,s*47-6,-71,12,68,smoke,brass,black);
        light(c,s*47,-61,5,b.opened?mint:sun);
      }
      break;
  }
}

const iron='#49363c',slag='#ca4a27',lava='#ff6f1b';
function tank(c,x,y,r,h,wall,rim,hot=false) {
  const g=shade(c,x-r,0,r*2,0,[coal,wall,rim,wall,'#2c202c']);
  box(c,x-r-3,y-h,r*2+6,h,coal);box(c,x-r,y-h,r*2,h,g);
  oval(c,x,y,r,8,g,coal,3);oval(c,x,y-h,r,8,wall,coal,3);
  const k=Math.max(2,round(h/41));
  for(let i=0;i<k;i++) {
    const v=y-h+8+(h-18)*i/(k-1);
    slab(c,x-r-5,v-4,r*2+10,9,wall,rim,coal,2);
    for(let d=-r+3;d<r;d+=17)box(c,x+d,v,4,3,rim);
  }
  oval(c,x,y-h-1,r*.79,5,hot?lava:coal);
  if(hot)glow(c,x,y-h,r+30,'#ff682258');
}
function ironLadder(c,x,y,h) {
  for(const s of [-1,1])box(c,x+s*10-2,y-h,5,h,coal);
  for(let j=12;j<h;j+=13){
    box(c,x-11,y-j,23,5,coal);box(c,x-10,y-j,21,3,steel);
  }
}
function blastStack(c,r) {
  tank(c,-27,-103,36,124,rust,'#d3834b',true);
  tank(c,50,-60,14,192,iron,rust,true);
  beams(c,-r+18,-157,r*2-30,31,4,iron,bronze);
  const metal=shade(c,-r,0,r*2,0,[black,'#7c3d2c','#cd7042',rust,iron,coal]);
  plate(c,metal,[[-r,-11],[-r+9,-92],[-51,-131],[34,-131],[r-13,-67],[r,-10]],coal,7);
  for(const v of [-105,-67,-26]) {
    const w=r+v*.32;
    slab(c,-w,v,w*2,12,iron,'#ce7050',coal);
    for(let x=-w+3;x<w;x+=16)box(c,x,v+3,4,4,amber);
  }
  for(const s of [-1,1]){
    tube(c,[[s*27,-32],[s*59,-52],[s*77,-113],[s*73,-183],[s*47,-197]],14,rust,bronze);
  }
  ironLadder(c,48,-11,168);
  slab(c,-43,-83,70,75,iron,rust,coal,4);
  for(let j=-2;j<=2;j++){
    box(c,j*11-10,-68,7,49,lava);
    box(c,j*11-9,-60,4,38,wax);
  }
  glow(c,-5,-47,75,'#ff582999');
}
function ladle(c,r) {
  for(const s of [-1,1]){
    const x=(r-20)*s;
    slab(c,x-12,-204,24,201,iron,rust,coal,3);
    for(let j=0;j<7;j++)box(c,x-10,-36-j*24,20,5,bronze);
    slab(c,x-21,-28,42,26,rust,steel,coal);
    light(c,x,-199,5,red);
  }
  beams(c,-r+6,-196,r*2-12,31,8,rust,bronze);
  const x=-51;
  slab(c,x-66,-188,132,34,iron,rust,coal);
  stripes(c,x-62,-173,124,13,amber);
  for(const s of [-1,1])for(let i=0;i<8;i++)oval(c,x+s*39,-153+i*8,4,7,null,'#ad755e',3);
  c.save();c.translate(x,-96);c.rotate(.41);
  plate(c,'#7f3b2d',[[-55,-27],[55,-27],[41,33],[-37,33]],coal,6);
  for(const v of [-14,15])slab(c,-44,v,88,9,iron,bronze,black);
  oval(c,0,-29,58,14,lava,coal,6);oval(c,0,-29,52,10,amber);
  oval(c,0,-29,38,5,wax);
  oval(c,-4,-1,18,18,iron,bronze,4);oval(c,-4,-1,8,8,coal);
  c.restore();
  slab(c,-16,-41,r-36,35,iron,rust,coal,5);
  oval(c,47,-46,65,13,lava,coal,5);oval(c,47,-46,54,10,amber);
  const pour=[[8,-98],[24,-85],[33,-64],[38,-42]];
  shape(c,slag,pour,25);shape(c,lava,pour,19);shape(c,wax,pour,8);
  glow(c,35,-58,83,'#ff8b219d');sparks(c,noise(18),-8,-74,103,34,23,wax);
  ironLadder(c,128,-23,136);
}
function slagCart(c,r,tint) {
  for(const s of [-1,1]){
    oval(c,s*r*.61,-17,16,16,coal,steel,3);oval(c,s*r*.61,-17,7,7,rust);
  }
  plate(c,tint,[[-r,-73],[r,-73],[r*.67,-26],[-r*.67,-26]],coal,5);
  for(let i=-2;i<=2;i++)box(c,i*r*.31,-69,6,36,iron);
  slab(c,-r,-81,2*r,13,tint,bronze,coal);
  stripes(c,-r*.51,-53,r,13,amber);
}
function steelProp(c,b) {
  const r=b.w/2;
  switch(b.id){
    case 'stack':blastStack(c,r);break;
    case 'crane':ladle(c,r);break;
    case 'oven':
      slab(c,-r,-118,r*2,113,iron,'#ad6447',coal);
      slab(c,-r+8,-103,2*r-16,85,'#5d241f',bronze,coal);
      for(let j=-4;j<=4;j++) {
        const h=57-j*j*1.6;
        box(c,j*14-4,-28-h,9,h,lava);box(c,j*14-2,-30-h*.68,4,h*.67,wax);
      }
      glow(c,0,-51,72,'#ff702194');stripes(c,-r,-18,r*2,13,amber);break;
    case 'tower':case 'pier':case 'silo':case 'fuel':
      tank(c,0,-10,r-7,b.id==='tower'?209:137,b.id==='fuel'?iron:rust,'#b07557',b.id==='tower');
      ironLadder(c,6,-6,b.id==='tower'?189:121);
      break;
    case 'trolley':slagCart(c,r,rust);break;
    case 'roll':
      for(let i=0;i<3;i++){
        const x=i===2?0:i===0?-31:31,y=i===2?-86:-36;
        oval(c,x,y,32,32,iron,coal,4);oval(c,x,y,27,27,null,rust,4);oval(c,x,y,16,16,coal,steel,3);
      }
      break;
    case 'pass':
      if(!b.opened){
        for(const y of [-27,-54])slab(c,-49,y,98,10,iron,rust,coal);
        stripes(c,-45,-52,90,16,amber);
      }
      for(const s of [-1,1]){
        slab(c,s*46-6,-81,12,75,rust,bronze,coal);light(c,s*46,-80,6,b.opened?mint:red);
      }
      break;
  }
}

const bile='#9bb72d',sewer='#335346',mud='#745639';
function cog(c,x,y,r,tint) {
  c.save();c.translate(x,y);
  for(let i=0;i<14;i++){
    box(c,-r*.09,-r,r*.18,r*.27,tint);
    if(i%2===0)box(c,-3,-r*.8,6,r*.8,bronze);
    c.rotate(tau/14);
  }
  oval(c,0,0,r*.78,r*.78,null,coal,r*.26);
  oval(c,0,0,r*.78,r*.78,null,tint,r*.14);
  oval(c,0,0,r*.26,r*.26,coal,amber,2);c.restore();
}
function fence(c,x,y,r,h,seed) {
  const slime=shade(c,0,y-h,0,h,[coal,'#3b5835','#839d3e','#344935']);
  slab(c,x-r,y-h,r*2,h,slime,moss,coal);
  const n=Math.floor(r/9);
  for(let i=1;i<=n;i++){
    const u=x-r+2*r*i/(n+1);
    const bend=Math.sin(i*7+seed)*4;
    tube(c,[[u,y],[u+bend,y-h*.39],[u-bend,y-h]],6,coal,mud);
  }
  const points=[[x-r-3,y-h],[x+r+2,y-h-7]];
  shape(c,coal,points,17);shape(c,mud,points,10);
  for(const s of [-1,1]){
    slab(c,x+r*s-6,y-h-12,12,h+12,mud,moss,coal);
    light(c,x+r*s,y-h-16,4,bile);
  }
  box(c,x-r,y-18,2*r,16,coal);
  for(let j=0;j<=n;j++)box(c,x-r+j*(2*r-7)/n,y-11,6,6,moss);
}
function hook(c,x,y,k) {
  c.save();c.translate(x,y);c.scale(k,k);
  for(let i=0;i<5;i++)oval(c,0,i*9,4,8,null,bronze,3);
  tube(c,[[0,38],[1,62],[12,73],[25,70],[31,55]],8,iron,steel);
  plate(c,steel,[[23,57],[34,40],[34,60]],coal,2);c.restore();
}
function horn(c,x,y,dir) {
  c.save();c.translate(x,y);c.scale(dir,1);c.rotate(-.27);
  const tint=shade(c,0,-28,0,56,['#9f5122','#ffae3f',bronze,'#70362b',coal]);
  plate(c,tint,[[0,-12],[25,-16],[49,-32],[76,-55],[76,52],[49,31],[25,15],[0,13]],coal,6);
  oval(c,76,0,29,55,mud,coal,6);
  oval(c,78,0,23,48,coal,'#d7842b',4);
  oval(c,71,0,11,26,bile);oval(c,74,0,8,19,'#28331c');
  for(const u of [18,29])box(c,u,-15,6,31,iron);
  c.restore();
}
function siren(c,r) {
  tank(c,0,-7,r*.73,64,sewer,moss);
  tube(c,[[8,-59],[-19,-110],[2,-141],[-14,-194]],21,mud,bile);
  for(let i=0;i<4;i++)box(c,-24,-82-i*23,36,8,coal);
  horn(c,-21,-134,-1);horn(c,-4,-169,1);
  slab(c,-29,-206,38,33,mud,amber,coal);light(c,-9,-197,11,red);
  cog(c,0,-47,34,bronze);
}
function press(c,r) {
  tank(c,0,-13,r*.74,119,sewer,moss);
  for(const s of [-1,1]) {
    const pipe=[[s*49,-24],[s*88,-37],[s*97,-116],[s*83,-143],[s*54,-149],[s*48,-177]];
    tube(c,pipe,15,sewer,moss);
    cog(c,s*79,-35,31,bronze);
  }
  const mouth=[[-62,-39],[-64,-100],[-45,-121],[32,-111],[68,-96],[54,-26]];
  plate(c,'#152622',mouth,coal,9);
  for(let i=-3;i<=3;i++) {
    const x=i*15,y=-110+i*2;
    plate(c,i%2?moss:'#d2b374',[[x-7,y],[x,y+23],[x+7,y]],coal,2);
    plate(c,bronze,[[x-7,-39],[x,-60],[x+7,-39]],coal,2);
  }
  glow(c,0,-66,72,'#b2ff364d');
  stripes(c,-54,-21,108,14,bile);
  tank(c,-12,-136,34,61,mud,bronze);
}
function pensProp(c,b) {
  const r=b.w/2;
  switch(b.id){
    case 'fence':
      for(let j=-1;j<=1;j++)fence(c,j*100,-7,47,j?104:138,j);
      tube(c,[[-149,-163],[-77,-152],[-32,-171],[58,-165],[112,-145],[152,-148]],11,mud,bronze);
      for(const x of [-106,-17,105])hook(c,x,-150,.74);
      break;
    case 'siren':siren(c,r);break;
    case 'press':press(c,r);break;
    case 'sump':case 'tank':
      tank(c,0,-8,r*.77,b.id==='sump'?128:165,sewer,bile);
      for(const s of [-1,1])tube(c,[[0,-22],[s*r,-37],[s*r,-91],[s*37,-106]],11,mud,bronze);
      for(let j=-2;j<=2;j++)box(c,j*12-3,-86,7,30,acid);
      glow(c,0,-67,62,'#ceff373b');break;
    case 'post':
      fence(c,0,-5,r-8,86,33);light(c,0,-76,8,red);break;
    case 'hook':
      slab(c,-r,-18,b.w,16,bronze,amber,coal);
      tube(c,[[-r*.67,-11],[-r*.52,-144],[r*.71,-159]],14,mud,moss);
      hook(c,13,-148,1.43);break;
    case 'feeder':
      fence(c,0,-6,r-12,85,11);
      stripes(c,-r+22,-45,2*r-44,14,bile);
      for(const s of [-1,1])cog(c,s*r*.79,-33,27,bronze);break;
    case 'cog':
      tank(c,0,-9,48,61,sewer,moss);cog(c,0,-61,62,bronze);break;
    case 'claw':
      for(const s of [-1,1])slab(c,r*s-11,-135,17,132,mud,moss,coal);
      beams(c,-r,-129,b.w,23,6,sewer,moss);
      for(let i=-2;i<=2;i++)hook(c,i*42,-109,1-.08*Math.cos(i));
      break;
    case 'pass':
      if(!b.opened){
        fence(c,0,-6,42,58,18);stripes(c,-39,-44,78,14,bile);
      }
      for(const s of [-1,1]) {
        slab(c,s*49-5,-84,10,82,sewer,moss,black);
        light(c,s*49,-78,5,b.opened?mint:red);
      }
      break;
  }
}

const dust='#998768',linen='#e9cd98',khaki='#68643d',trunk='#5f4c38';
function tree(c,x,y,r,h,seed) {
  const rand=noise(seed);
  const pts=[[x-5,y],[x+10,y-h*.42],[x-8,y-h*.61],[x+18,y-h*.82],[x,y-h]];
  tube(c,pts,18,trunk,dust);
  for(let j=0;j<7;j++){
    const u=x+(j-3)*r*.31,v=y-h+rand()*.31*h;
    tube(c,[pts[1],[u*.64+x*.36,v+24],[u,v]],7,trunk,dust);
    bush(c,u,v,r*.53,j+6);
  }
  bush(c,x-4,y-h-15,r*.72,19);
  for(let j=-2;j<=2;j++) {
    const u=j*r*.52;
    tube(c,[[x+2,y-31],[x+u*.44,y-23],[x+u,y-4]],6,trunk,dust);
  }
}
function roots(c,x,y,h,n,seed) {
  const rnd=noise(seed);
  for(let j=0;j<n;j++){
    const u=x+(j-n*.5)*9,v=y+rnd()*23;
    const points=[];
    for(let i=0;i<9;i++){
      const a=u+9*Math.sin(i+j),b=v+h*(1-rnd()*.16)*i/9;
      points.push([a,b]);
      if(i%2)oval(c,a-3,b,5,8,j%2?'#3e5b3e':'#88973e');
    }
    shape(c,j%2?'#617437':'#2d4d36',points,3);
  }
}
function towerRuin(c,r) {
  const rnd=noise(719);
  const colors=['#464c47','#68685a','#46473c'];
  for(let j=0;j<5;j++){
    const y=-47-j*36,x=-r+8+(j>2?31:0),w=2*r-(j>2?74:13);
    box(c,x,y,w,42,'#383b3c');
    for(let u=x+6;u<x+w-21;u+=24) {
      box(c,u,y+4,17,29,colors[Math.floor(rnd()*3)]);
      box(c,u,y+4,2,29,dust);box(c,u+3,y+5,9,23,'#202930');
      if(rnd()>.73)box(c,u+4,y+11,7,10,'#7c9485');
    }
    slab(c,x-7,y,w+13,8,'#78755f','#b7ab8e','#302e2c');
  }
  for(const x of [-55,45,71])box(c,x,-230,4,50,iron);
  for(const v of [-201,-217])box(c,-61,v,126,4,iron);
  tree(c,15,-9,73,218,8);
  for(let i=-2;i<=2;i++){
    const p=[[7,-138],[i*24,-113],[i*26+12,-72],[i*43,-37],[i*45-4,-11]];
    tube(c,p,8,trunk,dust);
  }
  roots(c,-47,-207,122,6,54);
  bush(c,-72,-23,34,8);bush(c,63,-29,45,38);
}
function tent(c,r,workbench) {
  const h=workbench?162:91;
  const pole=workbench?41:-20;
  const shadeCloth=shade(c,0,-h,0,-56,['#655e43','#d4c288','#807746','#3b392b']);
  plate(c,'#373229',[[-r+8,-10],[-r+29,-h*.66],[pole,-h],[r-28,-h*.6],[r-10,-9]]);
  for(const s of [-1,1]) {
    const x=(r-27)*s;
    tube(c,[[x,-10],[x,-h*.78]],7,trunk,dust);
    shape(c,linen,[[x,-h*.6],[s*(r+3),-6]],2);
    slab(c,s*(r-3)-4,-22,8,22,trunk,dust,coal);
  }
  slab(c,pole-4,-h-21,8,h+15,trunk,dust,black);
  const ridge=[[-r,-h*.45],[-r+28,-h*.76],[pole,-h],[r-20,-h*.69],[r,-h*.43],
    [r*.51,-h*.49],[pole,-h*.61],[-r*.37,-h*.47]];
  plate(c,shadeCloth,ridge,coal,5);
  shape(c,linen,ridge.slice(0,5),3);
  for(let i=-3;i<=3;i++) {
    const x=i*r*.23;
    shape(c,i%2?'#413f2a99':'#eada9166',[[pole,-h+6],[x,-h*(.57-.033*Math.abs(i))]],3);
  }
  for(const s of [-1,1]) {
    const x=s*(r*.69);
    plate(c,khaki,[[s*(r-18),-h*.51],[x,-h*.53],[s*(r*.82),-22],[s*(r-16),-34]],trunk,2);
  }
  if(workbench) {
    for(let i=0;i<4;i++) {
      const x=-r+63+i*65;
      box(c,x,-98,2,38,trunk);light(c,x,-66,5,amber);
    }
    slab(c,-84,-47,160,40,trunk,linen,coal,3);
    for(let j=-3;j<=3;j++)box(c,22*j-10,-39,19,24,'#765942');
    slab(c,-57,-84,57,38,khaki,dust,coal);
    box(c,-51,-79,45,24,'#1c3539');
    shape(c,mint,[[-50,-68],[-38,-74],[-24,-61],[-10,-67]],2);
    tank(c,93,-10,17,42,rust,bronze);
    slab(c,-123,-42,35,34,trunk,dust,coal);
  } else {
    shape(c,dust,[[-31,-8],[-17,-52],[16,-6]],4);
    light(c,10,-28,6,amber);
  }
}
function antenna(c,r,h,tint) {
  for(const s of [-1,1])tube(c,[[s*r*.77,-8],[s*7,-h]],7,iron,steel);
  for(let j=0;j<6;j++){
    const u=r*.71*(1-j/8)*(j%2?-1:1);
    shape(c,steel,[[u,-15-h*j/7],[-u*.86,-15-h*(j+1)/7]],4);
  }
  for(const y of [-h,-h+23])slab(c,-r,y,2*r,8,steel,dust,coal);
  box(c,-2,-h-26,4,34,steel);
  light(c,0,-h-26,5,tint);
}
function campProp(c,b) {
  const r=b.w/2;
  switch(b.id){
    case 'ruin':towerRuin(c,r);break;
    case 'awning':tent(c,r,true);break;
    case 'water':
      beams(c,-34,-87,68,79,2,iron,dust);
      tank(c,0,-78,r-6,77,'#536653','#a9b084');
      ironLadder(c,24,-14,131);roots(c,-27,-134,77,3,118);break;
    case 'bough':
      tree(c,2,-14,75,139,22);bush(c,-37,-20,42,45);bush(c,54,-38,37,44);break;
    case 'radio':antenna(c,r,169,amber);break;
    case 'arch':
      for(const s of [-1,1])slab(c,r*s-16,-83,18,80,'#736e60',dust,coal);
      slab(c,-r,-94,b.w,19,'#777363',linen,coal);
      roots(c,-16,-92,59,8,111);break;
    case 'drum':
      tank(c,0,-6,26,64,rust,bronze);light(c,0,-69,10,amber);
      for(const j of [-1,0,1])shape(c,j?orange:wax,[[j*8-5,-71],[j*10,-117+Math.abs(j)*16],[j*8+9,-70]]);
      break;
    case 'cart':
      slagCart(c,r,khaki);bush(c,-8,-83,25,31);break;
    case 'grass':
      for(let j=-2;j<=2;j++)bush(c,j*43,-37+Math.cos(j)*14,36,82+j);break;
    case 'shelter':tent(c,r,false);break;
    case 'pass':
      if(!b.opened){
        for(const y of [-27,-57])shape(c,dust,[[-44,y],[0,y+11],[44,y]],5);
        for(let i=-2;i<=2;i++)box(c,i*17-4,-51,9,18,khaki);
      }
      for(const s of [-1,1]){
        slab(c,s*43-5,-74,10,72,trunk,dust,coal);light(c,s*43,-71,5,b.opened?mint:amber);
      }
      break;
  }
}

const alloy='#c7d2d7',cobalt='#2b5593',slate='#344763',signal='#ffe532';
function pivot(c,x,y,r) {
  oval(c,x,y,r,r,slate,black,4);oval(c,x,y,r*.79,r*.79,alloy,steel,2);
  oval(c,x,y,r*.52,r*.52,cobalt,black,3);oval(c,x,y,r*.23,r*.23,orange);
  for(let i=0;i<8;i++){
    const a=tau*i/8;
    box(c,x-1+Math.cos(a)*r*.69,y-1+Math.sin(a)*r*.69,3,3,black);
  }
}
function robotArm(c,r,dir) {
  c.save();c.scale(dir,1);
  slab(c,-r,-34,r*1.61,31,cobalt,steel,coal,4);
  stripes(c,-r+8,-21,r*1.61-16,13,orange);
  const x=-r*.41;
  slab(c,x-29,-69,59,32,orange,alloy,black);
  const limb=[[x,-75],[-81,-151],[3,-207],[89,-158],[99,-116]];
  tube(c,limb,33,slate,steel);
  const brace=[[x-20,-76],[-89,-122],[-87,-152],[7,-228],[105,-175],[128,-120]];
  shape(c,black,brace,10);shape(c,orange,brace,5);
  for(let i=1;i<limb.length;i++){
    const [u,v]=limb[i-1],[a,b]=limb[i];
    c.save();c.translate(u,v);c.rotate(Math.atan2(b-v,a-u));
    const len=Math.hypot(a-u,b-v);
    slab(c,8,-17,len-16,33,i%2?alloy:orange,wax,slate,3);
    box(c,15,-9,len-30,5,slate);
    if(i===2)stripes(c,22,0,len-44,10,black);
    c.restore();
  }
  for(const [j,[u,v]] of limb.entries())pivot(c,u,v,j===4?15:23);
  slab(c,68,-109,65,21,orange,alloy,slate);
  for(const sign of [-1,1]){
    const x=100+sign*24;
    tube(c,[[x,-90],[x+6*sign,-71],[x-8*sign,-56]],9,slate,alloy);
  }
  if(dir>0)light(c,102,-80,6,red);
  else {
    slab(c,90,-84,20,19,cobalt,alloy,black);
    light(c,100,-77,6,ice);
  }
  c.restore();
}
function conveyor(c,r){
  for(const s of [-1,1]) {
    slab(c,s*(r-21)-9,-79,18,74,slate,steel,black);
    slab(c,s*(r-21)-17,-11,34,11,slate,alloy,black);
  }
  beams(c,-r+11,-52,r*2-22,32,7,cobalt,steel);
  slab(c,-r,-83,r*2,39,slate,alloy,black,3);
  for(let i=-5;i<=5;i++){
    const x=i*r*.17;
    oval(c,x,-65,11,11,black,steel,2);
    oval(c,x,-65,5,5,orange,black,2);box(c,x-2,-66,4,4,cobalt);
  }
  for(const j of [-1,0,1]){
    const x=j*76,h=j===0?79:53;
    slab(c,x-30,-86-h,60,h,j===0?orange:alloy,wax,cobalt,4);
    slab(c,x-18,-76-h,36,23,slate,steel,black);
    for(let i=-1;i<=1;i++)box(c,x+i*9-2,-70-h,6,10,ice);
    stripes(c,x-19,-101,39,11,signal);
  }
}
function safetyBox(c,r,h,tint) {
  slab(c,-r,-h,2*r,h-4,tint,alloy,slate,5);
  slab(c,-r+10,-h+16,2*r-20,h*.39,black,steel,cobalt);
  for(let i=0;i<8;i++)box(c,-r+16+(2*r-37)*i/8,-h+22,(2*r-37)/10,h*.27,i%3?slate:alloy);
  for(let j=0;j<3;j++)light(c,-r*.62+j*14,-h*.34,4,j%2?orange:ice);
  box(c,-r+6,-21,2*r-12,7,black);
}
function creoProp(c,b){
  const r=b.w/2;
  switch(b.id){
    case 'arm':case 'grip':robotArm(c,r,b.id==='arm'?1:-1);break;
    case 'belt':conveyor(c,r);break;
    case 'press':
      for(const s of [-1,1]){
        slab(c,s*72-13,-168,26,161,cobalt,alloy,slate);
        box(c,s*72-2,-141,5,131,steel);
      }
      slab(c,-r,-188,2*r,40,alloy,wax,slate);
      slab(c,-14,-151,28,58,steel,alloy,black);slab(c,-52,-96,104,28,orange,wax,black);
      stripes(c,-49,-82,98,11,signal);
      slab(c,-r,-32,r*2,30,slate,steel,black);
      light(c,0,-169,9,red);break;
    case 'battery':safetyBox(c,r,106,cobalt);break;
    case 'lift':
      for(const s of [-1,1])slab(c,s*35-8,-146,16,138,orange,alloy,slate);
      slab(c,-r,-146,2*r,19,slate,alloy,black);
      safetyBox(c,r-8,78,alloy);break;
    case 'rack':
      for(let j=-1;j<=1;j++){
        const x=48*j;
        slab(c,x-21,-91,42,87,alloy,wax,slate,3);
        box(c,x-13,-66,26,48,cobalt);light(c,x,-73,5,orange);
      }
      break;
    case 'coil':case 'piston':
      tank(c,0,-9,r-13,83,slate,steel);
      pivot(c,0,-56,r*.76);
      if(b.id==='piston')stripes(c,-r,-17,2*r,12,signal);break;
    case 'fork':
      for(const s of [-1,1]){
        slab(c,48*s-11,-135,22,133,slate,steel,black);
        slab(c,48*s-7,-39,14,39,orange,wax,black);
      }
      safetyBox(c,r,82,orange);break;
    case 'cable':
      slab(c,-r,-36,b.w,31,slate,steel,black);
      for(let j=0;j<5;j++)oval(c,0,-57,46-j*4,45-j*4,null,j%2?black:orange,4);
      pivot(c,0,-56,19);break;
    case 'pass':
      if(!b.opened){
        slab(c,-47,-57,94,32,orange,wax,coal);
        stripes(c,-39,-47,78,13,signal);
      }
      for(const s of [-1,1]){
        slab(c,s*48-6,-81,12,75,alloy,steel,coal);
        light(c,s*48,-75,6,b.opened?mint:red);
      }
      break;
  }
}

const cream='#fcd7af',zinc='#506589',mauve='#77496a';
function zincRoof(c,x,y,r) {
  for(const s of [-1,1]){
    slab(c,x+s*r*.47-9,y-83,17,58,mauve,cream,coal);
    slab(c,x+s*r*.47-12,y-88,24,8,coral,wax,mauve);
  }
  const cap=shade(c,x,y-64,0,66,['#9aacbf','#647297','#2a3357']);
  plate(c,cap,[[x-r,y],[x-r*.79,y-57],[x+r*.79,y-57],[x+r,y]],coal,6);
  for(let i=-6;i<=6;i++){
    const u=i*r/7;
    shape(c,'#374468',[[x+u,y],[x+u*.82,y-54]],5);
    shape(c,'#b2bfd2',[[x+u+2,y],[x+u*.82+2,y-54]],2);
  }
  slab(c,x-r*.81,y-62,r*1.62,8,zinc,cream,coal);
  for(let j=-1;j<=1;j++){
    const a=x+j*r*.53;
    slab(c,a-12,y-32,24,31,cream,wax,coal);
    box(c,a-7,y-28,14,24,zinc);box(c,a-3,y-28,4,24,ice);
    plate(c,zinc,[[a-17,y-30],[a,y-44],[a+17,y-30]],cream,3);
  }
}
function flat(c,r,levels){
  const n=Math.floor(r/18);
  for(let k=0;k<levels;k++){
    const y=-6-k*58;
    slab(c,-r,y-58,2*r,58,'#dda287',cream,'#924b60');
    const dx=(2*r-10)/n;
    for(let i=0;i<n;i++){
      const x=-r+5+dx*(i+.5);
      slab(c,x-12,y-52,24,41,coal,cream,mauve);
      box(c,x-9,y-48,7,31,i%2?ice:'#ef8d76');
      box(c,x+1,y-48,7,31,i%2?'#51798b':'#fed890');
      box(c,x-10,y-37,19,3,coal);
    }
    slab(c,-r-4,y-10,r*2+8,10,cream,wax,mauve);
    for(let j=8;j<r*2;j+=13)box(c,-r+j,y-26,3,18,coal);
    box(c,-r-2,y-28,2*r+4,4,coal);
  }
  zincRoof(c,0,-6-levels*58,r+6);
}
function memoryStrip(c,x,y,w,h,tint,seed) {
  const rand=noise(seed);
  const a=[[x,y],[x+w,y-18],[x+w-7,y+h-11],[x+7,y+h]];
  plate(c,shade(c,x,y,0,h,[coal,'#3f477e',coal]),a,tint,5);
  for(let i=0;i<32;i++) {
    const u=x+9+rand()*(w-38),v=y+5+rand()*(h-30);
    box(c,u,v,3+rand()*15,1+rand()*4,i%2?tint+'77':'#a6c8ed61');
  }
  for(let j=0;j<7;j++){
    const u=x+17+j*(w-37)/6;
    const k=rand()*.45+.17;
    box(c,u,y+h*(.73-k),4,k*h,tint);
    box(c,u,y+h*(.73-k),4,5,wax);
  }
}
function memoryTower(c,r) {
  const frost=shade(c,-92,0,173,0,['#434e81','#a5d6e5','#575888','#244472']);
  plate(c,frost,[[-91,-18],[-71,-231],[-37,-281],[68,-254],[102,-14]],coal,5);
  for(let i=-3;i<=3;i++) {
    const u=i*18;
    shape(c,'#283e73',[[u,-26],[u*.83,-239]],9);
    for(let j=0;j<7;j++)box(c,u-4,-35-j*31,9,16,j%3?ice:cream);
  }
  const s=[[r-16,-39],[r*.71,-140],[r*.42,-268],[-30,-280]];
  shape(c,coal,s,18);shape(c,cream,s,12);shape(c,coral,s,5);
  memoryStrip(c,-r+6,-183,r*1.62,102,coral,58);
  memoryStrip(c,-r+63,-114,r*1.57,66,ice,62);
  for(let j=0;j<6;j++){
    const x=-41+j*21;
    box(c,x,-217-j*5,13,9,ice);
    box(c,x+8,-228-j*5,5,4,coral);
  }
  stairs(c,0,0,r,4,zinc,cream,coal);
  slab(c,-43,-58,86,39,coal,coral,zinc);
  box(c,-23,-51,45,24,ice);box(c,-3,-52,6,26,coal);
}
function stand(c,r,h,tint) {
  slab(c,-r,-47,2*r,43,mauve,cream,coal);
  for(let j=-3;j<=3;j++) {
    const x=j*r*.25,y=-65-8*Math.cos(j);
    slab(c,x-8,y,17,-47-y,j%2?coral:zinc,cream,coal);
  }
  for(const s of [-1,1])slab(c,r*s*.86-4,-h,9,h-42,zinc,cream,coal);
  const w=r*.25;
  for(let i=0;i<8;i++){
    const x=-r+i*w,col=i%2?tint:cream;
    plate(c,col,[[x,-h],[x+w,-h],[(x+w)*.83,-h-33],[x*.83,-h-33]],mauve,2);
    oval(c,x+w*.5,-h,w*.5,9,col);
  }
  shape(c,ice,[[-r,-35],[r,-35]],3);
}
function roofsProp(c,b){
  const r=b.w/2;
  switch(b.id){
    case 'mansard':flat(c,r,2);break;
    case 'roof':flat(c,r,1);break;
    case 'cafe':flat(c,r-7,1);stand(c,r,91,coral);break;
    case 'memory':memoryTower(c,r);break;
    case 'lift':
      for(const s of [-1,1])slab(c,r*s*.64-7,-178,14,173,zinc,cream,coal);
      slab(c,-r,-166,2*r,17,mauve,coral,coal);
      slab(c,-r+11,-134,2*r-22,122,'#284875',cream,coal);
      for(const s of [-1,1])slab(c,s*22-16,-106,32,89,zinc,ice,coal);
      shape(c,coral,[[-26,-57],[0,-78],[26,-57]],7);break;
    case 'antenna':antenna(c,r,143,coral);break;
    case 'screen':
      slab(c,-11,-72,22,63,zinc,cream,coal);
      memoryStrip(c,-r,-101,2*r,69,coral,88);break;
    case 'stall':stand(c,r,94,teal);break;
    case 'neon':
      slab(c,-12,-119,24,109,mauve,cream,coal);
      for(const j of [0,1]){
        const v=-108+j*36;
        shape(c,coal,[[-32,v],[0,v+23],[32,v]],14);
        shape(c,coral,[[-32,v],[0,v+23],[32,v]],7);
      }
      glow(c,0,-78,58,'#ff453c69');break;
    case 'vent':
      slab(c,-r,-73,b.w,70,zinc,cream,coal);
      for(let j=-4;j<=4;j++)slab(c,j*17-6,-63,12,43,coal,steel,black);
      for(const s of [-1,1])light(c,s*58,-11,5,coral);
      break;
    case 'pass':
      if(!b.opened){
        for(let i=-4;i<=4;i++)box(c,i*10-3,-65,6,62,zinc);
        for(const y of [-54,-34,-14])box(c,-43,y,86,5,coral);
        glow(c,0,-37,44,'#ff723e66');
      }
      for(const s of [-1,1]){
        slab(c,s*45-7,-77,14,72,mauve,cream,coal);
        light(c,s*45,-71,6,b.opened?ice:coral);
      }
      break;
  }
}

// Atmosphere is drawn above the floor but behind the actor-sorted props.
// Stop time instead of removing lights when motion reduction is active.
function expoAir(c,room,layout,time,{reducedMotion}={}) {
  const t=reducedMotion?0:time;
  c.save();c.translate(0,FOOT);
  for(let i=0;i<48;i++){
    const x=89+(i*157+t*36)%1640;
    const y=510+291*Math.sin(i+t*.37)+72*Math.cos(i+2*t);
    c.save();c.translate(x,y);c.rotate(i+t*1.72);
    box(c,-3,-1,7,3,i%3?wax:red);c.restore();
  }
  for(const x of [490,763,1096])glow(c,x,531,65+12*Math.sin(t*2+x),'#fff4c18b');
  c.restore();
}
function sarifAir(c,room,layout,time,{reducedMotion}={}) {
  const t=reducedMotion?0:time;
  c.save();c.translate(0,FOOT);
  for(let j=0;j<125;j++){
    const x=78+(j*331)%1629;
    const y=66+(j*97+t*223)%948;
    shape(c,'#eecc937d',[[x,y],[x-8,y+13]],1);
    if(j%4===0){
      const k=(j*.35+t*.83)%1;
      oval(c,x,512+j*4,2+18*k,2+6*k,null,'#ffe9b354',1);
    }
  }
  c.restore();
}
function steelAir(c,room,layout,time,{reducedMotion}={}) {
  const t=reducedMotion?0:time;
  c.save();c.translate(0,FOOT);
  for(const [x,y] of [[504,428],[727,432],[1131,463],[1478,905],[436,912]]) {
    glow(c,x,y,98+13*Math.cos(t*7+x),'#fe641b9e');
    for(let i=0;i<30;i++){
      const k=(i*.373+t*.58)%1;
      const u=x+85*Math.cos(i)*k,v=y-68*k+142*k*k;
      box(c,u,v,2,2+k*5,i%2?amber:wax);
    }
  }
  c.restore();
}
function pensAir(c,room,layout,time,{reducedMotion}={}) {
  const t=reducedMotion?0:time;
  c.save();c.translate(0,FOOT);
  const k=(t*.63)%1;
  for(const s of [-1,1]) {
    const x=860+s*(62+161*k);
    glow(c,x,377,88,'#ffb03952');
    for(let i=0;i<8;i++)box(c,x,335+14*i,5,7,'#fadb4eee');
  }
  for(const b of layout.landmarks) {
    if(b.kind!=='plinth'||b.id.startsWith('outer-'))continue;
    for(let i=0;i<15;i++){
      const v=(i*.371+t*.32)%1;
      oval(c,b.x+(b.w*.44)*Math.cos(i),b.y+21-79*v,2+6*v,2+6*v,null,'#d7f361b0',1);
    }
  }
  c.restore();
}
function campAir(c,room,layout,time,{reducedMotion}={}) {
  const t=reducedMotion?0:time;
  c.save();c.translate(0,FOOT);
  for(let j=0;j<6;j++){
    const u=j*304+95+Math.sin(j+t*.16)*72;
    shape(c,'#ffe6910c',[[u,0],[u+18,0],[u-299,1110],[u-423,1110]]);
  }
  for(let i=0;i<102;i++){
    const x=48+(i*123+t*15)%1660,y=923-(i*483+t*13)%817;
    box(c,x,y+14*Math.sin(i+t),2+i%4,2+i%3,'#f9f5da99');
  }
  c.restore();
}
function creoAir(c,room,layout,time,{reducedMotion}={}) {
  const t=reducedMotion?0:time;
  c.save();c.translate(0,FOOT);
  for(const x of [645,906]){
    for(let i=0;i<8;i++){
      const y=727+((i*.125+t*.67)%1)*87;
      box(c,x+3,y,103,2,i%4?'#97c2e669':'#78fbffd9');
    }
  }
  for(let i=0;i<11;i++){
    const x=67+(i*145+147*t)%1626;
    box(c,x,566,27,3,orange);box(c,x,580,27,3,ice);
  }
  glow(c,679,445,93+17*Math.cos(t*6),'#ff3a2780');
  c.restore();
}
function roofsAir(c,room,layout,time,{reducedMotion}={}) {
  const t=reducedMotion?0:time;
  c.save();c.translate(0,FOOT);
  for(let i=0;i<47;i++){
    const x=306+(i*171)%1133,y=804-(i*83+t*37)%614;
    const a=4+i%6;
    box(c,x,y,a,a,i%4?'#aaf4ff78':'#ff67669c');
    if(i%3===0)box(c,x+7,y-6,29,2,'#cff6ffad');
  }
  for(let i=0;i<12;i++){
    const x=817+(i*89+t*119)%250;
    box(c,x,673+i%3*13,14,4,wax);
  }
  c.restore();
}
export default {
  [expo]:{
    plan:expoPlan,ground:expoGround,prop:raised(expoProp),air:expoAir,
    brief:'Au complexe 3826, le motif en éventail du défilé oriente vers la fusée à gauche et le pavillon du VDNH à droite. Des dalles crème bordées de rouge enjambent les bassins turquoise. Le tracé rejoint le monorail par le nord et le passage des deux atomes à l’est.',
    sprites:{
      sky:'Fusée de démonstration. Grand fuseau argenté à hublot bleu turquoise cerclé de noir, nez et ailerons écarlates, tuyère à gradins chromés.',
      exhibit:'Automate de présentation. Bras ivoire articulé en zigzag sur socle rond à bandes rouges. La pince soulève une sphère étoilée aux orbites lumineuses.',
      atom:'Pavillon du VDNH. Baies turquoise sous une toiture en soucoupes étagées, colonnes claires à bagues carmin et double entrée jaune sous un atome monumental étoilé.',
      arch:'Arche du défilé. Deux piles crème rehaussées de corail portent une arcade bleu canard. Suspendre une étoile dorée au milieu du vide.',
      tram:'Cabine du circuit aérien. Capsule oblongue turquoise à cinq vitrages, ceinture métallique claire et support unique haut sur le quai.',
      garden:'Jardinière de cérémonie. Feuillage en bouquets de hauteurs variées dans un bac rouge bordé de métal et ponctué d’étoiles dorées.',
      rail:'Navette de la terrasse haute. Carénage bleu vert écrasé aux extrémités rondes, rang de hublots foncés au-dessus du patin de guidage.',
      left:'Atome du côté des bassins. Pied chromé annelé de rouge, globe bleu profond et minces anneaux elliptiques ivoire ponctués d’électrons.',
      pass:'Barrière de parade. Deux lisses rouges réunies par une étoile or entre des bornes lumineuses. Au déverrouillage retirer les lisses et l’étoile, allumer les bornes en vert menthe.',
      right:'Atome du côté des jardins. Petit pilier argenté à bague corail portant un noyau turquoise brillant et ses orbites claires entrecroisées.',
      banners:'Fanions de la place. Trois bannières rouges fendues en pointe autour d’une étoile jaune, chacune sur une hampe métallique bleutée.'
    }
  },
  [sarif]:{
    plan:sarifPlan,ground:sarifGround,prop:raised(sarifProp),air:sarifAir,
    brief:'Sur le parvis de Sarif à Détroit, les fenêtres des laboratoires projettent des reflets ambrés sur la chaussée mouillée. Les diagonales du dallage relient le seuil de verre noir à la double hélice lumineuse. Le passage sud longe un abri à toit oblique sous surveillance.',
    sprites:{
      atrium:'Atrium de Sarif. Trois volumes de verre noir découpés en biais, fenêtres miel irrégulières et marquise plissée en triangles dorés au-dessus de cinq panneaux de verre.',
      spire:'Flèche de Détroit. Tour très étroite de verre fumé à tranches dorées, pointe asymétrique et fine antenne dépassant la toiture.',
      ladder:'Totem génétique. Monolithe à sommet oblique bordé de cuivre. Deux séries de points ambrés et de fines traverses tracent une double hélice.',
      lab:'Annexe des laboratoires. Paire de tours sombres imbriquées, éclats d’or aux fenêtres et auvent incliné sur trois portes ambrées.',
      screen:'Écran des augmentations. Dalle large en verre noir sertie de laiton sur socle à degrés, histogramme lumineux de hauteurs inégales.',
      lamp:'Lampadaire du parvis. Mât sombre facetté, coude saillant et projecteur doré anguleux. Marquer le côté éclairé par un liseré de cuivre.',
      copper:'Borne de consultation. Petit écran de graphite sous un montant à reflet cuivre. Graphique lumineux par touches d’or sur fond sombre.',
      canopy:'Abri de la desserte. Assise longue en métal noir sous des panneaux rigides inclinés, arêtes fines couleur miel et partie inférieure évidée.',
      pass:'Contrôle du parvis. Grille à neuf montants dorés et croisillons lumineux entre deux potelets ambrés. Une fois ouverte, ne garder que les potelets aux témoins vert menthe.',
      rail:'Butée du passage. Bloc de métal sombre à cinq fentes lumineuses verticales jaune orangé, encadrement gris biseauté et pied très bas.',
      camera:'Caméra orientable. Potence coudée en acier noir et boîtier à facettes tourné vers le trottoir, objectif rouge et cône de détection translucide.'
    }
  },
  [steelworks]:{
    plan:steelPlan,ground:steelGround,prop:raised(steelProp),air:steelAir,
    brief:'Dans la halle de coulée du vieux Détroit, les rails se croisent devant les fours et se séparent au droit du pont roulant. Les bandes jaunes avertissent de la proximité des fosses de métal en fusion. À l’ouest, le portillon de service coupe la voie entre la pile et le silo.',
    sprites:{
      stack:'Haut fourneau. Deux cheminées inégales rougies au sommet, échelles et renforts triangulés sur une cuve de tôle rouillée. Foyer central incandescent derrière des barreaux.',
      oven:'Four de maintien. Caisson carré assombri par la suie. Neuf fentes orange dessinent un front de chaleur bombé au-dessus du seuil rayé jaune et noir.',
      crane:'Pont de coulée. Poutre ajourée sur deux piles à échelles, palan et poche basculante suspendue. Un filet de métal blanc orangé tombe dans une lingotière.',
      tower:'Tour de chauffe. Haute cuve étroite de métal bruni, couvercle incandescent et échelle sombre épousant la génératrice du cylindre.',
      fuel:'Réservoir de combustible. Corps cylindrique noirci cerclé de bandes d’acier, couvercle bombé à reflet cuivré et barreaux clairs sur le flanc.',
      silo:'Silo du faisceau ouest. Fût épais couleur rouille aux joints rivetés, rebords elliptiques soulignés de lumière chaude et échelle décentrée.',
      pass:'Barrage du silo. Traverses sombres à bandes de danger jaunes entre des montants à feux rouges. En position ouverte escamoter les traverses et passer les feux au vert menthe.',
      pier:'Pile de charpente. Pilier étroit en acier oxydé à profil épais et pied renforcé, petite échelle ponctuée de reflets orange sur la face avant.',
      trolley:'Wagonnet à scories. Petite benne orange sur deux roues de fonte sombres, cerclage renforcé au bord supérieur et châssis bas épais.',
      roll:'Stock de bobines. Trois rouleaux d’acier gris bleu vus de bout, empilés en triangle. Tracer les spires de métal et les reflets cuivrés autour du vide central.'
    }
  },
  [pens]:{
    plan:pensPlan,ground:pensGround,prop:raised(pensProp),air:pensAir,
    brief:'Dans les enclos de RuptureFarms, la sirène domine le carrefour de passerelles entre les cages et la gueule du broyeur. Les planches rivetées tournent au-dessus des conduites qui alimentent les fosses verdâtres. Le retour par le sud se glisse entre la roue et les crochets de la chaîne.',
    sprites:{
      fence:'Enclos des ouvriers. Trois travées de barreaux gauchis à contre-jour vert acide, traverse rouillée cassée en plusieurs angles et trois crochets suspendus.',
      siren:'Sirène de la relève. Deux énormes pavillons de cuivre évasés en sens opposés, gorges vert anis, corps de travers sur engrenage et voyant rouge.',
      press:'Broyeur à mâchoires. Grande bouche sombre aux dents triangulaires jaunes, deux roues de bronze aux coins et conduits tordus au-dessus du bâti.',
      sump:'Cuve de décantation. Réservoir trapu à bandes métalliques vert bouteille, fentes jaune acide et tuyaux recourbés fichés dans les flancs.',
      tank:'Château de saumure. Cylindre industriel haut à anneaux dépareillés et yeux de lumière verdâtre. Faire remonter les deux conduits latéraux en coude.',
      post:'Mirador de contrôle. Barreaux courts en métal rongé sous un gros feu rouge, pied de tôle à rebords anguleux teinté de vert sale.',
      hook:'Crochet de manutention. Équerre déformée en cuivre foncé sur un montant étroit et crochet de fer qui pend au bout d’une courte attache.',
      feeder:'Trémie de chargement. Large grille irrégulière bordée de voyants maladifs, deux roues dentées en façade au-dessus du bandeau de sécurité rayé.',
      cog:'Roue de transmission. Grande couronne de dents bronze à rayons épais et moyeu cerclé fixée sur un caisson de tôle verte.',
      pass:'Clôture de la relève. Barreaux déviés et bande oblique jaune acide entre deux feux rouges. Retirer la clôture ouverte et laisser les deux poteaux allumés en vert menthe.',
      claw:'Chaîne des crochets. Cinq crocs vides en fer recourbé suspendus sous une traverse de métal rouillé. Laisser de grands vides entre les pointes.'
    }
  },
  [camp]:{
    plan:campPlan,ground:campGround,prop:raised(campProp),air:campAir,
    brief:'Au camp de la Résistance, les racines soulèvent les dalles de la route abandonnée. Les bandes effacées d’un passage piéton mènent au grand auvent entre la tour effondrée et le château d’eau. Les sentiers contournent les bosquets jusqu’au cordon de garde à l’est.',
    sprites:{
      ruin:'Tour reconquise. Cinq étages de béton gris éventrés, fers à nu et tronc enraciné à travers les planchers. Grandes racines brunes en éventail et touffes de feuilles aux fenêtres.',
      awning:'Poste de la Résistance. Grande bâche kaki à pans inégaux tendue au-dessus d’un comptoir en bois. Quatre lampes chaudes, écran vert, caisses et bidon rouillé.',
      water:'Réserve du camp. Réservoir cylindrique perché sur une charpente à croisillons, échelle sur le côté et lianes accrochées aux anneaux de maintien.',
      bough:'Arbre du boulevard. Tronc haut et ramifié sous une couronne de feuillage olive aux bords éclairés. Racines saillantes parmi des touffes d’herbes sauvages.',
      radio:'Relais du camp. Mât isolé en treillis métallique gris et étroits traversillons. Poser un petit feu ambré à la pointe de l’antenne.',
      arch:'Vestige du viaduc. Pile de béton clair ébréchée à sommet rompu. Des lianes grimpent sur le chant et retombent devant les joints des blocs.',
      drum:'Brasero de garde. Vieux bidon rouge de métal oxydé à cerclages sombres, ouverture ovale et lueur de feu chaude au fond de la tôle.',
      pass:'Cordon du camp. Deux cordes fléchies sous le poids de rubans de toile claire entre des piquets aux lampes ambrées. Une fois ouvert retirer les cordes et allumer les piquets en vert menthe.',
      cart:'Charrette de récupération. Caisse haute à planches irrégulières sur deux roues foncées, chargement de longues herbes dépassant du rebord.',
      grass:'Massif du terre-plein. Haie irrégulière vert olive à couronnes rondes de tailles variées, touches de soleil sur le haut des feuilles et brindilles à la base.',
      shelter:'Tente des éclaireurs. Petite toile triangulaire de récupération drapée sur un mât sombre, ouverture décentrée et une seule lanterne dorée près du rabat.'
    }
  },
  [creo]:{
    plan:creoPlan,ground:creoGround,prop:raised(creoProp),air:creoAir,
    brief:'Dans le secteur abandonné de CREO, les doubles chevrons orange des grilles au sol orientent vers deux pinces qui encadrent la chaîne de montage. Les allées en acier bleu longent les fosses techniques et se replient à angle droit vers la presse. Le raccourci sud débouche près du touret.',
    sprites:{
      arm:'Bras de montage. Segments de métal blanc et orange aux pivots bleus boulonnés. Pince vide à voyant rouge tournée vers la droite au-dessus du tapis.',
      belt:'Convoyeur de la chaîne. Onze galets alignés sur une poutre triangulée de métal bleu, trois caisses à écrans cyan et bandes de sécurité noires et jaunes.',
      grip:'Bras de préhension. Articulation haute à plaques orange et blanches se repliant vers la gauche. Une cartouche bleue à témoin cyan reste prise dans les mors.',
      press:'Presse hydraulique. Traverse orange épaisse guidée par deux montants bleu acier. Signal rouge au-dessus du plateau et arêtes rayées jaune et noir.',
      battery:'Bloc de puissance. Armoire cobalt à grille de ventilation sombre, cadre métallique clair et trois petits témoins lumineux sur la bande inférieure.',
      lift:'Élévateur de modules. Deux glissières orange dans un cadre bleu foncé maintiennent un coffre argenté à trois diodes et fentes verticales.',
      rack:'Étagère de maintenance. Rang de trois modules blancs indépendants encastrés dans un rayonnage en acier bleuté aux bordures de sécurité orange.',
      fork:'Engin de manutention. Carrosserie ramassée jaune orangé, petit mât de levage et deux longues fourches parallèles en acier à reflets froids.',
      piston:'Vérin de sécurité. Cylindre isolé à tête ronde boulonnée, pivot central orange et socle bleu sombre à bande de sécurité jaune et noire.',
      pass:'Barrière de maintenance. Lisse orange à bande rayée entre deux potelets blancs à feux rouges. Retirer la lisse au passage et remplacer le rouge par du vert menthe.',
      cable:'Touret de chantier. Gros câble de cuivre orange enroulé en spires serrées sur un axe bleu, moyeu denté en acier et support bas rectangulaire.',
      coil:'Actionneur de réserve. Petit piston bleu à capot circulaire et roue crantée apparente, touches d’orange autour des boulons de fixation.'
    }
  },
  [roofs]:{
    plan:roofsPlan,ground:roofsGround,prop:raised(roofsProp),air:roofsAir,
    brief:'Sur les toits de Néo-Paris en 2084, des escaliers métalliques relient les terrasses de zinc aux façades crème et saumon. Les écrans de Memorize dépassent les mansardes. Suivre les fils lumineux vers les étals à l’est ou le double chevron rouge jusqu’à la descente du marché.',
    sprites:{
      cafe:'Café des toits. Petit comptoir rose aux montants foncés sous un store à larges rayures crème et corail. Disposer quelques boîtes colorées sous les festons.',
      mansard:'Immeuble des terrasses. Deux rangs de portes-fenêtres hautes sur façade saumon à balcons de fer noir. Lucarnes à frontons clairs dans un toit de zinc bleu.',
      memory:'Tour de mémoire. Grand éclat de verre bleu sur gradins, cadres couleur terre cuite et deux écrans suspendus en biais aux graphiques lumineux rouge et cyan.',
      lift:'Ascenseur des terrasses. Cage verticale d’un bleu profond à panneaux lisses, terminal au pied et grand chevron lumineux rouge pointé vers le haut.',
      antenna:'Balise de toiture. Mât métallique étroit avec traverses et petite lampe rouge vif au sommet, attaches claires sur un socle de zinc ardoise.',
      roof:'Mansarde du couchant. Façade parisienne basse à fenêtres verticales éclairées, corniche couleur de craie et toit bleu gris en pente raide.',
      screen:'Enseigne de souvenirs. Dalle électronique sombre à cadre corail posée en hauteur, légères stries bleues et éclats de pixels roses sur la vitre.',
      stall:'Marché suspendu. Étal ouvert sur la terrasse, comptoir de métal pâle et petites boîtes sous un store turquoise à bordure festonnée.',
      neon:'Descente du marché. Deux chevrons écarlates superposés pointent vers le bas sur une hampe étroite, éclairage rose diffus sur le pourtour.',
      pass:'Portillon de Memorize. Barreaux bleu gris et trois traverses rouges entre des bornes à feux corail. En position ouverte retirer la grille et passer les deux foyers au cyan.',
      vent:'Extracteur de la terrasse. Neuf fentes de ventilation dans un large caisson métallique sombre, deux indicateurs corail et rebords de métal bleuté.'
    }
  }
};
