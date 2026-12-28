// The elbow moves with the two rigid sleeves. The harness and its marks
// move with the chest. Knuckles and spokes share the steering pivot.
const tau=2*Math.PI;
function harness(b,p){
  const half=p.span*.5,h=p.height-36;
  const ring=(y,a,d,z)=>Array.from({length:10},(_,i)=>{
    const t=(i+.5)*tau/10;
    return [half*Math.sin(t)*a,y,Math.cos(t)*d+z];
  });
  const a=ring(-4,.68,13,-1),b0=ring(9,.83,15,-2);
  const c=ring(25,.8,15,-2),d=ring(h,.997,17,-4),e=ring(h+6,.6,13,-4);
  b.loft([a,b0,c],'shade','deep');
  b.loft([c,d,e],'mid','mid','rim');
  b.rod([0,h,-5],[0,h+19,-6],12.76,'shade',10,11.3);
  b.rod([0,h+6,-5],[0,h+9,-5],16.86,'brass',12,16.3);
  b.rod([0,h+9,-5],[0,h+11,-5],16.31,'gem',12,16.5);
  for(const s of [-1,1]){
    for(const z of [-1,1]){
      const a=[s*(half-12),h+5,9*z-4];
      const b0=[s*(half-12),h-4,14*z-3];
      const c=[s*9,13,15*z-2];
      b.rod(a,b0,4.37,'shade',5);
      b.rod(b0,c,3.8,'brass',6,3.52);
      b.rod([b0[0],h-4,b0[2]+3.15*z],[c[0],c[1],c[2]+3.15*z],1.27,'accent',4);
    }
    b.box(14*s,12,-2,15,12,30,'shade',4.6,'ink');
    b.box(14*s,11,-17,9,7,3,'brass',1.22,'rim');
    b.rod([s*7,6,-5],[s*15,4,-33],12.64,'shade',8,10.47);
    b.rod([s*15,4,-28],[s*15,4,-38],10.75,'deep',8,9.52);
    b.rod([s*15,3,-34],[s*13,-11,-52],8.41,'ink',7,7.36);
  }
  b.box(0,12,-18,14,9,4,'brass',1.31,'rim');
  b.box(0,12,-20,7,4,1,'gem',0);
}
function pad(b,shape,x,h,s){
  const a=[x,h-12,-4],d=[x,h+7,-4];
  b.rod(a,d,9.7,'deep',8,11.3);
  if(shape==='tile'){
    b.box(x,h,-4,23.2,19,33,'mid',3.65,'rim');
    b.box(x,h+11,-4,20,5,28,'brass',1.6,'wire');
    for(let i=0;i<3;i++)b.box(x+s*11.54,h+3-4*i,-4,1.35,2,16,'ink',0);
  }else if(shape==='wing'){
    for(let i=0;i<3;i++){
      const end=[x+s*(17-i*3),h+9-i*3,4+i*5];
      b.rod([x-s*4,h+1-i*3,i*4-12],end,6.6,i===1?'wire':'mid',5,1.1);
    }
  }else if(shape==='ribbon'){
    b.rod(d,[x,h+9,-4],12.2,'wire',9);
    for(let i=0;i<3;i++)b.rod([x,h+i*.5,-12+8*i],
      [x+s*(12-i*4),h-12,9+i*5],6.42,i===1?'brass':'accent',6,4.5);
  }else if(shape==='shell'){
    b.rod([x,h-7,-3],[x,h+5,-3],13.9,'mid',10,14.4);
    b.rod([x,h+5,-3],[x,h+11,-3],14.4,'rim',10,9);
    b.rod([x,h-7,-3],[x,h-3,-3],14.2,'wire',10);
  }else{
    b.box(x,h,-4,19,15,28,'mid',4.5,'deep');
    b.rod([x,h+1,-16],[x,h+1,8],8.3,'wire',10);
    b.rod([x+s*4,h,-15],[x+s*4,h,8],8.1,'mid',10);
  }
  b.rod([x+s*9,h,-4],[x+s*13.4,h,-4],6.8,'coal',8,5.63);
  b.rod([x+s*13.4,h,-4],[x+s*13.78,h,-4],3.7,'fire',5);
}
function kit(b,design,h){
  const y=h-6;
  b.box(0,y-3,11,30,26,8,'shade',2.52,'deep');
  if(design==='vial'||design==='pump'){
    for(const s of [-1,1]){
      const at=k=>[s*8,y+k,15.2];
      b.rod(at(-14),at(10),5.55,design==='pump'?'coal':'glass',9);
      for(const q of [-1,1]){
        b.rod(at(q*10-3),at(q*10),5.9,'brass',9);
        b.rod(at(q*10-4),at(q*10-3),5.84,'wire',9);
      }
      for(let i=0;i<3;i++)b.box(s*8,y+i*4-5,20.78,4.75,2.1,1,'fire',0);
      if(design==='pump')b.rod(at(11),[s*17,h+3,7],2.65,'wire',6);
    }
  }else if(design==='silk'){
    for(let i=-1;i<=1;i++)b.rod([i*9,y+8,11],[i*11,y-13,16],6.4,'mid',5,7.5);
    for(const s of [-1,1])b.rod([s*14,y+3,18],[0,y-11,23],1.95,'wire',5);
  }else if(design==='roll'){
    b.rod([-21,y+2,15],[21,y+2,15],7.3,'wire',10);
    for(const s of [-1,1])b.rod([s*9,y+2,15],[s*14,y+2,15],7.8,'deep',10);
    b.box(0,y-11,15,22,10,7,'mid',2,'brass');
  }else{
    b.box(0,y-3,14,27,24,7,'rim',2,'mid');
    if(design==='battery'){
      b.box(0,y-3,17.4,22,18,2,'ink',0);
      for(let i=0;i<4;i++)b.box(0,y+3-i*4,18.55,16,2.15,1,i===3?'brass':'fire',0);
    }else{
      b.rod([0,y-3,16],[0,y-3,20],12,'mid',6,9.2);
      for(const s of [-1,1])b.rod([s*6,y,21],[0,y-6,21],1.57,'fire',5);
    }
  }
}

