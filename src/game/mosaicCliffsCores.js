// Three original City walks. The banked saddle, flood terraces and curtain
// wall are drawn in actor space. Only the renderer applies the foot offset.
import { path, block, run, site } from './mosaicStreetPlans.js';
import { STREET_ROUTES } from './mosaicStreetRoutes.js';
import { MOSAIC_PERSON_FOOT_OFFSET as FOOT } from './mosaicCityRuntime.js';

function ridgePlan() {
  const rim=[[180,245],[300,174],[462,174],[603,282],[725,282],[808,235],[960,235],
    [1116,153],[1285,153],[1423,271],[1580,271],[1740,245]];
  const palm=[[603,282],[518,324],[412,438],[412,513],[502,594],[647,601],
    [800,554],[1036,554],[1205,607],[1370,562],[1482,462],[1482,354],[1423,271]];
  return {
    landmarks:[
      block('sky','plinth',952,48,1904,96),
      block('saddle','stacks',860,434,314,142),
      block('twins','planter',582,449,138,130),
      block('turbine','turbine',1171,403,165,190),
      block('flowers','planter',1363,433,88,105),
      block('palm','planter',260,420,213,167),
      block('sands','kiosk',620,163,111,85),
      block('pool','plinth',1575,165,125,70),
      block('east-bluff','stacks',1628,428,125,170),
      block('pond','plinth',280,677,150,166),
      block('low-garden','planter',604,909,257,93),
      block('beacon','kiosk',1220,915,228,82),
      block('dune','stacks',1792,929,112,99),
      block('west-pier','planter',1556,649,60,112),
      block('pass','gate',1650,649,116,43),
      block('east-pier','planter',1744,649,60,112)
    ],
    paths:[
      path('ridge',75,...rim),path('palms',74,...palm),
      path('dogleg',71,[180,245],[82,350],[82,714],[180,812],[1740,812]),
      path('greenbelt',69,[180,812],[180,945],[275,1040],[1740,1040],[1740,1017],[1640,926],[1640,812]),
      path('spring',84,[82,547],[205,560],[424,560],[502,594]),
      path('tower',49,[412,438],[412,224],[462,174]),
      path('chute',56,[725,282],[676,331],[676,505],[733,574]),
      path('wave',63,[1116,153],[1047,272],[1047,554]),
      path('wing',54,[1285,153],[1285,301],[1285,503],[1370,562]),
      path('launch',69,[1740,245],[1826,332],[1826,726],[1740,812]),
      path('fold',62,[1370,562],[1650,562],[1650,716],[1554,812]),
      path('coast',76,[502,594],[395,701],[395,812],[395,1040]),
      path('fan',86,[800,554],[711,662],[711,703],[820,760],[820,1040]),
      path('ramp',66,[1036,554],[976,662],[976,697],[820,760]),
      path('foam',65,[1370,562],[1370,702],[1490,812],[1490,1040])
    ],
    sites:[site('A',180,245,'Versant des anneaux','Ring slope'),site('B',1740,1040,'Baie des palmiers','Palm bay')],
    flow:run(...STREET_ROUTES.Sonic.slice(3),rim[1],rim[3],rim[6],rim[8],rim[10])
  };
}

function valleyPlan() {
  const ledges=[[180,245],[318,245],[396,350],[465,350],[551,258],[670,258],
    [759,166],[992,166],[1074,264],[1344,264],[1344,185],[1604,185],[1740,245]];
  return {
    landmarks:[
      block('mist','plinth',955,40,1910,80),
      block('falls','plinth',856,436,332,154),
      block('belfry','turbine',555,444,117,131),
      block('spring','plinth',1208,420,116,188),
      block('pillars','stacks',1422,413,175,180),
      block('basalt','stacks',184,401,179,164),
      block('ruin','stacks',588,156,132,88),
      block('shelf','planter',1654,414,140,170),
      block('rapids','plinth',233,654,226,144),
      block('wheel','turbine',1610,664,152,152),
      block('drain','plinth',1599,918,198,91),
      block('pool','plinth',1206,908,293,109),
      block('vines','planter',320,897,143,130),
      block('sluice','stacks',527,930,63,79),
      block('pass','gate',618,930,112,46),
      block('chamber','stacks',710,930,63,79)
    ],
    paths:[
      path('top',61,...ledges),
      path('grotto',57,[180,245],[180,144],[374,144],[478,248],[478,337]),
      path('slipway',68,[396,350],[348,398],[348,554],[1038,554],[1243,579],[1578,543],[1740,543]),
      path('boulders',60,[180,245],[51,245],[51,790],[305,790],[443,812],[1740,812]),
      path('lianas',51,[348,554],[403,609],[403,740],[305,790]),
      path('drop',56,[670,258],[649,279],[649,554]),
      path('ladder',58,[1074,264],[1087,277],[1087,479],[1013,554]),
      path('stair',52,[1344,264],[1430,307],[1547,307],[1547,543]),
      path('crag',75,[1740,245],[1802,307],[1802,750],[1740,812],[1740,1040],[144,1040],[144,790]),
      path('cross',65,[1578,543],[1450,560],[1450,812],[1450,1040]),
      path('driftwood',54,[618,812],[618,1040]),
      path('cistern',60,[443,812],[443,1040]),
      path('basin',62,[820,554],[766,608],[766,712],[820,760],[820,1040]),
      path('panorama',60,[1038,554],[970,622],[970,812]),
      path('spout',51,[1243,579],[1243,712],[1343,812])
    ],
    sites:[site('A',180,245,'Dalle de la source','Spring slab'),site('B',1740,1040,'Déversoir de la vallée','Valley spillway')],
    flow:run(...STREET_ROUTES['Tomb Raider'].slice(3),ledges[1],ledges[3],ledges[6],ledges[8],ledges[10])
  };
}

function wallPlan() {
  const patrol=[[180,245],[300,245],[370,205],[655,205],[702,252],[851,252],[960,212],[1069,252],
    [1233,252],[1280,205],[1460,205],[1525,270],[1740,270]];
  return {
    landmarks:[
      block('wall','plinth',960,61,1920,122),
      block('guard','stacks',238,381,172,140),
      block('market','kiosk',545,420,158,177),
      block('gatehouse','stacks',891,439,389,155),
      block('arsenal','turbine',1211,410,125,180),
      block('mill','stacks',1450,427,172,152),
      block('patrol','turbine',1660,420,100,174),
      block('timber','stacks',255,628,120,112),
      block('granary','stacks',609,911,197,84),
      block('garden','planter',1220,922,224,70),
      block('boat','kiosk',1604,906,186,101),
      block('cannon','turbine',251,915,105,110),
      block('keep','stacks',1565,680,80,138),
      block('pass','gate',1666,680,114,52),
      block('watch','stacks',1767,680,80,138)
    ],
    paths:[
      path('patrol',61,...patrol),
      path('alley',51,[370,205],[394,229],[394,534]),
      path('arcade',51,[655,205],[655,566]),
      path('salvo',52,[1069,252],[1115,298],[1115,543]),
      path('flue',47,[1280,205],[1315,240],[1315,544]),
      path('dray',46,[1525,270],[1570,315],[1570,544]),
      path('bastion',68,[180,245],[92,333],[92,1040],[1740,1040],[1805,975],[1805,812],[1850,767],[1850,355],[1740,245],[1740,270]),
      path('stalls',71,[92,534],[394,534],[506,566],[1115,566],[1227,544],[1850,544]),
      path('lift',69,[1666,544],[1666,812],[1805,812]),
      path('moat',77,[92,747],[345,747],[410,812],[1666,812]),
      path('caravan',61,[410,812],[410,1040]),
      path('monument',105,[850,566],[850,727],[820,760],[820,1040]),
      path('aqueduct',77,[1431,544],[1431,1040]),
      path('shutters',60,[655,566],[655,746],[721,812]),
      path('rail',55,[1115,543],[1115,566],[1018,663],[1018,812]),
      path('lane',50,[394,534],[394,747],[345,747])
    ],
    sites:[site('A',180,245,'Corps de garde','Guard post'),site('B',1740,1040,'Quai des évacuations','Evacuation pier')],
    flow:run(...STREET_ROUTES['Attack on Titan'].slice(3),patrol[1],patrol[3],patrol[6],patrol[9],patrol[11])
  };
}

