import {
  addBox as box,addCylinder as cylinder,addSphere as globe,addTaperedBlock as bevel,
  addTriangle as tri,beam
} from '../kart/kartMeshPrimitives.js';
import { material,surface } from './mesh.js';
import { ring,lathe } from './roomSmith.js';

function signal(m,p,b){
  // Spare aerials, low receivers and a loop of cable.
  box(m,0,.118,0,.941,.547,.794,p.iron);
  for(const s of [-1,1])box(m,s*.454,.156,0,.05,.548,.836,p.brass);
  for(let i=0;i<5;i++)box(m,(i-2)*.116,.21,.401,.068,.265,.027,p.dial);
  if(!b){ring(m,0,1.077,0,.436,.058,.112,p.brass,14);return;}
  for(let i=-1;i<=1;i++){
    const x=i*.292,h=1.032+.281*(b===1?i:-i);
    cylinder(m,x,.659,0,.115,.174,p.rim,8);
    cylinder(m,x,.804,0,.053,h,p.steel,6,.026);
    globe(m,x,h+.805,0,.065,.065,.065,i?p.iron:p.blue,6,3);
  }
}

function tackle(m,p,b){
  box(m,0,.114,0,1.125,.089,.924,p.brass);
  const stack=(x,z,y,k)=>{
    const wood=material(p.brick,surface.planks);
    const h=.406*k;
    box(m,x,y,z,k,h,.77*k,wood);
    for(const s of [-1,1])box(m,x+s*k*.328,y-.001,z,.059,h+.016,.802*k,p.iron);
    box(m,x,y+.148*k,z+.389*k,.241*k,.067,.042,p.rim);
  };
  stack(0,0,.203,1);
  if(b===2){stack(0,0,.611,.946);stack(.062,.04,.996,.661);}
  else if(b===1){
    for(const x of [-.237,.237])stack(x,0,.611,.441);
  }else{
    for(let i=0;i<5;i++)ring(m,0,.871,(i-2)*.058,.266,.069,.056,p.trim,12);
  }
}

function drain(m,p,b){
  const h=b===1?1.49:.894;
  for(const y of [.137,.271,h])cylinder(m,0,y,0,.503,.085,p.rim,10);
  cylinder(m,0,.166,0,.454,h-.115,p.iron,10);
  cylinder(m,0,h+.075,0,.274,.093,p.steel,8);
  cylinder(m,0,h+.167,0,.11,b===0?.563:.074,p.brass,8);
  if(b===0){
    beam(m,[0,h+.63,0],[.407,h+.633,0],.064,p.iron);
    cylinder(m,.409,h+.443,0,.088,.255,p.accent,8);
  }else{
    ring(m,0,.578,.464,.219,.039,.084,p.brass,10);
    for(const s of [-1,1])beam(m,[s*.157,.418,.505],[-s*.157,.738,.505],.022,p.trim);
  }
}

function fuel(m,p,b){
  // Dry logs stored against the hearth with both ends visible.
  for(const d of [-1,1]){
    box(m,d*.478,.103,0,.083,.977,.781,p.iron);
    box(m,d*.478,1.057,0,.113,.054,.79,p.rim);
  }
  for(let k=0;k<2+b;k++){
    const n=k===1+b?2:3;
    for(let i=0;i<n;i++){
      const x=(i-(n-1)/2)*.271,y=.241+k*.263,z=.022*((k+i)%3);
      lathe(m,x,y,-.492+z,.146,.949,p.brick,8);
      lathe(m,x,y,.458+z,.105,.018,i%2?p.trim:p.accent,8);
    }
  }
}

function printing(m,p,b){
  box(m,0,.114,0,.977,.641,.866,p.wall);
  for(const y of [.133,.714])box(m,0,y,0,1.083,.091,.947,p.brass);
  for(let i=0;i<3;i++){
    const y=.244+.146*i;
    box(m,0,y,.442,.818,.125,.043,p.iron);
    box(m,0,y+.045,.474,.214,.04,.071,p.rim);
  }
  if(b===2){
    box(m,0,.818,0,.591,.352,.442,p.enamel);
    box(m,0,1.155,0,.645,.053,.5,p.rim);
    cylinder(m,0,1.19,0,.069,.179,p.brass,8);
    globe(m,0,1.398,0,.117,.11,.117,p.accent,8,4);
  }else if(!b)for(let i=0;i<5;i++)box(m,i%2?.109:.054,.812+i*.049,0,.658,.046,.387,p.ivory);
}

