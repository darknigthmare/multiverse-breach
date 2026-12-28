import {
  addBox as box,addCylinder as cylinder,addSphere as globe,addTaperedBlock as bevel,
  addTriangle as tri,beam
} from '../kart/kartMeshPrimitives.js';
import { workbenches } from './shopFloor.js';
import { craftDetails } from './craftDetails.js';
import { supply } from './shopSupplies.js';
import { cabinetPieces } from './roomFurnishings.js';
import { courtGlass } from '../mosaicCourtGlass.js';
import { watches } from './round.js';
import { roomJoint } from './roomMotion.js';
import { roomX,roomZ,roomNext,roomWalkable } from './roomPlans.js';
import { star,lathe,raisedNumber,cog,radial,compassAngle } from './roomSmith.js';

function folio(m,p){
  box(m,0,.259,0,1.015,1.597,.409,p.brick);
  for(let j=0;j<3;j++){
    const y=.326+j*.519;
    box(m,0,y-.06,0,1.18,.066,.769,p.brass);
    for(let i=0;i<7;i++){
      const c=[p.iron,p.brass,p.ivory,p.ink,p.enamel][(i+j*3)%5];
      const x=(i-3)*.153,w=.119+.012*(i%3);
      box(m,x,y,0,w,.301+((i+j)%3)*.061,.618,c);
      box(m,x,y+.193,0,w*.68,.04,.631,i%2?p.trim:p.rim);
    }
  }
  bevel(m,0,1.842,0,1.246,.112,.798,.892,p.rim);
}

export function planter(m,p){
  cylinder(m,0,.156,0,.336,.516,p.brick,8,.495);
  cylinder(m,0,.631,0,.514,.118,p.rim,8);
  cylinder(m,0,.749,0,.446,.09,p.base,8);
  cylinder(m,0,.797,0,.083,1.061,p.accent,7,.035);
  radial(m,5,t=>{
    for(const [h,s] of [[.893,1],[1.281,.711]]){
      const a=[0,h,0],b=[-.236*s,h+.332,.334*s],c=[.033*s,h+.693*s,.557*s];
      const d=[.229*s,h+.331,.335*s],e=[0,h+.279,.421*s];
      tri(t,a,e,b,p.steel);tri(t,b,e,c,p.enamel);
      tri(t,a,d,e,p.mint);tri(t,e,d,c,p.enamel);
      beam(t,a,c,.016,p.brass);
    }
  });
  globe(m,0,1.918,0,.16,.263,.153,p.blue,8,4);
}

function spool(m,p){
  for(const s of [-1,1]){
    box(m,s*.469,.239,0,.136,1.672,.423,p.brick);
    globe(m,s*.464,1.967,0,.09,.109,.089,p.rim,6,3);
  }
  for(const y of [.403,1.6])box(m,0,y,0,1.186,.146,.529,p.accent);
  for(let k=0;k<8;k++){
    const x=(k-3.5)*.091;
    box(m,x,.549,0,.072,1.069,.055,[p.ivory,p.trim,p.amber,p.steel][k%4]);
    for(let j=0;j<4;j++)box(m,x,.61+.24*j,0,.086,.102,.069,k%2?p.iron:p.rim);
  }
  beam(m,[-.39,1.028,.138],[.403,1.327,.098],.067,p.brass);
}

function vault(m,p){
  box(m,0,.24,0,.958,1.179,.96,p.iron);
  for(const y of [.242,.843,1.387])box(m,0,y,0,1.015,.082,1.014,p.brass);
  radial(m,4,t=>{
    for(const y of [.345,.946]){
      box(t,0,y,.509,.822,.423,.098,p.dial);
      box(t,0,y+.045,.558,.733,.331,.05,p.enamel);
      box(t,0,y+.161,.596,.334,.084,.085,p.rim);
    }
  });
  bevel(m,0,1.468,0,.892,.116,.894,.7,p.steel);
}

function vessel(m,p){
  const profile=[[.31,.249],[.195,.372],[.221,.629],[.43,.852],[.49,1.165],
    [.437,1.293],[.191,1.535],[.14,1.886],[.239,1.966]];
  for(let k=1;k<profile.length;k++){
    const [a,y]=profile[k-1],[b,h]=profile[k];
    cylinder(m,0,y,0,a,h-y,k%3===2?p.rim:k%3===1?p.enamel:p.iron,12,b);
  }
  cylinder(m,0,1.966,0,.173,.006,p.dial,12);
  for(const s of [-1,1]){
    beam(m,[s*.157,1.692,0],[s*.54,1.475,0],.033,p.rim);
    beam(m,[s*.54,1.475,0],[s*.395,1.201,0],.031,p.rim);
  }
}

