import {
  addBox as box,addCylinder as cylinder,addSphere as globe,addTaperedBlock as bevel,
  addTriangle as tri,addQuad as quad,beam
} from '../kart/kartMeshPrimitives.js';
import { instanceMap,material,mixColor,surface } from './mesh.js';
import { roomY,roomX,roomZ,roomStep,roomNext,roomWalkable } from './roomPlans.js';
import { compassAngle,roomEnamel,star,ring } from './roomSmith.js';
import { roomCabinet,roomDisplays } from './roomCabinets.js';
import { roomConsole } from './roomConsole.js';
import { roomWorks } from './roomWorks.js';
import { roomArticulate,roomJoint } from './roomMotion.js';

const basin=-.312;

function insulator(m,p){
  bevel(m,0,.002,0,.783,.145,.783,.824,p.wall);
  for(let i=0;i<3;i++){
    cylinder(m,0,.146+i*.088,0,.272,.052,p.iron,8,.296);
    cylinder(m,0,.198+i*.088,0,.257,.038,p.brass,8);
  }
  cylinder(m,0,.392,0,.194,.071,p.blue,8,.137);
}

function columns(m,p){
  bevel(m,0,.002,0,.939,.265,.949,.852,p.wall);
  cylinder(m,0,.269,0,.381,.137,p.rim,8);
  cylinder(m,0,.402,0,.306,4.542,p.iron,8,.266);
  for(const [h,r,c] of [[.805,.321,p.brass],[.907,.322,p.blue],[1.028,.324,p.accent],
    [3.809,.293,p.rim],[3.954,.316,p.brass],[4.069,.316,p.blue],[4.165,.314,p.brass]]){
    cylinder(m,0,h,0,r,.099,c,8);
  }
  for(const d of [-1,1]){
    box(m,d*.291,1.127,0,.059,2.664,.074,p.brass);
    box(m,0,1.127,d*.291,.074,2.664,.059,p.brass);
  }
  cylinder(m,0,4.281,0,.314,.535,p.brick,8,.46);
  box(m,0,4.818,0,1.041,.292,1.041,p.iron);
  bevel(m,0,5.111,0,1.202,.202,1.203,1.103,p.brass);
}

// A single half riser and a visible nosing span the 34 cm difference.
// The endpoint is the same as the eye interpolation used on this edge.
function risers(m,p){
  box(m,0,.001,-.137,1.056,.168,.293,p.wall);
  box(m,0,.164,-.145,1.068,.011,.293,p.brass);
  box(m,0,.287,.018,1.187,.036,.056,p.rim);
  for(const s of [-1,1])box(m,s*.543,.009,-.126,.061,.217,.255,p.accent);
}

function rail(m,p){
  for(const s of [-1,1]){
    cylinder(m,s*.569,-.027,0,.032,.792,p.brass,6);
    cylinder(m,s*.569,.758,0,.06,.122,p.blue,6);
  }
  box(m,0,.314,0,1.408,.031,.047,p.iron);
  box(m,0,.744,0,1.408,.085,.076,p.brass);
  box(m,0,.003,0,1.4,.039,.127,p.enamel);
}

function medallion(m,p){
  cylinder(m,0,.001,0,.638,.011,p.dial,32);
  for(let i=0;i<32;i++){
    const a=compassAngle*i/8,b=a+compassAngle/8;
    const pos=(u,r,y)=>[Math.sin(u)*r,y,-Math.cos(u)*r];
    const colour=i%8?p.rim:p.needle;
    quad(m,pos(a,.541,.014),pos(a,.611,.014),pos(b,.611,.014),pos(b,.541,.014),colour);
    if(i%4===0){
      tri(m,pos(a-.39,.12,.016),pos(a,i===0?.522:.425,.016),pos(a+.39,.12,.016),colour);
    }
  }
  cylinder(m,0,.008,0,.133,.012,p.fire,12);
}

