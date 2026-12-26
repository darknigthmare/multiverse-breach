// Three public places in the City. Roads, walls and artwork are specific to
// each walk, including the two approaches to its closed relay.
import { path, block, run, site } from './mosaicStreetPlans.js';
import { STREET_ROUTES } from './mosaicStreetRoutes.js';
import { MOSAIC_PERSON_FOOT_OFFSET as FOOT } from './mosaicCityRuntime.js';

const MARKET='Cyberpunk', HILLS='Silent Hill f', ZONE='The Last of Us';

function marketPlan() {
  const catwalk=[[180,245],[340,245],[438,147],[657,147],[772,262],[1002,262],
    [1129,135],[1348,135],[1484,271],[1616,271],[1642,245],[1740,245]];
  return {
    landmarks:[
      block('food-hall','stacks',828,449,278,124),
      block('clinic','kiosk',528,405,171,192),
      block('hardware','kiosk',1170,427,174,155),
      block('reels','turbine',819,129,130,101),
      block('dish','stacks',248,435,178,188),
      block('ink','kiosk',1451,427,163,122),
      block('west-pier','turbine',1647,491,68,85),
      block('pass','gate',1740,491,110,43),
      block('east-pier','turbine',1833,491,68,85),
      block('server','turbine',207,663,93,106),
      block('bar','kiosk',1567,694,125,83),
      block('tent','kiosk',309,923,144,107),
      block('chips','kiosk',602,907,194,88),
      block('ramen','kiosk',1190,917,194,88),
      block('coils','turbine',1490,913,98,93)
    ],
    paths:[
      path('ad-deck',67,...catwalk),
      path('upper-ring',94,[384,655],[486,553],[1140,553],[1242,655]),
      path('lower-ring',80,[384,655],[384,752],[449,817],[1182,817],[1242,757],[1242,655]),
      path('stall-aisle',63,[384,725],[1242,725],[1329,812],[1740,812]),
      path('spine',73,[820,553],[820,1040]),
      path('iris',60,[340,245],[384,289],[384,655]),
      path('clinic-row',52,[657,147],[657,553]),
      path('secondhand',52,[1002,262],[1021,281],[1021,553]),
      path('alley',58,[1348,135],[1312,171],[1312,795],[1329,812]),
      path('lift',86,[1740,245],[1740,1040]),
      path('balcony',62,[1312,602],[1567,602],[1567,320],[1616,271]),
      path('koi',78,[1312,602],[1740,602]),
      path('freight',81,[180,245],[89,336],[89,949],[180,1040],[1740,1040]),
      path('deliveries',51,[89,579],[384,579]),
      path('barter',62,[89,819],[384,819],[384,752]),
      path('terminal-link',53,[449,817],[449,1040]),
      path('strand',63,[1329,812],[1380,863],[1380,1040])
    ],
    flow:run(...STREET_ROUTES[MARKET].slice(3),catwalk[1],catwalk[3],catwalk[5],catwalk[7],catwalk[9]),
    sites:[site('A',1740,245,'Balcon des enseignes','Sign balcony'),site('B',180,1040,'Quai des livraisons','Loading dock')]
  };
}

function hillsidePlan() {
  const steps=[[180,245],[295,245],[295,159],[457,159],[457,257],[652,257],[652,338],
    [851,338],[851,172],[1101,172],[1101,272],[1296,272],[1296,185],[1517,185],[1577,245],[1740,245]];
  return {
    landmarks:[
      block('clay','stacks',872,454,274,115),
      block('post','kiosk',556,403,132,165),
      block('eaves','stacks',1162,414,184,167),
      block('grove','planter',342,429,150,166),
      block('garden','planter',555,118,126,126),
      block('vines','planter',1363,372,72,172),
      block('bell','kiosk',1529,419,137,156),
      block('cedars','planter',1690,427,94,174),
      block('lantern','turbine',98,631,52,84),
      block('pass','gate',181,631,110,46),
      block('sill','turbine',265,631,50,84),
      block('pond','plinth',1631,722,152,183),
      block('shed','kiosk',306,907,125,104),
      block('lilies','planter',601,905,282,99),
      block('steps','planter',1211,908,240,94)
    ],
    paths:[
      path('stairs',54,...steps),
      path('reeds',56,[180,245],[181,362],[181,850],[181,1040]),
      path('lanterns',58,[181,549],[550,549],[611,610],[967,610],[1028,549],[1500,549],[1577,588],[1784,588]),
      path('stream',62,[1740,245],[1784,289],[1784,725],[1740,812],[1740,1040],[181,1040]),
      path('switchback',54,[457,257],[457,549],[369,607],[369,782],[438,828],[704,828],[820,756],[930,756],[998,824],[1459,824],[1545,864],[1740,864]),
      path('ashes',47,[652,338],[677,363],[677,610]),
      path('offertory',42,[1101,272],[1040,272],[1040,549]),
      path('seam',48,[1296,272],[1296,549],[1340,593],[1340,824]),
      path('stile',54,[181,777],[369,777]),
      path('yard',50,[369,690],[647,690],[694,756],[820,756]),
      path('descent',68,[820,610],[820,1040]),
      path('climb',46,[930,756],[1010,690],[1264,690],[1340,737]),
      path('basin',48,[1459,549],[1459,824],[1459,1040]),
      path('lane',42,[405,806],[405,1040])
    ],
    flow:run(...STREET_ROUTES[HILLS].slice(3),steps[2],steps[5],steps[7],steps[10],steps[13]),
    sites:[site('A',180,245,'Lisière des cèdres','Cedar grove'),site('B',1740,1040,'Sentier des étangs','Pond trail')]
  };
}

function quarantinePlan() {
  const alley=[[180,245],[252,245],[322,315],[493,315],[614,194],[777,194],[871,288],
    [1062,288],[1132,218],[1257,218],[1394,355],[1483,355],[1593,245],[1740,245]];
  return {
    landmarks:[
      block('brick','stacks',787,441,208,149),
      block('school','stacks',493,433,203,113),
      block('watch','turbine',1136,429,111,175),
      block('truck','plinth',1436,441,226,79),
      block('dorm','stacks',263,436,121,125),
      block('fire','stacks',487,157,113,140),
      block('board','kiosk',902,121,125,101),
      block('inspection','kiosk',1339,128,100,107),
      block('fence','turbine',925,443,55,137),
      block('pass','gate',1011,443,111,50),
      block('yard','plinth',1638,457,105,215),
      block('rations','kiosk',195,706,101,132),
      block('concrete','plinth',1600,695,159,64),
      block('barrels','kiosk',306,937,134,91),
      block('coach','plinth',617,908,241,99),
      block('ruin','stacks',1208,922,294,95)
    ],
    paths:[
      path('smugglers',55,...alley),
      path('checkpoints',103,[142,586],[637,586],[682,556],[1251,556],[1311,606],[1740,606]),
      path('watch',81,[1011,288],[1011,556],[1011,734]),
      path('curfew',91,[1740,245],[1740,1040],[148,1040],[148,883],[327,812],[1740,812]),
      path('levee',57,[180,245],[142,283],[142,586],[91,637],[91,859],[148,883]),
      path('duct',46,[614,194],[637,217],[637,586]),
      path('district-wall',60,[1257,218],[1257,561]),
      path('checkpoint-bypass',49,[322,315],[355,348],[355,586]),
      path('courtyard',73,[355,586],[355,734],[1355,734],[1355,606]),
      path('exchange',56,[355,734],[355,812]),
      path('arches',64,[820,556],[820,1040]),
      path('barracks',46,[637,586],[637,734]),
      path('park',65,[1355,734],[1429,812],[1429,1040]),
      path('bus-yard',60,[425,812],[425,1040])
    ],
    flow:run(...STREET_ROUTES[ZONE].slice(3),alley[2],alley[4],alley[6],alley[9],alley[11]),
    sites:[site('A',180,245,'Passage de la brique','Brick passage'),site('B',1740,1040,'Dépôt des cars','Coach depot')]
  };
}