const TAU=Math.PI*2;
const ink='#14233a', light='#fff9c7', gold='#ffc33d', moon='#87eae3';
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

// Each surface connects along the same centrelines as the walking simulation.
// Separate the wide edges from the paving, then cut the local details at forks.
function lanes(c,paths,edges,detail) {
  c.save();
  c.lineCap=c.lineJoin='round';
  for(const [width,tint] of edges) {
    for(const lane of paths) shape(c,lane.points,tint,lane.width+width);
  }
  // Scuff the junctions before laying the longer uninterrupted courses.
  const wear=noise(713);
  for(const {points,width:w} of paths)for(const [x,y] of points) {
    for(let i=0;i<42;i++){
      const d=(w-15)*wear()*.5;
      box(c,x+d*Math.cos(i*13)-3,y+d*Math.sin(i*13),1+6*wear(),3,i%2?'#ffde8a2c':'#603f3421');
    }
  }
  const spans=paths.flatMap(p=>p.points.slice(1).map(([xx,yy],i)=>{
    const [x,y]=p.points[i],dx=xx-x,dy=yy-y;
    return {x,y,dx,dy,w:p.width,len:Math.hypot(dx,dy),id:p.id};
  }));
  c.lineCap='butt';
  for(const item of spans) {
    const {x,y,dx,dy,w,len,id}=item;
    c.save();c.translate(x,y);c.rotate(Math.atan2(dy,dx));
    const gap=(u,v)=>{
      const px=x+(dx*u-dy*v)/len,py=y+(dy*u+dx*v)/len;
      return !spans.some(o=>{
        if(item===o||!o.len||item.len>o.len)return false;
        const t=Math.max(0,Math.min(1,((px-o.x)*o.dx+(py-o.y)*o.dy)/(o.len*o.len)));
        return (px-o.x-o.dx*t)**2+(py-o.y-o.dy*t)**2<(o.w*.5+7)**2;
      });
    };
    detail(c,len,w,id,gap);
    c.restore();
  }
  c.restore();
}
function masonry(c,x,y,w,h,size,colors,seed) {
  const rng=noise(seed);
  box(c,x,y,w,h,colors[0]);
  for(let row=0;row*size<h;row++) {
    const yy=y+row*size;
    const bh=Math.min(size,h-row*size)-1;
    for(let i=-(row%2)*size*.9;i<w;i+=size*1.8) {
      const px=x+Math.max(0,i),bw=Math.min(w,i+size*1.8)-Math.max(0,i)-1;
      if(bw<1||bh<1)continue;
      box(c,px,yy,bw,bh,colors[1+Math.floor(rng()*(colors.length-1))]);
      box(c,px,yy,bw,2,'#ffffce20');
      if(rng()<.45)box(c,px+2,yy+bh*.63,bw*.4,2,'#1b132226');
    }
  }
}

function grass(c,x,y,h,salt) {
  const rng=noise(salt);
  for(let i=0;i<6;i++) {
    const z=h*(.5+.7*rng()),dx=i*3-10;
    box(c,x+dx,y-z,3,z,'#1e7750');
    box(c,x+dx-1,y-z,4,3,'#a6e53d');
  }
}
function flower(c,x,y,r) {
  box(c,x-2,y,r*.2+2,r*2,'#145049');
  shape(c,[[x,y+r*2],[x-r,y+r],[x,y+r*1.4],[x+r,y+r*.8]],'#2f9e4e');
  for(let i=0;i<8;i++) {
    const a=TAU*i/8;
    oval(c,x+Math.cos(a)*r*.82,y+Math.sin(a)*r*.82,r*.49,r*.48,i%2?gold:'#fff032');
  }
  oval(c,x,y,r*.63,r*.63,'#7f421e',ink,2);
  box(c,x-r*.37,y-r*.37,r*.38,r*.36,'#ee8925');
}
function palm(c,x,y,height,side) {
  c.save();c.translate(x,y);c.scale(side*height/130,height/130);
  oval(c,1,-1,35,7,'#10244660');
  for(let i=0;i<12;i++){
    const u=round(Math.sin(i*.22)*17);
    box(c,u-10,-9-i*10,20,13,'#6f3128');
    box(c,u-8,-9-i*10,14,9,i%2?'#aa5022':'#cf691f');
    box(c,u-7,-9-i*10,6,9,'#ffb538');
  }
  c.translate(10,-117);
  for(const s of [-1,1]) {
    c.save();c.scale(s,1);
    for(const [w,h,tip,fill] of [[51,-65,-41,'#53b522'],[84,-27,16,'#7ccd22'],[71,7,44,'#059d59'],[31,12,56,'#14845a']]) {
      const outline=[[0,0],[w*.32,h-5],[w*.76,h],[w,tip],[w*.74,tip-6],[w*.73,h+17],
        [w*.65,tip-10],[w*.51,tip-16],[w*.44,h+19],[w*.35,tip-16],[0,11],[0,0]];
      shape(c,outline,'#14584d',5);shape(c,outline,fill);
      shape(c,[[0,0],[w*.32,h-5],[w*.76,h],[w,tip],[w*.65,h+9],[w*.32,h+8]],'#c5f737');
    }
    c.restore();
  }
  for(const [u,v] of [[-11,6],[9,9],[1,-3]]) {
    oval(c,u,v,10,10,'#873a24','#563026',3);
    box(c,u-5,v-6,7,5,'#ff9b27');
  }
  c.restore();
}
function ring(c,x,y,r,factor=1) {
  const width=r*.27;
  oval(c,x,y+1,r*factor,r,null,'#7b4316',width+2.5);
  oval(c,x,y,r*factor,r,null,'#ffac29',width+1);
  oval(c,x,y-1,r*factor,r,null,'#ffed51',width*.65);
  box(c,x-r*factor-1,y-r*.42,3,r*.53,'#fffdc3');
}

