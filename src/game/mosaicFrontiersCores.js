// Greywake, the archive, the dust trail and the shelf use four different
// ways back to the market. Points on the northern paths double as race rings.
import { path, block, run, site } from './mosaicStreetPlans.js';
import { STREET_ROUTES } from './mosaicStreetRoutes.js';
import { MOSAIC_PERSON_FOOT_OFFSET as FOOT } from './mosaicCityRuntime.js';

function greywake() {
  const capes=[[160,245],[247,158],[428,158],[470,200],[618,200],[720,302],[878,302],
    [1004,176],[1182,176],[1262,256],[1492,256],[1612,136],[1740,136],[1740,245]];
  return {
    landmarks:[
      block('reefs','plinth',947,34,1894,68),
      block('lantern','stacks',853,458,284,136),
      block('institute','kiosk',525,418,205,193),
      block('schooner','stacks',1161,431,198,161),
      block('oldBell','turbine',340,342,83,147),
      block('shrine','turbine',104,405,104,181),
      block('sounding','stacks',816,134,157,95),
      block('basin','plinth',1441,397,190,154),
      block('winch','turbine',1650,487,61,239),
      block('pass','gate',1740,485,106,47),
      block('capstan','turbine',1831,487,62,239),
      block('stores','kiosk',313,912,259,92),
      block('slipway','plinth',653,913,182,112),
      block('sloop','stacks',1194,922,263,89),
      block('beacon','turbine',1490,913,91,92),
      block('weir','plinth',217,657,176,104)
    ],
    paths:[
      path('capes',67,...capes),
      path('rope',61,[160,245],[222,307],[222,563],[357,563]),
      path('bell',66,[222,563],[279,506],[357,506],[357,754],[300,754],[165,754],[104,812],[104,1040]),
      path('drydock',77,[104,1040],[1740,1040],[1740,245]),
      path('pier',82,[357,563],[1180,563],[1268,651],[1470,651],[1570,551],[1570,178],[1612,136]),
      path('ebb',65,[618,200],[667,249],[667,563]),
      path('mast',57,[1004,176],[1027,199],[1027,563]),
      path('bay',60,[1311,256],[1311,607],[1355,651]),
      path('tide',76,[104,812],[483,812],[725,812],[820,760],[1110,705],[1180,563]),
      path('capstan',58,[1444,651],[1740,651]),
      path('reef',65,[1740,812],[725,812]),
      path('beam',94,[853,563],[853,727],[820,760],[820,1040]),
      path('shore',63,[357,563],[555,761],[820,761],[1027,563]),
      path('boat',54,[1388,812],[1388,1040]),
      path('passage',64,[1570,551],[1570,812]),
      path('drain',54,[483,812],[483,1040])
    ],
    sites:[site('A',160,245,'Cloche du reflux','Ebb bell'),site('B',1740,1040,'Jetée des revenants','Haunted jetty')],
    flow:run(...STREET_ROUTES['The Drowned Testament'].slice(3),capes[3],capes[5],capes[7],capes[9],capes[11])
  };
}
function archive() {
  const parade=[[185,245],[185,151],[390,151],[490,251],[675,251],[810,116],[924,116],
    [1053,245],[1180,245],[1308,117],[1533,117],[1661,245],[1740,245]];
  return {
    landmarks:[
      block('eclipse','stacks',842,443,258,143),
      block('scrolls','kiosk',553,417,166,196),
      block('stacks','kiosk',1141,423,182,163),
      block('lesser','stacks',210,399,157,207),
      block('westSeal','turbine',313,409,46,74),
      block('pass','gate',397,401,106,51),
      block('northSeal','turbine',526,131,63,79),
      block('pool','plinth',838,260,107,94),
      block('aerie','stacks',1416,409,138,178),
      block('ashes','plinth',1621,475,114,293),
      block('talismans','kiosk',205,877,134,161),
      block('steam','plinth',315,646,131,104),
      block('name','turbine',507,916,116,109),
      block('memory','turbine',664,916,109,99),
      block('blank','turbine',1147,916,129,111),
      block('scribe','kiosk',1413,918,150,94),
      block('braziers','turbine',1625,894,79,79)
    ],
    paths:[
      path('parade',75,...parade),
      path('postern',62,[185,245],[78,245],[78,1040],[1740,1040],[1740,245]),
      path('small',59,[78,533],[433,533],[508,608],[626,608],[745,727],[895,727],[1074,548],[1466,548],[1466,812],[1740,812]),
      path('names',66,[397,158],[397,539],[431,573],[431,720],[510,720],[604,814],[1303,814],[1303,1040]),
      path('return',78,[78,736],[353,736],[430,813],[604,813]),
      path('basin',59,[350,736],[350,1040]),
      path('jewel',86,[842,565],[842,738],[820,760],[820,1040]),
      path('gates',77,[678,251],[678,565],[1010,565],[1010,202]),
      path('wing',59,[678,565],[635,608],[626,608]),
      path('scroll',66,[1010,565],[1027,548],[1074,548]),
      path('shadow',58,[1295,130],[1295,548],[1466,719],[1740,719]),
      path('tablets',47,[895,727],[1100,727],[1187,814]),
      path('offering',69,[1303,814],[1466,814])
    ],
    sites:[site('A',78,736,'Bassin des ofuda','Ofuda basin'),site('B',1740,245,'Seuil des Cent Noms','Threshold of a Hundred Names')],
    flow:run(...STREET_ROUTES['Yomi no Kage'].slice(3),parade[2],parade[4],parade[6],parade[8],parade[10])
  };
}
function badlands() {
  const cairns=[[180,245],[353,289],[524,123],[635,123],[782,270],[960,212],[1062,132],
    [1173,132],[1322,270],[1472,270],[1622,172],[1740,245]];
  return {
    landmarks:[
      block('rim','plinth',960,39,1920,78),
      block('ridge','plinth',239,163,132,88),
      block('bluff','plinth',564,308,68,124),
      block('fang','plinth',904,339,114,80),
      block('vent','plinth',1216,307,72,84),
      block('cairn','turbine',1419,157,74,89),
      block('sign','kiosk',554,460,160,91),
      block('mill','stacks',858,448,244,126),
      block('garage','kiosk',1170,446,161,121),
      block('tank','turbine',1514,407,146,147),
      block('derrick','stacks',291,520,132,200),
      block('oil','plinth',105,641,104,145),
      block('buggy','kiosk',335,926,302,86),
      block('junk','plinth',671,923,133,91),
      block('relay','turbine',1171,930,123,89),
      block('wall','stacks',1419,922,94,105),
      block('pass','gate',1522,917,101,49),
      block('hulk','stacks',1624,922,88,103)
    ],
    paths:[
      path('cairns',69,...cairns),
      path('slope',74,[180,245],[93,332],[93,474],[205,586],[205,790],[322,829],[710,829],[820,760],[1264,760],[1375,812],[1740,812]),
      path('trail',96,[417,227],[397,388],[399,485],[477,563],[1246,563],[1345,518],[1552,553],[1740,365],[1740,245]),
      path('pit',57,[93,332],[300,332],[417,227]),
      path('chute',63,[205,702],[399,638],[477,563]),
      path('pump',65,[635,123],[682,366],[682,563],[710,829]),
      path('rim',70,[1062,132],[1030,350],[1030,563],[951,760]),
      path('flag',65,[1322,270],[1345,518],[1447,619],[1447,812]),
      path('east',78,[1740,365],[1740,1040],[88,1040],[88,768],[205,790]),
      path('shunt',64,[1552,553],[1522,812],[1522,1040]),
      path('engine',90,[834,563],[820,760],[820,1040]),
      path('road',58,[477,563],[615,701],[820,760]),
      path('radio',63,[1146,563],[1278,695],[1278,1040]),
      path('hopper',56,[517,829],[517,1040]),
      path('shortcut',64,[1472,270],[1680,270],[1740,245])
    ],
    sites:[site('A',180,245,'Surplomb des cairns','Cairn overlook'),site('B',1740,1040,'Enclos des épaves','Wreckage pen')],
    flow:run(...STREET_ROUTES.Borderlands.slice(3),cairns[1],cairns[3],cairns[5],cairns[7],cairns[9])
  };
}
function shelf() {
  const line=[[128,245],[241,132],[349,132],[489,272],[685,272],[803,154],[902,154],
    [960,212],[1045,297],[1176,297],[1359,114],[1455,114],[1586,245],[1740,245]];
  return {
    landmarks:[
      block('ice','plinth',596,29,1179,58),
      block('hull','stacks',818,451,222,140),
      block('turbine','turbine',533,415,176,179),
      block('furnace','kiosk',1150,451,177,113),
      block('watch','stacks',212,397,131,156),
      block('net','plinth',276,618,149,123),
      block('mast','turbine',557,135,126,107),
      block('ribs','plinth',836,289,90,90),
      block('jetty','plinth',1159,139,145,143),
      block('west','stacks',1387,319,121,160),
      block('pass','gate',1510,363,108,58),
      block('east','stacks',1625,367,104,114),
      block('drill','turbine',1579,588,117,166),
      block('sled','kiosk',306,907,212,137),
      block('fjord','plinth',578,913,204,107),
      block('ramp','stacks',1278,922,254,96),
      block('crate','kiosk',1664,910,156,76)
    ],
    paths:[
      path('wrecks',62,...line),
      path('ridge',79,[128,245],[93,280],[93,780],[195,780],[301,739],[472,739],[548,815],[1386,815],[1457,744],[1658,744],[1740,812]),
      path('cove',66,[93,780],[93,1040],[1740,1040],[1832,948],[1832,812],[1740,812],[1740,245]),
      path('chute',71,[349,132],[349,483],[433,567],[1280,567],[1379,468],[1740,468]),
      path('pass',71,[1510,169],[1510,468],[1457,521],[1457,812],[1386,812]),
      path('shelf',75,[1740,812],[1523,812],[1457,878],[1457,1040]),
      path('beach',54,[1457,812],[1392,747],[1240,744]),
      path('rung',64,[685,272],[664,465],[664,567],[820,760],[996,567],[996,248]),
      path('cabin',85,[820,567],[820,1040]),
      path('melt',53,[1176,297],[1280,401],[1280,567],[1457,744]),
      path('ice',53,[433,567],[433,739]),
      path('ledge',58,[820,760],[1000,760],[1055,815]),
      path('flue',61,[1457,744],[1240,744],[1169,815])
    ],
    sites:[site('A',93,1040,'Ponton des traîneaux','Sledge jetty'),site('B',1740,468,'Porte du blizzard','Blizzard gate')],
    flow:run(...STREET_ROUTES['Borderlands 2'].slice(3),line[1],line[3],line[5],line[8],line[10])
  };
}

