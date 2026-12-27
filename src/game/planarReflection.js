export function surfaceTexture(gl) {
  const id=gl.createTexture();
  if(!id)throw Error('texture');
  gl.bindTexture(gl.TEXTURE_2D,id);
  for(const key of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,key,gl.CLAMP_TO_EDGE);
  for(const key of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,key,gl.LINEAR);
  return id;
}

export function freeMirror(gl,target){
  if(!target)return;
  gl.deleteFramebuffer(target.frame);gl.deleteRenderbuffer(target.depth);gl.deleteTexture(target.color);
}
export function makeMirror(gl,width,height,divisor=2){
  const w=Math.max(1,Math.floor(width/divisor)),h=Math.max(1,Math.floor(height/divisor));
  const target={w,h,color:surfaceTexture(gl),frame:gl.createFramebuffer(),depth:gl.createRenderbuffer()};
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