function timepiece(m,p){
  bevel(m,0,.233,0,.86,1.093,.72,.694,p.enamel);
  box(m,0,1.301,0,.863,.718,.427,p.accent);
  bevel(m,0,2.018,0,1.018,.244,.727,.486,p.iron);
  lathe(m,0,1.663,-.291,.334,.582,p.rim);
  lathe(m,0,1.663,-.304,.293,.608,p.ivory);
  for(const s of [-1,1]){
    const z=s*.312;
    beam(m,[0,1.665,z],[.07,1.906,z],.017,p.ink);
    beam(m,[0,1.665,z],[-.153,1.728,z],.024,p.ink);
    box(m,0,.629,z,.058,.694,.137,p.brass);
    lathe(m,0,.582,z-.092,.164,.184,p.rim,10);
  }
}

function lens(m,p){
  for(let k=0;k<3;k++){
    const a=4*k*compassAngle/3;
    beam(m,[.455*Math.cos(a),.218,.455*Math.sin(a)],[0,1.439,0],.054,p.brass);
  }
  globe(m,0,1.474,0,.255,.255,.255,p.accent,8,4);
  lathe(m,0,1.713,-.57,.14,.983,p.iron,10,.254);
  for(const z of [-.482,-.126,.31])lathe(m,0,1.713,z,.275+z*.098,.078,p.rim,10);
}
const furniture={...cabinetPieces,folio,seed:planter,loom:spool,urn:vessel,clock:timepiece,lens,vault};

function openSide(room,tile){
  // Face the longest clear run of floor. The display numbers are repeated
  // on the four sides, so approaching from either aisle is valid.
  let score=-1,side=0;
  for(let d=0;d<4;d++){
    let spot=roomNext(tile,d),length=0;
    while(spot>=0&&roomWalkable(room.map[spot])){
      length++;spot=roomNext(spot,d);
    }
    if(length>score){score=length;side=d;}
  }
  return (2-side)*compassAngle;
}

// The same cuts are used for the room, the bench and independent layers.
// Store offsets in vertices to avoid roundoff when the model gets packed.
export function makeCraft(m,p,item){
  const cuts=[0],mark=()=>cuts.push(m.positions.length/3);
  cylinder(m,0,.001,0,.592,.083,p.iron,8);
  cylinder(m,0,.084,0,.568,.139,p.wall,8,.529);
  cylinder(m,0,.21,0,.547,.048,p.brass,8);
  cylinder(m,0,.048,0,.606,.03,p.rim,8);
  mark();
  furniture[item](m,p);
  mark();
  const {make,...action}=craftDetails[item](m,p);
  mark();
  make(m);
  mark();
  return {cuts,action};
}

export function roomCabinet(groups,room,tile,p,kind){
  const x=roomX(tile),z=roomZ(tile);
  if(kind==='k'){
    const {index,item,yaw}=workbenches(room).find(s=>s.tile===tile);
    const name='bench-'+item;
    let craft;
    groups.place(name,m=>{craft=makeCraft(m,p,item);},x,0,z,yaw);
    groups.items.get(name).craft={...craft,index,item};
    return;
  }
  const code=kind==='p'?'f':room.code;
  // Stagger the secondary units around each aisle. The short unit in
  // front of the desk stays below the sightline of all three needles.
  const variant=(tile%11+2*Math.floor(tile/11)+room.post.index)%3;
  const scale=tile===82?.379:kind==='c'?.84:1;
  groups.place('supply-'+code+'-'+variant,m=>supply(m,p,code,variant),
    x,0,z,openSide(room,tile),scale);
}

function stand(m,p,n){
  bevel(m,0,.009,0,1.228,.161,1.228,.77,p.wall);
  box(m,0,.17,0,.896,.616,.896,p.enamel);
  box(m,0,.776,0,1.053,.091,1.053,p.rim);
  box(m,0,.866,0,1.151,.092,1.151,p.iron);
  radial(m,4,t=>{
    box(t,.412,.18,.447,.049,.595,.071,p.rim);
    box(t,0,.251,.449,.581,.459,.048,p.dial);
    raisedNumber(t,0,.484,.485,n,p.porcelain,1.18);
    box(t,0,.763,.518,.787,.037,.023,p.blue);
  });
}

