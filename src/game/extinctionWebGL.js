import { BLOOM, REFLECTION, OPTICS, contactMap, detailTexture, effectUniforms, sceneEffects } from './sceneOptics.js';
import { LightBloom } from './lightBloom.js';
import { colorRgba } from './kart/kart3DMath.js';
import { DEPTH_VERTEX, DEPTH_FRAGMENT, freeShadow, makeShadow, SHADOW_SIZE } from './kart/kartLighting.js';
import {
  extinctionGeometry, extinctionCamera, extinctionLightProjection, extinctionLights, billboardClipTop, EXTINCTION_SUN
} from './extinctionGeometry.js';

const vertex = `
#ifdef ENHANCED
uniform float uFlip;
#endif
attribute vec3 aPoint;
attribute vec3 aNormal;
attribute vec2 aUv;
uniform mat4 uCamera;
uniform mat4 uLight;
varying vec3 vWorld;
varying vec3 vNormal;
varying vec3 vShadow;
varying vec2 vUv;
void main(){
  vWorld=aPoint;
  vNormal=aNormal;
  vUv=aUv;
  vShadow=(uLight*vec4(aPoint,1.0)).xyz*.5+.5;
#ifdef ENHANCED
  gl_Position=uCamera*vec4(aPoint.xy,aPoint.z*uFlip,1.0);
#else
  gl_Position=uCamera*vec4(aPoint,1.0);
#endif
}`;

