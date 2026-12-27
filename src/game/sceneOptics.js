// Device preferences are read once per frame, independently of the save.
// The four channels of the tile are tangent normal XY, local AO and height.
export const RELIEF=1, REFLECTION=2, AIR=4, BLOOM=8;
export function sceneEffects(root=globalThis.document?.documentElement){
  const mask=Number(root?.dataset?.gameEffects);
  return Number.isInteger(mask)&&mask>0&&mask<=15?mask:0;
}
const smooth=x=>x*x*(3-2*x);
const mix=(a,b,t)=>a+(b-a)*t;
const saturate=n=>Math.min(1,Math.max(0,n));
let material;
export function materialTile(){
  if(material)return material;
  const size=128, height=new Float32Array(size*size);
  let seed=812;
  for(let f=4;f<=128;f*=2){
    const values=Float32Array.from({length:f*f},()=>{
      seed=(Math.imul(seed,1664525)+1013904223)>>>0;
      return seed/4294967296;
    });
    const pixel=(x,y)=>values[(x%f)+(y%f)*f];
    for(let i=0;i<height.length;i++){
      const x=(i%size)*f/size,y=Math.floor(i/size)*f/size;
      const a=Math.floor(x),b=Math.floor(y),t=smooth(x-a);
      height[i]+=mix(mix(pixel(a,b),pixel(a+1,b),t),mix(pixel(a,b+1),pixel(a+1,b+1),t),smooth(y-b))*.45*(4/f)**.8;
    }
  }
  const tile=new Uint8Array(size*size*4);
  for(let i=0;i<height.length;i++){
    const sample=(dx,dy)=>height[((i+dx)&127)+(((i>>7)+dy)&127)*128];
    const nx=(sample(-1,0)-sample(1,0))*5,ny=(sample(0,-1)-sample(0,1))*5;
    const d=Math.hypot(nx,ny,1);
    let occ=0;
    for(const r of [2,6,14]){
      const average=(sample(-r,0)+sample(r,0)+sample(0,-r)+sample(0,r))*.25;
      occ+=Math.max(0,average-height[i]);
    }
    tile.set([127.5+127.5*nx/d,127.5+127.5*ny/d,255*saturate(1-occ*2.7),255*saturate(height[i])],i*4);
  }
  return material={size,tile};
}

// Floor visibility near the foot of the current solids, rebuilt with the
// arena. Broken cover disappears from this map on the same frame.
export function contactMap(arena,boxes,size=128){
  const data=new Uint8Array(size*size).fill(255);
  const sx=size/(arena.maxX-arena.minX),sy=size/(arena.maxY-arena.minY);
  for(const b of boxes){
    const radius=Math.min(1.05,b.height*.65);
    if(!(radius>0))continue;
    const u=b.x-arena.minX,v=b.y-arena.minY;
    for(let j=Math.max(0,Math.floor((v-radius)*sy));j<Math.min(size,(v+b.h+radius)*sy);j++){
      for(let i=Math.max(0,Math.floor((u-radius)*sx));i<Math.min(size,(u+b.w+radius)*sx);i++){
        const dx=Math.max(0,Math.abs((i+.5)/sx-u-b.w*.5)-b.w*.5);
        const dy=Math.max(0,Math.abs((j+.5)/sy-v-b.h*.5)-b.h*.5);
        const d=Math.hypot(dx,dy)/radius;
        data[i+j*size]=Math.min(data[i+j*size],255-146*(1-saturate(d))**2);
      }
    }
  }
  return data;
}

export function detailTexture(gl){
  const {size,tile}=materialTile();
  const id=gl.createTexture();
  if(!id)throw Error('Material texture');
  gl.bindTexture(gl.TEXTURE_2D,id);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,size,size,0,gl.RGBA,gl.UNSIGNED_BYTE,tile);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
  gl.generateMipmap(gl.TEXTURE_2D);
  return id;
}
export function effectUniforms(gl,uniforms,mask,seconds){
  gl.uniform4f(uniforms.uEffects,mask&RELIEF,Number(!!(mask&REFLECTION)),Number(!!(mask&AIR)),Number(!!(mask&BLOOM)));
  gl.uniform1f(uniforms.uClock,seconds%2048);
}

export const OPTICS = `
uniform vec4 uEffects;
uniform float uClock;
uniform sampler2D uDetail;
float fresnel(vec3 n,vec3 v){
  return .045+.955*pow(clamp(1.0-abs(dot(n,v)),0.,1.),5.);
}
float caustic(vec2 p){
  vec2 warp=texture2D(uDetail,p*.095+vec2(.013,-.009)*uClock).rg-.5;
  p+=warp*.98;
  vec3 waves=sin(vec3(p*3.1,(p.x+p.y)*2.)+vec3(.69,-.8,.47)*uClock);
  float focus=abs(waves.x+waves.y*.7+waves.z*.84);
  return 1.-smoothstep(.0,.32,focus);
}
`;
