import { resolveHull, hullPose } from './nexusHullPlans.js';
import { paintHull } from './nexusHullArt.js';
import { rescueChest, rescueGauntlet, rescueGlove, rescueKnee, rescueSkirt } from './crewSentinel.js';
import { drawFieldMove, fieldMove, specialFrame } from './nexusStandInMoves.js';
import { displayedInlay } from './wardrobeInlays.js';
import { pixelPart } from './nexusStandIns.js';
import { beaconColors } from './spritePalette.js';
import { drawFallbackEnergyBlades } from './energyBladeFallback.js';

const chest = {
  runner: pixelPart([
    '...kkkkkk....',
    '.kkssnnnskk..',
    'klpppssspppk.',
    'kppmmnknmppk.',
    'kmmmdkakmmmk.',
    '.kdkkkwkkkd..',
    '..knmkkkmnk..',
    '..kdnsnsndk..',
    '..kkdddddkk..',
    '..ksnkaanks..',
    '..kmmkbbkmk..',
    '...kkkkkkk...'
  ]),
  bastion: pixelPart([
    '....kkkkkkkkk.....',
    '..kkllpppppppkk...',
    '.klppppmpppppppk..',
    'kpppppkkkpppppppk.',
    'kmmmkkssskkmmmmmk.',
    'kddkkssksskkddddk.',
    '.kknskaawksnkkdk..',
    '.kkdnkkakknndkk...',
    '..kmmmnknmmmdk....',
    '..kddmsssmmdkk....',
    '...knnnnnnnnk.....',
    '...kpskssskpk.....',
    '...kmdkakkdmk.....',
    '....kkkkkkkk......'
  ]),
  weaver: pixelPart([
    'kk.........kk',
    'klkkkkkkkkklk',
    '.kpppllllppk.',
    '.kmpkksskpmk.',
    '..kmknwnkmk..',
    '..kmknaakmk..',
    '...kdkkkdk...',
    '...ksnpnsk...',
    '...knkaknk...',
    '..kkmdkdmkk..',
    '..kppkskppk..',
    '.kpmkssskmpk.',
    '.kmdknnnkdmk.',
    'kkdk.kak.kdkk',
    '.kk..kbk..kk.',
    '......k......'
  ]),
  drifter: pixelPart([
    '.kkkkkkkkkkk.',
    'kllpppppppmmk',
    'kppmkkkmmppmk',
    'kmnkawwkknmdk',
    '.kdnkaaknndk.',
    '..kkdkkkdkk..',
    '...ksnnnsk...',
    '..kssnnnssk..',
    '...kkkkkkk...'
  ]),
  crawler: pixelPart([
    '....kkkkkkkkkkkk....',
    '..kklllpppppppppkk..',
    '.kpppmmppmmppmmmmpk.',
    'kmmkkmmkknnkmmkkmmmk',
    'kmdknskdkaakdksnkdmk',
    '.kkkknnkknnkknnkkkk.',
    '....kkkdmdmdkkk.....',
    '......kkkkkkk.......'
  ])
};
const boot = pixelPart([
  '.kkkk..',
  'klppk..',
  'kmmmk..',
  'kdnskk.',
  'kddmmmk',
  '.kkkkkk'
]);
const fist = pixelPart(['.kkk.', 'klppk', 'kpmmk', 'knssk', 'kdddk', '.kkk.']);
const pauldron = pixelPart([
  '..kkkkk..',
  '.kllpppk.',
  'klpppppmk',
  'kpmkkkmmk',
  'kmknankdk',
  '.kdknkdk.',
  '..kkkkk..'
]);
const fin = pixelPart([
  '..kk.',
  '.klk.',
  '.kpk.',
  'kpmk.',
  'kpmk.',
  'kmdk.',
  'kmdk.',
  '.kdk.',
  '..kk.'
]);
const tank = pixelPart([
  '.kkk.', 'kssnk', 'klppk', 'kmmdk', 'kdnsk', 'kaabk', 'kmmmk', 'kmddk', 'kssnk', '.kkk.'
]);
const crest = pixelPart(['..k..', '.kak.', 'kawkk', '.kbk.', '..k..']);