const tau=Math.PI*2;
const red='#e23843',gold='#ffd77d',aqua='#3dffed',pink='#ff4289',cream='#ffedbd',ink='#0d1325';
const round=Math.round;
function box(c,x,y,w,h,tint) {
  c.fillStyle=tint;
  c.fillRect(round(x),round(y),round(w),round(h));
}
function shape(c,tint,points,width=0) {
  c.beginPath();
  for(const [x,y] of points)c.lineTo(round(x),round(y));
  if(width){c.strokeStyle=tint;c.lineWidth=width;c.stroke();}
  else{c.closePath();c.fillStyle=tint;c.fill();}
}
function oval(c,x,y,w,h,tint,width=0) {
  c.beginPath();c.ellipse(x,y,w,h,0,0,tau);
  if(width){c.strokeStyle=tint;c.lineWidth=width;c.stroke();}
  else{c.fillStyle=tint;c.fill();}
}
function glow(c,x,y,r,tint) {
  const g=c.createRadialGradient(x,y,0,x,y,r);
  g.addColorStop(0,tint);g.addColorStop(1,tint.slice(0,7)+'00');
  box(c,x-r,y-r,2*r,2*r,g);
}
function random(seed) {
  let n=seed;
  return ()=>((n=(Math.imul(n,1664525)+1013904223)>>>0)/4294967296);
}
function curve(c,x,y,u,v,sag,tint,width) {
  const points=[];
  for(let i=0;i<=18;i++) {
    const f=i/18;
    points.push([x+(u-x)*f,y+(v-y)*f+f*(1-f)*sag*4]);
  }
  shape(c,tint,points,width);
}
function stripe(c,x,y,w,h,light,shade,step=12) {
  box(c,x,y,w,h,shade);
  for(let i=0;i<w-step;i+=step)
    shape(c,light,[[x+i,y+h],[x+i+step*.4,y],[x+i+step*.86,y],[x+i+step*.44,y+h]]);
}
function cracks(c,x,y,r,rand,tint) {
  for(let k=0;k<3;k++){
    const a=rand()*tau;
    let u=x,v=y;
    const points=[[x,y]];
    for(let i=0;i<5;i++){
      const b=a+rand()*1.35-.675;
      u+=Math.cos(b)*r/5;v+=Math.sin(b)*r/5;
      points.push([u,v]);
    }
    shape(c,tint,points,1+k*.6);
  }
}

// Veins of tightly furled flowers radiate from the dampest cracks.
function lily(c,x,y,h,salt) {
  const dir=salt%2===1?-1:1, tx=x+dir*6, ty=y-h;
  shape(c,'#472e2c',[[x,y],[x-3*dir,y-6],[tx,ty]],3);
  shape(c,'#ac3230',[[x+2,y],[tx,ty]],1.5);
  for(let j=0;j<7;j++){
    const angle=j*tau/7;
    const u=tx+9*Math.sin(angle), v=ty+Math.cos(angle)*6;
    shape(c,'#74182a',[[tx,ty],[u,v-4],[u+2,v+2],[tx+2,ty+3]]);
    shape(c,j%2?'#f33839':'#d11933',[[tx,ty],[u,v],[u+2,v-5]],2.5);
    shape(c,'#ee5350',[[u,v],[u*1.5-tx*.5,v-8]],1);
    box(c,u*1.5-tx*.5,v-10,2,2,'#fec28a');
  }
  box(c,tx-1,ty-2,3,3,'#f87951');
}
function overgrowth(c,x,y,w,h,salt,flowers=false) {
  const rand=random(salt);
  for(let i=0;i<w*h/45;i++) {
    const a=rand()*tau,t=Math.sqrt(rand()),u=x+Math.sin(a)*t*w/2,v=y+Math.cos(a)*t*h/2;
    const color=(flowers?['#44272c','#6d202d','#af2e38','#eb4241']:['#243f35','#3e583d','#506f48','#7e8d4a'])[i%4];
    box(c,u-3,v-3,3+rand()*9,3+rand()*5,color);
    if(i%4===0)box(c,u+1,v-4,4,2,flowers?'#ff8b79':'#afba65');
    if(flowers && i%18===0)lily(c,u,v,8+14*rand(),i);
  }
}

function paved(c,room,rand,market,hills) {
  const {worldW:w,worldH:h}=room;
  const under=market?'#131731':hills?'#655b55':'#56564e';
  box(c,0,0,w,h,under);
  if(market) {
    for(let y=0;y<h;y+=74)for(let x=0;x<w;x+=105) {
      box(c,x+2,y+2,102,71,rand()<.3?'#1a2243':'#21263f');
      box(c,x+3,y+3,100,2,'#414765');
      box(c,x+4,y+3,2,68,'#404963');
      for(const v of [10,64])for(const u of [10,95])box(c,x+u-2,y+v-2,4,4,ink);
      if(rand()<.18)for(let i=0;i<7;i++)box(c,x+34+i*6,y+19,4,39,ink);
    }
  } else {
    for(let y=0;y<h;y+=44)for(let x=0;x<w;x+=70) {
      const col=hills?['#7c7568','#746b60','#6c6860']:['#474c48','#50554e','#5b5e54'];
      const u=x+y/44%2*35;
      box(c,u+1,y+1,69,43,col[Math.floor(rand()*3)]);
      box(c,u+2,y+1,67,2,'#ebe2ba30');
      if(rand()<.22)cracks(c,u+35,y+25,20,rand,'#22231c63');
    }
    for(let i=0;i<85;i++) {
      const x=rand()*w,y=rand()*h;
      glow(c,x,y,80+rand()*170,i%3?'#2d4326a0':'#36332d88');
      overgrowth(c,x,y,48+rand()*142,26+rand()*69,i,hills&&i%3===0);
    }
  }
}

function drawRoads(c,layout,market,hills) {
  c.lineCap='round';c.lineJoin='round';
  const layers=market?[[13,ink],[8,'#465672'],[4,'#212235'],[0,'#2b3853'],[-11,'#232a44']]
    :hills?[[10,'#4e4b46'],[5,'#928573'],[0,'#716960'],[-9,'#a39c8b']]
      :[[16,'#282e2a'],[11,'#8e907f'],[6,'#454841'],[0,'#383d3b']];
  for(const [d,color] of layers) for(const {points,width} of layout.paths)
    shape(c,color,points,width+d);
  const links=[];
  for(const {points,width,id} of layout.paths)for(let k=1;k<points.length;k++) {
    const [x,y]=points[k-1], [u,v]=points[k],l=Math.hypot(u-x,v-y);
    if(l>0)links.push({x,y,dx:(u-x)/l,dy:(v-y)/l,width,id,l});
  }
  for(const link of links) {
    const {x,y,dx,dy,width,id,l}=link,hw=width/2;
    const junction=(u,v)=>{
      const px=x+dx*u-dy*v,py=y+dy*u+dx*v;
      return links.some(p=>{
        if(link===p)return false;
        const a=px-p.x,b=py-p.y,t=Math.max(0,Math.min(p.l,a*p.dx+b*p.dy));
        return (a-t*p.dx)**2+(b-t*p.dy)**2<(p.width/2+4)**2;
      });
    };
    c.save();c.translate(x,y);c.rotate(Math.atan2(dy,dx));
    if(hills) {
      const climb=['stairs','descent','lane','offertory','reeds','ashes','seam'].includes(id)&&Math.abs(dy)>.6;
      for(let u=5;u<l;u+=climb?10:29) {
        if(junction(u,0))continue;
        box(c,u,-hw+4,climb?4:2,width-8,climb?'#605754':'#807569');
        box(c,u+2,-hw+5,2,width-10,climb?'#e7d8ba':'#c6bda8');
        if(!climb && u+27<l)box(c,u,Math.sin(u)*hw*.23,29,1,'#655f52');
      }
    } else {
      for(const side of [-1,1]) {
        const col=side<0?'#fa3d95':'#53ecfb';
        const edge=(hw-6)*side;
        for(let u=9;u<l-12;u+=20) {
          if(junction(u,edge))continue;
          box(c,u-6,edge-2,17,3,market?ink:'#d9b469aa');
          if(market) {
            box(c,u-6,edge-1,16,2,col);
            box(c,u-5,edge-2,8,1,'#ffecff');
          }
        }
      }
      if(width>=70)for(let u=24;u<l-18;u+=52) {
        if(junction(u,0))continue;
        if(market) {
          for(const d of [0,6])shape(c,'#718aba',[[u+d,-6],[u+6+d,0],[u+d,6]],2);
        } else box(c,u-7,-1,25,3,'#efdeaa88');
      }
    }
    c.restore();
  }
}

