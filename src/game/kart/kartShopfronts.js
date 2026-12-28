import {
  addBox as box,addTaperedBlock as taper,addTriangle as tri,
  addQuad as quad,addCylinder as drum,beam
} from './kartMeshPrimitives.js';
import { material,surface,mixColor as mix } from '../watch/mesh.js';

const sides=[-1,1];
const tau=2*Math.PI;
const wood=c=>material(c,surface.planks);

function bunting(m,a,b,swag,p,n){
  const pt=t=>[a[0]+t*(b[0]-a[0]),a[1]+(b[1]-a[1])*t-swag*t*(1-t)*4,a[2]+t*(b[2]-a[2])];
  for(let i=0;i<n;i++){
    const u=pt(i/n),v=pt((i+1)/n),w=pt((i+.5)/n);
    quad(m,u,[u[0],u[1]+.057,u[2]],[v[0],v[1]+.057,v[2]],v,p.ink);
    tri(m,pt((i+.084)/n),[w[0],w[1]-(i%2?.422:.548),w[2]+.16],pt((i+.919)/n),[p.felt,p.trim,p.ribbon][i%3]);
  }
}

function hoop(m,x,y,z,r,w,color,parts=10,partial=1){
  const pt=(i,d)=>[x+d*Math.cos(i*tau*partial/parts),y+d*Math.sin(i*tau*partial/parts),z];
  for(let i=0;i<parts;i++)quad(m,pt(i,r),pt(i+1,r),pt(i+1,r-w),pt(i,r-w),color);
}

function dial(m,x,y,z,r,hand,p){
  const pt=i=>[x+Math.cos(i*tau/12)*r*.868,y+Math.sin(i*tau/12)*r*.868,z+.048];
  for(let i=0;i<12;i++){
    const c=pt(i),d=pt(i+1);
    tri(m,[x,y,z],c,d,i%3?p.stone:p.copper);
  }
  hoop(m,x,y,z+.077,r,.113,p.brass,12);
  for(const a of [hand,hand+4]){
    const b=pt(a);
    beam(m,[x,y,z+.148],[b[0],b[1],z+.148],.052,p.trim);
  }
  box(m,x,y-.102,z+.169,.161,.204,.132,p.fire);
}

function threshold(m,b,p,z){
  const wide=b.shell==='works',w=wide?1.884:1.291;
  const r=w*.5,h=wide?1.971:1.79;
  // Recess extends through the sloping island foot and low drums.
  const ledge=b.shell==='islet'||b.shell==='drum'?1.548:.578;
  box(m,0,0,z-ledge*.5,w+.37,h+.185,ledge,p.masonry);
  box(m,0,.065,z+.014,w,h,.112,p.ink);
  for(const s of sides){
    const x=(r+.056)*s;
    box(m,x,.014,z+.073,.125,h+.195,.186,p.wood);
    box(m,x,0,z+.073,.194,.296,.232,p.trim);
    box(m,r*.484*s,.091,z+.086,r*.886,h-.153,.077,wide?p.trim:p.wood);
    box(m,r*.484*s,.926,z+.131,r*.672,h-1.159,.022,p.window);
    box(m,r*.484*s,1.271,z+.153,r*.723,.073,.047,p.copper);
    box(m,s*.118,.677,z+.164,.075,.191,.079,p.brass);
  }
  box(m,0,h+.075,z+.048,w+.436,.198,.328,p.base);
  box(m,0,0,z+.227,w+.457,.185,.516,p.brick);
  box(m,0,.164,z+.334,w+.474,.064,.364,p.trim);
  box(m,0,.228,z+.28,w*.709,.018,.382,p.ribbon);
}

function awning(m,p,z,y,w,bands,sail=false){
  const knot=(i,t)=>[(i/bands-.5)*w,y-.446*t+.131*Math.sin(t*Math.PI),z-.188+.948*t];
  for(let j=0;j<bands;j++){
    const c=j%2?p.trim:p.felt;
    const a=knot(j,1),b=knot(j+1,1);
    for(let i=0;i<2;i++){
      const lo=i*.5,hi=lo+.5;
      quad(m,knot(j,lo),knot(j,hi),knot(j+1,hi),knot(j+1,lo),c);
    }
    const l=[a[0],a[1]-.186,a[2]],r=[b[0],b[1]-.186,b[2]];
    quad(m,a,l,r,b,c);
    if(sail)tri(m,l,[(l[0]+r[0])*.5,l[1]-.154,l[2]+.032],r,c);
  }
  for(const s of sides)beam(m,[s*w*.458,y-.981,z-.092],[s*w*.458,y-.481,z+.751],.046,p.brass);
  box(m,0,y-.074,z-.151,w+.131,.162,.384,p.wood);
}

