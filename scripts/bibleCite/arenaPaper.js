import { watchInstances } from '../../src/game/watch/software.js';
import { lotPieces } from './arenaOptics.js';
import { ink,ice,mint,paper,sun,plum,group,rect,trail,spot,label,pin,xml,number,polygon } from './registerInk.js';

const colours={garden:mint,landmark:sun,house:ice};

// Horizontal hulls for both the footprint and upper part of each model.
// This deliberately uses the same instance and yaw as the GLB and PNG.
function hull(points){
  const turn=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
  const chain=ps=>{
    const row=[];
    for(const p of ps){
      while(row.length>1&&turn(row.at(-2),row.at(-1),p)<=0)row.pop();
      row.push(p);
    }
    return row.slice(0,-1);
  };
  points.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
  return chain(points).concat(chain(points.reverse()));
}

function shape(p,X,Z,shade,dark){
  const {x,z,c,s,k,model:{vertices:a}}=p;
  const points=[];
  let high=0;
  for(let i=0;i<a.length;i+=10){
    points.push([X(x+k*(c*a[i]+s*a[i+2])),Z(z+k*(c*a[i+2]-s*a[i])),a[i+1]]);
    high=Math.max(high,a[i+1]);
  }
  const cap=points.filter(p=>p[2]>=high*.76);
  return polygon(hull(points),shade)+(cap.length>2?polygon(hull(cap),dark):'');
}

export function quarterSheet(scene,data,focus=0){
  const {middle,lots,world}=scene.plan,{floor,street,camera}=data;
  const pieces=watchInstances(scene);
  const x0=344,y0=425,k=10.864;
  const X=x=>number(x0+k*x),Z=z=>number(y0+k*(z-middle));
  let background=rect(0,0,1250,850,ink)+rect(661,16,573,818,'#0f2c40',14);
  for(let n=-30;n<=30;n+=5){
    const y=number(y0+k*n);
    background+=trail('M41 '+y+'h590','#183345',1);
    if(Math.abs(n)<=25)background+=trail('M'+X(n)+' 42v766','#183345',1);
  }
  background+=label(41,36,14,'N ↑',paper,'start')+rect(39,787,10*k,4,paper)+
    rect(39+5*k,787,5*k,4,ice)+label(39,812,15,'0',paper)+
    label(39+5*k,812,15,'5',ice)+label(39+10*k,812,15,'10 m',paper);
  let art='',notes=label(691,58,Math.min(21,797/world.length),world,paper,'start')+
    label(691,89,16,'EXTINCTION   /   '+data.mission.toUpperCase()+'    ·    14 ADRESSES',ice,'start');
  for(const entry of street){
    const {number:n,category,label:[title],centre:[x,,z]}=entry;
    const c=colours[category],lot=lots[n-1],on=n===focus;
    let piece='';
    const stand=lotPieces(pieces,lot).sort((a,b)=>Number(b.model.name.startsWith('steps-'))-Number(a.model.name.startsWith('steps-')));
    for(const model of stand){
      const base=model.model.name.startsWith('steps-');
      piece+=shape(model,X,Z,base?'#16344c':c,base?'#274153':on?'#fbf1dc':'#275470');
    }
    if(on)piece+=spot(X(x),Z(z),25,paper);
    art+=group('lot-'+n,piece+pin(X(x),Z(z),n,c,16),{'data-lot':n});
    const y=130+(n-1)*43.7;
    notes+=group('name-'+n,(on?rect(674,y-19,546,38,'#28495b',5):'')+
      pin(705,y,n,c,13)+label(733,y+6,Math.min(18,803/Math.max(1,title.length)),title,on?paper:c,'start'),
      {'data-lot':n});
  }
  for(const item of pieces)if(/^(?:porch|trough)-?/.test(item.model.name))art+=shape(item,X,Z,'#98aeb7','#355876');
  let base=rect(X(floor.minX),Z(-floor.maxY),k*(floor.maxX-floor.minX),k*(floor.maxY-floor.minY),'#2d5366');
  for(const b of floor.boxes)base+=rect(X(b.x),Z(-b.y-b.h),b.w*k,b.h*k,b.shutter?plum:b.kind==='wall'?'#78909e':'#87a5bc');
  for(const g of floor.gates||[])base+=pin(X(g.wx),Z(-g.wy),g.id,'#c6affa',10);
  const [x,,z]=camera.eye;
  const look=(t,r)=>[X(x+Math.sin(camera.yaw+t)*r),Z(z-Math.cos(camera.yaw+t)*r)];
  const half=Math.atan(.5*camera.width/camera.focus);
  const user=polygon([[X(x),Z(z)],look(-half,4.2),look(half,4.2)],'#fdf1d682')+
    polygon([look(0,1.36),look(2.49,.97),look(-2.49,.97)],ink)+spot(X(x),Z(z),5.5,paper);
  for(const [x,name,c] of [[688,'Monument',sun],[899,'Façade',ice],[1085,'Jardin',mint]]){
    notes+=spot(x,771,6,c)+label(x+18,777,16,name,c,'start');
  }
  notes+=label(690,810,14,'Les numéros correspondent aux caméras R01 à R14 du modèle 3D.',paper,'start');
  return xml(1250,850,world+' · Extinction',group('fond',background)+group('rue',art)+
    group('terrain',base)+group('vue',user)+group('cartouche',notes));
}