// Floors have static relief. Cache the silhouettes separately so the
// moving actor, particles and light can still pass in front or behind.
const tau=2*Math.PI;
const ink='#100f21', snow='#efffff', ivory='#ffe7ad', violet='#c77dff', teal='#5eead4';
const coral='#ff6b81', gold='#ffc268', blue='#70d6ff', iron='#434059', rust='#b9502e';
function rng(n) {
  return ()=>((n=(Math.imul(n,1664525)+1013904223)>>>0)/4294967296);
}
function rect(c,x,y,w,h,color) {
  c.fillStyle=color;
  c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));
}
function fade(c,x,y,w,h,palette,side=false) {
  const g=c.createLinearGradient(x,y,x+(side?w:0),y+(side?0:h));
  palette.forEach((v,i)=>g.addColorStop(i/(palette.length-1),v));
  rect(c,x,y,w,h,g);
}
function halo(c,x,y,r,color) {
  const g=c.createRadialGradient(x,y,0,x,y,r);
  g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+'00');
  rect(c,x-r,y-r,2*r,2*r,g);
}
function poly(c,p,color,w) {
  c.beginPath();
  for(const [x,y] of p)c.lineTo(x,y);
  if(w) { c.strokeStyle=color; c.lineWidth=w; c.stroke(); }
  else { c.fillStyle=color; c.fill(); }
}
function oval(c,x,y,w,h,color,edge,size=2) {
  c.beginPath();c.ellipse(x,y,w,h,0,0,tau);
  if(color) { c.fillStyle=color; c.fill(); }
  if(edge) {c.strokeStyle=edge;c.lineWidth=size;c.stroke();}
}
function roads(c,layout,layers,detail) {
  c.save();c.lineCap=c.lineJoin='round';
  for(const [edge,color] of layers) {
    for(const p of layout.paths) poly(c,p.points,color,p.width+edge);
  }
  c.restore();
  for(const p of layout.paths) {
    for(let i=1;i<p.points.length;i++) {
      const [x,y]=p.points[i-1],[u,v]=p.points[i],n=Math.hypot(u-x,v-y);
      if(n<36) continue;
      c.save();c.translate(x,y);c.rotate(Math.atan2(v-y,u-x));
      detail(n,p.width/2,p.id);
      c.restore();
    }
  }
}
function floor(paint) {
  return (c,d,layout)=>{
    c.save(); c.translate(0,FOOT);
    paint(c,d.worldW,d.worldH,layout);
    c.restore();
  };
}
function architecture(paint) {
  const caches=new WeakMap();
  return (ctx,d,b,time,{player}={})=>{
    if(b.kind==='plinth') return;
    let cache=caches.get(ctx);
    if(!cache) {cache=new Map();caches.set(ctx,cache);}
    const id=b.opened?'open':b.id,mid=Math.ceil(b.w/2)+65;
    let tile=cache.get(id);
    if(!tile && ctx.canvas?.ownerDocument) {
      const surface=ctx.canvas.ownerDocument.createElement('canvas');
      surface.width=mid*2;surface.height=360;
      const c=surface.getContext('2d');
      if(c) {
        c.translate(mid,305);paint(c,b);
        tile=surface;cache.set(id,tile);
      }
    }
    ctx.save();ctx.translate(b.x,b.y+FOOT+b.h/2);
    if(player && player.y<b.y && player.y>b.y-235 && Math.abs(player.x-b.x)<b.w/2+21)ctx.globalAlpha*=.38;
    if(!b.opened) oval(ctx,4,-5,b.w*.54,18,'#03091a94');
    if(tile)ctx.drawImage(tile,-mid,-305);
    else paint(ctx,b);
    ctx.restore();
  };
}
function footing(c,r,depth,edge,face) {
  for(let i=0;i<depth;i++) {
    rect(c,-r,-7*i-8,2*r,8,ink);
    rect(c,-r+2,-7*i-8,2*r-4,5,face);
    rect(c,-r+1,-7*i-8,2*r-2,2,edge);
    r-=4;
  }
}
function plates(c,x,y,w,h,color) {
  rect(c,x-3,y-3,w+6,h+6,ink);
  rect(c,x,y,w,h,color);
  rect(c,x,y,w,3,'#ffffff68');
  for(const u of [x+3,x+w-6])for(const v of [y+3,y+h-6])rect(c,u,v,3,3,ink);
}

