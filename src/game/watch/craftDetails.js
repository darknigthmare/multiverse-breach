import {
  addBox as box,addCylinder as cylinder,addSphere as globe,addTriangle as tri,
  addQuad as quad,beam
} from '../kart/kartMeshPrimitives.js';
import { lathe,ring,star,around } from './roomSmith.js';
import { material,surface,mixColor } from './mesh.js';

// Each bench has a distinct assembly. Rigid detail and a single working
// part are kept apart, so a press or a pendulum can run in the study view.
// Coordinates are metres, +Z is the best approach to the bench.
function clock(m,p){
  for(const s of [-1,1]){
    box(m,.355*s,.371,0,.045,.926,.623,p.rim);
    lathe(m,.315*s,1.96,.21,.028,.052,p.rim,8);
    box(m,.183*s,.522,.345,.013,.78,.016,p.trim);
    cylinder(m,.183*s,.529,.345,.031,.169,p.rim,8);
  }
  for(let i=0;i<12;i++){
    const a=i*Math.PI/6,w=i%3?.009:.017;
    beam(m,around(0,1.663,.317,a,i%3?.241:.207),around(0,1.663,.317,a,.265),w,p.ink);
  }
  box(m,0,1.223,0,.956,.062,.61,p.rim);
  ring(m,0,1.663,.306,.337,.044,.024,p.brass,24);
  lathe(m,0,1.663,.283,.039,.099,p.rim,10);
  return swivel([0,1.663,.375],t=>{
    beam(t,[0,1.618,.382],[0,1.91,.382],.006,p.rose);
    lathe(t,0,1.663,.387,.019,.016,p.needle,8);
  });
}

function lens(m,p){
  // Dark optical glass with a reflected crescent and clear inner rings.
  // Limit emission to two small glints, so the lens keeps its colour at night.
  const blue=material(mixColor('#13618c',p.mint,.32),surface.brass);
  for(const [z,r,d,c] of [
    [.383,.286,.043,p.brass],[.424,.247,.012,p.ink],[.435,.21,.013,blue],
    [.447,.147,.009,p.enamel],[.455,.088,.012,p.dial],
    [-.629,.118,.09,p.rim],[-.638,.088,.017,p.ink]
  ])lathe(m,0,1.713,z,r,d,c,20);
  for(let i=0;i<7;i++){
    const a=-1.24+i*.149;
    const point=(u,r)=>around(0,1.713,.45,u,r);
    quad(m,point(a,.167),point(a,.194),point(a+.147,.194),point(a+.147,.163+i*.004),p.ivory);
  }
  star(m,-.087,1.791,.474,.038,p.needle);
  star(m,.101,1.603,.469,.015,p.porcelain);
  for(const s of [-1,1]){
    beam(m,[s*.22,1.463,.098],[s*.22,1.724,.098],.024,p.rim);
    globe(m,s*.221,1.713,.107,.079,.077,.077,p.brass,7,4);
  }
  return swivel([0,1.713,.46],t=>{
    ring(t,0,1.713,.414,.258,.011,.036,p.rim,24);
    for(const a of [0,Math.PI*.5,Math.PI,Math.PI*1.5]){
      beam(t,around(0,1.713,.446,a,.221),around(0,1.713,.446,a,.266),.012,p.target);
    }
  });
}

function seed(m,p){
  cylinder(m,0,.372,0,.412,.046,p.brass,10,.42);
  cylinder(m,0,.783,0,.421,.064,p.brick,10);
  for(let i=0;i<8;i++){
    const a=i*Math.PI/4;
    const point=[.451*Math.sin(a),.512,.451*Math.cos(a)];
    globe(m,...point,.043,.063,.043,i%2?p.trim:p.rim,6,3);
  }
  return spin([0,1.915,0],t=>{
    for(let i=0;i<5;i++){
      const a=i*Math.PI*.4,x=Math.sin(a),z=Math.cos(a);
      const b=[.124*x,1.961,.124*z];
      const tip=[.233*x,2.127,.233*z];
      tri(t,b,tip,[.192*x-.088*z,1.991,.192*z+.088*x],p.rose);
      tri(t,b,[.192*x+.088*z,1.991,.192*z-.088*x],tip,p.accent);
    }
  });
}

