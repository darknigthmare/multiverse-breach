import {
  addBox as box,addCylinder as drum,addTaperedBlock as taper,
  addTriangle as tri,addQuad as quad,addSphere as globe,beam
} from '../kart/kartMeshPrimitives.js';
import { mixColor } from '../watch/mesh.js';

const both=[-1,1];
const tau=Math.PI*2;

// The lamp circle lies in the vertical plane facing the inner court. A
// hollow centre keeps the second elevation visible through the metalwork.
function hoop(m,x,y,z,r,w,n,metal){
  for(let i=0;i<n;i++){
    const a=tau*i/n,b=tau*(i+1)/n;
    const corner=(angle,radial,f)=>[x+Math.sin(angle)*radial,y+Math.cos(angle)*radial,z+f*w/2];
    for(const f of both)quad(m,corner(a,r,f),corner(b,r,f),corner(b,r-w,f),corner(a,r-w,f),metal);
    quad(m,corner(b,r,1),corner(a,r,1),corner(a,r,-1),corner(b,r,-1),metal);
    quad(m,corner(a,r-w,1),corner(b,r-w,1),corner(b,r-w,-1),corner(a,r-w,-1),metal);
  }
}
function lens(m,p,lamp){
  const y=3.12;
  hoop(m,0,y,0,.66,.095,12,p.brass);
  hoop(m,0,y,.024,.493,.05,12,lamp);
  for(const s of both){
    beam(m,[s*.22,2.1,0],[s*.81,y,0],.06,p.base);
    box(m,s*.765,y-.131,0,.12,.258,.28,p.brass);
  }
  globe(m,0,y,0,.19,.19,.125,lamp,6,3);
}

function signal(m,p,lamp){
  box(m,0,2.244,0,.243,1.485,.238,p.base);
  for(let i=0;i<3;i++){
    const u=i*.36;
    box(m,0,2.49+u,0,1.12-.14*i,.217,.302,p.brick);
    box(m,.06,2.541+u,.163,.838-.14*i,.078,.045,i===1?p.trim:lamp);
  }
  for(const s of both)drum(m,s*.21,3.346,0,.045,.58+.21*s,p.brass,5,.021);
}

function gear(m,p,lamp){
  const y=3.126;
  hoop(m,0,y,0,.68,.139,12,p.brass);
  for(let i=0;i<8;i++){
    const a=tau*i/8,x=Math.cos(a),v=Math.sin(a);
    beam(m,[.653*x,y+.653*v,0],[.819*x,y+.819*v,0],.087,p.brick);
    if(!(i%2))beam(m,[0,y,0],[.624*x,y+.624*v,0],.048,p.base);
  }
  beam(m,[0,y,0],[.274,y+.332,0],.037,lamp);
  globe(m,0,y,0,.148,.148,.134,p.blue,6,3);
}

function flute(m,p,lamp){
  drum(m,0,2.317,0,.454,.48,p.trim,8,.35);
  for(let i=0;i<7;i++){
    const u=tau*i/7;
    drum(m,.382*Math.sin(u),2.318,.382*Math.cos(u),.077,.371,p.brass,5);
  }
  taper(m,0,2.78,0,.741,.227,.707,1.37,p.brick);
  box(m,0,2.996,0,1.274,.13,.959,p.trim);
  drum(m,0,3.12,0,.222,.532,lamp,6,.1);
}

function lantern(m,p,lamp){
  box(m,0,2.453,0,1.742,.142,.549,p.brick);
  for(const s of both){
    beam(m,[s*.239,2.11,0],[s*.697,2.483,0],.052,p.brass);
    beam(m,[s*.758,2.626,0],[s*1.028,2.861,0],.088,p.ink);
    box(m,s*.707,2.161,0,.043,.341,.043,p.brass);
    drum(m,s*.707,1.859,0,.134,.332,lamp,6,.094);
  }
  box(m,0,2.565,0,.551,.692,.516,lamp);
  for(const s of both)for(const d of both)box(m,s*.271,2.56,d*.264,.049,.757,.052,p.base);
  taper(m,0,3.301,0,1.294,.346,.974,.198,p.ink);
  drum(m,0,3.615,0,.068,.254,p.brass,6,.025);
}

function bough(m,p,lamp){
  for(let i=0;i<5;i++){
    const u=tau*i/5,r=.582+.139*(i%2);
    const x=r*Math.sin(u),z=r*Math.cos(u);
    const y=3.248+i*.113;
    beam(m,[0,2.327,0],[x,y,z],.086,p.brick);
    globe(m,x,y,z,.382,.362,.31,i%2?p.tip:p.leaf,6,3);
    drum(m,x,2.803+i*.124,z,.078,.163,lamp,5,.033);
  }
  drum(m,0,2.315,0,.21,1.58,p.leaf,7,.077);
}

