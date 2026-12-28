import {addQuad,addBox,addTaperedBlock,addCylinder,addTriangle,beam} from './kartMeshPrimitives.js';
import {tint} from './kart3DMath.js';
import {districtHorizon} from '../architecturalHorizons.js';

// The frontages form one contiguous draw range. Their vertex colour channels
// carry UVs and exposure instead of RGB, so the existing 40-byte stride works
// on WebGL 1 as well. A three-pixel guard limits bleed on lower mip levels.
export function panel(face,id,a,b,c,d,light=1){
  const first=face.colors.length;
  addQuad(face,a,b,c,d);
  if(face.colors.length-first!==24)throw Error('Degenerate frontage '+id);
  const x=(id%4)*256,y=(id>>2)*256;
  let p=first;
  for(const [u,v] of [[3,3],[3,253],[253,253],[3,3],[253,253],[253,3]]){
    face.colors[p++]=(x+u)/1024;
    face.colors[p++]=(y+v)/1024;
    face.colors[p++]=light;p++;
  }
}
export function front(face,id,x,y,z,w,h,sign){
  const a=x-sign*w/2,b=x+sign*w/2;
  panel(face,id,[a,y+h,z],[a,y,z],[b,y,z],[b,y+h,z]);
}
export function sides(face,id,x,y,z,w,h,d){
  for(const sign of [-1,1]){
    const a=sign*w/2+x,b=z+sign*d/2,c=z-sign*d/2;
    panel(face,id,[a,y+h,b],[a,y,b],[a,y,c],[a,y+h,c],.92);
  }
}

export const panelBuildings=['tower','clock-tower','block','house','hangar','arch','gate','castle','ruins'];