function folio(m,p){
  // Fine tooling along the spines and a book left open on top.
  for(let j=0;j<3;j++)for(let i=0;i<7;i++){
    const y=.326+j*.519,x=(i-3)*.153,w=.119+.012*(i%3);
    box(m,x,y+.035,.314,w*.806,.019,.013,p.brass);
    if((i+j)%3===2)box(m,x,y+.348,.314,w*.794,.012,.013,p.ivory);
  }
  for(const s of [-1,1]){
    const a=[0,1.963,.277],b=[.391*s,2.052,.216],c=[.391*s,2.052,-.212],d=[0,1.963,-.265];
    quad(m,a,b,c,d,p.ivory);
    beam(m,a,b,.012,p.brass);
    for(let j=0;j<4;j++)beam(m,[.094*s,1.991,.147-j*.091],[.322*s,2.044,.134-j*.087],.004,p.steel);
  }
  lathe(m,-.375,1.82,.181,.063,.243,p.brass,8);
  return sway([-.375,1.82,.398],.21,t=>{
    box(t,-.375,1.392,.401,.071,.436,.017,p.accent);
    star(t,-.375,1.373,.424,.075,p.fire);
  });
}

function loom(m,p){
  for(const y of [.343,1.763])for(let j=0;j<4;j++){
    const x=(j-1.5)*.212;
    cylinder(m,x,y,0,.076,.133,j%2?p.rim:p.iron,8);
  }
  for(const d of [-1,1])box(m,d*.478,1.395,.048,.193,.054,.4,p.brass);
  lathe(m,0,1.239,.099,.063,.176,p.rim,8);
  return sway([0,1.239,.263],.352,t=>{
    beam(t,[0,1.233,.253],[0,.773,.253],.012,p.trim);
    const top=[0,.863,.276],low=[0,.562,.276],left=[-.077,.768,.276],right=[.077,.768,.276];
    tri(t,top,left,low,p.accent);tri(t,top,low,right,p.rim);
    lathe(t,0,.753,.28,.036,.014,p.needle,8);
  });
}

function vault(m,p){
  lathe(m,0,1.558,0,.024,.529,p.rim,8);
  for(const s of [-1,1])for(const y of [.397,.996]){
    lathe(m,.347*s,y,.568,.021,.036,p.rim,6);
    box(m,s*.304,y+.214,.583,.11,.015,.021,p.rim);
  }
  lathe(m,0,1.529,.443,.127,.069,p.dial,14);
  lathe(m,0,1.529,.505,.026,.057,p.rim,8);
  return swivel([0,1.529,.549],t=>{
    ring(t,0,1.529,.519,.111,.022,.031,p.rim,14);
    for(let i=0;i<3;i++)beam(t,[0,1.529,.529],around(0,1.529,.529,i*2.094,.093),.009,p.brass);
    star(t,0,1.529,.559,.034,p.target);
  });
}

function urn(m,p){
  for(const [y,r] of [[.305,.281],[.862,.451],[1.089,.498],[1.621,.194],[1.833,.16]]){
    cylinder(m,0,y,0,r,.032,p.brass,16);
  }
  for(let i=0;i<12;i++){
    const a=Math.PI*i/6;
    const point=(q,y,r)=>[Math.sin(q)*r,y,Math.cos(q)*r];
    const c=point(a,1.001,.493);
    for(const s of [-1,1])tri(m,point(a,.898,.457),point(a+s*.142,.99,.47),c,i%2?p.rim:p.ivory);
  }
  return spin([0,1.967,0],t=>{
    cylinder(t,0,1.973,0,.226,.083,p.enamel,12,.079);
    globe(t,0,2.064,0,.071,.051,.071,p.brass,8,4);
    for(const side of [-1,1])box(t,.153*side,1.989,0,.146,.039,.074,p.trim);
  });
}

