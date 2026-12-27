import { courtGlass } from './mosaicCourtGlass.js';
import { fieldProfile } from './extinctionSky.js';

// Enamelled pilasters of the field arenas. Each of the 24 original crests
// cites a particular object in the local panorama. The remaining panels use
// the City's existing stained glass. No writing or character art is sampled.
export const fieldCrests = {
  nexus:  ['spire','M0 -21 14 0 0 21 -14 0Z M0 -10 6 0 0 10 -6 0Z M-21 -15 -10 -6 M21 -15 10 -6 M-21 15 -10 6 M21 15 10 6'],
  tide:   ['tide','M-18 15 V-4 M0 11 V-12 M18 15 V-4 M-23 13 Q-15 9 -7 13 T9 13 T25 13 M-6 -12 A6 6 0 1 1 6 -12 A6 6 0 1 1 -6 -12 M-22 -4 A4 4 0 1 1 -14 -4 A4 4 0 1 1 -22 -4 M14 -4 A4 4 0 1 1 22 -4 A4 4 0 1 1 14 -4'],
  bank:   ['dial','M-20 13 H20 M-16 -9 V10 M-9 -9 V10 M9 -9 V10 M16 -9 V10 M-22 -11 0 -19 22 -11Z M0 -7 V1 L5 4 M-22 19 H22'],
  seeds:  ['vine','M0 19 V-9 Q-2 -18 -15 -17 Q-13 -6 0 -7 Q10 -7 16 -17 Q2 -19 0 -9 M0 7 Q-22 5 -19 -4 Q-5 -3 0 7 Q20 6 20 -4 Q3 -3 0 7 M-14 17 Q0 11 14 17'],
  rental: ['spire','M-19 6 A19 19 0 0 1 19 6 H8 M-19 12 H19 M-13 18 H13 M0 -8 V5 L10 3 M0 -21 V-17 M-17 -13 -14 -10 M17 -13 14 -10'],
  valves: ['forge','M-22 12 V-4 Q-22 -10 -16 -10 H-6 M10 -10 H19 V-17 M-14 4 H12 V-4 H21 M-6 -10 A6 6 0 1 1 6 -10 A6 6 0 1 1 -6 -10 M0 -3 V18 M-8 12 H8'],
  twin:   ['dial','M-21 -7 A12 12 0 1 1 3 -7 A12 12 0 1 1 -21 -7 M-9 -15 V-7 H-15 M-3 7 A12 12 0 1 1 21 7 A12 12 0 1 1 -3 7 M9 15 V7 H15'],
  moor:   ['forge','M-22 -6 Q-9 -23 12 -14 Q24 -10 19 -3 Q7 7 -10 1Z M-10 -15 Q-16 -7 -8 0 M10 -14 Q15 -10 9 2 M-9 5 H9 L4 12 H-6Z M0 12 V21 M-4 18 H4'],
  expo:   ['spire','M0 -22 Q16 -6 7 11 H-7 Q-16 -6 0 -22Z M-9 0 -19 14 -8 10 M9 0 19 14 8 10 M-4 16 0 23 4 16 M-4 -5 A4 4 0 1 1 4 -5 A4 4 0 1 1 -4 -5'],
  barque: ['vault','M-22 -4 Q0 17 22 -4 Q16 15 0 15 Q-16 15 -22 -4Z M-8 -10 A8 8 0 1 1 8 -10 A8 8 0 0 1 -8 -10 M0 0 V5 M-12 20 H12'],
  forum:  ['vault','M-21 16 V-9 L0 -18 21 -9 V16 M-21 -8 H21 M-14 15 V3 A14 14 0 1 1 14 3 V15 M-23 17 H23 M-6 15 V5 Q0 -3 6 5 V15'],
  loom:   ['tide','M-18 -16 H18 M-15 -12 V16 M-5 -12 V16 M5 -12 V16 M15 -12 V16 M-21 -5 Q-11 -1 0 -5 T21 -5 M-21 5 Q-11 1 0 5 T21 5 M-18 19 H18'],
  span:   ['spire','M0 -22 V22 M-19 -11 19 11 M-19 11 19 -11 M-8 -16 0 -10 8 -16 M-8 16 0 10 8 16 M-17 -3 -12 -7 -13 -15 M17 3 12 7 13 15'],
  terraces:['vault','M-21 16 H21 M-21 11 H-14 V4 H-7 V-2 H7 V4 H14 V11 H21 M-13 11 H13 M-6 -11 A6 6 0 1 1 6 -11 A6 6 0 1 1 -6 -11 M-19 -11 H-13 M13 -11 H19'],
  parade: ['vine','M-21 -14 Q0 -8 21 -14 M-20 -6 H20 M-13 -11 V18 M13 -11 V18 M0 -8 V0 M-6 3 0 -2 6 3 V14 H-6Z M-3 6 H3'],
  bureau: ['vine','M-21 -8 0 -18 21 -8 H-21 M-16 -6 V12 M16 -6 V12 M-19 15 H19 M-5 -8 V0 L-11 7 H11 L5 0 V-8 M-22 20 H22'],
  voice:  ['vault','M0 18 Q-8 9 -21 12 V-7 Q-7 -8 0 1 Q7 -8 21 -7 V12 Q8 9 0 18 V1 M-3 -9 Q-7 -18 1 -21 M6 -9 Q3 -14 9 -17'],
  fleet:  ['tide','M-21 8 H21 L11 17 H-12Z M0 -21 V8 M-4 -15 -18 4 H-4Z M4 -12 18 2 H4Z M-7 21 H9'],
  seals:  ['dial','M0 -21 17 -13 21 4 9 19 -9 19 -21 4 -17 -13Z M0 -21 9 19 -17 -13 21 4 -21 4 17 -13 -9 19Z'],
  debt:   ['forge','M0 -19 V18 M-10 18 H10 M-17 -11 H17 M-13 -10 -21 5 H-5Z M13 -10 5 5 H21Z M-21 5 Q-13 16 -5 5 M5 5 Q13 16 21 5'],
  choir:  ['dial','M-20 -7 V1 A20 20 0 0 0 20 1 V-7 M-13 -5 V1 A13 13 0 0 0 13 1 V-5 M-6 -12 V4 M0 -20 V10 M6 -12 V4'],
  cape:   ['tide','M-11 12 -6 -9 H6 L11 12 M-8 -10 V-15 L0 -21 8 -15 V-10Z M-11 -11 -22 -9 M11 -11 22 -9 M-20 17 Q-10 12 0 17 T20 17 M-8 1 H8'],
  anvil:  ['forge','M-22 -8 H21 Q17 1 9 2 L5 5 V11 L15 16 H-15 L-5 11 V5 Q-16 5 -22 -8Z M-10 -12 H19 M-12 -21 -6 -15 M0 -21 V-17'],
  station:['dial','M-16 10 V-10 Q-16 -18 -7 -18 H7 Q16 -18 16 -10 V10Z M-9 -13 V-3 H9 V-13 M0 -13 V-3 M-11 4 H-7 M7 4 H11 M-9 11 -18 19 M9 11 18 19 M-11 16 H11']
};