// Four values for the same enamel pair keep the edge, armour plate, bevel
// and recess legible. The face light and steel never change with a swatch.
const materials = new Map();
function mix(a, b, t) {
  const values = [1,3,5].map(i => {
    const channel = hex => parseInt(hex.slice(i,i+2),16);
    return Math.round(channel(a)*(1-t)+channel(b)*t).toString(16).padStart(2,'0');
  });
  return '#' + values.join('');
}
function paintFor(suit, actor) {
  const { primaryColor: p, secondaryColor: d } = beaconColors(actor, suit.colors);
  const inlay=displayedInlay(actor);
  const a = suit.enamel;
  const key = p+d+a+(inlay?.stamp||'');
  if (!materials.has(key)) {
    if (materials.size >= 256) materials.delete(materials.keys().next().value);
    materials.set(key, {
      k: '#0a1224', n: '#3b4964', s: '#94abc4', w: '#f4ffff',
      thread:inlay?.thread,cloth:inlay?.cloth,
      a, b: mix(a, '#121936', .52), p, d, m: mix(p,d,.48), l: mix(p,'#ffffff',.58)
    });
  }
  return materials.get(key);
}

// Snap every edge to the same grid so adjoining armour plates never have
// subpixel gaps. No sprite URL, external texture or canvas readback here.
function brushes(ctx, unit, material) {
  const edge = n => Math.round(unit*n);
  const tile = (colour, x, y, w=1, h=1) => {
    const left = edge(x), top = edge(y);
    ctx.fillStyle = material[colour];
    ctx.fillRect(left, top, edge(x+w)-left, edge(y+h)-top);
  };
  const stamp = (part, x, y, mirror=false) => {
    const left = x-Math.floor(part.width/2);
    for (const [c,dx,dy,w] of part.spans) {
      tile(c, left+(mirror ? part.width-dx-w : dx), y+dy, w);
    }
  };
  // Join a pair of articulated sockets on the pixel grid.
  const link = (x, y, x2, y2, thick=3, colour='n') => {
    const dx=x2-x, dy=y2-y;
    const steps=Math.max(1,Math.abs(dx),Math.abs(dy));
    for (const rim of [1,0]) {
      const size=thick+2*rim, off=Math.floor(size/2);
      for (let i=0;i<=steps;i++) tile(rim?'k':colour,
        x+Math.round(dx*i/steps)-off, y+Math.round(dy*i/steps)-off, size, size);
    }
  };
  return {tile,stamp,link};
}

const gait = [[5,0],[3,0],[0,0],[-3,0],[-5,0],[-3,-2],[0,-4],[3,-3]];
const float = [0,-1,-2,-1,0,1,1,0];
const reach = [6,8,7,5,3,1,0,3];
export const crewRows = [
  ['idle',7],['run',4],['jump',7],['attack',3],['special',4],['defense',7],['hit',7],['dead',7]
];
export const crewGrid = { width:112, height:64, x:56, y:56, frames:8 };

function posture(actor, time, gear) {
  const t = Number.isFinite(time) ? Math.max(0, time) : 0;
  const state = actor.state || 'idle';
  const moving = ['walk','run','dash','move'].includes(state);
  const attack = ['attack','special','super','cast','support'].includes(state);
  const guarding = ['defense','guard','block','parry'].includes(state);
  const stagger = ['hit','hurt','stun'].includes(state);
  const down = ['dead','defeat','ko'].includes(state);
  const airborne = ['jump','fall','air'].includes(state);
  const special=state==='special' || state==='super' || state==='cast';
  const phase = down ? 0 : special ? specialFrame(actor,t)
    : Math.floor(t/(attack ? 3 : moving && state!=='walk' ? 4 : 7))%8;
  const stride = moving ? gait[phase][0] : 0;
  const lift = moving ? -(phase%2) : float[phase] - (airborne ? 2 : 0);
  const lean = stagger ? -3 : moving ? 2 : attack ? Math.round(reach[phase]/3) : 0;
  const pose={state, moving, attack, guarding, stagger, down, airborne, phase, stride, lift, lean, special};
  if (special) Object.assign(pose,fieldMove(gear,phase));
  return pose;
}

