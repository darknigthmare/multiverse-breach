import {meshBuilder,addBox,addTriangle,addQuad,addCylinder,addSphere,beam} from './kartMeshPrimitives.js';
import {colorRgba,tint} from './kart3DMath.js';

const tau=2*Math.PI;
const mix=(from,to,n)=>{
  const a=colorRgba(from),b=colorRgba(to);
  return a.map((v,i)=>v+(b[i]-v)*n);
};

// Solid leaves never use transparency. Pack the bending weight as negative
// alpha on the existing float buffer. The colour and depth shaders see the
// same weight, and the polished housings and trackside lights keep alpha >= 0.
export function markLeaves(mesh,start,y,h,flex=1){
  for(let i=start;i<mesh.positions.length;i+=3){
    const t=Math.max(0,Math.min(1,((mesh.positions[i+1]-y)/h-.12)/.88));
    mesh.colors[i*4/3+3]=-1-t*t*flex;
  }
}

// A folded, lobed canopy with different light on the upper and lower
// surfaces. Its ridges follow the branch, rather than a fixed world grid.
function crown(mesh,at,rx,ry,rz,angle,bottom,top,n=7){
  const [x,y,z]=at;
  const skyline=[x+.15*rx*Math.sin(angle),y+ry,z+.12*rz*Math.cos(angle)];
  const base=[x,y-ry*.68,z];
  const edge=(i,k)=>{
    const a=angle+i*tau/n+k*.16;
    const r=(.89+.12*Math.cos(3*a+angle))*(k?.8:1);
    return [x+rx*r*Math.cos(a),y+ry*((k?.56:-.11)+Math.sin(a*4+angle)*.18),z+rz*r*Math.sin(a)];
  };
  const shade=tint(bottom,.76),half=mix(bottom,top,.46);
  let lower=edge(0,0),upper=edge(0,1);
  for(let i=1;i<=n;i++){
    const a=edge(i,0),b=edge(i,1);
    addTriangle(mesh,base,lower,a,shade);
    addTriangle(mesh,lower,upper,a,i%2?bottom:half);
    addTriangle(mesh,upper,b,a,i%2?half:bottom);
    addTriangle(mesh,upper,skyline,b,i%2?top:half);
    lower=a;upper=b;
  }
}

function frond(mesh,root,h,a,stretch,bend,leaf,light){
  const at=(d,k=0,ridge=0)=>{
    const r=d*stretch;
    const width=k*.075*Math.sin(d*Math.PI);
    const y=.18*Math.sin(d*Math.PI*.96)-bend*d*d+ridge;
    return [root[0]+(Math.cos(a)*r-Math.sin(a)*width)*h,root[1]+h*y,
      root[2]+(Math.sin(a)*r+Math.cos(a)*width)*h];
  };
  // A central blade and open leaflet gaps keep the back rows visible.
  for(let i=0;i<4;i++){
    const t=i*.25,b=t+.25;
    for(const dir of [-1,1]){
      const mid=at(t,0,.014),end=at(b,0,.014);
      const points=[mid,at(t+.1,dir),at(b,dir*.44),end];
      if(dir<0)points.reverse();
      addQuad(mesh,...points,dir===1?light:leaf);
      if(i>0&&i<3){
        const edge=[at(t-.035),at(t+.27,dir*1.35,-.054),at(t+.11)];
        if(dir<0)edge.reverse();
        addTriangle(mesh,...edge,dir===1?leaf:light);
      }
    }
  }
}

// Ferns put opposing pairs of leaflets on a curved stem, with the newest
// fronds upright at the centre. They share no trunk or crown with the palms.
function fern(mesh,at,h,phase,leaf,light){
  for(let i=0;i<8;i++){
    const a=phase+i*2.4,young=i>=6;
    const spread=young?.18:.39+.037*Math.sin(a);
    const height=young?.77+.06*Math.sin(i):.36+.12*Math.cos(i*3+phase);
    const stem=(t,side=0,rise=0)=>{
      const lift=height*Math.sin(t*(young?1.5:2.36))+rise;
      const p=at(a,lift,t*spread);
      return [p[0]-Math.sin(a)*side*h,p[1],p[2]+Math.cos(a)*side*h];
    };
    for(let j=0;j<7;j++){
      const u=j/7,v=u+1/7;
      addQuad(mesh,stem(u,-.009),stem(u,.009),stem(v,.009),stem(v,-.009),light);
      if(!j)continue;
      for(const d of [-1,1]){
        const b=d*.087*Math.sin(u*Math.PI*.91);
        const point=stem(u+.138,b,-.022);
        const crease=stem(u+.096,b*.49,.009);
        const l=d>0?stem(u):stem(v),r=d>0?stem(v):stem(u);
        addTriangle(mesh,l,point,crease,j%2?light:leaf);
        addTriangle(mesh,crease,point,r,leaf);
        addTriangle(mesh,l,crease,r,light);
      }
    }
  }
}

