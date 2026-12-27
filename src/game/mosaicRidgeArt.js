import { getKartUniverseTracks } from './kart/kartTracks.js';
import { getKartUniverseTrackId } from './kart/kartLayouts.js';
import { groveTile } from './kart/kartGroveSprite.js';
import { propFrame } from './kart/kartPropSprite.js';
import { buildLandmarkMesh } from './kart/kartLandmarkMesh.js';
import { frontageAtlas } from './kart/kartFrontageArt.js';
import { kartTopography } from './kart/kartTopography.js';
import { vesselRole } from './kart/kartVessels.js';
import { walkerPose } from './crossingWalker.js';
import { paintScout } from './mosaicInteriorPieces.js';
import { drawCitySky } from './mosaicWeatherArt.js';
import { BLOOM,RELIEF,AIR } from './sceneOptics.js';
import { line,oval,halo,rect,poly,gradient,mix,ink,honey,mint,cream } from './mosaicLaneStructure.js';
import { ridgeWidth,ridgeHeight,ridgeX,ridgeY,ridgeTile,ridgeBlocked,ridgeStep } from './mosaicRidges.js';
import { ridgePoint,ridgeSize,ridgePick,ridgeFloor,paintRidgeHorizon,ridgeCast } from './mosaicRidgeStone.js';

const [w,h]=ridgeSize;
export const lamps=[mint,'#ffb555'];
export const windowSize=[1260,840];
const [vw,vh]=windowSize;
function canvas(doc,width=w,height=h){
  const copy=doc.createElement('canvas');
  copy.width=width;copy.height=height;
  return copy;
}
function shade(doc,image){
  const silhouette=canvas(doc,image.width,image.height);
  const c=silhouette.getContext('2d');
  c.drawImage(image,0,0);
  c.globalCompositeOperation='source-in';
  rect(c,0,0,image.width,image.height,'#061325');
  return silhouette;
}

// Give buildings a higher camera than the one at the wheel. The plinth,
// station, base of each plant and the walking surface share one projection.
function cutout(doc,track,material,prop){
  const size=320,mesh=buildLandmarkMesh(prop,track.universe,material);
  const ship=vesselRole(track.universe,prop.kind);
  const angle=ship?(prop.depth>prop.width?1.02:-.55):Math.PI-.65;
  const atlas=mesh.faceColorStart!=null?frontageAtlas(track,doc):null;
  const frame=propFrame(mesh,size,angle,atlas,.44);
  const image=canvas(doc,size,size),c=image.getContext('2d');
  const data=c.createImageData(size,size);
  data.data.set(frame.rgba);
  c.putImageData(data,0,0);
  const extent=Math.max(189,Math.min(266,164+prop.height*.89));
  return {image,shadow:shade(doc,image),w:Math.min(234,extent*frame.aspect),h:Math.min(extent,234/frame.aspect)};
}

function diorama(doc,plan,material,track){
  const props=plan.sites.map(site=>{
    const [x,y]=ridgePoint(plan,site.centre);
    const lot=track.environment.landmarks[site.index];
    const shape=cutout(doc,track,material,lot);
    return {x,y:y+27,...shape,site};
  });
  const garden=new Map();
  const neighbors=[-1,1,-ridgeWidth,ridgeWidth];
  for(let i=1;i<ridgeWidth-1;i++)for(let j=1;j<ridgeHeight-1;j++){
    const a=ridgeTile(i,j);
    const seed=(Math.imul(plan.seed^a,196314165)+907633515)>>>0;
    if(plan.floor[a]||seed%4!==0||!neighbors.some(k=>plan.floor[a+k]&&plan.floor[a+k]<4))continue;
    if(plan.sites.some(s=>Math.abs(i-ridgeX(s.centre))<5&&Math.abs(j-ridgeY(s.centre))<5))continue;
    const variant=(seed>>>9)%6;
    if(!garden.has(variant)){
      const image=groveTile(material,variant,doc);
      garden.set(variant,{image,shadow:shade(doc,image)});
    }
    const [x,y]=ridgePoint(plan,a),b=61+(seed>>>13)%57;
    props.push({x,y,w:b,h:b,base:b*244/256,...garden.get(variant)});
  }
  return props.sort((a,b)=>a.y-b.y);
}
function planter(c,x,y,rx,color){
  const r=rx*.5;
  poly(c,ink,[x-rx,y],[x,y+r],[x+rx,y],[x+rx,y+13],[x,y+r+13],[x-rx,y+13]);
  line(c,color,2,[x-rx,y+4],[x,y+r+4],[x+rx,y+4]);
  poly(c,ink,[x-rx,y],[x,y-r],[x+rx,y],[x,y+r]);
  line(c,color,1.5,[x-rx,y],[x,y-r],[x+rx,y],[x,y+r],[x-rx,y]);
}
function propsAt(c,props,player){
  for(const p of props){
    const {x,y,h,w}=p;
    const behind=player&&player[1]-10<y&&player[1]+24>y-h&&Math.abs(player[0]-x)<w*.5+22;
    if(behind)c.globalAlpha=.22;
    c.drawImage(p.image,x-w/2,y-(p.base||h),w,h);
    if(behind)c.globalAlpha=1;
  }
}

