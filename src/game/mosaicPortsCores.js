import { path, block, run, site } from './mosaicStreetPlans.js';
import { STREET_ROUTES } from './mosaicStreetRoutes.js';
import { MOSAIC_PERSON_FOOT_OFFSET as FOOT } from './mosaicCityRuntime.js';
import { drawBiomeGround } from './mosaicBiomeGround.js';

const bay = 'Pirates of the Caribbean', isle = 'Secret of Monkey Island';

// A stepped customs yard below a half-moon battery. The chain across the
// eastern jetty can be bypassed along the seawall even at high tide.
function portRoyal() {
  const battery = [[180,245],[298,245],[401,142],[590,142],[728,235],[875,235],[947,163],
    [1146,163],[1240,257],[1372,257],[1479,150],[1645,150],[1740,245]];
  return {
    landmarks: [
      block('gunpowder','stacks',238,433,180,158),
      block('drill','kiosk',534,389,189,140),
      block('bastion','tower',844,437,268,140),
      block('turret','tower',1101,410,142,146),
      block('admiralty','kiosk',1432,395,192,132),
      block('reef','plinth',1220,394,64,100),
      block('grotto','plinth',102,144,99,86),
      block('palms','planter',784,126,133,91),
      block('fort','tower',1350,140,109,91),
      block('corvette','stacks',245,633,205,141),
      block('north-capstan','turbine',1535,614,90,90),
      block('pass','gate',1637,614,114,42),
      block('south-capstan','turbine',1740,614,92,90),
      block('sails','kiosk',1612,915,99,102),
      block('market','kiosk',1247,915,199,92),
      block('dockmaster','kiosk',582,912,220,95),
      block('crates','stacks',299,920,128,102)
    ],
    paths: [
      path('crescent',83,...battery),
      path('palm',70,[180,245],[76,349],[76,878],[238,1040],[1740,1040],[1740,812]),
      path('cannon',83,[298,245],[387,334],[387,812],[1740,812]),
      path('flagstones',61,[76,812],[387,812],[405,1040]),
      path('fortress',69,[728,235],[666,297],[666,545],[387,545]),
      path('chart',63,[875,235],[994,316],[994,566],[666,566],[666,545]),
      path('broadside',57,[1146,163],[1146,260],[1291,337],[1291,531],[1237,585],[994,585],[994,566]),
      path('promenade',75,[820,566],[820,1040]),
      path('ramp',60,[1291,531],[1479,531],[1637,470],[1637,249],[1740,245]),
      path('chain',78,[1637,470],[1637,740],[1565,812]),
      path('sea-wall',60,[1740,245],[1740,419],[1851,530],[1851,736],[1740,812]),
      path('quay',50,[1565,812],[1460,917],[1460,1040]),
      path('towpath',78,[387,688],[571,745],[820,745],[1160,745],[1320,666],[1393,531]),
      path('customs',57,[1237,585],[1320,666],[1320,812]),
      path('stairs',53,[571,745],[571,545]),
      path('elbow',49,[994,585],[994,745]),
      path('salt',56,[1100,812],[1100,1040])
    ],
    sites: [site('A',180,245,'Soute aux poudres','Powder room'),site('B',1740,812,'Quai des pilotes','Pilots’ wharf')],
    flow: run(...STREET_ROUTES[bay].slice(3),battery[1],battery[3],battery[5],battery[7],battery[10])
  };
}

// A crescent of uneven wooden piers. The long western arm forks in two
// around a pair of boathouses. A rowboat hangs beside the upper shortcut.
function moonQuay() {
  const planks = [[180,245],[282,143],[467,143],[558,234],[684,234],[778,140],[948,140],
    [1048,240],[1270,240],[1385,125],[1551,125],[1671,245],[1740,245]];
  return {
    landmarks: [
      block('tavern','kiosk',830,441,282,149),
      block('shipyard','kiosk',518,412,177,170),
      block('tower','tower',1132,422,146,169),
      block('tea','kiosk',1450,398,190,144),
      block('post','stacks',117,412,80,74),
      block('pass','gate',226,412,138,40),
      block('boat','stacks',342,412,94,83),
      block('islet','plinth',239,622,140,115),
      block('dinghy','plinth',933,284,86,67),
      block('shack','kiosk',1170,115,171,103),
      block('wreck','stacks',607,121,96,74),
      block('belfry','tower',1650,627,88,140),
      block('barrels','stacks',252,923,127,99),
      block('cloth','kiosk',637,906,193,109),
      block('casks','stacks',1119,920,112,86),
      block('pier','stacks',1362,918,183,83),
      block('palmetto','planter',1644,919,97,88)
    ],
    paths: [
      path('sailors',67,...planks),
      path('lanterns',75,[180,245],[226,291],[226,498],[377,576],[612,576],[735,631],[966,631],[1103,558],[1288,558],[1396,517],[1460,517],[1524,581],[1524,763],[1740,812]),
      path('masts',57,[180,245],[37,328],[37,561],[89,613],[89,911],[218,1040],[1740,1040],[1740,245]),
      path('hull',57,[37,561],[124,498],[226,498]),
      path('anchors',54,[226,291],[501,291],[558,234]),
      path('jetty',61,[684,234],[648,322],[648,545],[612,576]),
      path('grotto',64,[1048,240],[1009,292],[1009,511],[945,575],[735,575],[648,545]),
      path('glass',55,[1270,240],[1270,484],[1288,558]),
      path('fishmarket',56,[1671,245],[1608,308],[1608,475],[1524,581]),
      path('pilings',80,[89,802],[302,802],[377,727],[572,727],[657,782],[911,782],[979,748],[1354,748],[1457,812],[1524,763]),
      path('bridge',106,[820,575],[820,1040]),
      path('skiff',55,[377,576],[377,727],[405,812],[405,1040]),
      path('tide',57,[1103,558],[1103,689],[1035,748],[1035,1040]),
      path('bypass',57,[1288,558],[1354,624],[1354,748]),
      path('bell',56,[1457,812],[1524,879],[1524,1040]),
      path('locker',49,[1217,748],[1217,1040])
    ],
    sites: [site('A',1740,245,'Vigie des trois mâts','Three-mast lookout'), site('B',218,1040,'Anse des lanternes','Lantern cove')],
    flow: run(...STREET_ROUTES[isle].slice(3),planks[2],planks[4],planks[6],planks[8],planks[10])
  };
}

