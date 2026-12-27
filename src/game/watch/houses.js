import { traversePlan } from '../mosaicTraverse.js';
import { front,sides } from '../kart/kartFrontageMesh.js';
import { meshBuilder,addBox as box,addCylinder as drum,addTaperedBlock as plinth,mergePlaced,beam } from '../kart/kartMeshPrimitives.js';
import { material,surface,mixColor } from './mesh.js';
import { roofNames,roofProfiles } from './profiles.js';

// Each circuit around the perimeter reads the nine sectors of the traverse
// clockwise. No new random address or elevation is rolled when entering 3D.
// A gold balcony marks an outgoing stop and blue marks the return journey.
const panels={a:6,b:4,c:2,d:6,e:5,f:2,g:1,h:1,i:5,j:6,k:4,l:4,m:3,n:0,o:3,p:2,q:7,r:6,s:5,t:0,u:7,v:4,w:3,x:2,y:1,z:7};
export function roofDistrict(world){
  const out=traversePlan(world),back=traversePlan(world,true);
  return out.blocks.map(({kind,level,rail,y,bit},i)=>{
    const previous=out.blocks[(i+8)%9],next=out.blocks[(i+1)%9];
    const w=6.925+.08*(previous.level-2),d=6.514+.094*(next.level-2);
    const h=6.145+level*1.107+(y-rail-100)*.032;
    return {name:'house-'+i,sector:i+1,kind,title:roofNames[kind],shell:shellFor(kind),level,height:h,width:w,depth:d,panel:panels[kind],
      outbound:!!bit,returning:!!back.blocks[i].bit};
  });
}

const both=[-1,1];
const shellFor=kind=>'bq'.includes(kind)?'pier':'egiuvyz'.includes(kind)?'islet':
  'low'.includes(kind)?'drum':'hnt'.includes(kind)?'row':
    'cfpsx'.includes(kind)?'works':kind==='j'?'eaves':'portico';

function shell(m,uv,b,p){
  const {kind,height:h,width:w,depth:d,panel:id}=b;
  const wall=material(mixColor(p.brick,p.stone,.55),surface.wall);
  const x=w*.5,z=d*.5;
  switch(b.shell||shellFor(kind)){
  case 'pier':{
    const bridge=kind==='b',spread=bridge?2.871:2.292,depth=bridge?2.011:2.407;
    for(const s of both){
      const u=spread*s;
      plinth(m,u,0,0,1.341,h-.884,depth*2,.818,wall);
      box(m,u,h-.895,0,1.496,.616,depth*2+.166,p.brick);
      for(const k of both){
        front(uv,4,u,.892,k*depth,.882,h-2.117,k);
        beam(m,[u,h*.519,k*depth*.785],[u*.426,h-.286,k*depth*.733],.179,p.brass);
      }
    }
    const span=depth+.27;
    box(m,0,h-.409,0,w+.521,.409,span*2,p.base);
    front(uv,7,0,h-.457,span+.025,w+.328,.451,1);
    return span;
  }
  case 'islet':{
    const hill='iuv'.includes(kind);
    const radius=hill?3.161:3.401;
    drum(m,0,0,0,3.994,h*.34,wall,8,radius-.428);
    drum(m,0,h*.337,0,radius-.38,h*.45,p.roof,8,radius-.713);
    drum(m,0,h*.776,0,radius-.712,h*.223,wall,8,3.854);
    drum(m,0,h-.294,0,3.915,.294,hill?p.brick:kind==='z'?p.trim:p.leaf,8,3.71);
    for(const s of both){
      box(m,0,h*.368,s*2.819,3.353,h*.368,.79,p.base);
      front(uv,id,0,h*.385,s*3.241,3.211,h*.338,s);
      for(const t of both)plinth(m,t*2.05,0,s*2.039,1.57,h*.941,1.63,.32,wall);
    }
    return 3.203;
  }
  case 'drum':{
    const r=kind==='l'?1.814:2.573;
    drum(m,0,0,0,3.924,1.512,wall,12,3.443);
    drum(m,0,1.502,0,3.475,h-1.742,p.wall,12,r);
    drum(m,0,h-.359,0,r+.168,.359,p.roof,12,r+.46);
    for(const s of both){
      box(m,0,1.451,s*2.353,2.273,h-1.86,2.22,p.brick);
      front(uv,id,0,1.707,s*3.48,1.969,h-2.412,s);
      box(m,0,h-.451,s*2.353,2.46,.242,2.67,p.roof);
    }
    return 3.407;
  }
  case 'row':{
    for(let i=0;i<3;i++){
      const u=(i-1)*2.281,v=i===1?.311:-.274;
      box(m,u,0,v,2.283,h-.277,d-.479,i===1?p.base:wall);
      box(m,u,h-.288,v,2.35,.288,d-.208,p.roof);
      for(const s of both)front(uv,i===1?id:0,u,1.122,v+s*(z-.209),2.153,h-1.568,s);
      sides(uv,id,u,1.122,v,2.327,h-1.568,d-.746);
    }
    return z+.064;
  }
  case 'works':{
    box(m,0,0,0,w-1.409,h-.143,d-.573,p.roof);
    box(m,0,h-.253,0,w+.437,.253,d,p.base);
    for(const s of both){
      box(m,x*s-.48*s,0,0,1.406,h*.774,d+.117,wall);
      front(uv,id,0,.585,s*(z-.265),w-2.474,h-.923,s);
      for(const t of both){
        const u=(x-.569)*s,v=(z+.126)*t;
        beam(m,[u,.122,v],[u,h-.093,v],.131,p.brass);
        box(m,u,h*.613,v,.33,.673,.34,p.fire);
      }
    }
    sides(uv,0,0,.65,0,w+.501,h*.774-.811,d-.321);
    return z-.204;
  }
  case 'eaves':{
    blockRoof(m,p,w,d,h);
    for(const s of both)front(uv,id,0,.821,s*(z-.627),w-1.314,h-1.413,s);
    sides(uv,id,0,.821,0,w-1.196,h-1.413,d-1.293);
    return z-.598;
  }
  default:{
    box(m,0,0,0,w-.568,h-.103,d-.744,wall);
    plinth(m,0,h-.56,0,w-.336,.56,d-.454,1.112,p.base);
    box(m,0,1.08,0,w+.213,.196,d+.302,p.brick);
    for(const s of both){
      for(const t of both){
        const a=(x-.205)*s,c=(z-.227)*t;
        box(m,a,1.222,c,.385,h-1.692,.399,p.brick);
        box(m,a,h-.932,c,.451,.264,.478,p.trim);
      }
      front(uv,id,0,1.297,s*(z-.344),w-.904,h-1.959,s);
    }
    sides(uv,id,0,1.297,0,w-.514,h-1.959,d-1.074);
    return z-.32;
  }
  }
}

