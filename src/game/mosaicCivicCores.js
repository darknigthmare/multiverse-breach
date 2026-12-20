// The canopy grows around a nursery. The clock market has two stacked
// squares joined by the moving dial bridge. All coordinates are actor centres.
import { path, block, run, site } from './mosaicStreetPlans.js';
import { STREET_ROUTES } from './mosaicStreetRoutes.js';
import { MOSAIC_PERSON_FOOT_OFFSET as FOOT } from './mosaicCityRuntime.js';
import { drawBiomeGround } from './mosaicBiomeGround.js';

function canopy() {
  const bough=[[180,245],[292,146],[467,146],[592,271],[749,271],[865,155],[998,155],
    [1075,255],[1230,255],[1360,125],[1570,125],[1673,245],[1740,245]];
  return {
    landmarks:[
      block('nursery','planter',834,438,242,137),
      block('prism','turbine',1140,416,178,180),
      block('cradle','kiosk',551,421,159,165),
      block('orbit','planter',1400,374,158,161),
      block('eclipse','planter',624,141,121,96),
      block('pod','kiosk',235,417,177,154),
      block('grotto','planter',235,682,114,165),
      block('bloom','planter',1574,660,110,143),
      block('moth','kiosk',586,920,202,86),
      block('spore','planter',1257,920,200,94),
      block('calyx','planter',1640,521,80,109),
      block('pass','gate',1740,521,110,46),
      block('stamen','planter',1840,521,80,109)
    ],
    paths:[
      path('comet',74,...bough),
      path('root-rim',72,[180,245],[74,359],[74,806],[223,955],[332,1040],[1740,1040],[1740,245]),
      path('pollen',54,[467,146],[398,282],[398,513],[475,589],[697,589],[820,742],[994,572],[1312,572],[1460,509],[1543,509],[1543,404],[1673,245]),
      path('first-bud',58,[592,271],[675,354],[675,589]),
      path('second-bud',62,[998,155],[998,572],[994,572]),
      path('umbel',47,[1230,255],[1279,304],[1279,572]),
      path('deep-root',93,[820,543],[820,1040]),
      path('fern',62,[74,806],[405,812],[559,741],[820,742],[1200,812],[1740,812]),
      path('nursery-road',58,[405,812],[405,710],[475,589]),
      path('vine',56,[1200,812],[1312,691],[1312,572]),
      path('hatchery',61,[405,812],[405,1040]),
      path('greenwick',48,[1460,509],[1460,812],[1460,1040])
    ],
    sites:[site('A',180,245,'Cime des comètes','Comet crest'),site('B',1740,1040,'Souche orbitale','Orbital stump')],
    flow:run(...STREET_ROUTES['Viridienne Ultime'].slice(3),bough[1],bough[3],bough[5],bough[7],bough[10])
  };
}

function meridian() {
  const bank=[[180,245],[314,245],[391,322],[667,322],[734,255],[845,255],[955,255],
    [1055,155],[1250,155],[1350,255],[1350,338],[1555,338],[1648,245],[1740,245]];
  return {
    landmarks:[
      block('clock','turbine',865,444,270,131),
      block('press','stacks',549,432,185,131),
      block('minutes','kiosk',1168,368,211,247),
      block('vault','stacks',537,170,182,130),
      block('bond','kiosk',885,130,151,108),
      block('anvil','turbine',1440,237,100,86),
      block('furnace','stacks',1513,440,185,114),
      block('escapement','turbine',341,408,100,68),
      block('counterweight','turbine',94,577,64,96),
      block('pass','gate',180,577,98,36),
      block('pendulum','turbine',266,577,63,96),
      block('hours','kiosk',629,918,215,89),
      block('seconds','kiosk',1164,918,208,89),
      block('scrip','stacks',1656,665,98,146),
      block('till','kiosk',253,904,122,107)
    ],
    paths:[
      path('interest',63,...bank),
      path('ledger',89,[180,245],[180,812],[1740,812],[1740,245]),
      path('dial',86,[180,482],[311,482],[362,561],[1481,561],[1570,650],[1570,812]),
      path('bridge',58,[180,245],[180,390],[244,513],[362,513],[362,695],[180,695]),
      path('payroll',59,[667,322],[681,336],[681,561],[681,812]),
      path('bailiff',55,[1055,155],[1030,180],[1030,561]),
      path('contraband',55,[1350,338],[1350,663],[1499,812]),
      path('coupons',71,[820,561],[820,1040]),
      path('quay',64,[180,812],[104,888],[104,1040],[1740,1040],[1740,812]),
      path('south-pawn',52,[405,812],[405,1040]),
      path('smugglers',48,[1350,663],[1350,1040]),
      path('exchange',56,[362,695],[489,695],[606,812]),
      path('winders',60,[1555,338],[1664,338],[1664,561],[1481,561])
    ],
    sites:[site('A',180,245,'Comptoir du crédit','Credit counter'),site('B',1740,1040,'Bourse des secondes','Seconds exchange')],
    flow:run(...STREET_ROUTES['Méridien Creux'].slice(3),bank[1],bank[3],bank[5],bank[8],bank[11])
  };
}