// Greywake's tide leaves a walkable blue-green surface around the piers.
// Only the reef teeth, ruined cellar and timber slip are solid.
function reef(c,b,rand) {
  const x=b.x-b.w/2,y=b.y-b.h/2;
  for(let i=0;i<b.w;i+=24) {
    const u=x+i,v=y+rand()*b.h*.44,a=11+rand()*12;
    const mound=[[u,v+30],[u+a*.41,v],[u+a,v+9],[u+a+5,v+36]];
    poly(c,mound,'#08132a');poly(c,mound.slice(0,3),'#335474',3);
    rect(c,u,v+33,a,2,blue);
    rect(c,u+3,v+38,a*.55,2,'#58778a');
  }
}
function harbor(c,w,h,layout) {
  const rand=rng(1913);
  fade(c,0,-FOOT,w,h,['#071322','#16404d','#102639','#203552']);
  for(let i=0;i<9000;i++) {
    const x=rand()*w,y=rand()*h;
    rect(c,x,y,rand()*35+3,rand()*2+1,i%4?'#42a8bf35':'#080e2859');
    if(!(i%8)) rect(c,x+6,y-2,9,1,'#93e7fb85');
  }
  roads(c,layout,[[24,'#2ba5b642'],[17,ink],[12,'#8e8375'],[7,'#222636'],[0,'#4c454c']],(n,r)=>{
    for(let x=14;x<n;x+=15) {
      const y=4-r;
      rect(c,x,y,2,r*2-8,'#202339');
      rect(c,x+2,y,1,r*2-8,'#aa8d734d');
      rect(c,x+4,y+rand()*(r-5),8,r*.8,'#ab9b8636');
      for(const s of [-1,1]) rect(c,x+4,(r-7)*s,3,2,'#e1ba91');
    }
    for(let x=43;x<n-23;x+=97)for(const s of [-1,1]) {
      oval(c,x,s*(r+2),7,7,ink,'#a38565');
      oval(c,x,s*(r+2),3,3,'#89cace');
    }
  });
  for(const b of layout.landmarks) {
    if(b.id.startsWith('outer-'))continue;
    if(b.kind==='plinth') {
      if(b.id==='slipway'||b.id==='weir') {
        c.save();c.translate(b.x,b.y);c.rotate(b.id==='slipway' ? .08 : -.06);
        for(let i=-1;i<=1;i++)rect(c,-b.w/2,i*30,b.w,8,'#13162c');
        for(let i=10;i<b.w;i+=20)plates(c,i-b.w/2,-b.h*.42,9,b.h*.84,'#443347');
        c.restore();
      } else reef(c,b,rand);
    } else {
      const y=b.y+b.h/2;
      for(let j=0;j<20;j++)rect(c,b.x+(rand()-.5)*b.w,y+rand()*48,rand()*15+1,2,j%2?'#b786ff60':'#8cdaef65');
    }
  }
  c.save();c.translate(820,760);c.scale(1,.7);
  oval(c,0,0,88,88,'#243047',ink,11);
  for(const radius of [85,78,32])oval(c,0,0,radius,radius,null,'#edc290',2);
  for(let i=0;i<16;i++) {
    const r=i%2?40:i%4?56:75;
    poly(c,[[0,-r],[0,0],[12,-12]],'#765681');
    poly(c,[[0,-r],[0,0],[-12,-12]],i%2?blue:ivory);
    rect(c,-1,-83,3,4,ivory);
    c.rotate(tau/16);
  }
  oval(c,0,0,15,15,ink,gold,3);oval(c,0,0,7,7,violet);
  c.restore();
}
function lanternWindow(c,x,y,w,h,color) {
  rect(c,x-w/2-3,y-h-3,w+6,h+7,ink);
  fade(c,x-w/2,y-h,w,h,[color,snow,color]);
  rect(c,x-1,y-h,2,h,ink);rect(c,x-w/2,y-h*.57,w,2,ink);
}
function lighthouse(c) {
  c.scale(1,.79);
  footing(c,136,4,'#758899','#2c3149');
  for(const s of [-1,1]) {
    const ramp=[[s*130,-21],[s*111,-61],[s*67,-97],[s*52,-161],[0,-25]];
    poly(c,ramp,ink); poly(c,ramp.slice(0,4),'#58437a',6);
    for(let i=0;i<16;i++) {
      const x=s*(115-i*4),y=-23-i*4;
      rect(c,x-13,y,26,4,i%2?'#2a2a45':'#57456d');
      rect(c,x-12,y,24,1,'#85878c');
    }
  }
  const b=[[-74,-24],[-42,-168],[42,-168],[74,-24]];
  c.save();poly(c,b,ink);c.clip();
  fade(c,-75,-168,150,144,['#081123','#25445a','#3c5d6e','#1a3647','#0d172b'],true);
  for(let i=0;i<13;i++) {
    const y=-167+i*12;
    rect(c,-74,y,148,2,'#09162a');
    for(let x=-78+i%2*13;x<74;x+=26) {
      rect(c,x,y,2,12,'#102137');rect(c,x+2,y+2,20,1,'#517586');
    }
  }
  c.restore(); poly(c,b,ink,4);
  for(let i=-1;i<=1;i++)lanternWindow(c,i*34,-86+i*23,10,19,violet);
  for(let y=-173;y<=-146;y+=7) {
    const r=-y-106;
    rect(c,-r,y,r*2,8,ink);rect(c,-r,y,r*2,3,'#547189');
  }
  poly(c,[[-45,-228],[0,-260],[45,-228]],ink);
  for(let i=-3;i<=3;i++)poly(c,[[0,-258],[i*12,-228]],'#675287',3);
  rect(c,-3,-273,6,26,ink);rect(c,-2,-272,2,17,violet);
  plates(c,-38,-225,76,53,'#432355');
  halo(c,0,-200,80,'#bf73ffc7');
  oval(c,0,-200,25,25,'#ea9dff',violet,4);
  oval(c,0,-200,16,16,snow,ivory,3);
  for(let i=-3;i<=3;i++)rect(c,i*12-1,-225,3,54,i%2?ink:'#5e417c');
  for(let i=-5;i<=5;i++)rect(c,i*12,-189,3,17,ink);
  rect(c,-64,-190,128,4,ink);rect(c,-64,-190,128,1,'#b999cd');
  for(const s of [-1,1])lanternWindow(c,s*99,-19,10,24,blue);
}
function vessel(c,r,large) {
  const top=large?-190:-110;
  for(let j=0;j<2;j++) {
    const x=(j ? .36 : -.22)*r,y=top*(j ? .73 : 1);
    rect(c,x-3,y,6,-y-24,ink);rect(c,x-2,y,2,-y-25,'#9b795a');
    for(const s of [-1,1])poly(c,[[x,y+18],[r*.76*s,-46]],'#716673',2);
    rect(c,x-r*.28,y+28,r*.56,5,ink);
    poly(c,[[x+2,y],[x+38,y+7],[x+20,y+13],[x+2,y+10]],'#72558c');
    if(large)poly(c,[[x+4,y+30],[x+r*.23,y+32],[x+r*.16,y+46],[x+r*.3,y+69],[x+3,y+75]],'#465575');
  }
  poly(c,[[-r,-71],[-r*.49,-57],[r*.73,-57],[r,-86],[r*.81,-13],[r*.57,-2],[-r*.73,-2]],ink);
  for(let j=0;j<4;j++) {
    const y=-48+j*10;
    poly(c,[[-r*.85+j*2,y-9],[0,y],[r*.78-j*2,y-8]],j===0?'#ab8669':'#3e3645',6);
  }
  for(let x=-r*.64;x<r*.71;x+=22)oval(c,x,-32,5,5,blue,ink,2);
  rect(c,-r*.69,-2,r*1.21,3,'#779fb2');
}
function portProp(c,b) {
  const r=b.w/2;
  if(b.id==='lantern') lighthouse(c);
  else if(b.id==='schooner'||b.id==='sloop')vessel(c,r,b.id==='schooner');
  else if(b.kind==='kiosk') {
    const high=b.id==='institute';
    const count=high?3:2,span=b.w/count;
    for(let j=0;j<count;j++) {
      const x=-r+j*span,h=high&&j===1?150:101;
      rect(c,x,-h,span,h,ink);
      fade(c,x+2,-h,span-5,h-10,['#203d56','#111c33']);
      const roof=[[x-5,-h],[x+span*.43,-h-58],[x+span+3,-h]];
      poly(c,roof,'#101327');poly(c,roof,'#665376',4);
      rect(c,x+6,-h-39,11,45,ink);
      for(let i=0;i<3;i++) for(let y=-h+34;y<-13;y+=39)lanternWindow(c,x+(i+1)*span/4,y,8,17,i===1?violet:blue);
      lanternWindow(c,x+span/2,-h-6,9,18,violet);
    }
    footing(c,r,2,'#646882','#252a48');
  } else {
    const gate=b.id==='pass',h=gate?66:b.id==='sounding'?105:96;
    for(const s of [-1,1]) {
      const x=s*(r-10);
      rect(c,x-8,-h,16,h,ink);rect(c,x-5,-h+2,6,h-4,'#695759');
      for(const y of [-h+10,-h+32,-15])rect(c,x-9,y,18,4,'#ae8863');
      if(gate)oval(c,x,-h,7,7,b.opened?teal:violet,ink,3);
    }
    if(gate) {
      if(!b.opened)for(let i=-6;i<=6;i++)oval(c,i*7,-31-i*i*.48,5,5,ink,'#bba077');
      return;
    }
    footing(c,r,2,'#777789','#38354b');
    plates(c,-r,-h,b.w,9,'#7c694d');
    rect(c,-3,-h,6,32,iron);
    const a=Math.min(32,r*.72);
    oval(c,0,-h+63,a*.21,9,gold,ink);
    poly(c,[[-a,-h+59],[-a*.55,-h+48],[-a*.43,-h+30],[0,-h+22],[a*.43,-h+30],[a*.55,-h+48],[a,-h+59]],'#216061');
    poly(c,[[-a,-h+59],[a,-h+59]],gold,4);
    poly(c,[[-a*.65,-h+52],[a*.65,-h+52]],'#9bcbd2',2);
  }
}
function sweep(c,d,l,t,{reducedMotion}={}) {
  if(reducedMotion)t=0;
  c.save();
  const lamp=l.landmarks.find(b=>b.id==='lantern');
  c.translate(lamp.x,lamp.y+FOOT+lamp.h/2-158);
  c.scale(1,.56);c.rotate(3.2+t*.47);
  const beam=c.createLinearGradient(0,0,740,0);
  beam.addColorStop(0,'#ffe5ffe6');beam.addColorStop(.3,'#c77dff70');beam.addColorStop(1,'#9600fa00');
  poly(c,[[0,-7],[740,-119],[740,119],[0,7]],beam);
  halo(c,0,0,73,'#ffd3ffb3');c.restore();
  for(let i=0;i<125;i++)rect(c,(i*481+t*13)%d.worldW,i*117%d.worldH+3*Math.sin(t+i),18,2,'#a1eeff38');
}

