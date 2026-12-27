import { colorRgba, cross3, normalize3, tint } from './kart3DMath.js';
import { addQuad, addTriangle, addBox, addCylinder, addSphere } from './kartMeshPrimitives.js';
import { project, distanceFromTrack } from './kartTopography.js';

// Closed rectangular beam with a pair of facets oriented to the light.
function beam(mesh,a,b,r,color) {
  const d=normalize3(b.map((v,i)=>v-a[i]));
  const x=normalize3(cross3(d,Math.abs(d[1])>.9?[0,0,1]:[0,1,0]));
  const z=cross3(d,x);
  const corners=p=>[[1,1],[-1,1],[-1,-1],[1,-1]].map(([u,v])=>p.map((n,i)=>n+r*(u*x[i]+v*z[i])));
  const near=corners(a),far=corners(b);
  for(let i=0;i<4;i++)addQuad(mesh,near[i],near[(i+1)%4],far[(i+1)%4],far[i],color);
  addQuad(mesh,...near.reverse(),color);
  addQuad(mesh,...far,color);
}
const form=(terrain,span)=>(u,v,h=0)=>{
  const [x,z]=project(span,u,v);
  return [x,terrain(x,z)+h,z];
};

export function addBridge(mesh,terrain,environment){
  const {bridge:b,frame,stone,coastal}=terrain.plan;
  const at=form(terrain,b),half=b.span/2,accent=environment.accent;
  const n=2*Math.ceil(half/16),w=b.margin;
  for(const sign of [-1,1]){
    const side=sign*w;
    const edge=(u,h,offset=0)=>at(u,side+sign*offset,h);
    for(let i=0;i<=n;i++){
      const u=b.span*(i/n-.5);
      const tower=i===0||i===n;
      const base=edge(u,-2);
      const foot=coastal?-6:terrain.bed(base[0],base[2])-8;
      if(tower||i%3===0){
        addCylinder(mesh,base[0],Math.min(foot,base[1]-2),base[2],tower?7:4,Math.max(3,base[1]-foot+1),stone,6,tower?5:3);
      }
      if(tower){
        const h=({cable:82,truss:36,viaduct:47,trestle:26})[b.kind];
        beam(mesh,edge(u,-6),edge(u,h),4.3,frame);
        beam(mesh,edge(u,h-7),edge(u,h-4),5.2,stone);
        beam(mesh,edge(u,h),edge(u,h+3),4.8,accent);
        beam(mesh,edge(u,3,-4.5),edge(u,h-12,-4.5),.85,accent);
      }else beam(mesh,edge(u,-4),edge(u,10),1.6,frame);
      if(!i)continue;
      const prev=u-b.span/n;
      for(const [h,r,color] of [[-2.8,3,stone],[5,.55,environment.shoulder],[10,1.3,frame]]){
        beam(mesh,edge(prev,h),edge(u,h),r,color);
      }
      // A walkway and the underside close the gap between kerb and rail.
      addQuad(mesh,edge(prev,-.65,-13),edge(u,-.65,-13),edge(u,-.65),edge(prev,-.65),i%2?stone:tint(stone,1.13));
      addQuad(mesh,edge(prev,-2),edge(u,-2),edge(u,-8),edge(prev,-8),frame);
      if(b.kind==='cable'||b.kind==='trestle'){
        const cable=v=>edge(v,14+(b.kind==='cable'?61:8)*(v/half)**2);
        beam(mesh,cable(prev),cable(u),1.35,frame);
        if(!tower)beam(mesh,edge(u,9),cable(u),.6,accent);
      }else if(b.kind==='truss'){
        beam(mesh,edge(prev,31),edge(u,31),1.85,frame);
        beam(mesh,edge(prev,i%2?11:31),edge(u,i%2?31:11),1.5,frame);
      }else{
        const arch=v=>edge(v,15+25*Math.sqrt(Math.max(0,1-(v/half)**2)));
        beam(mesh,arch(prev),arch(u),2.6,frame);
        if(!tower)beam(mesh,edge(u,9),arch(u),.93,stone);
      }
    }
  }
  for(const u of [-half,0,half])beam(mesh,at(u,-w,-6),at(u,w,-6),2.2,stone);
  if(b.kind==='cable'){
    for(const u of [-half,half]){
      beam(mesh,at(u,-w,79),at(u,w,79),2.4,frame);
      beam(mesh,at(u,-w,76),at(u,w,76),.65,accent);
    }
  }
}

