import { extinctionFocalLength, intersectExtinctionBox } from './extinctionPerspective.js';
import { colorRgba, lookAt4, multiply4, normalize3, scale4, translation4 } from './kart/kart3DMath.js';

// Extinction uses X right, Y forward, Z up. Keep the actual simulation units,
// including the camera's focal length and the floor height when jumping.
export function extinctionCamera(state, width, height) {
  const {px,py,angle,arena}=state;
  const eye=[px,py,arena.eyeHeight+(state.jumpHeight || 0)];
  const dx=Math.sin(angle), dy=Math.cos(angle), focal=extinctionFocalLength(width);
  const near=.025, far=86;
  const a=(far+near)/(far-near), b=-2*far*near/(far-near);
  const sx=2*focal/width, sy=2*focal/height;
  const z=-px*dx-py*dy;
  const projection=new Float32Array([
    sx*dy, 0, a*dx, dx,
    -sx*dx, 0, a*dy, dy,
    0, sy, 0, 0,
    sx*(py*dx-px*dy), -sy*eye[2], a*z+b, z
  ]);
  return {eye,dx,dy,focal,projection};
}

export const EXTINCTION_SUN=normalize3([-.74,.54,.93]);
export function extinctionLightProjection(arena,sun=EXTINCTION_SUN) {
  const target=[(arena.minX+arena.maxX)/2,(arena.minY+arena.maxY)/2,1.8];
  const view=lookAt4(target.map((v,i)=>v+52*sun[i]),target,[0,0,1]);
  return multiply4(multiply4(translation4(0,0,-1),scale4(1/27,1/27,-1/52)),view);
}

// Limit the bright district enamel to local shelters. The rest of the
// rampart keeps quiet faces. A closed gate always keeps its own markings.
export function extinctionFace(box){
  if(box.prism)return 'prism';
  if(box.anchor)return 'anchor';
  if(box.shutter)return 'shutter:'+box.shutter;
  if(box.kind==='pylon'&&box.id&&/^(echo|quay)-(east|west)$/.test(box.id))return 'enamel';
  return box.kind;
}

// Static batches share one interleaved buffer and the existing procedural
// albedos. The extra architecture stays outside the walkable volume.
export function extinctionGeometry(arena,boxes,street=false) {
  const groups=new Map();
  function face(key,normal,a,b,c,d,repeat=1) {
    if(!groups.has(key))groups.set(key,[]);
    const data=groups.get(key);
    const vertex=(p,u,v)=>data.push(...p,...normal,u,v);
    vertex(a,0,1);vertex(b,repeat,1);vertex(c,repeat,0);
    vertex(a,0,1);vertex(c,repeat,0);vertex(d,0,0);
  }
  function block(x,y,z,w,h,t,side,top=side,repeats=false){
    const l=x+w,r=y+h,u=z+t;
    const rx=repeats?Math.max(1,Math.round(w/1.4)):1;
    const ry=repeats?Math.max(1,Math.round(h/1.4)):1;
    face(side,[0,-1,0],[x,y,z],[l,y,z],[l,y,u],[x,y,u],rx);
    face(side,[0,1,0],[l,r,z],[x,r,z],[x,r,u],[l,r,u],rx);
    face(side,[-1,0,0],[x,r,z],[x,y,z],[x,y,u],[x,r,u],ry);
    face(side,[1,0,0],[l,y,z],[l,r,z],[l,r,u],[l,y,u],ry);
    face(top,[0,0,1],[x,r,u],[l,r,u],[l,y,u],[x,y,u]);
    if(z>0)face(top,[0,0,-1],[x,y,z],[l,y,z],[l,r,z],[x,r,z]);
  }
  const {minX:x0,minY:y0,maxX:x1,maxY:y1}=arena;
  face('floor',[0,0,1],[x0,y1,0],[x1,y1,0],[x1,y0,0],[x0,y0,0]);
  for(const b of boxes){
    const key=extinctionFace(b);
    block(b.x,b.y,0,b.w,b.h,b.height,key,b.prism?'prism':b.anchor?'anchor':'cap',!b.shutter);
    if(b.kind==='pylon' && !b.shutter){
      // Inset light strip on the cap. No additional obstacle or false cover.
      block(b.x+b.w*.12,b.y+b.h*.39,b.height,b.w*.76,b.h*.22,.016,'lamp');
    }
  }
  // Light ducts and hanging ribs leave the central background visible. The
  // two vaulted galleries flank the arena above the maximum eye altitude.
  if(!street)for(const sign of [-1,1]){
    const edge=sign<0?x0:x1;
    const span=y1-y0;
    for(const inset of [0,1.55]){
      const x=edge-sign*inset;
      block(x-.13,y0,4.35,.26,span,.19,'cap');
      block(x-.043,y0,4.315,.086,span,.035,'lamp');
    }
    for(let y=y0+.7;y<y1;y+=4.8){
      const x=sign<0?edge-.8:edge-2.6;
      block(x,y,4.45,3.4,.78,.28,'cap');
      block(x+.22,y+.07,4.27,2.96,.14,.18,'gold');
      block(x+.22,y+.56,4.27,2.96,.14,.18,'gold');
      for(const inset of [.06,1.55,2.55]){
        const end=edge-sign*inset;
        block(end-.08,y+.12,4.53,.16,.54,.64,'lamp');
        block(end-.13,y+.04,5.17,.26,.7,.07,'cap');
      }
    }
  }
  const ranges=[],data=new Float32Array([...groups.values()].reduce((s,a)=>s+a.length,0));
  let offset=0;
  for(const [key,items] of groups){
    ranges.push({key,start:offset/8,count:items.length/8});
    data.set(items,offset);offset+=items.length;
  }
  return {ranges,data};
}

