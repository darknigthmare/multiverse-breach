// The pilot looks down -Z. These are real convex sections of the shell,
// front optics and back plate, visible in the chase view and in reflections.
const tau=2*Math.PI;
function shell(part,w){
  const ring=(y,a,b,z=0)=>Array.from({length:16},(_,i)=>{
    const t=(i+.5)*tau/16;
    return [Math.sin(t)*w*a,y,z+Math.cos(t)*b];
  });
  const a=ring(-23,.62,16,-3),b=ring(-19,.89,23,-3),c=ring(-11,.998,26,-2);
  const d=ring(9,1,27,-1),e=ring(13,.973,26),f=ring(21,.753,22,1);
  const g=ring(25,.44,13,1);
  part.loft([a,b,c],'shade','mid','deep');
  part.loft([c,d],'deep');
  part.loft([d,e],'rim');
  part.loft([e,f,g],'mid','mid','wire');
  // Raised median stripe. Ends slope with the helmet so the crown
  // always contacts its shell, including on the smallest racing kit.
  for(const s of [-1,1]){
    part.rod([s*6,10,24],[s*5,21,21],1.9,'accent',5);
    part.rod([s*5,21,21],[s*4,25,11],1.8,'accent',5);
    part.rod([s*4,25,11],[s*4,25,-12],1.45,'accent',5);
    part.rod([s*4,25,-12],[s*5,14,-24],1.80,'accent',5);
    const at=(d,y=0,z=2)=>[s*(w+d),y,z];
    part.rod(at(-4),at(1),10,'ink',10);
    part.rod(at(1),at(3),8.4,'brass',10,7.8);
    part.rod(at(3),at(3.55),6,'coal',8);
    part.rod(at(3.55),at(4),3.7,'fire',8);
    part.rod(at(-5,-12,-6),[s*10,-19,-25],3.2,'mid',5,4.4);
    part.rod(at(-6,-9,-7),[s*10,-16,-26],1.3,'wire',5);
  }
  part.box(0,-16,-26,21,9,7,'shade',1.8,'rim');
  for(const k of [-1,0,1])part.box(5.5*k,-16,-29.65,2.4,4,.65,'ink',0);
}
function face(part,w,type){
  // A cylindrical reflecting screen can still be read from either side.
  const at=(a,y,d)=>[Math.sin(a)*(w+d),y,-1-Math.cos(a)*(27.5+d)];
  function wrap(l,r,top,bottom,d,color,n=8){
    for(let i=0;i<n;i++){
      const a=l+(r-l)*i/n,b=l+(r-l)*(i+1)/n;
      part.quad(at(a,top,d),at(b,top,d),at(b,bottom,d),at(a,bottom,d),color);
    }
  }
  wrap(-1.3,1.3,10,-11,1,'ink',16);
  if(type==='port'||type==='lens'){
    for(const s of [-1,1]){
      const mid=s*12;
      if(type==='port'){
        const at=z=>[mid-s*(z+29)*.34,0,z];
        part.rod(at(-20),at(-28),11.31,'brass',12,11.67);
        part.rod(at(-28),at(-29),9.33,'deep',12);
        part.rod(at(-29),at(-30),8.51,'glass',12,7.16);
        part.rod(at(-30),at(-30.8),6.82,'gem',10,5.67);
        part.rod([mid-3,3,-30],[mid-3,3,-32],2.42,'bright',8);
      }else{
        part.rod([s*11,0,-24],[s*21,0,-18],4.7,'coal',7);
        part.rod([s*13,1,-26],[s*18,1,-22],1.4,'fire',5);
      }
    }
    if(type==='port')return;
    part.rod([0,0,-24],[0,0,-30],13,'rim',12,12);
    part.rod([0,0,-30],[0,0,-32],10,'ink',12,9);
    part.rod([0,0,-32],[0,0,-33],7.4,'glass',12,6);
    part.rod([0,0,-33],[0,0,-34],5,'fire',10);
    part.rod([-2,2,-33],[-2,2,-35],2.4,'core',7);
    return;
  }
  const split=type==='split',slit=type==='slit',mask=type==='mask';
  const h=slit?4.8:type==='band'?6.1:8.7;
  for(const s of [-1,1]){
    const x=split?.11:0,l=s<0?-1.179:x,r=s<0?-x:1.179;
    wrap(l,r,h,-h,2.2,'glass');
    wrap(l,r,h,h-2.61,2.7,'gem');
    wrap(l,r,1.3-h,-h,2.7,'accent');
    if(mask||slit){
      wrap(s<0?-.75:.225,s<0?-.225:.75,1.71,-1.7,3.55,'fire',4);
    }else{
      const k=s<0?-.67:.86;
      part.quad(at(k,h-2.6,3),at(k+.184,h-2.6,3),
        at(k-.021,1-h*.67,3),at(k-.206,1-h*.67,3),s<0?'bright':'rim');
    }
  }
  if(mask||split){
    part.box(0,-1,-30,6,21,4,'brass',1,'mid');
    part.rod([0,6,-31],[0,6,-33],2.6,'gem',4);
  }
}