// The cap has its own range so the overhead camera can look into the tunnel.
// Even a jumping vehicle clears the ribs. Nothing is added to collision data.
export function addTunnel(mesh,terrain,environment){
  const {tunnel:b,frame,stone,leaf,tip}=terrain.plan;
  const at=form(terrain,b),w=b.margin;
  const count=Math.max(4,Math.ceil(b.span/23));
  const wood=b.kind==='roots',glass=['glass','prism','ice'].includes(b.kind);
  const round=['brass','roots','vault','breakwater'].includes(b.kind);
  const wall=wood?'#473736':stone,brace=wood?'#8f7748':frame;
  const trim=b.kind==='ice'?'#d8f6ff':b.kind==='brass'?'#ffcd70':environment.accent;
  const shape=round
    ? [[-1,-9],[-1,48],[-.93,72],[-.71,91],[-.38,105],[0,110],[.38,105],[.71,91],[.93,72],[1,48],[1,-9]]
    : [[-1,-9],[-1,61],[-.72,93],[-.2,104],[.2,104],[.72,93],[1,61],[1,-9]];
  const arches=[];
  for(let i=0;i<=count;i++){
    const u=b.span*(i/count-.5);
    const rim=i===0||i===count;
    const ring=shape.map(([v,h])=>at(u,v*w,h));
    const previous=arches.at(-1);
    arches.push(ring);
    for(let j=1;j<ring.length;j++){
      const a=ring[j-1],p=ring[j];
      beam(mesh,a,p,rim?4.7:1.75,rim?brace:i%2?wall:brace);
      if(!previous)continue;
      const foot=j===1||j===ring.length-1;
      const skylight=!foot&&(glass||wood&&i%2===1||j===Math.floor(ring.length/2)&&i%3===0);
      if(!skylight)addQuad(mesh,previous[j-1],a,p,previous[j],tint(wall,.78+.13*((i+j)%3)));
      else if(glass){
        // Leave glass panes open at the centre to catch light on the railings.
        if(j<=2||j>=ring.length-2)addQuad(mesh,previous[j-1],a,p,previous[j],colorRgba(trim,.23));
      }
      if(j===2||j===ring.length-3||j===Math.floor(ring.length/2)){
        beam(mesh,previous[j],p,1.15,trim);
      }
    }
    for(const sign of [-1,1]){
      const light=(v,h)=>at(v,w*sign-5*sign,h);
      if(i){
        const last=u-b.span/count;
        beam(mesh,light(last,8),light(u,8),2.6,brace);
        beam(mesh,light(last,12),light(u,12),.9,trim);
        if(!glass)beam(mesh,light(last,39),light(u,39),.72,trim);
      }
      if(rim){
        beam(mesh,light(u,14),light(u,38),1.75,trim);
        const point=at(u,w*sign,48);
        addCylinder(mesh,...point,5.9,4,trim,8);
      }
    }
    if(wood)for(let k=0;k<5;k++){
      const p=ring[3+k];
      addSphere(mesh,...p,12,9+i%3*3,14,k%3?leaf:tip,6,3);
    }
    if(b.kind==='brass'&&rim)for(const p of ring.slice(2,-2))addSphere(mesh,...p,6,6,6,trim,6,3);
    if(b.kind==='basalt'&&rim)for(const p of ring.slice(2,-2))addCylinder(mesh,...p,7,-19,trim,5,.3);
  }
}