// A sunken ink court lies between the floors of the Onmyō archive.
// Loose slips bleach as the procession passes, leaving the seals intact.
function onmyo(c,w,h,l) {
  const rand=rng(613);
  fade(c,0,-FOOT,w,h,['#0f081c','#32142f','#170c25']);
  for(let y=-48;y<h;y+=48) {
    for(let x=0;x<w;x+=64) {
      const u=x-(y%96?32:0);
      rect(c,u,y,62,46,rand()<.5?'#23112a':'#26142e');
      rect(c,u,y,61,2,'#432036');
      for(let i=0;i<4;i++)rect(c,u+rand()*27,y+rand()*43,13+rand()*22,1,'#0e061a77');
      if(rand()<.13) {
        const color=rand()<.4?coral:teal;
        rect(c,u+32,y+20,4,4,color+'72');halo(c,u+34,y+22,21,color+'21');
      }
    }
  }
  roads(c,l,[[21,'#12081e'],[16,'#853443'],[13,ink],[6,'#b0604f'],[2,'#241124'],[0,'#563040']],(n,r)=>{
    for(let x=8;x<n-3;x+=21) {
      rect(c,x,-r+1,19,r*2-2,rand()<.5?'#452635':'#4c2835');
      rect(c,x+1,-r+1,2,r*2-2,'#85464a');
      rect(c,x+20,-r+2,1,r*2-4,'#29132b');
      for(const s of [-1,1])rect(c,x+8,s*(r-5),3,3,'#e1a56d');
      for(let i=0;i<3;i++)rect(c,x+4+rand()*12,-r+6,1,7+rand()*(r-5),'#d387682d');
    }
    for(let x=28;x<n-15;x+=92) {
      for(const s of [-1,1]) {
        const y=s*(r+4);
        rect(c,x-4,y-4,9,9,ink);
        rect(c,x-2,y-2,5,5,coral);halo(c,x,y,27,'#f3526a57');
      }
    }
  });
  for(const b of l.landmarks) {
    if(b.id.startsWith('outer-'))continue;
    if(b.kind==='plinth') {
      const x=b.x-b.w/2,y=b.y-b.h/2;
      for(let i=0;i<=12;i+=4)rect(c,x+i,y+i,b.w-2*i,b.h-2*i,i%8?'#854054':ink);
      fade(c,x+14,y+14,b.w-28,b.h-28,['#090f23','#254555','#211530']);
      for(let j=0;j<b.h*.35;j++) rect(c,x+15+rand()*(b.w-52),y+17+rand()*(b.h-36),19,2,j%2?'#994057':'#34797a');
    } else {
      halo(c,b.x,b.y+b.h*.5,b.w*.77,b.kind==='turbine'?'#38ccb648':'#dd3a633d');
    }
  }
  c.save();c.translate(820,760);c.scale(1,.72);
  for(const r of [109,98,87,77]) {
    const p=[[0,-r],[r*.71,-r*.71],[r,0],[r*.71,r*.71],[0,r],[-r*.71,r*.71],[-r,0],[-r*.71,-r*.71],[0,-r]];
    poly(c,p,r===109?'#19142b':'#291529');poly(c,p,r===98?teal:'#934862',3);
  }
  for(let i=0;i<8;i++) {
    poly(c,[[0,-68],[19,-48],[0,-13],[-19,-48]],i%2?'#554154':'#67344e');
    poly(c,[[0,-60],[8,-41],[0,-22],[-8,-41],[0,-60]],i%2?teal:coral,2);
    rect(c,-3,-100,7,9,ivory);
    c.rotate(tau/8);
  }
  oval(c,0,0,21,21,ink,teal);oval(c,0,0,10,10,teal);halo(c,0,0,74,'#5eead458');
  c.restore();
}
function lantern(c,x,y) {
  halo(c,x,y,46,'#ff496f89');
  rect(c,x-11,y-20,22,44,ink);
  fade(c,x-8,y-15,16,30,[coral,ivory,coral]);
  for(let i=-1;i<=1;i++)rect(c,x-9,y+i*9,19,2,'#792340');
  for(const s of [-1,1])rect(c,x+s*5,y-15,2,31,'#862a45');
  rect(c,x-13,y-22,26,4,'#974052');rect(c,x-3,y-28,6,6,gold);
}
function tiledRoof(c,w,y,h) {
  const ridge=[[-w-10,y-9],[-w*.74,y-6],[0,y+3],[w*.74,y-6],[w+10,y-9]];
  poly(c,[...ridge,[w*.58,y-h],[-w*.58,y-h]],'#462039');
  for(let i=-12;i<=12;i++) {
    poly(c,[[i*w/21,y-h],[i*w/12,y-4-Math.abs(i)]],ink,5);
    poly(c,[[i*w/21+2,y-h],[i*w/12+2,y-4-Math.abs(i)]],'#874256',2);
  }
  poly(c,ridge,ink,13);poly(c,ridge,'#b34853',4);
  rect(c,-w*.61,y-h-4,w*1.22,7,ink);rect(c,-w*.59,y-h-3,w*1.18,2,'#c37466');
  for(const s of [-1,1])oval(c,s*(w+9),y-9,6,6,ivory,'#a95246');
}
function tablet(c,r,bleached) {
  footing(c,r,4,'#96637d','#472544');
  const w=Math.min(r*.65,24);
  plates(c,-w,-101,2*w,76,'#ad7a5c');
  rect(c,-w+4,-98,w*2-8,70,bleached?'#f8ead9':'#f6ce8e');
  for(let i=0;i<5;i++) {
    const color=bleached?'#ddbfae':'#55394a';
    rect(c,-w*.47,-92+i*12,w*.94,2,color);
    rect(c,i%2?-4:4,-96+i*12,2,9,color);
  }
  rect(c,-4,-41,9,9,bleached?'#dca79e':'#ae4149');
  for(const s of [-1,1]) {
    const x=(w+6)*s;
    poly(c,[[x,-26],[x+5,-47],[x,-50],[x-4,-35],[x-7,-62],[x-8,-34],[x-5,-26]],teal);
  }
  halo(c,0,-40,r,'#55ffd650');
}
function eclipse(c,r,main) {
  const h=main?155:111;
  for(const s of [-1,1]) {
    const x=s*(r-25);
    plates(c,x-9,-h,18,h-4,'#aa3749');
    rect(c,x+3,-h,6,h-4,'#491a32');rect(c,x-12,-28,24,26,ink);
    for(const y of [-h+19,-h+57,-24,-12])rect(c,x-12,y,24,4,'#f2a964');
  }
  plates(c,-r,-h+35,2*r,10,'#92384c');
  tiledRoof(c,r+5,-h,main?31:16);
  if(main) {
    c.save();c.translate(0,-83);
    oval(c,0,0,74,74,'#260f2d',ink,9);
    oval(c,0,0,65,65,null,coral,3);
    for(let i=0;i<16;i++) {
      poly(c,[[-14,-74],[14,-74],[10,-57],[-10,-57]],i%2?'#81405e':'#523556');
      rect(c,-10,-72,21,2,'#ed778a');
      rect(c,-2,-67,4,6,i%2?ivory:coral);
      c.rotate(tau/16);
    }
    halo(c,0,0,65,'#ef103ec4');
    oval(c,0,0,42,42,ink,coral,4);
    oval(c,-4,-4,40,40,'#0e071b');
    for(let i=-1;i<=1;i++)rect(c,9*i,-4,2,10,coral);
    c.restore();
    for(const s of [-1,1])lantern(c,s*(r-25),-72);
  } else {
    lantern(c,0,-49);
    for(const s of [-1,1])rect(c,s*16,-h+46,6,22,'#ffce94');
  }
  footing(c,r,3,'#b77a6c','#512742');
}
function scrollRack(c,b,r) {
  const rand=rng(b.x),high=b.id==='scrolls'||b.id==='stacks',h=high?147:91;
  rect(c,-r,-h,b.w,h,ink);
  const rows=high?4:2;
  for(let j=0;j<rows;j++) {
    const y=-16-j*29;
    for(let x=12-r;x<r-15;x+=13) {
      const v=rand();
      if(v<.13) continue;
      if(v>.75) {
        for(let i=0;i<3;i++)oval(c,x+4,y-6-7*i,5,4,'#894048',ivory,1);
      } else {
        const lift=14+rand()*12;
        rect(c,x,y-lift,10,lift,v>.39?'#ca986b':'#914854');
        rect(c,x,y-lift+4,10,2,ink);rect(c,x+4,y-lift+7,2,5,ink);
      }
    }
    rect(c,4-r,y,b.w-8,4,'#9b4450');
  }
  for(const side of [-1,1]) {
    const x=side*(r-6);
    rect(c,x-4,-h,8,h,'#702340');
    rect(c,x-4,-h,2,h,'#d6755c');
    if(high || side===1)lantern(c,x,-h+57);
  }
  tiledRoof(c,r,-h+11,high?39:19);
  if(b.id==='stacks'||b.id==='scribe') {
    for(let i=-1;i<=1;i++) {
      const x=28*i;
      rect(c,x-13,-h+13,26,46,'#4c1d47');
      poly(c,[[x,-h+19],[x-8,-h+29],[x,-h+42],[x+8,-h+29],[x,-h+19]],gold,2);
    }
  }
  footing(c,r,2,'#a95b54','#461f3b');
}
function archiveProp(c,b) {
  const r=b.w/2;
  if(b.id==='pass') {
    for(const s of [-1,1]) {
      const x=s*(r-7);
      plates(c,x-6,-76,12,76,'#97293e');
      lantern(c,x,-72);
      if(!b.opened) {
        poly(c,[[x,-52],[0,-42]],'#f7be76',6);
        for(let i=1;i<=2;i++) {
          const u=x*i/3;
          poly(c,[[u,-46],[u+2,-34],[u-4,-29],[u,-16]],ivory,7);
        }
      }
    }
  } else if(b.kind==='stacks')eclipse(c,r,b.id==='eclipse');
  else if(b.kind==='kiosk')scrollRack(c,b,r);
  else if(b.id==='braziers') {
    footing(c,r,3,'#b8746c','#672c43');
    for(const s of [-1,1])lantern(c,s*15,-40);
  } else tablet(c,r,b.id==='blank');
}
function procession(c,d,l,t,{reducedMotion}={}) {
  if(reducedMotion)t=0;
  c.save();c.translate(0,FOOT);
  for(const b of l.landmarks) {
    if(b.id.startsWith('outer-')||b.kind!=='turbine')continue;
    for(let i=0;i<5;i++) {
      const lift=(i*17+t*21)%83;
      const x=b.x+Math.sin(i*42+t*2)*b.w*.43,y=b.y+b.h/2-61-lift;
      halo(c,x,y,12,'#50ffdca2');rect(c,x-2,y-2,4,6,teal);
    }
  }
  for(let i=0;i<60;i++) {
    const x=(i*327+t*18)%d.worldW,y=i*269%d.worldH+14*Math.sin(i+t);
    c.save(); c.translate(x,y); c.rotate(.6*Math.sin(i*48+t));
    rect(c,-4,-7,8,14,'#fdd29a94');
    c.globalAlpha*=.5+.47*Math.cos(i+t);
    rect(c,-2,-5,4,7,'#9a2c40');c.restore();
  }
  c.restore();
}