function floor(groups,room,p){
  let water=false;
  for(let tile=0;tile<room.map.length;tile++){
    const cell=room.map[tile],x=roomX(tile),y=roomY(room,tile),z=roomZ(tile);
    if(cell==='~'){water=true;continue;}
    const band=(tile%11===5||Math.floor(tile/11)===8);
    const tall=y>0;
    groups.place(tall?'ramp':band?'spine':'slab',m=>{
      const c=tall?p.steel:band?mixColor(p.trim,p.tile,.66):p.tile;
      const h=tall?.821:.48;
      box(m,0,-h,0,roomStep,h-.021,roomStep,p.wall);
      box(m,0,-.021,0,roomStep,.017,roomStep,p.dial);
      box(m,0,-.018,0,1.379,.018,1.379,material(c,tall?surface.planks:surface.paving));
      if(band&&!tall)for(const d of [-1,1]){
        box(m,d*.614,-.005,0,.023,.007,roomStep,p.brass);
      }
    },x,y,z,Math.floor(tile/11)===8?compassAngle:0);
    if(cell==='@')groups.place('home',m=>medallion(m,p),x,y,z);
    // The aerial's three insulated feet and two bollards in the
    // side aisles would block the dial sightline as full columns.
    if(cell==='o'){
      if(Math.abs(x)<1.5&&z>1.3&&z<3.1)groups.place('socket',m=>insulator(m,p),x,y,z);
      else groups.place('pillar',m=>columns(m,p),x,y,z);
    }
    if(cell==='c'||cell==='p'||cell==='k')roomCabinet(groups,room,tile,p,cell);
    if(!roomWalkable(cell))continue;
    for(let d=0;d<4;d++){
      const n=roomNext(tile,d),c=room.map[n];
      if(c!=='~'&&!(c==='+'&&!tall))continue;
      const u=(x+roomX(n))*.5,v=(z+roomZ(n))*.5;
      if(c==='~')groups.place('handrail',m=>rail(m,p),u,y,v,(2-d)*compassAngle);
      else groups.place('riser',m=>risers(m,p),u,y,v,(2-d)*compassAngle);
    }
  }
  if(water){
    const c=material(mixColor('#113250',p.mint,.27),surface.water);
    groups.place('basin',m=>quad(m,[-7.74,0,7.74],[7.74,0,7.74],[7.74,0,-7.74],[-7.74,0,-7.74],c),0,basin,0);
  }
  return water;
}

