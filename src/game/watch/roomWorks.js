import {
  addBox as box,addCylinder as cylinder,addSphere as globe,addTaperedBlock as bevel,
  addTriangle as tri,beam
} from '../kart/kartMeshPrimitives.js';
import { roomJoint } from './roomMotion.js';
import { cog,ring,star,lathe } from './roomSmith.js';
import { dialCentres } from './roomConsole.js';

// Every dial drives a different, visible axis above the console. Unless
// noted otherwise the shafts turn clockwise when seen from the aisle.
function aerial(m,move,p,x,i){
  const y=i===1?4.1:3.47,z=-.671;
  cylinder(m,x,2.447,z,.085,y-2.447,p.iron,8);
  cylinder(m,x,2.447,z,.23,.31,p.brass,8,.112);
  for(let k=0;k<4;k++)cylinder(m,x,2.8+.099*k,z,.143,.047,p.blue,8);
  move(n=>{
    ring(n,x,y,z-.063,.701,.07,.126,p.rim);
    ring(n,x,y,z-.017,.554,.044,.034,p.blue);
    for(const s of [-1,1]){
      beam(n,[x+s*.579,y-.286,z],[x,y+.164,z],.024,p.brass);
      beam(n,[x,y+.164,z],[x+s*.279,y+.585,z],.024,p.brass);
    }
    cylinder(n,x,y-.615,z,.033,1.602,p.iron,6);
    globe(n,x,y+.994,z,.084,.093,.083,p.fire,6,3);
    globe(n,x,y+.15,z,.121,.121,.121,p.blue,8,4);
  },[x,y,z],'turn',1,.263);
}

function winch(m,move,p,x,i){
  const b=i===1?.37:0;
  box(m,x,2.45,-1.017,.204,2.116+b,.301,p.iron);
  for(const s of [-1,1]){
    beam(m,[x+s*.473,2.48,-1.017],[x,4.4+b,-1.017],.039,p.brass);
    box(m,x+s*.241,3.54,-.414,.038,.987+b,.035,p.rim);
  }
  lathe(m,x,4.297+b,-1.046,.23,.791,p.brass);
  lathe(m,x,4.297+b,-.76,.418,.336,p.dial);
  cog(m,x,4.297+b,-.29,.587,p);
  move(n=>{
    for(const s of [-1,1])box(n,x+s*.141,3.209,-.446,.041,1.147+b,.044,p.trim);
    box(n,x,3.179,-.441,.667,.107,.44,p.rim);
    if(i===2){
      ring(n,x,2.941,-.463,.213,.082,.11,p.iron,12);
      star(n,x,2.94,-.464,.109,p.fire);
    }else{
      bevel(n,x,2.773,-.419,.709,.394,.508,.76,p.iron);
      box(n,x,2.904,-.402,.677,.092,.529,i?p.fire:p.blue);
      box(n,x,2.777,-.399,.727,.072,.571,p.brass);
    }
  },[x,3.022,-.432],'lift',.247,.594);
}

function sluice(m,move,p,x,i){
  for(const s of [-1,1]){
    box(m,x+s*.573,2.45,-.813,.16,1.992,.52,p.iron);
    box(m,x+s*.573,2.49,-.55,.069,1.904,.048,p.rim);
    for(let k=0;k<6;k++)box(m,x+s*.528,2.659+k*.25,-.507,.122,.028,.019,p.porcelain);
  }
  box(m,x,2.452,-1.21,1.111,1.806,.107,p.dial);
  box(m,x,2.451,-.979,1.036,.544,.306,p.enamel);
  box(m,x,4.296,-.739,1.4,.136,.812,p.brass);
  cylinder(m,x,4.431,-.712,.136,i===1?.43:.197,p.iron,8);
  cylinder(m,x,i===1?4.828:4.599,-.712,.222,.064,p.rim,8);
  for(const s of [-1,1])beam(m,[x,4.249,-.942],[x+s*.446,4.024,-.932],.05,p.steel);
  move(n=>{
    for(const s of [-1,1])box(n,x+s*.273,3.513,-.91,.068,.982,.097,p.accent);
    box(n,x,2.815,-.843,.939,.631,.362,p.enamel);
    for(let j=0;j<4;j++){
      box(n,x,2.926+j*.117,-.649,.886,.04,.04,j===3?p.needle:p.blue);
    }
    box(n,x,3.429,-.806,.964,.11,.5,p.rim);
    box(n,x,3.403,-.524,.299,.165,.103,p.iron);
    star(n,x,3.481,-.471,.079,i===1?p.fire:p.needle);
  },[x,3.532,-.771],'lift',.412,.342);
}