function weights(m,p,b){
  const y=.64+b*.134;
  for(const x of [-.374,.374])box(m,x,.12,0,.081,y+.228,.34,p.dial);
  lathe(m,0,y,-.256,.437,.384,p.steel,14);
  lathe(m,0,y,.113,.397,.121,p.brass,16);
  lathe(m,0,y,.227,.303,.026,p.enamel,12);
  lathe(m,0,y,.251,.069,.048,p.rim,8);
  for(let i=0;i<4;i++){
    const a=i*Math.PI*.5+b*.32;
    beam(m,[0,y,.266],[.275*Math.sin(a),y+.275*Math.cos(a),.266],.015,p.rim);
  }
}

function bells(m,p,b){
  for(const x of [-.482,.482])box(m,x,.118,0,.075,1.468,.319,p.brass);
  box(m,0,1.519,0,1.109,.121,.378,p.iron);
  for(let i=0;i<1+b;i++){
    const x=(i-b*.5)*.303,r=.301/(1+b*.627),y=.729+.243*i;
    beam(m,[x,1.575,0],[x,y+.238,0],.013,p.trim);
    cylinder(m,x,y,0,r,.122,p.rim,10,r*.733);
    cylinder(m,x,y+.122,0,r*.733,.235,p.accent,10,r*.272);
    globe(m,x,y-.079,0,.159*r,.082,.159*r,p.fire,6,3);
  }
}

function looking(m,p,b){
  bevel(m,0,.114,0,.876,.717,.876,.571,p.iron);
  cylinder(m,0,.819,0,.157,.257,p.brass,10);
  lathe(m,0,1.26,-.136,.376,.277,p.rim,16);
  lathe(m,0,1.26,.146,.32,.034,p.dial,14);
  lathe(m,0,1.26,.174,.259,.017,p.steel,12);
  for(let i=-1;i<=1;i++)box(m,.05*i,1.196,.196,.021,.219,.026,i?p.brass:p.blue);
  if(b===1){
    for(const s of [-1,1]){
      box(m,.305*s,1.073,.089,.057,.414,.095,p.brass);
      box(m,.394*s,1.133,.118,.181,.315,.046,p.iron);
    }
  }
  if(b===2){
    ring(m,0,1.26,-.077,.51,.029,.03,p.trim,16);
    for(const s of [-1,1])lathe(m,.357*s,1.26,-.088,.047,.061,p.trim,8);
    box(m,0,1.243,-.064,1.008,.034,.034,p.brass);
  }
}

function fern(m,p,b){
  const r=b===1?.371:.472;
  cylinder(m,0,.116,0,.331,.408,p.brick,9,r);
  cylinder(m,0,.522,0,r+.011,.061,p.rim,9);
  cylinder(m,0,.581,0,r-.049,.021,p.ink,9);
  for(let i=0;i<9;i++){
    const a=2.4*i,x=Math.sin(a),z=Math.cos(a);
    const h=1.044+(i%3)*.263+b*.115;
    const c=[[0,.597,0],[x*.233,h-.271,z*.233],[x*.553,h,z*.553]];
    for(const s of [-1,1]){
      const d=[x*.281+z*s*.122,h-.236,z*.281-x*s*.122];
      tri(m,c[0],d,c[1],s>0?p.mint:p.enamel);tri(m,c[1],d,c[2],i%3?p.steel:p.mint);
    }
    beam(m,c[0],c[2],.008,p.rim);
  }
  if(b)for(let i=-1;i<=1;i++){
    const x=.136*i,h=1.821-.219*Math.abs(i);
    cylinder(m,x,.592,0,.021,h-.59,p.enamel,5);
    globe(m,x,h,0,.091,.142,.08,i===0?p.amber:p.trim,6,4);
  }
}

function record(m,p,b){
  const wood=material(p.brick,surface.planks);
  const n=2+b;
  for(const x of [-.489,.489])box(m,x,.104,0,.089,.421*n,.777,wood);
  for(let i=0;i<n;i++){
    const y=.112+i*.412;
    box(m,0,y,0,1.088,.041,.787,p.brass);
    box(m,0,y+.041,0,.924,.339,.627,i%2?p.steel:p.enamel);
    for(let j=-1;j<=1;j++){
      const x=.294*j;
      box(m,x,y+.105,.324,.25,.156,.036,p.dial);
      box(m,x,y+.154,.351,.156,.045,.02,p.trim);
    }
  }
  box(m,0,.104+.421*n,0,1.144,.087,.842,wood);
}

const fittings={a:signal,g:tackle,v:drain,h:fuel,p:printing,r:weights,b:bells,m:looking,f:fern,l:record};
export function supply(m,p,code,variant){
  bevel(m,0,.006,0,1.223,.117,1.06,.886,p.iron);
  fittings[code](m,p,variant);
}
