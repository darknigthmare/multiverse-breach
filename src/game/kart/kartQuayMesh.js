import { addTriangle as tri,addQuad as quad,addBox as box,addCylinder as drum,beam } from './kartMeshPrimitives.js';
import { material,surface,mixColor as mix } from '../watch/mesh.js';

// Cross sections in local metres. The long beams sit under the two walls
// of a bridge house. Shoulder cuts stay within the surveyed 5.60 m lot.
const sides=[-1,1];
const outline=[[-2.15,5.03],[2.15,5.03],[4.46,3.196],[4.46,-3.196],
  [2.15,-5.03],[-2.15,-5.03],[-4.46,-3.196],[-4.46,3.196]];
const corner=(i,k,y)=>[outline[i%8][0]*k,y,outline[i%8][1]*k];

// A flat slab hides most of a light quay. Leave a shadow joint under
// each coping stone, and break up the skyline on both sides of the dock.
function course(m,y,k,h,top,color,cornerColor=color){
  for(let i=0;i<8;i++){
    quad(m,corner(i,k,y),corner(i+1,k,y),corner(i+1,top,y+h),corner(i,top,y+h),i%2?cornerColor:color);
  }
}

function boards(m,t,sea){
  const half=z=>4.46-2.31*Math.max(0,Math.abs(z)-3.196)/(5.03-3.196);
  const wood=sea||t.timber;
  const edge=(z,s)=>[s*half(z)*.947,0,z*.947];
  const steps=wood?15:7;
  const rows=[-5.03,-4.41,-3.795,-3.196];
  for(let j=1;j<steps;j++)rows.push((2*j/steps-1)*3.196);
  rows.push(3.196,3.795,4.41,5.03);
  for(let i=1;i<rows.length;i++){
    const a=rows[i-1],z=rows[i],c=a+.035;
    const shade=t.cap[i%3];
    quad(m,edge(a,-1),edge(c,-1),edge(c,1),edge(a,1),t.groove);
    let lo=edge(c,-1),hi=edge(z,-1);
    // Stagger the short transverse joints instead of drawing a grid.
    for(const s of sides){
      const x=s*1.443+(i%3-1)*.421;
      quad(m,lo,hi,[x,0,hi[2]],[x,0,lo[2]],shade);
      lo=[x+.038,0,lo[2]];hi=[x+.038,0,hi[2]];
      quad(m,[x,0,lo[2]],[x,0,hi[2]],hi,lo,t.groove);
    }
    quad(m,lo,hi,edge(z,1),edge(c,1),shade);
  }
  for(let i=0;i<8;i++){
    quad(m,corner(i,1,.012),corner(i+1,1,.012),corner(i+1,.947,0),corner(i,.947,0),
      i%2?t.edging:t.coping);
    // Seal the small outer lip, even under the mirrored camera.
    quad(m,corner(i,1,-.067),corner(i+1,1,-.067),corner(i+1,1,.012),corner(i,1,.012),t.edging);
  }
}

function tide(m,t,y){
  // Timber frame and exposed diagonal braces. Wet pile boots sink
  // through the actual bottom of the clipped lot even on a steep bank.
  const posts=[[-3.32,2.875],[3.32,2.875],[-3.32,-2.875],[3.32,-2.875],[0,-3.925],[0,3.925]];
  for(const [x,z] of posts){
    drum(m,x,y,z,.393,-y-.183,t.mooring,6,.272);
    drum(m,x,-.612,z,.399,.224,t.coping,6);
    if(y< -1.16)drum(m,x,y-.01,z,.513,-y-.92,t.damp,6,.451);
  }
  if(y< -1.04){
    const base=Math.max(y+.14,-2.83);
    for(const s of sides)for(const d of sides){
      beam(m,[s*3.32,base,d*2.875],[s*1.55,-.27,d*3.38],.096,t.coping);
    }
  }
  for(const d of sides){
    box(m,d*3.32,-.384,0,.365,.238,6.52,t.groove);
    box(m,0,-.362,d*2.875,8.48,.21,.33,t.mooring);
  }
  course(m,-.244,.97,.178,1,t.mooring,t.frame);
  for(let i=0;i<8;i++)tri(m,[0,-.244,0],corner(i+1,.97,-.244),corner(i,.97,-.244),t.damp);
}