const ink='#101630', ivory='#fff3c1', brass='#e69a4e', aqua='#73fff3';
const tau=2*Math.PI;
function box(c,x,y,w,h,tint) {
  c.fillStyle=tint;
  c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));
}
function disc(c,x,y,r,h,fill,edge,width=2) {
  c.beginPath();c.ellipse(x,y,r,h,0,0,tau);
  if(fill) { c.fillStyle=fill; c.fill(); }
  if(edge) { c.strokeStyle=edge; c.lineWidth=width; c.stroke(); }
}
function line(c,points,color,w=0) {
  c.beginPath();
  for(const [x,y] of points) c.lineTo(x,y);
  if(w) { c.strokeStyle=color; c.lineWidth=w; c.stroke(); }
  else { c.fillStyle=color; c.fill(); }
}
function halo(c,x,y,r,tint) {
  const g=c.createRadialGradient(x,y,0,x,y,r);
  g.addColorStop(0,tint);
  g.addColorStop(1,tint.slice(0,7)+'00');
  box(c,x-r,y-r,2*r,2*r,g);
}

function dial(c,x,y,r,turn,numbered=true) {
  c.save();
  c.translate(x,y);
  disc(c,0,0,r,r,ink,brass,5);
  disc(c,0,0,r-7,r-7,'#32233c',ivory,2);
  disc(c,0,0,r*.63,r*.63,'#181c34','#aa613b',2);
  const n=numbered?60:24;
  for(let i=0;i<n;i++) {
    const major=i%(n/12)===0;
    box(c,major?-2:-1,7-r,major?4:2,r*(major ? .18 : .075),major?ivory:brass);
    if(major) disc(c,0,-r*.58,2,2,aqua);
    c.rotate(tau/n);
  }
  c.rotate(turn);
  line(c,[[-5,4],[0,-r*.77],[5,4],[0,10]],aqua);
  c.rotate(-2.16);
  line(c,[[-6,1],[0,-r*.54],[6,1],[0,9]],brass);
  disc(c,0,0,6,6,ink,ivory);
  c.restore();
}

function cog(c,x,y,r,a) {
  c.save();c.translate(x,y);c.rotate(a);
  for(let i=0;i<12;i++) {
    box(c,-r*.12,-r*1.1,r*.24,r*.32,brass);
    if(i%2===0) box(c,-2,-r,4,r,brass);
    c.rotate(Math.PI/6);
  }
  disc(c,0,0,r*.82,r*.82,null,'#8e5432',r*.26);
  disc(c,0,0,r*.87,r*.87,null,ivory,2);
  disc(c,0,0,r*.24,r*.24,brass,ink);
  c.restore();
}