function furnace(m,move,p,x,i){
  const z=-.63,h=i===1?2.45:1.923;
  cylinder(m,x,2.451,z,.602,1.194,p.accent,10,.454);
  cylinder(m,x,3.642,z,.348,h-1.189,p.iron,10,.318);
  for(const y of [2.474,3.522,2.328+h]){
    cylinder(m,x,y,z,y<3?.606:y<3.6?.517:.415,.108,p.rim,10);
  }
  for(const s of [-1,1]){
    const u=x+s*.41;
    beam(m,[u,3.062,z],[u+s*.126,3.873,z],.068,p.brass);
    beam(m,[u+s*.126,3.873,z],[x,3.99,z],.067,p.brass);
  }
  lathe(m,x,3.041,-.345,.4,.289,p.iron,12);
  lathe(m,x,3.041,-.056,.342,.031,p.rose,12);
  for(let k=-2;k<=2;k++)box(m,x+k*.105,2.746,-.021,.031,.59,.051,p.brick);
  move(n=>{
    const y=2.451+h;
    cylinder(n,x,y-.097,z,.316,.33,p.fire,8);
    cylinder(n,x,y+.221,z,.468,.165,p.iron,10,.227);
    cylinder(n,x,y+.222,z,.482,.039,p.rim,10);
    globe(n,x,y+.385,z,.074,.091,.074,p.blue,8,3);
  },[x,2.451+h,z],'lift',.177,.533);
}

function press(m,move,p,x,i){
  const z=-.71;
  box(m,x,2.45,z,1.325,.175,1.12,p.iron);
  box(m,x,2.622,z,1.003,.14,.746,p.ivory);
  box(m,x,2.762,z,.743,.046,.576,p.fire);
  for(const s of [-1,1]){
    box(m,x+s*.556,2.624,z,.141,1.956,.142,p.brass);
    box(m,x+s*.556,4.224,z,.242,.112,.301,p.rim);
  }
  bevel(m,x,4.333,z,1.365,.29,.957,.784,p.iron);
  for(let k=0;k<=i;k++)star(m,x+(k-i*.5)*.177,4.451,z+.48,.084,p.blue);
  move(n=>{
    cylinder(n,x,3.159,z,.101,1.673,p.steel,10);
    for(let j=1;j<=6;j++)cylinder(n,x,3.247+j*.169,z,.162,.055,p.rim,10);
    box(n,x,3.097,z,.851,.201,.68,p.accent);
    bevel(n,x,3.283,z,.795,.123,.674,.53,p.iron);
    box(n,x,3.061,z,.737,.049,.52,p.rim);
    cylinder(n,x,4.787,z,.145,.116,p.iron,8);
    box(n,x,4.876,z,.941,.058,.071,p.brass);
    for(const s of [-1,1])globe(n,x+s*.47,4.904,z,.092,.092,.092,p.fire,8,4);
  },[x,3.346,z],'lift',.231,.712);
}

function clock(m,move,p,x,i){
  const y=i===1?4.159:3.71,z=-.674;
  bevel(m,x,2.447,z-.36,.782,y-2.446,.462,.38,p.iron);
  lathe(m,x,y,z-.526,.143,.544,p.rim);
  for(const s of [-1,1])beam(m,[x+s*.512,2.47,z-.341],[x,y,z-.411],.066,p.brass);
  move(n=>{
    cog(n,x,y,z,i===1?.798:.686,p,16);
    star(n,x,y+.503,z+.104,.112,p.blue);
    lathe(n,x,y,z+.142,.083,.074,p.fire,10);
  },[x,y,z],'hand',1);
  if(i===1){
    beam(m,[x,y,z+.542],[x,4.963,z+.542],.042,p.rim);
    lathe(m,x,y,z-.538,.12,1.085,p.brass,10);
    move(n=>{
      beam(n,[x,y,z+.586],[x,y-1.189,z+.586],.036,p.rim);
      lathe(n,x,y-1.168,z+.523,.237,.126,p.rim,18);
      lathe(n,x,y-1.168,z+.648,.166,.032,p.blue,16);
    },[x,y,z+.582],'swing',.441,.296);
  }
}

function chime(m,move,p,x,i){
  const y=4.52-i*.243,z=-.73;
  for(const s of [-1,1]){
    beam(m,[x+s*.449,2.45,z-.78],[x+s*.358,y+.24,z-.55],.067,p.brass);
    beam(m,[x+s*.359,y+.237,z-.55],[x,y+.19,z],.086,p.rim);
  }
  box(m,x,y+.13,z,.888,.14,.181,p.iron);
  box(m,x,y-.06,z,.113,.216,.104,p.brass);
  move(n=>{
    cylinder(n,x,y-.993,z,.533,.168,p.rim,14,.418);
    cylinder(n,x,y-.831,z,.421,.622,p.brass,14,.324);
    cylinder(n,x,y-.218,z,.329,.163,p.rim,14,.113);
    cylinder(n,x,y-.095,z,.162,.109,p.iron,8);
    cylinder(n,x,y-.771,z,.434,.071,i===1?p.fire:p.blue,14,.426);
    cylinder(n,x,y-1.183,z,.031,.208,p.iron,6);
    globe(n,x,y-1.168,z,.1,.132,.107,p.fire,10,5);
    star(n,x,y-.46,z+.366,.148,p.rim);
  },[x,y,z],'swing',.234,.29);
}

