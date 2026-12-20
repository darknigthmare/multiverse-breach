// Two original places built for the City. The post route climbs behind
// the great hall. The ash trail skirts a foundry split by lava channels.
import { path, block, run, site } from './mosaicStreetPlans.js';
import { STREET_ROUTES } from './mosaicStreetRoutes.js';
import { MOSAIC_PERSON_FOOT_OFFSET as FOOT } from './mosaicCityRuntime.js';
import { drawBiomeGround } from './mosaicBiomeGround.js';

function mailCourt() {
  const stairs=[[180,245],[290,245],[404,131],[531,131],[662,262],[860,265],
    [991,265],[1108,148],[1274,148],[1391,265],[1550,265],[1640,175],[1740,245]];
  return {
    landmarks:[
      block('owlery','stacks',851,137,264,114),
      block('west-tower','stacks',263,410,178,183),
      block('quills','kiosk',551,407,125,183),
      block('hall','stacks',859,435,318,162),
      block('east-tower','stacks',1175,400,166,218),
      block('cloak','stacks',1357,443,58,144),
      block('pass','gate',1442,443,110,40),
      block('post','stacks',1541,443,80,144),
      block('garden','planter',241,653,149,136),
      block('glass','kiosk',1656,671,139,145),
      block('lake','plinth',596,916,235,96),
      block('boats','kiosk',1250,912,236,96),
      block('harbour','plinth',1700,931,176,98),
      block('rose','planter',258,918,150,129)
    ],
    paths:[
      path('night-mail',76,...stairs),
      path('cloister',92,[180,245],[100,325],[100,811],[1740,812],[1740,245]),
      path('lake-shore',67,[100,811],[100,1040],[1860,1040],[1860,812],[1740,812]),
      path('high-table',71,[100,565],[1442,565],[1524,647],[1524,812],[1524,1040]),
      path('parchment',58,[1442,265],[1442,565]),
      path('greenhouse',53,[1442,565],[1740,565]),
      path('bell-stair',56,[404,131],[420,286],[420,565],[420,812],[420,1040]),
      path('meridian',60,[662,262],[662,565],[774,677],[820,740],[820,1040]),
      path('telescope',52,[991,265],[1053,327],[1053,565],[949,669],[820,740]),
      path('clock-face',62,[820,565],[820,740]),
      path('owl-perch',49,[515,565],[515,710],[820,740],[1278,710],[1442,565]),
      path('landing',54,[1036,812],[1036,1040]),
      path('arcade',51,[1550,265],[1655,370],[1655,565]),
      path('keyhole',40,[1274,148],[1274,286],[1283,330],[1283,565])
    ],
    sites:[site('A',180,245,'Balcon des plumes','Feather balcony'),
      site('B',1740,1040,'Quai des barques','Boathouse pier')],
    flow:run(...STREET_ROUTES['Harry Potter'].slice(3),stairs[1],stairs[3],stairs[5],stairs[7],stairs[10])
  };
}

function ashCauseway() {
  const ridge=[[180,245],[298,245],[417,364],[608,364],[746,226],[963,226],
    [1055,318],[1201,318],[1346,173],[1425,173],[1537,285],[1700,285],[1740,245]];
  return {
    landmarks:[
      block('slag','plinth',488,175,134,119),
      block('pit','plinth',866,114,221,108),
      block('forge','stacks',1114,158,183,152),
      block('bastion','stacks',1581,117,127,136),
      block('spear','turbine',90,455,65,112),
      block('pass','gate',180,455,106,38),
      block('chain','turbine',274,455,73,112),
      block('watch','stacks',534,452,187,86),
      block('tower','stacks',880,441,232,166),
      block('smelter','stacks',1172,439,191,139),
      block('lava','plinth',1507,432,301,147),
      block('rampart','stacks',231,694,151,121),
      block('flue','turbine',1570,685,105,143),
      block('scar','plinth',609,911,283,88),
      block('bridgehead','stacks',1194,922,224,98),
      block('kiln','turbine',1673,926,130,131)
    ],
    paths:[
      path('ash',55,...ridge),
      path('choke',78,[180,245],[180,561],[685,561],[820,728],[1017,561],[1740,561],[1740,245]),
      path('anvil',56,[298,245],[368,315],[368,561],[368,742],[438,812]),
      path('razor',59,[746,226],[695,377],[695,561]),
      path('pincer',47,[963,226],[1037,300],[1037,561]),
      path('fissure',55,[1201,318],[1269,318],[1316,385],[1316,561],[1455,700],[1455,812]),
      path('grate',46,[685,561],[1017,561]),
      path('border',70,[180,561],[68,673],[68,872],[236,1040],[1740,1040],[1830,950],[1830,812],[1740,812],[1740,561]),
      path('embers',83,[128,812],[1740,812]),
      path('foot',63,[820,561],[820,1040]),
      path('burden',42,[368,742],[575,675],[820,728],[1027,728],[1111,812]),
      path('tribute',48,[438,812],[329,921],[329,1040]),
      path('hooks',47,[1455,812],[1455,965],[1405,1015],[1405,1040]),
      path('dross',58,[1017,561],[1017,1040]),
      path('coal',45,[128,812],[68,812])
    ],
    sites:[site('A',180,245,'Pont des chaînes','Chain bridge'),
      site('B',1740,1040,'Bouche du four','Kiln mouth')],
    flow:run(...STREET_ROUTES['The Lord of the Rings'].slice(3),ridge[2],ridge[4],ridge[6],ridge[8],ridge[10])
  };
}