export function ridgeBackdrop(doc,plan,sky){
  const track=getKartUniverseTracks()[getKartUniverseTrackId(plan.world)];
  const material=kartTopography(track),props=diorama(doc,plan,material,track);
  const {clock,effects}=sky;
  const image=canvas(doc),c=image.getContext('2d');
  paintRidgeHorizon(c,plan,material,effects);
  ridgeCast(c,plan,props,clock,material,effects);
  ridgeFloor(c,plan,material,effects);
  const bars=plan.view.palette;
  for(const p of props){
    const {x,y,w,site}=p;
    if(site){
      planter(c,x,y-24,86,bars[3]);planter(c,x,y-33,72,bars[4]);
      if(effects&RELIEF){
        const dx=clock.phase===0?.85:clock.phase===1?.4:-.85;
        c.save();c.translate(x,y-16);c.transform(1,0,dx,.26,0,0);
        c.globalAlpha=.32;c.drawImage(p.shadow,-w/2,-p.h,w,p.h);c.restore();
      }
    }else{
      const trim=mix(bars[1],bars[3],.66);
      rect(c,x-12,y+4,24,32,ink);
      rect(c,x-10,y+5,7,30,mix(bars[1],ink,.52));
      rect(c,x+3,y+5,7,30,mix(bars[1],ink,.73));
      oval(c,x,y+34,19,4,trim+'56');
      planter(c,x,y,27,trim);
    }
  }
  const stamps=canvas(doc,342,112);
  const strip=stamps.getContext('2d');
  // Bake a readable crest for each of the two kinds of lantern and the
  // neutral lamp changer. The arrow remains legible without colour.
  for(let i=0;i<3;i++){
    strip.save();strip.translate(i*114+57,56);
    const col=lamps[i]||cream;
    halo(strip,0,0,54,col,'7e');
    oval(strip,0,0,28,14,ink);
    oval(strip,0,0,25,11,col);
    oval(strip,0,0,21,9,ink);
    if(i===2){
      line(strip,mint,3,[-13,-2],[10,-2],[6,-5]);
      line(strip,honey,3,[13,2],[-10,2],[-6,5]);
    }else seal(strip,0,0,12,i,col,.51);
    strip.restore();
  }
  return {image,stamps,plan,props,sky,material,release(){
    image.width=stamps.width=0;
    for(const p of props){if(p.site)p.image.width=0;p.shadow.width=0;}
  }};
}