function arches(m,b,p,z){
  const n=b.kind==='a'?5:3,r=n===5?.518:.85;
  for(let i=0;i<=n;i++){
    const x=(i-n*.5)*r*2;
    const broken=b.kind==='r'&&(i===1||i===n);
    const h=broken?.846+b.level*.173:2.182;
    box(m,x,0,z+.451,.213,h,.316,p.masonry);
    box(m,x,0,z+.451,.362,.281,.393,p.trim);
    box(m,x,h-.1,z+.451,.329,.218,.432,p.brass);
    if(i<n&&b.kind!=='r')hoop(m,x+r,h,z+.574,r+.107,.182,p.trim,6,.5);
  }
  if(b.kind!=='r'){
    const y=2.216+r;
    box(m,0,y,z+.295,r*n*2+.414,.183,1.009,p.base);
    box(m,0,y+.151,z+.747,r*n*2+.489,.114,.195,p.copper);
    if(b.kind==='d')dial(m,0,y-.366,z+.931,.533,b.sector,p);
    if(b.kind==='k')for(let j=0;j<9;j++){
      const x=(j-4)*.279;
      taper(m,x,y-.838,z+.332,.071,.867,.069,2,p.ink);
    }
    if(b.kind==='m'){
      for(const s of sides)beam(m,[s*2.913,y+.12,z+.826],[0,y+1.231,z+.826],.087,p.brass);
      dial(m,0,y+.532,z+.883,.408,b.sector+2,p);
    }
  }else{
    for(let i=0;i<3;i++)taper(m,-2.889+.628*i,.015,z+.673,.644,.393,.462,.59,p.masonry);
  }
}

function bundle(m,p,x,z,k){
  const size=.628+.083*k;
  box(m,x,0,z,size,size,size,p.wood);
  box(m,x,.067,z+size*.5,size-.108,size-.154,.031,p.copper);
  for(const s of sides){
    const u=x+s*(size*.5-.071);
    beam(m,[u,.089,z+size*.5+.036],[2*x-u,size-.087,z+size*.5+.036],.036,p.wood);
  }
  box(m,x,.033,z,size+.037,.072,size+.036,p.ink);
  box(m,x,size-.084,z,size+.037,.073,size+.036,p.brass);
}

function landing(m,b,p){
  const bridge=b.kind==='b',r=bridge?2.871:2.292,z=bridge?2.011:2.407,h=b.height;
  const left=[-r,h-.341,z+.398],right=[r,h-.341,z+.398];
  bunting(m,left,right,h*.126,p,bridge?12:9);
  // A lit gangway spans the gap through the two shafts. The board
  // count, hanging colours and cargo swap with the address.
  for(let i=0;i<9;i++){
    box(m,0,0,(i-4)*.442,(r-.82)*2,.178,.416,i%3?p.wood:p.copper);
  }
  for(const s of sides){
    const x=(r-.764)*s;
    box(m,x,.164,.081,.099,.928,.128,p.ink);
    box(m,x,.883,.012,.137,.111,4.041,p.copper);
    box(m,x,0,1.949,.195,1.219,.228,p.wood);
    box(m,x,1.218,1.949,.215,.312,.228,p.fire);
    box(m,x,1.53,1.949,.253,.086,.293,p.masonry);
    box(m,x,0,-1.944,.212,1.113,.217,p.wood);
    // Iron bands around the two tapered columns.
    for(const f of [.094,.465,.839]){
      const k=1-.182*f;
      box(m,s*r,(h-.884)*f,0,1.457*k,.119,2*z*k+.132,f===.465?p.brass:p.wood);
    }
    if(!bridge){
      bundle(m,p,s*2.813,3.012,1);
      drum(m,s*1.854,0,3.283,.355,.718,p.wood,7,.35);
      drum(m,s*1.854,.563,3.283,.386,.088,p.brass,7);
    }else{
      taper(m,s*2.856,0,2.978,.971,.436,.833,.76,p.masonry);
      drum(m,s*2.856,.424,2.978,.236,.818,p.brass,6,.178);
      drum(m,s*2.856,1.217,2.978,.284,.571,p.fire,6,.32);
      drum(m,s*2.856,1.786,2.978,.412,.311,p.base,6,.038);
    }
  }
}

