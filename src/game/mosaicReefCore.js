import { path, block, run, site } from './mosaicStreetPlans.js';
import { STREET_ROUTES } from './mosaicStreetRoutes.js';
import { MOSAIC_PERSON_FOOT_OFFSET as FOOT } from './mosaicCityRuntime.js';

// The flood channels and the three reading rooms are islands. Keep the two
// aisles between them open even while the brass lock cuts off the east lane.
function reefPlan() {
  const sounding = [[180,245],[375,245],[457,163],[672,163],[763,254],[1032,254],
    [1120,166],[1290,166],[1340,216],[1340,305],[1540,305],[1600,245],[1740,245]];
  return {
    landmarks: [
      block('abyss','plinth',946,44,1892,88),
      block('trench','plinth',273,400,226,160),
      block('seeds','planter',538,425,126,174),
      block('archive','stacks',841,441,245,144),
      block('chart','kiosk',1176,413,153,176),
      block('conch','kiosk',894,157,174,86),
      block('bell','turbine',1346,447,60,106),
      block('pass','gate',1435,447,114,42),
      block('wheel','turbine',1528,447,70,124),
      block('shelf','plinth',1672,440,108,208),
      block('fan','planter',260,701,123,166),
      block('well','plinth',608,911,265,90),
      block('shoal','plinth',1262,920,335,86),
      block('sieve','turbine',1618,700,110,130),
      block('atlas','kiosk',298,951,152,86)
    ],
    paths: [
      path('sounding',61,...sounding),
      path('tide',86,[180,245],[90,335],[90,476],[181,567],[1280,567],[1435,602],[1740,602],[1740,812]),
      path('ebb',60,[90,476],[90,859],[166,935],[166,1040],[1740,1040],[1740,812]),
      path('coral-stairs',53,[375,245],[441,311],[441,567]),
      path('plates',70,[672,163],[662,317],[662,567],[662,693],[730,761],[942,761],[1028,675],[1028,254]),
      path('iris',63,[1435,305],[1435,602]),
      path('reef',65,[1740,245],[1788,293],[1788,545],[1740,602]),
      path('drift',86,[90,859],[405,812],[1740,812]),
      path('court',91,[820,567],[820,1040]),
      path('sonar',54,[405,812],[405,706],[544,567]),
      path('lamp',49,[1435,602],[1490,657],[1490,812],[1490,1040]),
      path('sluice',49,[405,812],[405,1040])
    ],
    flow: run(...STREET_ROUTES['Thalassa Mnémique'].slice(3),sounding[1],sounding[3],sounding[5],sounding[7],sounding[10]),
    sites: [site('A',180,245,'Sonde du reflux','Ebb sounder'),site('B',1740,1040,'Sonde des registres','Ledger sounder')]
  };
}

const ink='#092439', brass='#b76c3e', sun='#ffc66d', shell='#fff3c2', teal='#64ffdf';
const tau=Math.PI*2;
function rect(c,x,y,w,h,color) {
  c.fillStyle=color;
  c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));
}
function oval(c,x,y,rx,ry,color,edge,width=1) {
  c.beginPath(); c.ellipse(x,y,rx,ry,0,0,tau);
  if(color) { c.fillStyle=color; c.fill(); }
  if(edge) { c.strokeStyle=edge; c.lineWidth=width; c.stroke(); }
}
function line(c,points,color,width,fill=false) {
  c.beginPath();
  for(const [x,y] of points) c.lineTo(x,y);
  if(fill) { c.fillStyle=color; c.fill(); }
  else { c.strokeStyle=color; c.lineWidth=width; c.stroke(); }
}
function halo(c,x,y,r,color) {
  const g=c.createRadialGradient(x,y,0,x,y,r);
  g.addColorStop(0,color);g.addColorStop(1,'#0fdcf500');
  rect(c,x-r,y-r,2*r,2*r,g);
}

function coral(c,x,y,h,salt) {
  const tip=salt%2 ? '#f69e96':'#6beacf';
  for(let branch=0;branch<7;branch++) {
    const s=branch-3;
    const a=x+h*s*.19, b=y-h*(.52+.46*Math.abs(Math.sin(salt+branch*15)));
    const arm=[[x,y],[x+s*h*.054,y-h*.26],[a,b+h*.2],[a,b]];
    const twig=[[a,b+h*.18],[a-10,b+h*.09],[a-10,b-2]];
    for (const [color,w] of [[ink,10],[tip,6],[shell,2]]) {
      line(c,arm,color,w);line(c,twig,color,w*.7);
    }
    oval(c,a,b,4,4,shell);
  }
}