const ink='#131725', gold='#e6ac58', warm='#fff29f', chalk='#e8cc9c', flame='#ff5825';
const cycle=2*Math.PI;
function rect(c,x,y,w,h,tint) {
  c.fillStyle=tint;
  c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));
}
function shape(c,points,tint,width=0) {
  c.beginPath();
  for(const [x,y] of points) c.lineTo(x,y);
  if(width) {
    c.strokeStyle=tint;
    c.lineWidth=width;
    c.stroke();
  } else {
    c.fillStyle=tint;
    c.fill();
  }
}
function oval(c,x,y,w,h,tint,border,size=2) {
  c.beginPath();c.ellipse(x,y,w,h,0,0,cycle);
  if(tint){ c.fillStyle=tint;c.fill(); }
  if(border){ c.strokeStyle=border;c.lineWidth=size;c.stroke(); }
}
function glow(c,x,y,r,tint) {
  const halo=c.createRadialGradient(x,y,0,x,y,r);
  halo.addColorStop(0,tint);
  halo.addColorStop(1,tint.slice(0,7)+'00');
  rect(c,x-r,y-r,2*r,2*r,halo);
}
function star(c,x,y,r,tint){
  shape(c,[[x,y-r],[x+2,y-2],[x+r,y],[x+2,y+2],[x,y+r],[x-2,y+2],[x-r,y],[x-2,y-2]],tint);
}

// Draw the actual unwalkable shorelines. The water and molten rock never
// cross a street. Individual boats, flames and quays sort with the actor.
function basin(c,b,lava) {
  const {w,h}=b;
  c.save();
  c.translate(b.x-w/2,b.y-h/2);
  const fill=c.createLinearGradient(0,0,0,h);
  fill.addColorStop(0,lava?'#792339':'#101d38');
  fill.addColorStop(.55,lava?'#ec4121':'#1f4965');
  fill.addColorStop(1,lava?'#ff8b20':'#38778c');
  rect(c,0,0,w,h,ink);
  rect(c,4,4,w-8,h-8,fill);
  for(let i=0;i<100;i++) {
    const x=5+i*79%(w-22),y=8+((i*71)%Math.floor(h-17));
    rect(c,x,y,2+i%13,2,lava?(i%3?'#671f2c88':'#ffd255'):(i%4?'#0c294d':'#93cbda'));
  }
  for(const sign of [-1,1]) {
    const y=sign>0 ? 0:h;
    for(let i=0;i<w-8;i+=13) {
      const t=sign*(6+(i*19)%12);
      shape(c,[[i,y],[i+6,y+t],[Math.min(w,i+16),y]],lava?'#3f2430':'#303748');
      rect(c,i+3,y+t,7,2,lava?'#fa6b2a':'#83cbd5');
    }
  }
  c.restore();
}