const borders={
  spire:'M48 9 81 37 V124 L62 170 48 183 34 170 15 124 V37Z',
  tide:'M48 14 Q91 30 80 75 C63 110 107 142 48 180 C-11 142 33 110 16 75 Q5 30 48 14Z',
  dial:'M36 13 H60 L67 37 A38 38 0 0 1 77 94 L69 108 V155 L48 180 27 155 V108 L19 94 A38 38 0 0 1 29 37Z',
  vine:'M48 12 Q61 34 82 31 C67 63 108 94 63 110 C88 147 61 169 48 181 C35 169 8 147 33 110 C-12 94 29 63 14 31 Q35 34 48 12Z',
  forge:'M24 13 H72 V24 H80 V44 H87 V93 H76 V116 H69 V172 H27 V116 H20 V93 H9 V44 H16 V24 H24Z',
  vault:'M15 160 V41 A33 31 0 0 1 81 41 V160 H72 V176 H24 V160Z'
};
const families={
  tide:['harbor','island','underwater','cloud'],dial:['arena','stage','orbital','board'],
  vine:['forest','garden','shrine','meadow','village'],spire:['frost','metro','noir','neon','dream'],
  forge:['foundry','volcanic','lab','ruins','cavern'],vault:['highland','manor','citadel','desert']
};
const byFamily=new Map(Object.entries(families).flatMap(([frame,types])=>types.map(type=>[type,frame])));
const width=96,height=192,cache=new Map();
export function panelDesign(universe,accent){
  const grid=courtGlass(universe);
  if(!grid.length)return null;
  const {family,design}=fieldProfile({universe});
  const [frame,symbol]=fieldCrests[design?.key]||[byFamily.get(family)||'spire',null];
  return {frame,symbol,grid,
    deep:design?.palette[5]||'#1b2840',wire:design?.palette[3]||accent||'#80def1',
    trim:design?.palette[4]||'#f5cd89',ground:design?.palette[0]||'#11172a'};
}