function reefGround(c,room,layout) {
  c.save();
  const g=c.createLinearGradient(0,0,0,room.worldH);
  for(const [at,color] of [[0,'#071a35'],[.3,'#147884'],[.6,'#125361'],[1,'#122841']]) g.addColorStop(at,color);
  rect(c,0,0,room.worldW,room.worldH,g);
  c.translate(0,FOOT);
  for(let row=0;row<76;row++) for(let col=0;col<57;col++) {
    const x=col*52+row%2*26,y=row*25;
    line(c,[[x-26,y],[x-11,y+9],[x+11,y+9],[x+26,y]],'#8ce3c820',2);
    if((row*73+col*13)%8===0) rect(c,x-4,y,8,2,'#90f7cb59');
  }
  for(let i=0;i<26;i++) {
    const x=i*149;
    line(c,[[x,0],[x+45,0],[x-709,1800],[x-942,1800]],'#a7ffec09',0,true);
  }
  for(const b of layout.landmarks) halo(c,b.x,b.y,Math.min(250,b.w*1.25),'#04122bfa');
  c.lineCap=c.lineJoin='round';
  for(const [color,d] of [[ink,14],['#be8555',9],['#4cd2c2',5],['#17445a',0],['#245d69',-11]]) {
    for(const street of layout.paths) line(c,street.points,color,street.width+d);
  }
  c.lineCap='butt';
  c.setLineDash([2,25]);
  for(const street of layout.paths) line(c,street.points,'#0e293872',street.width-12);
  c.setLineDash([]);
  for(const {points,width} of layout.paths) {
    for(let i=1;i<points.length;i++) {
      const [x,y]=points[i-1], dx=points[i][0]-x, dy=points[i][1]-y;
      const length=Math.hypot(dx,dy);
      c.save(); c.translate(x,y); c.rotate(Math.atan2(dy,dx));
      for(const sign of [-1,1]) {
        const rail=sign*(width*.5-10);
        if(length>24) rect(c,12,rail,length-24,2,'#83c8ba55');
        for(let u=36;u<length-24;u+=81) {
          rect(c,u-9,rail-3,18,6,ink);
          rect(c,u-6,rail-2,12,3,teal);
        }
      }
      for(let u=63;u<length-34;u+=108) {
        line(c,[[u-7,0],[u,-4],[u+7,0],[u,4]],'#488a87',0,true);
        rect(c,u-2,-1,4,2,sun);
      }
      c.restore();
    }
  }
  for(const [x,y,r] of [[820,760,141],[1340,305,65],[405,812,74],[1490,812,66],[672,163,58],[1028,254,64]]) {
    oval(c,x,y,r,r*.75,'#173950',brass,8);
    for(const f of [.97,.8,.68,.35]) oval(c,x,y,r*f,r*f*.75,null,f>.8?sun:'#3bbcb5',2);
    c.save();c.translate(x,y);c.scale(1,.75);
    for(let i=0;i<40;i++) {
      if(i%5===0) {
        line(c,[[-r*.1,0],[0,-r*(i%10 ? .54 : .86)],[r*.1,0],[0,r*.18]],i%10?'#369b9d':'#ccb172',0,true);
      }
      rect(c,-1,-r*.95,2,r*.1,shell);c.rotate(tau/40);
    }
    c.restore();oval(c,x,y,11,8,teal,ink,4);
  }
  for (const b of layout.landmarks) if(b.kind==='plinth' && !b.id.startsWith('outer-')) {
    const {x,y,w,h}=b;
    c.save();c.translate(x,y);
    rect(c,-w/2,-h/2,w,h,'#4ab6ae');
    rect(c,4-w/2,4-h/2,w-8,h-8,'#0b4056');
    rect(c,9-w/2,10-h/2,w-18,h-20,'#081d3d');
    for(let i=0;i<w/12;i++) {
      const px=i*12-w/2;
      const ht=6+Math.round(Math.abs(Math.cos(i*13.9))*h*.33);
      rect(c,px,1-h/2,11,ht,'#115472');
      rect(c,px,2-h/2,10,5,'#8efddb');
      if(i%4===0) coral(c,px+12,h/2-2,17+i%8*3,i);
    }
    c.restore();
  }
  c.restore();
}

