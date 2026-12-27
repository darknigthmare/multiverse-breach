import { originalHorizons } from './originalHorizons.js';
import { ink,cream,honey,mix,line,poly,oval,halo,gradient,rect,iso,solid,spire,lantern } from './mosaicLaneStructure.js';

// The three façades keep the street stone in the shadows. Pigments and
// joinery tell apart a listening station, a receiving dock and an assembly.
export function localStone(plan,b){
  const [,base,light,trim]=plan.palette;
  const colours=originalHorizons[plan.world]?.palette;
  const pigment=colours?[colours[3],colours[4],colours[2]][b.k]:[trim,light,cream][b.k];
  return mix(mix(base,cream,.14),pigment,[.28,.25,.19][b.k]);
}
function ring(c,x,y,rx,ry,col,width=1.6){
  c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.strokeStyle=col;c.lineWidth=width;c.stroke();
}
function gem(c,x,y,w,color){
  halo(c,x,y,w*2.7,color);
  poly(c,color,[x,y-w],[x+w*.6,y],[x,y+w],[x-w*.6,y]);
  poly(c,cream,[x,y-w],[x,y],[x-w*.6,y]);
  poly(c,ink+'68',[x,y+w],[x,y],[x+w*.6,y]);
}
function face(c,x,y,r,tint,tick){
  oval(c,x,y,r+2,r+2,ink);oval(c,x,y,r,r,tint);oval(c,x,y,r-2,r-2,cream);
  line(c,ink,1.8,[x,y-r+4],[x,y],[x+Math.sin(tick)*r*.58,y+Math.cos(tick)*r*.58]);
}