function houses(m,b,p,z){
  const clock=b.kind==='t';
  for(const side of sides){
    const x=2.302*side,u=z-.588;
    box(m,x,0,u+.027,1.977,.72,.593,p.wood);
    box(m,x,.716,u+.073,2.036,.121,.589,p.trim);
    for(let i=0;i<5;i++){
      const a=x+(i-2)*.393;
      if(clock)box(m,a,.838,u+.121,.075,.292+i*.147,.115,p.brass);
      else if(b.kind==='h')drum(m,a,.791,u+.124,.224,.299,i%3?p.leaf:p.felt,5,.076);
      else box(m,a,.826,u+.133,.173,.307+.132*((i+b.sector)%4),.192,i%2?p.fire:p.blue);
    }
    if(b.kind==='h'){
      for(const s of sides)beam(m,[x,1.296,u+.096],[x+s*.94,2.446,u+.096],.074,p.wood);
      box(m,x,2.375,u+.077,2.282,.18,.18,p.copper);
    }else if(!clock){
      box(m,x+side*.684,.688,u+.221,.34,2.791,.327,p.ink);
      for(let j=0;j<4;j++)box(m,x+side*.684,.976+j*.643,u+.46,.26,.423,.157,j%2?p.fire:p.blue);
    }else dial(m,x,2.569,u+.138,.731,b.sector+side,p);
  }
  awning(m,p,z,2.693,2.26,clock?3:7,b.kind==='h');
}

function workshop(m,b,p,z){
  const {kind}=b;
  if(kind==='x'){
    beam(m,[0,3.732,z-.421],[0,3.732,z+1.307],.102,p.copper);
    beam(m,[0,2.89,z-.097],[0,3.725,z+.892],.059,p.brass);
    box(m,0,2.439,z+1.212,.049,1.302,.069,p.ink);
    hoop(m,0,2.234,z+1.212,.232,.078,p.trim,8,.886);
  }
  for(const s of sides){
    const x=2.462*s;
    if(kind==='s'){
      box(m,x,.032,z+.662,.318,3.239,.278,p.ink);
      for(let j=0;j<3;j++){
        const y=.756+j*.942;
        box(m,x,y-.355,z+.644,.68,.74,.591,p.masonry);
        hoop(m,x,y,z+.975,.299,.212,[p.fire,p.blue,p.trim][j],8);
      }
    }else if(kind==='c'||kind==='p'){
      const h=kind==='c'?2.17:(s>0?3.206:1.923);
      drum(m,x,0,z+.593,.256,h,p.copper,7);
      box(m,x,h-.238,z+.258,.391,.418,.721,p.brass);
      for(let j=0;j<4;j++)drum(m,x,h*j/4,z+.593,.312,.102,j===2?(kind==='c'?p.fire:p.blue):p.ink,7);
      if(kind==='p')dial(m,x,1.712,z+.914,.407,b.sector,p);
      else box(m,x,.244,z+.86,.098,1.433,.061,p.fire);
    }else{
      bundle(m,p,x,z+.889,1);
      if(kind==='f'){
        box(m,x,.741,z+.609,.651,1.512,.23,p.masonry);
        for(let i=0;i<4;i++)box(m,x,1.073+.285*i,z+.752,.585,.093,.092,p.window);
      }
    }
  }
  if(kind!=='x')awning(m,p,z,kind==='s'?3.107:2.709,kind==='s'?4.596:3.47,kind==='s'?13:5);
}

