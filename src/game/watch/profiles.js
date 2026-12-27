import { mixColor } from './mesh.js';
import {
  addBox as box,addQuad as quad,addTriangle as tri,addCylinder as drum,addTaperedBlock as block,beam
} from '../kart/kartMeshPrimitives.js';

// Profiles are drawn above the local cornice. +Z faces the street.
// The pitch of each bay follows its address in the nine-block traverse.
const tau=2*Math.PI;
const both=[-1,1];
const arc=(i,n)=>i*tau/n;

function strip(m,x,y,u,v,z,r,color){
  const k=r/Math.hypot(u-x,v-y),a=(v-y)*k,b=(x-u)*k;
  quad(m,[x+a,y+b,z],[u+a,v+b,z],[u-a,v-b,z],[x-a,y-b,z],color);
}

function rim(m,x,y,z,r,thickness,color,n=12,half=false){
  const corner=(a,r)=>[x+r*Math.cos(a),y+r*Math.sin(a),z];
  for(let i=0;i<n;i++){
    const a=arc(i,half?2*n:n),b=arc(i+1,half?2*n:n);
    quad(m,corner(a,r),corner(b,r),corner(b,r-thickness),corner(a,r-thickness),color);
  }
}

function wheel(m,x,y,z,r,n,p){
  rim(m,x,y,z,r,.14,p.brass);
  for(let i=0;i<n;i++){
    const a=arc(i,n);
    strip(m,x,y,x+(r-.05)*Math.cos(a),y+(r-.05)*Math.sin(a),z+.025,.053,p.trim);
  }
  box(m,x,y-.122,z,.254,.244,.24,p.fire);
}

function pitch(m,x,y,z,w,h,d,wall,roof){
  for(const s of both){
    const u=x+w*.5*s,v=z+d*.5*s;
    tri(m,[x-s*w*.5,y,v],[x+s*w*.5,y,v],[x,y+h,v],wall);
    quad(m,[u,y,z+s*d*.5],[u,y,z-s*d*.5],[x,y+h,z-s*d*.5],[x,y+h,z+s*d*.5],roof);
  }
}

function gem(m,x,y,z,r,h,sides,shift,coat,edge){
  const point=(i,k)=>[x+r*k*Math.cos(arc(i,sides)+shift),y+h*.66,z+r*k*Math.sin(arc(i,sides)+shift)];
  const low=i=>[point(i,1)[0]-shift*.31,y,point(i,1)[2]];
  const top=[x+shift*.45,y+h,z];
  for(let j=0;j<sides;j++){
    const a=point(j,1),b=point(j+1,1);
    quad(m,low(j),a,b,low(j+1),j===1?edge:coat);
    tri(m,a,top,b,j===0?edge:coat);
  }
}

function flue(m,x,y,z,h,p){
  drum(m,x,y,z,.54,h,p.brick,6,.303);
  drum(m,x,y+h-.241,z,.392,.232,p.trim,6);
  drum(m,x,y+h-.011,z,.281,.057,p.ink,6);
}

function arcade(m,p){
  for(let i=0;i<6;i++)box(m,(i-2.5)*1.32,0,1.67,.17,1.84,.77,p.wall);
  for(let i=0;i<5;i++){
    const x=(i-2)*1.32;
    for(const z of [1.32,2.073])rim(m,x,1.81,z,.745,.156,p.brick,8,true);
    box(m,x,2.346,1.677,.224,.36,.91,p.brass);
    box(m,x,2.818,1.714,.235,.22,.46,p.fire);
  }
  box(m,0,2.501,1.613,7.035,.33,1.51,p.trim);
  block(m,0,0,-1.34,6.52,2.66,2.79,.92,p.wall);
}

function suspension(m,p){
  for(const s of both){
    box(m,s*2.965,0,0,.57,4.267,.925,p.wall);
    block(m,s*2.965,4.255,0,.482,.724,.678,.41,p.blue);
    for(let i=0;i<8;i++){
      const x=i*.75-3,t=x+.75,y=x=>1.73+.219*x*x;
      beam(m,[x,y(x),s*.39],[t,y(t),s*.39],.064,p.brass);
      if(i)strip(m,x,.49,x,y(x),s*.372,.028,p.brick);
      strip(m,x,.096,t,.513,s*.51,.061,p.trim);
      strip(m,x,.513,t,.096,s*.53,.061,p.trim);
    }
  }
  box(m,0,.464,0,7.073,.164,1.352,p.wall);
}

