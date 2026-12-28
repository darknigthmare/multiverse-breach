// Contiguous ranges keep the order of the static vertex buffer, including
// translucent contacts. The light, the sea mirror and the eye each have a
// separate clip volume. A hidden building can still cast a visible shadow.
const span=96*3;
const pad=.037;

export function kartChunks({positions,colors},{start,count}){
  const n=Math.ceil(count/span);
  const bounds=new Float32Array(6*n);
  for(let i=0;i<n;i++){
    const a=start+i*span,b=Math.min(a+span,start+count);
    let x=Infinity,y=Infinity,z=Infinity,u=-Infinity,v=-Infinity,w=-Infinity;
    for(let j=a;j<b;j++){
      const d=j*3;
      // |wind| <= 2.5, maximum X and Z waves .86 and .7056.
      const k=2.15*Math.max(0,-1-colors[j*4+3]);
      const l=positions[d],h=positions[d+1],r=positions[d+2];
      x=Math.min(x,l-k);u=Math.max(u,l+k);
      y=Math.min(y,h);v=Math.max(v,h);
      z=Math.min(z,r-k);w=Math.max(w,r+k);
    }
    const p=i*6;
    bounds[p]=x-pad;bounds[p+1]=y-pad;bounds[p+2]=z-pad;
    bounds[p+3]=u+pad;bounds[p+4]=v+pad;bounds[p+5]=w+pad;
  }
  return {start,count,n,bounds};
}

export function clipPlanes(){
  const data=new Float64Array(42);
  return {
    load(m,mirror=false){
      for(let j=0;j<6;j++){
        const s=j&1?-1:1,axis=j>>1,p=j*7;
        for(let k=0;k<4;k++){
          const a=m[k*4+3]+s*m[k*4+axis];
          const v=mirror&&k===1?-a:a;
          data[p+k]=v;
          if(k<3)data[p+4+k]=v>=0?k+3:k;
        }
      }
      return this;
    },
    sees(b,i){
      // Reject only if all eight corners are behind the same plane.
      // An edge can cross the viewport when neither endpoint is visible.
      for(let p=0;p<42;p+=7){
        if(b[i+data[p+4]]*data[p]+b[i+data[p+5]]*data[p+1]+b[i+data[p+6]]*data[p+2]+data[p+3]<0)return false;
      }
      return true;
    }
  };
}

export function selectChunks({bounds,n,start,count},clip,first,counts){
  let run=0,total=0,k=0;
  for(let j=0;j<=n;j++){
    if(j<n&&clip.sees(bounds,j*6)){
      if(run===0)first[k]=start+j*span;
      run+=Math.min(span,count-j*span);
    }else if(run>0){
      counts[k++]=run;total+=run;run=0;
    }
  }
  return {runs:k,vertices:total};
}

export function sceneryBatches(gl,scene){
  const multi=gl.getExtension?.('WEBGL_multi_draw');
  if(!multi?.multiDrawArraysWEBGL)return null;
  const buckets=new Map(),clip=clipPlanes();
  let n=0;
  // The shadow pass covers the last three opaque groups in order.
  const firstSolid=scene.layers.find(l=>l.material==='scenery');
  const shadow=firstSolid&&{start:firstSolid.start,count:scene.positions.length/3-firstSolid.start};
  for(const layer of shadow?[...scene.layers,shadow]:scene.layers){
    if(layer.count<2*span)continue;
    const block=kartChunks(scene,layer);
    buckets.set(layer,block);n=Math.max(n,block.n);
  }
  if(!n)return null;
  const first=new Int32Array(n),counts=new Int32Array(n);
  const current={runs:0,vertices:0};
  return {
    shadow,
    draw(layer,matrix,mirror){
      const bucket=buckets.get(layer);
      if(!bucket)return null;
      const {runs,vertices}=selectChunks(bucket,clip.load(matrix,mirror),first,counts);
      if(vertices===layer.count)return null;
      if(runs>1)multi.multiDrawArraysWEBGL(gl.TRIANGLES,first,0,counts,0,runs);
      else if(runs)gl.drawArrays(gl.TRIANGLES,first[0],counts[0]);
      current.runs=runs;current.vertices=vertices;
      return current;
    }
  };
}
