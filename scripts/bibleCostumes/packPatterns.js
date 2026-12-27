// Store only. PNG is already compressed and this works on local file: pages
// without streams, a worker, a CDN or a network request. All sizes are known.
export function packPatternArchive(entries) {
  const table=Uint32Array.from({length:256},(_,i)=>{
    for(let n=0;n<8;n++)i=(i&1)?(0xedb88320^(i>>>1)):(i>>>1);
    return i>>>0;
  });
  const encoder=new TextEncoder(),files=[],directory=[],names=new Set();
  let offset=0,indexSize=0;
  for(const [name,bytes] of entries){
    if(!/^[a-z0-9_-]+\.[a-z0-9]+$/i.test(name)||name.length>255||names.has(name)||
      !(bytes instanceof Uint8Array)||!bytes.length)throw Error('Invalid attachment');
    names.add(name);
    const path=encoder.encode(name);
    let sum=0xffffffff;
    for(let k=0;k<bytes.length;k++)sum=(sum>>>8)^table[(sum^bytes[k])&255];
    const record=new Uint8Array(30+path.length),header=new DataView(record.buffer);
    header.setUint32(0,0x04034b50,true);
    header.setUint16(4,20,true);
    header.setUint16(12,33,true);
    header.setUint32(14,sum^0xffffffff,true);
    header.setUint32(18,bytes.length,true);
    header.setUint32(22,bytes.length,true);
    header.setUint16(26,path.length,true);
    record.set(path,30);
    files.push(record,bytes);
    const row=new Uint8Array(46+path.length),line=new DataView(row.buffer);
    line.setUint32(0,0x02014b50,true);
    line.setUint16(4,20,true);
    row.set(record.subarray(4,30),6);
    line.setUint32(42,offset,true);
    row.set(path,46);
    directory.push(row);
    offset+=record.length+bytes.length;
    indexSize+=row.length;
  }
  if(!directory.length||directory.length>65534||offset+indexSize>0xfffffffe)throw RangeError('Archive size');
  const end=new Uint8Array(22),footer=new DataView(end.buffer);
  footer.setUint32(0,0x06054b50,true);
  footer.setUint16(8,directory.length,true);
  footer.setUint16(10,directory.length,true);
  footer.setUint32(12,indexSize,true);
  footer.setUint32(16,offset,true);
  return new Blob([...files,...directory,end],{type:'application/zip'});
}
