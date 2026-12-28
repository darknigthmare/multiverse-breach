import { paintQuays } from './kartQuays.js';
import { circuitBlocks } from './kartQuarterPlan.js';
import { watchHouse } from '../watch/houses.js';
import { surface,watchPaint } from '../watch/mesh.js';
import { districtHorizon } from '../architecturalHorizons.js';
import { kartTopography } from './kartTopography.js';
import { raceFinish,woodGrain } from './kartFinishes.js';
import { quarterPassages } from './kartPassageDetails.js';
import { quarterDoors } from './kartShopfronts.js';
import { quayLevel,quayApron } from './kartQuayMesh.js';
import { meshBuilder,mergePlaced } from './kartMeshPrimitives.js';
import { frontageAtlas } from './kartFrontageArt.js';
import { propFrame } from './kartPropSprite.js';
import { relativeDistance } from './kartRetroRoad.js';

// The terrain has wider triangles beyond the last corner and is uneven at
// the foot of a ramp. Intersect the actual ground triangles with the square
// enclosing the foundations. Sampling the height generator there would
// leave an exposed seam where the unmeshed surface rises above the ground.
export function lotFloor(points,count,{x,z,radius}){
  let low=Infinity,high=-Infinity;
  const left=x-radius,right=x+radius,near=z-radius,far=z+radius;
  const cut=(points,k,a,sign)=>{
    const clipped=[];
    let u=points.at(-1);
    for(const v of points){
      const inA=(u[k]-a)*sign>=0,inB=(v[k]-a)*sign>=0;
      if(inA!==inB){
        const t=(a-u[k])/(v[k]-u[k]);
        clipped.push([u[0]+(v[0]-u[0])*t,u[1]+(v[1]-u[1])*t,u[2]+(v[2]-u[2])*t]);
      }
      if(inB)clipped.push(v);
      u=v;
    }
    return clipped;
  };
  for(let i=0;i<count*3;i+=9){
    const a=points[i],b=points[i+3],c=points[i+6];
    if(Math.max(a,b,c)<left||Math.min(a,b,c)>right)continue;
    const d=points[i+2],e=points[i+5],f=points[i+8];
    if(Math.max(d,e,f)<near||Math.min(d,e,f)>far)continue;
    let face=[[a,points[i+1],d],[b,points[i+4],e],[c,points[i+7],f]];
    face=cut(cut(face,0,left,1),0,right,-1);
    face=cut(cut(face,2,near,1),2,far,-1);
    for(const v of face){
      low=Math.min(low,v[1]);
      high=Math.max(high,v[1]);
    }
  }
  return high>=low?{low,high}:null;
}

export function quarterModel(block,paint,plan,bed=-.74,yaw=0){
  const lot=meshBuilder();
  quayApron(lot,block,paint,plan,bed);
  quarterDoors(lot,block,paint,plan);
  watchHouse(lot,block,paint,plan);
  // A watch material number is not race opacity. In particular a station
  // light must never pick up the red / green start sequence.
  const timber=woodGrain(yaw);
  for(let i=3;i<lot.faceColorStart;i+=4){
    const tag=lot.colors[i];
    lot.colors[i]=tag===surface.lamp?1.25:tag===surface.wall?raceFinish.stone:
      tag===surface.planks?timber:tag===surface.brass?raceFinish.metal:1;
  }
  return lot;
}

function raise(mesh,panels,groundCount,sites,paint,plan){
  for(const spot of sites){
    const floor=lotFloor(mesh.positions,groundCount,spot);
    if(!floor)continue;
    const {x,z,scale,yaw,block}=spot;
    const y=quayLevel(floor,plan);
    const bottom=Math.min(floor.low-1,plan.coastal?-3:Infinity);
    const lot=quarterModel(block,paint,plan,(bottom-y)/scale,yaw);
    const k=lot.faceColorStart;
    mergePlaced(panels,{positions:lot.positions.splice(k*3/4),normals:lot.normals.splice(k*3/4),colors:lot.colors.splice(k)},x,y,z,yaw,scale);
    mergePlaced(mesh,lot,x,y,z,yaw,scale);
  }
}

