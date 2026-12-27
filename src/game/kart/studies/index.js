import {districtHorizon} from '../../architecturalHorizons.js';
import {panelBuildings} from '../kartFrontageMesh.js';
import {meshBuilder,mergePlaced} from '../kartMeshPrimitives.js';
import {monumentKit} from '../kartMonumentKit.js';
import {architecture} from './architecture.js';
import {machines} from './machines.js';
import {gardens} from './gardens.js';
import {civic} from './civic.js';
import {stage} from './stage.js';
import {transport} from './transport.js';
import {commons} from './commons.js';
import {optics} from './optics.js';
import {corners} from './corners.js';
import {crafts} from './crafts.js';
import {stalls} from './stalls.js';
import {plans} from './plans.js';

const library={...architecture,...machines,...gardens,...civic,...transport,...commons,...optics,...corners,...crafts,...stalls,...stage};
export function courseStudy(world,lot){
  if(!world||!lot.label||lot.decorative||!Object.hasOwn(plans,world))return null;
  const labels=plans[world];
  return Object.hasOwn(labels,lot.label)?labels[lot.label]:null;
}

// The sheet uses the dimensions of the surveyed footprint, in hundredths.
// A part is [name, x, base y, z, width, height, depth, optional yaw in degrees].
// Work in the same space as the original monuments. Keep the two vertex
// streams separate to retain the single atlas draw pass, even on mobile.
function fit(part,w,h,d){
  const scales=[w*.01,h*.01,d*.01];
  for(let i=0;i<part.positions.length;i++){
    part.positions[i]*=scales[i%3];
    part.normals[i]/=scales[i%3];
  }
}

export function buildStudy(mesh,world,lot,sheet,plan){
  const plate=districtHorizon(world),faces=meshBuilder();
  for(const [name,x=0,y=0,z=0,w=100,h=100,d=100,yaw=0] of sheet){
    const solid=meshBuilder(),tiles=meshBuilder();
    const kit=monumentKit(solid,tiles,plate,lot);
    library[name](kit,solid,plan);
    fit(solid,w,h,d);fit(tiles,w,h,d);
    mergePlaced(mesh,solid,x,y,z,yaw*Math.PI/180);
    mergePlaced(faces,tiles,x,y,z,yaw*Math.PI/180);
  }
  // For a non-building on a signed plot (e.g. a bus replacing a block)
  // set the district frieze on a low curb, clear of the main silhouette.
  if(!faces.positions.length&&panelBuildings.includes(lot.kind)){
    const {wall,deep}=monumentKit(mesh,faces,plate,lot);
    wall(7,0,0,-46,48,7,5,deep,null);
  }
  fit(mesh,lot.width,lot.height,lot.depth);
  fit(faces,lot.width,lot.height,lot.depth);
  return faces;
}