function crosswalk(c,x,y,w,h) {
  for(let i=0;i<w;i+=16)box(c,x+i,y,8,h,'#ebe4c870');
}
function marketSquare(c,layout) {
  for(const [x,y,r] of [[820,738,181],[340,245,65],[1312,602,55],[1740,812,55]]) {
    c.save();c.translate(x,y);c.scale(1,.51);
    for(const [f,col] of [[1,'#1c1029'],[.97,'#5f285c'],[.93,'#281d3a'],[.76,'#120e26'],[.72,'#3f5670'],[.69,'#27324d']])
      oval(c,0,0,f*r,f*r,col);
    for(const [f,col] of [[.98,pink],[.91,'#ce2a8e'],[.72,aqua],[.53,'#378196']])oval(c,0,0,f*r,f*r,col,2);
    for(let i=0;i<48;i++){
      c.rotate(tau/48);
      box(c,-2,-r*.88,4,r*.11,i%4?'#6d779a':aqua);
      if(i%6===0)shape(c,'#ac3b6b',[[-8,-r*.44],[8,-r*.44],[0,-r*.6]]);
    }
    c.restore();
  }
  const rand=random(651);
  for(const b of layout.landmarks) {
    if(b.id==='pass')continue;
    const color=['food-hall','ink','bar','ramen'].includes(b.id)?pink:aqua;
    const y=b.y+b.h*.5;
    for(let n=0;n<3;n++) {
      const x=b.x+(n-1)*b.w*.34;
      c.save();c.translate(x,y+24);c.scale(.65,1.35);
      glow(c,0,4,88,color+'65');
      for(let i=1;i<17;i++)box(c,-rand()*25,i*3,rand()*47,1+rand()*3,color+'44');
      c.restore();
    }
  }
}
function villageRoad(c) {
  for(const [x,y,w,h] of [[487,621,144,76],[715,812,96,39],[1026,780,113,60],[1140,574,120,31],
    [1382,587,75,47],[823,273,58,27],[307,555,65,41],[718,466,83,63],[1225,839,97,62],[1097,945,85,39]]) {
    overgrowth(c,x,y,w,h,x,true);
  }
  // The drainage channel passes under three narrow footbridges.
  box(c,966,838,61,305,'#433d3a');box(c,973,838,47,305,'#3e5b57');
  for(let v=847;v<1140;v+=7)box(c,976+Math.sin(v*.12)*6,v,9+v%21,1,'#86a69a');
  for(const y of [839,964,1040]){
    for(let x=953;x<1034;x+=9) {
      box(c,x,y-19,9,38,'#352623');box(c,x,y-18,8,34,'#987454');
      box(c,x+1,y-17,2,31,'#dfba87');
    }
    for(const side of [-1,1])box(c,947,y-2+side*19,94,5,'#642f28');
  }
}
function asphalt(c,rand) {
  crosswalk(c,730,533,165,49);
  crosswalk(c,842,778,148,65);
  crosswalk(c,1323,577,143,45);
  for(let i=0;i<32;i++) {
    const x=185+rand()*1560, y=543+rand()*300;
    if(i%3===0)cracks(c,x,y,22+rand()*34,rand,'#161c1dc0');
    else {
      oval(c,x,y,27+rand()*42,3+rand()*7,'#162124a3');
      box(c,x-27,y,38,2,'#bfd9d644');
    }
  }
  for(const y of [582,806]) {
    for(let i=0;i<150;i++){
      const x=300+i*9;
      box(c,x,y-4+rand()*3,rand()*10,2,'#131a22a0');
      box(c,x,y+14+rand()*2,rand()*10,2,'#131a22a0');
    }
  }
}
function ground(c,room,layout) {
  const market=room.universe===MARKET, hills=room.universe===HILLS;
  const rand=random(market?209:hills?71:114);
  c.save();
  paved(c,room,rand,market,hills);
  c.translate(0,FOOT);
  drawRoads(c,layout,market,hills);
  for(const b of layout.landmarks)if(b.id!=='pass') {
    glow(c,b.x,b.y+b.h/3,Math.max(b.w*.86,75),market?'#0c0a23cb':'#1f2622be');
    if(!market)overgrowth(c,b.x,b.y+b.h/2,b.w+28,28,b.x,hills&&b.y>350);
  }
  if(market)marketSquare(c,layout);
  else if(hills)villageRoad(c);
  else asphalt(c,rand);
  for(let i=0;i<17000;i++) {
    const color=rand()<.55?'#06071636':'#e6ddc926';
    box(c,rand()*room.worldW,rand()*room.worldH-FOOT,rand()*5+1,rand()*2+1,color);
  }
  c.restore();
}

