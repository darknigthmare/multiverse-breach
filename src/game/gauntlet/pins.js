// The workshop seal identifies the coat. A second pin records the
// operator's home world, so a visiting dye never erases their origin.
// Local drawings use millimetre details on a tilted brass shoe.
const tau=Math.PI*2;
export const pinPivot=[8.38,4.87,5.51];

export function pinTools(pin) {
  const pos=(u,v,d)=>[
    pinPivot[0]+u*.923+v*.241-d*.3,
    pinPivot[1]+v*.78+d*.626,
    pinPivot[2]+u*.384-v*.578+d*.72
  ];
  function line(x,y,a,b,r=.17,t='brass',d=0,end=r) {
    pin.rod(pos(x,y,d),pos(a,b,d),r,t,6,end);
  }
  function round(x,y,r,t='mid',d=0,h=.62,n=12){
    pin.rod(pos(x,y,d-h),pos(x,y,d),r,t,n);
  }
  function stone(x,y,r,t='fire',d=.41){
    pin.bead(...pos(x,y,d),r,t);
  }
  function facet(points,t='mid',d=0,h=.53,edge='brass'){
    const [a,b,c]=points;
    const turn=(b[0]-a[0])*(c[1]-a[1])-(c[0]-a[0])*(b[1]-a[1]);
    const path=turn>0?points:points.slice().reverse();
    const cx=path.reduce((s,p)=>s+p[0],0)/path.length;
    const cy=path.reduce((s,p)=>s+p[1],0)/path.length;
    const rim=(depth,s)=>path.map(([x,y])=>pos(cx+(x-cx)*s,cy+(y-cy)*s,depth));
    pin.loft([rim(d-h,.9),rim(d-h*.74,1),rim(d-h*.23,1),rim(d,.87)],t,edge,t);
  }
  const block=(x,y,w,h,t,d=0,depth=.55,edge='brass')=>facet([
    [x-w/2,y-h/2],[x+w/2,y-h/2],[x+w/2,y+h/2],[x-w/2,y+h/2]
  ],t,d,depth,edge);
  const jewel=(x,y,w,h,t,d=.16)=>facet([[x,y+h],[x-w,y],[x,y-h],[x+w,y]],t,d);
  function arc(x,y,rx,ry,angle,from,to,n,r,t,d=0) {
    const ca=Math.cos(angle),sa=Math.sin(angle);
    const pt=k=>{
      const a=from+k*(to-from)/n;
      const u=Math.cos(a)*rx,v=Math.sin(a)*ry;
      return [x+ca*u-sa*v,y+sa*u+ca*v];
    };
    for(let i=0;i<n;i++)line(...pt(i),...pt(i+1),r,t,d);
  }
  const loop=(x,y,r,t='brass',d=0,thick=.23)=>arc(x,y,r,r,0,0,tau,12,thick,t,d);
  return {line,round,stone,facet,block,jewel,arc,loop};
}

export function clipPin(part,arm) {
  const pivot=pinPivot.slice();
  arm.rod([3.44,1.66,4.12],[8.46,2.77,3.8],1.03,'deep',7,.94);
  arm.rod([3.95,1.18,7.81],[8.33,2.93,6.17],.79,'brass',7,.64);
  arm.rod([8.46,2.77,3.8],pivot,.72,'coal',8,.55);
  arm.rod([8.33,2.93,6.17],pivot,.61,'mid',8,.51);
  const pin=part('insignia','insignia',pivot,arm);
  const kit=pinTools(pin);
  kit.round(0,0,1.39,'coal',-.49,.75,8);
  kit.round(0,0,1.16,'brass',-.34,.28,8);
  return kit;
}