export function roofLandmark(c,plan,b,z,d){
  if(b.k!==0)return false;
  const spec=originalHorizons[plan.world];
  if(!spec)return false;
  const {key,palette:[night,sky,haze,glint,fire,deep]}=spec;
  const [,base,,trim]=plan.palette;
  const slate=mix(night,base,.43),stone=mix(sky,trim,.29),rim=mix(haze,cream,.53);
  const local=(x,y,h)=>iso(x,y-d/2,z+h);
  const box=(x,y,w,span,h0,height,color=stone)=>solid(c,x,y-d/2,w,span,height,z+h0,rim,color,slate);
  const rod=(a,b,width=2,f=glint)=>line(c,f,width,local(...a),local(...b));
  const beam=(x,y,h,w=5)=>box(x-w/2,y-w/2,w,w,0,h);
  const bell=(x,y,h)=>{
    const [u,v]=local(x,y,h);
    oval(c,u,v+3,4,5,fire);oval(c,u,v+7,6,2,honey);oval(c,u,v+9,1.8,2,ink);
  };
  const top=(x,y,w,span,h0,height)=>spire(c,x-w/2,y-span/2-d/2,w,span,z+h0,height,rim,sky,deep);
  const pine=(x,y,h)=>{
    beam(x,y,h,4);
    const [u,v]=local(x,y,h);
    for(let i=0;i<5;i++){
      const a=i*6.28/5;
      oval(c,u+Math.cos(a)*12,v+Math.sin(a)*8,13,9,i%2?stone:base);
      ring(c,u+Math.cos(a)*12,v+Math.sin(a)*8,13,9,glint,.85);
    }
    gem(c,u,v,6,fire);
  };
  const signal=(x,y,h,color=glint)=>lantern(c,...local(x,y,h),color);
  const pedestal=()=>{box(-43,-19,86,38,0,5,slate);box(-39,-16,78,32,5,4);};
  const [u,v]=local(0,0,43);
  switch(key){
    case 'nexus':
      pedestal();
      for(const x of [-36,36]){
        beam(x,0,51,9);
        top(x,0,13,13,51,23);
        rod([x,0,48],[-x,0,10],2,fire);
      }
      ring(c,u,v,28,30,ink,6);ring(c,u,v,28,30,glint,2);
      ring(c,u,v,20,20,rim);gem(c,u,v,13,glint);
      break;
    case 'tide':
      for(const [x,y,h,r] of [[-36,-4,30,12],[32,-6,32,13],[0,2,56,19]]){
        box(x-8,y-7,16,14,0,7);beam(x,y,h,5);
        const [a,t]=local(x,y,h);
        ring(c,a,t,r,r,ink,5);ring(c,a,t,r,r,glint,2);
        ring(c,a,t+r+5,r*.86,3,fire,1.1);gem(c,a,t,r*.55,glint);
      }
      break;
    case 'bank':
    case 'twin': {
      const bank=key==='bank';
      for(const x of bank?[0]:[-27,26]){
        const w=bank?47:35,h=bank?54:43;
        box(x-w/2,-17,w,35,0,h);
        box(x-w/2-3,-20,w+6,41,h,4,slate);
        top(x,0,w+8,40,h+4,bank?13:24);
        const [a,t]=local(x,19,h*.61);
        face(c,a,t,bank?17:12,fire,bank?4.7:2);
      }
      if(bank)for(const x of [-43,41]){
        beam(x,0,46);
        rod([x,0,46],[x,10,46],2,fire);rod([x,10,46],[x,10,12],1.6,fire);
        gem(c,...local(x,10,17),8,glint);
      }
      break;
    }
    case 'seeds':
      for(const x of [-35,35])pine(x,-2,32);
      pine(0,3,54);
      ring(c,u,v-9,38,10,fire);ring(c,u,v-16,40,9,glint);
      gem(c,u-37,v-11,4,cream);
      break;
    case 'rental':
      for(const x of [-35,-5,25]){
        const h=x===-5?68:42;
        box(x-11,-22,23,19,0,h,deep);
        for(let i=8;i<h-5;i+=7)rod([x-9,-2,i],[x+7,-2,i],2,i%3?glint:fire);
      }
      oval(c,u,v,23,23,ink);ring(c,u,v,20,20,fire,2.4);
      oval(c,u,v,14,14,honey);
      for(let j=0;j<3;j++)rect(c,u-14,v+4*j,28,2,deep);
      for(let j=0;j<7;j++)rect(c,u-17+j*5,v+26,3,6,j<4?glint:sky);
      break;
    case 'valves':
      for(let j=0;j<3;j++){
        const x=-34+j*34,h=30+(j%2)*27;
        box(x-10,-20,20,22,0,h);
        for(let k=0;k<3;k++)box(x-12,-22,24,26,h-3-k*9,3,slate);
        for(let n=0;n<3;n++)oval(c,...local(x-4*n,-7,h+7+6*n),5+2*n,4+n,rim+'90');
      }
      for(let j=0;j<2;j++){
        const [a,t]=local(-20+36*j,13,20);
        for(let i=0;i<8;i++){
          const dx=Math.cos(i*.785),dy=Math.sin(i*.785);
          line(c,deep,5,[a,t],[a+dx*18,t+dy*18]);
          line(c,fire,2.2,[a,t],[a+dx*18,t+dy*18]);
        }
        ring(c,a,t,14,14,fire,4);gem(c,a,t,6,glint);
      }
      break;
    case 'moor':
      for(const x of [-33,33]){
        beam(x,0,41,7);rod([x,0,41],[x*.65,0,53],3,fire);
      }
      c.save();c.translate(u,v-12);c.rotate(.19);
      poly(c,fire,[-39,0],[-60,-21],[-58,16]);
      oval(c,0,0,54,18,gradient(c,-16,16,rim,deep));
      for(let j=-3;j<=3;j++)ring(c,j*13,0,4,17-1.4*Math.abs(j),slate,1.4);
      rect(c,-14,16,29,7,deep);line(c,fire,2,[-44,5],[49,5]);
      c.restore();
      break;
    case 'expo':
      beam(0,0,31,9);
      oval(c,u,v+13,54,16,slate);
      ring(c,u,v+12,53,14,glint,2.4);
      oval(c,u,v+6,29,15,stone);
      ring(c,u,v+6,28,14,cream,1);
      rod([0,0,47],[0,0,69],3);
      for(const a of [-.54,.54]){
        c.save();c.translate(u,v-22);c.rotate(a);ring(c,0,0,28,6,fire,1.75);c.restore();
      }
      gem(c,u,v-22,7,glint);
      break;
    case 'barque':
      for(const x of [-34,34])beam(x,0,26,8);
      poly(c,slate,[u-59,v-21],[u-37,v+2],[u+40,v+2],[u+59,v-21],[u+42,v+19],[u-38,v+19]);
      line(c,fire,3,[u-59,v-21],[u-37,v+2],[u+40,v+2],[u+59,v-21]);
      for(let i=-3;i<=3;i++)line(c,glint,1.4,[u+i*11,v+6],[u+i*12-5,v+25]);
      oval(c,u,v-14,18,18,fire);oval(c,u,v-14,14,14,slate);gem(c,u,v-14,9,glint);
      break;
    case 'forum':
      for(let i=-3;i<=3;i++)beam(i*14,7,27,6);
      box(-52,-9,104,27,27,5);
      top(0,3,109,32,32,22);
      for(const x of [-36,-12,12,36]){
        beam(x,-18,42,5);face(c,...local(x,-18,48),8,fire,x/11);
      }
      break;
    case 'loom':
      for(const x of [-42,42])beam(x,0,58,7);
      box(-49,-6,98,12,52,5,deep);
      for(let x=-28;x<=28;x+=7)rod([x,0,8],[x,0,52],1.4,haze);
      for(const x of [-26,0,26]){
        gem(c,...local(x,1,55),8,fire);
        rod([x,2,16],[x+11,2,41],3,glint);
        rod([x+11,2,41],[x+22,2,16],3,glint);
      }
      break;
    case 'span':
      for(const x of [-39,39]){
        beam(x,0,58,10);top(x,0,17,17,58,18);
        box(x<0?-50:11,-10,39,20,23,6,sky);
        for(let j=0;j<4;j++)rod([x-Math.sign(x)*j*7,8,22],[x-Math.sign(x)*j*7,8,5+j%2*4],2);
      }
      gem(c,u,v+12,9,glint);
      break;
    case 'terraces':
      for(let j=0;j<5;j++)box(-52+8*j,-24+4*j,104-16*j,48-j*8,j*7,7,j%2?deep:stone);
      for(const x of [-32,32])for(const y of [-12,13]){beam(x,y,42);signal(x,y,44);}
      oval(c,u,v-9,17,17,fire);oval(c,u,v-9,14,14,ink);
      line(c,honey,2,[u-4,v-26],[u+4,v+8]);
      break;
    case 'parade':
      for(const x of [-36,36]){
        beam(x,0,62,7);
        rod([x,4,0],[x,4,62],3,fire);
      }
      box(-49,-6,98,12,40,4,deep);box(-52,-6,104,12,58,4,deep);
      for(const x of [-1,1])rod([x*51,-2,61],[x*61,-1,68],4,fire);
      for(let j=0;j<7;j++){
        const x=-35+12*j,h=25+.012*x*x;
        rod([x,0,h],[x,0,39],1.2,rim);
        if(j%2)bell(x,0,h);
        else signal(x,0,h-4,fire);
      }
      break;
    case 'bureau':
      for(let j=0;j<3;j++){
        const w=104-26*j;
        box(-w*.36,-12,w*.72,24,21*j,16,deep);
        for(let x=-w*.33;x<w*.33;x+=8)rod([x,13,21*j+3],[x,13,21*j+14],2,fire);
        top(0,0,w,41-j*8,21*j+16,16);
        for(const x of [-1,1]){
          rod([x*w*.5,20-j*4,21*j+16],[x*w*.55,20-j*4,21*j+21],2,glint);
        }
      }
      break;
    case 'voice':
    case 'seals':
      for(const dir of [-1,1]){
        const x=dir*31;
        box(x-11,-15,22,32,0,41,slate);
        for(let j=0;j<5;j++)rod([x-9,17,5+j*8],[x+10,17,5+j*8],2,rim);
        poly(c,cream,[u,v+14],[u+x,v+7],[u+x*1.35,v+29],[u,v+39]);
        for(let j=0;j<4;j++)line(c,sky,1,[u+dir*6,v+21+j*4],[u+x*.83,v+15+j*4]);
      }
      ring(c,u,v-9,25,25,fire,1.8);
      if(key==='voice')for(let j=0;j<7;j++){
        const h=7*Math.sin(1+j*.82)+11;
        line(c,glint,2,[u+j*6-18,v-h-8],[u+j*6-18,v+h-8]);
      }else for(let j=0;j<7;j++){
        gem(c,u+25*Math.sin(j*6.28/7),v-9+25*Math.cos(j*6.28/7),6,glint);
      }
      break;
    case 'fleet':
      for(let i=0;i<3;i++){
        const x=-39+40*i,h=i===1?73:57;
        beam(x,0,h,4);
        for(let j=0;j<3;j++){
          rod([x-14,0,h-9-j*14],[x+14,0,h-9-j*14],2,rim);
        }
        rod([x,0,h-4],[x-8,20,0],1.4,fire);
        signal(x,0,h);
      }
      break;
    case 'debt':
      pedestal();
      beam(0,0,68,9);
      rod([-48,0,44],[48,0,76],4,fire);
      for(const x of [-44,44]){
        const h=60+x/3;
        for(const j of [-17,17])rod([x,0,h],[x+j,0,h-28],1.4,cream);
        const [a,t]=local(x,0,h-28);
        oval(c,a,t+3,19,7,deep);
        oval(c,a,t,19,5,honey);halo(c,a,t,21,glint);
      }
      gem(c,u,v-18,8,glint);
      break;
    case 'choir':
      pedestal();
      for(let j=0;j<5;j++){
        const x=j*18-36,h=60-Math.abs(x)*.73;
        box(x-7,-11,14,15,8,h-12,j%2?stone:deep);
        top(x,-3,15,16,h-5,20);
        rod([x,5,12],[x,5,h-6],2.7,glint);
      }
      for(let j=0;j<3;j++)ring(c,u,v+j*10,52,11,fire,1.8);
      break;
    case 'cape':
      for(let j=0;j<4;j++){
        const w=38-j*5;
        box(-w/2,-w/2,w,w,j*12,12,j%2?stone:deep);
      }
      box(-19,-18,38,36,48,5,glint);
      box(-12,-12,24,24,52,18,honey);
      top(0,0,37,35,70,12);signal(0,0,63);
      poly(c,fire+'89',[u,v-20],[u+93,v-36],[u+97,v-6]);
      break;
    case 'anvil':
      for(let i=0;i<7;i++){
        const x=i*15-45,h=20+i*7%25;
        box(x-5,-21,10,12,0,h);
        box(x-6,-22,12,14,h,4,deep);
      }
      for(const x of [-19,19])beam(x,15,57,6);
      box(-25,10,50,12,57,4,deep);
      const [a,t]=local(0,16,33);
      oval(c,a,t-5,12,18,fire);
      poly(c,fire,[a-12,t-8],[a+12,t-8],[a+20,t+9],[a-20,t+9]);
      oval(c,a,t+10,21,5,deep);ring(c,a,t+10,20,5,fire,2);
      gem(c,a,t+15,6,honey);
      break;
    case 'station':
      for(let j=0;j<4;j++){
        const x=27*j-41,h=37+[4,17,14,0][j];
        box(x-12,-18,24,34,0,h);
        top(x,-2,27,39,h,16);
        face(c,...local(x,17,h-9),10,fire,Math.PI);
        for(let k=0;k<=j;k++)rod([x-8+k*5,17,5],[x-8+k*5,17,11],2.7,glint);
      }
      break;
    default:return false;
  }
  return true;
}

