import { projectCoach } from './kartCoachCamera.js';
import { riderMesh } from './kartRiderModel.js';
import { riderPose } from './kartRiderMotion.js';

// All eight sprite views use the same physical aperture and pelvis pin.
// The racing view copies the car's exact projection and clips to the
// cockpit at actual pixel centres. No rectangle approximates a wheel or fin.
export const riderAperture=2.24;
export const riderPivot=[.5,.6875];

function lens(ca,sa,ce,se,scale,mid,base){
  const project=(x,y,z)=>{
    const run=sa*x+ca*z;
    return [mid+scale*(ca*x-sa*z),base-scale*(ce*y-se*run),ce*run+se*y];
  };
  return {ca,sa,ce,se,scale,mid,base,project,cut:0,seat:[mid,base,0]};
}

export function ridingCamera(direction,size=192,pitch=.425){
  const a=direction*Math.PI/4;
  return {camera:lens(Math.cos(a),Math.sin(a),Math.cos(pitch),Math.sin(pitch),
    size/riderAperture,size*riderPivot[0],size*riderPivot[1]),size,x:0,y:0};
}

export function seatDepth(view){
  const {ca,sa,ce,se,scale,seat}=view.camera;
  const size=Math.ceil(scale*riderAperture)+2,mirror=se<0;
  const x=Math.floor(seat[0]-size*riderPivot[0]);
  const y=Math.floor(seat[1]-size*(mirror?.713:riderPivot[1]));
  const camera=lens(ca,sa,ce,se,scale,seat[0]-x,seat[1]-y);
  const surface=new Float32Array(size*size).fill(-Infinity);
  for(let j=0;j<size;j++){
    if(y+j<0||y+j>=view.size)continue;
    const start=(y+j)*view.size+x;
    for(let i=Math.max(0,-x);i<Math.min(view.size-x,size);i++){
      surface[j*size+i]=view.z[start+i]-seat[2];
    }
  }
  return {camera,size,x,y,surface};
}

export function riderView(model,target,action,amount=1,solo=null){
  const mesh=riderMesh(model,riderPose(model.profile,action,amount),[0,0,0],solo);
  const view=projectCoach(mesh,0,target.size,false,target.camera);
  view.rider=true;
  if(target.surface)for(let k=0;k<view.z.length;k++){
    const edge=target.surface[k];
    if(view.z[k]<=edge)view.face[k]=-1;
    view.z[k]=Math.max(view.z[k],edge);
  }
  return view;
}