function marketGround(c,room,layout) {
  drawBiomeGround(c,room,layout);
  c.save();c.translate(0,FOOT);
  // Double conduits carry the seconds between the bank and the auction.
  for(const p of layout.paths) if(!p.id.startsWith('outer-')) {
    for(let i=1;i<p.points.length;i++) {
      const [x,y]=p.points[i-1], [ex,ey]=p.points[i];
      const length=Math.hypot(ex-x,ey-y);
      c.save();c.translate(x,y);c.rotate(Math.atan2(ey-y,ex-x));
      for(const sign of [-1,1]) {
        const v=sign*(p.width/2-9);
        box(c,0,v-3,length,7,ink);
        box(c,0,v-2,length,2,brass);
        box(c,0,v+2,length,1,'#ffee99');
        for(let u=10;u<length-9;u+=26) {
          box(c,u,v-4,9,10,'#773c2a');
          box(c,u,v-3,9,2,ivory);
          box(c,u+1,v,6,3,'#fec669');
        }
      }
      for(let u=16;u<length;u+=31) {
        box(c,u,8-p.width/2,1,p.width-16,'#11112277');
        box(c,u+1,8-p.width/2,1,p.width-16,'#d7c09747');
      }
      c.restore();
    }
  }
  for(const [x,y,r] of [[820,759,127],[845,255,86],[1350,561,66],[405,812,55],[1664,561,52]]) {
    c.save(); c.translate(x,y); c.scale(1,.63);
    halo(c,0,0,r*1.6,'#281627e0');
    dial(c,0,0,r,(x+y)*.011); c.restore();
  }
  for(const {x,y,w} of layout.landmarks) if(x<1920 && y<1040) {
    halo(c,x,y,w*.9,'#17152ce6');
    for(let j=0;j<13;j++) {
      c.save(); c.translate(x-w/2-10+j*w/11,y+87+Math.sin(j*13+x)*23);
      c.rotate(j*.91);
      box(c,-5,-9,10,19,'#97755c');box(c,-5,-9,9,16,'#d9b685');
      for(let l=-6;l<7;l+=4) box(c,-4,l,6,1,'#855a4e');
      c.restore();
    }
  }
  c.restore();
}

function column(c,x,y,w,h,light) {
  box(c,x-w/2-3,y-h,w+6,h+5,ink);
  box(c,x-w/2,y-h,w,h,'#81513b');
  box(c,x-w/2+2,y-h,w*.29,h,'#e69647');
  box(c,x-w/2+3,y-h,2,h,ivory);
  box(c,x-1,y-h,3,h,light);
  for(const v of [y-9,y-h,y-h*.45]) {
    box(c,x-w/2-3,v,w+6,10,ink);
    box(c,x-w/2-2,v,w+4,6,brass);
    box(c,x-w/2-2,v,w+4,2,ivory);
  }
}
function mint(c,b) {
  const r=b.w/2;
  const bank=b.id==='clock', shop=['hours','seconds','minutes','till','vault'].includes(b.id);
  const light=(shop && b.id!=='hours') || b.id==='escapement' ? aqua : '#ffd481';
  if(b.id==='pass') {
    for(const sign of [-1,1]) {
      column(c,sign*43,0,10,70,b.opened?aqua:brass);
      disc(c,sign*43,-72,8,8,b.opened?aqua:ivory,ink,3);
      if(!b.opened) line(c,[[sign*40,-50],[-sign*40,-10]],brass,6);
    }
    if(!b.opened) dial(c,0,-35,26,-.6,false);
    return;
  }
  if(b.kind==='turbine'&&!bank) {
    column(c,0,-4,Math.min(31,r),111,light);
    cog(c,0,-94,r*.74,.1);
    cog(c,0,-36,r*.47,1.2);
    return;
  }
  const h=bank?154:shop?91:123;
  const body=c.createLinearGradient(-r,0,r,0);
  for(const [at,color] of [[0,'#241831'],[.25,'#613a3e'],[.52,'#37253c'],[1,'#171a2f']]) body.addColorStop(at,color);
  box(c,-r,-h,2*r,h,ink);
  box(c,4-r,5-h,2*r-8,h-12,body);
  for(let u=12-r;u<r-14;u+=21) {
    box(c,u,-h+16,16,h-39,ink);
    for(let y=-h+20;y<-27;y+=14) {
      box(c,u+2,y,12,10,'#ad5433');box(c,u+2,y,10,7,light);
      box(c,u+6,y,1,10,ink);
    }
  }
  for(const x of [9-r,r-9,-r*.54,r*.54]) column(c,x,-5,13,h+3,light);
  for(const y of [-h,-h+9,-25,-12]) {
    box(c,-r-6,y-2,2*r+12,9,ink);
    box(c,-r-4,y,2*r+8,5,brass);
    box(c,-r-4,y,2*r+8,1,ivory);
  }
  if(bank) {
    for(const side of [-1,1]) {
      column(c,side*90,-h,22,55,brass);
      cog(c,side*90,-h-55,26,side*.4);
      line(c,[[side*r,-h],[side*16,-h-59],[0,-h]],'#ae6740');
      line(c,[[side*r,-h],[side*16,-h-59]],ivory,3);
    }
    dial(c,0,-h,69,.96);
    box(c,-40,-74,80,74,ink);
    for(const x of [-30,30]) column(c,x,-8,13,74,light);
    for(let i=0;i<7;i++) {
      box(c,-33-3*i,-19+i*4,66+6*i,5,ink);
      box(c,-33-3*i,-19+i*4,66+6*i,2,brass);
    }
  } else if(shop) {
    for(let i=0;i<10;i++) {
      const x=-r+i*b.w/10;
      line(c,[[x,-h],[x+r*.2,-h],[x+r*.2+7,27-h],[x+7,27-h]],i%2?'#803942':light);
      box(c,x+7,27-h,r*.2,6,i%2?'#581e30':'#ae774c');
    }
    box(c,-r+15,-40,2*r-30,18,ink);
    for(let x=22-r;x<r-22;x+=18) {
      box(c,x,-44,11,24,brass); box(c,x+2,-41,6,16,light);box(c,x,-43,11,3,ivory);
    }
    dial(c,0,-h-4,27,-r*.06,false);
  } else {
    for(let i=-1;i<=1;i++) {
      column(c,i*r*.51,-h,18,32+(i+1)*13,light);
      cog(c,i*r*.51,-65,22+i*4,i*.22);
    }
  }
}

