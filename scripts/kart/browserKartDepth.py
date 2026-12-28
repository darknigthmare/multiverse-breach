"""Exercise the kart's packed WebGL 1 depth and receiver shader on tilted surfaces."""
import argparse
import json
from pathlib import Path
import subprocess
from playwright.sync_api import sync_playwright

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--chromium',default='/usr/bin/chromium')
args = parser.parse_args()
root = Path(__file__).resolve().parents[2]
source = json.loads(subprocess.check_output(['node','--input-type=module','-e',"""
import { KART_MESH_FRAGMENT } from './src/game/kart/kartMaterials3D.js';
import { KART_SUN,lightMatrix,DEPTH_VERTEX,DEPTH_FRAGMENT } from './src/game/kart/kartLighting.js';
const matrix=lightMatrix({x:212,y:423,angle:.721},()=>4,KART_SUN);
const common=KART_MESH_FRAGMENT.slice(0,KART_MESH_FRAGMENT.indexOf('varying vec3 vWorld;'));
console.log(JSON.stringify({common,matrix:Array.from(matrix),sun:KART_SUN,DEPTH_VERTEX,DEPTH_FRAGMENT}));
"""],cwd=root,text=True))

with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=args.chromium,
        args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
    page=browser.new_page()
    results=page.evaluate(r"""src=>{
      const canvas=document.createElement('canvas');
      const n=48;
      canvas.width=canvas.height=n;
      const gl=canvas.getContext('webgl',{antialias:false,preserveDrawingBuffer:true});
      const shader=(type,body)=>{
        const id=gl.createShader(type);
        gl.shaderSource(id,body);
        gl.compileShader(id);
        if(!gl.getShaderParameter(id,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(id));
        return id;
      };
      const program=(vertex,fragment)=>{
        const id=gl.createProgram();
        gl.attachShader(id,shader(gl.VERTEX_SHADER,vertex));
        gl.attachShader(id,shader(gl.FRAGMENT_SHADER,fragment));
        gl.bindAttribLocation(id,0,'aPosition');
        gl.linkProgram(id);
        if(!gl.getProgramParameter(id,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(id));
        return id;
      };
      const pack=program(src.DEPTH_VERTEX,src.DEPTH_FRAGMENT);
      const read=program('attribute vec3 aPosition;void main(){gl_Position=vec4(aPosition,1.);}',
        '#define KART_FILM\n#define KART_DETAIL\nprecision highp float;\n'+src.common+`
        uniform vec2 uSlope;
        uniform vec3 uGeometric;
        void main(){
          vec2 offset=(gl_FragCoord.xy-vec2(24.))*.307*uTexel;
          vec3 coord=vec3(.5+offset,.5+dot(offset,uSlope));
          float result=shade(coord,uGeometric);
          float cosine=max(dot(uSun,uGeometric),0.);
          coord.z-=(1.1+(1.-cosine)*2.)*uTexel;
          float old=0.;
          for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
            old+=visible(coord+vec3(float(i),float(j),0.)*uTexel*1.35);
          }
          gl_FragColor=vec4(result,old/9.,0.,1.);
        }`);
      const uniform=(p,name)=>gl.getUniformLocation(p,'u'+name);
      const buf=gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER,buf);
      gl.enableVertexAttribArray(0);
      gl.vertexAttribPointer(0,3,gl.FLOAT,false,0,0);
      gl.disable(gl.DITHER);
      gl.useProgram(pack);
      const id=new Float32Array(16);
      for(let i=0;i<16;i+=5)id[i]=1;
      gl.uniformMatrix4fv(uniform(pack,'LightModel'),false,id);
      const texture=gl.createTexture(),fbo=gl.createFramebuffer();
      gl.bindTexture(gl.TEXTURE_2D,texture);
      for(const k of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE);
      for(const k of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,k,gl.NEAREST);
      const paint=(x,a,b,d)=>{
        const at=(u,v)=>[u,v,a*u+b*v+d];
        gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([ ...at(-1,-1),...at(x,-1),...at(x,1),
          ...at(-1,-1),...at(x,1),...at(-1,1)]),gl.STREAM_DRAW);
        gl.drawArrays(gl.TRIANGLES,0,6);
      };
      const planes=[[0,0],[.5,.1],[.2,-2],[-2.8,.34],[1.834,-1.917],[-2.335,-1.726],[3.32,1.064],[-.17,4.337],[3.578,2.38]];
      const rows=[];
      for(const size of [512,768,1024]){
        gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,size,size,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
        gl.bindFramebuffer(gl.FRAMEBUFFER,fbo);
        gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,texture,0);
        if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw Error('Framebuffer');
        const data=new Uint8Array(n*n*4);
        const row={size,receivers:0,falseShadows:0,oldShadows:0,dark:0,lit:0,soft:0,leaks:0};
        for(const [a,b] of planes){
          // A depth plane z=a*x+b*y transforms back by the transpose.
          // Reconstruct its normal without using the receiver formula.
          const m=src.matrix;
          const normal=[0,4,8].map(i=>a*m[i]+b*m[i+1]-m[i+2]);
          const unit=normal.map(u=>u/Math.hypot(...normal));
          for(const caster of [false,true]){
            gl.bindFramebuffer(gl.FRAMEBUFFER,fbo);gl.viewport(0,0,size,size);
            gl.useProgram(pack);gl.clear(gl.COLOR_BUFFER_BIT);
            paint(1,a,b,0);
            if(caster)paint(0,a,b,-.064);
            gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,n,n);
            gl.useProgram(read);
            gl.uniformMatrix4fv(uniform(read,'Light'),false,m);
            gl.uniform3fv(uniform(read,'Sun'),src.sun);
            gl.uniform4f(uniform(read,'Effects'),1,0,0,0);
            gl.uniform1f(uniform(read,'Texel'),1/size);
            gl.uniform3fv(uniform(read,'Geometric'),unit);
            gl.uniform2f(uniform(read,'Slope'),a,b);
            paint(1,0,0,0);
            gl.readPixels(0,0,n,n,gl.RGBA,gl.UNSIGNED_BYTE,data);
            const error=gl.getError();if(error)throw Error('WebGL '+error);
            for(let i=0;i<n*n;i++){
              const v=data[i*4];
              if(!caster){
                row.receivers++;
                if(v!==255)row.falseShadows++;
                if(data[i*4+1]!==255)row.oldShadows++;
              }else{
                const x=i%n;
                if(x<16){row.dark++;if(v>0)row.leaks++;}
                else if(x>=32){row.lit++;if(v<255)row.leaks++;}
                else if(v>0&&v<255)row.soft++;
              }
            }
          }
        }
        rows.push(row);
      }
      return rows;
    }""",source)
    browser.close()
    for result in results:
        print(result)
        assert result['receivers']==20736 and result['dark']==result['lit']==6912
        assert result['oldShadows'] and result['soft'] and not result['falseShadows'] and not result['leaks']