export function ridingSuit(b,p){
  harness(b,p);
  for(const s of [-1,1])pad(b,p.pad,p.span*s/2,p.height-36,s);
  kit(b,p.back,p.height-36);
}

export function sleeve(b,length,fore){
  const at=y=>[0,y,0];
  const r=fore?8.2:9.2;
  b.rod(at(-1),at(length+1),r,fore?'mid':'deep',9,r*.89);
  const top=fore?length-7:9;
  for(let i=0;i<2;i++)b.rod(at(top+i*4-4),at(top+i*4-2),r+.6,i?'brass':'wire',9);
  b.rod(at(2),at(6),r+.52,fore?'shade':'accent',9);
  if(fore){
    b.box(0,length*.47,6.1,11,16,4,'shade',1.7,'rim');
    b.box(0,length*.47,8.35,5,9,.84,'gem',0);
  }else b.bead(0,length,0,9.14,'shade');
}

export const grip=s=>[s*20,6,0];
export function raceWheel(b){
  const r=Math.hypot(20,6);
  const at=i=>[r*Math.cos(i*tau/20),r*Math.sin(i*tau/20),0];
  for(let i=0;i<20;i++)b.rod(at(i),at(i+1),2.6,i===4||i===5?'accent':'ink',6);
  for(const s of [-1,1]){
    b.rod([0,0,0],grip(s),2.89,'brass',5,1.96);
    b.box(s*20,6,0,12,14,12,'shade',3.65,'mid');
    for(let i=0;i<4;i++){
      const y=2+i*2.85,x=s*(19.8-.27*(y-6));
      b.rod([x+4.82*s,y,-2.61],[x-3.85*s,y,-5.7],1.61,'rim',6);
      b.rod([x-3.71*s,y,-5.65],[x-5.24*s,y,.2],1.53,'wire',6);
    }
    b.rod([s*22,12,3],[s*14.64,9,1],2.42,'mid',7);
    b.box(s*20,6,6,7.44,7.55,2,'brass',.82,'rim');
    b.box(s*20,6,7.15,4,4,.9,'gem',0);
  }
  b.rod([0,-20,0],[0,0,0],2.74,'brass',6);
  b.rod([0,0,-13],[0,0,0],4.7,'ink',8,6.45);
  b.rod([0,0,0],[0,0,4],7.71,'mid',8,7.4);
  b.rod([0,0,4],[0,0,5],4.68,'fire',5);
}