function facet(c,x,y,w,h,s=19) {
  box(c,x,y,w,h,'#8e3e22');
  for(let row=0;row*s<h;row++) for(let col=0;col*s<w;col++) {
    const xx=x+col*s,yy=y+row*s;
    const bw=Math.min(s,w-col*s),bh=Math.min(s,h-row*s);
    const even=(row+col)%2;
    box(c,xx,yy,bw,bh,even?'#b45422':'#ee8529');
    box(c,xx,yy,bw,2,even?'#d06926':'#ffaf3d');
    box(c,xx+bw-2,yy,2,bh,'#57203744');
    box(c,xx,yy+bh-3,bw,3,'#64263752');
  }
  box(c,x,y,w,h,vertical(c,y,h,'#57193800','#490c3a55'));
}
function turf(c,x,y,w) {
  box(c,x,y,w,16,'#174332');
  box(c,x,y,w,9,'#6dc323');
  box(c,x,y,w,4,'#e1fa64');
  for(let i=0;i<w-9;i+=10) {
    const n=(i/10)%3;
    box(c,x+i,y+9,8,7+n*3,'#185c32');
    box(c,x+i,y+7,7,5+n*3,'#44a737');
    box(c,x+i,y+1,3,7,'#c6f845');
  }
}
function bluff(c,w,h) {
  const n=round(w/18);
  oval(c,0,-6,w*.58,16,'#08273771');
  box(c,-w/2-3,-h-2,w+6,h+5,ink);
  facet(c,-w/2,-h,w,h,w/n);
  box(c,-w/2,-h,w,20,'#63322572');
  turf(c,-w/2-3,-h-4,w+6);
}
function ridgeGate(c,opened) {
  for(const s of [-1,1]){
    const x=s*50;
    box(c,x-7,-60,14,62,ink);box(c,x-4,-56,8,54,'#bed1f4');
    for(let j=0;j<3;j++)box(c,x-4,-47+j*15,8,6,'#368dd6');
    oval(c,x,-61,13,13,opened?'#8cff86':'#ff493c',ink,3);
    box(c,x-5,-68,5,5,light);
  }
  if(opened)return;
  box(c,-46,-44,92,32,ink);
  box(c,-46,-41,92,26,'#d33438');
  for(let u=-37;u<=30;u+=21)shape(c,[[u,-36],[u+11,-27],[u,-18]],light,5);
}
function ridgePiece(c,b) {
  const {w,id}=b;
  if(id==='pass')return ridgeGate(c,b.opened);
  if(id==='saddle') {
    // Layer each slab tangentially around the cliff's central daylight.
    bluff(c,w,50);
    c.save();c.translate(0,-114);
    oval(c,0,0,102,102,null,'#583031',43);
    for(let i=0;i<36;i++) {
      box(c,-10,-121,21,19,i%2?'#a6481b':'#f38928');
      box(c,-9,-102,18,18,i%2?'#f38928':'#a6481b');
      box(c,-10,-126,22,10,'#6ab41c');
      box(c,-10,-127,22,4,'#b8f443');
      box(c,-10,-86,20,4,'#783118');
      c.rotate(TAU/36);
    }
    c.restore();
    for(let i=0;i<7;i++) {
      const a=i/6*Math.PI;
      ring(c,-68*Math.cos(a),-110-70*Math.sin(a),9,.8);
    }
    for(const s of [-1,1]) {
      grass(c,s*121,-42,17,13+s);
      flower(c,s*134,-85,18);
    }
  } else if(id==='turbine') {
    bluff(c,w,83);
    box(c,-9,-164,18,79,ink);box(c,-6,-162,12,75,'#23548c');
    for(let j=0;j<4;j++)box(c,-6,-154+j*17,12,9,'#91dfeb');
    for(const side of [-1,1])grass(c,side*52,-80,19,23);
  } else if(['flowers','low-garden','east-bluff'].includes(id)){
    const h=id==='low-garden'?31:id==='flowers'?52:100;
    bluff(c,w,h);
    for(let i=0;i<Math.floor(w/39);i++)flower(c,24-w/2+i*38,-h-29-i%2*17,15+4*(i%2));
  } else if(['beacon','sands'].includes(id)) {
    bluff(c,w,32);
    for(const s of [-1,1]) {
      box(c,s*28-3,-101,7,68,ink);
      box(c,s*28-1,-101,3,68,'#b7d7e5');
    }
    box(c,-49,-119,98,57,ink);box(c,-46,-116,92,51,'#2873b9');
    box(c,-42,-112,84,43,'#143577');ring(c,0,-91,14,.77);
    for(const s of [-1,1])shape(c,[[s*32,-103],[s*24,-91],[s*32,-79]],light,4);
  } else {
    bluff(c,w,36);
    if(w>115) {
      palm(c,-25,-33,142,-1);palm(c,34,-32,102,1);
      flower(c,-8,-64,15);
    } else palm(c,0,-31,97,id==='west-pier'?-1:1);
  }
}
function ridgeGround(c,room,layout) {
  c.save();
  const rnd=noise(79303);
  box(c,0,0,room.worldW,room.worldH,vertical(c,0,room.worldH,'#199768','#6cbc36'));
  c.translate(0,FOOT);
  for(let i=0;i<2350;i++){
    const x=rnd()*room.worldW,y=rnd()*room.worldH;
    box(c,x,y,4+12*rnd(),4,i%2?'#cdff6a44':'#085b413a');
    if(i%11===0)grass(c,x,y,6,rnd()*500);
  }
  for(let i=0;i<110;i++){
    const x=rnd()*room.worldW,y=rnd()*room.worldH;
    fade(c,x,y,100+rnd()*93,i%2?'#94eb3e67':'#00777847');
    for(let j=0;j<5;j++) {
      const px=x+rnd()*60,py=y+rnd()*30;
      grass(c,px,py,6,j*17);
      box(c,px,py-6,5,4,j%2?'#ffeb7a':'#d7f0ff');
    }
  }
  // Distant whitecaps over a line of blue-green mesas.
  box(c,0,-FOOT,1904,120,vertical(c,-FOOT,116,'#187ee0','#90ebff'));
  for(let i=0;i<29;i++) {
    const x=rnd()*1904,y=12+rnd()*69;
    oval(c,x,y,60,8,'#daffff');oval(c,x-6,y-8,20,13,'#fbfff7');
  }
  for(let i=0;i<22;i++) {
    const x=rnd()*1890,y=rnd()*42;
    box(c,x,y,78,94-y,'#08759c');box(c,x,y,22,94-y,'#1197a5');
    box(c,x-2,y,82,9,'#62c777');
  }
  box(c,0,67,1904,28,'#096db3');
  for(let i=0;i<155;i++)box(c,1890*rnd(),68+rnd()*23,17,2,moon);
  turf(c,0,91,1904);
  for(const b of layout.landmarks) if(b.id==='pool'||b.id==='pond') {
    const x=b.x-b.w*.5,y=b.y-b.h*.5;
    box(c,x-3,y-3,b.w+6,b.h+6,'#183955');box(c,x,y,b.w,b.h,'#137cb4');
    for(let i=0;i<43;i++)box(c,x+(b.w-21)*rnd(),y+b.h*rnd(),19,3,'#54cfd2');
    turf(c,x,y,b.w);
  }
  lanes(c,layout.paths,[[16,'#235234'],[11,'#ccf05e'],[4,'#74ad2e'],[-4,'#ac692b'],[-11,'#e89b4b']],(g,len,w,id,gap)=>{
    for(let u=0;u<len-12;u+=13) {
      for(const s of [-1,1]) {
        const y=s*(w/2-14);
        if(!gap(u,y))continue;
        box(g,u,y-5,12,10,u%2?'#b45f32':'#f7be55');
        box(g,u,y+4,12,2,'#97461e');
      }
    }
    if(['palms','ridge','fan','launch'].includes(id)) for(let u=32;u<len;u+=58)if(gap(u,0)){
      oval(g,u+2,5,9,6,'#75361a70');
      ring(g,u,-4,9,.7);
    }
    for(let u=0;u<len;u+=7)box(g,u,(rnd()-.5)*(w-34),3,2,'#fbde785f');
  });
  for(const [x,y] of [[820,760],[180,812],[1740,245],[1370,562]]) {
    oval(c,x,y,74,40,'#d39039','#295427',6);
    oval(c,x,y,61,31,'#eba04d','#fff08a',4);
    for(let i=-1;i<=1;i++)shape(c,[[i*23+x-7,y+11],[i*23+x,y-10],[i*23+x+7,y+11]],'#fffaaa',6);
  }
  c.restore();
}
function ridgeAir(c,room,layout,t) {
  for(let i=0;i<19;i++) {
    const x=(i*231+45*t)%room.worldW,y=110+i*101%(room.worldH-150);
    const d=Math.sin(i*17+t*4);
    if(d>.15)sunburst(c,x,y+Math.cos(i+t*2)*4,8*d,'#fffada');
  }
}