function plant(mesh,plan,x,y,z,h,phase){
  const {planting:kind,stone}=plan;
  const leaf=kind==='blossom'?'#ca7189':tint(plan.leaf,.84+.24*Math.cos(phase));
  const tip=kind==='blossom'?'#ffced2':tint(plan.tip,.93+.1*Math.sin(phase));
  const bark=kind==='birch'?'#bbb69d':kind==='coral'?'#99405d':'#5f493e';
  const rim=(angle,lift,radius)=>[x+Math.cos(angle)*radius*h,y+lift*h,z+Math.sin(angle)*radius*h];
  if(kind==='voxel'){
    addBox(mesh,x,y,z,h*.13,h*.74,h*.13,bark);
    addBox(mesh,x,y+h*.37,z,h*.64,h*.41,h*.64,leaf);
    addBox(mesh,x,y+h*.78,z,h*.43,h*.21,h*.43,tip);
  }else if(kind==='prism'||kind==='basalt'||kind==='stack'){
    for(let i=0;i<3;i++){
      const [px,,pz]=rim(phase+i*2,0,i===0?0:.18);
      const top=h*(1-i*.22);
      addCylinder(mesh,px,y,pz,h*.123,top,kind==='stack'?stone:leaf,6,kind==='stack'?h*.095:h*.051);
      addCylinder(mesh,px,y+top,pz,h*.095,h*(kind==='stack'?.06:.14),tip,6,kind==='stack'?h*.095:0);
      if(kind==='stack')addCylinder(mesh,px,y+top*.72,pz,h*.111,h*.073,plan.frame,6);
    }
  }else if(kind==='cypress'||kind==='fir'){
    addCylinder(mesh,x,y,z,h*.056,h*.56,bark,5,h*.03);
    for(let i=0;i<3;i++){
      const r=h*(.34-i*.062)*(kind==='fir'?1:.48);
      addCylinder(mesh,x,y+h*(.2+.19*i),z,r,h*.46,i===2?tip:i===1?leaf:tint(leaf,.77),7,0);
    }
  }else if(kind==='fern'||kind==='palm'){
    const trunk=kind==='palm'?.83:.25;
    const top=rim(phase,trunk,.09);
    beam(mesh,[x,y,z],top,h*.037,bark);
    for(let i=0;i<9;i++){
      const a=i*2.4+phase,peak=trunk+.09+.096*Math.sin(phase+i);
      const l=rim(a-.39,peak,.24),r=rim(a+.39,peak,.24);
      const end=rim(a,peak-.23+.11*Math.cos(i),.48);
      addTriangle(mesh,top,l,r,i%2?tip:leaf);
      addTriangle(mesh,r,l,end,i%2?leaf:tip);
    }
  }else if(kind==='coral'){
    for(let i=0;i<5;i++){
      const a=phase+i*1.257;
      const arm=rim(a,.34,.21),top=rim(a,.67+.25*Math.sin(a),.28);
      beam(mesh,[x,y,z],arm,.05*h,bark);
      beam(mesh,arm,top,.038*h,leaf);
      addSphere(mesh,...top,h*.064,h*.105,h*.064,tip,5,3);
    }
  }else{
    addCylinder(mesh,x,y,z,h*.057,h*.71,bark,6,h*.022);
    for(let i=0;i<3;i++){
      const r=h*(.24-.03*i),angle=phase+i*2.1;
      const crown=rim(angle,.8-i*.11,i?.21:0);
      if(i)beam(mesh,[x,y+h*.32,z],crown,.022*h,bark);
      addSphere(mesh,...crown,r*1.1,r,r,i===0?tip:i===1?leaf:tint(leaf,.76),6,4);
    }
  }
}

function insideWorks(plan,x,z,r){
  return [plan.bridge,plan.tunnel].some(b=>{
    const dx=x-b.x,dz=z-b.z;
    return Math.abs(dx*b.tx+dz*b.tz)<b.span*.5+r+6&&Math.abs(dz*b.tx-dx*b.tz)<b.margin+r+6;
  });
}

