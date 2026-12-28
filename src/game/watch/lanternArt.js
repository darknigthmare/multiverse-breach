import {
  addBox as box,addCylinder as cylinder,addTriangle as tri,addQuad as quad,beam
} from '../kart/kartMeshPrimitives.js';
import { material,surface } from './mesh.js';
import { switchYaw } from './lanternState.js';

const warm=material('#ffae46',surface.lamp),cool=material('#59dbff',surface.lamp);
const jewel=phase=>phase?cool:warm;

// The square plinth sits 80 cm away from the tile centre, diagonally
// between the four paths. Even on stair tiles the foot stays on level stone.
function pedestal(m,p){
  const {brass,ink,base,trim}=p;
  cylinder(m,0,.005,0,.59,.017,brass,12);
  cylinder(m,0,.022,0,.537,.016,ink,12);
  for(const d of [-1,1]){
    const color=d<0?warm:cool;
    tri(m,[d*.06,.042,.38],[d*.413,.042,0],[d*.06,.042,-.38],color);
  }
  const z=-.8;
  cylinder(m,0,0,z,.226,.083,base,8,.207);
  cylinder(m,0,.083,z,.205,.05,brass,8,.165);
  cylinder(m,0,.133,z,.166,.556,base,8,.108);
  cylinder(m,0,.69,z,.115,.071,brass,8,.196);
  box(m,0,.76,z,.397,.286,.247,ink);
  for(const d of [-1,1]){
    const x=d*.153;
    box(m,x,.768,z,.051,.343,.272,brass);
    box(m,x,.808,z+.145,.046,.183,.022,d<0?warm:cool);
    beam(m,[x,.97,z],[d*.226,1.33,z],.024,trim);
    beam(m,[d*.226,1.33,z],[0,1.51,z],.023,brass);
  }
  box(m,0,.781,z+.136,.246,.05,.024,brass);
  for(let i=-2;i<=2;i++)box(m,.048*i,.837,z+.137,.016,i===0?.077:.046,.017,trim);
  box(m,0,1.49,z,.063,.071,.061,brass);
}

// A faceted blue lozenge and a round amber lens can also be told
// apart in monochrome. The arm rocks across the centre on each flip.
function handle(m,p,phase){
  const x=phase?.107:-.107,z=-.8;
  const light=jewel(phase),r=.088;
  beam(m,[0,.9,z+.031],[x,1.245,z+.031],.031,p.brass);
  box(m,0,.876,z+.143,.123,.119,.052,p.base);
  box(m,0,.883,z+.173,.065,.065,.018,light);
  const sides=phase?4:10,h=1.251;
  for(let i=0;i<sides;i++){
    const at=(k,d,w)=>[x+Math.sin(k*2*Math.PI/sides)*w,h+Math.cos(k*2*Math.PI/sides)*w,z+d];
    quad(m,at(i,0,r),at(i+1,0,r),at(i+1,.063,r),at(i,.063,r),p.brass);
    // Each face has its own tint, including a white glint near the top.
    const facet=(phase?['#a1f3ff','#1a72aa','#28abd4','#e9ffff']:
      ['#ffda88','#ffd066','#ef9429','#bd5726','#dc6417','#d78325','#ee9f41','#fff8c7','#ffd877','#ffe1b4'])[i];
    for(const d of [0,.063])tri(m,at(i,d,r),at(i+1,d,r),[x,h,z+(d?.109:-.046)],material(facet,surface.lamp));
  }
  box(m,x*.5,1.075,z+.079,.068,.035,.065,p.brass);
  const handleX=x*.5;
  box(m,handleX,1.076,z+.168,.222,.056,.073,p.brass);
  box(m,handleX,1.092,z+.205,.171,.026,.008,light);
  for(const d of [-1,1]){
    box(m,handleX+d*.111,1.067,z+.168,.027,.072,.089,p.base);
    box(m,handleX+d*.111,1.087,z+.214,.016,.028,.005,p.trim);
  }
  beam(m,[x*.5,1.076,z+.035],[x*.5,1.076,z+.172],.027,p.brass);
}

export function lampSwitch(groups,p,x,y,z){
  const yaw=-switchYaw;
  groups.place('switch',m=>pedestal(m,p),x,y,z,yaw);
  for(const phase of [0,1]){
    const key='handle-'+phase;
    groups.place(key,m=>handle(m,p,phase),x,y,z,yaw);
    groups.items.get(key).when={phase};
  }
}

// The cross is visible from every approach to a locked crossing. The top
// light stays in place after the crew has restored a bridge permanently.
export function lightBarrier(groups,plan,site,x,y,z,yaw){
  const slot=plan.posts.findIndex(p=>p.index===site.index),phase=site.phase;
  const light=jewel(phase),key='barrier-'+slot;
  groups.place('glass-'+phase,m=>{
    for(const d of [-1,1]){
      box(m,0,3.221,d*.191,2.073,.158,.031,light);
      for(const i of [-1,1])box(m,i*1.508,1.156,d*.138,.061,.649,.037,light);
    }
  },x,y,z,yaw);
  groups.place(key,m=>{
    for(const d of [-1,1]){
      beam(m,[d*1.343,.63,0],[-d*1.343,2.252,0],.051,light);
      beam(m,[0,.977,d*.726],[0,1.948,-d*.726],.054,light);
    }
  },x,y,z,yaw);
  groups.items.get(key).when={post:slot,phase};
}