const slate=['#232731','#706455','#897865','#847364','#625749','#685847'];
const flagstone=['#464031','#b29a70','#c0a57b','#958469','#9c8565','#9a7f61'];
function frond(c,x,y,size,seed) {
  const rand=noise(seed);
  for(let i=0;i<9;i++) {
    const u=i-4,end=[x+u*size*.34,y-(1.4-Math.abs(u)*.19+rand()*.45)*size];
    shape(c,[[x,y],[x+u*size*.09-5,y-size*.5],end,[x+u*size*.19+6,y-size*.43]],i%2?'#164436':'#23794a');
    shape(c,[[x,y],[x+u*size*.19,y-size*.53],end],i%2?'#61aa52':'#a6c852',2);
  }
}
function vines(c,x,y,h,count,seed) {
  const rnd=noise(seed);
  for(let i=0;i<count;i++) {
    const xx=x+i*12,gap=rnd()*h*.8+h*.2;
    box(c,xx,y,3,gap,'#203423');
    for(let j=1;j<gap;j+=7) {
      const px=xx+round(2*Math.cos(j*.43));
      shape(c,[[px,y+j],[px+(j%2?7:-7),y+j+3],[px,y+j+10]],j%3?'#3b6734':'#849e3a');
    }
  }
}
function meander(c,x,y,w) {
  box(c,x,y,w,16,'#3b3426');
  for(let xx=x+2;xx<x+w-19;xx+=20)shape(c,[[xx,y+12],[xx,y+4],[xx+12,y+4],[xx+12,y+10],[xx+7,y+10]],'#c5a05c',3);
  box(c,x,y,w,2,'#dab979');
  box(c,x,y+14,w,2,'#927148');
}
function terrace(c,x,y,w,h,seed) {
  masonry(c,x,y,w,h,16,slate,seed);
  box(c,x,y,w,h,vertical(c,y,h,'#030d2255','#02172105'));
  box(c,x-4,y-8,w+8,11,'#3e372a');
  box(c,x-4,y-8,w+8,6,'#a78e64');
  box(c,x-4,y-8,w+8,2,'#e1c08b');
  box(c,x,y+h-5,w,5,'#272b23');
}
function basin(c,x,y,w,h,seed) {
  const rnd=noise(seed);
  box(c,x,y,w,h,vertical(c,y,h,'#0e313d','#1b8986'));
  for(let i=0;i<w*h/94;i++) {
    const u=x+rnd()*(w-22),v=y+rnd()*(h-5);
    box(c,u,v,rnd()*16+4,2,i%5?'#7ce4bc52':'#08363665');
    if(i%11===0)box(c,u+3,v+2,9,1,'#b3fbf38a');
  }
  for(const s of [-1,1]) {
    const u=x+w*(s+1)*.5;
    for(let j=0;j<h-10;j+=10) {
      const rw=5+round(rnd()*8);
      box(c,u-rw,y+j,rw*2,13,'#232e2e');
      box(c,u-rw+2,y+j,rw*2-4,9,'#757361');
      box(c,u-rw+3,y+j,rw*2-7,3,'#afb39a');
    }
  }
}
function spire(c,x,h,r) {
  const d=-h;
  terrace(c,x-r,d,r*2,h,x*123);
  box(c,x-r+4,d,3,h,'#cbab76');
  box(c,x+r-10,d,9,h,'#1519218c');
  box(c,x-r-4,d-23,r*2+8,17,'#896d45');
  box(c,x-r-1,d-23,r*2+2,4,'#eab969');
  meander(c,x-r-8,d-16,r*2+16);
  box(c,x-12,d+5,24,33,'#352f28');
  shape(c,[[x,d+9],[x+9,d+21],[x,d+34],[x-9,d+21]],'#c49148');
  box(c,x-3,d+16,6,9,moon);
  vines(c,x-r,d+3,h*.48,2,h);
}
function waterfall(c,b) {
  const w=b.w;
  for(let i=0;i<5;i++) {
    const x=-w*.5+i*w/5,top=-202-[0,32,14,34,11][i];
    terrace(c,x,top,w/5+1,-top-31,7+i);
    frond(c,x+w/10,top-5,28,i*52);
    vines(c,x+3,top,113,6,6+i);
  }
  for(const s of [-1,1]) {
    c.save();c.translate(s*123,-37);
    spire(c,0,124,27);
    frond(c,s*18,-6,39,s);
    c.restore();
  }
  basin(c,-w*.5,-57,w,53,982);
  for(const s of [-1,1]) {
    terrace(c,s===1?101:-w/2,-73,65,56,s+11);
    meander(c,s===1?101:-w/2,-78,65);
    frond(c,s*130,-70,18,s*87);
  }
  terrace(c,-98,-192,196,31,53);
  meander(c,-111,-202,222);
  for(let j=-1;j<=1;j++){
    const u=j*54,h=150-Math.abs(j)*17;
    box(c,u-26,-h-37,52,h+8,'#0f2230');
    box(c,u-20,-h-33,40,h,'#117381');
    box(c,u-16,-h-28,32,h-5,'#43b9c9');
    for(let k=0;k<8;k++) {
      const dx=u-16+k*4,py=-h-28;
      box(c,dx,py,4,h-1,vertical(c,py,h,['#9bf1db','#11748b','#92eae1','#3ac8d0'][k%4],k%2?'#ade3d8':'#ebfff0'));
      box(c,dx,py+5,2,20+(k*37)%109,'#f1ffff61');
    }
    for(let k=0;k<14;k++)oval(c,u-23+k*3.4,-32+3*Math.sin(k*17),7,4+k%4,k%3?'#c5f7e9':'#ffffff');
    oval(c,u,-27,31,9,null,moon,2);
  }
  box(c,-84,-223,168,18,'#382e28');
  box(c,-77,-222,154,12,'#997343');
  for(let k=-2;k<=2;k++)lozenge(c,k*29,-216,8,'#472e26');
  for(let i=0;i<6;i++) {
    const x=-w/2+i*w/6;
    box(c,x,-16,w/6-2,16,'#373329');
    box(c,x,-16,w/6-2,7,'#ad9878');
    box(c,x,-16,w/6-2,2,'#d3c6a9');
  }
}
function valleyGate(c,opened) {
  for(const s of [-1,1]) {
    box(c,s*48-7,-69,14,70,'#37261f');
    box(c,s*48-5,-68,9,68,'#936340');
    box(c,s*48-3,-68,3,68,'#cc9a5c');
    for(let j=0;j<3;j++)box(c,s*48-8,-10-j*5,16,3,'#ebc481');
    lozenge(c,s*48,-64,10,opened?moon:gold);
  }
  if(opened)return;
  for(let i=0;i<6;i++) {
    box(c,-42+i*14,-51,12,53,'#75412a');
    box(c,-41+i*14,-51,3,53,'#b26f36');
  }
  for(const s of [-1,1])shape(c,[[-45*s,-48],[45*s,-6]],'#44271c',6);
  oval(c,0,-29,14,14,'#48332c',gold,3);
  lozenge(c,0,-29,10,gold);
}
function valleyPiece(c,b) {
  const {w,id}=b;
  if(id==='falls')return waterfall(c,b);
  if(id==='pass')return valleyGate(c,b.opened);
  if(['belfry','wheel'].includes(id)) {
    terrace(c,-w/2,-80,w,80,54);
    for(const s of [-1,1]) {
      spire(c,s*w*.31,id==='wheel'?99:145,16);
      frond(c,s*w*.35,-4,23,s*99);
    }
    const h=id==='wheel'?124:170;
    terrace(c,-w*.5,-h,w,35,h);meander(c,-w*.5,-h,w);
    oval(c,0,-68,49,49,'#212729','#483422',6);
    box(c,-6,-h,12,h-21,'#825934');
    vines(c,-w/2,-h,52,5,w);
  } else if(id==='vines') {
    terrace(c,-w/2,-61,w,61,72);
    for(let i=-1;i<2;i++)frond(c,i*36,-57,30+(i+1)*7,i*87);
    vines(c,-w/2,-56,46,8,121);
  } else if(id==='spring') {
    spire(c,0,122,42);
    frond(c,-20,-147,18,12);
    box(c,-15,-67,30,62,'#142d37');
    for(let i=-2;i<3;i++)box(c,i*5,-61,5,50,i%2?moon:'#418da0');
    oval(c,0,-10,28,8,'#317c85',moon,3);
  } else if(id==='pillars'||id==='ruin') {
    terrace(c,-w/2,-33,w,33,11);
    for(let i=-1;i<=1;i++) {
      c.save(); c.translate(i*w*.34,-30);
      spire(c,0,91+20*(i+1),17);c.restore();
    }
    vines(c,15,-164,75,3,43);
    frond(c,-w*.43,-18,27,51);
  } else if(id==='chamber'||id==='sluice'){
    spire(c,0,53,22);
    if(id==='chamber'){
      for(const [w,y] of [[56,-79],[40,-87],[24,-95]]){
        box(c,-w/2,y,w,8,'#68533d');box(c,-w/2,y,w,3,'#e3c179');
      }
      lozenge(c,0,-32,12,gold);lozenge(c,0,-32,7,'#785225');
      box(c,-28,-10,56,9,'#806146');box(c,-29,-12,58,4,'#eed497');
      frond(c,17,-8,16,128);
    }
  } else {
    for(let i=0;i<3;i++) {
      const h=78+i*33;
      terrace(c,-w/2+i*11,-h,w-i*26,44,0x32+i);
      frond(c,(i-1)*31,-h,19+i*4,i*153);
    }
    terrace(c,-w/2,-35,w,35,67);
    vines(c,-w/2,-73,69,6,11);
  }
}
function valleyGround(c,room,layout) {
  c.save();
  const rnd=noise(0x305);
  box(c,0,0,room.worldW,room.worldH,vertical(c,0,room.worldH,'#113634','#375a31'));
  c.translate(0,FOOT);
  for(let i=0;i<1700;i++) {
    const x=room.worldW*rnd(),y=room.worldH*rnd();
    oval(c,x,y,10+rnd()*24,4+rnd()*9,i%2?'#abd7940c':'#15261d31');
    if(i%13===0)frond(c,x,y,8+rnd()*14,i*73);
    else box(c,x,y,3+rnd()*5,3,i%2?'#e7eb8c33':'#05222b5c');
  }
  // Screen the forest floor with low fern rosettes and shafts of light.
  for(let j=0;j<109;j++) {
    const x=rnd()*room.worldW,y=rnd()*room.worldH;
    fade(c,x,y,120+j%6*18,j%3?'#8bcb4c33':'#38d5c42e');
    for(let k=0;k<5;k++)frond(c,x+86*rnd(),y+34*rnd(),9+16*rnd(),234+j*k);
  }
  for(const b of layout.landmarks) {
    fade(c,b.x,b.y+30,Math.min(218,b.w*1.25),'#031722f1');
    if(['rapids','drain','pool'].includes(b.id))basin(c,b.x-b.w*.5,b.y-b.h*.5,b.w,b.h,b.x);
    if(b.id==='mist') {
      box(c,0,-FOOT,1910,105,vertical(c,-FOOT,105,'#748d79','#163830'));
      for(let j=0;j<116;j++)frond(c,12+j*16,76,j%6*7+18,j);
    }
  }
  lanes(c,layout.paths,[[14,'#11241e'],[9,'#928367'],[1,'#39362d'],[-5,'#a79874']],(g,len,w,id,gap)=>{
    const bridge=['driftwood','slipway','lianas'].includes(id);
    for(let u=0;u<len-12;u+=15) {
      if(!gap(u,0))continue;
      if(bridge) {
        box(g,u,-w*.5+4,14,w-8,'#754a32');
        box(g,u+2,-w*.5+3,10,w-5,u%2?'#b17545':'#935733');
        box(g,u+1,-w*.5+4,2,w-9,'#f4b968');
      } else {
        const seam=(rnd()-.5)*18;
        box(g,u,-w/2+3,1,w-5,'#211d2063');
        box(g,u,seam,15,2,'#2b211b52');
        box(g,u+1,-w/2+3,2,w-5,'#ddd8a274');
      }
      for(const s of [-1,1]) {
        const y=s*(w/2-9);
        if(!gap(u,y))continue;
        if(bridge) {
          box(g,u,y-2,15,4,'#5e3b2b');box(g,u,y-2,15,2,'#e2b870');
        } else box(g,u,y-3,13,6,'#6c6747');
        if(u%60===0)box(g,u,y-3,5,6,bridge?'#443a2b':'#d8bc75');
      }
    }
  });
  for(const [x,y,r] of [[820,760,86],[465,350,48],[1344,264,41],[443,812,55]]) {
    c.save();c.translate(x,y);c.scale(1,.69);
    oval(c,0,0,r,r,'#363f35','#b49a5d',5);
    oval(c,0,0,r*.78,r*.78,'#887146','#dbb86d',3);
    for(let i=0;i<16;i++){
      lozenge(c,0,-r*.87,r*.115,'#e1bc6e');c.rotate(TAU/16);
    }
    for(const [f,tint]of [[.74,'#3d3927'],[.61,'#d4ad59'],[.44,'#4e4c34'],[.24,moon]])lozenge(c,0,0,r*f,tint);
    c.restore();
  }
  c.restore();
}
function valleyAir(c,room,layout,t) {
  for(const b of layout.landmarks) if(['rapids','drain','pool'].includes(b.id)) {
    for(let i=0;i<34;i++) {
      const x=b.x+(i*79%b.w)-b.w/2;
      const y=b.y+(i*38+t*33)%b.h-b.h/2;
      box(c,x,y,7+i%8,2,'#aeffe2ab');
    }
    fade(c,b.x,b.y,b.w*.6,'#90ffe336');
  }
  for(let i=0;i<63;i++) {
    const x=i*291%room.worldW,y=(i*461+t*10)%room.worldH;
    box(c,x+Math.sin(i+t)*7,y,3,4,'#e7f58eaa');
  }
}