// On Pandora the wind cuts shelves into the mesas. The western route
// follows an old set of tyre tracks. The eastern one hugs the fuel tower.
function crag(c,x,y,r,h,ice=false) {
  const shape=[[-1,0],[-.83,-.35],[-.65,-.42],[-.5,-.88],[-.27,-1],[.48,-.9],[.66,-.48],[.9,-.31],[1,0]];
  const pts=shape.map(([u,v])=>[x+u*r,y+v*h]);
  poly(c,pts,ice?'#4b79a2':'#943e31');
  poly(c,[pts[0],pts[3],pts[4],[x-r*.16,y-h*.33],[x+r*.34,y]],ice?'#82d9e7':'#ce683b');
  poly(c,[pts[3],pts[4],pts[5],[x+r*.08,y-h*.75]],ice?snow:'#ffb464');
  poly(c,pts,ice?'#213451':'#371b28',3);
  for(let i=0;i<5;i++) {
    const u=x+r*(i-2)*.22;
    poly(c,[[u-r*.12,y-h*.14],[u,y-h*(.3+i%2*.26)]],ice?'#abeefd':'#652538',3);
  }
  rect(c,x-r,y-2,2*r,4,ice?'#213451':'#4b2731');
}
function dustRoad(c,w,h,l) {
  const rand=rng(43);
  fade(c,0,-FOOT,w,h,['#a25139','#d38444','#dbac68','#b8643b']);
  for(let i=0;i<420;i++) {
    const x=rand()*w,y=rand()*h;
    poly(c,[[x-111,y+6],[x-10,y-9],[x+36,y-14],[x+151,y],[x+5,y-2]],i%2?'#faca825b':'#9a393541');
    for(let j=0;j<20;j++)rect(c,x+rand()*120-60,y+rand()*18-8,3+rand()*13,1+rand()*3,j%2?'#96453069':'#ffd48986');
  }
  for(const b of l.landmarks) {
    if(b.id.startsWith('outer-'))continue;
    if(b.kind==='plinth') {
      if(b.id==='rim') {
        for(let x=10;x<w*.66;x+=49)crag(c,x,72,37,33+rand()*64);
      } else if(b.id==='oil') {
        oval(c,b.x,b.y,48,61,'#302032',ink,5);
        for(let y=-30;y<40;y+=16)rect(c,b.x-27+rand()*11,b.y+y,28,2,'#765c94');
      } else {
        const base=b.y+b.h*.5;
        crag(c,b.x,base,b.w*.54,b.h*1.14);
        crag(c,b.x-b.w*.27,base+5,b.w*.38,b.h*.41);
      }
    }
  }
  roads(c,l,[[14,'#90553b'],[10,'#edb664'],[5,'#723d35'],[0,'#aa6546']],(n,r)=>{
    for(let i=0;i<n/4;i++)rect(c,rand()*n,rand()*r*2-r,rand()*7+2,2,'#5b2c2e6d');
    for(const s of [-1,1]) {
      const y=s*r*.54;
      rect(c,0,y-6,n,12,'#622e3245');
      for(let x=6;x<n-6;x+=12) {
        poly(c,[[x-2,y-6],[x+2,y],[x-2,y+6]],'#5d303231',4);
        rect(c,x,s*(r-3),6,2,'#eda161');
      }
    }
    for(let x=60;x<n-27;x+=127)rect(c,x,0,20,3,'#ebc47a99');
  });
  for(let i=0;i<2400;i++)rect(c,rand()*w,rand()*h,rand()*15+2,1.8,i%2?'#ea98414b':'#692b2b47');
  c.save();c.translate(820,760);c.scale(1,.66);
  for(let i=0;i<19;i++) {
    rect(c,-5,-99,11,26,'#49202c53');rect(c,-5,-97,11,3,'#f9c57b9e');
    c.rotate(tau/19);
  }
  oval(c,0,0,79,79,'#864936',ink,5);oval(c,0,0,63,63,'#7d412e','#efa84a',6);
  for(let i=0;i<5;i++) {
    poly(c,[[0,-54],[10,-17],[0,6],[-10,-17]],'#ffca74');
    c.rotate(tau/5);
  }
  c.restore();
}
function striped(c,x,y,w,h) {
  rect(c,x,y,w,h,ink);
  for(let i=5;i<w-16;i+=20)poly(c,[[x+i,y+h-2],[x+i+8,y+2],[x+i+18,y+2],[x+i+10,y+h-2]],gold);
}
function wheel(c,x,y,r,frozen) {
  oval(c,x,y,r,r,ink,ink,6);
  oval(c,x,y,r*.89,r*.89,frozen?'#294363':'#672b2c',frozen?blue:'#da8146',5);
  c.save();c.translate(x,y);
  for(let i=0;i<12;i++) {
    const blade=[[0,0],[-r*.23,-r*.68],[-r*.21,-r*.8],[r*.14,-r*.73],[r*.01,0]];
    poly(c,blade,frozen?(i%2?'#54bdd9':'#8edbe0'):(i%2?'#e7b658':'#bf5534'));
    poly(c,blade,ink,3);
    rect(c,-r*.19,-r*.7,r*.24,3,frozen?snow:ivory);
    c.rotate(tau/12);
  }
  c.restore();
  oval(c,x,y,r*.28,r*.28,iron,ink,5);oval(c,x,y,r*.14,r*.14,frozen?blue:gold,ink,2);
}
function mill(c) {
  for(const s of [-1,1]) {
    const a=85*s;
    const girder=[[a,-9],[s*61,-104],[0,-202]];
    poly(c,girder,ink,19);poly(c,girder,'#c57342',10);
    for(let i=0;i<3;i++) {
      const y=-73-i*39;
      poly(c,[[s*(77-14*i),y],[-s*(64-14*i),y-37]],ink,8);
      poly(c,[[s*(77-14*i),y],[-s*(64-14*i),y-37]],'#cc9856',3);
    }
    plates(c,a-25,-57,50,53,s===1?'#5e6f67':rust);
    for(let j=0;j<5;j++)rect(c,a-15,-46+j*7,30,4,ink);
    striped(c,a-23,-16,46,15);
  }
  wheel(c,0,-122,75,false);
  plates(c,-62,-63,124,58,'#6d3838');
  plates(c,-42,-51,84,47,'#46283a');
  for(let j=0;j<5;j++)rect(c,-36,-46+j*7,73,4,'#af7647');
  striped(c,-58,-73,116,15);
  rect(c,-63,-86,126,9,ink);
  for(let j=-3;j<=3;j++)rect(c,j*18-4,-84,8,4,ivory);
  footing(c,57,1,ivory,'#a45839');
}
function scrap(c,b,r) {
  const rand=rng(b.x);
  const h=b.id==='garage'?123:83;
  plates(c,-r,-h,2*r,h-4,'#623039');
  for(let x=3-r;x<r-17;x+=16) {
    const y=-h+rand()*15-4;
    plates(c,x,y,12,-y-10,rand()<.4?rust:'#807265');
    rect(c,x+4,y,2,-y-12,'#27222e');
  }
  if(b.id==='garage') {
    plates(c,-52,-76,104,75,iron);
    for(let j=0;j<6;j++) {
      rect(c,-49,-69+j*10,98,8,'#898f85');rect(c,-49,-69+j*10,98,2,'#cac9a6');
    }
    striped(c,-r+4,-13,2*r-8,12);
    plates(c,r-34,-162,20,49,iron);
    plates(c,-r+16,-144,67,46,'#246875');
    const wrench=[[-56,-108],[-30,-131]];
    poly(c,wrench,ivory,7);oval(c,-26,-132,8,8,ivory);oval(c,-22,-136,6,6,'#246875');
  } else striped(c,3-r,-34,r*2-6,21);
}
function buggy(c,r) {
  for(const s of [-1,1]) {
    const x=s*r*.62;
    oval(c,x,-32,41,33,ink,ink,4);oval(c,x,-32,29,25,'#4c4652','#7c736d',3);
    oval(c,x,-32,19,17,rust,ink,4);oval(c,x,-32,8,7,gold,ink,2);
  }
  const cage=[[-75,-47],[-51,-93],[12,-91],[66,-46]];
  poly(c,cage,ink,12);poly(c,cage,'#8e9b86',5);
  poly(c,[[-85,-55],[87,-55],[51,-18],[-58,-24]],ink);
  plates(c,-45,-52,88,22,'#cd642d');
  for(const s of [-1,1]) {
    const hood=[[s*(r-6),-34],[s*(r-24),-64],[s*(r-81),-70],[0,-52]];
    poly(c,hood,ink,15);poly(c,hood,'#dc9c43',8);
  }
  rect(c,-72,-102,72,8,ink);for(let i=0;i<5;i++)rect(c,-69+i*14,-100,9,4,ivory);
  poly(c,[[-101,-73],[-127,-127]],ink,5);
  poly(c,[[-127,-127],[-92,-121],[-120,-108]],'#e0482d');
}
function outpost(c,b) {
  const r=b.w/2;
  if(b.id==='mill') {c.scale(1,.94);mill(c);}
  else if(b.id==='buggy')buggy(c,r);
  else if(b.id==='pass') {
    for(const s of [-1,1]) {
      plates(c,41*s-6,-65,12,65,'#994535');
      rect(c,41*s-4,-62,8,7,b.opened?teal:rust);
    }
    if(!b.opened) { striped(c,-50,-49,100,21);striped(c,-46,-22,92,16); }
  } else if(b.id==='sign') {
    for(const s of [-1,1])plates(c,54*s-6,-124,12,123,iron);
    c.save();c.rotate(-.08);
    plates(c,-r,-132,r*2,76,'#b74930');
    for(let x=-r+8;x<r-7;x+=15)rect(c,x,-129,3,69,'#e17c43');
    const arrow=[[-r+6,-108],[14,-108],[14,-125],[r-2,-91],[14,-61],[14,-78],[-r+6,-78],[-r+6,-108]];
    poly(c,arrow,ink,10);poly(c,arrow,'#f6bd4f');
    for(let i=0;i<6;i++)oval(c,-62+i*15,-93,4,4,ivory,ink,1);
    for(let i=-1;i<=1;i++) {
      rect(c,i*34-3,-158,6,26,ink);plates(c,i*34-10,-155,20,11,ivory);
    }
    c.restore();
    for(let i=0;i<4;i++)crag(c,-53+i*35,2,25,11+i%2*13);
  } else if(b.id==='tank') {
    plates(c,-r,-104,b.w,98,'#8d5841');
    fade(c,-r+2,-103,b.w-4,85,['#622734','#ec9540','#992e2c'],true);
    oval(c,0,-106,r,14,'#ae653e',ink,4);
    for(const y of [-95,-42,-19])plates(c,-r-2,y,b.w+4,7,'#7d7472');
    for(let i=0;i<6;i++)rect(c,15,-97+i*15,31,4,ink);
    for(const x of [16,44])rect(c,x,-127,4,118,ink);
  } else if(b.id==='cairn') {
    for(let i=0;i<3;i++)crag(c,i%2*5,-3-i*19,43-i*9,26);
    rect(c,-2,-123,4,61,ink);
    poly(c,[[1,-122],[35,-106],[1,-97]],'#ec4b31');
  } else if(b.id==='relay'||b.id==='derrick') {
    const h=b.id==='relay'?110:166;
    for(const s of [-1,1]) {
      poly(c,[[s*(r-7),0],[0,-h]],ink,11);
      poly(c,[[s*(r-7),0],[0,-h]],'#9a7051',4);
    }
    for(let i=0;i<7;i++) {
      const y=-h*(i+1)/8,w=r*(7-i)*.12;
      plates(c,-w,y,w*2,7,'#a34337');
    }
    rect(c,-3,-h-24,6,52,ink);oval(c,0,-h-24,7,7,'#fa7147',ink);
    if(b.id==='relay')wheel(c,0,-54,36,false);
    else striped(c,-r,-48,r*2,18);
  } else scrap(c,b,r);
}
function sandstorm(c,d,l,t,{reducedMotion}={}) {
  if(reducedMotion)t=0;
  for(let i=0;i<174;i++) {
    const x=(i*947+t*(48+i%33))%d.worldW,y=i*219%d.worldH+9*Math.sin(i+t);
    rect(c,x,y,5+i%28,2,'#ffe8ab59');
    if(i%3===0)rect(c,x-4,y+4,6,2,'#e15b2e69');
  }
}