const fragment = `
precision highp float;
uniform vec3 uEye;
uniform vec3 uSun;
uniform vec3 uAccent;
uniform vec4 uPoint[4];
uniform vec3 uColor[4];
uniform sampler2D uMap;
uniform sampler2D uShadow;
uniform sampler2D uDecal;
uniform vec2 uSize;
uniform float uTexel;
uniform float uLayer;
#ifdef ENHANCED
${OPTICS}
uniform sampler2D uMirror;
uniform sampler2D uContact;
uniform mat4 uLight;
uniform float uWater;
#endif
varying vec3 vWorld;
varying vec3 vNormal;
varying vec3 vShadow;
varying vec2 vUv;

float visible(vec2 uv, float depth){
  vec2 code=texture2D(uShadow,uv).rg;
  return step(depth,code.x+code.y/255.0);
}
float sunVisibility(){
  vec3 c=vShadow;
  if(max(abs(c.x-.5),abs(c.y-.5))>.498)return 1.0;
  float bias=.00053+.00066*(1.0-max(0.0,dot(vNormal,uSun)));
#ifdef ENHANCED
  if(uEffects.x>.5){
    float sum=0.;
    for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
      sum+=visible(c.xy+vec2(float(i),float(j))*uTexel*1.35,c.z-bias*1.6);
    }
    return sum/9.;
  }
#endif
  vec2 t=vec2(uTexel*.64,0.0);
  return .25*(visible(c.xy+t.xy,c.z-bias)+visible(c.xy-t.xy,c.z-bias)
    + visible(c.xy+t.yx,c.z-bias)+visible(c.xy-t.yx,c.z-bias));
}
vec3 filmic(vec3 x){
  x=max(x,vec3(0.0));
  return pow(clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.0,1.0),vec3(1./2.2));
}
void main(){
  vec3 albedo=texture2D(uMap,vec2(fract(vUv.x),vUv.y)).rgb;
  vec3 delta=uEye-vWorld;
  float distanceToEye=length(delta);
  vec3 view=delta/max(.001,distanceToEye);
  float mask=sunVisibility();
  vec3 n=vNormal;
  float ao=1.;
#ifdef ENHANCED
  vec2 uvDetail=abs(n.z)>.5?vWorld.xy*.58:vec2(n.y*vWorld.x-n.x*vWorld.y,vWorld.z);
  vec4 detail=texture2D(uDetail,uvDetail);
  vec2 relief=detail.rg*2.-1.;
  float wet=0.;
  if(uLayer==1.){
    float pools=texture2D(uDetail,vWorld.xy*.13).a;
    wet=mix(.035+.83*smoothstep(.48,.65,pools),.95,uWater);
    if(uWater>.5&&uEffects.y>.5)relief+=texture2D(uDetail,uvDetail*.5+uClock*vec2(.02,.031)).rg-.5;
  }
  if(uEffects.x>.5){
    vec3 tangent=abs(n.z)>.5?vec3(1.,0.,0.):vec3(n.y,-n.x,0.);
    n=normalize(n+(relief.x*tangent+relief.y*cross(n,tangent))*.48);
    ao=mix(.52,1.,detail.b);
    if(uLayer==1.)ao*=texture2D(uContact,vUv).r;
    else ao*=mix(.53,1.,smoothstep(.0,.45,vWorld.z));
  }
#endif
  vec3 radiance=vec3(.54,.65,.85)*(.82+.18*n.z)*ao;
  radiance+=vec3(1.05,.83,.62)*mask*max(dot(n,uSun),0.0);
  vec3 shine=vec3(0.0);
  for(int i=0;i<4;i++){
    vec3 incoming=uPoint[i].xyz-vWorld;
    float d2=max(dot(incoming,incoming),.0001);
    float falloff=max(0.0,1.0-d2*uPoint[i].w);
    vec3 intensity=uColor[i]*falloff*falloff;
    vec3 dir=incoming*inversesqrt(d2);
    radiance+=intensity*(.2+.8*max(dot(dir,n),0.0));
    shine+=intensity*pow(max(dot(n,normalize(view+dir)),0.0),20.0)*.112;
  }
  vec3 light;
  if(uLayer==2.0){
    float bevel=min(min(vUv.x,1.0-vUv.x),min(vUv.y,1.0-vUv.y));
    light=mix(vec3(.25,.32,.45),vec3(.029,.044,.082),smoothstep(.0,.08,bevel))*radiance+shine;
  } else if(uLayer==3.0) {
    light=uAccent*1.35;
  } else if(uLayer==4.0) {
    light=vec3(.61,.36,.105)*radiance;
  } else {
    vec3 base=pow(albedo,vec3(2.2));
    float glow=smoothstep(.57,.98,max(max(albedo.r,albedo.g),albedo.b));
    light=base*radiance+shine+base*glow*.68;
  }
  float mist=1.-exp(-.027*max(0.,distanceToEye-3.));
  vec3 tint=mix(vec3(.133,.194,.31),uAccent*.34,.24);
#ifdef ENHANCED
  if(uEffects.y>.5){
    float edge=fresnel(n,view);
    float spec=pow(max(0.,dot(n,normalize(uSun+view))),mix(12.,64.,detail.a));
    if(uLayer==1.){
      // Reflect the second camera's architecture, never the HUD or actors.
      vec2 uv=gl_FragCoord.xy/uSize+relief*.013*wet;
      vec4 mirror=texture2D(uMirror,clamp(uv,.001,.999));
      vec3 reflected=mix(tint*.41,pow(mirror.rgb,vec3(2.2)),mirror.a);
      light=mix(light,reflected,wet*(.18+.42*edge));
      if(uWater>.5)light+=mask*caustic(vWorld.xy*1.1)*vec3(.075,.29,.26);
    }
    light+=mask*spec*(.08+wet*.52)+uAccent*.085*edge;
  }
  if(uEffects.w>.5&&uLayer==3.)light+=uAccent*2.;
  if(uEffects.z>.5){
    // Integrate light through a low volume, occluded by the sun map.
    vec3 origin=(uLight*vec4(uEye,1.)).xyz*.5+.5;
    float density=0.,shaft=0.;
    for(int i=0;i<6;i++){
      float t=(float(i)+.5)/6.;
      vec3 at=mix(origin,vShadow,t);
      vec3 w=mix(uEye,vWorld,t);
      float noise=texture2D(uDetail,w.xy*.07+vec2(uClock*.004,0.)).a;
      float sampleDensity=(.4+noise)*exp(-.59*max(w.z,0.));
      density+=sampleDensity;
      shaft+=sampleDensity*visible(at.xy,at.z-.001);
    }
    mist=1.-exp(-distanceToEye*(.004+.008*density));
    light+=vec3(1.,.81,.58)*shaft*min(distanceToEye,26.)*.0012;
  }
#endif
  vec3 result=filmic(mix(light,tint,mist));
  if(uLayer==1.0){
    vec2 uv=gl_FragCoord.xy/uSize;
    vec4 decal=texture2D(uDecal,vec2(uv.x,1.0-uv.y));
    result=mix(result,decal.rgb,decal.a);
  }
  gl_FragColor=vec4(result,1.0);
}`;