function foundry(m,p){
  for(let i=0;i<3;i++)flue(m,(i-1)*2.12,0,-1.2,[3.55,5.46,4.17][i],p);
  for(const s of both){
    const x=s*2.68;
    beam(m,[x,0,1.533],[x,1.746,1.533],.247,p.brick);
    beam(m,[x,1.746,1.533],[0,1.746,1.533],.247,p.brass);
  }
  wheel(m,0,1.722,1.838,1.216,6,p);
}

function dome(m,p){
  for(const s of both){
    box(m,s*2.881,0,-.31,1.3,1.962,4.52,p.wall);
    box(m,s*2.881,1.955,-.31,1.514,.236,4.703,p.trim);
  }
  for(const x of [-1.838,-.656,.656,1.838])drum(m,x,0,1.966,.186,2.117,p.brick,6);
  box(m,0,0,-.727,4.36,2.119,3.43,p.base);
  box(m,0,2.093,0,4.716,.347,4.792,p.brass);
  const point=(i,j)=>{
    const a=arc(i,12),b=arc(j,16);
    return [2.209*Math.cos(a)*Math.cos(b),2.44+2.147*Math.sin(b),2.209*Math.sin(a)*Math.cos(b)];
  };
  for(let i=0;i<12;i++)for(let j=0;j<4;j++){
    const a=point(i,j),b=point(i,j+1);
    quad(m,a,b,point(i+1,j+1),point(i+1,j),i%2?p.sky:p.roof);
    if(!(i%3))beam(m,a,b,.052,p.trim);
  }
  drum(m,0,4.551,0,.179,.65,p.fire,6,.067);
}

function firs(m,p){
  for(let i=0;i<5;i++){
    const x=(i-2)*1.316,h=[3.09,4.618,4.23,3.136,3.767][i],z=i%2?-.894:.884;
    box(m,x,0,z,.261,1.44,.261,p.brick);
    for(let j=0;j<3;j++){
      drum(m,x,.49+h*.225*j,z,1.243-.217*j,h*.481,j===2?p.tip:p.leaf,5,.03);
    }
  }
}

function mill(m,p){
  for(let i=0;i<4;i++){
    const x=i*1.72-3.44;
    for(const z of [-2.121,2.121])tri(m,[x,0,z],[x+1.708,0,z],[x+1.708,1.395,z],p.trim);
    quad(m,[x,0,2.121],[x+1.708,1.395,2.121],[x+1.708,1.395,-2.121],[x,0,-2.121],p.roof);
    box(m,x+1.68,0,0,.072,1.388,4.2,p.blue);
  }
  for(let i=0;i<3;i++)flue(m,i*1.321-1.947,0,-2.253,3.268+i*.467,p);
  wheel(m,2.119,1.036,2.214,1.378,9,p);
}

function gardens(m,p){
  box(m,0,0,0,6.874,.685,5.6,p.leaf);
  for(let i=0;i<5;i++){
    const x=(i-2)*1.418,z=i%2?-1.098:1.101,y=[1.49,2.472,2.232,3.004,1.63][i];
    box(m,x,.458,z,.193,y,.193,p.brick);
    drum(m,x,y-.56,z,.597,.88,p.leaf,7,1.279);
    drum(m,x,y+.31,z,1.279,.8,p.tip,7,.336);
    beam(m,[x,.61,2.714],[x+.123,-.43-i*.313,3.837],.064,p.leaf);
  }
}

function gables(m,p){
  for(let i=0;i<3;i++){
    const x=(i-1)*2.281,y=[1.367,2.436,1.941][i],z=i===1?.456:0;
    box(m,x,0,z,2.27,y,4.45,p.wall);
    pitch(m,x,y,z,2.483,1.978,4.924,p.brick,p.roof);
    for(const s of both){
      strip(m,x+s*1.165,y,x,y+1.979,z+2.479,.087,p.trim);
      strip(m,x+s*1.067,y,x,0,z+2.257,.064,p.brass);
    }
    box(m,x,y+.291,z+2.483,.546,.612,.086,p.fire);
  }
}

