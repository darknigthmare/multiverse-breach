import { project,distanceFromTrack } from './kartTopography.js';
import { roofDistrict } from '../watch/houses.js';
import { traversePlan } from '../mosaicTraverse.js';

// Follow the order of the nine street sectors from the grid. A fraction is
// measured on the road, not in polar coordinates around a concave course.
export function circuitBlocks(track,plan){
  if(!plan||!track.environment?.landmarks||!traversePlan(track.universe))return [];
  const sectors=roofDistrict(track.universe);
  const lots=track.environment.landmarks.map(l=>({x:l.x,z:l.z,rx:l.width*(l.scale||1)*.5,rz:l.depth*(l.scale||1)*.5,
    c:Math.cos(l.rotation||0),s:Math.sin(l.rotation||0)}));
  const {segments,half,bridge,tunnel}=plan;
  const length=segments.reduce((n,s)=>n+s.length,0);
  const outward=segments.reduce((d,s)=>d+(s.tx*(s.z-270)-s.tz*(s.x-480))*s.length,0)>=0?1:-1;
  const blocks=[];
  const place=(d,sign,offset,radius)=>{
    if(blocks.length&&(d-blocks.at(-1).d<110||length+blocks[0].d-d<110))return null;
    let u=d,s=segments[0];
    for(const segment of segments){
      if(u<=segment.length){s=segment;break;}
      u-=segment.length;
    }
    const [x,z]=project(s,u-s.length*.5,sign*offset);
    const clear=distanceFromTrack(plan,x,z)-half-radius;
    if(clear<32||Math.hypot(x-480,z-270)>635-radius)return null;
    const crosses=site=>{
      const dx=x-site.x,dz=z-site.z;
      return Math.abs(dx*site.tx+dz*site.tz)<site.span*.5+radius+26
        &&Math.abs(dz*site.tx-dx*site.tz)<site.margin+radius+26;
    };
    if(crosses(bridge)||crosses(tunnel))return null;
    const collides=item=>(item.x-x)**2+(item.z-z)**2<(radius+item.radius+8)**2;
    if(blocks.some(collides))return null;
    // The local lot may be a thin horizon panel wider than the course.
    // Inverse-rotate the block centre into that lot before checking its rim.
    if(lots.some(l=>{
      const dx=x-l.x,dz=z-l.z;
      const a=Math.max(0,Math.abs(dx*l.c-dz*l.s)-l.rx);
      const b=Math.max(0,Math.abs(dx*l.s+dz*l.c)-l.rz);
      return a*a+b*b<(radius+8)**2;
    }))return null;
    // The local front is +Z. Turn it slightly towards an approaching driver.
    const yaw=Math.atan2(sign*s.tz,-sign*s.tx)+sign*.28;
    return {x,z,sign,yaw,offset,d,radius,clear};
  };
  for(const block of sectors){
    const target=(block.sector-.5)/9*length;
    let spot=null;
    // Twelve world units per metre. The biggest swept radius, including
    // the eaves and balconies at all nine addresses, is under 5.43 m.
    const scale=12,radius=5.6*scale;
    for(const depth of [35,53,78,101,132,165,208,245]){
      let best=Infinity;
      for(const sign of [outward,-outward]){
        for(let t=0;t<=18;t++){
          const delta=(t%2?1:-1)*Math.ceil(t/2)*length/180;
          const score=Math.abs(delta)+(sign===outward?0:46);
          if(score>=best)continue;
          const pose=place(target+delta,sign,half+radius+depth,radius);
          if(!pose)continue;
          best=score;
          spot={...pose,scale,block};
        }
      }
      if(spot)break;
    }
    if(spot)blocks.push(spot);
  }
  return blocks;
}
