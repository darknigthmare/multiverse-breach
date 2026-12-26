import plans from './wardrobeInlayPlans.json' with { type: 'json' };

// These are original embroidered panels, inlaid shells and reflected edging.
// Production approval and dedicated outfit sheets remain separate. The 5x5
// stitches are also used by the articulated Nexus crew, at native pixel size.
const marks = {
  nexus:     [14,17,21,17,10], convergence:[17,17,10,4,14],
  expedition:[4,14,31,4,4], nocturne:[4,14,31,14,4], commando:[17,31,17,14,4],
  marée:     [0,2,21,8,2], horloge:[14,21,23,17,12], jardin:[1,15,21,30,16],
  néon:      [4,4,13,22,4], vapeur:[4,10,4,14,31], cadran:[14,17,21,19,14],
  train:     [17,31,17,31,17], lune:[6,8,8,9,6], soleil:[4,17,4,17,4],
  foyer:     [4,6,23,27,14], fil:[17,10,4,10,17], rune:[4,21,14,4,4],
  nœud:      [10,21,10,21,10], papier:[31,17,21,13,7], fleuve:[0,14,17,14,17],
  chant:     [4,14,31,21,4], mer:[1,7,15,0,31], lois:[4,31,14,10,17],
  cendre:    [17,10,21,10,17], facette:[4,10,17,10,4], phare:[4,31,4,4,14],
  forge:     [21,31,14,4,14], livres:[17,27,21,21,10]
};
const fibres = {
  nexus: ['#142539','#60f9ed'], convergence:['#194864','#fff8e4'],
  expedition:['#653124','#ffad43'], nocturne:['#32175b','#dfa2ff'], commando:['#1b372d','#cff883']
};
const channel = hex => [1,3,5].map(i=>parseInt(hex.slice(i,i+2),16));
export const inlayKeys = Object.freeze(['nexus','cross','convergence','expedition','nocturne','commando']);

export function planInlay(actor,key){
  const plan=actor && Object.hasOwn(plans.wearers,actor.id) && plans.wearers[actor.id];
  if(!plan || plan[0]!==actor.universe || !inlayKeys.includes(key))return null;
  const [universe,cut,station]=plan;
  const [host,base,trim]=plans.hosts[station];
  const [cloth,thread]=key==='cross'?[base,trim]:fibres[key];
  const stamp=key==='cross'?station:key;
  return {actorId:actor.id,universe,cut,key,host,cloth,thread,stamp,mark:marks[stamp]};
}
export function displayedInlay(actor){
  const item=actor?.inlay;
  if(!item || actor.sourceLocked || actor.sourceSceneId || item.actorId!==(actor.heroId||actor.id)
    || item.universe!==actor.universe || (!inlayKeys.includes(item.key) && item.key!=='badge'))return null;
  return item;
}

// Find the continuous mass of each individual animation cell. Use the densest
// vertical strip to ignore long weapons, and quantiles for airborne effects.
// Bands are clipped by the existing alpha. No writes to alpha or the outline.
function locate(data,width,x0,y0,x1,y1){
  const rows=new Uint32Array(y1-y0),cols=new Uint32Array(x1-x0);
  let count=0;
  for(let y=y0;y<y1;y++){
    let i=4*(y*width+x0);
    for(let x=x0;x<x1;x++,i+=4)if(data[i+3]>=128){
      rows[y-y0]++;cols[x-x0]++;count++;
    }
  }
  if(count<12)return null;
  const cut=(fraction)=>{
    let n=0;
    for(let y=0;y<rows.length;y++)if((n+=rows[y])>=count*fraction)return y+y0;
    return y1-1;
  };
  const top=cut(.015),bottom=cut(.985),h=1+bottom-top;
  if(h<4)return null;
  const radius=Math.min(cols.length,Math.max(3,Math.round(h*.25)));
  let start=0,end=0,max=-1,total=0;
  for(let x=0;x<cols.length;x++){
    total+=cols[x];
    if(x>=radius)total-=cols[x-radius];
    if(total>max){max=total;start=x-radius+1;end=x;}
    else if(total===max)end=x;
  }
  const cx=x0+(start+end+1)/2;
  const size=Math.max(2,Math.min(h*.36,Math.max(h*.16,count/h*.86)));
  return {cx,top,h,size};
}

// Return 0 for untouched, 1 for the dark textile, 2 for luminous stitching,
// 3 for metallic piping. Use compact panels on armour and a softer, offset
// border on day clothes. Creatures and echoes only receive light on the rim.
function panel(item,x,y){
  const a=Math.abs(x);
  if(a>.68 || y<0 || y>1.17)return 0;
  const {key,cut}=item;
  const hard=cut==='armure'||cut==='machine';
  if(y>.23 && y<.7 && a<.235){
    const row=Math.min(4,Math.floor((y-.23)*5/.47));
    const col=Math.floor((x+.235)*5/.47);
    return item.mark[row]&(16>>col)?2:1;
  }
  if(key==='badge'){
    const band=item.band;
    const flap=(band&1)?y+a*.64:y-a*.35;
    if(flap>.91 && flap<1.04 && a<.44)return 2;
    if(a>.47 || y>.87)return 0;
    if(y<.17)return (band&2)?3:2;
    if(a>.3 && (band&4))return y>.46?2:3;
    return y<.74?1:0;
  }
  if(key==='expedition'){
    const strap=Math.abs(x+.43-y*.82);
    if(strap<.15)return strap<.035?3:1;
    return y>.83 && a>.09 && a<.47?y<.93?2:1:0;
  }
  if(key==='nocturne'){
    const cape=Math.abs(a-.16-.32*y);
    if(y<.3 && a<.56)return y<.1?3:1;
    return cape<.135?(cape<.05?2:1):0;
  }
  if(key==='commando'){
    if(a>.48 || y>1)return 0;
    if(y>.76)return a<.09?2:a<.38?1:3;
    return a>.36?1:y<.2?2:0;
  }
  if(key==='cross'){
    if(y<.18)return a<.59?(a>.3?2:3):0;
    if(a>.27 && a<.48 && y<.96)return Math.floor(12*y+5*a)%4===0?2:1;
    return y>.73 && y<.86 && a<.46?2:0;
  }
  const v=y+a*.55;
  if(key==='convergence'){
    if(a>.52 || v>1.1)return 0;
    return v<.4 || (v>.82&&v<.92)?2:1;
  }
  if(hard && y<.33 && a>.36)return a<.57?1:2;
  if(v>1.02 || a>.46)return 0;
  return v<.31?3:v<.4 || v>.91?2:1;
}