function shelf(m,p){
  const ice=mixColor(p.haze,'#b3f6fe',.66);
  for(let i=0;i<7;i++){
    const x=(i-3)*1.036,z=i%2?1.048:-.966,h=[2.5,1.71,4.514,2.988,3.753,1.775,2.46][i];
    gem(m,x,0,z,.971,h,5,(i%3-1)*.471,ice,i%3?p.sky:p.blue);
  }
}

function pavilion(m,p){
  for(let i=0;i<3;i++){
    const y=.813+i*1.384,r=3.466-i*.762;
    block(m,0,y-1.04,0,r*1.372,1.296,r*1.308,.967,p.wall);
    for(const s of both)for(const t of both){
      const a=[s*r,y,0],b=[s*r*1.104,y+.493,t*r*1.104],c=[0,y,t*r];
      const u=[s*r*.524,y+.981,0],v=[s*r*.524,y+.981,t*r*.524],w=[0,y+.981,t*r*.524];
      quad(m,a,b,v,u,p.roof);
      quad(m,b,c,w,v,p.roof);
      beam(m,b,v,.067,p.brass);
      if(!i&&t>0)box(m,s*3.144,-.142,t*2.75,.376,.913,.423,p.fire);
    }
  }
  drum(m,0,4.465,0,.172,.832,p.fire,6,.025);
}

function gate(m,p){
  for(const s of both){
    drum(m,2.52*s,0,0,1.121,3.376,p.wall,8,1.012);
    drum(m,2.52*s,3.376,0,1.188,.455,p.trim,8);
    drum(m,2.52*s,3.83,0,1.159,1.918,p.roof,8,.072);
    box(m,1.557*s,0,.112,.436,2.246,1.721,p.brick);
    rim(m,0,1.285,s*1.013,1.898,.498,p.brick,10,true);
  }
  for(let i=0;i<7;i++){
    const x=(i-3)*.417;
    block(m,x,1.397+Math.sqrt(1.95-x*x)-.596,.542,.047,.722,.079,4.817,p.brass);
  }
  box(m,0,3.07,0,4,.236,2.24,p.trim);
  for(let i=0;i<5;i++)box(m,(i-2)*.753,3.301,.771,.461,.436,.642,p.brick);
}

function light(m,p){
  drum(m,0,0,0,1.327,4.796,p.wall,10,.829);
  const point=(i,j)=>{
    const a=arc(i,10),y=.079+i*.141+j*.456,r=1.387-y*.1038;
    return [r*Math.cos(a),y,r*Math.sin(a)];
  };
  for(let i=0;i<30;i++)quad(m,point(i,0),point(i,1),point(i+1,1),point(i+1,0),p.brass);
  drum(m,0,4.74,0,1.381,.246,p.trim,10);
  drum(m,0,4.986,0,.712,1.121,p.fire,8);
  drum(m,0,6.107,0,.966,.784,p.roof,8,.124);
  box(m,0,-.183,.281,7.144,.188,.472,p.brick);
  for(const s of both){
    beam(m,[s*3.449,0,.281],[s*.762,4.853,.281],.056,p.brass);
    beam(m,[s*3.449,-.094,.281],[s*1.828,-1.117,.281],.099,p.brick);
  }
  for(let i=0;i<8;i++){
    const a=arc(i,8),b=arc(i+1,8);
    const top=[1.298*Math.cos(a),5.49,1.298*Math.sin(a)];
    beam(m,top,[top[0],4.972,top[2]],.036,p.brick);
    beam(m,top,[1.298*Math.cos(b),5.49,1.298*Math.sin(b)],.031,p.brass);
  }
}

function manor(m,p){
  for(const s of both){
    const x=s*2.764;
    box(m,x,0,0,1.452,2.681,4.645,p.wall);
    box(m,x,.467,2.342,.76,1.836,.068,p.blue);
    block(m,x,2.658,0,1.847,1.121,5.002,.644,p.roof);
    box(m,x,2.775,2.623,.325,.31,.152,p.fire);
  }
  for(const x of [-1.731,-.572,.572,1.731])box(m,x,0,1.968,.261,2.251,.441,p.trim);
  box(m,0,0,-.669,4.212,2.251,3.518,p.brick);
  pitch(m,0,2.239,0,5.027,2.277,4.925,p.base,p.roof);
  wheel(m,0,3.063,2.545,.714,6,p);
  for(const s of both)beam(m,[s*2.514,2.234,2.495],[0,4.503,2.495],.068,p.brass);
}