function legs(b, pose, wide, rescue) {
  const {stamp, link, tile} = b;
  const {moving, phase, airborne, guarding, lift, lean} = pose;
  for (const side of [-1,1]) {
    const [travel, raise] = moving ? gait[(phase+(side===1?4:0))%8] : [0,0];
    const hip=side*(wide ? 3 : 2);
    const foot=hip+travel+side*(guarding || airborne ? 3 : 1);
    const ground=raise-(airborne && side===1 ? 4 : 0);
    const knee=hip+Math.round(travel/2)+(guarding ? 3 : 1);
    const ky=-8+ground+(guarding ? 2 : 0);
    link(lean+hip,-12+lift+(guarding ? 3 : 0),knee,ky,wide ? 4 : 3,'d');
    link(knee,ky,foot,ground-4,2);
    stamp(boot,foot+1,ground-6);
    tile('s',knee-1,ky-1,3,2);
    tile(side===1?'p':'m',knee-1,ky,3,2);
    if(rescue)stamp(rescueKnee,knee,ky-2);
  }
}

function struts(b, pose, y) {
  const {link, tile} = b;
  for (const pair of [-1,1]) for (const s of [-1,1]) {
    const [step,raise]=pose.moving ? gait[(pose.phase+(pair*s===1?4:0))%8] : [0,0];
    const foot=s*(pair===1?15:7)+Math.round(step*.65);
    const knee=s*(pair===1?12:5)+Math.round(step/2);
    const ky=y+5+raise;
    link(pose.lean+5*s,y+4,knee,ky,2,'m');
    link(knee,ky,foot,raise-2,2);
    tile('k',knee-2,ky-2,5,5);
    tile(pair===1?'p':'m',knee-1,ky-1,3,3);
    tile('l',knee-1,ky-1,2);
    tile('k',foot-2,raise-2,5,2);
    tile('s',foot-1,raise-2,3);
  }
}

// Equipment moves with the central plate. The front tools on the crawlers
// have a separate reach so the legs remain planted during a strike.
function equipment(b, gear, x, y, pose) {
  const {tile,stamp,link}=b;
  const sway=pose.lift, swing=pose.stride;
  switch (gear) {
    case 'signal':
      stamp(tank,x-6,y-2);
      tile('k',x-11,y-6,5,2);
      tile('a',x-12,y-7,4);
      tile('a',x-10,y-4,2);
      break;
    case 'fan':
      for (const s of [-1,1]) {
        stamp(fin,x+s*8,y-6,s===1);
        stamp(fin,x+s*11,y-3+sway,s===1);
        stamp(fin,x+s*14,y+1+sway,s===1);
      }
      break;
    case 'pistons':
      for (const s of [-1,1]) {
        stamp(tank,x+s*8,y-5);
        stamp(tank,x+s*12,y-2+sway);
      }
      break;
    case 'arc':
      stamp(fin,x-7,y-4);
      stamp(fin,x-10,y-1);
      break;
    case 'tandem':
      stamp(tank,x-6,y-3);
      stamp(tank,x-9,y+sway);
      break;
    case 'moons':
      for (const s of [-1,1]) {
        stamp(crest,x+s*(12+sway),y-6-s*sway);
        stamp(crest,x+s*(14-sway),y+5+s*sway);
      }
      break;
    case 'streamer':
      for (let i=0;i<5;i++) {
        const h=y+1+i-Math.abs(swing)+Math.round(float[(pose.phase+i)%8]/2);
        tile('k',x-7-2*i,h-1,4,5);
        tile('a',x-7-2*i,h,3,2);
        tile('b',x-7-2*i,h+2,3);
      }
      break;
    case 'shell':
      stamp(tank,x-9,y-3);
      link(x-11,y+2,x-13,y+9,5,'p');
      stamp(pauldron,x-13,y+6);
      break;
    case 'stacks':
      for (const s of [-1,1]) {
        stamp(tank,x+s*9,y-8);
        stamp(fin,x+s*12,y-7,s===1);
      }
      break;
    case 'pincer':
      stamp(fin,x-8,y-9);
      stamp(fin,x-11,y-6);
      break;
    case 'vent':
      stamp(tank,x-8,y-12);
      stamp(tank,x-11,y-9);
      tile('a',x-12,y-12+sway,2,2);
      break;
    case 'coil':
      for (const s of [-1,1]) {
        link(x+s*7,y+1,x+s*11,y-10,1,'p');
        stamp(crest,x+s*11,y-13+sway);
      }
      break;
    case 'pack':
      stamp(pauldron,x-8,y-4);
      stamp(tank,x-10,y+1);
      break;
    case 'radar':
      for (const s of [-1,1]) {
        link(x+s*3,y+1,x+s*12,y-3-s*sway,2,'m');
        tile('a',x+s*12-1,y-4-s*sway,3,2);
      }
      break;
    case 'sail':
      for (const s of [-1,1]) {
        stamp(fin,x+s*10,y-8+s*sway,s===1);
        stamp(fin,x+s*13,y-5+s*sway,s===1);
        stamp(fin,x+s*16,y-2+s*sway,s===1);
      }
      break;
    case 'magnets':
      for (const s of [-1,1]) {
        link(x+s*7,y,x+s*12,y+5+s*sway,3,'d');
        stamp(pauldron,x+s*12,y+3+s*sway);
      }
      break;
    case 'briar':
      for (let i=0;i<3;i++) stamp(fin,x-7-i*3,y-6+i*2+sway);
      break;
    case 'arch':
      for (const s of [-1,1]) {
        link(x+s*7,y-4,x+s*10,y+5,1,'p');
        stamp(crest,x+s*10,y+3+s*sway);
      }
      break;
    case 'feathers':
      for (let i=0;i<3;i++) stamp(fin,x-7-i*3,y-8+i*3+sway);
      stamp(crest,x+10,y-6-sway);
      break;
  }
}