const TAU=Math.PI*2;
const ink='#181733', foam='#ffefb6', brass='#ffba55', timber='#733c37';
function box(c,x,y,w,h,tint) {
  c.fillStyle=tint;c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));
}
function shape(c,points,fill,edge=ink,weight=2) {
  c.beginPath();for(const [x,y] of points)c.lineTo(x,y);
  c.closePath();
  if(fill){c.fillStyle=fill;c.fill();}
  if(edge){c.lineWidth=weight;c.strokeStyle=edge;c.stroke();}
}
function line(c,points,tint,width=1) {
  c.beginPath();for(const [x,y] of points)c.lineTo(x,y);
  c.lineWidth=width;c.strokeStyle=tint;c.stroke();
}
function oval(c,x,y,r,s,fill,edge,width=2) {
  c.beginPath();c.ellipse(x,y,r,s,0,0,TAU);
  if(fill){c.fillStyle=fill;c.fill();}
  if(edge){c.lineWidth=width;c.strokeStyle=edge;c.stroke();}
}
function shine(c,x,y,r,tint) {
  const g=c.createRadialGradient(x,y,0,x,y,r);
  g.addColorStop(0,tint);g.addColorStop(1,'transparent');
  box(c,x-r,y-r,2*r,2*r,g);
}
function nail(c,x,y) {
  box(c,x-1,y-1,4,4,ink);box(c,x-1,y-1,2,2,brass);
}
function compass(c,x,y,r,night) {
  c.save();c.translate(x,y);c.scale(1,.66);
  oval(c,0,0,r+4,r+4,ink);
  for(const [t,tint] of [[r,night?'#486985':'#f3d09d'],[r-6,'#163d58'],[r-20,night?'#32254c':'#fad695']])oval(c,0,0,t,t,tint,brass);
  for(let i=0;i<48;i++){
    c.rotate(TAU/48);box(c,-1,8-r,2,i%3?4:9,foam);
  }
  for(let i=0;i<8;i++){
    c.rotate(TAU/8);
    const d=i%2?r-18:r*.55;
    shape(c,[[0,0],[-10,-19],[0,-d]],night?'#25afac':'#25516a',ink,1);
    shape(c,[[0,0],[10,-19],[0,-d]],night?'#69f0c2':'#cf6036',ink,1);
  }
  oval(c,0,0,13,13,ink,brass);oval(c,0,0,6,6,foam);c.restore();
}
function sea(c,w,h,night) {
  const g=c.createLinearGradient(0,-h,0,0);
  g.addColorStop(0,night?'#101734':'#154455');g.addColorStop(1,night?'#157386':'#36b4aa');
  box(c,0,-h,w,h,ink);box(c,3,-h+3,w-6,h-6,g);
  for(let i=0;i<w*1.1;i++) {
    const x=6+(i*29+Math.floor(i*.74))%(w-37);
    const y=5+(i*31+Math.floor(i*.42))%(h-11);
    box(c,x,-y,2+(i*113)%24,1+i%2,i%4?'#aafff245':'#3349697a');
    if(i%11===1)box(c,x+3,-y-2,9,1,foam);
  }
  for(let i=2;i<w-4;i+=5)box(c,i,-h+4+Math.sin(i*.32)*2,6,4,'#a4fff9a6');
}
function paths(c,layout,night) {
  const roads=layout.paths.filter(p=>!p.id.startsWith('outer-'));
  c.lineJoin='round'; c.lineCap='round';
  for(const [d,color] of [[11,ink],[6,night?'#5596bb':'#b77f54'],[2,ink],[0,night?'#615174':'#f6d29b'],[-9,night?'#463650':'#ddad7d']]) {
    for(const p of roads)line(c,p.points,color,p.width+d);
  }
  for(const {points,width} of roads)for(let i=1;i<points.length;i++){
    const [x,y]=points[i-1],[u,v]=points[i], len=Math.hypot(u-x,v-y);
    c.save();c.translate(x,y);c.rotate(Math.atan2(v-y,u-x));
    for(let n=0;n<len-7;n+=night?15:28) {
      const h=width/2-5;
      box(c,n,-h,2,h*2,night?'#1e1634a8':'#693d3269');
      box(c,n+2,-h,1,h*2,night?'#b8a7bd88':'#fff4cbaa');
      if(night) {
        box(c,n+5,Math.sin(n)*11-7,1,14,'#dc9f7d55');
        box(c,n+9,-21,2,23,'#20153561');
        for(const s of [-1,1])nail(c,n+6,s*(h-5));
      }else {
        box(c,n,n%3?h*.33:-h*.33,28,2,'#82593460');
        if(n%4===0)box(c,n+3,4,12,2,'#fff4cb99');
      }
    }
    c.restore();
  }
}
function ground(c,room,layout) {
  const night=room.universe===isle;
  drawBiomeGround(c,room,layout);
  c.save();c.translate(0,FOOT);
  const width=1885, height=1070;
  box(c,18,8,width,height,night?'#192039':'#a37561');
  // Shallow steps of the sunlit parade or warped boards of the moonlit quay.
  for(let y=10;y<height;y+=night?16:31) {
    for(let x=20;x<width;x+=night?116:49) {
      const n=(x*51+y*217)%83;
      const w=night?116:49,h=night?16:31;
      box(c,x,y,w-1,h-2,night?(n>40?'#2a2a4b':'#303354'):(n>40?'#d29e79':'#d7a47a'));
      box(c,x,y,w-2,1,night?'#64759a88':'#ffdfae85');
      box(c,x+2+n%(w-20),y+5,8+n%8,1,night?'#161c3590':'#75433554');
      if(night)box(c,x+5,y+7,2,2,'#ae94ac');
      else box(c,x+3,y+7+n%21,3,2,'#ffecb3a5');
    }
  }
  if(night)for(let i=0;i<34;i++)shine(c,50+i*859%1740,120+(i*157)%850,152,i%2?'#606be237':'#15609a79');
  paths(c,layout,night);
  for(const b of layout.landmarks) {
    if(b.id.startsWith('outer-')||b.id==='pass')continue;
    const {x,y,w,h}=b;
    c.save();c.translate(x-w/2,y+h/2);
    if(b.kind==='plinth'||['corvette','pier','boat'].includes(b.id))sea(c,w,h,night);
    else {
      shape(c,[[0,0],[w,0],[w+21,-27],[w+21,-h],[0,-h]],night?'#0c112d7f':'#743b4055',null);
      box(c,-4,-h-4,w+8,h+8,ink);box(c,-2,1-h,w+4,h,night?'#263456':'#ad7959');
      for(let dx=0;dx<w-20;dx+=25){
        box(c,dx,-8,24,10,night?'#3c4467':'#deb07b');
        box(c,dx,-7,22,2,night?'#6794c8':foam);
      }
    }
    if(night)for(let i=1;i<=5;i++){
      const origin=w*i/6;
      shine(c,origin,6,72,'#e775432c');
      for(let k=0;k<11;k++)box(c,origin+7*Math.cos(x+k*7+i),k*4,2+k%9,2,k%3?'#ffc57463':'#e6665688');
    }
    c.restore();
  }
  if(night) {
    for(const [x,y] of [[820,782],[648,322],[405,812],[1288,558]]) {
      for(const r of [45,38,33]) oval(c,x,y,r,r*.75,null,'#6ca3b8',1);
    }
    // A ship's wheel set flush in the wood. The handles point to the piers.
    c.save();c.translate(820,758);c.scale(1,.68);
    for(let i=0;i<10;i++) {
      c.rotate(TAU/10);box(c,-5,-80,10,56,ink);box(c,-3,-79,6,54,'#ec905c');
      oval(c,0,-79,6,6,brass,ink);
    }
    for(const r of [60,46])oval(c,0,0,r,r,null,ink,11);
    for(const r of [60,46])oval(c,0,0,r,r,null,brass,4);
    oval(c,0,0,21,21,ink,brass);oval(c,0,0,12,12,null,'#5fe9d1');
    c.restore();
  } else {
    for(const [x,y,r] of [[820,745,110],[387,545,48],[1291,531,46],[875,235,48]])compass(c,x,y,r,false);
    // Rope laid between mooring rings, clear of the main gangways.
    for(const [x,y,w] of [[451,846,241],[1116,848,235],[1298,497,172]]) {
      for(const [thick,col] of [[8,ink],[4,foam]])line(c,[[x,y],[x+w*.25,y+7],[x+w*.7,y+6],[x+w,y]],col,thick);
      for(const u of [x,x+w]) {
        oval(c,u,y,10,10,ink,'#375462');oval(c,u,y,5,5,null,brass);
      }
    }
  }
  c.restore();
}