// Signs are part of the shops. Simple eight-pixel motifs keep the symbols
// legible when the market is seen from the lower lanes.
function board(c,x,y,w,h,tint,mark) {
  box(c,x-4,y-4,w+8,h+8,ink);box(c,x-1,y-1,w+2,h+2,tint);
  box(c,x+2,y+2,w-4,h-4,'#1b142e');
  glow(c,x+w/2,y+h/2,Math.max(w,h)*.82,tint+'5a');
  const u=x+w/2,v=y+h/2;
  if(mark===0) {
    box(c,u-4,v-15,8,30,tint);box(c,u-15,v-4,30,8,tint);
    box(c,u-2,v-12,3,24,cream);box(c,u-11,v-2,22,3,cream);
  } else if(mark===1) {
    shape(c,tint,[[u-18,v],[u+18,v],[u+10,v+10],[u-10,v+10]]);
    for(let i=-1;i<=1;i++)shape(c,cream,[[u+8*i,v-3],[u+8*i+2,v-9],[u+8*i,v-13]],2);
    box(c,u-8,v+13,16,2,cream);
  } else if(mark===2) {
    for(let i=-1;i<=1;i++)shape(c,tint,[[u-12+8*i,v+10],[u-3+8*i,v-10],[u+4+8*i,v-10],[u-5+8*i,v+10]]);
  } else {
    oval(c,u,v,13,13,tint,3);
    oval(c,u,v,7,7,cream,2);
    for(let i=-14;i<=14;i+=7)box(c,u+i-1,v-1,2,3,aqua);
  }
}
function koi(c,x,y) {
  c.save();
  c.translate(x,y);
  c.rotate(-.08);
  glow(c,0,0,120,'#ff227390');
  shape(c,'#ee3570',[[-40,0],[-86,-25],[-75,-3],[-87,19],[-52,11]]);
  shape(c,pink,[[-19,-19],[14,-41],[7,-14],[17,17],[-31,27]]);
  shape(c,'#ff8250',[[-65,-4],[-22,-19],[13,-24],[50,-18],[71,-5],[70,6],[42,21],[14,21],[-34,10]]);
  shape(c,cream,[[-59,-4],[-21,-18],[13,-21],[34,-17],[13,-8],[-18,4]]);
  shape(c,'#c32450',[[18,-20],[33,-15],[43,15],[17,19],[-1,8]]);
  shape(c,'#ffbd91',[[0,3],[-12,13],[-34,34],[7,22],[22,7]]);
  oval(c,48,-3,8,8,ink);oval(c,49,-4,4,4,aqua);
  curve(c,63,8,92,0,16,gold,2);
  curve(c,63,8,81,28,8,cream,2);
  for(let n=-20;n<22;n+=4)box(c,-47+Math.abs(n)*.8,n,101-Math.abs(n)*1.5,1,'#461f5e72');
  c.restore();
}
function lantern(c,x,y,tint) {
  box(c,x-1,y-19,2,23,ink);oval(c,x,y,8,12,tint);
  box(c,x-5,y-7,2,13,cream);
  for(let v=-6;v<=6;v+=4)box(c,x-8,y+v,16,2,'#68274087');
  for(const s of [-1,1])box(c,x-6,y+s*10,12,4,ink);
  box(c,x-2,y+14,4,5,tint);
  glow(c,x,y,32,tint+'77');
}
function tower(c,r,h,tint,seed) {
  const rand=random(seed);
  box(c,-r,-h,2*r,h,ink);
  box(c,-r+4,-h+5,2*r-8,h-12,'#293556');
  for(let y=-h+17;y<-22;y+=16) {
    box(c,-r+6,y,2*r-12,13,'#131933');
    for(let x=-r+10;x<r-17;x+=13) {
      box(c,x,y+2,9,6,rand()<.42?tint:rand()<.63?'#614671':'#364071');
      box(c,x,y+8,9,1,'#8197bf');
    }
  }
  for(const x of [-r+1,r-12]) {
    box(c,x,-h,11,h-1,ink);
    box(c,x+3,-h,3,h-10,tint);
  }
  box(c,-r,-h,2*r,3,tint);box(c,-r,-h+6,2*r,2,'#9089a9');
  for(let u=0;u<3;u++) {
    const x=(u-1)*r*.59;
    box(c,x-12,-h-11-u*7,24,11+u*7,ink);
    box(c,x-10,-h-8-u*7,20,6+u*7,'#3f5471');
    box(c,x-8,-h-23-u*9,2,24,ink);
    box(c,x-9,-h-25-u*9,4,3,pink);
  }
}
function shop(c,b) {
  const r=b.w/2,id=b.id;
  const hall=id==='food-hall',clinic=id==='clinic',hardware=id==='hardware';
  const hot=hall||id==='ink'||id==='ramen'||id==='bar';
  const light=hot?pink:aqua,cold=hot?aqua:gold;
  const tall=hall||clinic||hardware;
  if(id==='dish'||id==='reels') {
    tower(c,r*.8,id==='dish'?175:86,aqua,b.x);
    c.save();c.translate(0,-38);c.rotate(-.25);
    for(const [f,col] of [[1,ink],[.93,pink],[.86,'#272c4d'],[.76,'#524769'],[.45,ink],[.37,aqua]])
      oval(c,0,0,r*f,r*.48*f,col);
    box(c,-3,-r*.78,6,r,ink);oval(c,0,-r*.78,5,5,gold);c.restore();
    return;
  }
  if(b.kind==='turbine') {
    if(id==='east-pier'){
      // The short aerials belong to the eastern receiver. The three
      // horizontal bars remain legible across the whole relay.
      box(c,-28,-111,56,104,ink);
      for(const x of [-17,16]){
        box(c,x-4,-126,8,22,'#345979');box(c,x-2,-132,4,26,ink);
        oval(c,x,-132,6,6,pink);oval(c,x,-133,3,3,cream);
      }
      for(let y=-104;y<-78;y+=10)for(let x=-21;x<=15;x+=12){
        box(c,x,y,8,6,'#468fc0');box(c,x,y,5,3,'#9ee8ff');
      }
      box(c,-31,-77,62,54,'#2e4473');box(c,-26,-72,52,44,ink);
      for(let i=0;i<3;i++){
        box(c,-19,-65+12*i,38-i*7,7,pink);
        box(c,-19,-65+12*i,38-i*7,2,cream);
      }
      box(c,-29,-24,58,8,aqua);
    }else{
      tower(c,r*.73,86,cold,b.x);
      board(c,-19,-70,38,43,light,2);
    }
    stripe(c,-r,-13,b.w,8,gold,ink);
    return;
  }
  const h=hall?203:tall?147:id==='ink'?121:86;
  c.save();c.translate(0,-4);tower(c,r-6,h,light,b.x);c.restore();
  if(hall) {
    for(const s of [-1,1]) {
      box(c,s*99-12,-h-23,24,132,ink);
      box(c,s*99-6,-h-15,12,109,pink);
      for(let v=0;v<8;v++)box(c,s*99-13,-h+v*12,26,4,'#394065');
    }
    oval(c,0,-139,71,63,pink,5);
    oval(c,0,-139,64,56,cream,2);
    koi(c,0,-133);
    for(const s of [-1,1]) {
      curve(c,s*(r+6),-h-36,s*12,-h-10,15,ink,3);
      curve(c,s*(r+6),-h-28,s*10,-h-7,19,'#7c5795',2);
    }
  } else if(tall||id==='ink') {
    const mark=clinic?0:hardware?2:3;
    board(c,-r*.57,-h+14,r*1.14,41,light,mark);
    for(const side of [-1,1]) {
      box(c,side*r*.73-3,-h+17,6,h-85,cold);
      box(c,side*r*.73-1,-h+17,2,h-85,cream);
    }
  }
  // Folded plastic canopy above a deep recess, with shutters behind it.
  box(c,-r,-77,r*2,73,ink);box(c,-r+5,-67,2*r-10,55,'#252341');
  const n=Math.floor(b.w/56),unit=(b.w-10)/n;
  for(let i=0;i<n;i++) {
    const x=-r+5+unit*i;
    box(c,x+4,-50,unit-8,33,'#17192b');
    box(c,x+6,-47,unit-12,2,cold);
    for(let v=0;v<4;v++) {
      box(c,x+7,-42+v*6,unit-14,4,clinic?'#144259':'#6c3643');
      if(!hall && b.y>608)continue;
      box(c,x+9+v*4,-40+v*5,7+v*2,2,v%2?light:gold);
    }
    box(c,x+1,-53,4,47,light);
    if(i%2===0)lantern(c,x+unit*.83,-36,hot?'#ff814f':aqua);
  }
  const sections=2*n+2;
  for(let i=0;i<sections;i++) {
    const x=-r+i*b.w/sections,w=b.w/sections;
    shape(c,i%2?hot?'#a92153':'#166887':hot?'#ec435c':'#27adbf',
      [[x,-80],[x+w,-80],[x+w+5,-56],[x+5,-56]]);
    box(c,x+4,-56,w+1,7,i%2?'#592754':'#4a3761');
    box(c,x+5,-56,w,3,cold);
  }
  box(c,-r-4,-83,b.w+8,4,light);
  box(c,-r+5,-17,b.w-10,17,ink);box(c,-r+6,-16,b.w-12,4,cold);
  for(let x=-r+14;x<r-18;x+=17) {
    box(c,x,-25,9,10,'#736a8d');box(c,x+2,-25,5,3,light);
    box(c,x,-8,12,3,'#454c66');
  }
  if(hall||!tall)board(c,-25,-93,50,39,light,hot?1:3);
  if(tall) {
    const sign=clinic?-r+2:r-26;
    box(c,sign-6,-127,35,81,ink);
    box(c,sign-2,-123,27,73,light);
    for(let j=0;j<4;j++) {
      box(c,sign+4,-115+j*15,16,2,ink);
      box(c,sign+10,-119+j*15,3,13,ink);
      box(c,sign+4+j,-111+j*15,14-j,2,ink);
    }
  }
  glow(c,0,-22,r*.77,light+'47');
}
function lift(c,opened) {
  for(const s of [-1,1]) {
    box(c,47*s-5,-65,11,65,ink);
    box(c,47*s-2,-57,5,50,opened?aqua:pink);
    oval(c,47*s,-65,5,5,cream);
  }
  if(!opened) {
    box(c,-43,-56,86,50,'#2c124a');
    for(let y=-54;y<-7;y+=5)box(c,-43,y,86,2,pink);
    board(c,-20,-50,40,37,pink,2);
    stripe(c,-44,-10,88,9,gold,ink);glow(c,0,-30,63,'#ff236764');
  }
}