function forearm(b, pose, suit, side, x, y) {
  const {stamp,tile,link} = b;
  const heavy = suit.build==='bastion', floating = suit.build==='weaver' || suit.build==='drifter';
  const sx=x+side*(heavy?8:5), sy=y+3;
  const strike=pose.attack && side===1;
  const hx=strike ? sx+4+(pose.extension ?? reach[pose.phase])
    : pose.special ? sx-2-Math.round(pose.extension/2)
    : pose.guarding ? x+(side===1 ? 8 : 3)
    : sx+side*(heavy ? 3 : 2)+Math.round(pose.stride*side*.7);
  const hy=strike ? sy+(pose.pitch ?? -1)
    : pose.special ? sy+3-Math.round(pose.pitch/2)
    : pose.airborne ? sy-2+side*2
    : pose.guarding ? sy+(side===1 ? -2 : 1)
    : sy+(heavy?8:floating?4:7)+Math.round(pose.lift*side*.5);
  if (!floating) {
    if (pose.special) {
      // The elbow opens as the hand moves out. The rear arm counters the
      // thrust, while the bracer stays between the hinge and the glove.
      const bend=Math.max(1,5-Math.floor(Math.hypot(hx-sx,hy-sy)/3));
      const ex=Math.round((sx+hx)/2)-side,ey=Math.round((sy+hy)/2)+bend;
      link(sx,sy,ex,ey,heavy?4:2,'n');
      link(ex,ey,hx,hy,heavy?5:3,side===1?'m':'d');
      tile('s',ex-1,ey-1,3,2);
      tile('a',ex,ey);
    } else link(sx,sy,hx,hy,heavy?4:2,'n');
    if (heavy) stamp(pauldron,sx,sy-4);
    else {
      tile('k',sx-2,sy-2,5,5);
      tile('m',sx-1,sy-1,3,3);
      tile('l',sx-1,sy-1,3);
    }
  } else {
    tile('a',sx-1,sy,2,2);
  }
  stamp(pose.rescue?(heavy?rescueGauntlet:rescueGlove):(heavy?pauldron:fist),hx,hy-2);
  if (floating) tile('a',hx-1,hy,3,2);
  return [hx,hy];
}

