// A live pad remains marked on the ground until it is crossed. Above it,
// keep the hexagon facing the chase camera and limit its projected size.
// Use CSS pixels even when the automatic profile reduces the WebGL target.
const clamp=(x,a,b)=>Math.max(a,Math.min(x,b));
export function routePlateSize(width,height){
  return clamp(Math.min(width,height)*.0625,22,50);
}

export function routePlate(vp,viewport,pad,player,yaw,level,bob=0){
  const ahead=(pad.x-player.x)*Math.cos(yaw)+(pad.y-player.y)*Math.sin(yaw);
  if(ahead<=-8)return null;
  const x=pad.x,y=level+37+bob*1.35,z=pad.y;
  const w=x*vp[3]+y*vp[7]+z*vp[11]+vp[15];
  if(w<=2)return null;
  const {width,height}=viewport;
  const right=Math.hypot(vp[0],vp[4],vp[8]);
  const up=Math.hypot(vp[1],vp[5],vp[9]);
  // Opposite tips are 2.1 units apart and the raised enamel is .032
  // units thick. Leave enough depth for that lip on the closest approach.
  const limit=routePlateSize(width,height);
  const r=Math.min(12.5,limit*w/(1.05*Math.max(width*right,height*up)+.032*limit));
  const transform=new Float32Array([
    r*vp[0]/right,r*vp[4]/right,r*vp[8]/right,0,
    r*vp[1]/up,r*vp[5]/up,r*vp[9]/up,0,
    -r*vp[3],-r*vp[7],-r*vp[11],0,
    x,y,z,1
  ]);
  const t=clamp((ahead+8)/28,0,1);
  return {transform,opacity:t*t*(3-2*t)};
}