function lamp(c,x,y) {
  shine(c,x,y,32,'#ff934698');
  line(c,[[x,y-24],[x,y-9]],ink,3);
  shape(c,[[x-9,y-7],[x,y-14],[x+9,y-7]],brass);
  box(c,x-7,y-7,14,18,ink);box(c,x-5,y-5,10,13,brass);
  box(c,x-2,y-4,5,9,foam);
}
function flag(c,x,y,height,col) {
  line(c,[[x,y],[x,y-height]],ink,5);
  line(c,[[x+1,y],[x+1,y-height]],brass,2);
  const a=y-height;
  shape(c,[[x,a+4],[x+17,a],[x+29,a+4],[x+51,a+1],[x+40,a+12],[x+52,a+20],[x+29,a+24],[x+17,a+19],[x,a+22]],col);
  line(c,[[x+1,a+8],[x+17,a+4],[x+29,a+8],[x+44,a+6]],foam,2);
  oval(c,x,a,4,4,brass,ink);
}
function windowPane(c,x,y,light,shutters=false) {
  if(shutters)for(const d of [-22,13]) {
    box(c,x+d,y-28,10,34,ink);box(c,x+d+1,y-27,8,31,'#308485');
    for(let i=0;i<5;i++)box(c,x+d+1,y-24+i*6,7,2,'#174258');
  }
  box(c,x-12,y-30,24,36,ink);
  for(const a of [-9,1]) for(const b of [-27,-11]) {
    box(c,x+a,y+b,8,13,light?'#f5893a':'#276987');
    box(c,x+a,y+b+1,7,9,light?foam:'#9ce3d3');
  }
  box(c,x-15,y+4,30,5,ink);box(c,x-13,y+4,26,2,light?brass:foam);
  if(light)shine(c,x,y-11,28,'#ffb45168');
}
function entrance(c,y,col) {
  for(const [w,color] of [[35,ink],[32,col],[25,ink],[21,timber]]){
    oval(c,0,y-45,w,w,color);box(c,-w,y-45,2*w,46,color);
  }
  for(let i=-16;i<=16;i+=8)box(c,i,y-55,2,54,ink);
  for(const i of [18,43]){box(c,-21,y-i,42,5,ink);nail(c,15,y-i);nail(c,-15,y-i);}
  oval(c,8,y-28,4,4,ink,brass);
  for(let i=0;i<3;i++){box(c,-31-i*4,y-8+i*4,62+i*8,6,ink);box(c,-29-i*4,y-8+i*4,58+i*8,3,col);}
}
function masonry(c,x,y,w,h) {
  box(c,x,y,w,h,ink);box(c,x+3,y+3,w-6,h-6,'#ac674a');
  for(let j=3;j<h-4;j+=10)for(let i=3-(j%4===3?0:12);i<w-3;i+=24) {
    const u=Math.max(i,3),width=Math.min(w-3,i+23)-u;
    if(width<1)continue;
    const sun=i<w*.74;
    box(c,x+u,y+j,width,Math.min(h-j-3,9),sun?((i+j)%3?'#edb573':'#f6c484'):'#c58055');
    box(c,x+u,y+j,width,2,sun?'#ffe5a0':'#daa162');
  }
}
function battery(c,b) {
  const w=Math.floor(b.w/2)-5,big=b.id==='bastion',h=big?149:b.id==='fort'?105:161;
  masonry(c,-w,-h,2*w,h);
  box(c,-w+2,-h,2*w-4,18,'#522b38a3');
  for(const y of [-h,-49,-10]) {
    box(c,-w-3,y-3,2*w+6,10,ink);box(c,-w,y,2*w,5,'#c38b65');box(c,-w,y,2*w,2,foam);
  }
  const cap=big?4:2;
  for(let i=-cap;i<=cap;i++){
    const x=i*(w-12)/cap;
    masonry(c,Math.round(x)-12,-h-19,24,23);
    box(c,x-13,-h-19,26,3,foam);
    if(i && (big || Math.abs(i)===1)){
      oval(c,x,-h+31,10,14,ink);
      oval(c,x-1,-h+36,7,7,'#405466','#a9b5b4');
      oval(c,x-1,-h+37,4,4,ink);
    }
  }
  if(big){
    for(const s of [-1,1]) {
      masonry(c,s*53-9,-117,18,111);
      windowPane(c,s*89,-60,false,true);
      flag(c,s*95,-h-15,44,'#117389');
      lamp(c,s*52,-54);
    }
    masonry(c,-40,-h-22,80,74);
    shape(c,[[-47,-h-20],[0,-h-53],[47,-h-20]],'#b54534');
    line(c,[[-37,-h-21],[0,-h-46],[37,-h-21]],brass,3);
    oval(c,0,-h+16,27,27,'#29506a',ink,4);
    for(let i=0;i<12;i++){
      const a=i*TAU/12;
      line(c,[[Math.sin(a)*16,-h+16+Math.cos(a)*16],[Math.sin(a)*24,-h+16+Math.cos(a)*24]],brass,3);
    }
    oval(c,0,-h+16,13,13,brass,foam);
    line(c,[[0,-h+16],[14,-h-1]],ink,3);
  } else flag(c,0,-h-10,52,'#d24939');
  entrance(c,-5,foam);
}
function storehouse(c,b) {
  const w=Math.floor(b.w/2)-6,h=b.id==='drill'?126:b.id==='admiralty'?107:78;
  const col=b.id==='market'?'#207e77':'#be4937';
  masonry(c,-w,-h,w*2,h);
  shape(c,[[-w-9,-h+18],[-w+18,-h-31],[w-18,-h-31],[w+9,-h+18]],col);
  for(let i=0;i<5;i++){
    const y=-h-26+i*9,d=w-17+i*5;
    box(c,-d,y,d*2,2,'#532f42');
    for(let x=-d+6;x<d-8;x+=13)box(c,x,y+2,3,7,'#ffdb986c');
  }
  if(h>80)for(const x of [-52,0,52])windowPane(c,x,-h+52,false,true);
  entrance(c,-4,foam);
  if(w>66)for(const s of [-1,1])windowPane(c,s*54,-19,false);
  for(let i=0;i<=4;i++) {
    const x=(i-2)*(w-8)/2;
    if(i!==2){box(c,x-6,-56,12,53,ink);box(c,x-4,-55,8,49,foam);}
  }
  for(let i=0;i<11;i++) {
    const dx=2*w/11,x=-w+i*dx;
    shape(c,[[x,-65],[x+dx,-65],[x+dx,-48],[x+dx*.5,-43],[x,-48]],i%2?foam:col,ink,1);
  }
}
function attic(c,x,y,w,h,col,lean) {
  c.save();c.translate(x,y);
  shape(c,[[-w,0],[-w+lean,-h*.7],[lean,-h],[w+lean,-h*.7],[w,0]],'#6b4358');
  for(let i=0;i<w*2;i+=10)line(c,[[i-w,0],[i+lean-w,-h*.7]],'#362344',2);
  for(const d of [-1,1]) {
    shape(c,[[lean,-h-12],[lean+d*(w+11),-h*.7],[lean+d*(w+10),-h*.7+11],[lean,-h+8]],col);
    line(c,[[lean,-h-10],[lean+d*(w+11),-h*.7]],'#a1d9fa',3);
    line(c,[[lean+d*(w-5),-h*.7],[d*(w-5),0]],ink,6);
  }
  windowPane(c,lean*.66,-h*.42,true);
  box(c,-w-4,-7,w*2+8,7,ink);
  box(c,-w-4,-7,w*2+8,2,'#8975b3');c.restore();
}
function crooked(c,b) {
  const w=Math.floor(b.w/2)-7,tap=b.id==='tavern',yard=b.id==='shipyard';
  const h=tap?124:yard?105:b.id==='tea'?80:66;
  const paint=tap?'#ad405d':yard?'#277e90':b.id==='shack'?'#8454a7':'#ce744b';
  if(tap||yard)for(const [x,a] of [[-w*.66,85],[w*.45,102]]){
    shape(c,[[x-13,-h],[x-8,-h-a],[x+14,-h-a],[x+18,-h]],'#534165');
    box(c,x-12,-h-a,30,8,ink);box(c,x-12,-h-a,30,3,'#9b95c1');
  }
  shape(c,[[-w+14,0],[-w,-h],[w,-h],[w-14,0]],'#653654',ink,5);
  for(let i=1;i<h;i+=9) {
    const u=w-16+i*13/h;
    box(c,-u,-i,2*u,2,'#301d37');box(c,-u,-i+2,u*2,2,'#914960');
  }
  if(tap){
    attic(c,-76,-85,53,97,paint,-9);
    attic(c,80,-77,46,99,paint,7);
    attic(c,-4,-99,61,126,'#84437b',-14);
  } else attic(c,0,-h+17,w,112,paint,yard?-14:12);
  for(const d of [-1,1]) {
    line(c,[[d*(w-16),-3],[d*(w-3),-h]],ink,8);
    windowPane(c,d*w*.66,-22,true);
    lamp(c,d*(w-15),-47);
  }
  entrance(c,-4,'#ba8268');
  shape(c,[[-w-10,-49],[-w+12,-76],[w-12,-76],[w+10,-49]],paint);
  line(c,[[-w-8,-47],[w+8,-47]],brass,3);
  for(let x=-w+19;x<w-8;x+=19)line(c,[[x,-73],[x-9,-49]],'#3217378f',3);
  if(tap){
    oval(c,0,-86,34,34,ink,brass,3);oval(c,0,-86,29,29,'#474067',foam);
    c.save();c.translate(-4,-86);c.rotate(-.25);
    oval(c,14,3,10,11,ink,brass,4);
    box(c,-13,-13,27,33,ink);box(c,-10,-11,21,28,brass);
    box(c,-8,-7,4,21,foam);box(c,5,-7,4,21,timber);
    for(const i of [-10,0,10])oval(c,i,-14+i%3,7,6,foam);
    c.restore();
  } else if(yard) {
    flag(c,-14,-190,39,paint);
    for(let x=-w+4;x<w;x+=23)nail(c,x,-60);
  }
}
function watch(c,b) {
  const high=b.id==='tower',w=high?53:33,h=high?171:130;
  shape(c,[[-w,0],[-w+18,-h],[w+9,-h],[w,0]],'#472d4f',ink,5);
  for(let i=8;i<h;i+=11)box(c,-w+1+i*.11,-i,w*2-4-i*.05,3,'#90525b');
  line(c,[[-w+6,-4],[-w+25,-h]],ink,8);
  shape(c,[[-w+5,-h-9],[w*.66,-h-76],[w+22,-h-9]],'#255578',ink,4);
  line(c,[[-w+5,-h-10],[w*.66,-h-76],[w*.4,-h-13]],'#9bc8e3',3);
  box(c,-w-1,-h-15,2*w+27,10,ink);
  for(let i=0;i<5;i++)box(c,-w+7+i*(w*2-1)/5,-h+1,w*.35,36,ink);
  if(high){
    oval(c,9,-h+39,43,43,ink,brass);
    oval(c,9,-h+39,38,38,foam,timber);
    for(let i=0;i<12;i++){
      const a=i*TAU/12;
      oval(c,9+Math.sin(a)*31,-h+39+Math.cos(a)*31,2,3,ink);
    }
    line(c,[[-7,-h+24],[9,-h+39],[17,-h+11]],ink,5);
    shine(c,9,-h+39,56,'#ffb15154');
    entrance(c,-6,'#a6989c');
  } else {
    shape(c,[[0,-h],[22,-h],[32,-h+28],[-10,-h+28]],brass);
    oval(c,11,-h+32,5,5,brass,ink);
    windowPane(c,2,-23,true);
  }
  for(const d of [-1,1])lamp(c,8+(w-8)*d,-h+69);
}
function vessel(c,b) {
  const large=b.id==='corvette',lifted=b.id==='boat',broken=b.id==='wreck';
  const w=Math.floor(b.w/2)-5;
  c.save();c.translate(0,lifted?-48:large?-34:-15);
  if(large||broken)for(const d of (large?[1,-1]:[0])) {
    const x=d*38,h=broken?79:d===1?184:151;
    if(large)flag(c,x,-34,h-37,'#e34734');
    line(c,[[x,-h+8],[x,-8]],ink,5);
    line(c,[[-w+10,-31],[x,-h+8],[w-13,-28]],ink,2);
    if(!broken)for(let i=0;i<2;i++) {
      const y=-h+33+i*49,k=27+i*8;
      shape(c,[[x-k,y],[x+k,y],[x+k-8,y+26],[x+k,y+44],[x-8,y+39],[x-k-7,y+44],[x-k,y+22]],foam);
      line(c,[[x-k-4,y],[x+k+3,y]],ink,4);
      for(let j=0;j<4;j++)line(c,[[x-k+9+j*12,y+4],[x-k+4+j*12,y+24],[x-k+9+j*12,y+36]],'#be904d',1);
    }
  }
  if(lifted)for(const d of [-1,1]) {
    line(c,[[d*(w-5),27],[d*(w-5),-92],[0,-92]],ink,9);
    line(c,[[d*20,-92],[d*20,-12]],brass,2);oval(c,d*20,-92,6,6,timber,brass);
  }
  if(broken)c.rotate(-.27);
  const a=large?37:16;
  shape(c,[[-w,-a-8],[0,-a*.72],[w,-a-12],[w-18,0],[-w+17,0]],timber,ink,4);
  line(c,[[-w+5,-a-3],[0,-a*.72+4],[w-4,-a-6]],brass,3);
  for(let i=16-w;i<w-9;i+=17)oval(c,i,-a*.36,4,4,ink,brass,1);
  if(large||lifted)lamp(c,w-9,-a-15);
  c.restore();
}
function rocks(c,b) {
  const w=b.w/2-7;
  for(let i=0;i<4;i++) {
    const x=(i-1.6)*w*.45,y=-9-i*5,h=13+((b.x*i)%37);
    shape(c,[[x-14,y],[x-12,y-h*.7],[x+2,y-h],[x+14,y-h*.56],[x+15,y]],'#474068');
    shape(c,[[x-12,y-h*.7],[x+2,y-h],[x-3,y-3],[x-12,y-2]],'#91829b',null);
    line(c,[[x-18,y],[x-1,y+2],[x+17,y-1]],'#9fe9df',2);
  }
}
function palm(c,b) {
  const night=b.id!=='palms';
  if(b.id==='islet')rocks(c,b);
  for(const d of b.id==='palmetto'?[1]:[-1,1]){
    c.save();c.translate(d*12,-21);c.scale(d,d===1?1:.73);
    for(const [w,col] of [[15,ink],[10,'#b06140']])line(c,[[0,0],[6,-36],[18,-74],[33,-109]],col,w);
    for(let i=0;i<8;i++)box(c,-3+Math.pow(i,1.58)*1.21,-i*14,11,3,ink);
    c.translate(33,-109);
    for(let i=0;i<8;i++){
      c.rotate(TAU/8);
      shape(c,[[0,0],[17,-13],[43,-9],[56,7],[37,-1],[35,-8],[31,-1],[14,-3]],night?'#198288':'#288556');
      line(c,[[1,-2],[18,-9],[41,-6]],night?'#5ad5c2':'#a2d258',2);
    }
    oval(c,0,1,6,6,timber,ink);c.restore();
  }
}
function cargo(c,b) {
  const crates=b.id==='crates'||b.id==='gunpowder';
  const n=Math.floor(b.w/40),rows=b.id==='gunpowder'?4:2;
  for(let j=0;j<rows;j++)for(let i=0;i<n-j;i++) {
    const x=38*(i-(n-j-1)/2),y=-10-j*37;
    if(crates){
      box(c,x-18,y-37,37,37,ink);box(c,x-16,y-34,32,31,timber);
      for(const d of [-1,1])line(c,[[x+d*14,y-4],[x-d*14,y-33]],'#ebac63',5);
    }else{
      box(c,x-17,y-36,34,36,ink);box(c,x-14,y-36,28,34,timber);
      oval(c,x,y-36,16,6,'#a77456',ink);
      for(const h of [-28,-9])box(c,x-17,y+h,34,4,'#c7986a');
      box(c,x-8,y-28,3,25,'#ffc4717f');
    }
  }
  if(!crates)lamp(c,29,-91);
}
function lock(c,b,night) {
  if(b.id!=='pass') {
    for(let y=-13;y>=-70;y-=9)oval(c,0,y,33,13,Math.abs(y)%2?timber:brass,ink);
    oval(c,0,-70,24,8,'#325473',ink);oval(c,0,-70,9,5,ink,brass);
    if(b.id==='south-capstan'){
      // The quay winch carries its removable winding bar and mooring ring.
      for(const [w,col] of [[11,ink],[7,timber],[2,foam]])
        line(c,[[-48,-83],[0,-96],[46,-109]],col,w);
      box(c,-8,-101,16,30,ink);box(c,-5,-101,10,28,'#325473');
      oval(c,0,-102,11,6,brass,ink);
      oval(c,18,-34,17,20,null,ink,8);
      oval(c,18,-34,17,20,null,brass,4);
      box(c,14,-61,8,12,ink);box(c,16,-61,4,11,foam);
    }
    return;
  }
  const w=b.w/2-4,color=b.opened?'#63ffe0':'#ff854c';
  for(const d of [-1,1]){
    box(c,d*w-7,-69,14,69,ink);box(c,d*w-4,-64,8,57,timber);
    oval(c,d*w,-67,9,9,color,ink);shine(c,d*w,-67,26,color+'77');
    for(let j=0;j<4;j++)box(c,d*w-8,-34+j*6,16,4,night?brass:foam);
  }
  if(!b.opened){
    for(let i=-6;i<=6;i++){
      const y=-31-i*i*.58;
      oval(c,i*w/6,y,8,5,null,ink,6);oval(c,i*w/6,y,8,5,null,night?brass:'#b1c9d4',2);
    }
    oval(c,0,-28,17,17,ink,color,4);box(c,-10,-31,20,6,color);
  }
}
function paint(c,b,night) {
  switch(b.id){
    case 'bastion':case 'turret':case 'fort':return battery(c,b);
    case 'drill':case 'admiralty':case 'sails':case 'market':case 'dockmaster':return storehouse(c,b);
    case 'tavern':case 'shipyard':case 'tea':case 'cloth':case 'shack':return crooked(c,b);
    case 'tower':case 'belfry':return watch(c,b);
    case 'pass':case 'north-capstan':case 'south-capstan':return lock(c,b,night);
    case 'palms':case 'palmetto':case 'islet':return palm(c,b);
    case 'post':
      box(c,-11,-117,22,108,ink);box(c,-7,-112,14,99,timber);
      box(c,-34,-107,68,9,ink);lamp(c,-28,-83);lamp(c,28,-83);return;
    case 'grotto':case 'reef':return rocks(c,b);
    case 'crates':case 'barrels':case 'casks':case 'gunpowder':return cargo(c,b);
    default:return vessel(c,b);
  }
}
const paintings=new WeakMap();
function prop(c,room,b,time,{player}={}) {
  const base=b.y+b.h/2,night=room.universe===isle;
  c.save();c.translate(b.x,base+FOOT);
  if(player && player.y<base && player.y>base-265 && Math.abs(player.x-b.x)<b.w/2+21)c.globalAlpha*=.38;
  const key=room.universe+'-'+b.id+(b.opened?'-open':'');
  let layers=paintings.get(c);
  if(!layers){layers=new Map();paintings.set(c,layers);}
  let layer=layers.get(key);
  const mid=Math.ceil(b.w/2)+55;
  if(!layer && c.canvas?.ownerDocument) {
    layer=c.canvas.ownerDocument.createElement('canvas');
    layer.width=2*mid;layer.height=316;
    const brush=layer.getContext('2d');
    brush.translate(mid,280);paint(brush,b,night);layers.set(key,layer);
  }
  if(layer)c.drawImage(layer,-mid,-280);
  else paint(c,b,night);
  c.restore();
}
function air(c,room,layout,time,{reducedMotion=false}={}) {
  const t=reducedMotion?0:time,night=room.universe===isle;
  c.save();c.translate(0,FOOT);
  for(let i=0;i<58;i++){
    const x=(127*i+t*(night?9:35))%1850,y=36+i*211%940+Math.sin(i+t)*10;
    if(night) {
      shine(c,x,y,8,'#ffb746ad');box(c,x,y,2,2,foam);
    }else if(i%9===1) {
      const v=-4-5*Math.sin(t*5+i);
      line(c,[[x-10,y+v],[x-3,y-4],[x,y],[x+4,y-4],[x+10,y+v]],'#fff9cd',3);
    }
  }
  c.restore();
}

