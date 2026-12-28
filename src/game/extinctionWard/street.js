import { quarterPlan } from './plan.js';
import { porch,railing } from './porches.js';
import { watchTrack,watchMonument } from '../watch/streets.js';
import { instanceMap,watchPaint } from '../watch/mesh.js';
import { watchHouse } from '../watch/houses.js';
import { kartTopography } from '../kart/kartTopography.js';
import { groveMesh } from '../kart/kartGrove.js';
import { addBox as box,addCylinder as drum,addTaperedBlock as taper } from '../kart/kartMeshPrimitives.js';

const half=Math.PI/2;

function forecourt(m,p,arena){
  const {minX:a,maxX:b,minY:c,maxY:d}=arena;
  const mid=-(c+d)/2;
  for(const s of [-1,1]){
    const x=s<0?a:b,z=s<0?-d:-c;
    // Keep a gap of air under the rampart. No second ground triangle is
    // drawn on top of a playable cell or an objective marker.
    box(m,x+s*8.554,-1.3,mid,17,1.204,d-c,p.stone);
    box(m,0,-1.3,z+s*9.054,b-a+34,1.204,18,p.stone);
    box(m,x+s*2.9,-.095,mid,4.32,.081,d-c,p.tile);
    box(m,0,-.095,z+s*2.9,b-a+8,.081,4.32,p.tile);
    for(const n of [1.223,4.811]){
      box(m,x+s*n,-.013,mid,.101,.034,d-c,p.brass);
      box(m,0,-.013,z+s*n,b-a+8,.034,.101,p.brass);
    }
    for(let i=0;i<15;i++){
      const along=-d+(d-c)*(i+.5)/15;
      box(m,x+s*3.018,-.012,along,3.456,.029,.052,p.base);
    }
  }
}

function terrace(m,p,level,landmark,phase){
  if(landmark){
    taper(m,0,-.16,0,9.321,level+.11,9.321,.964,p.base);
    box(m,0,level-.079,0,9.064,.079,9.064,p.trim);
    for(const x of [-3.982,3.982]){
      box(m,x,-.06,4.588,.264,level+.16,.267,p.brass);
      box(m,x,level+.087,4.588,.241,.124,.241,phase?p.blue:p.fire);
    }
  }else{
    box(m,0,-.12,0,7.919,level+.064,7.951,p.wall);
    box(m,0,level-.064,0,8.094,.064,8.053,p.brass);
  }
  for(let i=1;i<=3;i++){
    const y=level*(1-i/4);
    box(m,0,-.092,(landmark?4.557:4.012)+i*.315,3.313,y+.092,.393,p.trim);
  }
}

function gates(groups,plan,p,arena,grove){
  const {minX:a,maxX:b,minY:c,maxY:d}=arena;
  const {trim,lots}=plan,side=Array.from({length:6},(_,i)=>c+(i+.5)*(d-c)/6);
  const end=[-6.121,-2.962,2.962,6.121];
  // Three planted gaps per side and two on the short banks. Keep the
  // northern sightline above the reticle clear up to the distant landmark.
  for(let k=0;k<4;k++){
    const yaw=-k*half,u=Math.cos(yaw),v=-Math.sin(yaw);
    const x=k===1?b+1.609:k===3?a-1.609:0;
    const z=k===0?-d-1.609:k===2?-c+1.609:0;
    const posts=k===1?side.map(t=>-t).reverse():k===3?side:end;
    for(let i=0;i<posts.length;i++){
      const t=posts[i],lot=lots[(i+3*k)%14],phase=lot.phase;
      const scale=(k%2?.785:i===1||i===2?.931:1.027)+.065*lot.level;
      groups.place('porch-'+phase,m=>porch(m,trim,p,phase),x+u*t,0,z+v*t,yaw,scale);
      if(!i||(!(k%2)&&i===2))continue;
      const r=(t+posts[i-1])*.5,gap=t-posts[i-1];
      groups.place('cable-'+phase+'-'+k%2,m=>railing(m,p,gap,phase),x+u*r,0,z+v*r,yaw);
      if(k%2&&i%2===0)continue;
      const px=x+u*r+v*1.371,pz=z+v*r-u*1.371;
      groups.place('trough',m=>{
        drum(m,0,-.025,0,.712,.875,p.brick,8,.824);
        drum(m,0,.822,0,.877,.127,p.brass,8);
        drum(m,0,.925,0,.782,.083,p.leaf,8);
      },px,0,pz,yaw);
      grove(px,.989,pz,yaw+.42*i,.0182+.006*lot.level,(i+k)%6);
    }
  }
}

// The combat camera cannot pitch. The highest point on the arrival axis
// should fit even in 21:9 at the spawn position. Use the actual rising edge
// of the roof, not the height of an arbitrary box around the station.
function arrivalSize(points,scale,y,z,eye){
  const slope=.252,available=eye-y-z*slope;
  for(let i=0;i<points.length;i+=3){
    const rise=points[i+1]+points[i+2]*slope;
    if(rise*scale>available)scale=available/rise;
  }
  return scale;
}

export function quarterStreet(arena,world){
  const plan=quarterPlan(arena,world);
  if(!plan)return null;
  const track=watchTrack(world),terrain=kartTopography(track),groups=instanceMap();
  const p={...watchPaint(plan.view.palette,track,terrain),leaf:terrain.leaf,tip:terrain.tip};
  const grove=(x,y,z,angle,size,i)=>groups.place('plant-'+i,()=>groveMesh(terrain,i),x,y,z,angle,size);
  groups.place('parvis',m=>forecourt(m,p,arena),0,0,0);
  gates(groups,plan,p,arena,grove);
  for(const lot of plan.lots){
    const {index,block,monument,level:y,x,z,yaw,scale,phase}=lot;
    groups.place('steps-'+index,m=>terrace(m,p,y,monument>=0,phase),x,0,z,yaw);
    if(block){
      groups.place(block.name,m=>watchHouse(m,block,p,terrain),x,y,z,yaw,scale);
    }else if(monument>=0){
      const prop=track.environment.landmarks[monument];
      const model=watchMonument(plan,terrain,{prop});
      const size=model.scale*scale;
      const actual=index===0?arrivalSize(model.mesh.positions,size,y,z,arena.eyeHeight):size;
      groups.place('landmark-'+monument,()=>model.mesh,x,y,z,yaw,actual);
    }else{
      const k=lot.garden*3;
      for(const i of [0,1,2]){
        const a=yaw+Math.PI*(.34+2*i/3),r=2.066;
        grove(x+Math.sin(a)*r,y,z+Math.cos(a)*r,a,i===1?.052:.038,k+i);
      }
    }
  }
  const models=groups.finish();
  const count=models.reduce((sum,m)=>sum+m.count*m.poses.length,0);
  return {plan,track,terrain,paint:p,models,count};
}