// Southern Shelf. Two lines of beached steel shelter a warm forge from
// the wind. The long compacted snowfields follow the ridges of the fjord.
function snowfield(c,w,h,l) {
  const rand=rng(1135);
  fade(c,0,-FOOT,w,h,['#18385d','#5587ae','#70b8cb','#3f789f']);
  for(let i=0;i<1300;i++) {
    const x=rand()*w,y=rand()*h;
    poly(c,[[x-80,y+16],[x+23,y-17],[x+97,y-21],[x+56,y-6],[x+28,y-7]],i%2?'#b0e8fa39':'#12396524');
    if(i%4===0)poly(c,[[x-38,y+5],[x+45,y-12],[x+80,y-9]],'#b2ecf688',2);
  }
  for(const b of l.landmarks) {
    if(b.id.startsWith('outer-'))continue;
    if(b.kind==='plinth') {
      const base=b.y+b.h*.5;
      if(b.id==='fjord'||b.id==='net') {
        oval(c,b.x,b.y,b.w*.45,b.h*.46,'#143651','#92ecff',5);
        for(let i=0;i<12;i++)rect(c,b.x+(rand()-.61)*b.w*.52,b.y+(rand()-.5)*b.h*.55,rand()*25+14,2,'#357698');
      }
      const n=Math.max(2,Math.floor(b.w/46));
      for(let j=0;j<n;j++) {
        const x=b.x+(j+.5-n/2)*b.w/n;
        crag(c,x,base,34,b.h*(.45+rand()*.63),true);
      }
    } else {
      for(let i=0;i<10;i++) {
        const x=b.x+(rand()-.5)*b.w;
        oval(c,x,b.y+b.h/2-2,14+rand()*19,6+rand()*4,'#afd6ea');
        oval(c,x+3,b.y+b.h/2-4,9+rand()*21,6,snow);
      }
    }
  }
  roads(c,l,[[21,'#295076'],[16,'#7cbde0'],[9,'#dbfeff'],[3,'#79abdc'],[0,'#acd5e6']],(n,r)=>{
    for(let i=0;i<n/2;i++) {
      const x=rand()*n,y=(rand()-.5)*r*1.9;
      rect(c,x,y,rand()*7+3,rand()*3+1,i%3?'#e1faffc4':'#547bb38c');
    }
    for(let x=14;x<n;x+=19) {
      for(const s of [-1,1]) {
        const y=(r*.55)*s;
        poly(c,[[x-3,y-3],[x+3,y],[x-3,y+3]],'#759fbd',3);
        rect(c,x-4,s*.92*r,6,2,'#dcf7ff');
      }
    }
    for(let x=61;x<n-47;x+=109) {
      const s=rand()<.5?1:-1,y=(r+4)*s;
      rect(c,x-5,y-7,10,14,ink);
      rect(c,x-4,y-6,8,7,'#ff9342');
      rect(c,x-4,y-6,5,3,snow);
    }
  });
  // An old mooring pad under the compacted snow.
  c.save();c.translate(820,760);c.scale(1,.67);
  oval(c,0,0,95,95,'#325974','#203954',5);oval(c,0,0,87,87,'#517b94','#d7feff',4);
  for(let i=0;i<6;i++) {
    const arm=[[0,-81],[0,-30],[23,-16]];
    poly(c,arm,ink,13);poly(c,arm,'#9cebfe',8);
    for(const s of [-1,1])poly(c,[[s*19,-66],[0,-49]],snow,6);
    rect(c,-7,-86,14,7,'#ef743e');
    c.rotate(tau/6);
  }
  oval(c,0,0,17,17,snow,ink,3);oval(c,0,0,9,9,blue);
  c.restore();
}
function cornice(c,x,y,w) {
  const rand=rng(380+w);
  rect(c,x,y,w,12,'#72b0df');
  rect(c,x,y,w,7,snow);
  for(let i=4;i<w-9;i+=12) {
    const a=rand()*24+12;
    oval(c,x+i,y,8,rand()*7+3,snow);
    if(rand()>.46) {
      poly(c,[[x+i-5,y+5],[x+i,y+a],[x+i+5,y+5]],'#8be2f9');
      poly(c,[[x+i-4,y+5],[x+i,y+a],[x+i,y+7]],snow);
    }
  }
}
function engine(c,x,y,w,h) {
  plates(c,x,y,w,h,'#4e677a');
  plates(c,x+5,y+12,w-10,h-20,'#25334d');
  for(let i=0;i<5;i++) {
    const v=y+17+i*(h-30)/5;
    rect(c,x+9,v,w-18,4,iron);
    rect(c,x+9,v,w-18,2,i%2?blue:snow);
  }
  cornice(c,x-3,y-4,w+6);
}
function bridge(c,r) {
  for(const s of [-1,1]) {
    const x=s*(r-28);
    plates(c,x-23,-154,46,149,'#346592');
    plates(c,x-17,-186,34,41,'#cd603c');
    plates(c,x-26,-164,52,15,'#395566');cornice(c,x-28,-169,56);
    rect(c,x-3,-219,6,36,ink);
    oval(c,x,-217,6,6,gold,ink,2);
    halo(c,x,-217,19,'#ffb45091');
    for(let j=0;j<3;j++) {
      const y=-142+j*39;
      plates(c,x-18,y,36,32,'#33465c');
      poly(c,[[x-12*s,y+6],[x+12*s,y+26]],'#9ac4d8',7);
    }
    striped(c,x-25,-19,50,16);
  }
  const span=[[-71,-120],[-45,-140],[45,-140],[71,-120],[65,-79],[32,-94],[-32,-94],[-65,-79]];
  poly(c,span,ink,11);poly(c,span,'#b05634');
  plates(c,-65,-105,130,96,'#385471');
  plates(c,-50,-90,100,86,'#1c344f');
  for(let i=0;i<7;i++) {
    const y=-76+i*10;
    rect(c,-47,y,94,5,'#2c4966');rect(c,-47,y,94,1,'#73acca');
  }
  cornice(c,-68,-145,136);
  for(const s of [-1,1]) {
    plates(c,s*52-8,-101,16,76,'#934b31');
    for(let i=0;i<4;i++)rect(c,s*52-3,-92+17*i,6,9,ivory);
    poly(c,[[s*12,-66],[s*28,-46],[s*12,-26]],blue,6);
    halo(c,s*21,-44,27,'#53e5ff55');
  }
  wheel(c,0,-131,34,true);
  footing(c,57,2,snow,'#36516b');
}
function forge(c,r) {
  for(const x of [-r+17,-r+39]) {
    plates(c,x-8,-180,16,74,'#833c2c');
    for(let i=0;i<3;i++)rect(c,x-7,-164+15*i,14,6,'#e58a48');
    cornice(c,x-13,-182,26);
  }
  const ridge=[[-r,-80],[-r*.35,-138],[r*.4,-138],[r,-80],[r,0],[-r,0]];
  poly(c,ridge,ink,9);poly(c,ridge,'#cf663c');
  for(let i=0;i<4;i++)rect(c,-r+5,-81+19*i,r*2-10,4,'#773c33');
  plates(c,-51,-93,102,83,'#592f34');
  fade(c,-40,-76,80,61,['#902338','#fe8046','#fff0ad']);
  for(let i=-2;i<=2;i++)rect(c,i*14-3,-77,6,64,ink);
  for(const y of [-69,-30])rect(c,-43,y,86,6,ink);
  poly(c,ridge.slice(0,4),'#99c9e8',13);poly(c,ridge.slice(0,4),snow,8);
  cornice(c,-58,-100,116);
  halo(c,0,-42,67,'#ff762758');
  footing(c,r,2,snow,'#294054');
}
function sled(c,r) {
  const runner=[[-r+8,-21],[-r*.55,-8],[r*.67,-8],[r,-25],[r,-38]];
  poly(c,runner,ink,10);poly(c,runner,'#99cbdc',4);
  plates(c,-r*.82,-50,r*1.42,32,'#be4d31');
  for(let i=-1;i<=1;i++) {
    const x=-12+i*43;
    plates(c,x-19,-85,38,45,i===0?'#ab5837':'#6d6853');
    poly(c,[[x-15,-80],[x+14,-45]],ink,5);
    cornice(c,x-21,-91,42);
  }
  poly(c,[[r*.42,-63],[r*.64,-102],[r*.85,-101]],ink,8);
}
function iceProp(c,b) {
  const r=b.w/2;
  if(b.id==='hull')bridge(c,r);
  else if(b.id==='furnace')forge(c,r);
  else if(b.id==='pass') {
    for(const s of [-1,1]) {
      const x=s*(r-8);
      plates(c,x-7,-70,14,69,'#375c86');cornice(c,x-8,-74,16);
      rect(c,x-5,-56,10,12,b.opened?blue:'#ff6933');
    }
    if(!b.opened) {
      striped(c,-r+4,-49,b.w-8,20);
      for(const s of [-1,1])poly(c,[[s*42,-46],[-s*42,-6]],'#27314c',6);
      cornice(c,-r+5,-51,b.w-10);
    }
  } else if(b.id==='turbine') {
    plates(c,-r,-96,r*2,88,'#314361');cornice(c,-r,-104,r*2);
    for(const s of [-1,1]) {
      const strut=[[s*r,-11],[s*(r-27),-97],[s*37,-124]];
      poly(c,strut,ink,15);poly(c,strut,'#be6846',10);
    }
    wheel(c,0,-79,74,true);cornice(c,-40,-151,80);
    footing(c,r,3,snow,'#295479');
  } else if(b.id==='sled')sled(c,r);
  else if(b.id==='crate') {
    for(let i=-1;i<=1;i++)engine(c,-21+i*56,-64,43,59);
    striped(c,-r,-29,b.w,16);
  } else if(b.id==='ramp') {
    const hull=[[-r,-101],[-r*.44,-52],[r*.5,-52],[r,-75],[r*.67,-4],[-r*.78,-4]];
    poly(c,hull,ink,9);poly(c,hull,'#81443d');
    poly(c,hull.slice(0,4),snow,9);
    for(let i=-4;i<=4;i++)oval(c,i*21,-31,7,7,blue,ink,4);
    engine(c,-39,-98,78,43);
  } else if(b.id==='drill'||b.id==='mast') {
    const drill=b.id==='drill';
    for(const s of [-1,1]) {
      const rail=[[s*(r-7),-5],[s*15,-127]];
      poly(c,rail,ink,12);poly(c,rail,'#6b93a4',5);
    }
    if(drill) {
      plates(c,-12,-110,24,107,'#417293');
      for(let i=0;i<7;i++)poly(c,[[-21,-92+13*i],[21,-108+13*i]],snow,5);
    } else {
      for(let i=0;i<3;i++)rect(c,-26,-60+i*13,52,7,ink);
      rect(c,-4,-169,8,53,ink);
      oval(c,0,-170,6,6,'#f77b43');
    }
    engine(c,-26,-132,52,37);
    footing(c,r,2,snow,'#365078');
  } else {
    const height=b.id==='watch'?156:b.id==='east'?99:126;
    engine(c,-r+9,-height,r*2-18,height-4);
    for(const s of [-1,1])plates(c,s*(r-6)-6,-height+16,12,height-18,'#c0643d');
    plates(c,-r,-height+12,r*2,36,'#40556e');
    for(let i=-1;i<=1;i++)rect(c,i*26-10,-height+18,20,19,i===0?ivory:blue);
    cornice(c,-r-4,-height+4,r*2+8);
  }
}
function blizzard(c,d,l,t,{reducedMotion}={}) {
  if(reducedMotion)t=0;
  for(let i=0;i<370;i++) {
    const x=(i*947+t*(17+i%28)+4*Math.cos(i+t)+4)%d.worldW,y=(i*81+t*(54+i%38))%d.worldH;
    rect(c,x,y,2+i%3,3+i%3,i%2?'#aaf4ffcc':'#efffff9c');
  }
}