function schoolGround(c,d,layout) {
  drawBiomeGround(c,d,layout);
  c.save();c.translate(0,FOOT);
  for(const b of layout.landmarks) if(['lake','boats','harbour'].includes(b.id))basin(c,b,false);
  // Cut limestone, brass stair nosings and inset owl-feather marks.
  c.lineJoin=c.lineCap='round';
  for(const [rim,shade] of [[5,ink],[0,'#bb925d'],[-5,'#434459'],[-13,'#6d6870']]) {
    for(const p of layout.paths) if(!p.id.startsWith('outer-')) shape(c,p.points,shade,p.width+rim);
  }
  for(const {id,points,width} of layout.paths) if(!id.startsWith('outer-')) {
    for(let j=1;j<points.length;j++) {
      const [x,y]=points[j-1], dx=points[j][0]-x, dy=points[j][1]-y;
      const len=Math.hypot(dx,dy), stair=Math.abs(dy)>58 && y<570 && id!=='cloister';
      const span=width-15;
      c.save();c.translate(x,y);c.rotate(Math.atan2(dy,dx));
      for(let u=11;u<len-12;u+=stair?10:29) {
        rect(c,u,-span/2,stair?4:2,span,stair?'#303043':'#4c465a');
        rect(c,u+3,-span/2,stair?3:1,span,stair?'#be9969':'#b29684');
        if(!stair)rect(c,u,0,Math.min(29,len-u),2,'#443f57');
      }
      for(let u=43;u<len-15;u+=87) {
        shape(c,[[u-11,0],[u,-6],[u+11,0],[u,6]],ink);
        shape(c,[[u-6,0],[u,-3],[u+6,0],[u,3]],gold);
        for(const s of [-1,1]) rect(c,u-4,s*(width/2-5)-2,8,4,chalk);
      }
      c.restore();
    }
  }
  for(const [x,y,r] of [[820,740,137],[860,265,68],[515,710,51],[1442,565,52]]) {
    c.save();c.translate(x,y);c.scale(1,.66);
    oval(c,0,0,r,r,'#27354c',ink,9);
    for(const s of [1,.93,.8,.42])oval(c,0,0,r*s,r*s,null,gold,2);
    for(let i=0;i<32;i++) {
      rect(c,-1,-r*.93,3,7,chalk);
      if(i%4===0) {
        const reach=i%8 ? .63:.88;
        shape(c,[[0,-r*reach],[-r*.11,0],[0,r*.1]],'#d39a55');
        shape(c,[[0,-r*reach],[r*.11,0],[0,r*.1]],'#fbe5a0');
      }
      c.rotate(cycle/32);
    }
    oval(c,0,0,r*.12,r*.12,'#872d3e',gold,3);
    c.restore();
  }
  c.restore();
}

function ashGround(c,d,layout) {
  drawBiomeGround(c,d,layout);
  c.save();c.translate(0,FOOT);
  c.lineJoin='bevel';
  for(const b of layout.landmarks) if(b.kind==='plinth' && !b.id.startsWith('outer-')) {
    glow(c,b.x,b.y,b.w*.83,'#ff401d86');
    basin(c,b,true);
  }
  // The split paved causeway narrows to a two-wheeled haulage track.
  for(const {id,width,points} of layout.paths) if(!id.startsWith('outer-')) {
    shape(c,points,'#140f19',width+6);shape(c,points,'#51404a',width-4);
    shape(c,points,'#3b333c',width-11);
    for(let i=1;i<points.length;i++) {
      const [x,y]=points[i-1], dx=points[i][0]-x,dy=points[i][1]-y,length=Math.hypot(dx,dy);
      c.save(); c.translate(x,y);c.rotate(Math.atan2(dy,dx));
      for(let u=13;u<length-9;u+=27) {
        rect(c,u,-width/2+5,3,width-10,'#191821');
        rect(c,u-1,-width/2+5,1,width-10,'#816155');
      }
      for(const s of [-1,1]) {
        const bed=s*(width*.31);
        rect(c,0,bed-2,length,4,ink);rect(c,0,bed-1,length,2,'#9b6551');
        for(let u=30;u<length-11;u+=81) rect(c,u,bed-2,9,4,'#ff7c42');
      }
      c.restore();
    }
  }
  // Inlaid scour marks fan out from the entrance to the central foundry.
  for(const [x,y,r] of [[820,728,102],[575,675,51],[1475,310,47],[1455,812,50]]) {
    c.save();c.translate(x,y);c.scale(1,.71);
    for(let i=0;i<8;i++) {
      shape(c,[[-r*.42,-r],[r*.42,-r],[r*.5,0],[-r*.5,0]],'#241924');
      rect(c,-r*.38,-r,r*.76,4,'#ab432e');
      shape(c,[[-r*.17,-r*.8],[0,-r*.96],[r*.17,-r*.8],[0,-r*.84]],flame);
      c.rotate(Math.PI/4);
    }
    shape(c,[[0,-r*.74],[.36*r,0],[0,r*.74],[-.36*r,0],[0,-r*.74]],'#ba5235',6);
    c.restore();
  }
  c.restore();
}