function mirrors(m,move,p,x,i){
  const z=-.751,y=i===1?3.932:3.366;
  cylinder(m,x,2.448,z,.207,y-2.448,p.iron,8,.053);
  for(const s of [-1,1]){
    const v=x+s*.597;
    beam(m,[x,2.588,z],[v,y-.347,z],.028,p.brass);
    beam(m,[v,y-.347,z],[v,y,z],.039,p.rim);
    globe(m,v,y,z,.082,.084,.085,p.fire,8,4);
  }
  move(n=>{
    ring(n,x,y,z-.052,.582,.042,.113,p.rim,8);
    for(let k=0;k<8;k++){
      const point=j=>[x+Math.sin(j*Math.PI/4)*.493,y+Math.cos(j*Math.PI/4)*.493,z];
      for(const s of [-1,1]){
        const v=[p.enamel,p.blue,p.ivory,p.iron];
        tri(n,point(k),point(k+1),[x,y,z+s*.195],v[(k+i)%4]);
      }
    }
    for(const s of [-1,1])star(n,x,y,z+s*.194,.156,p.fire);
    beam(n,[x,y+.487,z],[x,y+.738,z],.032,p.rim);
    star(n,x,y+.781,z,.089,p.fire);
  },[x,y,z],'turn',1,.342);
}

function tree(m,move,p,x,i){
  const y=i===1?4.311:3.716,z=-.856;
  cylinder(m,x,2.445,z,.43,.388,p.brass,8,.563);
  cylinder(m,x,2.814,z,.577,.095,p.rim,8);
  cylinder(m,x,2.909,z,.448,.022,p.blue,8);
  cylinder(m,x,2.915,z,.111,y-2.862,p.brick,8,.067);
  for(const s of [-1,1]){
    beam(m,[x,3.073,z],[x+s*.428,y-.127,z],.05,p.brass);
    globe(m,x+s*.371,y-.119,z,.21,.156,.24,p.enamel,8,4);
  }
  move(n=>{
    for(let k=0;k<7;k++){
      const a=k*Math.PI*2/7;
      const petal=j=>[x+.55*Math.sin(a+j*.416),y+.331+.154*Math.cos(a+i),z+.55*Math.cos(a+j*.416)];
      const root=[x,y-.241,z],fold=[x+Math.sin(a)*.526,y+.065,z+Math.cos(a)*.526];
      tri(n,root,petal(-1),fold,k%2?p.iron:p.rim);
      tri(n,root,fold,petal(1),p.enamel);
      tri(n,petal(-1),petal(1),fold,p.blue);
    }
    cylinder(n,x,y-.185,z,.096,.618,p.rim,6,.037);
    globe(n,x,y+.447,z,.174,.26,.174,p.fire,8,4);
    globe(n,x,y+.656,z,.086,.093,.092,p.porcelain,6,3);
  },[x,y,z],'turn');
}

function ledger(m,move,p,x,i){
  const z=-.971,y=i===1?3.079:2.79;
  box(m,x,2.447,z,.824,y-2.429,.204,p.iron);
  box(m,x,y,z,1.163,1.671,.151,p.brass);
  box(m,x,y+.043,z+.09,1.031,1.579,.114,p.ivory);
  for(let k=0;k<10;k++){
    const len=.392+((k+2*i)%5)*.084;
    box(m,x-.414+len*.5,y+.166+.145*k,z+.153,len,.032,.02,k===i*2?p.accent:p.dial);
  }
  for(const h of [y,y+1.654]){
    const roll=(a,b,c,r)=>beam(m,[x-a,h,z+b],[x+a,h,z+b],r,c);
    roll(.67,.181,p.rim,.057);
    roll(.551,.181,p.ivory,.107);
  }
  move(n=>{
    box(n,x,y+.811,z+.341,1.353,.046,.169,p.iron);
    box(n,x,y+.849,z+.417,1.019,.017,.024,p.fire);
    const seal=x+.374-i*.219;
    lathe(n,seal,y+.836,z+.42,.176,.074,p.accent,10);
    star(n,seal,y+.837,z+.496,.127,p.blue);
  },[x,y+.8,z+.372],'lift',.47,.412);
}

const mechanism={a:aerial,g:winch,v:sluice,h:furnace,p:press,r:clock,b:chime,m:mirrors,f:tree,l:ledger};
export function roomWorks(groups,room,p){
  const shape=mechanism[room.code];
  for(const [i,x] of dialCentres.entries()){
    let joint=0;
    const move=(make,pivot,kind,gain,shift)=>{
      roomJoint(groups,'link-'+i+'-'+(joint++),make,pivot,i,kind,gain,shift);
    };
    groups.place('engine-'+i,m=>shape(m,move,p,x,i),0,0,0);
  }
}