export default {
  'The Drowned Testament': {
    plan:greywake,ground:floor(harbor),prop:architecture(portProp),air:sweep,
    brief:'Greywake à marée basse. La rose des vents du quai se partage entre l’Institut Pelagic à l’ouest et les mâts de la goélette à l’est. Au centre, deux rampes gagnent le phare de basalte dont le faisceau violet balaie les hauts-fonds. La coursive nord dessine cinq caps successifs. Les cloches annoncent le passage au large du bassin quand la chaîne du chenal est tendue.',
    sprites:{
      lantern:'Phare des cartes changeantes. Tour évasée de basalte humide, meurtrières lilas en spirale, escaliers jumeaux, balcon de fer et lentille violette sous une flèche sombre. Garder le faisceau sur une couche séparée.',
      institute:'Annexe de l’Institut Pelagic. Trois maisons étroites de hauteurs différentes, pignon central très haut, petites fenêtres de verre bleu et mauve, cheminées noires et seuil en pierre mouillée.',
      schooner:'Goélette de recherche. Coque noire relevée aux deux bouts, sabords bleus, deux mâts aux gréements tendus et lambeaux de voile d’orage sous les fanions violets.',
      oldBell:'Cloche du reflux. Portique bas en chêne cerclé, large cloche de bronze vert, battant doré et socle de granit à deux degrés.',
      shrine:'Oratoire de la grève. Deux pieux de bois brun portant une poutre cloutée, patine de sel bleutée sur la lèvre du bourdon votif.',
      sounding:'Cloche de sondage. Large traverse de récupération, montants de bois sombre à ferrures de cuivre, bronze couvert de vert-de-gris suspendu haut sur le quai nord.',
      winch:'Treuil ouest. Petit bourdon conique entre deux potelets goudronnés étroitement liés par trois rangées de fers clairs, traverse trapue au sommet.',
      pass:'Chaîne du chenal. Fermée, treize anneaux de bronze pendent entre les deux pieux à feu violet. Ouverte, la chaîne s’enroule hors champ et les balises passent au vert d’eau.',
      capstan:'Cabestan est. Deux montants de bois gris cerclés de laiton sur une assise étroite de schiste, timbre de bronze noirci au cœur de la ferrure.',
      stores:'Entrepôts des sondes. Deux larges pignons sombres, cheminées carrées et fenêtres hautes aux vitres bleues. Deux marches de pierre longent toute la façade.',
      sloop:'Sloop échoué. Coque longue à flanc noir strié de cuivre, deux espars courts et nus, cordages obliques et sabords brillants au-dessus de la ligne d’eau.',
      beacon:'Balise de basse mer. Portique à deux épais piliers sombres et timbre de bronze ouvert vers le bas, rayure lumineuse turquoise au-dessus du rebord doré.'
    }
  },
  'Yomi no Kage': {
    plan:archive,ground:floor(onmyo),prop:architecture(archiveProp),air:procession,
    brief:'L’Archive Onmyō des Cent Noms se déploie autour d’une cour octogonale de bois laqué. Suivre les tablettes du sud à mesure que le Sans-Auteur en efface l’encre. Les deux bibliothèques encadrent un disque d’éclipse au centre du torii. La Parade monte par la galerie en dents de scie. Le bassin des ofuda offre une seconde approche du seuil si la corde rituelle barre encore la travée ouest.',
    sprites:{
      eclipse:'Torii de l’éclipse. Deux fûts vermillon aux pieds laqués, large toiture aux tuiles relevées, miroir d’ombre encerclé de seize pierres pourpres et lanternes rouges symétriques.',
      scrolls:'Rayonnage des rouleaux. Quatre étages de parchemins dressés ou couchés avec leurs liens noirs, deux lampes en papier rouge aux montants et grand toit couleur prune.',
      stacks:'Réserve des pactes. Haut meuble d’archives en bois sombre, trois pans de tissu violet brodés de losanges or sur la rangée haute, deux lanternes latérales.',
      lesser:'Torii du petit seuil. Arche rouge basse, double traverse de bois et toit noir à bouts dorés, unique lanterne de papier entre deux bandes claires.',
      westSeal:'Sceau de l’ouest. Tablette mince couleur de miel à cinq marques d’encre et un cachet rouge, petites flammes turquoise sur une base de pierre étagée.',
      pass:'Corde de purification. Fermée, tresse d’or garnie de quatre papiers pliés en zigzag. Ouverte, laisser l’espace vide entre les montants vermillon à lanternes rouges.',
      northSeal:'Sceau de la galerie. Plaquette de bois dressée entre deux langues de feu vert d’eau, cartouche ocre aux traits bruns et piédestal à quatre marches.',
      aerie:'Portique de la Parade. Piliers laqués de rouge sombre, bagues dorées au pied, toit en arc de tuiles sombres et lampion écarlate accroché au linteau.',
      talismans:'Étagère des talismans. Meuble bas chargé de rouleaux crème et bordeaux sous un toit de tuiles à pente douce, une lampe posée à droite.',
      name:'Première tablette du nom. Bois clair dans un cadre de cèdre brûlé, marques d’encre bien noires, cachet vermillon et feu turquoise au pied du socle.',
      memory:'Tablette de la mémoire. Lame verticale de bois ambré, suite de marques serrées, carré rouge en bas et lueurs courtes qui remontent le long du cadre.',
      blank:'Tablette blanchie. Parchemin ivoire presque vide, derniers traits beige pâle et cachet délavé dans une bordure de bois brun. Conserver intacte la flamme turquoise.',
      scribe:'Comptoir du copiste. Étagère longue à deux niveaux, trois petites tentures violettes aux losanges d’or, pile de manuscrits et lanterne à droite.',
      braziers:'Lampes de veille. Deux lanternes à claire-voie rouge posées côte à côte sur un petit socle de bois sombre à trois degrés, reflets miel sur les traverses.'
    }
  },
  Borderlands: {
    plan:badlands,ground:floor(dustRoad),prop:architecture(outpost),air:sandstorm,
    brief:'Aux abords de Fyrestone, suivre les ornières rouge brique qui se divisent au pied de la grande éolienne. Un panneau de récupération sort du sable devant le garage. Au nord, la piste rebondit de cairn en cairn entre les éperons de grès. La voie de la citerne mène au barrage du parc à ferraille, que l’on peut contourner par le virage large de l’est.',
    sprites:{
      cairn:'Cairn de la piste. Trois roches de grès ocre en gradins, profondes hachures aubergine et mince hampe de récupération coiffée d’un fanion rouge.',
      sign:'Panneau ensablé de Fyrestone. Tôle rouillée de travers sur deux pieux, grosse flèche jaune à six ampoules, spots sur la traverse haute et pierres au pied.',
      mill:'Éolienne de la casse. Grande roue à douze pales alternant métal rouge et jaune, chevalet incliné de poutres croisées, grilles latérales et petit rideau métallique blindé sous la roue.',
      garage:'Garage des pisteurs. Plaques de tôle aux nervures irrégulières, porte à enroulement grise, petite clé peinte sur une plaque bleu pétrole, cheminée latérale.',
      tank:'Réserve de carburant. Réservoir rouge à sommet ovale, trois sangles en acier gris, échelle sombre déportée à droite et éclat orange sur la tôle.',
      derrick:'Puits de pompage. Structure triangulaire de longs profilés bruns, barres transversales rouillées, large bande rayée jaune en bas et feu de danger au sommet.',
      buggy:'Buggy du fossé. Deux roues surdimensionnées à moyeux rouges, cage de sécurité sans vitrage, garde-boue orange écartés, cinq petits phares et fanion sur une tige inclinée.',
      relay:'Relais à vent. Petit pylône d’acier riveté au voyant orange, turbine aux pales jaunes et rouges fixée dans le bas du treillis.',
      wall:'Palissade de l’enclos. Assemblage étroit de tôles rouillées à nervures verticales dépareillées, avertisseur noir et jaune à hauteur du pare-chocs.',
      pass:'Barrage routier. Fermé, deux traverses d’acier à larges hachures safran entre des feux rouges. Ouvert, retirer les traverses et allumer deux témoins vert clair sur les bornes.',
      hulk:'Fuselage de récupération. Montants dépareillés en acier oxydé et gris poussière, plaque de danger noire et ocre rivetée tout en bas de la paroi.'
    }
  },
  'Borderlands 2': {
    plan:shelf,ground:floor(snowfield),prop:architecture(iceProp),air:blizzard,
    brief:'Sur le plateau de Southern Shelf, deux branches forment un V depuis le disque d’amarrage jusqu’aux portes de Liar’s Berg. Le moteur d’épave à bâbord et la forge orangée à tribord orientent dans le blizzard. Longer les crêtes au nord jusqu’aux deux postes de contrôle ou revenir le long du fjord par les traîneaux et les membrures du navire échoué.',
    sprites:{
      hull:'Portes de Liar’s Berg. Portique de coque rouge cintré entre deux grands pylônes bleus à croisillons, feux orange, turbine sous la corniche de glace et double chevron cyan sur le rideau blindé.',
      turbine:'Réacteur naufragé. Roue d’acier noir à douze pales turquoise givrées, deux jambes obliques orange écaillées et croûte de glace sur la prise d’air.',
      furnace:'Forge du plateau. Atelier trapu rouge aux coins coupés, cheminées jumelles cerclées, foyer incandescent derrière des barreaux noirs et grands glaçons bleus sur la traverse.',
      watch:'Vigie des glaces. Haute cabine bleu acier, trois hublots rectangulaires bleus et crème sous le poids de la neige, deux raidisseurs orange jusqu’au sol.',
      mast:'Antenne du naufrage. Deux pieds en acier bleu réunis par des traverses sombres, boîtier gelé surmonté d’une tige à feu orange.',
      west:'Poste côté falaise. Tour de guet bleue aux fentes horizontales, bande de trois fenêtres dont une chaude, piliers extérieurs rouille et rebord blanc cassé.',
      pass:'Barrière antigel. Fermée, traverse rayée jaune à croisillons sombres, bords couverts de glaçons et témoins orange. Ouverte, deux fins poteaux bleu ardoise gardent leurs témoins cyan.',
      east:'Poste côté côte. Guérite basse à visière de glace, une vitre jaune pâle entre deux baies bleues, renforts verticaux orange et persiennes horizontales.',
      drill:'Foreuse de glace. Deux montants en triangle, tête de forage striée de neige en spirale et moteur protégé par une plaque de givre.',
      sled:'Traîneau de ravitaillement. Patin métallique relevé, châssis rouge, trois caisses à renfort diagonal sous la neige et poignée coudée à droite.',
      ramp:'Proue prisonnière des glaces. Longue coque brun rouge aux neuf hublots cyan, petit bloc moteur au centre et bordé qui remonte en pointe à gauche.',
      crate:'Batteries du chantier. Trois coffrets étroits bleu ardoise aux ailettes givrées, bande rayée noir et jaune au premier plan et neige sur chaque boîtier.'
    }
  }
};
