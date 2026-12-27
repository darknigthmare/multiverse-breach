import { colorRgba, normalize3 } from './kart3DMath.js';
import { KART_SUN } from './kartLighting.js';

// No changes to vehicle drag, steering, collision, course flags or trial time.
// The 3D sky uses the race clock so pause, retries and replays agree.
export const raceWeather={
  coast:'spray', ocean:'plankton', city:'rain', forest:'leaves', nexus:'motes',
  snow:'snow', stage:'confetti', industrial:'rain', laboratory:'motes',
  castle:'leaves', infernal:'embers', desert:'sand', ruins:'sand',
  orbital:'motes', voxel:'snow', clockwork:'sparks'
};
const localAir={
  'Yomi no Kage':'blossom','Viridienne Ultime':'spores','Mandate of Nine Heavens':'blossom',
  'Nine Realms: Last Twilight':'snow','The Aether Crown':'sparks','Helios 56':'confetti',
  'The Drowned Testament':'spray','Ilyr Concordat':'motes','Iron Tempest':'embers',
  'Aetherion: Seven Laws of Magic':'motes'
};
// count, crosswind, vertical speed, depth speed, half-width, length, tint
export const precipitation={
  rain:[560,37,-198,7,.21,8.2,'#aedcff'],
  spray:[260,-31,6,9,.36,1.43,'#a4fff7'],
  snow:[340,15,-18,6,.96,1.51,'#ffffff'],
  sand:[215,59,-3,14,.32,2.4,'#ffb85b'],
  embers:[182,8,26,-8,.5,2.11,'#ff7136'],
  sparks:[110,8,-17,9,.3,2.55,'#ffdf67'],
  leaves:[122,-13,-10,11,1.25,2.86,'#c9dc61'],
  blossom:[173,18,-13,-8,1.02,1.62,'#ffc1cf'],
  spores:[159,4,8,-11,.86,1.05,'#c6ff6a'],
  plankton:[176,6,15,3,.75,1.26,'#6bffe9'],
  motes:[137,4,6,6,.72,1.37,'#a1eeff'],
  confetti:[191,12,-16,11,1.14,2.84,'#ffbf43']
};

const mix=(from,to,n)=>to.map((v,i)=>from[i]*(1-n)+v*n);
const sat=x=>Math.min(1,Math.max(0,x));
const hours={day:12,dawn:6.25,dusk:17.75,night:23};
export function raceLight(scene,track,seconds,still,active,data=globalThis.document?.documentElement?.dataset){
  const sky=colorRgba(scene.environment.sky).slice(0,3);
  const basic={sky,haze:scene.haze,sun:KART_SUN,light:[1,1,1],night:0,weather:null,hour:null};
  if(!active)return basic;
  const time=still?0:Math.max(0,seconds||0);
  const skyMode=data?.gameSky;
  const hour=Object.hasOwn(hours,skyMode)?hours[skyMode]:(7+time/6)%24;
  const arc=(hour-6)*Math.PI/12;
  const altitude=Math.sin(arc);
  const night=1-sat((altitude+.12)*3);
  const dusk=sat(1-Math.abs(altitude)*2.65);
  // Blend from the sun to the moon through twilight to avoid flipping all
  // shadows across the road in a single frame at 06:00 and 18:00.
  const transit=Math.tanh(altitude*6);
  const sun=normalize3([Math.cos(arc)*transit,.21+.95*Math.abs(altitude),-.42]);
  const weather=!still&&data?.gameWeather!=='0'
    ?localAir[track.universe]||raceWeather[scene.environment.theme]||null:null;
  const damp=weather==='rain'?.34:0;
  let upper=mix(sky,[.24,.52,.79],.48);
  upper=mix(upper,[.38,.26,.56],dusk*.82);
  upper=mix(upper,[.016,.031,.12],night);
  const warm=hour<12?[.99,.74,.46]:[1,.49,.28];
  let haze=mix(scene.haze,warm,dusk*.8);
  haze=mix(haze,[.084,.146,.31],night*.94);
  haze=mix(haze,[.31,.43,.58],damp*(1-night));
  upper=mix(upper,[.25,.32,.41],damp);
  const daylight=mix([1,1,1],[1.24,.7,.39],dusk*.9);
  return {sky:upper,haze,sun,light:mix(daylight,[.21,.34,.61],night),night,weather,hour};
}

// Seed positions are uploaded once. Their world-space grid wraps around the
// viewer, not the camera heading, so a turn never turns the weather with it.
export function weatherVertices(){
  const n=Math.max(...Object.values(precipitation).map(p=>p[0]));
  const data=new Float32Array(n*6*5);
  let seed=21772,offset=0;
  const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  for(let i=0;i<n;i++){
    const x=random(),y=random(),z=random();
    for(const [u,v] of [[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]){
      data.set([x,y,z,u,v],offset);offset+=5;
    }
  }
  return data;
}

export const SKY_PARTICLE_VERTEX=`
attribute vec3 aOrigin;
attribute vec2 aCorner;
uniform mat4 uViewProjection;
uniform vec3 uEye;
uniform vec3 uVelocity;
uniform vec3 uRight;
uniform vec3 uTint;
uniform vec2 uSize;
uniform vec4 uTunnel;
uniform vec2 uCover;
uniform float uTime;
varying vec4 vColor;
varying vec2 vLocal;
void main(){
  vec3 box=vec3(440.,166.,440.);
  vec3 anchor=vec3(uEye.x,83.,uEye.z);
  vec3 p=anchor+mod(aOrigin*box+uVelocity*uTime-anchor+box*.5,box)-box*.5;
  float t=uTime*2.+aOrigin.z*29.;
  if(uSize.x>.68)p.xz+=vec2(sin(t),cos(t*.65))*4.;
  vec3 dir=normalize(uVelocity);
  vec3 extent=uRight*uSize.x*aCorner.x+dir*uSize.y*aCorner.y;
  vec2 rel=p.xz-uTunnel.xy;
  vec2 local=abs(vec2(dot(rel,uTunnel.zw),dot(rel,vec2(-uTunnel.w,uTunnel.z))));
  float openAir=step(1.,max(local.x/uCover.x,local.y/uCover.y));
  float d=distance(uEye,p);
  float opacity=openAir*smoothstep(42.,107.,d)*(1.-smoothstep(161.,228.,d));
  vColor=vec4(uTint,.64*opacity*(.55+.45*aOrigin.y));
  vLocal=aCorner;
  gl_Position=uViewProjection*vec4(p+extent,1.);
}`;
export const SKY_PARTICLE_FRAGMENT=`
varying vec4 vColor;
varying vec2 vLocal;
void main(){
  float weight=1.-smoothstep(.42,1.,dot(vLocal,vLocal));
  gl_FragColor=vec4(vColor.rgb,vColor.a*weight);
}`;