// Populate nearby banks, then the middle distance. No frame-by-frame random
// positions, no meshes in the lane, and no new collision proxies.
export function addKartLandscaping(mesh,terrain,environment){
  const p=terrain.plan;
  let seed=p.seed;
  const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  const close=environment.landmarks?.filter(l=>!l.y)||[];
  const plants=[];
  const grove=['forest','snow','castle','ruins'].includes(p.theme);
  const target=grove?68:40;
  for(let i=0;i<420&&plants.length<target;i++){
    const s=p.segments[i%p.segments.length];
    const h=(24+random()*54)*(p.theme==='ocean'?.74:1);
    const radius=h*.5;
    const side=random()>.48?-1:1;
    const offset=side*(p.half+15+radius+(i%3?58:198)*random());
    const [x,z]=project(s,(random()-.5)*s.length,offset);
    const d=distanceFromTrack(p,x,z);
    if(d<p.half+radius+13||insideWorks(p,x,z,radius))continue;
    if(close.some(l=>Math.hypot(l.x-x,l.z-z)<Math.max(l.width,l.depth)*.48*(l.scale||1)+radius*.44))continue;
    if(plants.some(q=>Math.hypot(q.x-x,q.z-z)<(q.radius+radius)*.58))continue;
    const y=terrain.bed(x,z);
    const base= p.coastal?Math.max(y,0):y;
    if(p.coastal&&y<1&&p.planting!=='coral'){
      addSphere(mesh,x,y*.15-3,z,radius*1.25,8,radius,environment.ground,7,4);
    }
    const phase=random()*Math.PI*2;
    plant(mesh,p,x,base-3,z,h,phase);
    plants.push({x,z,radius});
    if(grove||p.planting==='palm'){
      for(let j=0;j<3;j++){
        const a=phase+j*2.19,px=x+Math.sin(a)*radius*.56,pz=z+Math.cos(a)*radius*.56;
        const py=terrain.bed(px,pz);
        if(py>0)addSphere(mesh,px,py,pz,7,3+random()*6,6,j%2?p.tip:p.leaf,5,3);
      }
    }
  }
  // Clumps of blades and flowers make drift speed legible in peripheral vision.
  if(grove||['coast','desert','nexus','city'].includes(p.theme))for(let i=0;i<166;i++){
    const s=p.segments[i%p.segments.length];
    const [x,z]=project(s,(random()-.5)*s.length,(random()>.5?-1:1)*(p.half+14+random()*18));
    if(distanceFromTrack(p,x,z)<p.half+11||insideWorks(p,x,z,2))continue;
    const y=terrain.bed(x,z);
    if(p.coastal&&y<0)continue;
    for(let j=0;j<4;j++){
      const dx=random()*8-4,dz=random()*8-4;
      addTriangle(mesh,[x,y-1,z],[x+dx,y-1,z+dz],[x+dx*1.33,y+2+random()*5,z+dz*1.2],j%3?p.leaf:p.tip);
    }
  }
  return plants;
}