// Five by five enamel pixels are the maker's own stamp, with the same
// reading direction as the tail of the car. A row is one raised plate.
function raceBadge(part,mark){
  part.box(0,-1,25.9,24,24,5.4,'brass',2.4,'rim');
  part.box(0,-1,28.6,21,21,.58,'ink',0);
  for(let y=0;y<5;y++)for(let x=0;x<5;){
    if(!(mark[y]&(16>>x))){x++;continue;}
    const start=x++;
    while(x<5&&(mark[y]&(16>>x)))x++;
    part.box((start+x-5)*1.78,6.12-y*3.56,29.3,(x-start)*3.56-.15,3.43,1,'fire',0);
  }
}

// A fin is a solid wedge. Its broad face follows a curved spine. The two
// end sections have nonzero area so the exported normal is always defined.
function crown(part,w,kind){
  const blade=(path,wide,deep,tone='mid',edge='brass')=>{
    const sections=path.map(([x,y,z,scale=1])=>[
      [x-wide*scale,y,z+deep*scale],[x+wide*scale,y,z+deep*scale],
      [x+wide*scale,y,z-deep*scale],[x-wide*scale,y,z-deep*scale]
    ]);
    part.loft(sections,tone,edge);
  };
  if(kind==='keel'||kind==='blade'){
    const tall=kind==='blade';
    for(let i=0;i<5;i++){
      const z=8*i-16,top=33+(tall?i*2:(i<3?i:4-i)*4);
      blade([[0,19,z],[0,26,z],[0,top,z+(tall?11:3),.65]],tall?2.36:4.7,4.2,'mid',i%2?'accent':'brass');
    }
    return;
  }
  if(kind==='orbit'){
    const rim=i=>[22*Math.cos(i*tau/15),30+6*Math.sin(i*tau/15),21*Math.sin(i*tau/15)];
    for(let i=0;i<15;i++)part.rod(rim(i),rim(i+1),1.4,i%3?'wire':'brass',5);
    for(const s of [-1,1])part.rod([s*17,13,9],[s*18,33,12],1.6,'brass',6);
    part.bead(...rim(3),4.6,'fire');
    return;
  }
  if(kind==='battlement'){
    part.box(0,22,0,w*1.35,9,27,'shade',2,'mid');
    for(let i=-1;i<=1;i++){
      part.box(i*12,28,2,8,7,23,'mid',1.76,'brass');
      part.box(i*12,29,13.3,4,2,1.3,'fire',0);
    }
    return;
  }
  if(kind==='fan'||kind==='crown'){
    const high=kind==='fan';
    for(let i=-3;i<=3;i++){
      const x=i*(high?9:7),h=high?42-i*i*.94:32+7*((i+4)%2);
      blade([[x*.52,18,0],[x*.77,26,1],[x,h,high?6:1,high?1:.27]],
        high?4:3.58,high?2.8:4.7,'brass',i%2?'mid':high?'accent':'wire');
    }
    part.rod([0,24,0],[0,24,-7],6.26,'brass',8,5.51);
    part.rod([0,24,-7],[0,24,-8],4.6,'gem',4);
    return;
  }
  if(kind==='cowl'){
    for(const d of [-1,1]){
      part.rod([d*(w-1),0,1],[d*16,18,4],5.42,'mid',8);
      part.rod([d*16,18,4],[0,26,14],8.3,'deep',7);
      part.rod([d*(w-1),0,-5],[d*13,21,-12],2.96,'wire',6);
    }
    blade([[0,20,7],[0,27,15,.84],[0,33,30,.19]],19,16,'deep','mid');
    part.bead(0,33,30,3.54,'brass');
    return;
  }
  if(kind==='gem'){
    for(let i=-1;i<=1;i++){
      const x=i*14;
      blade([[x,17,5,.65],[x,25,5],[x*1.24,32,7,.7],[x*1.37,i?36:43,9,.12]],
        7.24,6.42,i?'accent':'gem','wire');
    }
    return;
  }
  for(const s of [-1,1]){
    const x=s*(w-3);
    switch(kind){
      case 'fin':
        for(let i=0;i<3;i++){
          const z=7*i-6;
          blade([[x,7,z],[x*1.06,15,z],[x*1.38,29-i*4,17+z,.28]],2.66,5.73,'mid',i%2?'accent':'brass');
        }
        part.rod([x,8,-10],[x*1.39,29,11],1.33,'wire',6,.87);
        break;
      case 'tusk':
        part.rod([x,6,0],[x*1.47,17,3],7.75,'brass',7,6.37);
        part.rod([x*1.47,17,3],[x*1.51,30,1],6.51,'rim',7,4.1);
        part.rod([x*1.51,30,1],[x*1.44,40,-7],4.25,'wire',7,.6);
        break;
      case 'wing':
        for(let i=0;i<3;i++){
          const at=[s*(w-2),7-i*4,i*6-7];
          part.rod(at,[s*(w+15-2*i),27-i*6,7+8*i],5.15,i===1?'accent':'wire',5,.83);
        }
        break;
      case 'reed':
      case 'radio': {
        const lantern=kind==='reed';
        const end=[s*(w+(lantern?5:-1)),(s>0?36:lantern?36:24),lantern?-9:9];
        part.rod([x,1,1],[s*w,13,2],3.7,'coal',6);
        part.rod([s*w,12,2],end,1.41,'brass',6,.92);
        if(lantern)part.bead(...end,4.55,'fire');
        else{
          part.box(...end,4,11,5,'ink',1.67,'brass');
          part.box(end[0],end[1],end[2]+2.5,2.4,6,.83,'fire',0);
        }
        break;
      }
      case 'rail':
        part.rod([s*14,15,-18],[s*14,25,-9],3.5,'brass',5);
        part.rod([s*14,25,-9],[s*14,23,17],3.5,'brass',5);
        part.rod([s*14,23,17],[s*14,11,22],3.5,'mid',5);
        break;
      case 'vent':
        part.rod([x,3,7],[x,24,9],6.82,'coal',9,5.47);
        part.rod([x,20,9],[x,26,9],6.7,'brass',8);
        part.rod([x,26,9],[x,26.5,9],4,'ink',8);
        for(let i=0;i<3;i++)part.box(x,26.67,i*2.7+6.3,6,.65,1,'wire',0);
        break;
      case 'frond':
        for(let i=0;i<3;i++){
          const run=(i-1)*12;
          blade([[s*9,19,run,.41],[s*(17+i*2),28-i,run],[s*(21+i*4),37-i*3,run+7,.13]],
            6.93,6.25,'mid',i===1?'gem':'accent');
        }
        break;
      case 'ears':
        blade([[s*16,15,0],[s*21,25,-1,.87],[s*26,39,2,.07]],11.6,6,'mid','deep');
        blade([[s*17,19,-6],[s*22,26,-6,.68],[s*24,34,-1,.14]],6.8,1.57,'gem','wire');
        break;
    }
  }
}

export function ridingHelmet(part,profile,mark){
  shell(part,profile.width);
  raceBadge(part,mark);
  face(part,profile.width,profile.optic);
  crown(part,profile.width,profile.crown);
}
