import { roomX,roomZ,roomY } from './roomPlans.js';
import { watchEyeHeight,watchView,projectWatchPoint,saturate } from './view.js';
import { dialCentres,dialFace,faceHeight } from './roomConsole.js';

// Two steps of 17 cm occupy the last 29 cm before the high floor.
// The camera follows the walkable surface in both directions.
export function roomEye(room,to,from=to,t=1){
  const y=roomY(room,from),h=roomY(room,to),u=saturate(t);
  const a=saturate(((y>h?1-u:u)-.26)/.287);
  return [roomX(from)+(roomX(to)-roomX(from))*u,
    watchEyeHeight+Math.min(y,h)+Math.abs(h-y)*a*a*(3-2*a),
    roomZ(from)+(roomZ(to)-roomZ(from))*u];
}

export function deskCamera(room){
  return {eye:roomEye(room,room.start),yaw:0,pitch:.158};
}

// All three pick targets live on the same shallow plane, so sampling
// a screen-space ellipse avoids hit rectangles over unrelated parts.
export function dialCircles(room,width,height){
  const {eye,yaw,pitch}=deskCamera(room),view=watchView(eye,yaw,pitch,width,height);
  return dialCentres.map(x=>{
    const [u,v,d]=projectWatchPoint(view,x,faceHeight,dialFace);
    return {x:u,y:v,r:view.focus*.645/d};
  });
}
export function pickDial(room,width,height,x,y){
  if(!(width>0&&height>0))return -1;
  return dialCircles(room,width,height).findIndex(p=>(p.x-x)**2+(p.y-y)**2<=p.r*p.r);
}