function slit(c,x,y,w,h,lit) {
  const outline=[[x-w/2,y],[x-w/2,y-h*.74],[x,y-h],[x+w/2,y-h*.74],[x+w/2,y]];
  shape(c,outline,ink);shape(c,outline,'#c29d69',2);
  if(lit) {
    const base=y-4;
    shape(c,[[x-w*.28,base],[x-w*.28,y-h*.67],[x,y-h+5],[x+w*.28,y-h*.67],[x+w*.28,base]],lit);
    rect(c,x-1,y-h+6,2,h-6,ink);rect(c,x-w/2,y-h*.45,w,2,ink);
  }
}
function ribbon(c,x,y,tint){
  rect(c,x,y,2,36,ink);
  shape(c,[[x+2,y+2],[x+23,y+5],[x+38,y+2],[x+30,y+9],[x+38,y+17],[x+15,y+20],[x+2,y+15]],tint);
  rect(c,x+2,y+6,18,2,gold);star(c,x,y,4,warm);
}
function spire(c,x,y,r,height,banner) {
  c.save();c.translate(x,y);
  const g=c.createLinearGradient(-r,0,r,0);
  for(const [u,color] of [[0,'#554951'],[.12,'#d7b78a'],[.35,'#bda17c'],[.74,'#927661'],[1,'#42364a']]) g.addColorStop(u,color);
  rect(c,-r-3,-height,2*r+6,height+2,ink);
  rect(c,-r,-height,2*r,height,g);
  for(let v=-height+9;v<-5;v+=11) {
    rect(c,-r,v,2*r,1,'#62515b9e');
    for(let u=5-r+Math.abs(v%13);u<r;u+=19) rect(c,u,v-10,1,10,'#6552607d');
  }
  for(let i=0;i<2;i++) {
    const v=-height+13+i*height*.43;
    for(const s of [-1,0,1]) slit(c,s*r*.56,v+height*.31,Math.max(7,r*.35),height*.29,s===1&&!i?null:warm);
  }
  for(const v of [-height,-height*.5,-12]) {
    rect(c,-r-3,v,r*2+6,9,ink);rect(c,-r-3,v,2*r+6,6,'#86634e');
    rect(c,-r-3,v,2*r+6,2,chalk);
  }
  c.translate(0,-height);
  const peak=Math.round(r*2.15);
  for(let i=0;i<12;i++){
    const t=i/11, span=3+(r+4)*Math.pow(t,1.3), top=-peak+t*peak;
    rect(c,-span-2,top,2*span+4,Math.ceil(peak/11)+2,ink);
    rect(c,1-span,top,span,Math.ceil(peak/11),'#365475');
    rect(c,1,top,span-2,Math.ceil(peak/11),'#22324e');
    rect(c,1-span,top,span-1,2,'#799596');
  }
  rect(c,-1,-peak-12,3,16,gold);
  if(banner)ribbon(c,0,-peak-29,banner);
  else star(c,0,-peak-12,6,warm);
  c.restore();
}