function signs(m,p){
  for(let i=0;i<3;i++){
    const x=(i-1)*2.281,y=[2.854,5.288,3.797][i],z=i*.274;
    block(m,x,0,z,2.217,y,4.293,.941,p.roof);
    for(let j=1;j<=4;j++)box(m,x,j*y*.217,z,2.249,.097,4.365,j===3?p.blue:p.trim);
    box(m,x+.593,y-3.59,z+2.436,.93,3.871,.496,p.ink);
    for(let j=0;j<3;j++){
      const u=x+.593,v=y-.508-j*1.094,ink=i===1?p.fire:p.blue;
      if(j===0)rim(m,u,v,z+2.702,.322,.107,ink,8);
      else if(j===1){
        strip(m,u-.286,v-.352,u+.286,v+.352,z+2.702,.074,ink);
        strip(m,u-.269,v+.334,u+.25,v-.345,z+2.699,.074,ink);
      }else tri(m,[u,v+.31,z+2.707],[u-.293,v-.34,z+2.707],[u+.293,v-.34,z+2.707],ink);
    }
  }
}

function radar(m,p){
  block(m,0,0,0,5.261,.822,5.261,.643,p.wall);
  drum(m,0,.804,0,.898,1.425,p.trim,8,.476);
  const surface=(k,r,d)=>{
    const x=r*Math.cos(arc(k,16)),y=r*Math.sin(arc(k,16));
    return [x,2.117+y*.648+d*.762,-y*.762+d*.648];
  };
  const top=surface(0,0,3.164);
  for(let i=0;i<16;i++){
    const a=surface(i,3.068,1.118),b=surface(i+1,3.068,1.118);
    const c=surface(i,1.433,.259),d=surface(i+1,1.433,.259);
    quad(m,c,a,b,d,i%2?p.roof:p.haze);
    tri(m,surface(i,0,.053),c,d,p.brick);
    if(i===1||i===7||i===12)beam(m,a,top,.048,p.brass);
  }
  box(m,0,top[1]-.181,top[2],.371,.362,.392,p.fire);
}

function pipes(m,p){
  for(let i=0;i<5;i++){
    const x=(i-2)*1.381,h=[1.737,4.474,3.719,5.522,2.973][i];
    for(const s of both){
      const z=1.693*s;
      drum(m,x,0,z,.371,h,i%2?p.brick:p.stone,6);
      drum(m,x,h*.43,z,.461,.14,p.brass,6);
      box(m,x,h-.488,z,.919,.921,.919,i%2?p.blue:p.fire);
    }
    beam(m,[x,h,1.67],[x,h,-1.67],.361,p.brass);
  }
}

function sails(m,p){
  block(m,0,0,0,6.167,.973,2.763,1.199,p.ink);
  box(m,0,.958,0,7.452,.164,3.362,p.brass);
  for(const s of both)beam(m,[2.496*s,1.13,0],[3.93*s,1.831,0],.18,p.brick);
  for(let i=0;i<3;i++){
    const x=(i-1)*2.117,h=[3.881,5.588,4.79][i];
    box(m,x,1.1,0,.148,h-.97,.147,p.brass);
    for(const s of both){
      tri(m,[x+.112*s,h-.513,0],[x+s*.994,1.728,.23],[x+.112*s,1.497,.07],s===1?p.haze:p.trim);
      tri(m,[x,h,0],[x+s*.786,h-.152,.13],[x,h-.358,0],i===1?p.blue:p.fire);
    }
  }
}

