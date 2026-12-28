import { frontageMaps,facadeWidth } from '../kart/kartFrontageArt.js';
import { colorRgba,multiply4,scale4 } from '../kart/kart3DMath.js';
import { makeMirror,freeMirror,surfaceTexture } from '../planarReflection.js';
import { AIR,BLOOM,REFLECTION,RELIEF,effectUniforms } from '../sceneOptics.js';
import { LightBloom } from '../lightBloom.js';
import { precipitation,weatherVertices,SKY_PARTICLE_VERTEX,SKY_PARTICLE_FRAGMENT } from '../sceneDaylight.js';
import { lightPart } from './lanternState.js';
import { waterLine } from './streets.js';
import { weatherScale } from './resolve.js';
import { watchView } from './view.js';
import { watchVertex,watchDepth,watchFragment,watchSkyVertex,watchSkyFragment } from './shaders.js';

function program(gl,vertex,fragment,attributes){
  const id=gl.createProgram();
  if(!id)throw Error('Watch program');
  try{
    for(const [type,src] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]]){
      const shader=gl.createShader(type);
      if(!shader)throw Error('Watch shader');
      try{
        gl.shaderSource(shader,src);
        gl.compileShader(shader);
        if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader));
        gl.attachShader(id,shader);
      }finally{gl.deleteShader(shader);}
    }
    attributes.forEach((a,i)=>gl.bindAttribLocation(id,i,a));
    gl.linkProgram(id);
    if(!gl.getProgramParameter(id,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(id));
    const u={};
    for(const m of (vertex+'\n'+fragment).matchAll(/uniform\s+\w+\s+(\w+)\s*;/g)){
      u[m[1]]=gl.getUniformLocation(id,m[1]);
    }
    return {id,u};
  }catch(error){gl.deleteProgram(id);throw error;}
}

export function instanceData(poses){
  const values=new Float32Array(poses.length*5);
  for(const [i,[x,y,z,angle,k]] of poses.entries()){
    values.set([x,y,z,Math.cos(angle)*k,Math.sin(angle)*k],i*5);
  }
  return values;
}

// Devices without ANGLE_instanced_arrays use one static merged draw. Keep
// the same normals, sign-sheet coordinates and wind weights in this path.
export function expandWatchModels(models){
  const length=models.reduce((sum,m)=>sum+m.vertices.length*m.poses.length,0);
  const out=new Float32Array(length);
  let o=0;
  for(const {vertices,poses} of models)for(const [x,y,z,angle,k] of poses){
    const c=Math.cos(angle),s=Math.sin(angle);
    for(let i=0;i<vertices.length;i+=10,o+=10){
      out[o]=x+k*(vertices[i]*c+vertices[i+2]*s);
      out[o+1]=y+k*vertices[i+1];
      out[o+2]=z+k*(vertices[i+2]*c-vertices[i]*s);
      out[o+3]=vertices[i+3]*c+vertices[i+5]*s;
      out[o+4]=vertices[i+4];
      out[o+5]=vertices[i+5]*c-vertices[i+3]*s;
      for(let j=6;j<10;j++)out[o+j]=vertices[i+j];
    }
  }
  return out;
}

export function watchMirrorView(view,plane=waterLine){
  const [x,y,z]=view.eye;
  return watchView([x,2*plane-y,z],view.yaw,-view.pitch,view.width,view.height);
}

const modelAttributes=['aPoint','aNormal','aData','aOrigin','aBasis'];
const dropsMatrix=scale4(weatherScale);
const empty=new Uint8Array([0,0,0,0]);