// Ebisugaoka. Rows of glazed tiles follow the rise of each roof corner.
function roof(c,r,y,h) {
  function edge(f) {return y-Math.pow(Math.abs(f),5)*9;}
  const slate='#192329';
  for(let i=0;i<2*r;i+=4) {
    const f=i/r-1;
    box(c,i-r,edge(f),5,7,slate);
  }
  for(let i=0;i<2*r;i+=9) {
    const f=i/r-1,x=i-r,u=x*.71;
    const v=edge(f);
    shape(c,slate,[[u,y-h],[u+8,y-h],[x+10,v],[x,v]]);
    for(let j=0;j<4;j++) {
      const t=j/4,a=u+(x-u)*t,b=y-h+(v-y+h)*t;
      box(c,a,b,6+t*3,(v-y+h)/4-1,j%2?'#435258':'#516065');
      box(c,a,b,3,2,'#90a29b');
    }
    oval(c,x+3,v,4,4,'#657578');
    box(c,x+2,v-1,3,3,slate);
  }
  box(c,-r*.76,y-h-5,1.52*r,7,slate);
  box(c,-r*.76,y-h-5,1.52*r,2,'#94a092');
}
function stone(c,r,h) {
  box(c,-r,-h,2*r,h,'#353734');
  for(let j=0;j<h-9;j+=12)for(let i=j%24?-r+3:-r+10;i<r-14;i+=27) {
    box(c,i,-h+j+1,25,11,i%2?'#6c6858':'#585549');
    box(c,i,-h+j+1,24,2,'#928f7d');
    box(c,i,-h+j+2,4,8,'#454e43');
  }
  box(c,-r-3,-h-4,2*r+6,5,'#ada28a');
}
function wood(c,r,base,h) {
  box(c,-r,base-h,r*2,h,'#2f2023');
  for(let i=-r+7;i<=r-26;i+=27) {
    box(c,i,base-h+5,23,h-13,i%3?'#a16a49':'#6f3933');
    box(c,i,base-h+8,23,h*.55,i%4?'#ddac79':'#60443b');
    for(let j=3;j<=20;j+=5)box(c,i+j,base-h+6,2,h-13,'#683332');
    box(c,i,base-h*.62,23,3,'#49302a');
    box(c,i-5,base-h+2,2,h-4,'#855442');
  }
  box(c,-r,base-h,r*2,9,'#301e24a4');
  box(c,-r,base-4,r*2,2,'#905146');
}
function bath(c,b) {
  const r=b.w/2-5,tall=b.id!=='shed',main=b.id==='clay';
  if(tall) {
    const p=r*.81;
    const h=main?160:147;
    wood(c,p,-99,h-99);
    for(let i=-p;i<=p;i+=7)box(c,i,-124,3,25,'#281f24');
    box(c,-p,-124,p*2,3,'#ae7757');
    roof(c,p+17,-h,36);
  }
  stone(c,r,19);
  wood(c,r,-15,66);
  box(c,-21,-68,42,63,'#201e22');
  for(let i=0;i<3;i++){
    box(c,i*14-21,-68,13,35+(i%2)*3,main?'#95212e':'#254a51');
    box(c,i*14-20,-66,2,31,main?'#cd483a':'#476a68');
  }
  if(main){
    oval(c,0,-49,12,10,cream,2);
    for(let i=-1;i<=1;i++)curve(c,i*5-1,-44,i*5+2,-54,2,cream,1.7);
  } else if(b.id==='post'){
    // Small cream envelope on the indigo cloth, spindle box at street level.
    box(c,-10,-54,20,13,cream);
    shape(c,ink,[[-10,-54],[0,-46],[10,-54]],2);
    box(c,-55,-28,6,25,'#232325');box(c,-61,-39,18,24,'#ae3027');
    box(c,-63,-41,22,6,'#eb4536');box(c,-59,-33,14,3,ink);
    box(c,-58,-26,11,6,cream);
  } else if(tall){
    for(let i=0;i<5;i++){
      const x=-14+i*7,y=-54+(i%2)*5;
      shape(c,'#e3bf6f',[[x,y],[x+3,y+8],[x,y+13],[x-3,y+8]]);
    }
    curve(c,-61,-116,70,-124,15,'#312529',2);
    for(let i=0;i<4;i++){
      const x=i*27-48,y=i%3?-105:-114;
      box(c,x,y,17,18,i%2?'#5c5969':'#d7c4a0');
      box(c,x+3,y,4,18,i%2?'#8f8290':'#efe9c7');
    }
  } else {
    box(c,-20,-64,40,60,'#583b33');
    for(let x=-19;x<=16;x+=7)box(c,x,-63,3,60,'#88604a');
    shape(c,'#413335',[[-24,-53],[21,-16]],8);
    shape(c,'#b27b57',[[-22,-15],[22,-51]],6);
  }
  for(let j=0;j<3;j++)box(c,-24-j*4,-12+j*4,48+j*8,4,j%2?'#77624f':'#b09d89');
  for(const s of [-1,1]){
    lantern(c,s*37,-57,main?'#fc6236':'#ffb470');
    overgrowth(c,s*(r-5),-11,39,35,r+s,true);
  }
  roof(c,r+9,-78,29);
  if(main){
    wood(c,44,-106,35);roof(c,55,-136,14);
    box(c,-27,-133,54,23,'#713125');box(c,-25,-130,50,18,'#2f2220');
    for(let i=-1;i<=1;i++){
      const x=i*15;
      shape(c,gold,[[x,-127],[x+6,-121],[x,-115],[x-6,-121],[x,-127]],2);
    }
    glow(c,0,-91,92,'#ffb1482d');
  }
  if(b.id==='post'||b.id==='eaves'){
    const x=r-3;
    box(c,x,-217,8,207,'#302c28');
    for(const dy of [-201,-177]){
      box(c,x-17,dy,41,5,'#392b28');
      for(const i of [-14,3,19]){
        box(c,x+i,dy-8,5,8,'#738e89');
        curve(c,x+i,dy-6,-r-39,dy+5,i+32,'#252629',2);
      }
    }
    stripe(c,x,-58,9,21,'#eaa840','#30221e',7);
  }
}
function village(c,b) {
  const r=b.w/2;
  if(b.id==='pass') {
    for(const s of [-1,1]){
      box(c,s*47-6,-84,12,84,'#5a2a27');
      box(c,s*47-4,-77,4,69,'#b55837');
      box(c,s*47-10,-88,20,7,'#27272c');
      box(c,s*47-10,-10,20,10,'#706e66');
    }
    if(!b.opened) {
      wood(c,42,-5,64);
      shape(c,'#986d54',[[-41,-62],[40,-16]],9);
      shape(c,'#67352b',[[-41,-16],[40,-62]],8);
      curve(c,-50,-67,50,-67,23,'#ccac76',5);
      for(let j=-2;j<=2;j++) {
        const y=-44-3*j*j;
        shape(c,cream,[[j*17,y],[j*17-4,y+11],[j*17+2,y+7],[j*17-2,y+18]],3);
      }
      overgrowth(c,0,-8,104,23,17,true);
    }
  } else if(b.id==='bell') {
    stone(c,r,29);
    for(const i of [-1,1]){
      box(c,i*36-7,-138,15,113,'#49211e');
      box(c,i*36-4,-123,9,87,'#a32a26');
      lantern(c,i*51,-81,'#ffc259');
    }
    box(c,-r,-131,2*r,13,'#8e2921');box(c,-55,-109,110,7,'#ba422b');
    roof(c,r+7,-137,26);
    curve(c,-42,-114,42,-114,15,'#ae8251',7);
    box(c,-2,-106,4,67,'#9b7955');
    shape(c,'#977947',[[-15,-87],[-10,-98],[10,-98],[15,-87],[19,-67],[-19,-67]]);
    box(c,-20,-71,40,5,'#c7ab6f');box(c,-8,-95,5,22,'#ecc872');
    overgrowth(c,0,-8,b.w,36,b.x,true);
  } else if(b.id==='lantern'||b.id==='sill'){
    stone(c,r,20);box(c,-10,-76,20,60,'#63645c');box(c,-15,-95,30,29,'#673327');
    box(c,-11,-91,22,22,'#ffbf6a');roof(c,r,-96,18);glow(c,0,-80,59,'#ff864576');
    overgrowth(c,0,-3,b.w,24,b.x,true);
  } else if(b.id==='pond'){
    for(let i=0;i<3;i++)oval(c,0,-99,r-i*8,92-i*9,['#44413b','#857759','#2c4440'][i]);
    for(let i=0;i<8;i++)oval(c,Math.sin(i*9)*33,-137+i*11,8+2*i,4,'#98a79677',2);
    overgrowth(c,0,-28,b.w,41,11,true);
  } else if(b.kind==='planter'){
    const low=b.id==='lilies'||b.id==='steps';
    stone(c,r,low?30:49);
    if(!low)for(let i=-1;i<=1;i++) {
      const x=i*r*.56,y=i===0?-223:-184;
      box(c,x-6,y+25,12,-y-69,'#282421');
      for(let j=0;j<6;j++){
        const w=r*(.26+j*.06),v=y+j*18;
        shape(c,'#253835',[[x,v-18],[x+w,v+19],[x-w,v+19]]);
        overgrowth(c,x,v+12,w*2,27,b.y+i+j);
      }
    }
    overgrowth(c,0,low?-32:-49,b.w,39,b.x,true);
    for(let x=-r;x<r;x+=14)lily(c,x,-3,19+(x*x%19),x);
  } else bath(c,b);
}