// The relief pass draws each feature at a specified height, metalness and
// emission. A bright reflection in the albedo cannot turn into a bump.
export function paintFieldPanel(c,design,data=false){
  const {frame,symbol,grid,deep,wire,trim,ground}=design;
  const base=data?'rgb(54 32 0)':ground,shade=data?'rgb(17 8 0)':'#091225';
  const face=data?'rgb(96 32 0)':deep,brass=data?'rgb(172 221 1)':trim;
  const rim=data?'rgb(208 185 19)':'#ffedc3',core=data?'rgb(123 18 174)':wire;
  const lit=data?'rgb(177 32 247)':'#efffff';
  const panel=new Path2D(borders[frame]);
  const path=(color,d,weight=0)=>{
    const shape=typeof d==='string'?new Path2D(d):d;
    if(weight){c.lineWidth=weight;c.strokeStyle=color;c.stroke(shape);}
    else {c.fillStyle=color;c.fill(shape);}
  };
  const rect=(color,x,y,w,h)=>{c.fillStyle=color;c.fillRect(x,y,w,h);};
  const ring=(color,x,y,r,weight=0)=>{
    c.beginPath();c.arc(x,y,r,0,Math.PI*2);
    if(weight){c.strokeStyle=color;c.lineWidth=weight;c.stroke();}
    else {c.fillStyle=color;c.fill();}
  };
  const band=(shape,center=brass)=>{
    path(shade,shape,5);path(center,shape,2);
  };
  const glass=(x,y,n)=>{
    rect(shade,x-1,y-1,n*9+2,n*9+2);
    for(let j=0;j<9;j++)for(let i=0;i<9;i++){
      const on=(grid[j]>>(8-i))&1;
      rect(on?(j<3?lit:core):face,x+i*n,y+j*n,n-.37,n-.37);
    }
  };
  c.save();c.lineJoin='round';c.lineCap='round';
  rect(base,0,0,width,height);
  for(const x of [3,88]){
    rect(brass,x,0,5,height);
    rect(shade,x+2,0,2,height);
    for(let j=0;j<8;j++)rect(face,x-3,18+j*22,11,4);
  }
  path(face,panel);path(shade,panel,6);path(brass,panel,2.1);
  for(const x of [10,86]){
    rect(core,x-1,102,2,49);
    for(const y of [26,39,173]){ring(shade,x,y,4);ring(brass,x,y,2.5);ring(rim,x-.4,y-.6,1);}
  }
  for(const y of [4,184]){
    rect(shade,0,y-3,96,10);rect(brass,0,y,96,4);rect(rim,2,y,92,1);
    rect(face,26,y-3,44,9);rect(core,32,y,32,2);
  }
  switch(frame){
    case 'dial':
      for(const d of [-1,1]){
        c.save();c.translate(48,68);c.scale(d,1);
        for(let i=0;i<15;i++){
          rect(i%3?brass:rim,-1,-39,2,i%3?5:8);
          c.rotate(Math.PI/15);
        }
        c.restore();
      }
      band('M30 118 H66 M30 158 H66 M48 24 V16');
      ring(core,48,68,31,2);
      break;
    case 'tide':
      for(const x of [28,48,68]){
        ring(shade,x,x===48?29:38,7);ring(core,x,x===48?29:38,5,1.5);
      }
      for(const y of [102,108,161]){
        c.save();c.translate(0,y);
        band('M24 0 Q36 -8 48 0 T72 0',core);c.restore();
      }
      break;
    case 'forge':
      for(const x of [16,74])for(let i=0;i<8;i++)rect(i%2?brass:rim,x,45+6*i,6,3);
      band('M34 14 V26 L46 38 H50 L62 26 V14 M25 104 H71 M36 170 V161 H60 V170');
      for(const x of [26,70])ring(core,x,34,3);
      break;
    case 'vault':
      band('M23 148 V43 A25 23 0 0 1 73 43 V148 M32 165 H64');
      for(const x of [18,77])for(const y of [96,153]){
        rect(brass,x-4,y,9,5);rect(rim,x-4,y,9,1);
      }
      path(core,'M30 108 H66 M30 113 H66',1.8);
      break;
    case 'vine':
      band('M48 97 V112 M48 108 Q33 96 24 106 Q32 117 48 108 Q65 94 72 106 Q65 117 48 108',core);
      path(core,'M48 159 Q55 162 48 174 Q41 162 48 159 M48 36 Q60 28 48 18 Q36 28 48 36');
      break;
    default:
      band('M32 36 L48 17 64 36 M26 115 L48 99 70 115 M35 159 48 173 61 159',core);
      path(brass,'M18 45 29 36 18 67Z M78 45 67 36 78 67Z');
  }
  ring(shade,48,68,30);
  ring(brass,48,68,29,1.6);ring(face,48,68,25,1.5);
  if(symbol){
    c.save();c.translate(48,68);
    path(core,symbol,3);
    path(lit,symbol,.9);
    c.restore();
  }else glass(30,50,4);
  if(!data){
    const glow=c.createRadialGradient(48,68,0,48,68,41);
    glow.addColorStop(0,wire+'28');glow.addColorStop(1,wire+'00');
    ring(glow,48,68,41);
  }
  rect(shade,29,118,38,38);rect(brass,30,119,36,36);
  glass(32,121,32/9);
  c.restore();
}

