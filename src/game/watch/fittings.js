import {
  addBox as box,addCylinder as cylinder,addSphere as globe,addTaperedBlock as plinth,
  addTriangle as tri,beam
} from '../kart/kartMeshPrimitives.js';
import { material,surface } from './mesh.js';

const tau=2*Math.PI;

// Different silhouettes are visible before the mechanism panel opens.
// The registration lamp uses the same slot number as its three needles.
export function fitting(mesh,code,slot,paint){
  const {brass,base,stone,trim,ink}=paint;
  const lamp=material(paint.amber,surface.signal+slot);
  const post=(x,y,r,h,c,r2=r)=>cylinder(mesh,x,y,0,r,h,c,8,r2);
  const bar=(a,b,r,c)=>beam(mesh,a,b,r,c);
  const bulb=(x,y,z,r,c)=>globe(mesh,x,y,z,r,r,r,c,8,4);
  function wheel(x,y,z,r,border,n=12){
    for(let i=0;i<n;i++){
      const a=i*tau/n,b=(i+1)*tau/n;
      bar([x+r*Math.cos(a),y+r*Math.sin(a),z],[x+r*Math.cos(b),y+r*Math.sin(b),z],.024,border);
    }
  }
  plinth(mesh,0,0,0,1.52,.25,.68,.85,stone);
  box(mesh,0,.24,0,1.24,.61,.52,base);
  box(mesh,0,.37,.27,1.15,.41,.035,ink);
  for(const x of [-.38,0,.38]){
    bulb(x,.574,.3,.126,brass);
    box(mesh,x,.515,.425,.034,.12,.02,lamp);
  }
  box(mesh,0,.81,0,1.42,.09,.63,brass);
  switch(code){
    case 'a':
      post(0,.89,.075,.94,brass,.036);
      for(const d of [-1,1]){
        bar([.15*d,1.08,0],[.54*d,1.52,0],.035,trim);
        wheel(.49*d,1.54,0,.17,brass,8);
      }
      bulb(0,1.88,0,.11,lamp);
      break;
    case 'g':
      for(const x of [-.51,.51])box(mesh,x,.9,0,.09,.84,.13,trim);
      box(mesh,0,1.7,0,1.24,.08,.14,brass);
      for(let k=0;k<6;k++)bar([-.33,1.39,.02*k],[.33,1.39,.02*k],.078,k%2?stone:base);
      bar([-.54,1.39,.13],[.59,1.39,.13],.073,brass);
      bar([.12,1.73,.26],[.12,1.09,.26],.02,brass);
      wheel(.12,1.077,.26,.12,lamp,8);
      break;
    case 'v':
      post(0,.89,.25,.4,trim);
      bar([-.64,1.26,0],[.64,1.26,0],.11,base);
      for(const x of [-.53,.53])box(mesh,x,1.09,0,.09,.34,.34,brass);
      wheel(0,1.37,.21,.38,lamp);
      for(const a of [0,2.1,4.2])bar([0,1.37,.21],[.38*Math.cos(a),1.37+.38*Math.sin(a),.21],.029,brass);
      bulb(0,1.37,.21,.08,base);
      break;
    case 'h':
      post(0,.9,.27,.25,brass,.46);
      for(const d of [-1,0,1]){
        const h=d?.44:.68;
        plinth(mesh,.16*d,1.12,0,.226,h,.28,.05,lamp);
      }
      for(const x of [-.49,.49])bar([x,.94,0],[x,1.83,0],.032,trim);
      plinth(mesh,0,1.78,0,1.11,.22,.46,.39,stone);
      break;
    case 'p':
      for(const x of [-.46,.46])box(mesh,x,.9,0,.085,.77,.15,brass);
      box(mesh,0,1.61,0,1.17,.09,.26,trim);
      post(0,1.16,.06,.75,brass);
      box(mesh,0,1.125,0,.72,.096,.46,lamp);
      bar([-.37,1.88,0],[.37,1.88,0],.037,base);
      for(const x of [-.37,.37])bulb(x,1.88,0,.07,brass);
      break;
    case 'r':
      post(0,.88,.17,.58,base,.06);
      globe(mesh,0,1.42,.06,.45,.45,.09,ink,12,4);
      wheel(0,1.42,.16,.454,brass);
      for(let k=0;k<12;k++)bulb(.38*Math.sin(k*tau/12),1.42+.38*Math.cos(k*tau/12),.168,.024,trim);
      bar([0,1.42,.18],[.24,1.64,.18],.021,lamp);
      bar([0,1.42,.18],[-.18,1.53,.18],.029,lamp);
      break;
    case 'b':
      for(const x of [-.56,.56])box(mesh,x,.9,0,.074,.96,.08,trim);
      box(mesh,0,1.83,0,1.36,.1,.2,brass);
      for(const x of [-.33,0,.33]){
        const h=x===0?.31:.57;
        bar([x,1.84,0],[x,1.22+h,0],.017,trim);
        post(x,.97+h,.151,.28,brass,.073);
        bulb(x,.933+h,0,.068,lamp);
      }
      break;
    case 'm':
      post(0,.9,.14,.53,brass,.06);
      for(const d of [-1,1])bar([0,1.025,0],[d*.49,1.46,0],.034,trim);
      globe(mesh,0,1.52,.035,.43,.43,.064,lamp,10,5);
      wheel(0,1.52,.1,.438,brass,8);
      break;
    case 'f':
      post(0,.89,.28,.31,base,.36);
      for(const d of [-1,1]){
        bar([0,1.16,.04],[d*.26,1.44,.05],.026,brass);
        for(let i=0;i<3;i++){
          const x=d*(.26-.128*i),y=1.44+.18*i;
          tri(mesh,[x,y,0],[x+d*.37,y+.22,.04],[x+d*.17,y-.04,.08],i===2?lamp:trim);
        }
      }
      post(0,1.17,.039,.66,brass);
      bulb(0,1.84,0,.115,lamp);
      break;
    case 'l':
      for(const d of [-1,1]){
        const x=d*.285;
        box(mesh,x,.92,0,.54,.73,.11,brass);
        box(mesh,x,.983,.063,.45,.62,.03,trim);
        for(let k=0;k<5;k++)box(mesh,x,1.09+k*.093,.09,.29,.025,.02,ink);
      }
      bulb(.37,1.089,.118,.092,lamp);
      break;
  }
}

// The landing plaque is flush with the ground so the return point is
// traversable from every actual approach. Four small studs mark north.
export function landing(mesh,slot,paint){
  const edge=material(paint.amber,surface.marker+slot);
  cylinder(mesh,0,.004,0,.874,.016,paint.base,12);
  cylinder(mesh,0,.02,0,.806,.009,edge,12);
  cylinder(mesh,0,.03,0,.728,.006,paint.ink,12);
  tri(mesh,[-.34,.04,.32],[.34,.04,.32],[0,.04,-.585],edge);
  tri(mesh,[-.28,.042,.32],[.28,.042,.32],[0,.042,.063],paint.ink);
  for(const x of [-.21,-.07,.07,.21])box(mesh,x,.028,-.635,.069,.013,.054,paint.brass);
}