function program(gl,vert,frag,uniforms) {
  const handles=[];
  const id=gl.createProgram();
  if(!id)throw Error('program');
  try {
    for(const [type,source] of [[gl.VERTEX_SHADER,vert],[gl.FRAGMENT_SHADER,frag]]){
      const shader=gl.createShader(type);
      if(!shader)throw Error('shader');
      handles.push(shader);
      gl.shaderSource(shader,source);gl.compileShader(shader);
      if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader)||'shader compile');
      gl.attachShader(id,shader);
    }
    gl.bindAttribLocation(id,0,vert===DEPTH_VERTEX?'aPosition':'aPoint');
    if(vert!==DEPTH_VERTEX){
      gl.bindAttribLocation(id,1,'aNormal');
      gl.bindAttribLocation(id,2,'aUv');
    }
    gl.linkProgram(id);
    if(!gl.getProgramParameter(id,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(id)||'link');
    return {id,...Object.fromEntries(uniforms.map(u=>[u,gl.getUniformLocation(id,u)]))};
  }catch(error){
    gl.deleteProgram(id);
    throw error;
  }finally{
    for(const shader of handles)gl.deleteShader(shader);
  }
}

function texture(gl) {
  const id=gl.createTexture();
  if(!id)throw Error('texture');
  gl.bindTexture(gl.TEXTURE_2D,id);
  for(const key of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,key,gl.CLAMP_TO_EDGE);
  for(const key of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,key,gl.LINEAR);
  return id;
}

function freeMirror(gl,target){
  if(!target)return;
  gl.deleteFramebuffer(target.frame);gl.deleteRenderbuffer(target.depth);gl.deleteTexture(target.color);
}
function makeMirror(gl,width,height){
  const w=Math.max(1,width>>1),h=Math.max(1,height>>1);
  const target={w,h,color:texture(gl),frame:gl.createFramebuffer(),depth:gl.createRenderbuffer()};
  try{
    if(!target.frame||!target.depth)throw Error('Reflection buffers');
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
    gl.bindFramebuffer(gl.FRAMEBUFFER,target.frame);
    gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,target.color,0);
    gl.bindRenderbuffer(gl.RENDERBUFFER,target.depth);
    gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT16,w,h);
    gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,target.depth);
    if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw Error('Reflection target');
    return target;
  }catch(e){freeMirror(gl,target);throw e;}
  finally{gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.bindRenderbuffer(gl.RENDERBUFFER,null);}
}
const uniforms=['uCamera','uLight','uEye','uSun','uAccent','uPoint[0]','uColor[0]',
  'uMap','uShadow','uDecal','uSize','uTexel','uLayer'];
const layers={floor:1,cap:2,lamp:3,gold:4};