// Boston. Red brick, corroded iron stairs, planted roof lines and street barriers.
const iron='#232b2e', rust='#764436', ochre='#dba547', zinc='#75817c';
function vines(c,x,y,w,h,seed) {
  const rand=random(seed);
  for(let i=0;i<w/4;i++) {
    const n=rand()*h;
    let u=x+i*4;
    for(let j=0;j<n;j+=5){
      const tint=['#233c2f','#365640','#5a763a','#859440'][Math.floor(rand()*4)];
      u+=rand()*6-3;
      box(c,u,y+j,5,7,'#21392d');
      box(c,u-2,y+j,6,5,tint);
      if(rand()>.74)box(c,u+3,y+j-2,4,4,'#a5a751');
    }
  }
}
function mesh(c,r,y,h) {
  box(c,-r,y,r*2,h,'#23332ea6');
  for(let i=0;i<h-6;i+=9) for(let j=-r;j<r-9;j+=9) {
    shape(c,'#939882',[[j,y+i],[j+9,y+i+9]],1);
    shape(c,iron,[[j,y+i+9],[j+9,y+i]],1.3);
  }
  for(const s of [-1,1])box(c,s*r-3,y-3,6,h+9,iron);
  for(const v of [y,y+h])box(c,-r-3,v-2,2*r+6,5,iron);
  for(let x=-r;x<=r-6;x+=8)oval(c,x,y-4,9,7,'#342b26',1.5);
}
function barrier(c,r,h){
  box(c,-r,-h,2*r,h,'#767972');
  for(let i=-r+3;i<r-20;i+=32){
    box(c,i,-h+4,28,h-7,'#65685d');
    box(c,i,-h+5,23,2,'#848777');
    box(c,i+3,-h+10,5,4,iron);
  }
  box(c,-r,-6,2*r,6,'#424842');
  stripe(c,-r,-h+4,2*r,12,'#b09847','#323b34',17);
  box(c,-r-1,-h-3,2*r+2,5,'#bcb49a');
}
function tenement(c,b) {
  const r=b.w/2,rand=random(b.x),low=b.id==='ruin';
  const h=low?86:b.id==='brick'?239:b.id==='school'?180:149;
  box(c,-r,-h,b.w,h,'#633f34');
  for(let j=0;j<h-10;j+=7)for(let i=-r+j%2*8;i<r-14;i+=16)
    box(c,i,-h+j,15,6,['#7a493a','#97503b','#734030','#995e49'][Math.floor(rand()*4)]);
  box(c,-r,-h,r*.46,h,'#34272575');
  const cols=Math.floor(b.w/37), step=(b.w-14)/cols;
  for(let j=0;j<h-42;j+=59)for(let i=0;i<cols;i++){
    const x=-r+step*(i+.5)+7,y=j-h+13;
    box(c,x-12,y,24,37,iron);
    box(c,x-10,y+2,20,19,rand()>.5?'#465151':'#445254');
    box(c,x-1,y,2,36,'#877968');
    box(c,x-13,y-3,26,4,'#b69d7d');
    box(c,x-13,y+36,26,4,'#877968');
    if(j>h-111||rand()>.71){
      shape(c,'#ae8052',[[x-14,y+13],[x+14,y+5]],6);
      shape(c,'#896043',[[x-16,y+17],[x+16,y+31]],7);
    }else shape(c,'#a2967c88',[[x-10,y+2],[x-10,y+19],[x-3,y+3]]);
  }
  if(!low){
    box(c,-r*.73,-h-22,19,23,rust);
    box(c,-r*.73-3,-h-25,24,6,iron);
    for(let y=-h+32,i=0;y<-68;y+=59,i++){
      const side=i%2?1:-1;
      for(let x=-44;x<46;x+=7)box(c,x,y,2,24,iron);
      box(c,-46,y,95,3,iron);box(c,-47,y+24,96,7,iron);
      box(c,-46,y,94,1,zinc);
      for(const j of [7,26])shape(c,iron,[[-side*43,y+j],[side*41,y+59+j]],4);
      for(let j=0;j<10;j++)box(c,-side*(39-j*8)-6,y+26+6*j,15,3,iron);
    }
  }
  for(const i of [0,5,10])box(c,-r-3,-h+i-3,b.w+6,6,i===5?iron:'#b8a685');
  vines(c,-r,-h+9,b.w*.46,h*.79,b.y);
  vines(c,r*.42,-h+8,r*.53,h*.42,b.x);
  box(c,-r,-17,b.w,17,'#43433d');
  if(b.id==='brick'||b.id==='school'){
    box(c,-30,-66,60,63,iron);box(c,-26,-60,52,60,'#3b4640');
    stripe(c,-36,-66,72,10,ochre,iron);
    for(const s of [-1,1]) {
      box(c,s*13-8,-51,16,15,iron);
      box(c,s*13-8,-49,16,3,zinc);
      box(c,s*5-2,-30,3,8,'#ccb997');
    }
    for(let i=0;i<6;i++) {
      const x=r*.45+(i%3)*12,y=-48+Math.floor(i/3)*14;
      box(c,x,y,11,13,i%3?'#d7c7a6':'#be9678');
      box(c,x+2,y+5,8,2,rust);
    }
  }
  overgrowth(c,-r*.68,-8,r,38,b.x);
}
function transport(c,b) {
  const bus=b.id==='coach',r=b.w/2,paint=bus?ochre:'#626547';
  box(c,-r,-64,r*2,48,iron);
  box(c,-r,-61,r*2,39,paint);
  box(c,-r+1,-85,r*2-35,45,paint);
  if(bus) {
    for(let x=-r+8;x<r-51;x+=23) {
      box(c,x,-79,20,30,iron);box(c,x+3,-77,14,14,'#566263');
      shape(c,'#abb8a55a',[[x+2,-78],[x+12,-78],[x+2,-56]]);
    }
    for(const y of [-42,-30])box(c,-r,y,b.w-40,4,iron);
  } else {
    box(c,-r,-94,b.w-101,69,'#424b40');
    for(let x=-r+10;x<r-96;x+=24)box(c,x,-93,4,68,'#282f29');
    box(c,r-87,-77,42,26,iron);
  }
  box(c,-r+1,-88,r*2-35,6,bus?'#eddbad':zinc);
  box(c,r-19,-54,18,11,cream);box(c,r-34,-31,39,10,zinc);
  for(const x of [-r+37,r-38])for(const [size,color] of [[22,iron],[13,zinc],[7,rust]])oval(c,x,-19,size,size,color);
  vines(c,-r,-83,60,76,b.x);
  overgrowth(c,0,-12,b.w,30,b.x);
}
function quarantine(c,b) {
  const r=b.w/2;
  if(b.id==='pass') {
    if(!b.opened){
      mesh(c,r-4,-88,81);
      barrier(c,r,34);
      box(c,-13,-76,26,27,rust);
      box(c,-9,-64,18,4,cream);
    }
    for(const s of [-1,1]){
      box(c,s*50-6,-101,12,101,iron);
      box(c,s*50-4,-99,4,88,zinc);
      box(c,s*50-4,-109,8,9,b.opened?'#b0e183':red);
      stripe(c,s*50-5,-46,10,29,ochre,iron,8);
    }
  } else if(['truck','coach'].includes(b.id))transport(c,b);
  else if(['brick','school','dorm','ruin','fire'].includes(b.id))tenement(c,b);
  else if(b.id==='watch'){
    for(const s of [-1,1]){
      shape(c,iron,[[s*34,-143],[-s*41,-9]],10);
      box(c,s*36-7,-152,14,148,'#35382f');
      box(c,s*36-3,-136,4,122,zinc);
    }
    box(c,-r,-202,b.w,77,'#515447');
    for(let i=-1;i<=1;i++){
      box(c,i*34-15,-191,30,33,iron);
      box(c,i*34-12,-188,24,16,'#696e65');
      box(c,i*34-12,-188,18,3,'#ccc496');
    }
    box(c,-r-5,-203,b.w+10,8,iron);box(c,-r-5,-204,b.w+10,3,zinc);
    box(c,20,-249,3,49,iron);box(c,17,-250,9,5,red);
    for(let i=0;i<9;i++)box(c,-52+i*12,-150,3,28,iron);
    for(const y of [-150,-125])box(c,-r-5,y,b.w+10,5,iron);
    stripe(c,-r-5,-120,b.w+10,9,ochre,iron);
    for(let i=-1;i<=1;i++) {
      box(c,i*19-9,-159,19,16,iron);
      box(c,i*19-7,-157,14,12,cream);
      glow(c,i*19,-151,37,'#ffb75a75');
    }
    barrier(c,r,50);overgrowth(c,32,-14,52,47,b.y);
  } else if(['fence','yard','concrete'].includes(b.id)){
    if(b.id!=='concrete')mesh(c,r,-121,82);
    barrier(c,r,43);vines(c,-r,-44,b.w*.43,44,b.x);
  } else {
    box(c,-r,-95,b.w,88,iron);
    mesh(c,r-5,-89,64);
    shape(c,'#6b6d49',[[-r-8,-71],[-r,-116],[r,-116],[r+8,-71]]);
    for(let x=-r+5;x<r-5;x+=21)box(c,x,-111,3,41,'#494c3a');
    stripe(c,-r-4,-75,b.w+8,11,ochre,iron);
    for(let x=-r+6;x<r-21;x+=27){
      box(c,x,-43,25,42,rust);box(c,x+4,-40,6,37,'#a7654a');
      for(const y of [-43,-28,-10])box(c,x-1,y,27,4,iron);
    }
    overgrowth(c,r,-15,43,32,b.x);
  }
}