function band(c,r,y) {
  oval(c,0,y+7,r+1,r*.26,ink);
  oval(c,0,y+3,r,r*.26,brass,sun,2);
  oval(c,0,y-1,r-3,r*.26-2,'#204f5b',ink,2);
  for(let i=1;i<12;i++) rect(c,Math.cos(i*tau/24)*r-2,y+Math.sin(i*tau/24)*r*.26+2,4,3,shell);
}
function glass(c,x,y,r) {
  const bulb=c.createRadialGradient(x-r*.34,y-r*.4,0,x,y,r);
  for(const [at,color] of [[0,'#ffffe6'],[.18,teal],[.63,'#1695a4'],[.87,'#143565'],[1,'#58d8d2']]) bulb.addColorStop(at,color);
  oval(c,x,y,r,r,bulb,ink,6);
  oval(c,x,y,r-2,r-2,null,sun,3);
  oval(c,x,y,r*.54,r-2,null,brass,2);
  oval(c,x,y,r-1,r*.25,null,'#ffecb6ac',2);
  oval(c,x-r*.41,y-r*.52,r*.2,r*.1,shell);
  halo(c,x-r*.15,y-r*.4,r*1.6,'#61ffe647');
}
function stacks(c,r,h) {
  const body=c.createLinearGradient(-r,0,r,0);
  for(const [at,color] of [[0,'#112939'],[.22,'#548e89'],[.55,'#304957'],[.88,'#0e2939'],[1,'#136473']]) body.addColorStop(at,color);
  rect(c,-r,-h,r*2,h,body);
  oval(c,0,0,r,r*.26,body);
  const n=Math.floor(r/11);
  for(let i=-n;i<=n;i++) {
    const a=i*1.48/n, k=Math.cos(a), x=Math.sin(a)*r;
    const y=k*r*.26-8;
    rect(c,x-6*k,y-h+16,12*k,h-18,ink);
    rect(c,x-4*k,y-h+18,8*k,h-23,i%3 ? '#07868c':brass);
    rect(c,x-3*k,y-h+18,4*k,h-30,i%3 ? teal:sun);
    for(let j=25;j<h;j+=11) rect(c,x-5*k,y-j,10*k,2,'#00233e');
  }
  band(c,r+5,-h);
}
function civic(c,archive) {
  const r=archive ? 106:67;
  for(let n=0;n<3;n++) band(c,r+12-n*3,-n*7);
  c.translate(0,-18);
  stacks(c,r,archive ? 80:54);
  if(archive) {
    for(const side of [-1,1]) {
      c.save();
      c.translate(side*84,-65);
      stacks(c,23,76);
      glass(c,0,-94,19);
      rect(c,-1,-139,3,28,sun);
      oval(c,0,-141,4,4,teal);
      c.restore();
    }
    glass(c,0,-129,64);
    for(const f of [73,80]) oval(c,0,-129,f,f,null,sun,2);
    for(let i=0;i<32;i++) {
      const t=i*tau/32;
      oval(c,76*Math.cos(t),-129+76*Math.sin(t),i%4?2:4,i%4?2:4,i%4?brass:shell);
    }
    for (const [dx,y] of [[-43,4],[43,4],[0,9]]) {
      const h=dx?43:53;
      oval(c,dx,-h+23,15,16,ink,sun,3);
      rect(c,dx-15,-h+23,30,h+y,ink);
      for(const x of [-16,13]) rect(c,dx+x,-h+24,3,h+y,brass);
      rect(c,dx-2,-h+21,4,h-1,teal);
    }
    for(let i=0;i<6;i++) {
      rect(c,-23-2*i,32+i*4,46+4*i,5,ink);
      rect(c,-23-2*i,32+i*4,46+4*i,2,brass);
    }
  } else {
    for(const sign of [-1,1]) {
      c.save(); c.translate(0,-63);c.transform(sign,.26,0,1,0,0);
      rect(c,0,-74,57,79,ink);
      rect(c,3,-71,51,70,'#126377');
      for(let i=0;i<5;i++) {
        const points=Array.from({length:10},(_,k)=>[5+k*5,-63+i*13+5*Math.sin(i+k)]);
        line(c,points,i===1 ? shell:'#22cdd0',2);
      }
      rect(c,54,-75,4,81,sun);
      c.restore();
    }
    rect(c,-2,-146,4,91,sun);
  }
}
function iris(c,opened) {
  for(const s of [-1,1]) {
    const x=s*50;
    rect(c,x-7,-69,14,92,ink);rect(c,x-4,-67,7,90,brass);
    rect(c,x-3,-26,5,38,opened?teal:sun);
    glass(c,x,-65,11);
  }
  if(opened) return;
  rect(c,-45,-52,90,70,ink);
  for(let x=-42;x<44;x+=8) {
    rect(c,x,-49,5,64,brass); rect(c,x,-47,2,60,sun);
  }
  oval(c,0,-23,27,27,'#633649',sun,3);
  for(let i=0;i<8;i++) {
    const a=tau*i/8;
    line(c,[[Math.cos(a)*25,Math.sin(a)*25-23],[Math.cos(a+.8)*11,Math.sin(a+.8)*11-23]],sun,4);
  }
  oval(c,0,-23,11,11,'#ff6e4c',ink,3);
}
function paintStructure(c,b) {
  c.save();
  c.lineJoin=c.lineCap='round';
  if(b.id==='pass') {
    c.translate(0,15);
    iris(c,b.opened);
  } else {
    oval(c,5,9,b.w*.54,29,'#03122283');
    if(b.id==='archive'||b.id==='chart') civic(c,b.id==='archive');
    else if(b.kind==='planter') {
      band(c,58,4);band(c,54,-9);
      for(let i=0;i<3;i++) coral(c,26*(i-1),-10,74+36*((i+b.x)%3),i+b.y);
      for(let i=0;i<4;i++) glass(c,30*i-45,-16,10);
    } else if(b.id==='conch'||b.id==='atlas') {
      band(c,75,0);
      c.translate(0,-8);stacks(c,55,48);
      for(let i=0;i<7;i++) glass(c,(i-3)*16,-68-Math.sin(i*.51)*33,11+i);
    } else {
      const r=b.w*.39;
      band(c,r+6,3); stacks(c,r,70);
      glass(c,0,-80-r*.52,r);
      oval(c,0,-25,19,19,'#153343',sun,3);
    }
  }
  c.restore();
}