// Point lights are chosen without advancing either the simulation or RNG.
// Player lamp/shot, nearest live beacon, threat and nearest rift/relay.
export function extinctionLights(state, camera, reduced=false) {
  const {eye,dx,dy}=camera;
  const points=new Float32Array(16),colors=new Float32Array(12);
  const light=(slot,x,y,z,radius,color,gain)=>{
    points.set([x,y,z,1/(radius*radius)],slot*4);
    colors.set(colorRgba(color).slice(0,3).map(v=>v*gain),slot*3);
  };
  const nearest=(list,valid)=>{
    let best,distance=Infinity;
    for(const entry of list||[]){
      if(valid&&!valid(entry))continue;
      const d=(entry.wx-eye[0])**2+(entry.wy-eye[1])**2;
      if(d<distance){best=entry;distance=d;}
    }
    return best;
  };
  const pulse=reduced?1:1+.16*Math.sin((state.t||0)*.087);
  const flash=!reduced&&state.muzzle>0?Math.min(1,state.muzzle/8):0;
  const lamp=state.scan>0?'#62eaff':state.arena.accent||'#a6eaff';
  light(0,eye[0]+dx*1.15,eye[1]+dy*1.15,eye[2]-.42,flash?8.3:6.1,
    flash?'#ff9b36':lamp,flash?1+flash*4:state.scan>0?1.4:.58);
  const beacon=nearest(state.loot,item=>!item.used&&item.type==='beacon');
  const core=nearest(state.breach?.nodes,node=>!node.taken&&!node.hp);
  if(core)light(1,core.wx,core.wy,.8,3.8,'#ff9342',3.3*pulse);
  else if(beacon)light(1,beacon.wx,beacon.wy,.7,3.3,beacon.color||'#68ffc8',2.45*pulse);
  const enemy=nearest(state.enemies,e=>e.hp>0);
  if(enemy)light(2,enemy.wx,enemy.wy,1.1,enemy.shieldActive?4.8:3.1,
    enemy.shieldActive?'#62d5ff':enemy.color||'#ff774c',1.8*pulse);
  const rift=nearest(state.glitchZones);
  const target=rift||nearest(state.arena.circles)||nearest(state.arena.gates);
  if(target)light(3,target.wx,target.wy,.8,4,rift?'#ff5145':target.color||'#a96afa',1.9*pulse);
  return {points,colors};
}

// The original vector sprites and labels stay on their own Canvas layer.
// Find the first opaque row in front of each billboard column analytically,
// including the top face of low barriers, without a GPU depth readback.
export function billboardClipTop(boxes,camera,width,height){
  const {dx,dy,eye,focal}=camera;
  const hit={};
  return (col,depth)=>{
    const slope=(col+.5-width/2)/focal;
    const vx=dx+dy*slope,vy=dy-dx*slope;
    let top=height;
    for(const box of boxes){
      if(!intersectExtinctionBox(box,eye[0],eye[1],vx,vy,hit)||hit.entry>=depth)continue;
      const z=eye[2]>box.height?Math.min(depth,hit.exit):Math.max(.01,hit.entry);
      top=Math.min(top,Math.round(height/2+(eye[2]-box.height)*focal/z));
      if(top<=0)return 0;
    }
    return top;
  };
}