function seal(c,x,y,r,i,color,aspect=1){
  if(i)rect(c,x-r*.74,y-r*aspect*.74,r*1.48,r*aspect*1.48,color);
  else poly(c,color,[x-r,y],[x,y-r*aspect],[x+r,y],[x,y+r*aspect]);
}
function plate(c,pos,text,color,lit,phase,r){
  const [x,y]=pos;
  c.save();
  c.translate(Math.round(x),Math.round(y));
  if(lit)halo(c,0,0,r*2.15,color);
  oval(c,0,0,r+3,r+3,ink);
  oval(c,0,0,r,r,color);
  if(!lit)oval(c,0,0,r-2,r-2,ink);
  c.fillStyle=lit?ink:cream;c.textAlign='center';c.textBaseline='middle';
  c.font='900 '+Math.round(r*1.33)+'px system-ui,sans-serif';
  c.fillText(text,0,-1);
  if(phase!=null){
    seal(c,r*.8,r*.72,r*.6,phase,ink);
    seal(c,r*.8,r*.72,r*.43,phase,color);
  }
  c.restore();
}
export function ridgeCamera(plan,at,zoom,screenWidth=vw){
  const [x,y]=at;
  // A phone has less map area, not a smaller player or smaller fingers.
  // Leave the full-map mode in world coordinates and magnify only on request.
  const pixels=screenWidth>0?screenWidth:vw;
  const detail=Math.max(1,Math.min(1.95,710/pixels));
  const symbol=zoom?detail:Math.sqrt(detail);
  const reach=zoom?Math.max(30,22*vw/pixels):30*symbol;
  const span=zoom?w/(2.5*detail):w,depth=span*vh/vw;
  const left=zoom?Math.max(0,Math.min(w-span,x-span*.5)):0;
  const top=zoom?Math.max(0,Math.min(h-depth,y-depth*.61)):(h-depth)/2;
  const scale=vw/span;
  const canvasPoint=([u,v])=>[(u-left)*scale,(v-top)*scale];
  const project=a=>canvasPoint(ridgePoint(plan,a));
  const places=[...plan.sites.map(s=>s.at),...plan.levers,plan.initial];
  // Keep the number beside the terrace, not over the landmark's artwork.
  // Choose the side with room for a label and keep it clear of the walker.
  const pins=[];
  const avatar=canvasPoint(at);
  for(const [k,a] of places.entries()){
    const [u,v]=project(a),site=plan.sites[k];
    const radius=(site?54:39)*symbol;
    const offsets=site?[[-1,.35],[.88,.85],[-1,-.38],[0,1.3]]:[[0,-1],[-1,0],[1,0],[0,1]];
    const choices=offsets.map(([x,y])=>[u+x*radius,v+y*radius]);
    const min=26*symbol;
    const point=choices.find(([x,y])=>x>min&&x<vw-min&&y>min&&y<vh-min&&
      Math.hypot(x-avatar[0],y-avatar[1]+24*symbol)>65*symbol&&
      !pins.some(p=>Math.hypot(p.point[0]-x,p.point[1]-y)<56*symbol))||choices[0];
    pins.push({a,point,visible:true});
  }
  return {left,top,scale,symbol,canvasPoint,project,pins,pick(x,y){
    let best=null,near=reach;
    for(const {a,point:[u,v],visible} of pins){
      if(!visible)continue;
      const d=Math.hypot(u-x,v-y);
      if(d<near){best=a;near=d;}
    }
    return best??ridgePick(plan,x/scale+left,y/scale+top);
  }};
}

function path(c,plan,s,moves){
  if(!moves)return;
  const points=[ridgePoint(plan,s.at)];
  for(const k of moves){
    s=ridgeStep(plan,s,k);
    if(!s||k==='E')break;
    points.push(ridgePoint(plan,s.at));
  }
  if(points.length<2)return;
  line(c,ink,9,...points);line(c,cream,4,...points);
  for(const [x,y] of points)oval(c,x,y,6,3,honey);
}
function lights(c,back,s,time,beams=false){
  const {plan,stamps,sky}=back;
  const shine=sky.effects&BLOOM;
  if(!beams)for(const a of plan.bridges){
    const site=plan.sites[plan.gates[a]-1];
    const [x,y]=ridgePoint(plan,a),col=lamps[site.phase];
    c.drawImage(stamps,site.phase*114,0,114,112,x-57,y-56,114,112);
    if(ridgeBlocked(plan,s,a)){
      line(c,ink,8,[x-19,y-22],[x+19,y-4]);
      line(c,col,5,[x-19,y-22],[x+19,y-4]);
      line(c,ink,8,[x+19,y-22],[x-19,y-4]);
      line(c,col,5,[x+19,y-22],[x-19,y-4]);
    }
  }
  if(!beams)for(const a of [plan.initial,...plan.levers]){
    const [x,y]=ridgePoint(plan,a);
    c.drawImage(stamps,228,0,114,112,x-57,y-56,114,112);
  }
  for(const site of plan.sites){
    const col=lamps[site.phase],lit=s.lit&site.bit;
    const [x,y]=ridgePoint(plan,site.at);
    if(!beams){
      c.drawImage(stamps,site.phase*114,0,114,112,x-57,y-56,114,112);
      continue;
    }
    if(!lit)continue;
    const f=1+.1*Math.sin(time*2.14+site.index);
    const [u,v]=ridgePoint(plan,site.centre);
    const top=v-back.props.find(p=>p.site===site).h;
    if(shine){
      halo(c,u,top,110*f,col,'99');
      halo(c,x,y,60*f,col,'8a');
    }
    poly(c,gradient(c,top-165,top,col+'00',col+'af'),[u-8,top],[u+8,top],[u+22,top-165],[u-22,top-165]);
    poly(c,cream,[u-14,top],[u,top-28*f],[u+14,top],[u,top+24*f]);
    seal(c,u,top,8,site.phase,col);
  }
}