function blockRoof(m,p,w,d,h){
  box(m,0,0,0,w-1.247,h-.214,d-1.304,p.brick);
  for(const height of [h*.52,h])plinth(m,0,height-.429,0,w+.54,.429,d+.538,.819,p.roof);
}

export function watchHouse(m,block,paint,terrain,cuts=null){
  const {kind,height:h}=block;
  const p={...paint,leaf:terrain.leaf,tip:terrain.tip,
    roof:material(mixColor(paint.ink,paint.brick,.32),surface.wall)};
  const surfaceMesh=meshBuilder();
  const depth=shell(m,surfaceMesh,block,p);
  if(cuts)cuts.push(m.positions.length/3);
  for(const s of both){
    if(!(s>0?block.outbound:block.returning))continue;
    const z=s*(depth+.277);
    if(block.shell==='pier'){
      const spread=kind==='b'?2.871:2.292;
      for(const side of both)beam(m,[side*spread,h-2.996,z*.638],[side*1.89,h-2.124,z],.081,p.brass);
    }
    box(m,0,h-2.188,z,4.063,.231,.938,p.brick);
    box(m,0,h-1.087,z+s*.348,4.181,.119,.122,p.brass);
    for(const x of [-1.959,0,1.959]){
      box(m,x,h-1.975,z+s*.348,.123,.941,.131,p.base);
      box(m,x,h-.975,z+s*.348,.221,.236,.214,s>0?p.fire:p.blue);
    }
  }
  if(cuts)cuts.push(m.positions.length/3);
  const cap=meshBuilder();
  roofProfiles[kind](cap,p);
  mergePlaced(m,cap,0,h,0);
  if(cuts)cuts.push(m.positions.length/3);
  m.faceColorStart=m.colors.length;
  mergePlaced(m,surfaceMesh,0,0,0);
}

export function placeHouses(groups,plan,paint,terrain,lots,waterLine){
  const roofs=roofDistrict(plan.world);
  lots.sort((a,b)=>a.bearing-b.bearing||a.radius-b.radius);
  lots.forEach(({x,z,hash},i)=>{
    const block=roofs[i%9],angle=Math.round(Math.atan2(-x,-z)*2/Math.PI)*Math.PI*.5;
    groups.place(block.name,m=>watchHouse(m,block,paint,terrain),x,waterLine-.074,z,angle,.77+(hash%51)*.01);
  });
  return roofs;
}