// Tangent-space normals and short-range occlusion use the actual engraved
// heights. A planar edge needs no special UV wrapping at the panel corners.
export function carvePanel(channels,w=width,h=height){
  const relief=new Uint8ClampedArray(w*h*4),finish=new Uint8ClampedArray(w*h*4);
  const heightAt=(x,y)=>channels[4*(Math.max(0,Math.min(w-1,x))+Math.max(0,Math.min(h-1,y))*w)];
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const i=4*(x+y*w),base=channels[i],metal=channels[i+1],emission=channels[i+2];
    let occlusion=0;
    const dx=(heightAt(x-1,y)-heightAt(x+1,y))*.006;
    const dy=(heightAt(x,y-1)-heightAt(x,y+1))*.006;
    const factor=127.5/Math.sqrt(1+dx*dx+dy*dy);
    for(const step of [1,3]){
      const weight=step===1?.146:.071;
      occlusion+=weight*(Math.max(0,heightAt(x-step,y)-base)+Math.max(0,heightAt(x+step,y)-base)
        +Math.max(0,heightAt(x,y-step)-base)+Math.max(0,heightAt(x,y+step)-base));
    }
    relief[i]=127.5+factor*dx;relief[i+1]=127.5+factor*dy;
    relief[i+2]=Math.max(60,255-occlusion);relief[i+3]=base;
    finish[i]=212-.68*metal-.32*emission;
    finish[i+1]=metal;finish[i+2]=emission;finish[i+3]=255;
  }
  return {relief,finish};
}

export function fieldPanel(arena,doc=globalThis.document){
  if(!arena.universe||!doc?.createElement||typeof Path2D==='undefined')return null;
  const key=arena.universe+'|'+arena.accent;
  if(cache.has(key))return cache.get(key);
  const design=panelDesign(arena.universe,arena.accent);
  if(!design)return null;
  const canvas=doc.createElement('canvas');
  canvas.width=width;canvas.height=height;
  const c=canvas.getContext('2d',{willReadFrequently:true});
  if(!c)return null;
  paintFieldPanel(c,design);
  const albedo=c.getImageData(0,0,width,height).data;
  const side=albedo.slice();
  for(let i=0;i<side.length;i+=4){
    side[i]*=.71;side[i+1]*=.74;side[i+2]*=.79;
  }
  paintFieldPanel(c,design,true);
  const channels=c.getImageData(0,0,width,height).data;
  let packed;
  const result={width,height,albedo,frame:design.frame,
    faces:[albedo,side].map(data=>({width,height,pixels:new Uint32Array(data.buffer)})),
    get maps(){return packed??=carvePanel(channels);}};
  if(cache.size>=8)cache.delete(cache.keys().next().value);
  cache.set(key,result);
  return result;
}