const oak='#45292a',rust='#963c28',ash='#313032',sun='#efb46f';
function arrowSlit(c,x,y) {
  box(c,x-4,y,8,22,'#4c4438');box(c,x-3,y+1,4,19,'#181f22');box(c,x-5,y+22,10,2,'#d7cba3');
}
function battlements(c,x,y,w) {
  box(c,x-3,y,w+6,10,ash);box(c,x-4,y,w+8,4,'#e1c59c');
  for(let i=0;i<w-9;i+=19){
    box(c,x+i,y-11,13,12,'#977e62');
    box(c,x+i,y-11,13,3,'#f8d59b');
    box(c,x+i+9,y-9,4,9,'#695342');
  }
}
function banner(c,x,y) {
  shape(c,[[x-11,y],[x+11,y],[x+11,y+43],[x,y+56],[x-11,y+43]],'#194248');
  box(c,x-9,y,3,44,'#678987');box(c,x+6,y,3,44,'#0f353a');
  for(let i=0;i<3;i++)lozenge(c,x,y+12+i*11,7,i%2?sun:light);
  box(c,x-15,y-2,30,4,'#c99752');
}
function clay(c,w,y,h) {
  const x=-w/2;
  shape(c,[[x-6,y],[x+9,y-h],[w/2-9,y-h],[w/2+6,y]],oak);
  for(let i=0;i<h;i+=6) {
    const k=15*i/h;
    box(c,x+11-k,y-h+i,w-22+2*k,5,i%18?'#a1462b':'#8c3126');
    box(c,x+11-k,y-h+i,w*.65-11+k,4,'#ce5c30');
    for(let j=x+12-k;j<w*.46+k;j+=9)box(c,j,y-h+i,3,4,j<w*.16?'#ef8749':'#7d2c22');
  }
  box(c,x+7,y-h-3,w-14,4,'#f39853');box(c,x-7,y,w+14,6,oak);box(c,x-7,y,w+14,2,'#f6af66');
}
function spireRoof(c,w,y) {
  const x=-w/2;
  shape(c,[[x-8,y],[0,y-68],[-x+8,y]],oak);
  shape(c,[[x-4,y-2],[0,y-63],[11,y-1]],'#ce542a');
  shape(c,[[11,y-1],[0,y-63],[-x+5,y-2]],'#7e2924');
  for(let i=0;i<60;i+=7) {
    const half=(w/2+4)*(1-i/61);
    box(c,-half,y-i,2*half,2,'#551e23a4');box(c,-half,y-i,half*.74,1,'#ffb268');
  }
  box(c,-2,y-87,4,24,oak);
  shape(c,[[2,y-86],[29,y-81],[2,y-74]],'#bc402b');
  oval(c,0,y-65,4,4,sun);
}
function bastion(c,x,w,h) {
  c.save();c.translate(x,0);
  masonry(c,-w/2,-h,w,h,10,flagstone,w+h+x);
  box(c,-w/2,-h,w*.2,h,'#ffdf943b');box(c,w*.27,-h,w*.23,h,'#2d212557');
  for(let y=-h+24;y<-33;y+=57) {
    for(const s of [-1,1])arrowSlit(c,s*w*.21,y);
    box(c,-w/2-2,y+30,w+4,5,'#5d4945');box(c,-w/2-2,y+30,w+4,2,'#d6b17c');
  }
  battlements(c,-w/2,-h+6,w);spireRoof(c,w,-h-9);
  banner(c,0,-h+13);
  masonry(c,-w/2-3,-26,w+6,28,8,slate,x);
  box(c,-w/2-4,-28,w+8,4,'#d3a26b');c.restore();
}
function grate(c,w,h,open) {
  for(const s of [-1,1]) {
    const x=s*w/2;
    box(c,x-6,-h,12,h,ash);box(c,x-4,-h,4,h,'#949082');
    lozenge(c,x,-h+8,9,open?moon:gold);
  }
  if(open)return;
  for(let x=10-w/2;x<w/2;x+=12) {
    box(c,x-4,-h,8,h-7,'#242327');
    box(c,x-3,-h,3,h-7,'#828a81');
    shape(c,[[x-5,-9],[x+5,-9],[x,1]],ash);
  }
  for(const y of [-h+8,-19]){
    box(c,-w/2,y,w,8,ash);box(c,-w/2,y,w,2,'#9b9383');
    for(let x=10-w/2;x<w/2;x+=12)box(c,x,y+3,3,3,'#cc9c61');
  }
}
function gatehouse(c,w) {
  masonry(c,-w/2,-159,w,157,12,slate,788);
  clay(c,w-30,-150,42);
  masonry(c,-111,-182,222,182,12,flagstone,35);
  box(c,-112,-181,224,40,'#25161a4d');
  // Radial voussoirs around the iron grille.
  oval(c,0,-66,66,66,'#1d2022');
  box(c,-66,-68,132,68,'#1d2022');
  for(let i=0;i<=17;i++) {
    c.save();c.translate(0,-66);c.rotate(-Math.PI*.5+i*Math.PI/17);
    shape(c,[[-7,-87],[7,-87],[5,-64],[-5,-64]],i%2?'#826c57':'#d7b889');
    box(c,-5,-86,10,2,'#ffe6b4');c.restore();
  }
  for(const s of [-1,1]){
    masonry(c,66*s-(s===1?0:22),-62,22,62,13,slate,32);
    for(let y=-147;y<-14;y+=10)oval(c,s*99,y,3,6,null,ash,2);
  }
  grate(c,117,95,false);
  for(let i=0;i<6;i++)box(c,-60+i*20,-109,18,16,ash);
  oval(c,0,-124,21,21,'#3d4d47',sun,3);
  lozenge(c,0,-124,16,light);lozenge(c,0,-124,8,'#632d23');
  battlements(c,-111,-181,222);
  for(const s of [-1,1])bastion(c,146*s,86,209);
}
function hall(c,w,h) {
  masonry(c,-w/2,-24,w,24,7,slate,94);
  box(c,-w/2,-h,w,h-22,'#e4b987');
  const n=Math.floor(w/38),step=w/n;
  for(let j=0;j<n;j++) {
    const x=-w/2+j*step;
    for(const s of [-1,1])shape(c,[[x+3,s>0?-h:-55],[x+step-2,s>0?-55:-h]],'#82422d',4);
    box(c,x,-h,5,h-22,oak);
    box(c,x+step/2-6,-51,17,22,oak);
    box(c,x+step/2-4,-49,12,17,j%3?'#1f2c32':'#f6af4c');
    box(c,x+step/2,-49,2,17,oak);
    box(c,x+step/2-6,-42,17,2,oak);
  }
  for(const y of [-57,-24,-h])box(c,-w/2-2,y,w+4,5,oak);
  box(c,-14,-47,28,48,oak);
  for(let i=-11;i<10;i+=5)box(c,i,-45,4,40,'#845136');
  box(c,5,-25,4,4,sun);
  box(c,w/4,-h-69,16,60,ash);box(c,w/4+2,-h-67,10,52,'#965d40');
  box(c,w/4-3,-h-70,22,6,'#645547');
  clay(c,w,-h,48);
}
function wheel(c,x,y,r,t) {
  c.save();c.translate(x,y);c.rotate(t);
  for(let i=0;i<12;i++){
    box(c,-3,-r,6,r,oak);box(c,-2,-r,2,r,'#ae7439');
    box(c,-6,-r,12,9,'#9c672f');box(c,-6,-r,12,3,sun);
    c.rotate(TAU/12);
  }
  oval(c,0,0,r*.78,r*.78,null,oak,6);
  oval(c,0,0,r*.78,r*.78,null,sun,2);
  oval(c,0,0,9,9,ash,sun,3);c.restore();
}
function wallPiece(c,b) {
  const {w,id}=b;
  if(id==='gatehouse')return gatehouse(c,w);
  if(id==='pass')return grate(c,w-15,68,b.opened);
  if(['keep','watch','patrol'].includes(id)){
    bastion(c,0,w-9,id==='patrol'?183:151);
    if(id==='watch'){
      // Quay patrols can ring the bell from the lower balcony.
      for(const s of [-1,1]) {
        shape(c,[[s*27,-9],[s*43,-43],[s*27,-43]],oak);
        box(c,s*35-3,-86,6,43,oak);
      }
      box(c,-46,-46,92,9,oak);box(c,-46,-46,92,3,sun);
      box(c,-39,-89,78,6,oak);box(c,-3,-84,6,9,ash);
      oval(c,0,-53,5,6,gold,oak);
      const bell=[[-18,-57],[-12,-64],[-10,-75],[0,-80],[10,-75],[12,-64],[18,-57],[-18,-57]];
      shape(c,bell,sun);shape(c,bell,oak,3);
      box(c,-7,-72,4,11,light);box(c,-13,-60,26,2,gold);
    }
    return;
  }
  if(['mill','guard','market','granary'].includes(id)){
    hall(c,w,id==='granary'?81:104);
    if(id==='market')for(let j=0;j<12;j++) {
      const x=-w/2+j*w/12;
      box(c,x,-65,w/12+1,21,j%2?'#ead6a1':rust);
      oval(c,x+w/24,-44,w/24,5,j%2?'#dba979':'#733028');
      box(c,x,-42,w/12+1,4,'#41262c59');
    }
    if(id==='guard')for(const s of [-1,1])banner(c,s*w*.36,-93);
    if(id==='mill')wheel(c,40,-44,44,0);
  } else if(id==='garden'){
    masonry(c,-w/2,-32,w,32,8,slate,26);
    const rand=noise(65);
    for(let i=0;i<95;i++) {
      const x=(rand()-.5)*(w-18),y=rand()*32-61;
      oval(c,x,y,9,9,i%2?'#56813e':'#334f33');
      oval(c,x-2,y-4,4,4,i%4?'#ca4726':light);
    }
  } else if(id==='boat'){
    basin(c,-w*.5,-96,w,91,37);
    shape(c,[[-70,-47],[-38,-15],[47,-15],[71,-54]],oak);
    for(let k=0;k<4;k++)box(c,-51+k*4,-45+7*k,106-8*k,4,'#aa7242');
    box(c,-16,-124,6,78,oak);
    shape(c,[[-7,-122],[49,-54],[-7,-54]],'#f5cd94');
    shape(c,[[-20,-109],[-22,-54],[-54,-54]],'#b76741');
  } else if(id==='timber') {
    for(let k=0;k<4;k++){
      box(c,-54,-21-18*k,108,19,oak);
      box(c,-54,-19-18*k,104,10,'#99532b');
      oval(c,-48,-12-18*k,10,9,'#d5a467',oak);
    }
  } else {
    masonry(c,-w/2,-46,w,46,9,slate,49);
    if(id==='arsenal')battlements(c,-w/2,-53,w);
    c.save();c.translate(10,-75);c.rotate(id==='cannon'?-.64:.55);
    box(c,-53,-11,94,22,'#141920');box(c,-53,-9,94,9,'#617275');
    for(const x of [-55,-37,17,33]){
      box(c,x,-14,9,28,ash);box(c,x+1,-13,4,11,'#899083');
    }
    c.restore();wheel(c,12,-58,30,.3);
  }
}
function wallGround(c,room,layout) {
  c.save();
  const rnd=noise(329);
  box(c,0,0,room.worldW,room.worldH,vertical(c,0,room.worldH,'#5a5539','#968451'));
  c.translate(0,FOOT);
  for(let i=0;i<4700;i++){
    const x=rnd()*room.worldW,y=rnd()*room.worldH;
    box(c,x,y,8+rnd()*14,3+rnd()*6,i%2?'#bec56539':'#40273532');
    if(i%11===0)grass(c,x,y,8,48+i);
  }
  for(let j=0;j<55;j++) {
    const x=rnd()*room.worldW,y=rnd()*room.worldH;
    fade(c,x,y,240,j%2?'#4a1d1b3c':'#fde68f3c');
  }
  // Late-summer daisies along the carriage turns.
  for(const [x,y,w] of [[485,659,117],[1156,712,159],[1087,741,80],[110,916,41],[1458,756,83]]) {
    for(let j=0;j<40;j++) {
      const px=x+w*rnd(),py=y+29*rnd();
      oval(c,px,py,12,6,j%2?'#55623a':'#72783d');
      box(c,px,py-4,4,4,j%3?'#ffdd9c':'#d98447');
    }
  }
  masonry(c,0,-FOOT,1920,122+FOOT,16,flagstone,34);
  box(c,0,-FOOT,1920,126+FOOT,vertical(c,-FOOT,153,'#23192013','#20192887'));
  box(c,0,122,1920,92,vertical(c,122,92,'#1720299c','#17202900'));
  for(let x=6;x<1900;x+=118){
    for(let i=0;i<4;i++)arrowSlit(c,x+i*27,18);
    masonry(c,x,-24,31,148,11,slate,x);
    box(c,x,-24,8,148,'#ffe8b045');
    if(x%236===6)banner(c,x+15,42);
  }
  for(const b of layout.landmarks) {
    if(b.id==='wall'||b.id==='pass')continue;
    const left=b.x-b.w*.5,top=b.y-b.h*.5;
    shape(c,[[left,top],[left+91,top-66],[left+b.w+61,top-31],[left+b.w,b.y+b.h*.5],[left,b.y+b.h*.5]],'#201a205b');
    masonry(c,left-6,top-4,b.w+12,b.h+10,9,slate,b.x);
  }
  lanes(c,layout.paths,[[16,'#3c342e'],[12,'#b1a07e'],[1,'#584134'],[-4,'#b99f77']],(g,len,w,id,gap)=>{
    for(let x=0;x<len-12;x+=13) {
      for(let y=-w*.5+4;y<w*.5-10;y+=9) {
        const u=x+(y%2?0:5);
        if(!gap(u+6,y+4))continue;
        box(g,u,y,12,8,rnd()>.5?'#97592a3d':'#fff2cd48');
        box(g,u,y+8,13,1,'#31182333');
      }
    }
  });
  // Continuous tram rails run from the parapet and the artillery depot.
  c.lineJoin='round';
  for(const lane of layout.paths)if(lane.id==='patrol'||lane.id==='rail'){
    for(const [size,tint] of [[26,ash],[24,'#aaa79a'],[19,ash],[18,'#b1956f']])shape(c,lane.points,tint,size);
  }
  for(const [x,y,r] of [[820,760,72],[394,534,42],[1431,812,55]]) {
    oval(c,x,y,r,r*.75,'#ad8b61',ash,5);
    oval(c,x,y,r-7,(r-7)*.75,null,'#edc290',3);
    for(const a of [-1,1])for(let i=0;i<3;i++){
      const u=x+a*(.23*r),v=y+i*r*.16;
      shape(c,[[u-a*r*.19,v],[u+a*r*.32,v-.38*r],[u+a*r*.28,v-.24*r],[u-a*r*.19,v+.11*r]],'#614637');
    }
  }
  c.restore();
}
function wallAir(c,room,layout,t) {
  for(const b of layout.landmarks)if(['mill','granary','guard','market'].includes(b.id)){
    for(let i=0;i<9;i++){
      const p=(t*14+9*i)%81;
      oval(c,b.x+b.w*.25+8+p*.56,b.y+b.h*.5-(b.id==='granary'?151:174)-p,6+p*.16,6+p*.1,'#eee4c436');
    }
  }
  for(let i=0;i<36;i++) {
    const x=(i*187+t*23)%room.worldW,y=(i*359+t*11)%room.worldH;
    box(c,x,y,6,2,'#ffda8b99');
  }
}