function orrery(m,p){
  ring(m,0,1.482,-.067,.586,.014,.028,p.brass,32);
  for(let i=0;i<16;i++){
    const a=i*Math.PI/8;
    beam(m,around(0,1.482,.059,a,i%4?.544:.494),around(0,1.482,.059,a,.592),.009,p.rim);
  }
  lathe(m,0,1.482,.168,.023,.203,p.rim,8);
  lathe(m,0,1.482,.343,.039,.033,p.brass,8);
  return swivel([0,1.482,.357],t=>{
    beam(t,[0,1.482,.358],[.057,1.797,.358],.009,p.brass);
    globe(t,.057,1.797,.358,.053,.053,.053,p.amber,8,4);
    ring(t,0,1.482,.342,.325,.013,.018,p.rim,24);
  });
}

function radio(m,p){
  box(m,0,.409,0,.848,.033,.794,p.rim);
  for(const s of [-1,1]){
    box(m,.293*s,1.396,.01,.067,.14,.12,p.brass);
    lathe(m,.301*s,.853,.54,.028,.017,p.rim,8);
    box(m,.32*s,.856,.544,.012,.046,.023,p.trim);
  }
  box(m,0,1.508,.01,.633,.067,.14,p.rim);
  for(const y of [1.052,1.277])box(m,0,y,.463,.664,.016,.04,p.brass);
  return slide([0,1.174,.482],.27,t=>box(t,0,1.057,.482,.017,.228,.021,p.target));
}

function stove(m,p){
  for(const h of [.617,1.233])box(m,0,h,.441,.674,.027,.063,p.brass);
  for(let j=0;j<5;j++)box(m,(j-2)*.1,.531,.444,.052,.044,.024,p.dial);
  for(const h of [.707,1.146])lathe(m,-.292,h,.416,.039,.096,p.rim,8);
  box(m,.321,.952,.51,.167,.043,.052,p.rim);
  lathe(m,0,1.831,.013,.086,.082,p.dial,10);
  return sway([0,1.831,.093],.885,t=>{
    box(t,0,1.721,.093,.027,.218,.048,p.rim);
    lathe(t,0,1.831,.094,.035,.046,p.amber,8);
  });
}

function drafting(m,p){
  const c=material(p.ivory,surface.planks);
  for(const z of [-.259,.312])box(m,-.106,1.208,z,.544,.012,.013,p.accent);
  for(let i=0;i<9;i++)box(m,-.38+.064*i,1.208,-.201,.006,.013,.028+(i%3===0?.025:0),p.iron);
  for(const x of [-.472,.472])box(m,x,.938,.023,.174,.181,.69,c);
  box(m,0,1.102,.448,.783,.052,.059,p.brass);
  box(m,0,1.095,.481,.442,.068,.017,p.ink);
  for(let i=0;i<5;i++)box(m,(i-2)*.083,1.119,.491,.049,.024,.021,p.rim);
  cylinder(m,.116,1.188,-.186,.026,.087,p.iron,8);
  return spin([.116,1.269,-.186],t=>{
    cylinder(t,.116,1.249,-.186,.042,.054,p.brass,8);
    beam(t,[.116,1.282,-.186],[-.059,1.282,-.186],.012,p.rim);
    cylinder(t,-.059,1.263,-.186,.015,.045,p.ink,6);
  });
}

function rack(m,p){
  box(m,0,.329,.328,.92,.123,.039,p.iron);
  for(let i=-1;i<=1;i++){
    box(m,i*.284,.358,.352,.183,.062,.015,p.rim);
    lathe(m,i*.289,1.383,.157,.028,.033,p.brass,6);
  }
  for(const s of [-1,1]){
    box(m,s*.473,.849,.182,.13,.051,.056,p.steel);
    box(m,s*.473,.802,.182,.13,.016,.056,p.rim);
  }
  lathe(m,-.316,1.379,.153,.031,.091,p.rim,8);
  return sway([-.316,1.379,.22],.317,t=>{
    ring(t,-.316,1.377,.19,.074,.022,.054,p.rim,12);
    box(t,-.316,.967,.213,.047,.35,.049,p.brass);
    box(t,-.274,.967,.213,.109,.033,.049,p.rim);
    box(t,-.269,1.026,.213,.099,.022,.049,p.rim);
  });
}