function leaded(m,p,world){
  const rows=courtGlass(world);
  box(m,0,1.05,0,1.128,1.128,.104,p.dial);
  for(const s of [-1,1]){
    box(m,s*.563,.957,0,.069,1.289,.16,p.rim);
    box(m,0,1.591+s*.568,0,1.211,.069,.151,p.rim);
    beam(m,[s*.561,2.214,0],[0,2.556,0],.039,p.brass);
    star(m,0,2.337,.027*s,.13,p.blue);
  }
  for(const [j,row] of rows.entries())for(let i=0;i<9;i++){
    if(row&(1<<(8-i)))box(m,(i-4)*.111,2.054-j*.111,0,.092,.093,.132,j<3?p.fire:p.blue);
  }
}

function train(m,p,code){
  // Read each column from bottom to top. The three wheels above the
  // register follow the chosen spindle. The same numbers drive the puzzle.
  const teeth=watches[code].gears;
  box(m,0,1.016,0,1.039,1.028,.137,p.dial);
  for(const s of [-1,1]){
    box(m,s*.542,.957,0,.063,1.348,.169,p.rim);
    box(m,0,2.121,0,1.179,.093,.166,p.brass);
    for(let i=0;i<3;i++){
      const x=(i-1)*.321*s;
      raisedNumber(m,x,1.172,.092*s,i+1,p.trim,.588);
      for(const [j,n] of teeth[i].entries()){
        const y=1.393+.242*j;
        if(!n){box(m,x,y,.095*s,.052,.025,.02,p.steel);continue;}
        const c=n<0?p.rose:n===2?p.fire:p.needle;
        box(m,x,y,s*.087,.146,.028,.056,c);
        if(n>0)box(m,x,y-.058,s*.087,.03,.146,.058,c);
        if(n===2)box(m,x+.104*s,y-.058,s*.087,.031,.146,.054,c);
      }
    }
  }
  for(const s of [-1,1])cog(m,s*.215,2.268,0,.213,p,8);
}

function modelAt(street,room,x,z,yaw){
  const i=street.plan.posts.findIndex(post=>post.index===room.post.index);
  const object=street.models.find(model=>model.name==='landmark-'+i);
  const {vertices:v}=object;
  let radius=0,low=Infinity,high=-Infinity;
  for(let n=0;n<v.length;n+=10){
    radius=Math.max(radius,Math.abs(v[n]),Math.abs(v[n+2]));
    low=Math.min(low,v[n+1]);high=Math.max(high,v[n+1]);
  }
  const scale=Math.min(.57/radius,1.586/(high-low));
  return {...object,name:'maquette',poses:[[x,.962-low*scale,z,yaw,scale]]};
}

export function roomDisplays(groups,room,street,p,lights){
  for(const [i,tile] of room.stops.entries()){
    const x=roomX(tile),z=roomZ(tile),yaw=openSide(room,tile);
    groups.place('pedestal-'+i,m=>stand(m,p,i+1),x,0,z);
    if(i===0)groups.items.set('maquette',modelAt(street,room,x,z,yaw));
    if(i===1)groups.place('glass',m=>leaded(m,p,room.world),x,0,z,yaw);
    if(i===2)groups.place('gears',m=>train(m,p,room.code),x,0,z,yaw);
    // A counterweight raises a pennant with the display number when
    // stamped. The flag is visible from every side of the floor.
    roomJoint(groups,'stamp-'+i,m=>{
      cylinder(m,x,2.839,z,.021,1.424,p.rim,6);
      cylinder(m,x,2.954,z,.19,.301,p.iron,8);
      cylinder(m,x,2.985,z,.197,.229,p.needle,8);
      cylinder(m,x,2.891,z,.124,.066,p.rim,8,.198);
      cylinder(m,x,3.257,z,.183,.098,p.rim,8,.039);
    },[x,3.111,z],i,'case',.411);
    groups.place('chain',m=>cylinder(m,0,3.824,0,.017,2.231,p.iron,5),x,0,z);
    lights.push([x,3.1,z,2.68,1,.396]);
  }
}