// Five openings per side. The exterior panorama is visible through the
// tracery. The masonry is built up backwards from the playable boundary.
function windowBay(m,p,kind){
  const edge=(x,h,u,k,w=.045,c=p.brass)=>beam(m,[x,h,.033],[u,k,.033],w,c);
  box(m,0,-.653,-.201,3.085,1.585,.467,p.wall);
  box(m,0,.933,-.096,3.084,.178,.517,p.iron);
  box(m,0,1.106,-.074,3.08,.089,.548,p.brass);
  box(m,0,4.307,-.206,3.084,1.113,.446,p.wall);
  box(m,0,5.04,-.071,3.08,.164,.519,p.rim);
  box(m,0,4.595,.018,3.083,.076,.079,p.enamel);
  box(m,0,4.84,.086,3.076,.042,.083,p.blue);
  const pier=kind==='port'||kind==='radius'?.563:.23;
  for(const s of [-1,1]){
    box(m,s*(1.54-pier/2),1.179,-.209,pier,3.144,.469,p.wall);
    box(m,s*(1.52-pier),1.148,.043,.081,3.14,.097,p.rim);
    box(m,s*1.41,.331,.033,.125,4.967,.166,p.iron);
    box(m,s*1.41,1.625,.043,.204,.552,.199,p.brass);
    box(m,s*1.41,1.738,.145,.143,.327,.055,p.fire);
  }
  switch(kind){
    case 'port':
    case 'radius':{
      const marine=kind==='port';
      ring(m,0,2.788,-.141,1.046,.102,.32,p.brass,20);
      ring(m,0,2.788,.178,.981,.037,.046,marine?p.ivory:p.blue,20);
      for(const s of [-1,1]){
        box(m,0,2.757+s*1.295,-.208,2,.646,.44,p.iron);
        if(marine)edge(.522*s,1.94,.522*s,3.612,.031,p.iron);
        else edge(-.643*s,2.144,.643*s,3.431,.032,p.rim);
        for(let i=0;i<5;i++){
          const a=(i+.5)*Math.PI/5;
          globe(m,.969*Math.cos(a),2.788+s*.969*Math.sin(a),.219,.037,.037,.051,p.rim,5,3);
        }
      }
      break;
    }
    case 'screen':{
      for(let i=-2;i<=2;i++)edge(i*.42,1.17,i*.42,4.362);
      for(const h of [1.681,2.08,3.506,3.921])edge(-1.298,h,1.298,h);
      break;
    }
    case 'truss':{
      for(const s of [-1,1]){
        edge(s*1.292,1.167,s*.557,2.236,.115,p.iron);
        edge(s*1.292,3.047,s*.213,4.302,.112,p.iron);
        edge(s*.549,1.166,s*.549,4.351);
      }
      edge(-1.268,3.889,1.268,3.889,.06,p.rim);
      break;
    }
    case 'steps':{
      for(const s of [-1,1])for(let i=0;i<4;i++){
        const w=.261*(i+1),y=3.246+.258*i;
        box(m,s*(1.33-w/2),y,-.141,w,.27,.39,p.iron);
        box(m,s*(1.33-w/2),y-.033,.095,w+.076,.053,.141,p.rim);
      }
      break;
    }
    case 'diamond':{
      for(const s of [-1,1]){
        for(const y of [1.209,4.228]){
          edge(0,y,s*1.229,2.721,.081,p.iron);
          edge(0,y,s*.74,2.721,.032,p.rim);
        }
        edge(s*1.29,1.229,s*1.29,4.297);
      }
      edge(-1.302,2.721,1.302,2.721,.055,p.brass);
      star(m,0,2.721,.106,.227,p.fire);
      break;
    }
    case 'horseshoe':{
      for(const side of [-1,1]){
        let low;
        for(let i=0;i<9;i++){
          const a=i*Math.PI*.69/8,x=side*Math.sin(a)*1.187,y=3.012+Math.cos(a)*1.139;
          if(low){
            edge(low.x,low.y,x,y,.113,p.iron);
            const above=low.y>y&&Math.abs(low.x)<=Math.abs(x);
            const z=-.134;
            if(above){
              quad(m,[low.x,low.y,z],[x,y,z],[x,4.324,z],[low.x,4.324,z],p.wall);
            }
          }
          if(!(i%2))box(m,x,y-.061,.167,.122,.127,.064,p.rim);
          low={x,y};
        }
        const outer=1.327-Math.abs(low.x);
        box(m,side*(1.327-outer/2),1.186,-.094,outer,low.y-1.153,.36,p.brick);
        edge(low.x,1.189,low.x,low.y,.078,p.rim);
      }
      edge(-1.273,1.52,1.273,1.52,.045,p.accent);
      break;
    }
    case 'blinds':{
      const sill=1.417;
      for(let j=0;j<7;j++){
        const y=sill+j*.427;
        box(m,0,y,0,2.571,.084,.307,p.steel);
        box(m,0,y+.024,.154,2.594,.046,.054,j===4?p.blue:p.brass);
      }
      for(const q of [-1,1])edge(.967*q,1.176,.967*q,4.298,.028,p.iron);
      break;
    }
    case 'moon':{
      for(let i=-1;i<=1;i++)edge(1.11*i,1.193,1.11*i,4.269,.051,p.iron);
      ring(m,0,2.753,.094,.92,.075,.123,p.rim,18);
      ring(m,.099,2.803,.153,.746,.028,.079,p.ivory,16);
      edge(-1.331,1.684,1.331,1.684,.072,p.brick);
      edge(-1.331,3.83,1.331,3.83,.072,p.brick);
      for(const s of [-1,1])star(m,.741*s,1.437,.121,.137,p.fire);
      break;
    }
    case 'keyhole':{
      const x=1.313;
      for(const s of [-1,1]){
        box(m,s*.949,1.181,-.122,.761,1.228,.314,p.wall);
        edge(.578*s,1.197,.578*s,2.403,.073,p.rim);
        edge(.578*s,2.403,.895*s,2.817,.069,p.rim);
        edge(.895*s,2.817,.895*s,3.623,.077,p.rim);
        edge(.895*s,3.623,.303*s,4.227,.079,p.rim);
        edge(s*x,2.379,.895*s,2.817,.052,p.iron);
        edge(s*x,3.917,.895*s,3.623,.052,p.iron);
      }
      edge(-.329,4.226,.329,4.226,.079,p.rim);
      ring(m,0,3.131,.107,.316,.06,.066,p.iron,12);
      edge(0,3.408,0,4.247,.037,p.brass);
      break;
    }
    case 'comb':{
      for(let j=-4;j<=4;j++){
        const x=j*.276,y=3.954-Math.abs(j)*.338;
        box(m,x,1.176,0,.129,y-1.176,.176,p.iron);
        box(m,x,1.193,.104,.062,y-1.345,.077,p.brass);
        box(m,x,y-.114,.037,.189,.146,.271,j%2?p.fire:p.rim);
      }
      edge(-1.322,1.531,1.322,1.531,.067,p.accent);
      break;
    }
    case 'gable':{
      for(const s of [-1,1]){
        for(const y of [2.822,3.349,4.223]){
          edge(0,y,1.338*s,y-.799,.077,y>4?p.iron:p.brass);
        }
        edge(s*.643,1.174,s*.643,3.861,.058,p.brick);
        edge(s*1.308,1.593,s*.657,2.29,.056,p.iron);
      }
      edge(0,1.167,0,4.272,.064,p.brass);
      box(m,0,3.534,.078,.164,.292,.112,p.blue);
      break;
    }
    case 'wave':{
      for(let j=0;j<3;j++){
        const h=1.664+1.043*j;
        let y=h;
        for(let i=1;i<=12;i++){
          const x=-1.321+i*.22,v=h+.264*Math.sin(i*Math.PI/6);
          edge(x-.22,y,x,v,.05,j===1?p.enamel:p.rim);
          y=v;
        }
      }
      for(const s of [-1,1]){
        edge(s*.653,1.203,s*.653,4.3,.037,p.iron);
        globe(m,.653*s,2.707-s*.264,.127,.09,.09,.077,p.blue,6,3);
      }
      break;
    }
    case 'leaf':{
      for(const s of [-1,1]){
        edge(0,1.211,s*1.128,2.884,.054,p.accent);
        edge(s*1.128,2.884,0,4.238,.066,p.rim);
        edge(s*1.128,2.884,s*.472,1.181,.037,p.enamel);
        edge(s*1.3,1.191,s*.382,3.759,.049,p.brass);
      }
      edge(0,1.167,0,4.35,.052,p.iron);
      break;
    }
    case 'lancet':{
      for(const s of [-1,1]){
        edge(0,4.228,s*1.29,2.507,.123,p.iron);
        edge(0,4.03,s*1.29,2.303,.042,p.rim);
        edge(s*.543,1.169,s*.543,3.403);
        edge(s*1.274,3.027,s*.613,4.293);
      }
      ring(m,0,3.289,.026,.29,.059,.089,p.rim,8);
      break;
    }
    default:{
      for(let i=0;i<14;i++){
        const a=i*Math.PI/14,b=a+Math.PI/14;
        const u=Math.cos(a)*1.269,v=Math.cos(b)*1.269;
        const y=2.806+Math.sin(a)*1.264,h=2.806+Math.sin(b)*1.264;
        edge(u,y,v,h,.109,p.iron);
        quad(m,[u,y,0],[v,h,0],[v,4.317,0],[u,4.317,0],p.wall);
      }
      box(m,0,3.781,.104,.331,.651,.214,p.rim);
      star(m,0,4.106,.227,.162,p.fire);
    }
  }
}

