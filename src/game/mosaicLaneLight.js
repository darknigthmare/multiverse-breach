import { lanePoint,laneSize } from './mosaicLaneProjection.js';
import { paintLaneFloor,paintLaneArchitecture } from './mosaicLanesArt.js';
import { ink,cream,honey,mint,halo,paintLaneBuilding,gradient,rect } from './mosaicLaneBuildings.js';
import { laneTile } from './mosaicLaneGrid.js';
import { drawCitySky } from './mosaicWeatherArt.js';
import { AIR,BLOOM,REFLECTION,RELIEF } from './sceneOptics.js';
import { surfacePattern } from './stageLighting.js';

const [w,h]=laneSize;
function canvasLike(canvas,width=w,height=h){
  const copy=canvas.ownerDocument.createElement('canvas');
  copy.width=width;copy.height=height;
  return copy;
}

function silhouette(canvas,plan,building){
  const sprite=canvasLike(canvas,336,336);
  const c=sprite.getContext('2d');
  c.translate(124,270);c.lineJoin='round';
  paintLaneBuilding(c,plan,building);
  return sprite;
}

function mask(shape,x,y,size) {
  shape.moveTo(x-size,y);shape.lineTo(x,y-size*.5);
  shape.lineTo(x+size,y);shape.lineTo(x,y+size*.5);
  shape.closePath();
}

function createPaths(plan,s) {
  const bed=new Path2D(),deck=new Path2D();
  const floor=s.room<0?plan.street:plan.rooms[s.room],width=s.room<0?26:46;
  for(let y=floor.lo;y<=floor.hi;y++)for(let x=floor.lo;x<=floor.hi;x++){
    const at=laneTile(x,y),tile=floor.tiles[at];
    const open=tile==='~'||((tile==='1'||tile==='2')&&!(s.done&Number(tile)));
    const [u,v]=lanePoint(s,at);
    mask(open?bed:deck,u,v+(open?6:0),width+.3);
  }
  return {bed,deck};
}

function shadows(c,plan,s,deck,facades,clock) {
  const angle=((clock?.minute??660)-720)/720*Math.PI;
  const dir=Math.sin(angle)*.8;
  c.save();
  c.clip(deck);
  c.fillStyle=surfacePattern(c);
  c.fillRect(0,0,w,h);
  c.globalAlpha=.41-(clock?.night||0)*.15;
  for(const [b,sprite] of facades) {
    const [x,y]=lanePoint(s,b.at);
    const stamp=sprite.getContext('2d');
    stamp.resetTransform();
    stamp.globalCompositeOperation='source-in';
    rect(stamp,0,0,336,336,ink);
    c.save();
    c.translate(x,y);
    // Flatten the same roof profile on the floor, away from the city sun.
    c.transform(1,0,-dir,-.22-Math.abs(dir)*.29,0,-6);
    c.filter='blur(3px)';
    c.drawImage(sprite,-124,-270);
    c.restore();
  }
  c.restore();
}

function canalMirror(canvas,plan,s,bed,facades) {
  const mirror=canvasLike(canvas);
  const c=mirror.getContext('2d');
  c.save();c.clip(bed);
  c.globalAlpha=.68;
  for(const [b,sprite] of facades){
    const [x,y]=lanePoint(s,b.at);
    if(b.k===2)continue;
    c.save();c.translate(x,y+12);c.scale(1,-.91);
    c.drawImage(sprite,-124,-270);c.restore();
  }
  for(const x of plan.works){
    const [u,v]=lanePoint(s,laneTile(x,8));
    halo(c,u+17,v+27,37,honey);
    rect(c,u+14,v+16,6,26,cream);
  }
  c.restore();
  return mirror;
}

function buildLayout(plan,s) {
  const coordinates=at=>{
    const [x,y]=lanePoint(s,at);
    return {x,y,h:0};
  };
  if(s.room>=0)return {landmarks:[coordinates(plan.threshold)],sites:[]};
  const landmarks=plan.buildings.map(b=>coordinates(b.at));
  const sites=[];
  plan.works.forEach((x,i)=>{
    if(s.done&(1<<i))for(const y of [8,13])sites.push(coordinates(laneTile(x,y)));
  });
  return {landmarks,sites};
}