function tool(b, gear, x, y, pose) {
  const {link,stamp,tile}=b;
  const extend=pose.attack ? (pose.extension ?? reach[pose.phase]) : 0;
  const fx=x+11+extend, fy=y+1-(pose.guarding?4:0)+(pose.pitch || 0);
  link(x+6,y+3,fx,fy,3,'m');
  if (gear==='pincer') {
    for (const s of [-1,1]) {
      link(fx,fy,fx+3,fy+s*3,1,'p');
      tile('s',fx+3,fy+s*3,3);
      tile('l',fx+6,fy+s*2);
    }
  } else if (gear==='vent') {
    tile('k',fx-1,fy-3,6,7);
    tile('s',fx,fy-2,4,5);
    tile('n',fx+1,fy-2,2,5);
    tile('b',fx+4,fy-1,2,3);
    tile('a',fx+4,fy,2);
  } else if (gear==='coil') {
    stamp(crest,fx+1,fy-2);
    tile('w',fx+4,fy,pose.attack?6:1);
  } else {
    stamp(pauldron,fx,fy-3);
    tile('a',fx+4,fy-1,2,2);
  }
  return [fx+4,fy];
}

// The five crew builds have different torso lengths. Clip the embroidery
// against the stamped chest, before the front limb and the helmet.
function chestInlay(tile,part,x,y,actor){
  const item=displayedInlay(actor);
  if(!item)return;
  const left=x-Math.floor(part.width/2);
  const offset=Math.max(2,Math.floor((part.height-5)/2));
  for(const [ink,dx,dy,w] of part.spans){
    if(dy<offset || dy>=offset+5 || ink==='k')continue;
    for(let i=0;i<w;i++){
      const column=left+dx+i-x+2;
      if(column>=0 && column<5)tile(item.mark[dy-offset]&(16>>column)?'thread':'cloth',left+dx+i,y+dy);
    }
  }
}

const noInk={tile(){},stamp(){},link(){}};

function figure(ctx, unit, suit, actor, pose, brush, layer, dressing) {
  const {stamp,tile} = brush;
  const {build,gear,helm} = suit;
  const up = build==='weaver', hovering = up || build==='drifter', crawler=build==='crawler';
  const x = pose.lean;
  const y = (crawler ? -16 : build==='drifter' ? -22 : -24)
    + pose.lift + (pose.guarding ? (hovering ? 1 : 3) : 0) + (pose.stagger ? 1 : 0);
  const accessory=dressing?.(x,y);
  accessory?.(false);
  if(layer==='gear' || layer==='all')equipment(brush,gear,x,y,pose);
  if(layer==='gear')return;
  // For the isolated effect pass, resolve the very same moving hand socket
  // with no ink. Runtime always draws all three layers in a single pass.
  let hx,hy;
  if(layer==='effects'){
    [hx,hy]=crawler ? tool(noInk,gear,x,y,pose) : forearm(noInk,pose,suit,1,x,y);
  } else {
    if (hovering) {
      if (up) {
        // Detached robe panels trail the body in the direction of travel.
        for (const s of [-1,1]) {
          stamp(fin,x+s*4-pose.stride,y+9,s===-1);
          stamp(fin,x+s*8-Math.round(pose.stride/2),y+7+s*pose.lift,s===1);
        }
      } else {
        for (const s of [-1,1]) {
          stamp(tank,x+s*5,y+2);
          tile('a',x+s*5-1,y+12,3,2);
          tile('w',x+s*5,y+13,1,1+(pose.phase%3));
        }
      }
      stamp(crest,x-Math.round(pose.stride/2),y+(up?16:13));
    } else if (crawler) struts(brush,pose,y);
    else legs(brush,pose,build==='bastion',pose.rescue);
    if(pose.rescue)rescueSkirt(brush,suit,pose,x,y);
    if (!crawler) forearm(brush,pose,suit,-1,x,y);
    stamp(pose.rescue?rescueChest[build]:chest[build],x,y);
    chestInlay(tile,chest[build],x,y,actor);
    accessory?.(true);
    [hx,hy] = crawler ? tool(brush,gear,x,y,pose) : forearm(brush,pose,suit,1,x,y);
    const headX=x+(pose.stagger ? -2 : pose.moving ? 2 : 1);
    stamp(helm,headX,y-helm.height+2+(pose.guarding?1:0));
    if(layer==='body')return;
  }

  if (pose.guarding) {
    for (let i=-3;i<=3;i++) {
      const col=x+(crawler?18:12)-Math.abs(i);
      tile('b',col,hy+i*3,3,3);
      tile('a',col+2,hy+i*3,1,3);
    }
  } else if (pose.attack) {
    if(pose.special)drawFieldMove(brush,gear,x,y,hx,hy,pose.phase);
    if (gear==='arc' || gear==='tandem') {
      // Keep the existing single/twin energy hit cues for these two slots.
      ctx.save();
      ctx.translate(Math.round(hx*unit),Math.round(hy*unit));
      ctx.scale(unit*.58,unit*.58);
      drawFallbackEnergyBlades(ctx,actor.weaponType,actor.weaponColor);
      ctx.restore();
    } else if(!pose.special) {
      const spark=hx+4+pose.phase%3;
      tile('a',spark,hy-2,2,5);
      tile('a',spark-2,hy,6);
      tile('w',spark,hy,2);
    }
  } else if (pose.stagger) {
    tile('w',x-11,y-6,4);
    tile('w',x-9,y-8,1,5);
    tile('a',x-13,y-3,2,2);
  }
}

