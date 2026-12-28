// The ground under a track is a rectilinear grid with a fixed diagonal.
// The embankment function is sampled only at the vertices. Elsewhere the
// visible surface is a pair of planes, including the two wide outer strips.
const xs=[-2800,-900,...Array.from({length:49},(_,i)=>i*25-120),1700,3700];
const zs=[-2900,-850,...Array.from({length:33},(_,i)=>i*25-130),1350,3400];

function interval(axis,q){
  let a=0,b=axis.length-1;
  while(b-a>1){
    const c=(a+b)>>1;
    if(q<axis[c])b=c;
    else a=c;
  }
  return a;
}

export function groundGrid(terrain){
  const bed=terrain.bed||((x,z)=>terrain(x,z)-.7);
  const rows=zs.map(z=>xs.map(x=>[x,Math.fround(bed(x,z)),z]));
  function height(x,z){
    const i=interval(xs,x),j=interval(zs,z);
    const u=(x-xs[i])/(xs[i+1]-xs[i]),v=(z-zs[j])/(zs[j+1]-zs[j]);
    const a=rows[j],b=rows[j+1];
    if(u<=v)return a[i][1]*(1-v)+b[i][1]*(v-u)+b[i+1][1]*u;
    return a[i][1]*(1-u)+b[i+1][1]*v+a[i+1][1]*(u-v);
  }
  // Minimum under a straight edge of a structure. Cut it at every cell
  // boundary and at the one possible diagonal inside each interval. Since
  // the ground is affine on either side, an extremum is at a cut.
  function lowest(x,z,a,b){
    const cuts=[0,1],dx=a-x,dz=b-z;
    function split(axis,p,q){
      if(p===q)return;
      const lo=interval(axis,Math.min(p,q)),hi=interval(axis,Math.max(p,q));
      for(let i=lo+1;i<=hi;i++)cuts.push((axis[i]-p)/(q-p));
    }
    split(xs,x,a);
    split(zs,z,b);
    cuts.sort((p,q)=>p-q);
    const value=t=>height(x+dx*t,z+dz*t);
    let low=value(0);
    for(let k=1;k<cuts.length;k++){
      const lo=cuts[k-1],hi=cuts[k],mid=(lo+hi)*.5;
      const i=interval(xs,x+dx*mid),j=interval(zs,z+dz*mid);
      const w=xs[i+1]-xs[i],d=zs[j+1]-zs[j];
      const slope=dx/w-dz/d;
      const t=((z-zs[j])/d-(x-xs[i])/w)/slope;
      if(t>lo&&t<hi)low=Math.min(low,value(t));
      low=Math.min(low,value(hi));
    }
    return low;
  }
  return {xs,zs,rows,height,lowest};
}
