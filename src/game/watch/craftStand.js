import {
  meshBuilder,mergePlaced,addBox as box,addQuad as quad,addCylinder as cylinder
} from '../kart/kartMeshPrimitives.js';
import { raisedNumber,star,compassAngle } from './roomSmith.js';
import { glassPieces } from './glassPieces.js';
import { studyCraft,animateCraft } from './craftMotion.js';

const height=1.032,scale=.726;

function impression(m,p,pattern,n){
  box(m,0,.074,.498,.873,.848,.049,p.brass);
  box(m,0,.101,.524,.805,.794,.026,p.dial);
  for(const s of [-1,1]){
    box(m,.455*s,.021,.496,.051,.966,.061,p.rim);
    box(m,.405*s,.121,.537,.013,.763,.019,p.iron);
    for(const y of [.102,.894])star(m,.453*s,y,.534,.043,p.ivory);
    star(m,.364*s,.943,.52,.039,p.fire);
  }
  raisedNumber(m,0,.95,.53,n,p.target,.402);
  const step=.084;
  for(let y=0;y<9;y++)for(let x=0;x<9;x++){
    const u=(x-4)*step,v=.498+(4-y)*step;
    const lit=pattern[y]&(1<<(8-x));
    if(lit){
      box(m,u,v-.032,.535,.064,.064,.018,p.needle);
      // One bevel of unlit ivory stays readable with bloom off.
      quad(m,[u-.032,v+.032,.554],[u+.032,v+.032,.554],
        [u+.024,v+.024,.554],[u-.024,v+.024,.554],p.ivory);
    }else{
      const k=.028,z=.54;
      quad(m,[u-k,v-k,z],[u+k,v-k,z],[u+k,v+k,z],[u-k,v+k,z],(x+y)%2?p.enamel:p.steel);
    }
  }
}

function pedestal(m,p,panel){
  box(m,0,-.139,0,1.076,.221,1.076,p.iron);
  box(m,0,.003,0,1.147,.071,1.147,p.rim);
  box(m,0,.04,0,1.025,.953,1.025,p.wall);
  for(let j=0;j<4;j++){
    const plaque=meshBuilder();
    impression(plaque,p,panel.sides[j],j+1);
    // Camera yaw increases to the right, object space rotates the other way.
    mergePlaced(m,plaque,0,0,0,-j*compassAngle);
  }
  box(m,0,.981,0,1.122,.034,1.122,p.brass);
  cylinder(m,0,1.011,0,.495,height-1.011,p.rim,28);
}

// Bake only the transform for this instrument. The upload path without
// instancing uses world-space dynamic buffers just like the workshop dials.
function onStand(original){
  const vertices=original.vertices.slice();
  for(let i=0;i<vertices.length;i+=10){
    vertices[i]*=scale;
    vertices[i+1]=height+vertices[i+1]*scale;
    vertices[i+2]*=scale;
  }
  const position=v=>v.map((q,i)=>q*scale+(i===1?height:0));
  const {craft}=original,{action}=craft;
  const gain=action.gain*(action.kind==='slide'||action.kind==='rise'?scale:1);
  const changed={...action,pivot:position(action.pivot),gain};
  const moved={...original,poses:[[0,0,0,0,1]],vertices,dynamic:true,
    centre:position(original.centre),radius:original.radius*scale,craft:{...craft,action:changed}};
  return studyCraft(moved);
}

export function craftStand(groups,hall,index){
  const source=hall.models.find(m=>m.craft?.index===index);
  if(!source)throw Error('Missing local workbench');
  const panel=glassPieces(hall.room).panels[index];
  const model=onStand(source);
  groups.items.set(model.name,model);
  groups.place('four-faces',m=>pedestal(m,hall.paint,panel),0,0,0);
  // One fixed focal sphere, including the bottom of the stamp and
  // the tallest tip. Recentring on a moving tool would shake the view.
  const bounds={low:0,high:2.704,centre:1.352,radius:1.583,reach:.812};
  return {bounds,stand:{source,panel,model,height,scale}};
}

export function tickStand(scene,phase,software){
  if(!scene.stand)return;
  const frames=software?96:120;
  const step=Math.floor(phase*frames)/frames;
  if(animateCraft(scene.stand.model,step))scene.revision++;
}