function leaf(c,x,y,w,h,side,color) {
  const tip=[x+side*w,y-h];
  line(c,[[x,y],[x+side*w*.11,y-.65*h],tip,[x+side*w*.7,y-h*.18]],ink);
  line(c,[[x,y-3],[x+side*w*.17,y-.62*h],tip,[x+side*w*.63,y-h*.24]],color);
  line(c,[[x,y],tip],'#bdf3b8',1.8);
}
function planet(c,x,y,r,shade) {
  const g=c.createRadialGradient(x-r*.32,y-r*.46,0,x,y,r);
  for(const [at,color] of [[0,ivory],[.33,shade],[.74,'#5859a8'],[1,'#151636']])g.addColorStop(at,color);
  halo(c,x,y,r*1.75,shade+'89');
  disc(c,x,y,r,r,g,ink,4);
  disc(c,x,y,r-2,r-2,null,ivory);
  c.save();c.translate(x,y);c.rotate(-.27);
  disc(c,0,0,r*1.45,r*.25,null,'#c7ffcc',3);c.restore();
  disc(c,x-r*.44,y-r*.38,r*.15,r*.11,ivory);
}
function gardenGround(c,room,layout) {
  drawBiomeGround(c,room,layout);
  c.save();c.translate(0,FOOT);
  for(const b of layout.landmarks) if(!b.id.startsWith('outer-')) {
    const {x,y,w,h}=b;
    halo(c,x,y,w*1.12,'#07152fe3');
    disc(c,x,y,w*.5,h*.5,'#182245','#0d263b',7);
    for(let i=0;i<32;i++) {
      const dx=x+(i*79%w)-w*.5,dy=y+(i*43%h)-h*.5;
      box(c,dx,dy,i%4+1,2,i%3?'#bdfff3':'#facaf0');
      if(i%3===0) leaf(c,dx,dy,19+i%17,26+i%23,i%2?-1:1,'#378961');
    }
  }
  for(const p of layout.paths) if(!p.id.startsWith('outer-')) {
    c.lineJoin='round';
    line(c,p.points,'#1c3135',p.width-9);
    line(c,p.points,'#376354',p.width-14);
    line(c,p.points,'#82b66c',3);
    c.setLineDash([6,36]);line(c,p.points,'#e1fa9e',6);c.setLineDash([]);
  }
  for(const [x,y,r] of [[820,743,139],[1075,255,79],[405,812,56],[1460,812,62],[675,589,50]]) {
    disc(c,x,y,r,r*.49,'#183e3f','#abd578',4);
    for(const f of [.9,.68,.45]) disc(c,x,y,r*f,r*f*.49,null,'#8ac69e',2);
    for(let i=0;i<11;i++) {
      const a=i/11*tau;
      disc(c,x+r*.9*Math.cos(a),y+r*.441*Math.sin(a),6,4,i%2?ivory:aqua,ink);
    }
    for(const side of [-1,1]) leaf(c,x,y+21,r*.38,36,side,'#6ca967');
  }
  c.restore();
}

