import { addQuad,addTriangle } from './kartMeshPrimitives.js';
import { project } from './kartTopography.js';
import { colorRgba } from './kart3DMath.js';

const tau=2*Math.PI;
const sides=[-1,1];

// The local face runs from one upright to the next. All strokes have
// a physical width, so the two projections share outlines and apertures.
function carving(kind,n,p,emit){
  function tile(x,y,w,h,z,c){
    emit(c,z,[[x,y],[x+w,y],[x+w,y+h],[x,y+h]]);
  }
  function line(a,b,k,z,c){
    const u=b[0]-a[0],v=b[1]-a[1],s=k/Math.hypot(u,v);
    const edge=(q,d)=>[q[0]+v*s*d,q[1]-u*s*d];
    emit(c,z,[edge(a,1),edge(b,1),edge(b,-1),edge(a,-1)]);
  }
  function rim(x,y,r,z,c,w=.088,count=10){
    const at=(i,k)=>[x+Math.cos(i*tau/count)*k,y+Math.sin(i*tau/count)*k];
    for(let i=0;i<count;i++)emit(c,z,[at(i,r),at(i+1,r),at(i+1,r-w),at(i,r-w)]);
  }
  const warm=n%2?p.flame:p.light;
  tile(-.815,-.85,1.63,1.7,.0,p.stone);
  tile(-.752,-.787,1.504,1.574,.052,p.ink);
  for(const s of sides)tile(-.87,s*.88-.037,1.74,.073,.064,p.copper);
  switch(kind){
  case 'breakwater':
    rim(0,0,.689,.143,p.gold,.162);
    rim(0,0,.498,.164,p.glass,.071);
    for(let k=0;k<4;k++){
      const x=k*.168-.764,y=k*.214-.717;
      tile(x+.144,y,.551,.069,.17,k%2?p.glass:warm);
    }
    line([-.544,0],[.544,0],.033,.242,p.copper);
    line([0,-.478],[0,.478],.033,.251,p.copper);
    break;
  case 'vault':
    for(const s of sides){
      tile(s*.54-.091,-.701,.182,.91,.131,p.trim);
      tile(s*.54-.143,.104,.286,.161,.182,p.gold);
    }
    for(let i=0;i<6;i++){
      const pt=k=>[.544*Math.cos(k*tau/12),.144+.478*Math.sin(k*tau/12)];
      line(pt(i),pt(i+1),.101,.179,i%2?p.gold:p.masonry);
    }
    emit(warm,.201,[[0,.337],[.21,-.073],[0,-.508],[-.21,-.073]]);
    break;
  case 'brass':
    rim(0,.067,.623,.173,p.gold,.114);
    for(let i=0;i<8;i++){
      const pt=r=>[Math.cos(tau*i/8)*r,.067+Math.sin(tau*i/8)*r];
      line(pt(.443),pt(.621),.03,.187,p.trim);
    }
    line([0,.067],[.372*Math.cos(n*1.78),.067+.372*Math.sin(n*1.78)],.047,.236,warm);
    tile(-.446,-.701,.892,.101,.239,p.copper);
    break;
  case 'roots':
    tile(-.039,-.821,.078,1.291,.115,p.copper);
    for(let j=0;j<3;j++)for(const s of sides){
      const h=-.639+j*.399;
      emit(j===2?p.tip:p.leaf,.162,[[0,h],[.486*s,h+.116],[.631*s,h+.526],[.201*s,h+.392]]);
      line([0,h+.031],[s*.549,h+.441],.022,.215,p.foliage);
    }
    tile(-.122,.45,.244,.191,.221,warm);
    break;
  case 'metro':
    for(let i=0;i<3;i++)for(const s of sides){
      const x=(i-1)*.434;
      line([x-.131,s*.515],[x+.184,0],.089,.179,i===n%3?warm:p.trim);
    }
    break;
  case 'glass':
    for(let i=0;i<3;i++){
      const x=.376*Math.sin(n*3.23+i*2.1),y=i*.459-.454;
      rim(x,y,.203+.047*(i%2),.15,p.glass,.061,7);
      tile(x-.071,y+.063,.116,.089,.215,i%2?warm:p.silk);
    }
    break;
  default:{
    const ice=kind==='ice',hot=kind==='basalt';
    for(let i=0;i<3;i++){
      const x=(i-1)*.474,h=.271+.125*((i+n)%4);
      const c=ice?p.glass:hot?p.flame:p.light;
      emit(c,.127,[[x,h],[x+.188,0],[x,-h]]);
      emit(i%2?p.silk:p.gold,.129,[[x,h],[x-.188,0],[x,-h]]);
    }
  }
  }
}

export function vaultPanels(m,site,terrain,p){
  const n=Math.max(4,Math.ceil(site.span/23));
  for(let i=0;i<n;i++)for(const s of sides){
    const at=(t,d)=>project(site,site.span*((i+t)/n-.5),s*(site.margin-d));
    const a=terrain(...at(0,0)),b=terrain(...at(1,0));
    const point=([x,y],z)=>{
      const t=.5+x*.481;
      const [u,v]=at(t,2.1+z*2.77);
      return [u,a+t*(b-a)+25.41+y*12.296,v];
    };
    carving(site.kind,i,p,(color,z,shape)=>{
      const points=shape.map(a=>point(a,z));
      if(s>0)points.reverse();
      if(points.length===3)addTriangle(m,...points,color);
      else addQuad(m,...points,color);
    });
  }
}

export function retroPanels(ctx,stamp,p,canvasPaint){
  const {span,rib,previous}=stamp;
  if(!span.tunnel||!previous||!rib||rib.p.w<7)return;
  for(const s of sides){
    const pt=(r,y)=>{
      const q=r.p;
      return [q.x+s*q.w*1.111,q.y-q.w*.0145*(25.41+12.296*y)];
    };
    const screen=([x,y])=>{
      const a=pt(previous,y),b=pt(rib,y),t=.5+.481*x;
      return [a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1])];
    };
    carving(span.site.kind,Math.min(previous.i,rib.i),p,(c,z,path)=>{
      if(!canvasPaint.has(c)){
        const rgb=colorRgba(c).slice(0,3).map(u=>Math.round(u*255));
        canvasPaint.set(c,'rgb('+rgb.join(',')+')');
      }
      ctx.fillStyle=canvasPaint.get(c);
      ctx.beginPath();
      for(const q of path)ctx.lineTo(...screen(q));
      ctx.closePath();
      ctx.fill();
    });
  }
}