export function dressBuilding(mesh,face,l,world){
  const {kind,width:w,height:h,depth:d,color,accent}=l;
  if(!panelBuildings.includes(kind)||!world)return;
  const dark=tint(color,.46),bright=tint(color,1.3);
  const scene=districtHorizon(world);
  const light=scene?.palette[4]||'#fff1b7';
  const base=scene?.palette[5]||dark;
  const crown=Math.min(w,d);
  if(kind==='tower'||kind==='clock-tower'||kind==='block'){
    const rect=kind==='block',clock=kind==='clock-tower';
    const center=rect?.89:.735,top=center*h;
    const dial=clock?Math.min(w*.74,h*.42):0;
    const sill=h*.105,band=top-dial;
    sides(face,0,0,sill,0,w*1.029,band-sill,d*.92);
    for(const dir of [-1,1]){
      const z=dir*d*.514;
      front(face,0,0,sill,z,w*.94,band-sill,dir);
      if(clock){
        front(face,3,0,band,z,dial,dial,dir);
        const x=dir*w*.515;
        const r=Math.min(dial,d*.9)*.5;
        panel(face,3,[x,top,r*dir],[x,top-2*r,r*dir],[x,top-2*r,-r*dir],[x,top,-r*dir]);
      }
      for(const q of [-1,1]){
        const x=q*w*.477;
        addBox(mesh,x,sill,d*.486*dir,w*.079,top-sill,d*.095,base);
        addBox(mesh,x,sill,d*.535*dir,w*.035,top-sill,d*.015,bright);
      }
    }
    for(const y of [sill,band]){
      addBox(mesh,0,y-h*.017,0,w*1.09,h*.021,d*1.09,dark);
      addBox(mesh,0,y-h*.006,0,w*1.1,h*.011,d*1.1,bright);
    }
    if(!clock){
      addBox(mesh,0,top,0,w*.71,h*.025,d*.71,accent);
      for(const dir of [-1,1]){
        for(let k=0;k<6;k++){
          addBox(mesh,dir*w*.509,top+h*.009,(k-2.5)*d*.14,w*.018,h*.029,d*.076,light);
          addBox(mesh,(k-2.5)*w*.14,top+h*.009,dir*d*.509,w*.076,h*.029,d*.018,light);
        }
      }
    }
    if(rect){
      addBox(mesh,0,h,0,w*.78,h*.09,d*.74,dark);
      addTaperedBlock(mesh,0,h*1.09,0,w*.63,crown*.2,d*.6,.85,color);
      addCylinder(mesh,w*.18,h*1.08,-d*.13,crown*.045,h*.26,accent,5,crown*.011);
    }else{
      // Four dormers around the sloping roof and a metal finial.
      for(const dir of [-1,1]){
        addBox(mesh,0,h*.845,d*.33*dir,w*.24,h*.065,d*.22,dark);
        addBox(mesh,0,h*.86,d*.443*dir,w*.11,h*.032,d*.012,light);
        addTaperedBlock(mesh,0,h*.91,d*.33*dir,w*.32,h*.048,d*.28,.05,accent);
      }
      addCylinder(mesh,0,h*.97,0,crown*.086,h*.097,dark,6,crown*.025);
      addCylinder(mesh,0,h*1.054,0,crown*.036,h*.029,light,6);
    }
  }else if(kind==='house'){
    for(const dir of [-1,1]){
      front(face,1,0,h*.015,d*.529*dir,w*.95,h*.631,dir);
      const z=d*.598*dir;
      addBox(mesh,0,h*.637,z,w*1.17,h*.045,d*.05,dark);
      for(const end of [-1,1]){
        beam(mesh,[0,h,z],[w*.581*end,h*.658,z],crown*.02,bright);
        addBox(mesh,end*w*.46,h*.025,z,w*.043,h*.592,d*.051,dark);
      }
      front(face,5,0,h*.696,z,w*.18,h*.17,dir);
      addBox(mesh,0,h*.255,z,w*.91,h*.024,d*.15,dark);
      for(let j=0;j<7;j++){
        const x=(j-3)*w*.125;
        addQuad(mesh,[x-w*.063,h*.33,z],[x-w*.063,h*.275,z+dir*d*.12],
          [x+w*.063,h*.275,z+dir*d*.12],[x+w*.063,h*.33,z],j%2?light:accent);
      }
    }
    sides(face,0,0,h*.029,0,w*1.024,h*.588,d*.92);
    addBox(mesh,w*.31,h*.71,d*.19,w*.12,h*.31,d*.14,dark);
    addBox(mesh,w*.31,h*1.01,d*.19,w*.16,h*.038,d*.18,bright);
  }else if(kind==='hangar'){
    front(face,2,0,0,d*.409*-1,w*.788,h*.79,-1);
    addBox(mesh,0,0,-d*.397,w*.81,h*.82,d*.012,base);
    front(face,0,0,h*.07,d*.515,w*.95,h*.83,1);
    sides(face,2,0,h*.045,0,w*1.026,h*.917,d*.94);
    addBox(mesh,0,h*.926,-d*.5,w*.98,h*.056,d*.09,dark);
    for(const x of [-.35,-.18,0,.18,.35])addBox(mesh,x*w,h*.94,-d*.548,w*.115,h*.031,d*.012,light);
    for(const sign of [-1,1]){
      addCylinder(mesh,w*.37*sign,h*1.036,d*.21,crown*.075,crown*.137,base,6);
      addCylinder(mesh,w*.37*sign,h*1.036+crown*.137,d*.21,crown*.086,crown*.06,accent,6);
    }
  }else if(kind==='castle'){
    for(const sign of [-1,1]){
      front(face,1,0,h*.016,sign*d*.53,w*.563,h*.445,sign);
      for(const dir of [-1,1]){
        const x=sign*w*.4,z=dir*d*.4;
        addCylinder(mesh,x,h*.689,z,crown*.17,h*.042,base,8);
        addCylinder(mesh,x,h*.746,z,crown*.168,h*.024,light,8);
      }
    }
    sides(face,0,0,h*.01,0,w*1.03,h*.48,d*.56);
    addBox(mesh,0,h*.5,0,w*.41,h*.21,d*.42,dark);
    addTaperedBlock(mesh,0,h*.71,0,w*.46,h*.15,d*.48,.18,accent);
    beam(mesh,[0,h*.826,0],[0,h,0],crown*.013,base);
    addTriangle(mesh,[0,h,0],[w*.23,h*.951,0],[0,h*.902,0],light);
  }else{
    const ruin=kind==='ruins';
    for(const sign of [-1,1]){
      for(const end of [-1,1]){
        const x=ruin?w*(end<0?-.36:.30):end*w*.42;
        front(face,4,x,h*.02,d*(ruin?.233:.512)*sign,w*.135,
          h*(ruin?.48:.76),sign);
      }
      front(face,7,0,h*(ruin?.53:.852),d*(ruin?.258:.537)*sign,w*.48,h*(ruin?.09:.13),sign);
    }
  }
}

export function paintStartPanels(face,half){
  for(const sign of [-1,1]){
    const x=sign*(half+10);
    for(const end of [-1,1]){
      front(face,6,x,15,end*4.43,8.35,28.5,end);
      const a=x+(sign*16.5-end*7.5),b=x+(sign*16.5+end*7.5);
      const bottom=u=>28+8*((u-x)*sign-9)/15;
      panel(face,5,[a,59,end*1.38],[a,bottom(a),end*1.38],[b,bottom(b),end*1.38],[b,59,end*1.38]);
    }
  }
}