function nursery(c,b) {
  const r=b.w/2;
  if(b.id==='pass') {
    for(const side of [-1,1]) {
      line(c,[[side*49,0],[side*41,-23],[side*49,-60]],'#46303e',16);
      leaf(c,side*46,-10,28,47,side,'#73c279');
      planet(c,side*48,-64,12,b.opened?aqua:'#ff9788');
      if(!b.opened) leaf(c,side*44,-8,68,57,-side,'#c46787');
    }
    return;
  }
  const main=b.id==='nursery', machine=b.id==='prism', hive=b.kind==='kiosk';
  const h=main?148:machine?107:hive?81:59;
  for(let i=-2;i<=2;i++) {
    const branch=[[r*.45*i,-8],[r*.24*i,-30],[4*i,-h*.54],[r*.27*i,-h]];
    line(c,branch,ink,26);line(c,branch,'#754458',19);line(c,branch,'#d18463',7);
    line(c,branch,'#dbed8c',2);
  }
  for(const s of [-1,1]) {
    leaf(c,0,-12,r,h*.51,s,'#167362');
    leaf(c,s*r*.15,-8,r*.62,h*.37,s,'#48985a');
    leaf(c,s*r*.22,-h*.63,r*.68,h*.55,s,'#23966d');
    leaf(c,s*r*.2,-h*.55,r*.54,h*.84,s,'#80bf63');
  }
  if(hive) {
    disc(c,0,-57,r*.74,36,'#654667',ink,5);
    for(let i=-2;i<=2;i++) {
      const px=i*r*.23;
      disc(c,px,-52,8,15,ink,'#cc8857',3);disc(c,px,-55,4,10,ivory);
    }
    for(let i=-2;i<=2;i++)disc(c,i*r*.3,-84+Math.abs(i)*6,r*.28,18,i%2?'#539b65':'#87c65c',ink,3);
  }
  if(main||machine) {
    for(let i=-2;i<=2;i++) {
      const x=r*.36*i;
      if(machine) {
        const height=128-20*Math.abs(i);
        line(c,[[x-15,-44],[x-8,-height],[x,-height-21],[x+11,-height],[x+15,-44]],'#2198a9');
        line(c,[[x-5,-46],[x,-height-21],[x+7,-60]],'#aaffda');
      } else {
        disc(c,x,-38,17,26,ink,'#e1ad72',4);
        disc(c,x,-39,8,19,i%2?'#46c7b1':'#fff4b1');
      }
    }
    if(main) {
      for(const s of [-1,1]) planet(c,s*75,-114,21,s<0?aqua:'#ffa97d');
      disc(c,0,-133,83,85,null,'#d7e898',3);
      disc(c,0,-133,89,92,null,'#87d2be',2);
    }
  }
  planet(c,0,-h-(hive?25:0),main?52:machine?29:Math.min(24,r*.4),main?'#ffd367':hive?'#ed91e7':aqua);
}

const sprites=new WeakMap();
function painter(draw) {
  return (ctx,room,b,time,{player}={})=>{
    ctx.save();ctx.translate(b.x,b.y+FOOT+b.h/2);
    if(player && player.y<b.y && player.y>b.y-235 && Math.abs(player.x-b.x)<b.w/2+22) ctx.globalAlpha*=.35;
    if(!b.opened) disc(ctx,3,-8,b.w*.54,19,'#08101d91');
    const key=b.opened?'open':b.id;
    let group=sprites.get(ctx);
    if(!group||group.draw!==draw) {
      group={draw,images:new Map()};
      sprites.set(ctx,group);
    }
    const mid=Math.ceil(b.w/2)+62;
    let img=group.images.get(key);
    if(!img && ctx.canvas?.ownerDocument) {
      const layer=ctx.canvas.ownerDocument.createElement('canvas');
      layer.width=2*mid;layer.height=340;
      const brush=layer.getContext('2d');
      if(brush) {
        brush.translate(mid,292);
        draw(brush,b);
        img=layer;
        group.images.set(key,img);
      }
    }
    if(img) ctx.drawImage(img,-mid,-292);
    else draw(ctx,b);
    ctx.restore();
  };
}