export function embroiderSheet(data,width,height,layout,item){
  const cols=layout?.columns,rows=layout?.rows;
  if(!item || !Number.isInteger(cols) || !Number.isInteger(rows) || cols<1 || rows<1
      || cols>width || rows>height || width*height*4!==data.length)return 0;
  const dyes=[null,channel(item.cloth),channel(item.thread),[235,246,255]];
  const edgeOnly=['créature','écho','ensemble','mascotte'].includes(item.cut);
  let altered=0;
  for(let row=0;row<rows;row++)for(let col=0;col<cols;col++){
    const x0=Math.round(width*col/cols),x1=Math.round(width*(col+1)/cols);
    const y0=Math.round(height*row/rows),y1=Math.round(height*(row+1)/rows);
    const box=locate(data,width,x0,y0,x1,y1);
    if(!box)continue;
    const {cx,top,h,size}=box;
    const r=Math.max(1,Math.round(h*.052));
    const anchor=top+h*(item.cut==='civil'?.415:item.cut==='machine'?.3:.34);
    const start=edgeOnly?top:Math.max(y0,Math.floor(anchor));
    const limit=Math.min(y1,edgeOnly?top+h:Math.ceil(anchor+size*1.17));
    for(let y=start;y<limit;y++)for(let x=x0;x<x1;x++){
      const i=4*(y*width+x);
      if(data[i+3]<128)continue;
      let dye;
      if(edgeOnly){
        // Keep the fill intact. Different thread repeats form distinct edges.
        const inset=x-x0>=r && x1-x>r && y-y0>=r && y1-y>r;
        if(inset && data[i-r*4+3]>127 && data[i+r*4+3]>127 &&
          data[i-r*width*4+3]>127 && data[i+r*width*4+3]>127)continue;
        const t=Math.floor((x-x0+y-top)/r);
        const repeat=item.key==='badge'?3+item.band%6:inlayKeys.indexOf(item.key)+2;
        dye=item.key==='badge'?(item.mark[Math.abs(t)%5]&(1<<(Math.floor(Math.abs(t)/repeat)%5))?2:1):
          t%repeat===0?3:t%repeat===1?1:2;
      }else{
        dye=panel(item,(x+.5-cx)/size,(y+.5-anchor)/size);
        if(!dye)continue;
        // Leave warm skin, dark ink, bright highlights and transparent pixels.
        const a=data[i],b=data[i+1],c=data[i+2];
        if((a>b && b>c && c>a*.26 && a-b<95) || Math.max(a,b,c)<20 || Math.min(a,b,c)>241)continue;
      }
      const light=(data[i]*.3+data[i+1]*.6+data[i+2]*.1)/255;
      const shade=dye===1?.7+light:.78+.38*light;
      const mix=dye===1?.77:.87;
      for(let j=0;j<3;j++)data[i+j]+=mix*(dyes[dye][j]*shade-data[i+j]);
      altered++;
    }
  }
  return altered;
}

// Original A.R.C.A. keepsakes awarded alongside the research and personal
// rights. Only the immutable entitlement ID participates, never its source
// graphics, official colours or description. The count of hosts is pinned to
// this edition so adding a new atelier will not alter existing keepsakes.
const stations=['marée','horloge','jardin','néon','vapeur','cadran','train','lune','soleil','foyer',
  'fil','rune','nœud','papier','fleuve','chant','mer','lois','cendre','facette','phare','forge','livres'];
export function archiveBadge(actor,right){
  const support=planInlay(actor,'nexus');
  if(!support || !right)return null;
  let hash=0x811c9dc5;
  for(const c of right)hash=Math.imul(hash^c.charCodeAt(0),0x01000193)>>>0;
  const station=stations[hash%stations.length];
  const [host,cloth,thread]=plans.hosts[station];
  // Pairs of mirrored stitches around a central spine. The three centre
  // rows keep a visible vertical line on very small panels.
  const mark=Array.from({length:5},(_,i)=>{
    const code=(hash>>>(6+4*i))&15;
    return (code&1?17:0) | (code&2?10:0) | (code&4 || (i>0&&i<4)?4:0) | (code&8?8:0);
  });
  return {...support,key:'badge',stamp:'badge-'+right,host,cloth,thread,mark,
    band:hash>>>27};
}

// Neutral swatch for the offline atelier, in the same local coordinates as
// the panel paint. Edge-only wearers preview the repeat as thread on cloth.
export function inlaySample(item){
  let cells='';
  for(let y=0;y<24;y++)for(let x=0;x<28;x++){
    cells+=panel(item,(x+.5-14)/20,(y+.5)/20);
  }
  return cells;
}