function envelope(c,x,y) {
  rect(c,x-10,y-7,20,14,ink);
  rect(c,x-9,y-6,18,12,'#e7d09f');
  shape(c,[[x-9,y-6],[x,y+1],[x+9,y-6]],'#aa7144',2);
  rect(c,x-2,y-1,4,4,'#992d4b');
}
function rose(c,x,y,r) {
  c.save();c.translate(x,y);
  oval(c,0,0,r,r,ink,chalk,4);
  for(let i=0;i<10;i++) {
    oval(c,0,-r*.55,r*.106,r*.33,i%2?'#63b5c5':warm,gold,1);
    c.rotate(cycle/10);
  }
  oval(c,0,0,r*.22,r*.22,'#ac3859',warm,2);c.restore();
}
function masonry(c,w,h) {
  rect(c,-w/2,-h,w,h,'#987560');
  for(let y=-h;y<0;y+=12)for(let x=2-w/2;x<w/2-4;x+=22) {
    rect(c,x,y,Math.min(w/2-x-1,20),10,(x+y)%3?'#ac8c68':'#b89b78');
  }
  rect(c,-w/2,-10,w,10,'#483846');rect(c,-w/2,-10,w,2,chalk);
}
function schoolProp(c,b) {
  const r=b.w/2;
  if(b.id==='pass') {
    for(const s of [-1,1]) {
      rect(c,s*48-6,-63,12,65,ink);rect(c,s*48-5,-63,10,61,'#9b795b');
      oval(c,s*48,-64,8,8,b.opened?'#8cfff8':warm,ink);
    }
    if(!b.opened) {
      rect(c,-42,-59,84,54,'#413341');
      for(let x=-41;x<42;x+=9)rect(c,x,-57,6,49,'#775044');
      for(const y of [-54,-16])rect(c,-42,y,84,4,gold);
      envelope(c,0,-34);
    }
  } else if(b.id==='boats'||b.id==='lake'||b.id==='harbour') {
    for(const x of [-r*.64,r*.64]) {
      rect(c,x-5,-56,10,56,'#674139');rect(c,x-5,-56,10,5,'#cfa770');
    }
    for(let i=-1;i<=1;i++) {
      const x=i*r*.55,y=-33+i*7;
      shape(c,[[x-18,y],[x,y-42],[x+18,y],[x+13,y+20],[x-13,y+20]],'#482f2d');
      shape(c,[[x-13,y],[x,y-31],[x+13,y],[x+9,y+15],[x-9,y+15]],'#916348');
      rect(c,x-11,y,22,4,'#e5bf81');rect(c,x-2,y-21,4,8,warm);
    }
  } else if(b.id==='glass'){
    masonry(c,2*r,40);
    for(let x=4-r;x<r-14;x+=15) {
      rect(c,x,-83,14,56,'#36646a');rect(c,x+3,-82,8,51,'#8ebda3');
      shape(c,[[x,-83],[x+r*.34,-118],[x+14+r*.34,-118],[x+14,-83]],'#80b6ac');
      shape(c,[[x,-83],[x+r*.34,-118]],chalk,3);
      rect(c,x,-85,14,4,ink);
    }
  } else if(b.kind==='planter') {
    for(let i=-2;i<=2;i++) {
      const x=i*23,y=-41+(i%2)*11;
      oval(c,x,y,29,31,'#255149',ink);
      oval(c,x-4,y-8,20,20,'#527753');
      for(let j=0;j<5;j++) oval(c,x-15+j*7,y+Math.sin(j*i*5)*13,3,3,i%2?chalk:'#f8967e');
    }
    rect(c,-r,-18,r*2,16,'#7f6250');rect(c,-r,-18,r*2,4,chalk);
  } else if(b.id==='hall'||b.id==='owlery') {
    const h=b.id==='hall'?129:89;
    masonry(c,b.w,h);
    for(let i=0;i<8;i++) {
      const inset=i*6;
      rect(c,inset-r,-h-i*6,b.w-2*inset,6,'#293952');
      rect(c,inset-r,-h-i*6,b.w-2*inset,1,'#66768b');
    }
    shape(c,[[-66,-99],[0,-191],[66,-99]],'#a98869');
    shape(c,[[-67,-99],[0,-191],[67,-99]],ink,11);
    shape(c,[[-68,-104],[0,-195],[68,-104]],chalk,3);
    for(const s of [-1,1]) {
      for(let i=0;i<3;i++) slit(c,s*(48+17*i),-19,15,73,i%2?'#92dde5':warm);
      spire(c,s*(r-26),0,29,h+19,s<0?'#9b304b':'#276251');
    }
    rose(c,0,-120,31);
    slit(c,0,-12,71,79,'#704634');
    for(let i=0;i<5;i++) {
      rect(c,-32-4*i,-17+5*i,64+8*i,5,'#554450');
      rect(c,-32-4*i,-17+5*i,64+8*i,2,chalk);
    }
    for(const s of [-1,1]) {
      rect(c,s*30-3,-54,6,11,warm);
      glow(c,s*30,-51,31,'#ffb6349c');
    }
    if(b.id==='owlery') for(let i=-3;i<=3;i++)envelope(c,i*27,-27+(i%2)*6);
  } else if(b.id==='west-tower'||b.id==='east-tower') {
    spire(c,0,-12,44,126,b.id==='east-tower'?'#225578':'#b56533');
    for(const s of [-1,1])spire(c,s*(r-20),0,22,82);
    if(b.id==='west-tower') rose(c,0,-78,29);
    else for(let j=-1;j<=1;j++)envelope(c,j*21,-50+7*Math.abs(j));
  } else {
    spire(c,0,0,Math.min(42,r*.84),b.id==='quills'?94:74);
    if(b.id==='quills')for(let j=-1;j<=1;j++)envelope(c,j*25,-26-9*Math.abs(j));
  }
}