function ruins(m,p){
  for(let i=0;i<7;i++){
    const x=(i-3)*1.041,z=i%2?.418:0;
    const h=[3.476,3.476,3.476,2.113,.819,1.346,2.576][i];
    box(m,x,0,z,.843,.234,1.092,p.brick);
    drum(m,x,.206,z,.347,h-.206,p.wall,8,.301);
    if(i<3)box(m,x,h,z,.814,.294,1.094,p.trim);
    else tri(m,[x-.31,h,z],[x+.169,h+.53,z+.17],[x+.31,h,z+.19],p.brick);
  }
  block(m,-2.083,3.77,.172,3.448,.736,1.963,.897,p.trim);
  beam(m,[.541,.227,-1.51],[2.929,.264,-1.734],.258,p.wall);
}

function stage(m,p){
  for(const s of both){
    const x=2.997*s;
    for(const t of both)box(m,x+t*.429,0,0,.113,4.476,.131,p.brass);
    for(let i=0;i<4;i++)for(const t of both)strip(m,x-.436*t,i*1.1,x+.436*t,(i+1)*1.1,t*.039,.052,p.trim);
    box(m,x,0,.893,1.356,1.806,.987,p.roof);
    for(const h of [.496,1.324])rim(m,x,h,1.443,.41,.162,p.blue);
  }
  box(m,0,4.337,0,7.441,.367,.715,p.brick);
  for(let i=0;i<6;i++){
    const x=(i-2.5)*.988;
    box(m,x,3.639,.295,.719,.764,.671,p.roof);
    rim(m,x,4.016,.656,.335,.326,i%2?p.fire:p.blue,8);
  }
}

function tower(m,p){
  for(const s of both){
    block(m,s*2.236,0,0,2.347,s>0?2.36:3.46,4.641,.791,p.wall);
    box(m,s*1.039,0,2.563,.151,5.39,.257,p.brass);
  }
  box(m,0,0,0,2.236,5.629,5.086,p.roof);
  wheel(m,0,4.45,2.679,.946,12,p);
  for(let i=0;i<3;i++)box(m,0,5.474+i*.389,0,2.608-i*.462,.385,5.496-i*1.024,i===1?p.blue:p.trim);
  drum(m,0,6.611,0,.146,1.985,p.brass,6,.019);
}

function grotto(m,p){
  for(const s of both)block(m,3.058*s,0,0,1.526,3.885,4.935,.637,p.wall);
  block(m,0,3.681,0,6.885,.698,4.273,1.061,p.roof);
  for(let i=0;i<20;i++){
    const x=(i%10-4.5)*.536,h=.772+((i*5)%11)*.137;
    drum(m,x,3.69-h,i<10?-.57:1.04,.018,h,p.brick,4,.276);
  }
  for(let i=0;i<7;i++)gem(m,(i-3)*.827,0,i%2?.427:1.463,.423,1.739-(i%3)*.391,4,.17,p.base,p.trim);
}

function crystals(m,p){
  const heights=[1.964,3.137,4.319,5.665,4.062,2.284,3.841];
  for(let i=0;i<7;i++)gem(m,(i-3)*.923,0,i%2?-.664:.753,.812,heights[i],3,(i-3)*.281,p.sky,i%2?p.blue:p.haze);
}

function windmill(m,p){
  block(m,0,0,0,4.52,3.682,4.52,.721,p.brick);
  pitch(m,0,3.679,0,4.373,1.836,4.297,p.trim,p.roof);
  const c=[0,3.875,2.526];
  for(let i=0;i<4;i++){
    const a=arc(i,4)+.639,u=Math.cos(a),v=Math.sin(a);
    const pt=(r,w)=>[r*u-w*v,c[1]+r*v+w*u,c[2]];
    beam(m,c,pt(3.486,0),.089,p.brass);
    beam(m,pt(1,.714),pt(3.483,.714),.058,p.brick);
    for(let j=0;j<5;j++)beam(m,pt(1+j*.61,0),pt(1+j*.61,.753),.031,p.haze);
  }
  box(m,0,3.768,2.347,.286,.31,.752,p.fire);
}

function hangar(m,p){
  for(const s of both){
    box(m,3.189*s,0,0,.736,2.881,5.355,p.wall);
    box(m,1.121*s,0,-1.704,2.167,2.792,.29,p.brick);
    for(const z of [-2.397,2.397])rim(m,0,0,z,2.958,.339,p.trim,12,true);
  }
  for(let j=0;j<5;j++){
    const x=-3.559+j*1.424;
    beam(m,[x,2.862,2.487],[x+.712,4.075,2.487],.081,p.brass);
    beam(m,[x+.712,4.075,2.487],[x+1.424,2.862,2.487],.081,p.brass);
  }
  box(m,0,2.761,0,7.37,.198,5.526,p.brick);
  box(m,0,4.025,0,7.27,.23,5.432,p.roof);
  beam(m,[2.263,2.78,2.322],[2.263,1.342,2.322],.057,p.brass);
  box(m,2.263,1.186,2.322,.582,.352,.429,p.fire);
}