export function buildWatchGL(gl,scene,textures){
  if(!gl.getShaderPrecisionFormat(gl.FRAGMENT_SHADER,gl.HIGH_FLOAT)?.precision)throw Error('Watch highp');
  const angle=gl.getExtension('ANGLE_instanced_arrays');
  const buffers=[],patterns=[],programs=[];
  const bloom=new LightBloom(gl);
  let reflection,shadow,depthKey,failedMirror=false,failedShadow=false,checked=false;
  function dispose(){
    bloom.dispose();
    freeMirror(gl,reflection);freeMirror(gl,shadow);
    for(const id of buffers)gl.deleteBuffer(id);
    for(const id of patterns)gl.deleteTexture(id);
    for(const {id} of programs)gl.deleteProgram(id);
    buffers.length=patterns.length=programs.length=0;
    reflection=shadow=null;
  }
  function vbo(data,moving=false){
    const id=gl.createBuffer();
    if(!id)throw Error('Watch buffer');
    buffers.push(id);
    gl.bindBuffer(gl.ARRAY_BUFFER,id);
    gl.bufferData(gl.ARRAY_BUFFER,data,moving?gl.DYNAMIC_DRAW:gl.STATIC_DRAW);
    return id;
  }
  function texture(bytes,w=1,h=1,mip=false,wrap=false){
    const id=surfaceTexture(gl);
    patterns.push(id);
    if(!bytes||ArrayBuffer.isView(bytes)){
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,bytes||empty);
    }else gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,bytes);
    if(wrap)for(const key of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,key,gl.REPEAT);
    if(mip){
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
    }
    return id;
  }
  const link=(...args)=>{
    const pass=program(gl,...args);programs.push(pass);return pass;
  };
  let main,sky,depth,drops,screen,rain,groups,front,field,blue,grain,panorama;
  const {zone,atlas,detail,backdrop}=textures;
  const plane=scene.plane??waterLine;
  try{
    gl.activeTexture(gl.TEXTURE0);
    main=link(watchVertex,watchFragment,modelAttributes);
    depth=link(watchVertex,watchDepth,modelAttributes);
    sky=link(watchSkyVertex,watchSkyFragment,['aPoint']);
    drops=link(SKY_PARTICLE_VERTEX,'precision mediump float;\n'+SKY_PARTICLE_FRAGMENT,['aOrigin','aCorner']);
    screen=vbo(new Float32Array([-1,-1,3,-1,-1,3]));
    rain=vbo(weatherVertices());
    const dynamic=m=>m.motion||m.dynamic;
    const mobile=m=>dynamic(m)?{pivot:m,revision:m.revision}:{};
    if(angle)groups=scene.models.map(m=>({when:m.when,...mobile(m),data:vbo(m.vertices,dynamic(m)),
      poses:vbo(instanceData(m.poses)),n:m.count,copies:m.poses.length}));
    else{
      // Keep switch arms and retractable light gates out of the static
      // batch so that a change of flame never requires a new upload.
      const fixed=scene.models.filter(m=>!m.when&&!dynamic(m));
      const data=expandWatchModels(fixed);
      groups=[{data:vbo(data),n:data.length/10}];
      for(const m of scene.models)if(m.when||dynamic(m)){
        // A joint has one world-space identity pose even without ANGLE.
        const part=dynamic(m)?m.vertices:expandWatchModels([m]);
        groups.push({when:m.when,...mobile(m),data:vbo(part,dynamic(m)),n:part.length/10});
      }
    }
    if(!atlas)throw Error('Watch frontage');
    front=texture(frontageMaps(atlas.data),facadeWidth,facadeWidth,true);
    field=texture(new Uint8Array(zone.field.buffer),zone.size,zone.size);
    if(zone.blue)blue=texture(new Uint8Array(zone.blue.field.buffer),zone.size,zone.size);
    grain=texture(detail.tile,detail.size,detail.size,true,true);
    panorama=texture(backdrop,1,1,Boolean(backdrop));
    gl.disable(gl.CULL_FACE);
    gl.disable(gl.BLEND);
    gl.depthFunc(gl.LEQUAL);
  }catch(error){dispose();throw error;}

  function attribute(i,size,stride,offset){
    gl.enableVertexAttribArray(i);
    gl.vertexAttribPointer(i,size,gl.FLOAT,false,stride,offset);
  }
  function sample(name,unit,id){
    gl.activeTexture(gl.TEXTURE0+unit);
    gl.bindTexture(gl.TEXTURE_2D,id);
    gl.uniform1i(name,unit);
  }
  function geometry(options){
    if(!angle){
      gl.disableVertexAttribArray(3);gl.disableVertexAttribArray(4);
      gl.vertexAttrib3f(3,0,0,0);gl.vertexAttrib2f(4,1,0);
    }
    for(const group of groups){
      if(!lightPart(group.when,options))continue;
      gl.bindBuffer(gl.ARRAY_BUFFER,group.data);
      if(group.pivot&&group.revision!==group.pivot.revision){
        const m=group.pivot;
        const offset=m.dynamic?m.craft.cuts[3]*10:0;
        gl.bufferSubData(gl.ARRAY_BUFFER,offset*4,offset?m.vertices.subarray(offset):m.vertices);
        group.revision=group.pivot.revision;
      }
      attribute(0,3,40,0);attribute(1,3,40,12);attribute(2,4,40,24);
      if(angle){
        gl.bindBuffer(gl.ARRAY_BUFFER,group.poses);
        attribute(3,3,20,0);attribute(4,2,20,12);
        angle.vertexAttribDivisorANGLE(3,1);angle.vertexAttribDivisorANGLE(4,1);
        angle.drawArraysInstancedANGLE(gl.TRIANGLES,0,group.n,group.copies);
      }else gl.drawArrays(gl.TRIANGLES,0,group.n);
    }
    if(angle){
      angle.vertexAttribDivisorANGLE(3,0);angle.vertexAttribDivisorANGLE(4,0);
    }
    for(let i=1;i<5;i++)gl.disableVertexAttribArray(i);
  }
  function target(fbo,w,h){
    gl.bindFramebuffer(gl.FRAMEBUFFER,fbo?.frame||null);
    gl.viewport(0,0,fbo?.w||w,fbo?.h||h);
    gl.clearColor(0,0,0,1);
    gl.depthMask(true);gl.enable(gl.DEPTH_TEST);gl.disable(gl.BLEND);
    gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  }

  function updateTargets(view,mask,tier){
    const {width:w,height:h}=view,div=tier.mirrorDivisor,n=tier.shadowSize;
    gl.activeTexture(gl.TEXTURE0);
    const reflect=Boolean(scene.water&&(mask&REFLECTION)&&!failedMirror);
    if(reflection&&(!reflect||reflection.w!==Math.floor(w/div)||reflection.h!==Math.floor(h/div))){
      freeMirror(gl,reflection);reflection=null;
    }
    if(reflect&&!reflection){
      try{reflection=makeMirror(gl,w,h,div);}
      catch{failedMirror=true;}
    }
    if(shadow&&(!(mask&RELIEF)||shadow.w!==n)){
      freeMirror(gl,shadow);shadow=null;depthKey=null;
    }
    if(mask&RELIEF&&!shadow&&!failedShadow){
      try{
        shadow=makeMirror(gl,n,n,1);
        gl.bindTexture(gl.TEXTURE_2D,shadow.color);
        for(const key of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,key,gl.NEAREST);
      }catch{failedShadow=true;}
    }
  }
  function solar(u,light,grade){
    gl.uniform3fv(u.uSun,light.sun);gl.uniform3fv(u.uHaze,light.haze);
    gl.uniform3fv(u.uSky,light.sky);gl.uniform3fv(u.uLight,light.light);
    gl.uniform1f(u.uNight,light.night);gl.uniform1f(u.uGrade,grade);
  }
  function skyPass(view,light,mask,grade){
    const {u}=sky;
    gl.useProgram(sky.id);gl.disable(gl.DEPTH_TEST);gl.depthMask(false);
    gl.bindBuffer(gl.ARRAY_BUFFER,screen);attribute(0,2,8,0);
    solar(u,light,grade);
    gl.uniform3fv(u.uForward,view.forward);
    gl.uniform3fv(u.uRight,view.right.map(c=>c*view.halfW/view.focus));
    gl.uniform3fv(u.uUp,view.up.map(c=>c*view.halfH/view.focus));
    gl.uniform1f(u.uAir,Number(Boolean(mask&AIR)));
    sample(u.uBackdrop,0,panorama);
    gl.drawArrays(gl.TRIANGLES,0,3);
    gl.enable(gl.DEPTH_TEST);gl.depthMask(true);
  }
  function pose(u,view,light,options){
    gl.uniformMatrix4fv(u.uMatrix,false,view.matrix);
    gl.uniform1f(u.uSpan,scene.extent||256);
    gl.uniform3fv(u.uSun,light.sun);
    gl.uniform1f(u.uClock,options.seconds%2048);
    gl.uniform1f(u.uWind,options.still||!(options.mask&AIR)?0:1);
  }
  function paint(view,light,options,mirror){
    const {u}=main;
    const {mask,seconds,index,finish}=options;
    const grade=Number(Boolean(mask&BLOOM));
    target(mirror?reflection:null,view.width,view.height);
    skyPass(view,light,mask,grade);
    gl.useProgram(main.id);
    pose(u,view,light,options);
    solar(u,light,grade);
    effectUniforms(gl,u,mask,seconds);
    gl.uniform3fv(u.uEye,view.eye);
    gl.uniform3fv(u.uAmber,zone.amber.slice(0,3));
    gl.uniform3fv(u.uMint,zone.mint.slice(0,3));
    gl.uniform2f(u.uSize,view.width,view.height);
    gl.uniform1f(u.uDepth,0);
    gl.uniform1f(u.uMirror,mirror?-1:Number(Boolean(reflection)));
    gl.uniform1f(u.uPost,finish?scene.plan.posts.length+1:index);
    gl.uniform1f(u.uPlane,plane);
    gl.uniform1f(u.uPixel,shadow?1/shadow.w:0);
    gl.uniform1f(u.uRain,Number(light.weather==='rain'));
    sample(u.uFront,0,front);sample(u.uField,1,options.phase&&blue?blue:field);sample(u.uDetail,2,grain);
    sample(u.uShadow,3,shadow?.color||field);
    sample(u.uSea,4,!mirror&&reflection?reflection.color:grain);
    geometry(options);
  }
  function weather(view,light,options){
    const data=precipitation[light.weather];
    if(!data||options.still||!(options.mask&AIR))return;
    const [n,x,y,z,w,h,color]=data,{u}=drops;
    gl.useProgram(drops.id);gl.enable(gl.BLEND);gl.depthMask(false);
    gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
    gl.uniformMatrix4fv(u.uViewProjection,false,multiply4(view.matrix,dropsMatrix));
    gl.uniform3fv(u.uEye,view.eye.map(v=>v/weatherScale));
    gl.uniform3fv(u.uVelocity,[x,y,z]);gl.uniform3fv(u.uRight,view.right);
    gl.uniform3fv(u.uTint,colorRgba(color).slice(0,3));gl.uniform2f(u.uSize,w,h);
    gl.uniform4f(u.uTunnel,9000,9000,1,0);gl.uniform2f(u.uCover,1,1);
    gl.uniform1f(u.uTime,options.seconds%2048);
    gl.bindBuffer(gl.ARRAY_BUFFER,rain);
    attribute(0,3,20,0);attribute(1,2,20,12);
    gl.drawArrays(gl.TRIANGLES,0,6*Math.round(n*options.tier.particles));
    gl.disableVertexAttribArray(1);gl.disable(gl.BLEND);gl.depthMask(true);
  }

  function frame(view,light,options){
    const {mask,tier,still,seconds,smooth}=options;
    updateTargets(view,mask,tier);
    if(shadow){
      // A paused or fixed sky need not redraw a static shadow map. Leaves
      // in wind update on a separate 10 Hz cadence.
      const key=[scene.revision,options.phase,scene.plan.lanterns?options.index:0,...light.sun.map(t=>Math.round(t*780)),!scene.room&&!still&&mask&AIR?Math.floor(seconds*10):0].join();
      if(key!==depthKey){
        target(shadow);
        gl.useProgram(depth.id);pose(depth.u,view,light,options);
        gl.uniform1f(depth.u.uDepth,1);
        geometry(options);depthKey=key;
      }
    }
    if(reflection)paint(watchMirrorView(view,plane),light,options,true);
    paint(view,light,options,false);
    weather(view,light,options);
    const glow=Boolean(mask&BLOOM);
    if(glow||smooth)bloom.render(view.width,view.height,false,smooth,glow);
    gl.activeTexture(gl.TEXTURE0);
    if(!checked){
      const error=gl.getError();
      if(error)throw Error('Watch WebGL '+error);
      checked=true;
    }
    return {instanced:Boolean(angle),shadow:shadow?.w||0,reflection:reflection?.w||0};
  }
  return {frame,dispose};
}
