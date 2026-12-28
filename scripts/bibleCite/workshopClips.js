import { jointPose } from '../../src/game/watch/roomMotion.js';
import { watchTurns } from '../../src/game/watch/round.js';
import { tourStart,tourStep,tourAction } from '../../src/game/watch/roomTour.js';
import { roomEye } from '../../src/game/watch/roomView.js';
import { roomX,roomZ } from '../../src/game/watch/roomPlans.js';
import { dialYaw,wrapAngle } from '../../src/game/watch/view.js';
import { cameraRotation } from './watchModel.js';

const smooth=t=>t*t*(3-2*t);
const same=(a,b)=>a.every((v,i)=>Math.abs(v-b[i])<1e-8);

// The game turns positive angles clockwise on the front (+Z) plane.
// glTF's positive Z rotation is counterclockwise. Apply -roll, then yaw.
export function spindlePose(motion,turns,selected,seen,solved){
  const [x,y,z]=motion.pivot;
  const {roll,yaw,rise}=jointPose(motion,turns,selected,seen,solved);
  const c=Math.cos(yaw/2),s=Math.sin(yaw/2),a=Math.cos(roll/2),b=Math.sin(roll/2);
  return {translation:[x,y+rise,z],rotation:[-s*b,s*a,-c*b,c*a]};
}

function sample(gltf,writer,values,type,bounds){
  const floats=new Float32Array(values.flat());
  const bufferView=writer.view(new Uint8Array(floats.buffer));
  return gltf.accessors.push({bufferView,type,count:values.length,componentType:5126,...bounds})-1;
}

export function trackSet(gltf,writer,name,keys,extras){
  const input=sample(gltf,writer,keys,'SCALAR',{min:[0],max:[Math.fround(keys.at(-1))]});
  const samplers=[],channels=[],seen=new Map();
  gltf.animations.push({name,channels,samplers,extras});
  return (node,path,frames,base)=>{
    if(base&&frames.every(row=>same(row,base)))return;
    if(path==='rotation'){
      // Flip antipodal quaternions at branch cuts. Otherwise readers
      // interpolating across a full revolution can reverse the shaft.
      for(let i=1;i<frames.length;i++){
        const dot=frames[i].reduce((n,v,k)=>n+v*frames[i-1][k],0);
        if(dot<0)frames[i]=frames[i].map(x=>-x);
      }
    }
    const key=path+frames.join();
    if(!seen.has(key)){
      const output=sample(gltf,writer,frames,path==='rotation'?'VEC4':'VEC3');
      seen.set(key,samplers.push({input,output,interpolation:'LINEAR'})-1);
    }
    channels.push({sampler:seen.get(key),target:{node,path}});
  };
}

function transmission(gltf,writer,joints,data,sequence,name){
  const {machine,tour}=data;
  let turns=machine.turns,selected=machine.selected;
  const keys=[0],states=[{turns,selected}];
  for(let n=0;n<sequence.length;n++){
    const k=watchTurns.indexOf(sequence[n]),shaft=k%3;
    const delta=machine.gears[shaft].map(t=>k<3?t:-t);
    for(let i=1;i<=12;i++){
      const u=i/12;
      keys.push(.35*n+.221*u);
      states.push({turns:turns.map((v,j)=>v+smooth(u)*delta[j]),selected:shaft});
    }
    turns=states.at(-1).turns;
    selected=shaft;
    keys.push(.35*(n+1));
    states.push({turns,selected});
  }
  const add=trackSet(gltf,writer,name,keys,{sequence,moveSeconds:.221,interval:.35});
  for(const [node,motion] of joints){
    if(motion.kind==='case'||motion.kind==='medal')continue;
    const poses=states.map(s=>spindlePose(motion,s.turns,s.selected,tour.seen,tour.solved));
    for(const path of ['rotation','translation'])add(node,path,poses.map(p=>p[path]),gltf.nodes[node][path]);
  }
}

// A second camera keeps the player's actual snapshot intact and allows
// a full guided visit to be played from the entrance in a DCC editor.
export function tourFrames(room,guide){
  const rows=[];
  let state=tourStart(room),time=0,yaw=0,pitch=.158;
  function record(eye,a,b,progress=0,stamp=-1){
    rows.push({time,eye,rotation:cameraRotation(a,b),stamp,progress,lit:state.lit,done:state.finish});
  }
  record(roomEye(room,state.at),yaw,pitch);
  for(const key of guide){
    const from=state.at,at=room.nearby[from],stamp=key==='E'?tourAction(room,state):-1;
    const next=tourStep(room,state,key);
    const to=next.at,tile=at>=0?room.stops[at]:null;
    const view=stamp===3?0:stamp>=0?
      Math.atan2(roomX(tile)-roomX(from),roomZ(from)-roomZ(tile)):dialYaw('URDL'.indexOf(key));
    const turn=wrapAngle(view-yaw);
    const tilt=stamp===3?.158:stamp>=0?(room.map[from]==='+'?-.304:-.104):-.141;
    const duration=.111+.303*Math.abs(turn);
    for(let i=1;i<=8;i++){
      const f=smooth(i/8);
      time+=duration/8;
      record(roomEye(room,from),yaw+f*turn,pitch+(tilt-pitch)*f);
    }
    yaw+=turn;pitch=tilt;
    for(let i=1;i<=12;i++){
      time+=(stamp<0?.378:.321)/12;
      record(roomEye(room,to,from,smooth(i/12)),yaw,pitch,smooth(i/12),stamp);
    }
    state=next;
    if(stamp>=0){
      time+=.864;
      record(roomEye(room,to),yaw,pitch);
    }
  }
  return rows;
}

function guidedVisit(gltf,writer,room,guide,joints){
  const frames=tourFrames(room,guide),start=frames[0];
  const camera=gltf.cameras.push({...gltf.cameras[0],name:'Visite guidée'})-1;
  const node=gltf.nodes.push({name:'Visite guidée',camera,translation:start.eye,rotation:start.rotation})-1;
  gltf.scenes[0].nodes.push(node);
  const add=trackSet(gltf,writer,'Parcours',frames.map(f=>f.time),{guide,camera});
  add(node,'translation',frames.map(f=>f.eye));
  add(node,'rotation',frames.map(f=>f.rotation));
  for(const [index,motion] of joints){
    if(motion.kind!=='case'&&motion.kind!=='medal')continue;
    const mark=motion.kind==='case'?motion.shaft:3;
    const [x,y,z]=motion.pivot;
    add(index,'translation',frames.map(f=>{
      const up=mark===3?f.done:(f.lit>>mark)&1;
      const t=up?1:mark===f.stamp?f.progress:0;
      return [x,y+t*motion.gain,z];
    }));
  }
}

export function workshopClips(gltf,writer,room,data,joints,article){
  gltf.animations=[];
  if(data.exhibit>=0){
    const keys=Array.from({length:33},(_,i)=>i/8);
    const add=trackSet(gltf,writer,'Plateau',keys,{revolutions:1});
    add(article,'rotation',keys.map(t=>[0,Math.sin(t*Math.PI/4),0,Math.cos(t*Math.PI/4)]));
    return;
  }
  for(const [i,key] of Array.from(watchTurns).entries()){
    transmission(gltf,writer,joints,data,key,'Axe '+(i%3+1)+(i<3?' +':' −'));
  }
  if(data.machine.solution)transmission(gltf,writer,joints,data,data.machine.solution,'Réglage');
  guidedVisit(gltf,writer,room,data.tour.guide,joints);
}