function strata(mesh,at,h,phase,kind,leaf,tip,stone,frame){
  for(let j=0;j<3;j++){
    const a=phase+j*2.094;
    const [x,y,z]=at(a,0,j?.225:0);
    const height=h*(1-j*.21),r=h*(j?.102:.124);
    if(kind==='stack'){
      // One continuous sleeve. Horizontal breaks share their edge with
      // the next section instead of tessellating invisible cylinder lids.
      const profile=[[0,1.08],[.1,1.03,frame],[.14,1.03,tip],[.15,.97,frame],
        [.66,.81,stone],[.69,.84,frame],[.73,.84,tip],[.76,.79,frame],
        [.95,.73,stone],[1,.81,frame],[1,.63,tip]];
      for(let v=0;v<6;v++){
        const point=(n,[t,scale])=>[x+Math.cos(n*tau/6+a)*r*scale,y+height*t,z+Math.sin(n*tau/6+a)*r*scale];
        for(let l=1;l<profile.length;l++){
          const prev=profile[l-1],next=profile[l];
          addQuad(mesh,point(v,prev),point(v,next),point(v+1,next),point(v+1,prev),next[2]);
        }
        addTriangle(mesh,point(v,profile.at(-1)),[x,y+height,z],point(v+1,profile.at(-1)),'#142034');
      }
      beam(mesh,[x-r,y,z-r*.45],[x-r*.74,y+height*.94,z-r*.35],r*.094,frame);
      continue;
    }
    const basalt=kind==='basalt';
    const tilt=(basalt?.04:.114)*Math.cos(1.7*a);
    const point=(n,t,rho=1)=>{
      const v=n*tau/6+a,l=t*h*tilt;
      return [x+l*Math.cos(a)+Math.cos(v)*r*rho,y+t*height,z+l*Math.sin(a)+Math.sin(v)*r*rho];
    };
    for(let i=0;i<6;i++){
      const lo=point(i,0),b=point(i+1,0),tone=tint(leaf,.68+i%3*.17);
      if(basalt){
        const top=n=>.83+.08*Math.sin(n*tau/3+phase);
        const seam=n=>.49+.085*Math.cos(n*tau/6+a);
        const p=point(i,top(i)),q=point(i+1,top(i+1));
        const l=point(i,seam(i),.89),u=point(i+1,seam(i+1),.89);
        const v=point(i,seam(i)+.027),w=point(i+1,seam(i+1)+.027);
        addQuad(mesh,lo,l,u,b,tone);
        addQuad(mesh,l,v,w,u,i%2?tip:'#fc8341');
        addQuad(mesh,v,p,q,w,i%2?leaf:stone);
        addTriangle(mesh,p,point(0,.92,0),q,i%2?frame:tone);
      }else{
        const p=point(i,.7,.9),q=point(i+1,.7,.9),peak=point(i,1,0);
        const left=point(i,.12,.58),right=point(i+1,.12,.58);
        addQuad(mesh,lo,left,right,b,stone);
        addTriangle(mesh,left,p,q,i%2?leaf:mix(leaf,tip,.46));
        addTriangle(mesh,q,right,left,tone);
        addTriangle(mesh,p,peak,q,i%2?tip:mix(tip,'#ffffff',.4));
        if(i%2===0)addTriangle(mesh,point(i,.27,.74),point(i,.71,.92),point(i+.18,.64,.92),'#fff7dd');
      }
    }
  }
}