export function frontage(c,plan,b,h,d){
  const [stone,base,,trim]=plan.palette;
  const local=originalHorizons[plan.world];
  const strand=local?.palette[3]||trim,flame=local?.palette[4]||honey;
  const band=mix(stone,ink,.47);
  const canopy=(a,w)=>{
    for(let i=0;i<5;i++){
      const left=a+i*w/5,right=a+(i+1)*w/5;
      const front=iso(left,9,25),end=iso(right,9,25);
      poly(c,i%2?flame:cream,iso(left,0,33),iso(right,0,33),end,front);
      poly(c,i%2?mix(flame,ink,.36):mix(cream,band,.31),front,end,iso(right,9,21),iso(left,9,21));
    }
  };
  if(b.k===0){
    // Three hanging chimes precede the three notes of the indoor puzzle.
    for(const dir of [-1,1]) {
      const x=dir*46;
      line(c,ink,4,iso(x,0,43),iso(x,13,42));
      const [px,py]=iso(x,13,42);
      for(let j=0;j<3;j++){
        rect(c,px-6+j*4,py,2.4,7+j*3,j===1?strand:flame);
      }
      line(c,cream,1,iso(x,0,44),iso(x,13,43));
    }
  }else if(b.k===1){
    canopy(-51,34);canopy(17,34);
    const timber=mix(base,'#ae653e',.57);
    for(let j=0;j<3;j++){
      const x=36-(j%2)*14,y=7,k=j===2?13:0;
      solid(c,x,y,12,12,12,k,honey,timber,band);
      line(c,cream,1.5,iso(x,y+12,k+1),iso(x+12,y+12,k+11));
      line(c,cream,1.5,iso(x,y+12,k+11),iso(x+12,y+12,k+1));
    }
    const a=iso(59,-d+8,h-7),tip=iso(72,-d+5,h+11),end=iso(72,-d+5,h-21);
    line(c,band,4,a,tip);line(c,honey,2,tip,end);lantern(c,...end,strand);
  }else{
    // The pair of colours identifies the two council choices at the doorway.
    for(const s of [-1,1])for(const dx of [21,50]){
      const x=s*dx;
      solid(c,x-2,2,5,5,h-9,2,cream,localStone(plan,b),stone);
      solid(c,x-4,1,9,7,4,h-10,trim,band,stone);
      solid(c,x-4,1,9,7,5,0,trim,band,stone);
      if(dx===50){
        const color=s<0?'#85ffe1':honey;
        line(c,band,3,iso(x,3,h-10),iso(x,17,h-10));
        poly(c,color,iso(x,7,h-10),iso(x,17,h-10),iso(x,17,h-38),iso(x,12,h-32),iso(x,7,h-38));
      }
    }
  }
}