function tooth(c,x,y,r,h,hot) {
  shape(c,[[x-r,y],[x-r*.6,y-h*.61],[x+r*.19,y-h],[x+r*.84,y-h*.38],[x+r,y]],ink);
  shape(c,[[x-r+3,y],[x-r*.57,y-h*.58],[x+r*.19,y-h+5],[x,y-4]],'#55505a');
  shape(c,[[x+r*.19,y-h],[x+r*.7,y-h*.32],[x+r-3,y],[x,y-4]],'#26202a');
  shape(c,[[x-r*.63,y-h*.6],[x+r*.19,y-h],[x-r*.4,y-h*.52]],hot?'#fd713f':'#a3998d');
  if(hot)rect(c,x-2,y-h*.46,3,h*.37,'#ff4521');
}
function redGate(c,x,y,w,h,light) {
  shape(c,[[x-w,y],[x-w,y-h*.71],[x,y-h],[x+w,y-h*.71],[x+w,y]],ink);
  for(let i=-2;i<=2;i++) {
    const v=h*(.89-.11*Math.abs(i));
    rect(c,x+i*w*.33-w*.11,y-v,w*.22,v,'#a12424');
    if(light)rect(c,x+i*w*.33-w*.11,y-v*.75,w*.2,v*.75,i%2?gold:flame);
  }
  if(light)glow(c,x,y-10,w*1.6,'#ff4a1775');
}
function stronghold(c,r,h) {
  rect(c,-r,-h,2*r,h,'#241f2a');
  for(let i=0;i<7;i++) {
    const y=-h+(h/7)*i;
    rect(c,-r,y,2*r,h/7-2,i%2?'#413640':'#352c36');
    for(let j=0;j<9;j++)rect(c,-r+((j*35+i*17)%(2*r-4)),y,3,h/7-2,ink);
  }
  for(const s of [-1,1]) {
    shape(c,[[s*r,0],[s*(r-7),-h],[s*(r-31),-h],[s*(r-20),0]],'#171623');
    rect(c,s*(r-7),-h,3,h,'#6a4950');
  }
  for(let x=8-r;x<r;x+=17) {
    rect(c,x,-h-12,9,13,ink);
    rect(c,x,-h-12,2,13,'#845849');
  }
}
function shadowProp(c,b) {
  const r=b.w/2;
  if(b.id==='tower') {
    for(const side of [-1,1]) {
      tooth(c,side*76,-15,37,156,true);
      tooth(c,side*51,-33,20,161,false);
    }
    stronghold(c,67,103);
    c.save();c.translate(0,-95);
    stronghold(c,49,61);
    for(const s of [-1,1]) {
      shape(c,[[s*46,1],[s*56,-67],[s*88,-111],[s*57,-88],[s*51,-160],[s*24,-91],[s*15,-67],[0,-41]],ink);
      shape(c,[[s*41,-14],[s*45,-83],[s*51,-151],[s*27,-81]],'#6f4650');
      shape(c,[[s*26,-76],[s*50,-143],[s*35,-79]],flame);
    }
    glow(c,0,-82,83,'#ff4924da');
    // A suspended beacon of molten ore between the two iron prongs.
    shape(c,[[0,-118],[22,-85],[0,-59],[-22,-85]],'#991915');
    shape(c,[[0,-112],[17,-85],[0,-62],[-17,-85]],'#ff7b12');
    shape(c,[[0,-104],[9,-85],[0,-65],[-9,-85]],warm);
    c.restore();
    for(let i=-3;i<=3;i++)redGate(c,i*13,-90,5,39,true);
    for(const s of [-1,1]) {
      redGate(c,s*88,-19,12,60,true);
      tooth(c,s*55,0,20,110,true);
    }
    redGate(c,0,-7,31,76,true);
    for(let j=0;j<4;j++)rect(c,-32-4*j,-10+j*4,64+8*j,3,'#894044');
  } else if(b.id==='pass') {
    for(const side of [-1,1])tooth(c,side*46,3,12,84,!b.opened);
    if(!b.opened) {
      for(const side of [-1,1])for(let n=0;n<11;n++) {
        const x=side*(40-8*n),y=-51+4*n;
        oval(c,x,y,7,5,null,ink,6);oval(c,x,y,6,4,null,'#bf8365',2);
      }
      shape(c,[[0,-56],[17,-33],[0,-12],[-17,-33]],ink);
      star(c,0,-34,11,flame);
    }
  } else if(b.kind==='plinth') {
    for(let i=0;i<7;i++)tooth(c,(i-3)*r*.27,-3-i%2*4,r*.16,15+12*(i%3),i%2);
  } else if(b.kind==='turbine') {
    tooth(c,0,0,r,125,true);
    for(const s of [-1,1]) tooth(c,s*r*.63,0,r*.44,62,true);
    for(const y of [-36,-49])rect(c,-r*.59,y,r*1.18,5,ink);
    redGate(c,0,-7,r*.35,36,true);
  } else {
    const foundry=['forge','smelter'].includes(b.id);
    if(foundry) for(const n of [-1,0,1]) {
      const x=n*r*.58,h=129+27*Math.cos(n*4);
      rect(c,x-16,-h,32,h,ink);
      rect(c,x-13,-h,10,h,'#654443');rect(c,x-8,-h,4,h,flame);
      rect(c,x-21,-h,42,12,ink);rect(c,x-18,-h,36,4,flame);
      glow(c,x,-h,38,'#fc63107b');
    }
    const height=foundry?84:70;
    stronghold(c,r-6,height);
    for(let i=-1;i<=1;i++)redGate(c,i*r*.53,-8,r*.16,height*.74,foundry||!i);
    for(const s of [-1,1])tooth(c,s*(r-14),0,16,height+Math.min(40,r/3),true);
  }
}