function sail(m,p,lamp){
  drum(m,0,2.198,0,.109,1.958,p.brass,7,.036);
  beam(m,[-.842,2.61,0],[.88,2.785,0],.052,p.brick);
  for(const s of both){
    const a=[s*.041,s===-1?4.05:3.665,0],b=[s*.844,2.711+s*.094,0];
    const c=[s*.099,2.812,.082],d=[s*.346,3.206,.184];
    tri(m,a,b,d,s===-1?p.mint:p.amber);
    tri(m,b,c,d,p.trim);
    tri(m,c,a,d,s===-1?p.sky:p.brick);
    beam(m,a,b,.023,p.brass);
  }
  globe(m,0,4.14,0,.12,.12,.12,lamp,6,3);
}

function vent(m,p,lamp){
  taper(m,0,2.208,0,.896,.513,.683,.776,p.base);
  for(const s of both){
    const h=s>0?1.127:.821;
    drum(m,s*.24,2.667,0,.214,h,p.brick,8,.149);
    for(const f of [0,.62,.9])drum(m,s*.24,2.691+f*h,0,.211-.022*f,.073,f===.62?lamp:p.brass,8);
  }
  for(let i=0;i<3;i++)box(m,.06,2.282+i*.12,.353,.479,.054,.038,lamp);
}

function thread(m,p,lamp){
  for(const s of both){
    const a=[0,2.36,0],b=[s*.692,3.206,0],d=[0,4.001,0];
    beam(m,a,b,.076,p.brass);beam(m,b,d,.076,p.brick);
    for(let i=1;i<=3;i++){
      const x=s*i*.136;
      beam(m,[x,2.36+1.23*Math.abs(x),.019],[x,4-1.15*Math.abs(x),.019],.016,i===2?lamp:p.trim);
    }
  }
  box(m,0,2.508,0,.053,1.395,.073,lamp);
}

function sun(m,p,lamp){
  drum(m,0,2.262,0,.37,.31,p.brick,8,.552);
  globe(m,0,3.104,0,.421,.421,.224,lamp,10,5);
  hoop(m,0,3.104,0,.54,.045,12,p.brass);
  for(let i=0;i<7;i++){
    const a=(i-3)*tau/10;
    const at=(t,r)=>[r*Math.sin(t),3.104+r*Math.cos(t),-.04];
    tri(m,at(a-.142,.53),at(a,.981-.138*(i%2)),at(a+.142,.53),p.amber);
  }
}

function spire(m,p,lamp){
  taper(m,0,2.237,0,.895,.615,.848,.837,p.wall);
  for(const s of both)for(const d of both){
    box(m,s*.336,2.767,d*.301,.216,.349,.197,p.trim);
    taper(m,s*.336,3.116,d*.301,.232,.371,.244,.04,p.brass);
  }
  drum(m,0,2.816,0,.271,.813,lamp,8,.206);
  drum(m,0,3.629,0,.395,.682,p.base,6,.014);
}

function shard(m,p,lamp){
  for(const s of [0,-1,1]){
    const a=[s*.131,2.226,0],b=[s*.449,3.302-.326*Math.abs(s),0];
    const c=[s*.898,s?3.417:4.219,-.087];
    const corners=[[b[0]+.193,b[1],0],[b[0],b[1],.227],[b[0]-.193,b[1],0],[b[0],b[1],-.227]];
    for(let i=0;i<4;i++){
      const d=corners[i],e=corners[(i+1)%4];
      tri(m,a,d,e,i%2?p.sky:p.brick);tri(m,c,e,d,i%2?lamp:p.mint);
    }
  }
}

const styles={lens,signal,gear,flute,lantern,bough,sail,vent,thread,sun,spire,shard};

export function porch(m,style,p,phase){
  const lamp=phase?p.blue:p.fire;
  taper(m,0,0,0,1.182,.718,.987,.711,p.wall);
  box(m,0,.708,0,.851,.141,.768,p.brass);
  if(['gear','lantern','signal','vent','sail'].includes(style)){
    for(const s of both)box(m,s*.257,.849,0,.193,1.649,.389,p.brick);
    box(m,0,1.009,0,.104,1.42,.206,lamp);
  }else{
    drum(m,0,.845,0,.31,1.595,p.stone,7,.249);
    drum(m,0,1.013,0,.318,.118,lamp,7,.318);
    for(const s of both)beam(m,[s*.121,.92,.289],[s*.118,2.32,.224],.046,p.brass);
  }
  drum(m,0,2.148,0,.423,.177,p.brass,8,.375);
  styles[style](m,p,lamp);
}

// A small light on the side the runner approaches. The metal post anchors
// one end of the winding, raised above the low collision boundary.
export function railing(m,p,span,phase){
  const h=span/2;
  for(let i=0;i<4;i++){
    const x=h*(i*.5-1),y=1.88-(i===0?.046:i===2?.258:.181);
    const t=i===3?1.834:i===1?1.622:1.699;
    beam(m,[x,y,0],[x+.5*h,t,0],.029,p.brass);
  }
  const lamp=phase?p.blue:p.fire;
  const shade=mixColor(p.brick,p.haze,.38);
  for(const s of both){
    box(m,s*span*.266,1.399,0,.207,.293,.154,shade);
    box(m,s*span*.266,1.433,.085,.149,.202,.04,lamp);
  }
}