function clockAir(c,room,layout,time,{reducedMotion}={}) {
  const t=reducedMotion?0:time;
  c.save(); c.translate(0,FOOT);
  for(const [x,y,r] of [[820,759,127],[845,255,86],[1350,561,66]]) {
    c.save(); c.translate(x,y); c.scale(1,.63); c.rotate(t*.33+x);
    line(c,[[0,0],[0,-r*.91]],'#fec16b',2);
    disc(c,0,-r*.91,4,4,aqua); c.restore();
  }
  for(let i=0;i<32;i++) {
    const x=(i*83+t*61)%1560+180;
    box(c,x,560,10,3,'#acfffcbc');
  }
  c.restore();
}

function pollen(c,room,layout,time,{reducedMotion}={}) {
  const t=reducedMotion?0:time;
  c.save(); c.translate(0,FOOT);
  for(let i=0;i<110;i++) {
    const x=(i*389+t*22)%room.worldW, y=i*311%room.worldH+9*Math.sin(i+t);
    box(c,x,y,3,3,'#fff2bda6');
    if(i%5===0) box(c,x-2,y+1,7,1,aqua);
  }
  for(let i=0;i<3;i++) {
    const a=t*.22+i*2.08;
    disc(c,820+125*Math.cos(a),743+61*Math.sin(a),12,7,'#0c182db0','#d3ffac',1);
  }
  c.restore();
}

export default {
  'Viridienne Ultime': {
    plan:canopy, ground:gardenGround, prop:painter(nursery), air:pollen,
    brief:'Une canopée au-dessus du vide. Les racines éclairées se séparent au pied de la pépinière. Remonter le long des prismes vers la terrasse du Soleil-Racine puis suivre les éclipses des graines-planètes jusqu’au relais de la cime. Isoler les spores lumineuses des frondaisons.',
    sprites:{
      nursery:'Pépinière du Soleil-Racine. Cinq alvéoles, racines tressées et cœur solaire de verre jaune. Deux petites planètes encadrent la grande auréole.',
      prism:'Jardin des prismes. Cinq cristaux bleus en éventail émergent de deux touffes de feuilles, sous une planète turquoise.',
      cradle:'Berceau des graines. Maison ovoïde à cinq fenêtres chaudes, toit de feuilles superposées, satellite mauve en équilibre.',
      orbit:'Bosquet des orbites. Anneau nacré autour du fruit azur soutenu par les branches tressées de la canopée.',
      pass:'Porte des étamines. Les calices roses croisés se replient entre les deux tiges jumelles, leurs globes deviennent turquoise.'
    }
  },
  'Méridien Creux': {
    plan:meridian, ground:marketGround, prop:painter(mint), air:clockAir,
    brief:'Étager le marché au pied de la Chronobanque. Au nord, la loge du Grand Cadran surplombe deux guichets. À l’ouest, le pont de l’échappement offre le détour du sas. À l’est, la fonderie rejoint les échoppes par les rails d’ambre. Garder les aiguilles et les secondes de contrebande sur des couches séparées.',
    sprites:{
      clock:'Chronobanque. Fronton à deux rouages, grand cadran gradué de soixante traits, doubles colonnes en cuivre et perron étagé.',
      press:'Presse des quittances. Trois pistons de hauteurs successives, baies ambrées et engrenages sur un soubassement sombre.',
      minutes:'Bourse des minutes. Échoppe au store alternant grenat et cyan, fioles de secondes en vitrine et horloge suspendue.',
      anvil:'Enclume horaire. Deux roues de laiton sur une haute tige nervurée, lumière ambre et reflets d’ivoire.',
      pass:'Péage du pendule. Deux piliers à lanternes. Aiguilles croisées et horloge de péage repliées quand les deux relais passent au cyan.'
    }
  }
};