function paint(c,b,universe){
  if(universe===HILLS)village(c,b);
  else if(universe===ZONE)quarantine(c,b);
  else if(b.id==='pass')lift(c,b.opened);
  else shop(c,b);
}
// Only keep sprites of the current district on this canvas.
const layers=new WeakMap();
function prop(c,room,b,time,{player}={}) {
  c.save();
  c.translate(b.x,b.y+FOOT+b.h/2);
  if(player&&player.y<b.y&&player.y>b.y-235&&Math.abs(player.x-b.x)<b.w/2+26)c.globalAlpha*=.35;
  if(!b.opened)oval(c,4,-5,b.w*.54,18,'#07132388');
  let group=layers.get(c);
  if(!group||group.name!==room.universe){
    group={name:room.universe,items:new Map()};
    layers.set(c,group);
  }
  const key=b.opened?'open':b.id,mid=Math.ceil(b.w/2)+75;
  let texture=group.items.get(key);
  if(!texture&&c.canvas?.ownerDocument) {
    const layer=c.canvas.ownerDocument.createElement('canvas');
    layer.width=mid*2;layer.height=360;
    const brush=layer.getContext('2d');
    if(brush){
      brush.translate(mid,306);
      paint(brush,b,room.universe);
      texture=layer;
      group.items.set(key,texture);
    }
  }
  if(texture)c.drawImage(texture,-mid,-306);
  else paint(c,b,room.universe);
  c.restore();
}
function air(c,room,layout,time=0,{reducedMotion}={}) {
  const market=room.universe===MARKET,hills=room.universe===HILLS;
  const t=reducedMotion?0:time;
  c.save();c.translate(0,FOOT);
  if(market){
    c.save();c.translate(820,738);c.scale(1,.51);c.rotate(t*.44);
    for(let i=0;i<6;i++) {
      c.rotate(tau/6);
      box(c,-5,-157,10,9,i%2?aqua:pink);
      oval(c,0,-126,5,5,cream);
    }
    c.restore();
  } else if(hills){
    for(let i=0;i<13;i++){
      const x=(i*847+t*18)%2400-220,y=i*88+65;
      oval(c,x,y,324,38,'#eee4e214');
      oval(c,x-66,y+10,215,22,'#ffecde0d');
    }
  }else if(!market){
    for(let x=352;x<1900;x+=478){
      shape(c,'#f8ea9c0a',[[x,103],[x+131,104],[x-331,1040],[x-527,1040]]);
      shape(c,'#f8ea9c0b',[[x+15,103],[x+36,104],[x-449,1040],[x-500,1040]]);
    }
  }
  for(let i=0;i<(market?372:141);i++){
    const u=i*537.7, v=i*661.4, speed=.7+i%7*.07;
    if(market){
      const x=u%2080-(v+t*450*speed)%1200*.11,y=(v+t*450*speed)%1200;
      shape(c,i%3?'#7dbbff55':'#f1ffff55',[[x,y],[x-2,y+14]],1);
    }else if(hills){
      const x=(u+t*43*speed)%1930,y=(v+t*22*speed)%1190+Math.sin(i+t*4)*5;
      shape(c,i%2?'#e93347b6':'#b72328bf',[[x,y],[x+4,y-4],[x+7,y-4],[x+3,y]]);
    }else{
      const x=(u+t*18*speed)%1960,y=(v+t*21*speed)%1180+Math.cos(i+t*3)*7;
      box(c,x,y,i%3+1,2,'#efe0a799');
    }
  }
  c.restore();
}