export function ridgeDraw(c,back,s,previous,outfit,moves,zoom,time,blend=1,still=false){
  const {plan,image,props,sky}=back;
  const before=ridgePoint(plan,previous??s.at),after=ridgePoint(plan,s.at);
  const position=before.map((v,k)=>v*(1-blend)+after[k]*blend);
  const view=ridgeCamera(plan,position,zoom,c.canvas?.clientWidth);
  const {scale,symbol,left,top,project,pins}=view;
  rect(c,0,0,vw,vh,ink);
  c.save();
  c.scale(scale,scale);c.translate(-left,-top);
  c.drawImage(image,0,0);
  lights(c,back,s,time);
  propsAt(c,props,position);
  lights(c,back,s,time,true);
  c.lineJoin='round';
  path(c,plan,s,moves);
  c.restore();
  const sites=plan.sites.map(p=>{
    const [x,y]=project(p.at);
    return {x,y};
  });
  const landmarks=props.filter(p=>p.site).map(p=>{
    const [x,y]=view.canvasPoint([p.x,p.y-p.h]);
    return {x,y,h:p.h*scale};
  });
  drawCitySky(c,sky.clock,{x:0,y:0},{sites,landmarks},time,still,sky.weather);
  if(sky.effects&AIR){
    const fog=plan.view.palette[2];
    rect(c,0,0,vw,vh*.16,gradient(c,0,vh*.16,fog+'23',fog+'00'));
    rect(c,0,vh*.84,vw,vh*.16,gradient(c,vh*.84,vh,ink+'00',ink+'8f'));
  }
  for(const [k,pin] of pins.entries()){
    pin.visible=false;
    const {a,point}=pin;
    if(point[0]<0||point[0]>vw||point[1]<0||point[1]>vh)continue;
    const site=plan.sites[k],home=a===plan.initial;
    const col=site?lamps[site.phase]:home?honey:cream;
    const text=site?String(k+1):home?'⌂':'⇄';
    const dest=project(a);
    const lit=site?!!(s.lit&site.bit):home&&s.lit===plan.full;
    if(a===s.at)continue;
    if(zoom&&!site&&!home&&landmarks.some(p=>Math.abs(p.x-dest[0])<50&&p.y<dest[1]&&dest[1]<p.y+p.h))continue;
    line(c,ink,5,point,dest);line(c,col,2,point,dest);
    pin.visible=true;
    plate(c,point,text,col,lit,site?.phase,(site?23:19)*symbol);
  }
  const [x,y]=view.canvasPoint(position);
  c.save();c.translate(x,y);
  const size=(zoom?1.19:.85)*symbol,col=lamps[s.phase];
  c.scale(size,size);
  oval(c,0,0,26,10,ink+'bb');
  line(c,ink,6,[-30,0],[0,-14],[30,0],[0,14],[-30,0]);
  line(c,col,3,[-30,0],[0,-14],[30,0],[0,14],[-30,0]);
  c.translate(0,outfit?.walker?-25:-24-5*Math.sin(Math.PI*blend));
  halo(c,0,0,54,col,'7e');
  const raised=plan.sites.some(site=>s.at===site.at)||plan.levers.includes(s.at);
  paintScout(c,outfit,{...walkerPose(previous,s.at,ridgeWidth,blend,s.finish?11:raised?9:0),signal:col});
  if(outfit?.walker)c.translate(11,-3);
  const dy=Math.sin(time*3)*3;
  rect(c,17,-12+dy,4,19,ink);
  seal(c,19,-13+dy,12,s.phase,ink);
  seal(c,19,-13+dy,9,s.phase,col);
  seal(c,19,-13+dy,4,s.phase,cream);
  if(outfit?.walker)c.translate(-11,-7);
  poly(c,ink,[-12,-46+dy],[12,-46+dy],[0,-30+dy]);
  poly(c,col,[-8,-44+dy],[8,-44+dy],[0,-34+dy]);
  c.restore();
  return view;
}

// Transparent sources for the offline atelier. No input, HUD or photo mode
// can change the floor, target or order of landmarks in a recorded walk.
export const ridgePlanes=['sky','ground','plants','landmarks','signals','full'];
export function ridgeSheet(back,s,layer){
  const {plan,image,props,material,sky}=back;
  const out=canvas(image.ownerDocument),c=out.getContext('2d');
  switch(layer){
    case 'sky':paintRidgeHorizon(c,plan,material,sky.effects);break;
    case 'ground':
      ridgeFloor(c,plan,material,sky.effects);
      break;
    case 'plants':propsAt(c,props.filter(p=>!p.site));break;
    case 'landmarks':propsAt(c,props.filter(p=>p.site));break;
    case 'signals':lights(c,back,s,0);lights(c,back,s,0,true);break;
    case 'full':
      c.drawImage(image,0,0);lights(c,back,s,0);propsAt(c,props);lights(c,back,s,0,true);
      break;
    default:throw Error('Unknown walk layer');
  }
  return out;
}