const layers=new WeakMap();
function painter(draw) {
  return (ctx,district,b,time,{player,reducedMotion=false}={}) => {
    const {x,y,w,h,opened}=b;
    const floor=y+h/2;
    const key=opened?'open':b.id;
    let group=layers.get(ctx);
    if(!group || group.draw!==draw) {
      group={draw,images:new Map()};
      layers.set(ctx,group);
    }
    const mid=Math.ceil(w/2)+65;
    let sprite=group.images.get(key);
    if(!sprite && ctx.canvas?.ownerDocument) {
      const layer=ctx.canvas.ownerDocument.createElement('canvas');
      layer.width=2*mid; layer.height=345;
      const brush=layer.getContext('2d');
      if(brush) {
        brush.translate(mid,301);
        draw(brush,b);
        sprite=layer;
        group.images.set(key,layer);
      }
    }
    ctx.save();ctx.translate(x,floor+FOOT);
    if(player && player.y<floor && b.kind!=='plinth') {
      const top=['hall','owlery','tower','west-tower','east-tower'].includes(b.id)?260:165;
      const gap=Math.max(0,Math.abs(player.x-x)-w/2,floor-top-player.y);
      ctx.globalAlpha*=.35+.65*Math.min(1,gap/22);
    }
    if(!opened && b.kind!=='plinth')oval(ctx,4,-6,w*.55,13,'#0b132969');
    if(sprite)ctx.drawImage(sprite,-mid,-301);
    else draw(ctx,b);
    const t=reducedMotion?0:time;
    if(b.id==='tower') {
      glow(ctx,0,-179,48+6*Math.sin(3*t),'#ffbd387e');
      for(let i=0;i<8;i++) {
        const rise=(t*14+13*i)%56;
        rect(ctx,Math.sin(t+i*21)*14,-185-rise,2,3,'#faca56');
      }
    } else if(b.id==='pass' && opened) {
      for(const sign of [-1,1])glow(ctx,sign*46,-66,15+2*Math.cos(t*2),'#6bffe482');
    }
    ctx.restore();
  };
}

