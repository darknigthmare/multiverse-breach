// Quarter-resolution bright pass and separable blur. The source is the
// rendered world only, before UI and screen-space accessibility overlays.
const vertex=`
attribute vec2 aPoint;
varying vec2 vUv;
void main(){
  gl_Position=vec4(aPoint,0.,1.);
  vUv=.5+.5*aPoint;
}`;
const fragment=`
precision mediump float;
varying vec2 vUv;
uniform sampler2D uSource;
uniform vec2 uStep;
uniform float uPass;
vec3 bright(vec2 offset){
  vec3 c=texture2D(uSource,vUv+uStep*offset).rgb;
  float peak=max(c.r,max(c.g,c.b));
  return c*smoothstep(.78,.99,peak)*smoothstep(.44,.8,dot(c,vec3(.25,.55,.2)));
}
void main(){
  if(uPass<.5){
    vec3 rgb=bright(vec2(1.,1.))+bright(vec2(-1.,1.))+bright(vec2(-1.,-1.))+bright(vec2(1.,-1.));
    gl_FragColor=vec4(rgb*.25,1.);
    return;
  }
  vec3 rgb=texture2D(uSource,vUv).rgb*.227;
  rgb+=(texture2D(uSource,vUv+uStep*1.3846).rgb+texture2D(uSource,vUv-uStep*1.3846).rgb)*.3162;
  rgb+=(texture2D(uSource,vUv+uStep*3.2308).rgb+texture2D(uSource,vUv-uStep*3.2308).rgb)*.0703;
  gl_FragColor=vec4(rgb*(uPass>1.5?.52:1.),1.);
}`;

function build(gl){
  const program=gl.createProgram();
  if(!program)throw Error('Bloom program');
  try{
    for(const [type,src] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]]){
      const shader=gl.createShader(type);
      if(!shader)throw Error('Bloom shader');
      gl.shaderSource(shader,src);
      gl.compileShader(shader);
      gl.attachShader(program,shader);
      gl.deleteShader(shader);
    }
    gl.bindAttribLocation(program,0,'aPoint');
    gl.linkProgram(program);
    if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
    return program;
  }catch(e){gl.deleteProgram(program);throw e;}
}
export class LightBloom {
  constructor(gl){
    this.gl=gl;
    this.images=[];
  }
  init(){
    const gl=this.gl;
    this.program=build(gl);
    this.pass=gl.getUniformLocation(this.program,'uPass');
    this.step=gl.getUniformLocation(this.program,'uStep');
    this.frame=gl.createFramebuffer();
    this.triangle=gl.createBuffer();
    if(!this.frame||!this.triangle)throw Error('Bloom buffers');
    gl.bindBuffer(gl.ARRAY_BUFFER,this.triangle);
    gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
    for(let i=0;i<3;i++){
      const image=gl.createTexture();
      if(!image)throw Error('Bloom texture');
      this.images.push(image);
      gl.bindTexture(gl.TEXTURE_2D,image);
      for(const key of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,key,gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
    }
  }
  render(width,height,blended=false){
    if(this.failed)return;
    const gl=this.gl,w=Math.max(1,width>>2),h=Math.max(1,height>>2);
    try{
      gl.activeTexture(gl.TEXTURE0);
      if(!this.program)this.init();
      if(this.width!==width||this.height!==height){
        for(const [i,image] of this.images.entries()){
          const format=i?gl.RGBA:gl.RGB;
          gl.bindTexture(gl.TEXTURE_2D,image);
          gl.texImage2D(gl.TEXTURE_2D,0,format,i?w:width,i?h:height,0,format,gl.UNSIGNED_BYTE,null);
        }
        this.width=width;this.height=height;
      }
      gl.bindTexture(gl.TEXTURE_2D,this.images[0]);
      gl.copyTexSubImage2D(gl.TEXTURE_2D,0,0,0,0,0,width,height);
      gl.useProgram(this.program);
      gl.bindBuffer(gl.ARRAY_BUFFER,this.triangle);
      gl.enableVertexAttribArray(0);
      gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
      gl.disable(gl.DEPTH_TEST);gl.disable(gl.BLEND);
      gl.viewport(0,0,w,h);
      gl.bindFramebuffer(gl.FRAMEBUFFER,this.frame);
      for(let i=0;i<3;i++){
        if(i===2){
          gl.bindFramebuffer(gl.FRAMEBUFFER,null);
          gl.viewport(0,0,width,height);
          gl.enable(gl.BLEND);
          gl.blendFuncSeparate(gl.ONE,gl.ONE_MINUS_SRC_COLOR,gl.ZERO,gl.ONE);
        }else{
          gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,this.images[i+1],0);
          if(!this.ready&&gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw Error('Bloom target');
        }
        gl.bindTexture(gl.TEXTURE_2D,this.images[i]);
        gl.uniform1f(this.pass,i);
        gl.uniform2f(this.step,i===0?1/width:i===1?1/w:0,i===0?1/height:i===2?1/h:0);
        gl.drawArrays(gl.TRIANGLES,0,3);
      }
      this.ready=true;
    }catch(error){
      this.failed=error.message;
      this.dispose();
    }finally{
      gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,width,height);
      gl.enable(gl.DEPTH_TEST);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
      if(!blended)gl.disable(gl.BLEND);
    }
  }
  dispose(){
    const gl=this.gl;
    if(this.triangle)gl.deleteBuffer(this.triangle);
    if(this.frame)gl.deleteFramebuffer(this.frame);
    if(this.program)gl.deleteProgram(this.program);
    for(const image of this.images)gl.deleteTexture(image);
    this.images=[];this.frame=this.program=this.triangle=null;
  }
}
