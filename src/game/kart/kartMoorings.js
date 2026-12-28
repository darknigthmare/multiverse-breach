import { addQuad,addCylinder,addTriangle } from './kartMeshPrimitives.js';
import { mixColor } from '../watch/mesh.js';
import { tint } from './kart3DMath.js';

const rocks=new Set(['rock','mountain','canyon']);
const trunks=new Set(['palm','tree','voxel-tree','mushroom']);
const bare=(kind)=>rocks.has(kind)||trunks.has(kind);

// Use the *actual* base of the model, including its orientation and the
// planner's scale. An arch may have no contact at all under its centre.
export function setOnGround(grid,plan,l,model){
  const k=Number(l.scale)||1,a=Number(l.rotation)||0;
  const c=Math.cos(a)*k,s=Math.sin(a)*k;
  const p=model.positions,w=Number(l.x)||0,d=Number(l.z)||0;
  const bed=grid.height(w,d),water=plan.coastal?0:-Infinity;
  let high=-Infinity,low=Infinity;
  const edges=[],points=new Map();
  for(let i=0;i<p.length;i+=9){
    const base=[];
    for(let j=i;j<i+9;j+=3){
      const x=w+p[j]*c+p[j+2]*s,z=d+p[j+2]*c-p[j]*s;
      const grade=grid.height(x,z);
      // A sloping shelf can meet a hillside before the lowest vertex does.
      // Keep this contact as well as the actual bottom perimeter.
      high=Math.max(high,grade-p[j+1]*k);
      if(p[j+1]>.0001)continue;
      base.push([x,z]);
      low=Math.min(low,grade);
    }
    if(base.length===2)edges.push(base);
    if(base.length===1){
      const [x,z]=base[0];
      points.set(x+':'+z,base[0]);
    }
  }
  if(!Number.isFinite(low))low=bed;
  if(!Number.isFinite(high))high=low;
  // Bury rounded feet and keep thin thresholds visible.
  const rock=rocks.has(l.kind),sink=rock?Math.min(6.5,l.height*k*.158):trunks.has(l.kind)?1.34:.63;
  const top=Math.max(water,high)-sink;
  // A rounded foot may touch the ground at a single point. Leave no
  // duplicate post inside a skirt that already covers the same corner.
  if(points.size)for(const edge of edges)for(const [x,z] of edge)points.delete(x+':'+z);
  const studs=[];
  for(const [x,z] of points.values()){
    const bottom=grid.height(x,z);
    if(bottom<top-.02)studs.push([x,bottom,z]);
  }
  return {top,high,low,bed,edges,studs,sink};
}

function gravel(m,l,grid,p,anchor,radius){
  const material=mixColor(p.stone,p.frame,.39);
  for(let i=0;i<3;i++){
    const a=anchor+.53+2.12*i;
    const x=l.x+radius*Math.cos(a)*.67,z=l.z+radius*Math.sin(a)*.67;
    const y=grid.height(x,z);
    if(p.coastal&&y<-.75)continue;
    const size=radius*(.37-.062*i);
    const tip=[x+.14*size,y+size*(.52+i*.18),z-size*.29];
    const point=k=>[x+Math.cos(a+k*2*Math.PI/5)*size,y-size*.41,z+Math.sin(a+k*2*Math.PI/5)*size*.87];
    for(let j=0;j<5;j++)addTriangle(m,point(j),tip,point(j+1),j===3?p.tip:tint(material,.76+j*.088));
  }
}

// Where the downhill foot is above the slope, continue the bottom edges
// into the exact triangles below. The support never widens the footprint.
export function seatLandmark(m,l,grid,plan,pose){
  const k=Number(l.scale)||1,{top,bed,edges}=pose;
  const radius=k*Math.min(l.width,l.depth)*.48;
  const damp=plan.coastal && bed<0;
  const deep=mixColor(plan.stone,'#111a30',.23);
  let curtains=0;
  for(const [[a,b],[x,z]] of edges){
    const y=grid.lowest(a,b,x,z);
    if(y>=top-.02)continue;
    addQuad(m,[x,top+.018,z],[a,top+.018,b],[a,y-.28,b],[x,y-.28,z],
      curtains%4===0?deep:plan.stone);
    curtains++;
  }
  for(const [x,y,z] of pose.studs){
    const r=Math.min(1.63,radius*.148);
    addCylinder(m,x,y-.63,z,r,top-y+.96,deep,6,r*.67);
  }
  if(!l.decorative||radius<2.8)return curtains;
  if(rocks.has(l.kind)){
    gravel(m,l,grid,plan,(l.x+3*l.z)*.011,radius);
  }else if(!bare(l.kind)&&damp){
    // Copper waterline around working pontoons. Freestanding arches keep
    // the opening between their two sets of supports.
    if(!['arch','gate','ring'].includes(l.kind)){
      const down=Math.min(bed-1,pose.low-.5);
      addCylinder(m,l.x,down,l.z,radius,1-down,deep,8,radius*.98);
      addCylinder(m,l.x,.44,l.z,radius,1.04,plan.frame,8,radius*.93);
    }
  }
  return curtains;
}
