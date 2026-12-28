import { surface } from '../../src/game/watch/mesh.js';
import { exhibitNames } from '../../src/game/watch/roomExhibit.js';
import { encodeCraft } from './craftModel.js';
import { encodeWatchModel } from './watchModel.js';
import { spindlePose,workshopClips } from './workshopClips.js';

export function needsFrontage(models){
  for(const {vertices} of models){
    for(let i=9;i<vertices.length;i+=30)if(vertices[i]===surface.facade)return true;
  }
  return false;
}

// Rest geometry is in room coordinates. Move only articulated parts to
// their local pivots. Children retain the exact instance placements.
function atPivot(model){
  if(!model.motion)return model;
  const vertices=model.rest.slice(),{pivot}=model.motion;
  for(let i=0;i<vertices.length;i+=10){
    for(let j=0;j<3;j++)vertices[i+j]-=pivot[j];
  }
  return {...model,vertices};
}

export function encodeWorkshop(scene,maps,frame,data,isolate=false){
  if(scene.stand)return encodeCraft(scene,frame,data,isolate);
  const {world,exhibit,lot,machine,tour,entry}=data;
  const item=data.displays[exhibit];
  const joints=new Map(),moving=new Map(scene.joints.map(m=>[m.name,m.motion]));
  let article;
  const models=scene.models.map(atPivot);
  const title=world+' · '+entry.name[0]+(item?' · '+item.label[0]:'');
  let {camera}=frame;
  const extras={world,route:data.route,unit:'metre',axes:data.grid.axes,lot,entry,exhibit,model:item,
    card:data.card,machine,seen:tour.seen,solved:tour.solved,guide:tour.guide};
  if(isolate){
    if(!item)throw Error('Choose a display first');
    const model=models.find(m=>m.name===item.name),[pose]=model.poses;
    const dy=scene.bounds.low;
    models.splice(0,models.length,{...model,poses:[[0,pose[1]-dy,0,0,pose[4]]]});
    const [x,y,z]=camera.eye;
    camera={...camera,eye:[x,y-dy,z]};
    extras.pivot=[0,0,0];extras.stand=dy;
  }
  const work={
    title,models,extras,isolate,
    node(name,entry,index){
      const motion=moving.get(name);
      if(motion){
        joints.set(index,motion);
        entry.extras={motion};
        Object.assign(entry,spindlePose(motion,machine.turns,machine.selected,tour.seen,tour.solved));
      }
      if(name===exhibitNames[exhibit])article=index;
      const label=data.displays.find(d=>name===d.name);
      if(label)entry.extras=label;
    },
    finish(gltf,writer){
      workshopClips(gltf,writer,scene.room,data,joints,article);
    }
  };
  return encodeWatchModel(scene,needsFrontage(models)?maps:null,{...frame,camera,work});
}