function ribs(m,p){
  for(const s of [-1,1]){
    beam(m,[s*7.65,4.671,0],[s*4.29,5.814,0],.115,p.iron);
    beam(m,[s*7.65,4.893,0],[s*4.29,6.039,0],.045,p.rim);
    beam(m,[s*4.29,5.815,0],[0,6.562,0],.119,p.iron);
    beam(m,[s*4.29,6.061,0],[0,6.803,0],.045,p.rim);
    box(m,s*4.29,5.704,0,.184,.491,.261,p.brass);
    box(m,s*4.29,5.672,0,.319,.18,.39,p.blue);
    beam(m,[s*7.624,3.434,0],[s*5.811,5.269,0],.089,p.brass);
  }
  box(m,0,6.324,0,.404,.58,.452,p.iron);
  box(m,0,6.378,0,.444,.151,.492,p.rim);
}
function skylight(groups,room,p){
  for(let i=0;i<4;i++){
    const a=compassAngle*i;
    for(let k=-2;k<=2;k++){
      const u=3.08*k;
      const x=u*Math.cos(a)-7.703*Math.sin(a),z=-u*Math.sin(a)-7.703*Math.cos(a);
      groups.place('bay-'+room.card.opening,m=>windowBay(m,p,room.card.opening),x,0,z,a);
    }
  }
  for(const z of [-6.19,-3.092,0,3.092,6.19])groups.place('ridge',m=>ribs(m,p),0,0,z);
  for(const x of [-6.723,-4.283,-2.163,0,2.163,4.283,6.723]){
    const h=Math.abs(x)<=4.29?6.518-Math.abs(x)*.175:5.72-(Math.abs(x)-4.29)*.34;
    groups.place('roof-bar',m=>box(m,0,0,0,.168,.184,15.52,p.brick),x,h,0);
  }
}