function overgrowth(m,b,p){
  const k=b.kind,h=b.height,frozen=k==='i',grove='egy'.includes(k);
  const a=frozen?'#79caaa':k==='v'?p.ribbon:k==='u'?p.ink:p.leaf;
  const u=frozen?'#c2faff':k==='v'?p.blue:k==='u'?p.stone:p.tip;
  for(const s of sides){
    const x=2.061*s;
    if(grove){
      const t=k==='e'?.64:k==='y'?1.176:.946;
      // Three terraces following the taper of the original buttress.
      for(let j=0;j<3;j++){
        const y=.65+h*(.264*j),z=2.97-j*.178;
        taper(m,x,y-.299,z,.896,.393,.582,1.304,p.copper);
        for(let l=0;l<5;l++){
          const v=x+Math.sin(l*2.514)*.441;
          const tip=[v+s*.27*Math.cos(l*1.637),y+t*(.587+.299*Math.sin(l)),z+.318*Math.cos(l)];
          tri(m,[x-.444,y,z],tip,[x+.444,y,z+.278],l%2?a:u);
          tri(m,[x,y,z-.296],tip,[x,y,z+.339],l%3?u:p.leaf);
        }
        if(k==='g'||k==='y'){
          const y2=y-.685-(k==='g'?.73:0);
          tri(m,[x-.243,y+.168,z+.314],[x+.138,y2,z+.57],[x+.273,y+.164,z+.335],a);
        }
      }
      if(k==='e')for(let j=0;j<3;j++){
        drum(m,s*2.697,j*.493,3.319,.621-.117*j,1.147,j===2?u:a,5,.027);
      }
    }else if(k==='z'){
      for(let j=0;j<4;j++)taper(m,s*(2.473-.184*j),.511*j,3.032-.146*j,1.542,.516,1.133,.838,j%2?p.copper:p.trim);
    }else{
      const n=k==='v'?(s>0?4:3):3;
      for(let i=0;i<n;i++){
        const r=.454+.137*(i%2),x=s*(1.337+i*.547),z=3.149-i*.082;
        const y=.522+.449*((i*7+b.sector)%4);
        drum(m,x,0,z,r,y,i%2?a:u,5,r*.84);
        drum(m,x,y,z,r*.84,k==='u'?.677:1.034,i%2?u:a,5,.012);
      }
      if(k==='u')for(let i=0;i<3;i++){
        drum(m,s*(1.915+i*.309),h-1.136-i*.409,2.77-i*.245,.021,1.135+i*.41,p.masonry,5,.412);
      }
    }
  }
}

function turret(m,b,p){
  for(const s of sides){
    const x=s*2.325;
    if(b.kind==='l'){
      drum(m,x,0,3.449,.324,.316,p.ink,8,.273);
      drum(m,x,.283,3.449,.261,1.426,p.wood,8,.121);
      box(m,x,1.633,3.449,.384,.522,.384,p.fire);
      taper(m,x,2.146,3.449,.621,.486,.627,.17,p.ink);
      beam(m,[x,1.096,3.449],[s*1.072,.684,3.941],.055,p.brass);
    }else if(b.kind==='o'){
      drum(m,x,0,3.241,.271,1.847,p.copper,6,.193);
      hoop(m,x,2.259,3.241,.629,.176,p.brass,10);
      hoop(m,x,2.259,3.238,.484,.307,p.blue,8);
      box(m,x,2.187,3.253,.347,.217,.34,p.ink);
    }else{
      bundle(m,p,x,3.368,2);
      for(let j=0;j<3;j++){
        const r=x+(j-1)*.243;
        beam(m,[r,.702,3.313],[r+s*(j-1)*.213,1.539+j*.178,3.291],.054,p.copper);
        drum(m,r+s*(j-1)*.213,1.539+j*.178,3.291,.167,.416,p.trim,5,.038);
      }
    }
  }
  hoop(m,0,1.894,3.806,1.212,.233,p.copper,10,.5);
}

export function quarterDoors(m,b,paint,plan){
  const p={...paint,leaf:plan.leaf,tip:plan.tip,wood:wood(mix(paint.brick,paint.ink,.435)),
    masonry:material(mix(paint.base,paint.brick,.16),surface.wall),
    ribbon:mix(paint.mint,paint.sky,.198),felt:mix(paint.amber,paint.brick,.379),
    copper:material(mix(paint.amber,paint.brick,.218),surface.brass),
    window:mix(paint.sky,paint.trim,.246)};
  if(b.shell==='pier'){landing(m,b,p);return;}
  const front={row:.14,portico:-.307,works:-.176,eaves:-.546};
  const z=b.shell==='islet'?4.006:b.shell==='drum'?3.979:b.depth*.5+front[b.shell];
  threshold(m,b,p,z);
  switch(b.shell){
  case 'row':houses(m,b,p,z);break;
  case 'works':workshop(m,b,p,z);break;
  case 'islet':overgrowth(m,b,p);break;
  case 'drum':turret(m,b,p);break;
  case 'portico':arches(m,b,p,z);break;
  case 'eaves':
    awning(m,p,z,3.093,4.459,11,true);
    for(const s of sides){
      const x=s*2.024;
      beam(m,[x,2.668,z+.718],[x,1.731,z+.79],.048,p.ink);
      drum(m,x,1.511,z+.779,.242,.578,p.fire,8);
      for(const y of [1.476,2.062])drum(m,x,y,z+.779,.211,.085,p.copper,8);
    }
    break;
  }
}