// A dedicated canvas protects the HUD, pointer capture and the simulation's
// original Canvas 2D context. GPU errors only change this presentation path.
export class ExtinctionWebGL {
  constructor(onStatus) {
    this.onStatus=onStatus;
    this.frames=0;
    this.bakes=0;
    this.status='idle';
    this.maps=new Map();
    this.lost=e=>{
      e.preventDefault();
      this.change('lost');
    };
    this.restored=()=>{
      if(this.status!=='lost')return;
      this.release(true);
      this.change('idle');
    };
  }
  change(status,message=''){
    this.message=message;
    if(this.status===status)return;
    this.status=status;
    this.onStatus?.(status);
  }
  init() {
    if(!this.canvas){
      this.canvas=document.createElement('canvas');
      this.canvas.addEventListener('webglcontextlost',this.lost);
      this.canvas.addEventListener('webglcontextrestored',this.restored);
      this.decals=document.createElement('canvas').getContext('2d');
    }
    const gl=this.gl=this.canvas.getContext('webgl',{alpha:true,antialias:true,depth:true,stencil:false});
    if(!gl||!this.decals||!gl.getShaderPrecisionFormat(gl.FRAGMENT_SHADER,gl.HIGH_FLOAT)?.precision)throw Error('webgl');
    this.surface=program(gl,vertex,fragment,uniforms);
    this.depth=program(gl,DEPTH_VERTEX,DEPTH_FRAGMENT,['uLightModel']);
    this.shadow=makeShadow(gl);
    if(!this.shadow)throw Error('framebuffer');
    this.buffer=gl.createBuffer();
    if(!this.buffer)throw Error('buffer');
    this.marks=texture(gl);
    gl.enable(gl.DEPTH_TEST);
    gl.depthFunc(gl.LEQUAL);
    gl.disable(gl.CULL_FACE);
    this.motion=globalThis.matchMedia?.('(prefers-reduced-motion: reduce)');
  }
  optics(mask,world){
    if(!mask||this.opticsError)return 0;
    const {gl}=this;
    try{
      gl.activeTexture(gl.TEXTURE0);
      if(!this.enhanced){
        const flag='#define ENHANCED\n';
        this.enhanced=program(gl,flag+vertex,flag+fragment,[...uniforms,'uDetail','uMirror','uContact','uWater','uFlip','uClock','uEffects']);
        this.detail=detailTexture(gl);
        this.contact=texture(gl);
      }
      if(this.contactArena!==world.arena){
        gl.bindTexture(gl.TEXTURE_2D,this.contact);
        gl.texImage2D(gl.TEXTURE_2D,0,gl.LUMINANCE,128,128,0,gl.LUMINANCE,gl.UNSIGNED_BYTE,contactMap(world.arena,world.boxes));
        this.contactArena=world.arena;
      }
      if(mask&REFLECTION&&(!this.mirror||this.mirror.w!==(world.width>>1)||this.mirror.h!==(world.height>>1))){
        freeMirror(gl,this.mirror);this.mirror=null;
        this.mirror=makeMirror(gl,world.width,world.height);
      }
      return mask;
    }catch(error){
      this.opticsError=error.message;
      return 0;
    }
  }
  drawSurfaces(s,mirror){
    const gl=this.gl;
    gl.activeTexture(gl.TEXTURE0);
    gl.bindBuffer(gl.ARRAY_BUFFER,this.buffer);
    for(let i=0;i<3;i++){
      gl.enableVertexAttribArray(i);
      gl.vertexAttribPointer(i,i===2?2:3,gl.FLOAT,false,32,i*12);
    }
    for(const {key,start,count} of this.ranges){
      if(mirror&&key==='floor')continue;
      gl.bindTexture(gl.TEXTURE_2D,this.maps.get(key)||this.maps.get('floor'));
      gl.uniform1f(s.uLayer,layers[key]||0);
      gl.drawArrays(gl.TRIANGLES,start,count);
    }
  }
  prepare(arena,boxes,materials) {
    const {gl,shadow,depth}=this;
    const {ranges,data}=extinctionGeometry(arena,boxes);
    this.ranges=ranges;
    this.triangles=data.length/24;
    for(const id of this.maps.values())gl.deleteTexture(id);
    this.maps.clear();
    gl.activeTexture(gl.TEXTURE0);
    for(const {key} of ranges){
      if(layers[key]>1)continue;
      const map=key==='floor'?materials.floor:key.startsWith('shutter:')?materials.shutters[key.slice(8)]:materials[key][0];
      this.maps.set(key,texture(gl));
      const rgba=new Uint8Array(map.pixels.buffer,map.pixels.byteOffset,map.pixels.byteLength);
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,map.width,map.height,0,gl.RGBA,gl.UNSIGNED_BYTE,rgba);
    }
    gl.bindBuffer(gl.ARRAY_BUFFER,this.buffer);
    gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW);
    for(let i=0;i<3;i++){
      gl.enableVertexAttribArray(i);
      gl.vertexAttribPointer(i,i===2?2:3,gl.FLOAT,false,32,i*12);
    }
    // Only the layout casts directional shadows. Doors replace arena identity,
    // so the sun map is regenerated exactly once for each geometry change.
    this.light=extinctionLightProjection(arena);
    gl.bindFramebuffer(gl.FRAMEBUFFER,shadow.frame);
    gl.disable(gl.DITHER);
    gl.viewport(0,0,SHADOW_SIZE,SHADOW_SIZE);
    gl.useProgram(depth.id);
    gl.uniformMatrix4fv(depth.uLightModel,false,this.light);
    gl.clearColor(1,1,1,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    gl.drawArrays(gl.TRIANGLES,0,data.length/8);
    gl.enable(gl.DITHER);
    gl.bindFramebuffer(gl.FRAMEBUFFER,null);
    this.arena=arena;
    this.bakes++;
    this.check=true;
  }
  render(world,state,drawMarks) {
    if(this.status==='failed'||this.status==='lost'||this.status==='disposed')return null;
    try{
      if(this.status==='idle')this.init();
      const {gl,canvas,decals}=this;
      if(gl.isContextLost())return null;
      const {width,height,arena}=world;
      const mask=this.optics(sceneEffects(),world);
      const s=mask?this.enhanced:this.surface;
      const changed=canvas.width!==width||canvas.height!==height||!this.frames;
      // The setup screen owns one immutable preview per layout. Cache only
      // the opaque terrain and transparent cutout, keeping the sky and HUD live.
      if(!changed&&this.arena===arena&&this.preview?.state===state&&this.preview.mask===mask&&state.phase==='ready'){
        world.clipTop=this.preview.clipTop;
        return this.preview.canvas;
      }
      this.preview=null;
      if(this.arena!==arena)this.prepare(arena,world.boxes,world.materials);
      const camera=extinctionCamera(state,width,height);
      const still=this.motion?.matches||globalThis.document?.documentElement?.dataset?.gameMotion==='reduced';
      const {points,colors}=extinctionLights(state,camera,still);
      if(changed){
        canvas.width=decals.canvas.width=width;
        canvas.height=decals.canvas.height=height;
      }
      decals.clearRect(0,0,width,height);
      drawMarks(decals);
      gl.viewport(0,0,width,height);
      gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
      gl.useProgram(s.id);
      gl.uniformMatrix4fv(s.uCamera,false,camera.projection);
      gl.uniformMatrix4fv(s.uLight,false,this.light);
      gl.uniform3fv(s.uEye,camera.eye);
      gl.uniform3fv(s.uSun,EXTINCTION_SUN);
      gl.uniform3fv(s.uAccent,colorRgba(arena.accent||'#72ecf5').slice(0,3));
      gl.uniform4fv(s['uPoint[0]'],points);
      gl.uniform3fv(s['uColor[0]'],colors);
      gl.uniform2f(s.uSize,width,height);
      gl.uniform1f(s.uTexel,1/SHADOW_SIZE);
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D,this.shadow.texture);
      gl.uniform1i(s.uShadow,1);
      gl.activeTexture(gl.TEXTURE2);
      gl.bindTexture(gl.TEXTURE_2D,this.marks);
      if(changed||this.check)gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,decals.canvas);
      else gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,gl.RGBA,gl.UNSIGNED_BYTE,decals.canvas);
      gl.uniform1i(s.uDecal,2);
      gl.activeTexture(gl.TEXTURE0);
      gl.uniform1i(s.uMap,0);
      if(mask){
        effectUniforms(gl,s,mask,still?0:(state.t||0)/60);
        gl.uniform1f(s.uWater,Number(arena.localMode==='surge'||(arena.id==='extraction'&&arena.layout==='switches')));
        gl.activeTexture(gl.TEXTURE3);gl.bindTexture(gl.TEXTURE_2D,this.detail);gl.uniform1i(s.uDetail,3);
        gl.activeTexture(gl.TEXTURE4);gl.bindTexture(gl.TEXTURE_2D,this.contact);gl.uniform1i(s.uContact,4);
        gl.activeTexture(gl.TEXTURE5);gl.bindTexture(gl.TEXTURE_2D,this.detail);gl.uniform1i(s.uMirror,5);
        if(mask&REFLECTION){
          const {frame,w,h,color}=this.mirror;
          gl.bindFramebuffer(gl.FRAMEBUFFER,frame);gl.viewport(0,0,w,h);
          gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
          gl.uniform1f(s.uFlip,-1);
          this.drawSurfaces(s,true);
          gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,width,height);
          gl.activeTexture(gl.TEXTURE5);gl.bindTexture(gl.TEXTURE_2D,color);
        }
        gl.uniform1f(s.uFlip,1);
      }
      this.drawSurfaces(s,false);
      if(mask&BLOOM){
        this.bloom??=new LightBloom(gl);
        this.bloom.render(width,height);
      }
      if(changed||this.check){
        const error=gl.getError();
        if(error)throw Error('WebGL '+error);
        this.check=false;
      }
      if(gl.isContextLost())return null;
      this.frames++;
      this.change('ready');
      world.clipTop=billboardClipTop(world.boxes,camera,width,height);
      if(state.phase==='ready'){
        const snapshot=document.createElement('canvas');
        snapshot.width=width;
        snapshot.height=height;
        const copy=snapshot.getContext('2d');
        if(copy){
          copy.drawImage(canvas,0,0);
          this.preview={state,mask,canvas:snapshot,clipTop:world.clipTop};
          return snapshot;
        }
      }
      return canvas;
    } catch (error) {
      this.release(false);
      this.change('failed',error.message);
      return null;
    }
  }
  release(invalid) {
    const gl=this.gl;
    if(gl&&!invalid&&!gl.isContextLost()){
      if(this.enhanced)gl.deleteProgram(this.enhanced.id);
      if(this.contact)gl.deleteTexture(this.contact);
      if(this.detail)gl.deleteTexture(this.detail);
      freeMirror(gl,this.mirror);
      this.bloom?.dispose();
      if(this.surface)gl.deleteProgram(this.surface.id);
      if(this.depth)gl.deleteProgram(this.depth.id);
      if(this.buffer)gl.deleteBuffer(this.buffer);
      if(this.marks)gl.deleteTexture(this.marks);
      for(const id of this.maps.values())gl.deleteTexture(id);
      freeShadow(gl,this.shadow);
    }
    this.maps.clear();
    this.enhanced=this.contact=this.contactArena=this.detail=this.mirror=this.bloom=this.opticsError=null;
    this.surface=this.depth=this.shadow=this.marks=this.buffer=this.arena=this.preview=null;
  }
  dispose(){
    if(this.status==='disposed')return;
    if(this.canvas){
      this.canvas.removeEventListener('webglcontextlost',this.lost);
      this.canvas.removeEventListener('webglcontextrestored',this.restored);
    }
    this.release(false);
    this.canvas=this.decals=this.gl=null;
    this.status='disposed';
  }
}
