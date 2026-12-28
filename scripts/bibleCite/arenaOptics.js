import { watchInstances } from '../../src/game/watch/software.js';
import { watchView } from '../../src/game/watch/view.js';
import { cameraRotation } from './watchModel.js';

const tau=Math.PI*2;
const aspect=16/9;

export function lotPieces(instances,lot){
  const key=lot.block?.name||'landmark-'+lot.monument;
  return instances.filter(({model:{name},x,z})=>name===key||name==='steps-'+lot.index||
    lot.garden>=0&&name.startsWith('plant-')&&Math.hypot(x-lot.x,z-lot.z)<3.1);
}

function vertices(pieces,visit){
  for(const {model:{vertices:p},c,s,k,x,y,z} of pieces){
    for(let i=0;i<p.length;i+=3*10){
      for(let j=i;j<i+30;j+=10)visit(x+k*(c*p[j]+s*p[j+2]),y+k*p[j+1],z+k*(c*p[j+2]-s*p[j]));
    }
  }
}

function aim(lot,eye,pieces){
  let high=0;
  vertices(pieces,(_x,y)=>{high=Math.max(high,y);});
  const bearing=Math.atan2(lot.x,eye[2]-lot.z);
  const yaw=bearing<0?bearing+tau:bearing;
  const pitch=Math.atan2(high*.5-eye[1],Math.hypot(lot.x,lot.z-eye[2]));
  const view=watchView(eye,yaw,pitch,1600,900);
  let edge=.001;
  vertices(pieces,(x,y,z)=>{
    x-=eye[0];y-=eye[1];z-=eye[2];
    const project=p=>p[0]*x+p[1]*y+p[2]*z;
    const depth=project(view.forward);
    if(!(depth>.1))throw Error('Lot behind the survey camera');
    edge=Math.max(edge,Math.abs(project(view.right))/(aspect*depth),Math.abs(project(view.up))/depth);
  });
  return {eye,yaw,pitch,yfov:2*Math.atan(edge/.918),aspectRatio:aspect,high};
}

export function quarterShots(scene){
  const instances=watchInstances(scene);
  const eye=[0,7.44,scene.plan.middle];
  return scene.plan.lots.map(lot=>{
    const pieces=lotPieces(instances,lot);
    const {index,block,monument,garden}=lot;
    const prop=scene.track.environment.landmarks[monument];
    const label=block?.title||(prop?[prop.label,prop.labelEn||prop.label]:['Jardin '+(garden+1),'Garden '+(garden+1)]);
    const category=block?'house':prop?'landmark':'garden';
    const nodes=pieces.map(p=>({model:p.model.name,position:[p.x,p.y,p.z],scale:p.k,yaw:Math.atan2(p.s,p.c)}));
    return {number:index+1,category,label,nodes,orientation:lot.yaw,centre:[lot.x,lot.level,lot.z],
      ...(block?{house:block}:prop?{landmark:monument+1}:{garden:garden+1}),
      lens:aim(lot,eye,pieces)};
  });
}

// Five tenths of a second held at each sight and a gentle turn along the
// shorter arc. The last quaternion is the first with the opposite sign.
// They represent the same orientation after one full revolution.
export function streetKeys(shots){
  const times=[0],keys=[],lenses=shots.map(s=>s.lens);
  keys.push(...cameraRotation(lenses[0].yaw,lenses[0].pitch));
  for(let i=0;i<lenses.length;i++){
    const a=lenses[i],b=lenses[(i+1)%lenses.length];
    const arc=b.yaw-a.yaw+(i===lenses.length-1?tau:0);
    if(!(arc>0&&arc<Math.PI))throw Error('Street out of order');
    for(let j=0;j<=12;j++){
      const n=j/12,t=n*n*(3-2*n);
      times.push(i*2+.5+1.5*n);
      keys.push(...cameraRotation(a.yaw+arc*t,a.pitch+(b.pitch-a.pitch)*t));
    }
  }
  return {times,keys};
}

export function addStreetViews(gltf,writer,shots){
  const children=[];
  function camera(name,lens,number){
    const {eye,yaw,pitch,yfov,aspectRatio}=lens;
    const spec={name,type:'perspective',perspective:{aspectRatio,yfov,znear:.025,zfar:86}};
    const camera=gltf.cameras.push(spec)-1;
    const id=gltf.nodes.push({name,camera,translation:eye,rotation:cameraRotation(yaw,pitch),extras:{stop:number}})-1;
    children.push(id);
    return id;
  }
  for(const s of shots)camera('R'+String(s.number).padStart(2,'0')+' · '+s.label[0],s.lens,s.number);
  const yfov=Math.max(...shots.map(s=>s.lens.yfov));
  const node=camera('Tour des quatorze adresses',{...shots[0].lens,yfov},0);
  gltf.scenes[0].nodes.push(gltf.nodes.push({name:'Belvédère',children})-1);
  const {times,keys}=streetKeys(shots);
  const field=(data,type,extra)=>{
    const bufferView=writer.view(new Uint8Array(new Float32Array(data).buffer));
    return gltf.accessors.push({bufferView,type,componentType:5126,count:times.length,...extra})-1;
  };
  const input=field(times,'SCALAR',{min:[0],max:[times.at(-1)]}),output=field(keys,'VEC4');
  gltf.animations=[{name:'Tour des quatorze adresses',samplers:[{input,output,interpolation:'LINEAR'}],
    channels:[{sampler:0,target:{node,path:'rotation'}}]}];
}
