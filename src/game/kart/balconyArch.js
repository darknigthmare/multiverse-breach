import { BLOOM,sceneEffects } from '../sceneOptics.js';
import { beam,meshBuilder } from './kartMeshPrimitives.js';
import { toMeshData } from './kartEnvironment3D.js';
import { kartSurfaceMatrix,multiply4,scale4 } from './kart3DMath.js';
import { KartRenderer3D } from './kartRenderer3D.js';

export const balconyInk=['#ffb545','#76ffbc','#59d9ff'];
const dark='#0b1c33',brass='#a67a4d',white='#fffbda';

// One drawing in units of a gate radius. The bright inner edge of the
// jambs marks the two ends of the interval used by balconyCrossing.
// Each rail is also a complete beam when seen from behind in overview.
function frame(lane,line){
  const light=balconyInk[lane+1];
  function path(points,r,color,z=0){
    for(let i=1;i<points.length;i++){
      const a=points[i-1],b=points[i];
      line([a[0],a[1],z],[b[0],b[1],z],r,color);
    }
  }
  for(const s of [-1,1]){
    const outline=[[1.07*s,0],[1.07*s,1.43],[.78*s,1.96],[.34*s,2.1]];
    path(outline,.099,dark);
    path(outline,.047,light,.122);
    path([[s*1.07,0],[s*1.07,.23]],.125,brass);
    path([[s*1.03,0],[s*1.03,.96]],.029,white,.16);
    path([[1.25*s,1.17],[1.25*s,1.53],[.95*s,2.04]],.036,brass);
    for(let i=0;i<3;i++){
      const y=.48+i*.16;
      path([[1.12*s,y],[1.23*s,y+.07]],.027,light,.085);
    }
  }
  path([[-.43,2.12],[.43,2.12]],.138,dark);
  path([[-.23,1.99],[.23,1.99]],.079,dark);
  path([[-.23,2.26],[.23,2.26]],.081,dark);
  if(lane){
    for(const n of [-.125,.125]){
      path([[(n-.09)*lane,1.97],[(n+.075)*lane,2.12],[(n-.09)*lane,2.27]],.047,light,.2);
    }
  }else{
    path([[0,1.96],[.16,2.12],[0,2.28],[-.16,2.12],[0,1.96]],.041,light,.2);
  }
}

export function balconyMesh(lane){
  const mesh=meshBuilder();
  frame(lane,(a,b,r,ink)=>beam(mesh,a,b,r,ink));
  return toMeshData(mesh);
}

export class BalconyRenderer extends KartRenderer3D{
  _drawRaceObjects(engine,guide){
    super._drawRaceObjects(engine,guide);
    const gate=engine.passages?.gates[0];
    if(!gate)return;
    const key='balcony-'+gate.lane;
    if(!this.primitives.has(key)){
      this.primitives.set(key,this._uploadMesh(balconyMesh(gate.lane)));
    }
    const base=kartSurfaceMatrix(this.scene.terrain,gate.x,gate.y,gate.angle,.76);
    const transform=multiply4(base,scale4(gate.radius));
    this._drawMesh(this.primitives.get(key),transform,[1,1,1,1],.18);
  }
}

export function balconyArch(c,engine){
  const gate=engine.passages?.gates[0];
  if(!gate)return;
  const p=engine.projectRoadObject(gate,gate.index);
  if(!p||p.forward>400)return;
  const r=gate.radius*p.roadScale;
  const light=balconyInk[gate.lane+1];
  c.save();
  c.globalAlpha=Math.min(1,Math.max(0,(400-p.forward)/100));
  c.translate(p.x,p.y);
  c.scale(r,-r*.87);
  if(sceneEffects()&BLOOM){
    for(const side of [-1,1]){
      const shine=c.createRadialGradient(side*.95,0,0,side*.95,0,.62);
      shine.addColorStop(0,light+'bb');
      shine.addColorStop(1,light+'00');
      c.save();
      c.scale(1,.27);
      c.fillStyle=shine;c.fillRect(side*.95-.62,-.62,1.24,1.24);
      c.restore();
    }
  }
  c.lineCap='round';
  frame(gate.lane,(a,b,r,color)=>{
    c.strokeStyle=color;c.lineWidth=r*2;
    c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke();
  });
  c.restore();
}
