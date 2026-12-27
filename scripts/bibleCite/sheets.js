export function png(canvas){
  return new Promise((resolve,reject)=>canvas.toBlob(blob=>{
    if(!blob){reject(Error('Missing image'));return;}
    blob.arrayBuffer().then(buffer=>resolve(new Uint8Array(buffer)),reject);
  },'image/png'));
}

export function sheet(doc,width,height){
  const c=doc.createElement('canvas');
  c.width=width;c.height=height;
  return c;
}
