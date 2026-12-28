import {
  addBox as box,addCylinder as cylinder,addQuad as quad,addTriangle as tri
} from '../kart/kartMeshPrimitives.js';
import { instanceMap,material,mixColor,surface } from './mesh.js';
import { craftStand } from './craftStand.js';
import { radial,raisedNumber } from './roomSmith.js';

export const exhibitNames=['maquette','glass','gears'];

// Pin one unmodified display to a calibrated turntable. The original
// scale, UVs and pivot of the street model survive the second placement.
export function exhibitBounds(model){
  const [pose]=model.poses,k=pose[4],v=model.vertices;
  let low=Infinity,high=-Infinity,width=0;
  for(let i=0;i<v.length;i+=10){
    const y=v[i+1]*k+pose[1],d=k*k*(v[i]**2+v[i+2]**2);
    low=Math.min(low,y);high=Math.max(high,y);width=Math.max(width,d);
  }
  const centre=(high+low)*.5;
  let radius=0;
  for(let i=0;i<v.length;i+=10){
    const y=v[i+1]*k+pose[1]-centre;
    radius=Math.max(radius,k*k*(v[i]**2+v[i+2]**2)+y*y);
  }
  return {low,high,centre,radius:Math.sqrt(radius),reach:Math.sqrt(width)};
}

function turntable(m,shape,p,n){
  const r=shape.reach+.089,h=shape.low;
  cylinder(m,0,-.17,0,r*.88,h-.048,p.iron,32,r*.753);
  cylinder(m,0,h-.242,0,r*.816,.131,p.brass,36,r);
  cylinder(m,0,h-.111,0,r,.059,p.dial,40);
  cylinder(m,0,h-.105,0,r+.002,.017,p.blue,40);
  cylinder(m,0,h-.053,0,r,.053,p.rim,40,r-.038);
  cylinder(m,0,h-.014,0,r-.049,.015,p.ink,40);
  for(let i=0;i<48;i++){
    const a=i*Math.PI/24,c=Math.cos(a),s=Math.sin(a);
    const wide=i%6===0,k=wide?.029:.013;
    const pos=(u,y)=>[s*(r+.003)+c*u,h+y,c*(r+.003)-s*u];
    quad(m,pos(-k,-.091),pos(k,-.091),pos(k,wide?-.048:-.068),pos(-k,wide?-.048:-.068),wide?p.porcelain:p.brass);
  }
  const z=r*.873;
  box(m,0,h-.269,z,.32,.151,.093,p.iron);
  box(m,0,h-.246,z+.044,.279,.112,.033,p.dial);
  raisedNumber(m,0,h-.19,z+.064,n,p.target,.403);
}

function rotunda(m,p){
  const base=material(mixColor('#061426',p.ink,.376),surface.wall);
  const bay=mixColor(p.ink,p.enamel,.316);
  cylinder(m,0,-.24,0,4.7,.105,material(p.enamel,surface.paving),32);
  radial(m,24,t=>{
    const a=4.426*Math.tan(Math.PI/24);
    box(t,0,-.154,4.438,2*a+.006,6.71,.114,base);
    box(t,0,.257,4.362,1.053,4.018,.107,bay);
    box(t,0,.318,4.294,.94,3.966,.043,p.dial);
    box(t,a-.033,-.071,4.36,.065,5.797,.167,p.iron);
    box(t,0,.12,4.219,a*2,.049,.043,p.rim);
    box(t,0,3.845,4.197,a*2,.076,.056,p.accent);
  });
  radial(m,8,t=>{
    for(const s of [-1,1]){
      const x=s*.112;
      box(t,x,1.44,4.231,.024,.193,.038,p.iron);
      box(t,x,1.972,4.231,.024,.193,.038,p.iron);
    }
    tri(t,[0,1.559,4.211],[0,2.025,4.211],[.165,1.78,4.205],p.steel);
    tri(t,[0,1.559,4.211],[-.165,1.78,4.205],[0,2.025,4.211],p.brass);
    box(t,0,-.13,3.062,.023,.01,2.364,p.rim);
    box(t,0,4.261,4.196,.043,.461,.068,p.fire);
  });
}

export function buildExhibit(hall,index){
  const {plan,track,terrain,paint,room,tint}=hall;
  const groups=instanceMap();
  let bounds,stand;
  if(index>=exhibitNames.length){
    ({bounds,stand}=craftStand(groups,hall,index-exhibitNames.length));
  }else{
    const model=hall.models.find(m=>m.name===exhibitNames[index]);
    if(!model)throw Error('Missing local exhibit');
    bounds=exhibitBounds(model);
    const [pose]=model.poses;
    groups.items.set(model.name,{...model,poses:[[0,pose[1],0,0,pose[4]]]});
    groups.place('turntable',m=>turntable(m,bounds,paint,index+1),0,0,0);
  }
  groups.place('rotunda',m=>rotunda(m,paint),0,0,0);
  const welcome=[
    [-.854,2.267,.623,2.11,0,0],[.754,1.86,-.745,1.732,1,0]
  ];
  return {plan,room,exhibit:index,bounds,stand,track,terrain,paint,models:groups.finish(),joints:[],
    water:false,welcome,tint,extent:16,revision:0};
}

// The smallest half-angle of the compact camera is 30.9 degrees. At
// neutral zoom the entire object fits, even between two of its corners.
export function exhibitView(scene,orbit){
  const {centre,radius}=scene.bounds;
  const {yaw,pitch,zoom}=orbit;
  const d=radius*2.176/zoom,along=d*Math.cos(pitch);
  const eye=[-Math.sin(yaw)*along,centre-d*Math.sin(pitch),Math.cos(yaw)*along];
  return {eye,yaw,pitch};
}