export default {
  [MARKET]:{
    plan:marketPlan,ground,prop,air,
    sprites:{
      'food-hall':'Halle aux poissons. Une carpe orange flotte entre deux pylônes rainurés, dans un double anneau rose et crème. Quatre comptoirs sous toile framboise, lanternes et rails cyan.',
      clinic:'Clinique de nuit. Croix lumineuse sur façade bleu pétrole à double montant or. Volets d’acier entrouverts sur des rayons froids.',
      hardware:'Comptoir de composants. Enseigne technique turquoise, étals métalliques et modules empilés derrière une marquise plissée.',
      dish:'Récepteur de toit. Parabole elliptique inclinée à bords roses et cœur turquoise sur une tour étroite de relais.',
      ramen:'Échoppe de nouilles. Un bol fumant en tube rose déborde de la toile rouge. Flacons alignés sous une lanterne de papier.',
      reels:'Relais du toit nord. Antenne basse au plateau violacé pointé en oblique, centre lumineux et minces tiges de réception dressées derrière le rebord.',
      ink:'Atelier des encres. Cible concentrique rose au-dessus de rideaux repliés, petites lampes orangées suspendues à la toile et flacons posés sur la tablette.',
      'west-pier':'Pile du couchant. Montants anthracite aux nervures miel, triple chevron turquoise dans un cadre lumineux et patin de protection à bandes jaunes.',
      'east-pier':'Pile du levant. Caisse étroite de fenêtres bleutées, antennes courtes à pointes roses, balise à trois barres sur un socle strié de noir et de jaune.',
      server:'Baie de données. Bloc de métal à deux rails dorés, rangs de voyants violets, boîtier signalétique turquoise et trois modules empilés sur la toiture.',
      bar:'Buvette du balcon. Kiosque court, deux vitrines magenta sous un auvent bicolore rouge, bol lumineux et ligne de petits récipients gris.',
      tent:'Tente des réparateurs. Coutures turquoise sur toile bleu pétrole, lampe froide à gauche et enseigne aux deux cercles concentriques devant les rayons.',
      chips:'Étal des puces. Trois comptoirs sous toile turquoise, lampes arrondies aux extrémités, petits composants et châssis des volets bordés de jaune.',
      coils:'Distribution du courant. Colonne large à triple tête, grille de voyants dorés en retrait, plaque turquoise à trois obliques et base caoutchoutée.',
      pass:'Rideau laser. Deux montants à diodes roses encadrent une grille horizontale et son boîtier. Après activation les montants virent au turquoise et la traversée est dégagée.'
    },
    brief:'À Kabuki, les passerelles brisées de la terrasse haute se rejoignent derrière la halle. En bas les étals ceinturent une place de métal sous la pluie. Les reflets magenta signalent les cantines, le cyan les ateliers. Deux piles encadrent la descente express à l’est.'
  },
  [HILLS]:{
    plan:hillsidePlan,ground,prop,air,
    sprites:{
      clay:'Maison des bains. Deux étages de bois sombre, balcon filant, tuiles vernissées grises et trois pans de toile rouge sous une petite enseigne aux losanges dorés.',
      post:'Maison du courrier. Fenêtres en treillis au miel, rideau indigo brodé d’une enveloppe, boîte rouge et vieux poteau téléphonique en bois dont les fils pendent devant le toit.',
      bell:'Cloche des offrandes. Cloche mordorée sous un petit toit recourbé porté par deux piliers rouges. Cordon pâle au milieu des lanternes.',
      pond:'Bassin des roseaux. Ovale de pierre usée enserrant une eau presque noire. Ondes courtes et fleurs araignées au bord sud.',
      grove:'Massif des cèdres. Trois silhouettes en étages de feuillage sur un muret moussu dévoré de fleurs rouges aux étamines recourbées.',
      eaves:'Maison du linge. Deux toits gris surplombent une corde chargée de carrés de tissu pâle et mauve. Petit rideau à motifs dorés sur fond indigo.',
      garden:'Jardin du haut. Cèdres sur une terrasse de moellons sombres, houppiers étagés et éclats chartreuse au bord des branches, fleurs rouges au pied des arbres.',
      vines:'Haie du sanctuaire. Trois pointes serrées se détachent d’un muret étroit où les hampes des fleurs débordent entre les joints.',
      cedars:'Bois du versant est. Conifères hauts à franges vert bouteille, troncs bruns nus à la base, touffes cramoisies au-dessus d’un double rang de pierres.',
      lantern:'Lanterne de l’entrée. Un foyer ambré éclaire la joue gauche de la clôture. Fût de pierre, petit toit retroussé et fleurs acérées sur le socle.',
      sill:'Borne de la rive droite. Chapeau de tuiles vernissées sur une cage de lumière orange, pied gris fendu, pousses vermillon au contact de la route.',
      shed:'Remise condamnée. Deux traverses de bois disjointes sur la porte à lattes. Un auvent de tuiles sombres et deux lanternes retombent devant les fenêtres.',
      lilies:'Talus aux lys. Une longue rangée de tiges penchées porte des corolles écarlates à étamines fines. Un muret gris affleure derrière les tiges.',
      steps:'Parapet de la descente. Deux assises de pierres irrégulières traversées de racines rouges. Le bord supérieur disparaît sous les pétales.',
      pass:'Clôture votive. Deux planches en croix sous une corde nouée de papiers et de fleurs écarlates. Seuls les deux piliers de bois sur socles restent après activation.'
    },
    brief:'Les lacets en escalier d’Ebisugaoka descendent du bois de cèdres vers une rue de lanternes, les bains puis la venelle des bassins. Des touffes de fleurs écarlates gagnent les fissures du seuil ouest. Brouillard bas sous les fils du téléphone.'
  },
  [ZONE]:{
    plan:quarantinePlan,ground,prop,air,
    sprites:{
      brick:'Immeuble des avis. Maçonnerie de briques rousses, fenêtres condamnées et escalier de secours en zigzag. Avis déchirés près de la double porte blindée.',
      watch:'Mirador de contrôle. Cabine olive à trois meurtrières vitrées sur croisillons métalliques, rampe de projecteurs et socle de béton hachuré.',
      coach:'Car scolaire immobilisé. Panneaux jaune ocre écaillés, vitres opaques et coulures de lierre sur le capot arrière. Roues noyées dans les herbes.',
      truck:'Camion de ravitaillement. Bâche militaire sous sangles, cabine vert mousse, phare cassé et pare-chocs mat.',
      rations:'Comptoir des rations. Des bidons de tôle rouillée masquent une grille sous un auvent kaki tendu de sangles.',
      school:'Ancienne école. Trois rangées de baies en brique rouge, escaliers extérieurs en fer et avis en papier épinglés à droite de la porte à deux battants.',
      dorm:'Dortoir muré. Façade haute et étroite de briques brunes, fenêtres obturées par des planches en biais. Du lierre envahit le palier en fer.',
      fire:'Cage de secours. Une volée d’escalier grise et son garde-corps dominent une souche de brique, corniche en ressaut et branches pendantes.',
      board:'Dépôt des tickets. Cinq sangles raident un toit kaki. Une bande de peinture jaune écaillée sépare la toile des bidons rouge rouille.',
      inspection:'Cabine de fouille. Auvent bas olive, bord de protection rayé, trois fûts à cercles noirs devant une cloison de grillage sombre.',
      fence:'Raccord barbelé. Panneau de maille étroite sous des anneaux de fil de fer. Socle de béton cannelé à bande de sécurité, lierre à gauche.',
      yard:'Enclos du fret. Longue clôture ajourée à motifs de losanges, fil barbelé en couronne et soubassement jaune et noir colonisé par des lianes.',
      concrete:'Séparateur routier. Bloc bas de béton gris fendillé en éléments verticaux, large chanfrein clair et hachures jaunes sous une frange de feuilles.',
      barrels:'Réserve du dépôt. Bidons rouge brique à trois cerclages sombres sous une bâche tendue sur montants, herbes épaisses sur le flanc droit.',
      ruin:'Ruine de la gare routière. Un seul étage encore debout, ouvertures sombres barrées de planches, chevrons de lierre entre les briques érodées.',
      pass:'Barrage du couvre-feu. Grillage à losanges, fil barbelé et bloc de béton rayé devant les feux rouges. Au vert tout le tablier disparaît entre les deux feux.'
    },
    brief:'Dans le secteur de quarantaine de Boston, un itinéraire de contrebande glisse entre les immeubles de brique au nord. Le barrage du mirador rejoint directement la cour de distribution. Asphalte fracturé, îlots de béton et carcasses ferment le dépôt des cars au sud.'
  }
};