// The sky, material, projected silhouettes and mirrored bank are baked
// once per room. Sprites and markers are always drawn after lighting.
export function laneBackdrop(canvas,plan,s,clock,effects) {
  const c=canvas.getContext('2d');
  paintLaneFloor(c,plan,s);
  const {bed,deck}=createPaths(plan,s);
  const facades=s.room<0 && (effects&(RELIEF|REFLECTION))?
    plan.buildings.map(b=>[b,silhouette(canvas,plan,b)]):[];
  // Save the colour before turning these temporary canvases into shadows.
  const mirror=s.room<0 && (effects&REFLECTION)?canalMirror(canvas,plan,s,bed,facades):null;
  if(effects&RELIEF)shadows(c,plan,s,deck,facades,clock);
  for(const [,sprite] of facades)sprite.width=0;
  let floor,aperture;
  if(s.room<0){
    floor=canvasLike(canvas);floor.getContext('2d').drawImage(canvas,0,0);
    aperture=canvasLike(canvas,184,184);
  }
  paintLaneArchitecture(c,plan,s);
  const layout=buildLayout(plan,s);
  if(effects&BLOOM){
    c.save();
    c.globalCompositeOperation='screen';
    for(const {x,y} of layout.landmarks)halo(c,x+12,y-15,84,honey,'5a');
    for(const {x,y} of layout.sites)halo(c,x+17,y-30,55,mint,'62');
    c.restore();
  }
  return {canvas,plan,s,clock,effects,layout,bed,mirror,floor,aperture,
    release(){
      for(const img of [canvas,mirror,floor,aperture])if(img)img.width=0;
    }};
}

// Reveal only a small patch of street if the traveller would otherwise
// appear to be standing on a roof. The rest of the building stays opaque.
export function behindFacade(backdrop,x,y) {
  return backdrop.s.room<0 && backdrop.layout.landmarks.some(b=>
    y<b.y+Math.min((x-b.x)*.5,54-(x-b.x)*.5)-5 && y>b.y-206 && x>b.x-78 && x<b.x+147);
}
function reveal(c,backdrop,x,y){
  if(!behindFacade(backdrop,x,y))return;
  const {aperture,floor}=backdrop;
  const u=Math.round(x-92),v=Math.round(y-115);
  const a=aperture.getContext('2d');
  a.clearRect(0,0,184,184);
  a.drawImage(floor,-u,-v);
  a.save();a.globalCompositeOperation='destination-in';
  const g=a.createRadialGradient(92,92,21,92,92,91);
  g.addColorStop(0,'#000f');g.addColorStop(.58,'#000c');g.addColorStop(1,'#0000');
  rect(a,0,0,184,184,g);
  a.restore();
  c.drawImage(aperture,u,v);
}
function ripple(c,backdrop,time) {
  const {mirror,bed,plan}=backdrop;
  if(!mirror)return;
  c.save();c.clip(bed);c.globalAlpha=.8;
  for(let y=268;y<632;y+=4) {
    const shift=Math.round(3*Math.sin(time*1.72+y*.115)+Math.sin(y*.62-time*2));
    c.drawImage(mirror,0,y,w,4,shift,y,w,4);
  }
  c.globalCompositeOperation='screen';
  c.globalAlpha=.31;
  c.fillStyle=plan.biome==='volcanic'?honey:mint;
  for(let i=0;i<130;i++){
    const u=345+(31*i)%568,v=298+(71*i)%308;
    const beam=2+Math.sin(u*.39+time)*1.3+Math.sin(v*.43-time*1.45);
    c.fillRect(u-6*beam,v,11*beam,1.3);
  }
  c.restore();
}

export function paintLaneLight(c,backdrop,time,still,centres,weatherEnabled=true) {
  const {clock,layout,s,effects}=backdrop;
  if(s.room<0) {
    for(const [x,y] of centres)reveal(c,backdrop,x,y);
    ripple(c,backdrop,time);
    drawCitySky(c,clock,{x:0,y:0},layout,time,still,weatherEnabled);
  }
  if(effects&AIR) {
    const phase=clock?.phase??1;
    const tint=phase===3?'#98c4ff':phase===2?'#ff8b67':'#ffce94';
    const side=phase===2?-1:1;
    c.save();
    c.globalCompositeOperation='screen';
    const x=side<0?w-200:200;
    c.translate(x+Math.sin(time*.32)*15,0);c.scale(side,1);
    const g=gradient(c,0,h*.84,tint+(s.room>=0?'3e':'29'),tint+'00');
    for(const [a,b] of [[-80,48],[20,12],[66,67]]) {
      c.beginPath();c.moveTo(a,0);c.lineTo(a+b,0);c.lineTo(a+366+2*b,h*.84);
      c.lineTo(a+342,h*.84);c.fillStyle=g;c.fill();
    }
    c.restore();
  }
}