function splice(m,a,b){
  const at=t=>[a[0]+(b[0]-a[0])*t,.717-t*(1-t)*.856,a[1]+(b[1]-a[1])*t];
  const normal=[a[1]-b[1],b[0]-a[0]],length=Math.hypot(...normal);
  for(let i=0;i<4;i++){
    const p=at(i/4),q=at((i+1)/4);
    quad(m,p,q,[q[0],q[1]-.079,q[2]],[p[0],p[1]-.079,p[2]],'#6b4531');
    const shift=a=>[a[0]+normal[0]*.072/length,a[1],a[2]+normal[1]*.072/length];
    quad(m,p,q,shift(q),shift(p),'#eac88a');
  }
}

function tackle(m,t,p){
  for(const side of sides){
    const end=[side*4.137,-2.996],middle=[side*4.137,.034];
    const head=[side*4.137,2.993],front=[side*2.002,4.674];
    for(const [x,z] of [end,middle,head,front]){
      box(m,x,-.123,z,.271,.914,.271,t.mooring);
      box(m,x,.57,z,.312,.126,.312,t.coping);
      box(m,x,.78,z,.311,.117,.311,t.edging);
    }
    splice(m,end,middle);
    splice(m,middle,head);
    splice(m,head,front);
    box(m,front[0],.89,front[1],.204,.285,.203,p.fire);
    box(m,front[0],1.175,front[1],.332,.079,.337,t.groove);
    // Port ladder and starboard life ring hang on opposite rails.
    if(side<0){
      for(const x of [-1.25,-.64]){
        box(m,x,-.956,5.08,.076,1.411,.089,t.edging);
        beam(m,[x,.455,5.08],[x,.023,4.817],.049,t.coping);
      }
      for(let j=0;j<4;j++)box(m,-.937,-.856+.326*j,5.073,.612,.082,.084,t.coping);
    }else{
      const knot=[side*3.21,.43,3.978];
      const rim=(i,r)=>{
        const a=i*Math.PI/8,x=r*Math.cos(a);
        return [knot[0]+.799*x,knot[1]+r*Math.sin(a),knot[2]-.601*x];
      };
      for(let i=0;i<16;i++)quad(m,rim(i+1,.317),rim(i,.317),rim(i,.573),rim(i+1,.573),
        i%4===0?'#fff5cf':'#f26838');
      beam(m,rim(4,.572),[front[0],.76,front[1]],.026,t.coping);
    }
  }
}

// Masonry is wider at the foot. The central steps never protrude
// through the reserved radius. Their risers meet the wall below grade.
function terrace(m,t,p,y){
  const n=Math.max(1,Math.ceil((-y-.202)/.481));
  const top=i=>y+(-.202-y)*i/n;
  const width=i=>.992-i/n*.056;
  for(let i=0;i<n;i++){
    const a=top(i),h=top(i+1)-a;
    course(m,a,width(i),h-.042,width(i+1),t.courses[i%3],t.courses[(i+2)%3]);
    course(m,a+h-.042,width(i+1),.042,width(i+1),t.groove);
    for(const k of [0,2,4,6]){
      const l=corner(k,1,0),r=corner(k+1,1,0);
      const at=(d,j)=>[(l[0]+(r[0]-l[0])*d)*(width(i+j)+.0016),top(i+j),(l[2]+(r[2]-l[2])*d)*(width(i+j)+.0016)];
      for(let j=0;j<3;j++){
        const d=(j+(i%2?.28:.768))/3;
        quad(m,at(d,0),at(d+.008,0),at(d+.008,1),at(d,1),t.groove);
      }
    }
  }
  course(m,-.202,.932,.135,1,t.frame,t.edging);
  for(const a of sides){
    // End returns and rain outlets cast shadows on the retaining wall.
    box(m,2.079*a,y,4.693,.233,-y-.023,.298,t.frame);
    box(m,2.079*a,-.219,4.748,.277,.206,.309,t.edging);
    // Hooded footlights at either side of the three stone steps.
    box(m,1.655*a,-.057,4.642,.317,.598,.365,t.groove);
    box(m,1.655*a,.537,4.642,.382,.089,.399,t.edging);
    box(m,1.655*a,.626,4.642,.225,.284,.248,p.fire);
    box(m,1.655*a,.904,4.642,.417,.093,.418,t.frame);
  }
  for(let k=0;k<3;k++){
    const base=Math.min(y,-.504);
    box(m,0,base,5.206-.165*k,2.671-.198*k,-.337+.16*k-base,.219,t.courses[k]);
    box(m,0,-.361+.16*k,5.275-.165*k,2.677-.198*k,.035,.092,t.coping);
  }
}