export function grovePlant(mesh,plan,x,y,z,h,phase){
  const {planting:kind,stone}=plan;
  const bloom=kind==='blossom',snow=plan.theme==='snow';
  const leaf=bloom?'#ca6184':tint(plan.leaf,.84+.24*Math.cos(phase));
  const tip=bloom?'#ffd4cf':tint(plan.tip,.93+.1*Math.sin(phase));
  const bark=kind==='birch'?'#d9cdb3':kind==='coral'?'#a6415b':'#62443d';
  const middle=mix(leaf,tip,.45);
  const low=tint(leaf,.68);
  const at=(angle,lift,radius)=>[x+Math.cos(angle)*radius*h,y+lift*h,z+Math.sin(angle)*radius*h];
  const start=mesh.positions.length;
  if(kind==='voxel'){
    addBox(mesh,x,y,z,h*.13,h*.74,h*.13,bark);
    addBox(mesh,x,y+h*.37,z,h*.64,h*.41,h*.64,leaf);
    addBox(mesh,x,y+h*.78,z,h*.43,h*.21,h*.43,middle);
    for(let i=0;i<4;i++)addBox(mesh,...at(phase+i*1.571,.54+.053*i,.27),h*.17,h*.21,h*.17,i%2?low:tip);
    markLeaves(mesh,start,y,h,0);
    return;
  }
  if(kind==='prism'||kind==='basalt'||kind==='stack'){
    strata(mesh,at,h,phase,kind,leaf,tip,stone,plan.frame);
    return;
  }
  if(kind==='cypress'||kind==='fir'){
    const slim=kind==='cypress';
    addCylinder(mesh,x,y,z,h*.051,h*.76,bark,6,h*.022);
    for(let j=0;j<4;j++){
      const lift=.19+j*.165,spread=(slim?.178:.349)*(1-j*.159);
      const peak=at(phase,lift+.31,0);
      const light=snow?mix(tip,'#fefaff',.28):mix(leaf,tip,.29+j*.133);
      const dark=tint(leaf,.69+j*.12);
      const n=slim?7:9;
      for(let i=0;i<n;i++){
        const a=i*tau/n+phase+j*1.76,b=a+tau/n,m=(b+a)/2;
        const l=at(a,lift+.102,spread*.62),r=at(b,lift+.102,spread*.62);
        const point=at(m,lift+Math.cos(m*3)*.035,spread);
        const ridge=at(m,lift+.16,spread*.68);
        addTriangle(mesh,l,peak,ridge,light);
        addTriangle(mesh,ridge,peak,r,i%2?middle:light);
        addTriangle(mesh,point,l,ridge,snow?light:dark);
        addTriangle(mesh,point,ridge,r,snow?middle:leaf);
        addTriangle(mesh,at(m,lift+.044,0),l,point,low);
        addTriangle(mesh,at(m,lift+.044,0),point,r,low);
      }
    }
    addCylinder(mesh,x,y+h*.72,z,h*.088,h*.31,tip,6,0);
  }else if(kind==='fern'){
    fern(mesh,at,h,phase,leaf,middle);
  }else if(kind==='palm'){
    const trunk=.774;
    const knee=at(phase,trunk*.5,.014),top=at(phase,trunk,.076);
    beam(mesh,[x,y,z],knee,h*.042,bark);
    beam(mesh,knee,top,h*.031,bark);
    for(let i=0;i<4;i++){
      const p=at(phase,i*.088+.055,i*.003);
      addCylinder(mesh,...p,.061*h,.056*h,i%2?'#a8754d':'#88583d',6,h*.045);
    }
    for(let i=0;i<10;i++){
      const a=i*2.4+phase;
      frond(mesh,top,h,a,.31+.089*Math.cos(i*.54),.185+.15*Math.sin(i+phase),
        i%2?leaf:low,i%3?middle:tip);
    }
    for(let i=0;i<3;i++)addSphere(mesh,...at(i*2+phase,trunk-.02,.071),h*.043,h*.058,h*.043,'#bc8747',5,3);
  }else if(kind==='coral'){
    for(let i=0;i<5;i++){
      const a=phase+i*1.257;
      const arm=at(a,.34,.21),top=at(a,.67+.25*Math.sin(a),.28);
      beam(mesh,[x,y,z],arm,.05*h,bark);
      beam(mesh,arm,top,.038*h,leaf);
      const fork=at(a+.4,.57+.2*Math.sin(a),.35);
      beam(mesh,arm,fork,h*.021,middle);
      addSphere(mesh,...top,h*.064,h*.105,h*.064,tip,5,3);
      addSphere(mesh,...fork,h*.037,h*.05,h*.037,middle,4,3);
    }
  }else{
    const pale=kind==='birch';
    addCylinder(mesh,x,y,z,h*.057,h*.71,bark,6,h*.022);
    if(pale)for(let i=0;i<3;i++)addCylinder(mesh,x,y+h*(.12+i*.113),z,h*(.053-i*.006),h*.016,'#5d5056',5);
    for(let i=0;i<5;i++){
      const angle=phase+i*2.4,level=.53+i*.085+(pale?.035:0);
      const end=at(angle,level,i===4?.053:.217);
      beam(mesh,[x,y+h*(level-.24),z],end,.017*h,bark);
      const r=h*(.198+i*.007)*(pale?.79:1);
      const light=bloom?tip:mix(leaf,tip,.42+i*.092);
      crown(mesh,end,r*1.07,r*(pale?1.27:.89),r,angle,i>2?leaf:low,light,7);
      if(bloom||kind==='plane'){
        for(let j=0;j<4;j++){
          const dot=at(angle+.45*(j-1),level+.064+.026*Math.sin(j),i===4?.17:.35);
          addTriangle(mesh,dot,[dot[0]+h*.04,dot[1]+h*.055,dot[2]],[dot[0],dot[1],dot[2]+h*.06],j%2?tip:'#fff1d2');
        }
      }
    }
  }
  markLeaves(mesh,start,y,h,kind==='coral'?.32:kind==='palm'?.93:kind==='fern'?.44:.68);
}

export const groveKinds=['tree','voxel-tree','palm'];
export function plantedLot(mesh,plan,lot,h){
  const {kind,x,z}=lot;
  const planting=kind==='voxel-tree'?'voxel':kind==='palm'?'palm':
    ['birch','plane','fir','cypress','blossom'].includes(plan.planting)?plan.planting:'plane';
  const phase=(plan.seed%97+(x||0)*.021+(z||0)*.01)%tau;
  grovePlant(mesh,{...plan,planting},0,0,0,h,phase);
}

// A single model build works for the perspective road and the art book.
export function groveMesh(plan,variant){
  const mesh=meshBuilder();
  const turn=((plan.seed||0)%65536)/65536;
  grovePlant(mesh,plan,0,0,0,100,(variant/6+turn)*tau+.21);
  return mesh;
}