function aquarium(m,p){
  for(const h of [.957,1.674])box(m,0,h,.437,1.033,.031,.053,p.rim);
  for(let i=-4;i<=4;i++){
    const x=i*.101;
    globe(m,x,.999+(i%3)*.008,.315*Math.sin(i),.06,.044,.064,i%2?p.steel:p.brick,6,3);
  }
  for(const s of [-1,1]){
    const x=s*.367;
    beam(m,[x,1.752,.448],[x+.084,1.752,.448],.009,p.rim);
  }
  return lift([-.3,1.266,.253],.169,t=>{
    for(const [x,y,r] of [[-.31,1.373,.036],[-.297,1.273,.021],[-.348,1.467,.013],[.319,1.227,.023]]){
      globe(t,x,y,.263,r,r,r,p.mint,7,4);
      star(t,x+r*.237,y+r*.49,.263+r,r*.327,p.porcelain);
    }
  });
}

function chimes(m,p){
  for(let i=-2;i<=2;i++){
    const x=i*.224;
    cylinder(m,x,1.498+.032*i,.093,.083,.013,p.rim,8);
    cylinder(m,x,1.472+.032*i,.093,.083,.013,p.rim,8);
  }
  cylinder(m,0,.53,-.142,.119,.101,p.rim,8,.094);
  lathe(m,0,1.814,.165,.029,.087,p.iron,8);
  return sway([0,1.814,.238],.536,t=>{
    beam(t,[0,1.814,.238],[0,1.026,.238],.008,p.brass);
    globe(t,0,1.022,.238,.084,.085,.067,p.trim,8,4);
    star(t,0,1.033,.307,.041,p.fire);
  });
}

function pump(m,p){
  for(const s of [-1,1]){
    for(const h of [.503,.574,.645])box(m,s*.274,h,.214,.16,.017,.036,p.brass);
    lathe(m,s*.274,1.1,.214,.031,.057,p.rim,8);
  }
  ring(m,0,1.703,.224,.29,.032,.029,p.rim,20);
  lathe(m,0,1.703,.214,.034,.048,p.brass,10);
  return sway([0,1.703,.257],.892,t=>{
    beam(t,[0,1.703,.268],[0,1.899,.268],.013,p.rose);
    lathe(t,0,1.703,.261,.033,.038,p.ink,8);
  });
}

function basket(m,p){
  for(let i=0;i<6;i++)cylinder(m,0,.387+i*.078,0,.404+i*.02,.021,i%2?p.rim:p.brass,10);
  for(const s of [-1,1]){
    beam(m,[.146*s,1.19,.073*s],[.166*s,1.354,.081*s],.013,p.brick);
    tri(m,[.166*s,1.354,.081*s],[.304*s,1.416,.132*s],[.283*s,1.332,.115*s],p.mint);
  }
  lathe(m,0,1.568,.019,.024,.064,p.brass,8);
  return sway([0,1.568,.066],.576,t=>{
    beam(t,[0,1.58,.077],[0,1.447,.086],.012,p.accent);
    tri(t,[0,1.462,.063],[-.174,1.476,.082],[-.091,1.521,.084],p.mint);
    tri(t,[0,1.462,.063],[-.091,1.431,.079],[-.174,1.476,.082],p.enamel);
    star(t,0,1.447,.074,.039,p.target);
  });
}

const spin=(pivot,make)=>({kind:'yaw',pivot,gain:2*Math.PI,make});
const swivel=(pivot,make)=>({kind:'roll',pivot,gain:2*Math.PI,make});
const sway=(pivot,gain,make)=>({kind:'swing',pivot,gain,make});
const lift=(pivot,gain,make)=>({kind:'rise',pivot,gain,make});
const slide=(pivot,gain,make)=>({kind:'slide',pivot,gain,make});
export const craftDetails={
  clock,lens,seed,folio,loom,vault,urn,orrery,radio,stove,drafting,rack,aquarium,chimes,pump,basket
};