function crest(groups,p,room){
  const z=-3.123;
  groups.place('plaque',m=>{
    box(m,0,.657,z,.927,1.34,.173,p.dial);
    for(const s of [-1,1])box(m,s*.484,.569,z,.069,1.49,.199,p.rim);
    for(const [j,d] of Array.from(room.card.address,Number).entries()){
      const x=(j-1.5)*.198;
      for(let k=0;k<5;k++)box(m,x,.878+k*.199,z-.094,.124,.104,.083,k===d?p.fire:p.iron);
    }
  },0,0,0);
  // A local best leaves a brass star above the machine on future visits.
  roomJoint(groups,'medallion',m=>{
    ring(m,0,2.273,-.231,.124,.021,.037,p.rim,12);
    star(m,0,2.273,-.194,.102,p.target);
  },[0,2.273,-.201],0,'medal',.419);
}

export function buildWatchRoom(street,room){
  const {plan,track,terrain,tint}=street;
  const groups=instanceMap(),paint=roomEnamel(street.paint);
  const welcome=[
    [-2.814,1.581,.131,3.88,1,.284],[2.814,1.581,.131,3.88,1,.284],
    [0,2.413,-.07,5.382,0,.21],[-4.291,5.749,0,4.363,1,.631],[4.291,5.749,0,4.363,1,.631]
  ];
  const water=floor(groups,room,paint);
  skylight(groups,room,paint);
  roomConsole(groups,room,paint);
  roomWorks(groups,room,paint);
  roomDisplays(groups,room,street,paint,welcome);
  crest(groups,paint,room);
  const models=groups.finish(),joints=models.filter(m=>m.motion);
  const scene={plan,room,track,terrain,paint,models,lamps:[],water,plane:basin,
    welcome,tint,joints,extent:32,revision:0};
  roomArticulate(scene);
  return scene;
}