function palms(m,p){
  for(let i=0;i<5;i++){
    const x=(i-2)*1.107,y=[2.92,4.951,3.649,4.44,2.388][i],z=i%2?-.972:1.101;
    const top=[x+(i%2?.466:-.466),y,z];
    beam(m,[x,0,z],top,.148,p.brick);
    for(let j=0;j<8;j++){
      const a=arc(j,8)+i*.127,c=Math.cos(a),s=Math.sin(a);
      const pt=(r,h,w)=>[top[0]+c*r-s*w,y+h,z+s*r+c*w];
      const mid=pt(.884,.672,0),tip=pt(1.684,-.369,0);
      for(const sign of both){
        const edge=pt(1.081,.485,sign*.339);
        tri(m,top,mid,edge,sign>0?p.leaf:p.tip);
        tri(m,edge,mid,tip,sign>0?p.leaf:p.tip);
      }
    }
  }
}

function dunes(m,p){
  for(let i=0;i<7;i++){
    const x=(i-3)*.769,y=[1.52,2.516,1.282,3.328,2.483,1.523,1.884][i],z=i%2?-1.626:.72;
    const top=[x-.454,y,z-.314];
    for(let j=0;j<7;j++){
      const pt=j=>[x+1.662*Math.cos(arc(j,7)),0,z+1.447*Math.sin(arc(j,7))];
      tri(m,pt(j),top,pt(j+1),j<2?p.trim:j<5?p.brick:p.stone);
    }
  }
  for(let i=0;i<5;i++)beam(m,[-1.464,.066,2.298+i*.217],[.024+i*.586,.083,2.329+i*.213],.058,p.brass);
}

export const roofProfiles={
  a:arcade,b:suspension,c:foundry,d:dome,e:firs,f:mill,g:gardens,h:gables,i:shelf,j:pavilion,
  k:gate,l:light,m:manor,n:signs,o:radar,p:pipes,q:sails,r:ruins,s:stage,t:tower,
  u:grotto,v:crystals,w:windmill,x:hangar,y:palms,z:dunes
};

// The same letters as the traverse. These titles identify the silhouette
// on the 3D walk and the individual group in the district export.
export const roofNames={
  a:['Galerie aux cinq arches','Five-arch gallery'],
  b:['Passerelle aux fanaux','Beacon footbridge'],
  c:['Cheminées de la fonderie','Foundry stacks'],
  d:['Coupole nervurée','Ribbed dome'],
  e:['Sapinière en terrasses','Terraced pines'],
  f:['Verrières de la manufacture','Mill skylights'],
  g:['Jardins en surplomb','Overhanging gardens'],
  h:['Trois maisons à colombages','Three timbered gables'],
  i:['Crête de glace','Ice ridge'],
  j:['Pavillon à trois toits','Three-tiered pavilion'],
  k:['Châtelet à herse','Portcullis gatehouse'],
  l:['Phare à galerie','Lantern tower'],
  m:['Manoir à rosace','Manor with a rose window'],
  n:['Enseignes à trois signes','Three-glyph signs'],
  o:['Observatoire à parabole','Dish observatory'],
  p:['Conduites à coudes','Return pipes'],
  q:['Voilier du quai haut','High-quay sails'],
  r:['Colonnade brisée','Broken colonnade'],
  s:['Scène aux six projecteurs','Six-spotlight stage'],
  t:['Tour au cadran','Clock spire'],
  u:['Grotte suspendue','Hanging cave'],
  v:['Sept prismes','Seven prisms'],
  w:['Moulin à claire-voie','Lattice-sail mill'],
  x:['Hangar au palan','Hoist shed'],
  y:['Palmeraie en éventail','Fan palms'],
  z:['Dunes stratifiées','Layered dunes']
};