// A continuous two-depth ridge closes the horizon. Buildings, sails and
// foliage are placed independently, so the distant contours retain parallax.
export function addDistrictHorizon(mesh,terrain,environment){
  const {theme,coastal,seed,frame,stone,leaf,tip}=terrain.plan;
  const phase=seed%179;
  const urban=['city','laboratory','nexus','stage','industrial'].includes(theme);
  const canopy=['forest','snow','castle','voxel'].includes(theme);
  const mountain=theme==='snow'||theme==='infernal'||theme==='ruins';
  const base=canopy?leaf:urban?stone:environment.ground;
  const count=82;
  const at=(a,r,y)=>[480+r*Math.cos(a),y,270+r*Math.sin(a)];
  for(const band of [1,0]){
    const r=740+band*357;
    const ridge=i=>{
      const a=i/count*Math.PI*2;
      const crags=.52+.19*Math.sin(7*a+phase)+.12*Math.cos(23*a+phase)
        +.2*Math.sin(13*a+band)+.09*Math.cos(37*a);
      const h= (mountain?199:coastal?93:122)*(band?1.8:1);
      const level=(urban?.25:coastal?.07:.31)+crags;
      const y=h*level;
      const edge=r+60*Math.sin(phase+a*6);
      return [at(a,edge-63,-20),at(a,edge,y*.63),at(a,edge+97,y),at(a,edge+166,-20)];
    };
    for(let i=0;i<count;i++){
      const section=ridge(i),next=ridge(i+1);
      const cliff=tint(band?base:stone,.73+.14*Math.sin(i+phase));
      const cap=theme==='snow'?'#dcebf7':tint(base,1.05+.14*Math.cos(i));
      addQuad(mesh,section[0],section[1],next[1],next[0],cliff);
      addQuad(mesh,section[1],section[2],next[2],next[1],cap);
      addQuad(mesh,section[2],section[3],next[3],next[2],cliff);
    }
  }
  for(let i=0;i<64;i++){
    const a=2*Math.PI*i/64+phase;
    const [x,y,z]=at(a,610+(i%3)*145+18*Math.sin(i*9),coastal?0:16);
    const h=(.46+.47*Math.cos(i*23+phase)**2)*(150+60*(i%3));
    if(urban||theme==='clockwork'){
      const width=39+i%6*8;
      addBox(mesh,x,y,z,width,h,width,tint(stone,.83+.14*(i%4)));
      addBox(mesh,x,y+h,z,width+4,3,width+4,i%4===0?environment.accent:frame);
      if(i%3===0){
        addBox(mesh,x,y+h+3,z,width*.61,9,width*.6,stone);
        addCylinder(mesh,x,y+h+12,z,3,28,frame,4,1.3);
      }
    }else if(coastal){
      if(i%3===1){
        const scale=.43+.19*Math.cos(i+phase);
        const sail=(offset,lift)=>[x+Math.sin(a)*offset*scale,y+lift*scale,z-Math.cos(a)*offset*scale];
        addCylinder(mesh,x,y,z,1.8,scale*130,stone,5,1.4);
        addTriangle(mesh,sail(1,124),sail(1,21),sail(65,24),'#f8e3b4');
        addTriangle(mesh,sail(-1,103),sail(-1,22),sail(-45,34),i%2?frame:'#e92c44');
        beam(mesh,sail(-46,7),sail(63,7),7,stone);
      }else if(i%4===2){
        addCylinder(mesh,x,y,z,17,74,frame,8,11);
        addCylinder(mesh,x,y+74,z,17,8,stone,8);
        addCylinder(mesh,x,y+82,z,10,9,'#ffec9a',8);
        addCylinder(mesh,x,y+91,z,15,12,stone,8,0);
      }
    }else if(canopy){
      for(let j=0;j<3;j++){
        const [px,,pz]=at(a+j*.026,599+(i%3)*157+27*Math.sin(i*13+j),0);
        const top=h*(.7+.13*j);
        addCylinder(mesh,px,12,pz,31,top,leaf,5,3);
        addCylinder(mesh,px,top*.56,pz,22,top*.67,theme==='snow'?tip:leaf,5,0);
      }
      if(theme==='castle'&&i%8===0){
        addCylinder(mesh,x,0,z,31,186,frame,8);
        addCylinder(mesh,x,186,z,37,51,stone,8,0);
      }
    }else if(theme==='desert'){
      if(i%6===1)addCylinder(mesh,x,0,z,134,h,tint(environment.ground,1.32),4,2);
      if(i%3===2)addCylinder(mesh,x,0,z,62,h*.44,frame,7,48);
    }else if(theme==='ruins'){
      if(i%5===3)for(let k=0;k<4;k++){
        const [px,,pz]=at(a+k*.051,723,0);
        addCylinder(mesh,px,0,pz,11,h,frame,8,9);
        addBox(mesh,px,h,pz,34,11,34,frame);
      }
    }else {
      addCylinder(mesh,x,y,z,41,h,stone,5,12);
      addCylinder(mesh,x,y+h,z,12,39,tip,5,0);
    }
  }
}

// A landing lamp and a mooring foot keep unlabelled route props grounded.
// Retain the course planner's dimensions and the named landmark geometry.
export function trimLandmark(mesh,terrain,landmark,x,z,support){
  const p=terrain.plan;
  const width=Math.min(40,(landmark.scale||1)*Math.min(landmark.width,landmark.depth)*.6);
  if(p.coastal&&support<1){
    addCylinder(mesh,x,-5,z,width*1.12,6,p.stone,8,width);
    addCylinder(mesh,x,.8,z,width,1.2,p.frame,8);
  }else if(!['tree','palm','rock','mountain','voxel-tree','canyon'].includes(landmark.kind)){
    addCylinder(mesh,x,support-7,z,width,7.6,p.stone,6,width*.79);
  }
  if(landmark.decorative&&['pipe','tower','block','industrial','crystal'].includes(landmark.kind)){
    const h=landmark.height*(landmark.scale||1);
    addCylinder(mesh,x,support+h*.17,z,width*.93,2.1,p.frame,8);
    addCylinder(mesh,x,support+h*.13,z,width*.91,1.1,p.tip,8);
  }
}
