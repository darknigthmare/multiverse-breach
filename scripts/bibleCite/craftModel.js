import { craftPose } from '../../src/game/watch/craftMotion.js';
import { craftName } from '../../src/game/watch/shopFloor.js';
import { trackSet } from './workshopClips.js';
import { encodeWatchModel } from './watchModel.js';

export const tooling=['socle','corps','garniture','mobile'];

// Use the workshop's raw four cuts for the reusable prop. The display
// copy has its own reduced size, so that its camera remains pixel aligned.
export function craftParts(model,floor=0){
  const {cuts,action}=model.craft;
  const source=model.rest||model.vertices;
  return tooling.map((name,i)=>{
    const vertices=source.slice(cuts[i]*10,cuts[i+1]*10);
    const [x,y,z]=i===3?action.pivot:[0,floor,0];
    for(let j=0;j<vertices.length;j+=10){
      vertices[j]-=x;
      vertices[j+1]-=y;
      vertices[j+2]-=z;
    }
    return {name,vertices,count:vertices.length/10,poses:[[0,0,0,0,1]]};
  });
}

function placement(action,time){
  const {roll,yaw,rise,slide}=craftPose(action,time);
  const [x,y,z]=action.pivot;
  const c=Math.cos(yaw/2),s=Math.sin(yaw/2),a=Math.cos(roll/2),b=Math.sin(roll/2);
  return {translation:[x+slide,y+rise,z],rotation:[-s*b,s*a,-c*b,c*a]};
}

export function craftFloor(model){
  const v=model.vertices;
  let y=Infinity;
  for(let i=1;i<v.length;i+=10)y=Math.min(y,v[i]);
  return y;
}

export function encodeCraft(scene,frame,data,isolate){
  const {source,model,panel,height,scale}=scene.stand;
  const selected=isolate?source:model;
  const floor=isolate?craftFloor(selected):0;
  const parts=craftParts(selected,floor);
  const models=isolate?parts:[...parts,...scene.models.filter(m=>m!==model)];
  const {item,action,index}=selected.craft;
  const pivot=action.pivot.slice();pivot[1]-=floor;
  const joint={...action,pivot},phase=model.phase;
  const camera={...frame.camera};
  if(isolate){
    const [x,y,z]=camera.eye;
    camera.eye=[x/scale,(y-height)/scale-floor,z/scale];
  }
  const name=craftName[item],children=[];
  let mobile;
  const work={
    title:data.world+' · '+data.entry.name[0]+' · '+name[0],models,isolate,
    extras:{world:data.world,lot:data.lot,exhibit:data.exhibit,item,index,label:name,unit:'metre',
      axes:'Y up, +Z front',scale:isolate?1:scale,foot:isolate?0:height,
      phase,panel,guide:data.artisans.guide,action:joint,parts:tooling},
    node(tag,node,id){
      if(tooling.includes(tag)||tag==='four-faces')children.push(id);
      if(tag==='mobile'){
        mobile=id;
        node.extras={action:joint};
        Object.assign(node,placement(joint,phase));
      }
    },
    finish(gltf,writer){
      const root=gltf.scenes[0];
      root.nodes=root.nodes.filter(n=>!children.includes(n));
      const table=gltf.nodes.push({name:'Établi',children})-1;
      root.nodes.unshift(table);
      const keys=Array.from({length:121},(_,i)=>i/30);
      const sequence=keys.map(t=>placement(joint,phase+t/4));
      gltf.animations=[];
      const action=trackSet(gltf,writer,'Geste',keys,{phase,item,period:4});
      for(const path of ['translation','rotation']){
        action(mobile,path,sequence.map(v=>v[path]),sequence[0][path]);
      }
      const turn=trackSet(gltf,writer,'Plateau',keys,{revolutions:1});
      turn(table,'rotation',keys.map(t=>[0,Math.sin(t*Math.PI/4),0,Math.cos(t*Math.PI/4)]));
    }
  };
  return encodeWatchModel(scene,null,{...frame,camera,work});
}