function verge(m,t,plan,sector){
  // Raised beds have several bent blades per crown. Alternate their
  // lit facets so the planting reads in a rear-facing photo too.
  const sprig=(x,z,i)=>{
    const at=(a,k,h)=>[x+k*Math.sin(a),.348+h,z+k*Math.cos(a)];
    for(let j=0;j<7;j++){
      const a=i*13.114+j*2.39,h=.398+.088*((sector+i*7+j)%5);
      const stem=[x,.319,z],tip=at(a,.27+j%3*.081,h);
      const k=at(a-.681,.218,h*.72),u=at(a+.681,.218,h*.72);
      tri(m,stem,k,tip,plan.leaf);tri(m,tip,u,stem,j%2?t.leaf:plan.tip);
    }
    if(i===2||i===5)drum(m,x,.837,z,.144,.244,plan.tip,5,.029);
  };
  for(const s of sides){
    box(m,s*3.976,0,0,.68,.326,3.52,t.courses[1]);
    box(m,s*3.976,.312,0,.734,.078,3.62,t.frame);
    box(m,s*3.976,.385,0,.585,.023,3.455,t.damp);
    for(let j=0;j<6;j++)sprig(s*(4+.094*Math.sin(j)),-1.415+.564*j,j);
  }
}

function kerb(m,t,p,sector,open){
  for(const s of sides){
    for(const j of [0,1,2]){
      const x=4.201*s,z=(j-1)*2.824,y=j===2?.904:.637;
      box(m,x,0,z,.362,y,.365,t.frame);
      box(m,x,y-.11,z,.429,.106,.428,t.coping);
      box(m,x,y,z,.286,.127,.298,open?p.blue:p.fire);
    }
    for(let i=0;i<2;i++)box(m,s*4.186,.418-.25*i,0,.085,.097,5.726,i?t.frame:t.edging);
    for(let i=0;i<6;i++)box(m,s*4.181,.056,(i-2.5)*.903,.114,.407,.088,
      i===sector%6?(open?p.fire:p.blue):t.coping);
  }
}

// The palette and construction of the edge belong to the terrain,
// independently of the shop on top of it. One course can have a stone
// arcade in the pines or a terraced orchard in an industrial district.
function quarry(p,plan){
  const {frame,theme,coastal}=plan;
  const timber=theme==='forest'||theme==='voxel';
  const base=theme==='snow'?'#d9f6fc':coastal?'#b57c48':timber?'#907053':p.tile;
  const wood=c=>material(c,surface.planks);
  const wall=c=>material(c,surface.wall);
  const cut=coastal||timber?wood:wall;
  return {timber,frame:wall(frame),mooring:wood(mix(frame,p.deep,.41)),groove:wall(mix(p.ink,'#080e1a',.42)),
    edging:p.brass,coping:cut(mix(frame,p.trim,.39)),leaf:mix(plan.leaf,plan.tip,.39),
    damp:wall(mix(p.stone,coastal?'#0c504b':p.ink,.34)),
    cap:[.31,.19,.249].map(k=>cut(mix(base,p.ink,k))),
    courses:[.22,.33,.29].map(k=>wall(mix(p.base,frame,k)))};
}

export function quayLevel(floor,plan){
  return plan.coastal?Math.max(floor.high+4.82,5.48):floor.high+3.72;
}

export function quayApron(m,block,paint,plan,bed){
  const t=quarry(paint,plan);
  boards(m,t,plan.coastal);
  if(plan.coastal){
    tide(m,t,bed);
    tackle(m,t,paint);
  }else{
    terrace(m,t,paint,bed);
    if(['forest','voxel','snow','desert','castle','ruins'].includes(plan.theme))verge(m,t,plan,block.sector);
    else kerb(m,t,paint,block.sector,block.outbound);
  }
}
