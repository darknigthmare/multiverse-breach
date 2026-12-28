import { colorRgba,normalize3,lookAt4,multiply4,perspective4 } from '../kart/kart3DMath.js';
import { frontageAtlas } from '../kart/kartFrontageArt.js';
import { racePanorama } from '../kart/kartPanorama.js';
import { sceneDaylight,localAir,raceWeather } from '../sceneDaylight.js';
import { materialTile } from '../sceneOptics.js';
import { east,south,rise } from './streets.js';

export const watchEyeHeight=1.665,near=.072,far=265;
export const clamp=(n,lo,hi)=>Math.min(hi,Math.max(lo,n));
export const saturate=n=>clamp(n,0,1);
export const tau=Math.PI*2;
export const cardinal=yaw=>((Math.round(yaw*4/tau)%4)+4)%4;
export const wrapAngle=a=>Math.atan2(Math.sin(a),Math.cos(a));
export const dialYaw=i=>i*tau/4;

export function watchTextures(scene,doc){
  const {track}=scene;
  return {atlas:frontageAtlas(track,doc),backdrop:racePanorama(track,track.environment,doc),
    detail:materialTile()};
}

export function watchLight(scene,seconds,still,data){
  const {track,paint}=scene;
  const air=localAir[track.universe]||raceWeather[track.environment.theme];
  const sky=colorRgba(paint.sky).slice(0,3),haze=colorRgba(paint.haze).slice(0,3);
  const light=sceneDaylight(sky,haze,scene.room?null:air,seconds,still,data);
  if(scene.room){
    // A pitched skylight and a warm work lamp keep the dial faces usable
    // at night. The clock outside continues to drive the colour of the sky.
    const [u,h,v]=light.sun;
    light.sun=normalize3([u*.69-.365,.821+h*.42,.894+v*.49]);
    const fill=[1.193,1.158,1.121];
    light.light=light.light.map((x,k)=>x*.328+fill[k]*.672);
  }
  light.haze=light.haze.map((n,k)=>n*.84+light.sky[k]*.16);
  return light;
}

// Follow the tread instead of interpolating over the whole floor. Four
// physical steps occupy 0.8–2 m from the lower square's centre. Ease the
// eye across the risers without adding head bob or changing the hit cell.
export function walkEye(plan,to,from=to,t=1){
  const {height}=plan.street;
  const low=height[from]<=height[to]?from:to;
  const along=clamp(t,0,1),u=low===from?along:1-along;
  const ramp=saturate((u-.17)/.34);
  const h=height[low]+Math.abs(height[from]-height[to])*ramp*ramp*(3-2*ramp);
  return [east(from)+(east(to)-east(from))*along,h*rise+watchEyeHeight,south(from)+(south(to)-south(from))*along];
}

export function watchView(eye,yaw,pitch,width,height){
  // Use the short axis for portrait play. A change of internal resolution
  // never alters the field of view or the closest legal camera plane.
  const focus=Math.max(.444*height,Math.min(.663*width,.837*height));
  const halfW=width*.5,halfH=height*.5;
  const cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch);
  const forward=[sy*cp,sp,-cy*cp],right=[cy,0,sy],up=[-sy*sp,cp,cy*sp];
  const look=lookAt4(eye,eye.map((n,i)=>n+forward[i]));
  const projection=perspective4(2*Math.atan(halfH/focus),width/height,near,far);
  return {eye,yaw,pitch,width,height,halfW,halfH,focus,forward,right,up,
    matrix:multiply4(projection,look)};
}

export function projectWatchPoint(view,x,y,z){
  const {eye,forward,up,right,halfW,halfH,focus}=view;
  x-=eye[0];y-=eye[1];z-=eye[2];
  const depth=forward[0]*x+forward[1]*y+forward[2]*z;
  if(depth<near||depth>far)return null;
  return [halfW+focus*(right[0]*x+right[2]*z)/depth,
    halfH-focus*(up[0]*x+up[1]*y+up[2]*z)/depth,depth];
}