function ridgeMotion(c,b,t) {
  if(b.id==='saddle'){
    const a=TAU*(.5+.5*(.5+.5*Math.sin(t*1.1)));
    sunburst(c,68*Math.cos(a),-110+70*Math.sin(a),12,light);
  }
  if(b.id!=='turbine')return;
  c.save();c.translate(0,-159);c.rotate(t*1.2);
  for(let i=0;i<5;i++){
    shape(c,[[0,-2],[-16,-47],[5,-67],[28,-39],[8,-13]],ink);
    shape(c,[[0,-10],[-13,-46],[6,-62],[24,-39]],'#f33c36');
    shape(c,[[3,-13],[4,-61],[24,-38]],'#ffac18');
    box(c,-9,-46,10,7,light);
    c.rotate(TAU/5);
  }
  oval(c,0,0,15,15,'#2087d9',ink,4);oval(c,-3,-4,7,7,moon);c.restore();
}
function valleyMotion(c,b,t) {
  if(b.id==='wheel'||b.id==='belfry')wheel(c,0,-68,46,(b.id==='wheel'?1:-1)*t*.36);
  if(b.id!=='falls')return;
  for(let j=-1;j<=1;j++){
    const x=54*j;
    for(let k=0;k<11;k++) {
      const px=x-15+29*k%31;
      box(c,px,-154+(73*k+t*80+7*j+109)%109,2,11,'#ebffffad');
      const p=(5*k+t*27)%24;
      box(c,x-24+5*k,-31-.16*p*(24-p),3,3,'#ecffffce');
    }
    fade(c,x,-35,31+3*Math.sin(j+t*4),'#e1fffca3');
  }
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
      const sheet=sheets.get(c),key=b.opened?'open':b.id;
      let tile=sheet.get(key);
      if(!tile) {
        tile=doc.createElement('canvas');
        tile.width=2*(Math.ceil(b.w/2)+65);tile.height=370;
        const g=tile.getContext('2d');
        g.translate(tile.width/2,338);draw(g,b);
        sheet.set(key,tile);
      }
      c.drawImage(tile,-tile.width/2,-338);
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
export default {
  'Sonic':{
    plan:ridgePlan,ground:ridgeGround,prop:painter(ridgePiece,['sky','pool','pond'],ridgeMotion),air:weather(ridgeAir),
    brief:'La crête de Green Hill dessine un grand virage autour d’une arche de terre rouge. Suivre la crête nord au-dessus des lagunes, plonger par la palmeraie, puis couper entre les deux mâts du col oriental ou longer la rive extérieure.',
    sprites:{
      saddle:'Arche des sept éclats. Coupe ronde à jour en terre orange et ocre, couronne de gazon citron, intérieur sombre, sept anneaux dorés posés dans la courbe.',
      twins:'Palmiers jumeaux. Deux troncs articulés de hauteurs différentes, palmes émeraude éclatées, fleur au pied sur une motte à damier.',
      turbine:'Hélice du col. Socle de roche en damier, mât rayé et cinq pales pliées vermillon et mandarine autour d’un moyeu bleu.',
      beacon:'Balise de la lagune. Écran émaillé bleu nuit à deux montants argent, chevrons blancs opposés et anneau solaire en relief.',
      'low-garden':'Parterre bas. Bande herbeuse sur tranche de terre carrée, fleurs solaires alternées sur deux hauteurs.',
      flowers:'Bouquet du virage. Deux corolles jaune vif à huit pétales, disques bruns éclairés à gauche, tiges en éventail sur un petit promontoire herbeux.',
      palm:'Bosquet du couchant. Large socle de latérite à damier, tronc gauche incliné portant des noix brunes, palmier droit plus court et fleur jaune au creux des deux.',
      sands:'Signal des sables. Petit panneau à cadre bleu électrique sur deux pieds de métal brossé, anneau doré entre deux chevrons blancs, étroite base de gazon.',
      'east-bluff':'Falaise fleurie. Haut escarpement à carreaux cuivrés, ombre brune au pied, rebord vert anis surmonté de trois fleurs dont celle du centre dépasse les autres.',
      dune:'Îlot de la dune. Palmier solitaire aux feuilles pointues tournées vers la droite, tronc segmenté à reflets miel sur un tertre rectangulaire bas.',
      'west-pier':'Pilier du ponant. Mince colonne de terre rouge coiffée de gazon, tronc courbé vers la gauche du passage, feuilles découpées de vert tendre à vert pin.',
      'east-pier':'Pilier du levant. Étroit ressaut ocre en damier, palme en surplomb à droite de la barrière, trois noix sous une couronne aux pointes citron.',
      pass:'Barrière de la palmeraie. Deux mâts cobalt et ivoire, feux rouges et traverse à chevrons clairs en position fermée, feux verts et passage vide à l’ouverture.'
    }
  },
  'Tomb Raider':{
    plan:valleyPlan,ground:valleyGround,prop:painter(valleyPiece,['mist','rapids','drain','pool'],valleyMotion),air:weather(valleyAir),
    brief:'Dans la vallée perdue, les terrasses se resserrent au-dessus de trois chutes. Des passerelles de bois rejoignent les roues de pierre et les escaliers taillés. La vanne du sud-ouest donne un raccourci vers le canal de fuite.',
    sprites:{
      falls:'Triple déversoir. Trois nappes turquoise séparées, rampe de pierre à losanges, piliers de basalte étagés et mousses, écume blanche sur bassin étroit.',
      wheel:'Roue du canal. Douze aubes de bois cerclées de cuivre, moyeu sombre, linteau à méandre sculpté et piliers couverts de lianes.',
      spring:'Source perchée. Stèle minérale haute et fissurée à couronne végétale, filet vert d’eau strié sortant du pied, vasque ovale sombre.',
      pillars:'Colonnes du coude. Trois monolithes de hauteurs croissantes sur une terrasse rompue, fougères basses et racines pendantes.',
      vines:'Mur aux racines. Muret ocre aux assises fendues, feuillage étalé et grappes de lianes jusqu’au pied.',
      belfry:'Beffroi du déversoir. Deux montants élancés et un linteau à grecques dominent une roue de bois cerclée de bronze. Des lianes descendent à gauche du moyeu.',
      basalt:'Gradins de basalte. Trois larges terrasses de pierre sombre en retrait, arêtes ocre clair, touffes de fougère et rideau de lianes au premier gradin.',
      ruin:'Ruines du sentier haut. Trois stèles rapprochées montant vers la droite, frises géométriques dorées, lianes sur le dernier linteau et feuilles au ras du socle.',
      shelf:'Corniche des rapides. Empilement compact de dalles à joints noirs, couronnements en saillie et fougères décalées vers la droite à chaque étage.',
      sluice:'Montant de la prise d’eau. Pilier bas à gauche de la vanne, fût gris brun, bande verticale claire et frise de pierre ocre débordant du chapiteau.',
      chamber:'Borne de la chambre. Stèle du côté droit de la vanne, niche sombre ornée d’un losange doré sous une corniche de pierre à trois degrés. Ajouter une fougère à droite du socle.',
      pass:'Vanne du canal. Poteaux de bois ligaturés, six planches et croisillons bruns sous verrou circulaire d’or. Traversée ouverte entre deux montants aux cabochons turquoise.'
    }
  },
  'Attack on Titan':{
    plan:wallPlan,ground:wallGround,prop:painter(wallPiece,['wall']),air:weather(wallAir),
    brief:'À Shiganshina le chemin de ronde court sous une courtine de pierre. Les venelles entre les façades à colombages débouchent sur un châtelet à tours jumelles, puis sur l’avenue d’évacuation. À l’est, passage sous herse ou détour par les quais.',
    sprites:{
      gatehouse:'Châtelet des chaînes. Deux tours de grès à toits pointus, grand arc à claveaux, herse noire, bannières bleu pétrole et chaînes latérales.',
      market:'Halle des évacués. Colombages en croix sur crépi miel, tuiles rouges, auvent rayé écru et rouille à festons arrondis.',
      mill:'Moulin intérieur. Logis de bois sombre à soubassement maçonné, haute cheminée, roue à douze rayons sur la façade droite.',
      patrol:'Tour de guet. Fût étroit en pierres de taille, meurtrières, bandes d’assise, flamme rouge et flèche de tuile effilée.',
      arsenal:'Batterie de la courtine. Canon en fonte à frettes et roues de chêne cerclées sur affût de pierre crénelé.',
      boat:'Bac des quais. Coque brune bordée de planches claires, deux voiles ocre asymétriques sur une darse ombrée.',
      keep:'Tour de la rive intérieure. Fût maçonné étroit à gauche de la herse, base de granit, étendard bleu pétrole et toit pointu éclairé sur son versant gauche.',
      watch:'Échauguette du quai. Tour jumelle sur la droite du passage, créneaux sous un toit de tuile rouge, fanion au vent et meurtrières au-dessus du soubassement. Accrocher une cloche de guet en laiton au balcon bas sur consoles.',
      guard:'Corps de garde. Bâtisse à pans de bois sur crépi blond et deux bannières à losanges encadrant la porte centrale, cheminée courte sur toit de tuiles.',
      timber:'Réserve de charpente. Quatre grumes horizontales superposées, tranches claires visibles à gauche, longues arêtes ambrées sur écorce brune.',
      granary:'Grenier des quais. Façade basse et étirée, croix de charpente régulières, fenêtres à meneaux et porte à lames sous une toiture de terre cuite.',
      garden:'Roseraie de la garnison. Long muret en pierres grises à joints creux, feuillage serré et reliefs de fleurs vermillon et crème en bordure des quais.',
      cannon:'Pièce du bastion. Tube de fonte sombre à quatre frettes incliné vers le haut à droite, roue à rayons bruns et jante claire sur une plateforme de pierre basse.',
      pass:'Herse du quai. Grille de fer à pointes, rivets bronze et deux glissières sombres. À l’ouverture les glissières restent seules avec les losanges cyan.'
    }
  }
};