export default {
  [bay]: {
    plan:portRoyal,ground,air,prop,
    brief:'Du débarcadère, suivre la rose des vents vers une batterie ocre à cadran solaire. La route en dents de scie dessert trois redans au nord. Entre la corvette et la poudrière, garder la trouée du chemin de ronde. Vers l’est, dissocier la jetée aux cabestans de la digue qui la contourne. Pierre dorée, volets de cuivre vert et tuiles rouille sous un ciel cru. Séparer les cris de mouettes et les éclats de mer du bâti.',
    sprites:{
      gunpowder:'Poudrière. Empilement en pyramide de quatre rangées de caisses carrées, contreventements de bois blond, joints calfatés dans l’ombre.',
      drill:'École de manœuvre. Toit de terre cuite à quatre pans, trois persiennes vertes en hauteur, galerie basse à stores rayés et piliers clairs.',
      bastion:'Batterie du midi. Façade large en pierre jaune sur neuf merlons, deux fanions turquoise, long alignement de gueules de canon. Fronton rouge au cadran d’or sur fond bleu juste au-dessus du grand portail cintré.',
      turret:'Tour de guet. Haute batterie à cinq merlons de calcaire, deux bouches de bronze et entrée voûtée. Pavillon de signalisation vermillon.',
      admiralty:'Logis de l’amirauté. Façade en assises régulières sous un toit rouge patiné. Persiennes de cuivre oxydé autour des fenêtres. Marches sous le portique.',
      reef:'Récif de la vigie. Aiguilles de schiste violet aux arêtes de craie. Filets d’écume obliques au ras de la pierre.',
      grotto:'Pointe nord. Quatre ressauts de roche bleue à hauteurs décalées, lumière à gauche et eau turquoise entre les arêtes.',
      palms:'Cour des palmes. Deux palmiers divergents. Frondes découpées émeraude, arêtes jaune citron, troncs gravés et courts.',
      fort:'Redoute du large. Batterie secondaire basse avec porte centrale, créneaux, deux canons rapprochés et oriflamme rouge.',
      corvette:'Corvette à deux mâts décalés. Voiles carrées à lés ivoire sur vergues noires, cordages triangulés et pavillons de corail. Or fin sur la lisse au-dessus des sabords.',
      'north-capstan':'Cabestan des pilotes. Cylindre bas de bois cerclé de bronze, roue bleutée largement évasée et gorge sombre.',
      pass:'Chaîne des douanes. Fermée, treize maillons d’acier creusent un arc sous deux feux orange. Ouverte, la chaîne est rentrée et les deux feux passent au turquoise.',
      'south-capstan':'Treuil de la digue. Tours de cordage d’ocre autour d’un axe à capot de fer bleu, barre d’enroulement oblique et anneau de bronze suspendu à droite.',
      sails:'Voilerie. Échoppe étroite sous des tuiles rouges, auvent bicolore et porte à ferrures entre deux petits piliers.',
      market:'Marché du quai sud. Long bâtiment bas coiffé d’un toit vert de gris, alternance de toile crème et de vert marin. Deux fenêtres encadrent la porte.',
      dockmaster:'Bureau du capitaine. Galerie de quatre colonnes sous auvent de toile rouge et blanche. Grande toiture de tuile et battants cloués.',
      crates:'Fret en attente. Deux niveaux de caisses blondes à cœur brun, lattes diagonales croisées et chants sombres.'
    }
  },
  [isle]: {
    plan:moonQuay,ground,air,prop,
    brief:'La grande roue incrustée dans le ponton conduit à trois pignons de travers. Placer le chantier naval à gauche et l’horloge éclairée à droite. Au nord, cinq angles de jetée découpent une ligne de fuite en dents de scie. Le passage de la chaloupe suspendue s’évite en longeant l’anse à l’ouest. Garder les planches indigo, les toits à crête de lune et les fenêtres de miel sur des calques distincts. Lucioles et reflets au sol indépendants.',
    sprites:{
      tavern:'Taverne de la houle. Trois pignons désaxés aux arêtes bleues, deux cheminées inégales et porte cintrée. Enseigne ronde à chope ambrée en bois peint, posé sur un auvent framboise. Fenêtres à meneaux et deux fanaux.',
      shipyard:'Chantier de marine. Haute façade gauche sous un toit vert d’eau penché, cheminées et pavillon au sommet du pignon. Têtes de clou sur la visière.',
      tower:'Horloge de la vigie. Flèche bleue décentrée et charpente pourpre. Énorme cadran de crème, douze marques et deux aiguilles noires. Deux lampes sur la coursive.',
      tea:'Comptoir aux épices. Pignon à bord bleu glacé incliné vers la droite. Auvent orange, croisillons dorés et madriers lilas.',
      post:'Potence de l’anse. Un pieu de bois goudronné, deux lanternes à chapeau de cuivre aux extrémités de la traverse.',
      pass:'Barrage du chantier. Fermé, les maillons de cuivre pendent autour d’un disque barré orange. Ouvert, seuls deux piliers aux cordes serrées et feux verts restent visibles.',
      boat:'Canot suspendu. Une coque de noyer hissée sur deux filins jaunes sous un portique à poulies cuivrées. Un petit fanal à la proue.',
      islet:'Îlot des mouillages. Deux palmiers à palmes turquoise sur une grappe de rochers violets bordés d’écume.',
      dinghy:'Youyou du mouillage haut. Petite coque d’acajou aux deux pointes relevées, avec liseré et clous dorés.',
      shack:'Cahute du nord. Charpente qui penche à droite, toit et auvent prune, trois lucarnes claires et lanternes basses.',
      wreck:'Épave à marée basse. Coque inclinée sur bâbord et mât sec pris dans les haubans. Laisser le gréement ajouré.',
      belfry:'Cloche des pilotes. Haute charpente asymétrique à toit d’ardoise. Cloche en cuivre et battant entre deux montants, fenêtre de veille en dessous.',
      barrels:'Réserve du couchant. Cinq fûts d’acajou empilés sur deux niveaux, renforts de cuivre et mèche jaune au sommet.',
      cloth:'Maison des étoffes. Pignon de bois très large, rideau d’ocre et trois baies éclairées. Accent de lune en liseré de rive.',
      casks:'Réserve de mélasse. Pyramide de trois petits tonneaux, reflets sur les douves, lampe à huile en partie haute.',
      pier:'Barge de livraison. Coque plate très étirée, longue lisse dorée et suite de hublots au niveau de la flottaison.',
      palmetto:'Palmier du débarcadère. Un seul tronc coudé, couronne en étoile de huit palmes bleutées aux pointes cassées.'
    }
  }
};