// Paint a depth-tested portrait once when its section enters the 2D view.
// Use the same longitudinal coordinate as retro bridges and tunnel ribs.
// Inside a bend a parallel road must never project a second set of houses.
function portrait(site,track,paint,plan,doc){
  if(!doc?.createElement)return null;
  const canvas=doc.createElement('canvas'),ctx=canvas.getContext('2d');
  if(!ctx?.createImageData||!ctx.putImageData)return null;
  const raw=quarterModel(site.block,paint,plan);
  const a=propFrame(raw,192,site.sign*.54,frontageAtlas(track,doc),.127);
  if(!a)return null;
  canvas.width=canvas.height=a.width;
  const image=ctx.createImageData(a.width,a.height);
  image.data.set(a.rgba);
  ctx.putImageData(image,0,0);
  let h=0,base=0;
  for(let i=1;i<raw.positions.length;i+=3){
    h=Math.max(h,raw.positions[i]);base=Math.min(base,raw.positions[i]);
  }
  // Store a second palette, preserving transparent edges and giving the
  // windows and the balcony lamps a warmer response at nightfall.
  const night=doc.createElement('canvas');
  night.width=night.height=a.width;
  const bytes=image.data;
  for(let i=0;i<bytes.length;i+=4){
    if(!bytes[i+3])continue;
    const l=Math.max(0,bytes[i]*.39+bytes[i+1]*.61-165)/90;
    bytes[i]=bytes[i]*(.52+l*.7)+7;
    bytes[i+1]=bytes[i+1]*(.58+l*.53)+4;
    bytes[i+2]=bytes[i+2]*.81+17;
  }
  night.getContext('2d').putImageData(image,0,0);
  return {canvas,night,aspect:a.aspect,height:(h-base)*site.scale};
}

export function quarterProjection(engine,sites){
  const {track}=engine;
  const length=track.pathMetrics.totalLength;
  const d=length*engine.getRouteProgress(engine.getPlayerRoadAnchor());
  const visible=[];
  for(const site of sites){
    const gap=relativeDistance(site.d,d,length);
    const p=engine.projectRallyRoad(gap,0);
    if(!p||p.t<=0||p.t>1)continue;
    const size=.21+3.32*p.t;
    const clearance=site.offset-track.roadWidth/2-site.radius;
    const inner=p.x+site.sign*(track.roadWidth*.5*p.roadScale+8+clearance*size*.61);
    if(site.sign>0?inner>=engine.width:inner<=0)continue;
    visible.push({site,gap,inner,size,y:p.y,alpha:Math.min(1,p.t*14)});
  }
  return visible.sort((a,b)=>b.gap-a.gap);
}

// One race owns two small portraits per address. No global track catalogue
// retains a context, a document or a race. A restart recreates the group.
export function raceQuarter(track){
  if(!track?.universe||!track.environment)return null;
  const plan=kartTopography(track),sites=circuitBlocks(track,plan);
  if(sites.length!==9)return null;
  const paint=watchPaint(districtHorizon(track.universe).palette,track,plan);
  const cache=new Map();
  return {
    sites,passages:quarterPassages(track,plan,paint),
    blocked(x,z,radius){
      return sites.some(s=>(s.x-x)**2+(s.z-z)**2<(s.radius+radius+2)**2);
    },
    build(mesh,panels,groundCount){
      raise(mesh,panels,groundCount,sites,paint,plan);
    },
    prepare(ctx,engine,scene){
      paintQuays(ctx,engine,scene,quarterProjection(engine,sites),site=>{
        if(!cache.has(site))cache.set(site,portrait(site,track,paint,plan,ctx.canvas?.ownerDocument));
        return cache.get(site);
      });
    }
  };
}

function furnish(track){
  const quarter=raceQuarter(track);
  if(quarter)track.environment={...track.environment,quarter};
}

export function equipCircuit(engine){
  engine.prepareScenery=furnish;
  furnish(engine.track);
}