function mailAir(c,d,layout,time,{reducedMotion=false}={}) {
  const t=reducedMotion?0:time;
  c.save();c.translate(0,FOOT);
  for(let i=0;i<7;i++) {
    const x=385+(i*285+t*48)%1230;
    const y=275+46*Math.sin(x*.008+i)+4*Math.cos(3*t);
    c.save();c.translate(x,y);
    oval(c,0,20,10,3,'#131d304b');
    c.rotate(.28*Math.sin(i+3*t));envelope(c,0,0);c.restore();
  }
  for(const b of layout.landmarks) if(['lake','boats','harbour'].includes(b.id)) {
    for(let i=0;i<15;i++) {
      const x=b.x-b.w*.41+i*31%(b.w*.8);
      rect(c,x+3*Math.sin(t+i),b.y+i*29%(b.h-10)-b.h*.5+4,8+i%6,2,'#8dc6eb82');
    }
  }
  for(let i=0;i<76;i++) {
    const x=(i*373+t*11)%d.worldW,y=(i*109-(t*9)%d.worldH+d.worldH)%d.worldH;
    star(c,x,y,3+i%4,'#ffe7a4aa');
  }
  c.restore();
}
function ashAir(c,d,layout,time,{reducedMotion=false}={}) {
  const t=reducedMotion?0:time;
  c.save();c.translate(0,FOOT);
  for(const b of layout.landmarks) if(b.kind==='plinth' && !b.id.startsWith('outer-')){
    for(let i=0;i<19;i++) {
      const rise=(i*23+t*42)%103;
      const x=b.x-b.w*.45+(i*41)%(b.w*.9)+rise*.18;
      rect(c,x,b.y+28-rise,2+i%3,4,i%2?'#ff8b29':'#ffce61');
    }
  }
  for(let i=0;i<223;i++) {
    const x=(i*233+t*44)%d.worldW;
    const y=(i*283+t*17)%d.worldH;
    rect(c,x,y,i%3+3,2,i%5?'#b9a7a78a':'#fe8745c7');
  }
  c.restore();
}

export default {
  'Harry Potter': {
    plan:mailCourt, ground:schoolGround, prop:painter(schoolProp), air:mailAir,
    brief:'Monter depuis la rose des vents entre deux escaliers de pierre. La salle éclairée se dresse entre les tours du courrier et de la cloche. Derrière les toits, la galerie des hiboux domine les volées de marches en zigzag. À l’est, une serre vitrée longe le passage scellé. Au sud, réserver les reflets mobiles du lac Noir sous les pontons.',
    sprites:{
      hall:'Salle aux chandelles. Corps de pierre blonde, rosace à dix pétales ambre et bleu, porte ogivale bordée de lanternes, flèches d’ardoise et fanions en queue d’hirondelle.',
      owlery:'Galerie des hiboux. Longue aile basse en grès surmontée de poivrières, verrière en rosace et sept lettres cachetées alignées sur la corniche.',
      'west-tower':'Tour de la cloche. Haute tour ronde, maçonnerie à joints décalés, cadran en vitrail, deux tourelles basses et pennon ocre.',
      'east-tower':'Tour du courrier. Trois toits pointus bleu ardoise, deux rangs de baies à meneaux, pennon azur et enveloppes de parchemin scellées à la cire.',
      glass:'Serre du lac. Muret maçonné, grandes plaques de verre vert pâle, pans inclinés au nord et étroits montants de laiton.',
      boats:'Pontons des barques. Trois coques brunes tournées vers le nord, traverses de bouleau et petites lanternes. Séparer les reflets du lac.',
      pass:'Porte des messages. Battants de chêne à lattes et traverses dorées, enveloppe cachetée en guise de verrou. Les montants à globes turquoise restent en place à l’ouverture.'
    }
  },
  'The Lord of the Rings': {
    plan:ashCauseway, ground:ashGround, prop:painter(shadowProp), air:ashAir,
    brief:'Faire monter deux chaussées noires de part et d’autre de la tour de veille. Les aiguilles de basalte annoncent la fonderie à l’est. Au nord, le chemin des cendres longe les cuves puis se resserre entre les bastions. Les chaînes de l’ouest gardent le défilé. Dessiner les fissures en fusion uniquement dans les bassins infranchissables, puis superposer étincelles et cendres.',
    sprites:{
      tower:'Tour de veille. Deux enceintes noires en gradins, sept meurtrières rouges, portail de four et couronne à deux pointes autour d’un cristal de minerai incandescent.',
      forge:'Forge du haut défilé. Trois cheminées de fer cerclées à gueule rouge, rangée de créneaux, ouvertures incandescentes et deux éperons obliques.',
      bastion:'Bastion de la crête. Fortin noir à trois grilles dont seule celle du milieu rougeoie. Faire saillir les arêtes des contreforts de basalte.',
      flue:'Évent de scories. Longue lame de roche flanquée de deux éclats plus courts, langue de feu verticale, attaches de fer et soupirail grillagé.',
      bridgehead:'Tête de pont des forges. Rempart horizontal de pierres irrégulières entre deux tours effilées. Créneaux sombres et trois arcades étroites.',
      pass:'Défilé des chaînes. Deux crocs de pierre noire et deux chaînes croisées à maillons de cuivre rouillé. À l’ouverture les chaînes et le verrou incandescent disparaissent.'
    }
  }
};
