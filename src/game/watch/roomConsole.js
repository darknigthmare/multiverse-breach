import {
  addBox as box,addCylinder as cylinder,addTaperedBlock as bevel,
  addTriangle as tri,beam
} from '../kart/kartMeshPrimitives.js';
import { watchNeedles } from './round.js';
import { roomJoint } from './roomMotion.js';
import { compassAngle,ring,lathe,around,raisedNumber,star } from './roomSmith.js';

export const dialCentres=[-1.42,0,1.42];
export const faceHeight=1.526;
export const dialFace=.452;

function drum(m,x,goal,n,p){
  const y=faceHeight;
  lathe(m,x,y,.048,.686,.136,p.iron,32,.638);
  lathe(m,x,y,.184,.637,.047,p.rim,32,.628);
  lathe(m,x,y,.231,.624,.038,p.enamel,32,.56);
  lathe(m,x,y,.269,.559,.062,p.dial,32);
  ring(m,x,y,.33,.567,.028,.054,p.accent,40);
  ring(m,x,y,.33,.514,.006,.003,p.ivory,40);
  ring(m,x,y,.33,.305,.008,.003,p.steel,32);
  for(let k=0;k<32;k++){
    const a=compassAngle*k/8,large=k%8===0;
    const r=large?.379:k%2===0?.441:.463;
    beam(m,around(x,y,.345,a,r),around(x,y,.345,a,.492),large?.016:.0077,large?p.porcelain:p.brass);
    if(k%4===0){
      const [u,v]=around(x,y,.25,a+Math.PI/8,.603);
      lathe(m,u,v,.24,.021,.022,p.rim,6);
    }
    if(large){
      tri(m,around(x,y,.336,a-.23,.139),around(x,y,.336,a+.23,.139),
        around(x,y,.336,a,.274),p.steel);
    }
  }
  // An amber notch, with a dark bezel to keep it legible in full sun.
  const a=goal*compassAngle;
  for(let i=0;i<2;i++){
    const angle=i?.181:.219;
    const tip=around(x,y,.394+i*.009,a,i?.462:.428);
    const left=around(x,y,tip[2],a-angle,i?.644:.665);
    const right=around(x,y,tip[2],a+angle,i?.644:.665);
    tri(m,tip,right,left,i?p.target:p.ink);
  }
  box(m,x,.34,.199,.834,.398,.156,p.brass);
  box(m,x,.375,.264,.766,.324,.069,p.dial);
  raisedNumber(m,x,.529,.298,n,p.porcelain,1.12);
  for(const s of [-1,1])star(m,x+s*.292,.535,.303,.046,p.rim);
}

function pointer(m,x,p){
  const y=faceHeight;
  // A deep ridge that can still be read from either aisle.
  for(const sign of [-1,1]){
    const a=[x+sign*.068,y+.046,.378];
    const b=[x,y+.474,.4],c=[x,y,.448];
    tri(m,a,b,c,sign>0?p.needle:p.blue);
    tri(m,[x,y-.208,.378],a,c,p.accent);
  }
  box(m,x,y-.2,.394,.033,.24,.028,p.brass);
  lathe(m,x,y-.192,.39,.049,.034,p.rim,8);
  lathe(m,x,y,.332,.108,.103,p.iron,20,.084);
  lathe(m,x,y,.436,.079,.031,p.needle,12,.065);
  lathe(m,x,y,.467,.026,.008,p.porcelain,6);
}

function counter(m,p){
  bevel(m,0,.007,-1.34,6.51,.286,3.682,.924,p.wall);
  box(m,0,.293,-1.393,6.018,.114,3.16,p.brass);
  box(m,0,.407,-1.473,5.77,1.847,3.016,p.enamel);
  box(m,0,.788,.07,5.226,1.462,.061,p.dial);
  for(const x of [-2.734,-2.36,-.709,.709,2.36,2.734]){
    box(m,x,.414,.092,.057,1.799,.076,p.brass);
    box(m,x,.899,.134,.021,1.017,.018,Math.abs(x)>2.7?p.blue:p.steel);
  }
  for(const y of [.765,2.26])box(m,0,y,.126,5.745,.046,.202,p.iron);
  for(const s of [-1,1]){
    const x=s*2.559;
    for(let i=0;i<8;i++){
      const y=.797+i*.167;
      box(m,x,y,.092,.229,.077,.102,i<4?p.blue:p.brick);
    }
    for(const z of [-.47,-2.556]){
      cylinder(m,s*3.054,.302,z,.157,2.04,p.iron,8);
      for(const y of [.329,.652,2.07])cylinder(m,s*3.054,y,z,.192,.172,p.rim,8,.181);
      beam(m,[s*2.548,1.049,z],[s*3.055,2.221,z],.081,p.brass);
    }
    for(let j=0;j<7;j++){
      box(m,2.903*s,.726,-.51-.294*j,.079,1.18,.185,p.steel);
      box(m,2.949*s,.831,-.51-.294*j,.023,.829,.085,p.iron);
    }
  }
  box(m,0,2.216,-1.374,6.43,.152,3.173,p.brass);
  box(m,0,2.367,-1.387,6.247,.084,3.134,p.ink);
  for(const x of [-2.898,-2.14,2.14,2.898]){
    box(m,x,.427,-3.058,.114,1.791,.137,p.brass);
    box(m,x,.567,-3.14,.039,1.521,.046,p.blue);
  }
}

export function roomConsole(groups,room,p){
  const goals=watchNeedles(room.post.goal);
  groups.place('console',m=>counter(m,p),0,0,0);
  for(const [i,x] of dialCentres.entries()){
    groups.place('face-'+i,m=>drum(m,x,goals[i],i+1,p),0,0,0);
    roomJoint(groups,'pointer-'+i,m=>pointer(m,x,p),[x,faceHeight,.399],i);
    // The selection marker is parked inside the casing on other shafts.
    roomJoint(groups,'tab-'+i,m=>{
      box(m,x,.194,.314,.536,.038,.033,p.target);
    },[x,.2,.314],i,'index',.53);
  }
}