function reviewTag(ctx,x,y,width,height) {
  const font = Math.max(5,Math.min(10,Math.floor(height*.72)));
  const w = Math.min(width,Math.round(font*8.6));
  ctx.fillStyle = '#0a1224';
  ctx.fillRect(x-w/2,y-height/2,w,height);
  ctx.fillStyle = '#ffd896';
  ctx.beginPath();
  ctx.arc(x-w*.41,y,Math.max(1,font*.19),0,Math.PI*2);
  ctx.fill();
  ctx.textAlign='center';
  ctx.textBaseline='middle';
  ctx.font=`bold ${font}px monospace`;
  ctx.fillText('ART PENDING',x+w*.05,y+.5,Math.max(1,w*.78));
}

// Shared between portraits and the field. 48 RGBA cells occupy at most 9 MiB.
const hullFrames=new Map();
function hullFrame(actor,suit,time,portrait=false){
  const item=resolveHull(actor,actor?.sentinelId);
  if(!item||item.gear!==suit.gear||!globalThis.document?.createElement)return null;
  const {row,frame}=portrait?{row:0,frame:0}:hullPose(actor,time);
  const colors=actor.spritePalette?.colors;
  const key=[item.id,row,frame,colors?.primaryColor,colors?.secondaryColor].join('/');
  if(!hullFrames.has(key)){
    const c=document.createElement('canvas');
    c.width=240;c.height=200;
    paintHull(c.getContext('2d'),item,row,frame,'all',colors);
    if(hullFrames.size>=48)hullFrames.delete(hullFrames.keys().next().value);
    hullFrames.set(key,c);
  }
  return hullFrames.get(key);
}

