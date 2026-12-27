const align=n=>(n+3)&~3;

// GLB chunks and vertex data are little-endian. Keep attributes interleaved
// so an editor can reuse one position and normal stream for every copy.
export function binary(gltf){
  const blocks=[];
  let offset=0;
  function view(bytes,geometry){
    const info={buffer:0,byteOffset:offset,byteLength:bytes.byteLength,...geometry};
    blocks.push([offset,bytes]);
    offset+=align(bytes.length);
    return gltf.bufferViews.push(info)-1;
  }
  function finish(){
    gltf.buffers=[{byteLength:offset}];
    const json=new TextEncoder().encode(JSON.stringify(gltf));
    const at=20+align(json.length),out=new Uint8Array(at+8+offset);
    const data=new DataView(out.buffer);
    const write=(i,n)=>data.setUint32(i,n,true);
    write(0,0x46546c67);write(4,2);write(8,out.length);
    write(12,at-20);write(16,0x4e4f534a);
    out.fill(32,20,at);out.set(json,20);
    write(at,offset);write(at+4,0x004e4942);
    for(const [off,bytes] of blocks)out.set(bytes,at+8+off);
    return out;
  }
  return {view,finish};
}