const architecture = new WeakMap();
function reefProp(c,room,b,time,{player,reducedMotion}={}) {
  if(b.kind==='plinth') return;
  c.save();
  c.translate(b.x,b.y+FOOT+b.h/2-36);
  if(player && Math.abs(player.x-b.x)<b.w*.52+17 && player.y<b.y && player.y>b.y-245) c.globalAlpha*=.36;
  const key=b.opened?'open':b.id;
  let textures=architecture.get(c);
  if(!textures) {
    textures=new Map();
    architecture.set(c,textures);
  }
  let sprite=textures.get(key);
  const pivot=Math.ceil(b.w/2)+65;
  if(!sprite && c.canvas?.ownerDocument) {
    const layer=c.canvas.ownerDocument.createElement('canvas');
    layer.width=pivot*2;
    layer.height=340;
    const brush=layer.getContext('2d');
    if(brush) {
      brush.translate(pivot,272);
      paintStructure(brush,b);
      sprite=layer;
      textures.set(key,layer);
    }
  }
  if(sprite) c.drawImage(sprite,-pivot,-272);
  else paintStructure(c,b);
  if(b.kind==='turbine') {
    c.translate(0,-25); c.rotate(reducedMotion?0:time*.45);
    for(let k=0;k<6;k++) {
      rect(c,-2,-17,4,15,brass);c.rotate(tau/6);
    }
    oval(c,0,0,6,6,teal);
  }
  c.restore();
}

function reefAir(c,room,layout,time,{reducedMotion}={}) {
  if(reducedMotion) time=0;
  c.save();
  c.translate(0,FOOT);
  for(const b of layout.landmarks) if(b.kind==='plinth' && !b.id.startsWith('outer-')) {
    for(let i=0;i<b.w/16;i++) {
      const x=b.x+(i*79%b.w)-b.w/2;
      const y=b.y+b.h/2-(i*41+time*19)%(b.h+80);
      oval(c,x+3*Math.sin(i+time),y,i%4+1,i%4+1,null,'#b4fff597',1.5);
    }
  }
  for(const x of [662,1028]) for(let i=0;i<4;i++) {
    const y=520-(i*75+time*28)%298;
    line(c,[[x-9,y],[x,y-6],[x+9,y],[x,y+5]],'#97fbd8a6',0,true);
  }
  c.restore();
}

export default {
  'Thalassa Mnémique': {
    plan:reefPlan,ground:reefGround,prop:reefProp,air:reefAir,
    brief:'Plonger le récif dans la fausse aube bleue des profondeurs. La rose des vents au sol ouvre deux allées de chaque côté de l’Archive de sel. À gauche, une pépinière de corail pâle surplombe la faille. À droite, les cartes de verre annoncent le sas de laiton. Au nord, suivre le cordon de nacre par les cinq sondes, de la tranchée ouest à la coursive orientale. Détacher les bulles et les rubans de témoignages sur deux couches animées.',
    sprites:{
      archive:'Archive de sel. Rotonde à trois portes, coupole marine au centre de deux grands anneaux de sonar gradués, deux lanternes latérales, escaliers ourlés de bronze.',
      seeds:'Pépinière mnémique. Corail ramifié crème et rose, pousses turquoise dans une vasque étagée sertie de quatre globes de verre.',
      chart:'Carte de Neris. Deux plaques de verre à courbes de niveau, dos à angle ouvert, charnière de laiton sur un pupitre cylindrique.',
      conch:'Registre des témoins. Sept chambres de verre de tailles croissantes épousent la courbe d’une coquille sur un socle de sel.',
      bell:'Cloche des sondes. Globe de verre bleuté et roue à six branches sur un étroit fût de laiton marqué par le sel.',
      pass:'Sas de pression. Deux montants à hublots. En position fermée, iris couleur corail et battants nervurés. En position ouverte, laisser les jambages seuls et leur voyant vert.'
    }
  }
};