export function drawStandInPortrait(ctx,x,y,width,height,suit,actor) {
  const unit=Math.min(width/21,height/19);
  const center=Math.round(x+width/2);
  const block=Math.max(7,Math.min(13,height*.2));
  ctx.save();
  ctx.beginPath();
  ctx.rect(x,y,width,height);
  ctx.clip();
  ctx.fillStyle='#13243b';
  ctx.fillRect(x,y,width,height);
  const hull=hullFrame(actor,suit,0,true);
  if(hull){
    const shift=suit.build==='crawler'?30:suit.build==='drifter'?-8:0;
    const size=Math.max(width,height);
    ctx.drawImage(hull,69,21+shift,82,82,center-size*.5,y,size,size);
    reviewTag(ctx,center,y+height-block/2,width,block);
    ctx.restore();
    return true;
  }
  ctx.save();
  ctx.translate(center,Math.round(y+(height-block-suit.helm.height*unit)*.5));
  const {stamp,tile}=brushes(ctx,unit,paintFor(suit,actor));
  for (const i of [-1,1]) {
    tile('m',i*9,2,1,5);
    tile('a',i*9,8,1,1);
  }
  const rescue=actor?.sentinelId===('nexus-sentinel-v1:'+suit.gear) && !actor.sourceLocked && !actor.sourceSceneId;
  stamp(rescue?rescueChest[suit.build]:chest[suit.build],0,suit.helm.height-2);
  chestInlay(tile,chest[suit.build],0,suit.helm.height-2,actor);
  stamp(suit.helm,0,0);
  ctx.restore();
  reviewTag(ctx,center,y+height-block/2,width,block);
  ctx.restore();
  return true;
}

// Distance to the leftmost support when the suit lies on its side.
const fallenHeight = {
  signal: 12, fan: 16, pistons: 15, arc: 12, tandem: 11,
  moons: 16, streamer: 15, shell: 17, stacks: 15, pincer: 17,
  vent: 17, coil: 17, pack: 12, radar: 14, sail: 18, magnets: 16,
  briar: 17, arch: 12, feathers: 15
};

export function drawNexusStandIn(ctx,x,y,suit,actor,time,facing,height,garment) {
  if (!Number.isFinite(height) || height<=0) return;
  const unit=height/47;
  const pose=posture(actor,time,suit.gear);
  ctx.save();
  ctx.translate(Math.round(x),Math.round(y));
  ctx.save();
  ctx.scale(facing<0?-1:1,1);
  ctx.fillStyle='rgba(6,14,30,.32)';
  ctx.beginPath();
  ctx.ellipse(0,0,unit*(suit.build==='crawler'?16:10),unit*1.7,0,0,Math.PI*2);
  ctx.fill();
  const dressing=garment && actor.mantleId && !pose.down
    ? (cx,cy)=>garment(ctx,actor,suit,time,cx,cy,unit) : undefined;
  const hull=hullFrame(actor,suit,time);
  if(hull){
    const scale=height/188;
    ctx.drawImage(hull,-108*scale,-182*scale,240*scale,200*scale);
  }else paintCrew(ctx,unit,suit,actor,pose,'all',dressing);
  ctx.restore();
  // Draw the review notice in screen space, independent of facing and KO.
  const top = pose.down ? 42 : suit.build==='crawler' ? 35 : 44;
  reviewTag(ctx,0,-Math.round(top*unit),height*.85,Math.max(7,Math.min(13,6*unit)));
  ctx.restore();
}

function paintCrew(ctx,unit,suit,actor,pose,layer,dressing){
  pose.rescue=actor?.sentinelId===('nexus-sentinel-v1:'+suit.gear) && !actor.sourceLocked && !actor.sourceSceneId;
  if (pose.down) {
    const extent=fallenHeight[suit.gear];
    ctx.translate((suit.build==='crawler'?13:17)*unit,-extent*unit);
    ctx.rotate(-Math.PI/2);
  }
  figure(ctx,unit,suit,actor,pose,brushes(ctx,unit,paintFor(suit,actor)),layer,dressing);
}

// Export original crew art only. Ground shadows and review badges belong to
// the game HUD, which is painted unconditionally in drawNexusStandIn above.
export function drawCrewCell(ctx,suit,skin,state,frame,layer='all',facing=1,sentinelId){
  const actor={state,spritePalette:skin,sentinelId};
  if(suit.gear==='arc' || suit.gear==='tandem'){
    actor.weaponType=suit.gear==='arc'?'lightsaber':'dual_lightsaber';
    actor.weaponColor='#7cdcff';
  }
  const row=crewRows.find(([s])=>s===state);
  const pose=posture(actor,frame*row[1],suit.gear);
  ctx.save();
  ctx.translate(crewGrid.x,crewGrid.y);
  ctx.scale(facing<0?-1:1,1);
  paintCrew(ctx,1,suit,actor,pose,layer);
  ctx.restore();
}
