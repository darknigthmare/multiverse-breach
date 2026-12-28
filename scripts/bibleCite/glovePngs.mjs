import { deflateSync } from 'node:zlib';
import { gloveTextures } from './gloveGeometry.js';

function chunk(name,bytes) {
  const buffer=new Uint8Array(12+bytes.length);
  const fields=new DataView(buffer.buffer);
  fields.setUint32(0,bytes.length,false);
  buffer.set(new TextEncoder().encode(name),4);
  buffer.set(bytes,8);
  let crc=-1;
  for(let i=4;i<8+bytes.length;i++){
    crc^=buffer[i];
    for(let k=0;k<8;k++)crc=(crc>>>1)^(-(crc&1)&0xedb88320);
  }
  fields.setUint32(8+bytes.length,~crc,false);
  return buffer;
}

// The command-line export has no DOM dependency. Match the same 8-bit RGBA
// pixels as the offline workshop, including the neutral padding channel.
function png(size,pixels) {
  const header=new Uint8Array(13), shape=new DataView(header.buffer);
  shape.setUint32(0,size,false);shape.setUint32(4,size,false);
  header[8]=8;header[9]=6;
  const stride=4*size;
  const rows=new Uint8Array((1+stride)*size);
  for(let i=0;i<size;i++)rows.set(pixels.subarray(i*stride,(i+1)*stride),1+i*(stride+1));
  const parts=[new Uint8Array([137,80,78,71,13,10,26,10]),chunk('IHDR',header),
    chunk('IDAT',deflateSync(rows)),chunk('IEND',new Uint8Array(0))];
  const bytes=new Uint8Array(parts.reduce((n,p)=>n+p.length,0));
  let i=0;
  for(const p of parts){bytes.set(p,i);i+=p.length;}
  return bytes;
}

export function glovePngs() {
  const {size,normal,orm}=gloveTextures();
  return {normal:png(size,normal),orm:png(size,orm)};
}
