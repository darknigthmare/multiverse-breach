import { NEXUS_PATROL,NEXUS_VISITS } from './nexusEditions.js';
import { paintPatrol,patrolPose } from './nexusPatrolArt.js';
import { decks,deliveries,holdTime } from './sealFight.js';
import { sealDeck } from './sealDecks.js';
import { sealPlaces } from './sealPlaces.js';

export function insignia(post,mode){
  const first=mode==='anchor',tone=first?'#ffcd79':'#9af6ea';
  const rim=first?'M48 4 84 22V54L48 88 12 54V22Z':'M48 6 62 20 85 23 78 46 86 65 61 67 48 86 35 67 10 65 18 46 11 23 34 20Z';
  return '<svg xmlns="http://www.w3.org/2000/svg" width="288" height="336" viewBox="0 0 96 112">'+
    '<path d="M25 42H71V106L48 92 25 106Z" fill="'+post.color+'" stroke="#061023" stroke-width="4"/>'+
    '<path d="M32 46v47l16-10 16 10V46Z" fill="#192d46"/>'+
    '<path d="'+rim+'" fill="#0b1c34" stroke="'+tone+'" stroke-width="5"/>'+
    '<circle cx="48" cy="43" r="26" fill="#183249" stroke="'+post.color+'" stroke-width="2"/>'+
    '<path transform="translate(24 19)" d="'+post.note.mark+'" fill="none" stroke="'+tone+'" stroke-linecap="round" stroke-width="3"/></svg>';
}

function shape(c,fill,path,edge,width=1){
  const d=new Path2D(path);
  if(fill){c.fillStyle=fill;c.fill(d);}
  if(edge){c.lineWidth=width;c.strokeStyle=edge;c.stroke(d);}
}
function pose(f){
  return f.stun?'hit':f.guard?'defense':f.swing?f.heavy?'special':'attack':
    f.deck<0?'jump':f.wind?'special':Math.abs(f.vx)>1?'run':'idle';
}
function fighter(c,s,f,enemy,rig,cache,reduced,medal){
  const color=enemy?'#ff887d':'#7dfff1';
  const {row,frame}=patrolPose(pose(f),s.tick);
  const id=enemy+'-'+row+frame;
  if(!cache.has(id)){
    const sheet=document.createElement('canvas');
    sheet.width=240;sheet.height=300;
    const brush=sheet.getContext('2d');
    paintPatrol(brush,rig,row,frame);
    if(enemy){brush.globalCompositeOperation='source-atop';brush.fillStyle='#cd0d402e';brush.fillRect(0,0,240,300);}
    cache.set(id,sheet);
  }
  c.save();c.translate(f.x,f.y);c.scale(f.dir,1);
  if(f.deck>=0){
    c.fillStyle='#031024c9';c.beginPath();c.ellipse(0,0,51,7,0,0,7);c.fill();
    c.fillStyle=color;c.fillRect(-31,-3,62,4);
  }
  if(f.guard||f.safe){
    c.beginPath();c.ellipse(0,-69,65,84,0,0,7);c.fillStyle='#79deff3d';c.fill();
    c.strokeStyle=f.safe?'#fff':color;c.lineWidth=4;c.stroke();
  }
  if(f.swing){
    const reach=f.heavy?187:128;
    c.save();c.scale(reach/128,1);
    shape(c,color+'89','M12 -130Q157 -113 124 -31Q115 -99 12 -130Z','#ffedc8',3);
    if(f.heavy)shape(c,color,'M45 -142Q154 -134 123 -6Q140 -100 45 -142Z');
    c.restore();
  }
  if(!enemy&&medal&&!reduced){
    c.fillStyle=medal==='anchor'?'#ffcd79':color;
    for(let n=0;n<6;n++)c.fillRect(-28-(s.tick+13*n)%53,-35-14*n,4,4);
  }
  c.drawImage(cache.get(id),-60,-146,120,150);
  if(medal)shape(c,medal==='anchor'?'#ffcd79':color,medal==='anchor'?'M-15 -182H15V-163L0 -152 -15 -163Z':'M0 -187 18 -168 0 -151 -18 -168Z','#071426',3);
  else shape(c,color,'M-13 -171H13L0 -156Z','#071426',3);
  if(f.wind){
    shape(c,'#af2633','M-22 -182 0 -208 22 -182 0 -156Z','#ffe4bd',3);
    c.fillStyle='#fff4c4';c.fillRect(-3,-197,6,17);c.fillRect(-3,-175,6,6);
    c.fillStyle='#ff695c';c.fillRect(-45,-151,90*f.wind/34,6);
  }
  c.restore();
}
export function createSealPainter(p){
  const cache=new Map(),hero=sealPlaces[p.post.id].hero;
  const rigs=[NEXUS_PATROL,NEXUS_VISITS].map(list=>list.find(o=>o.heroId===hero).patrol);
  const mark=new Path2D(p.post.note.mark);
  const pieces=new Map();
  return function render(c,s,mode,reduced,medal){
    const tint=p.post.color,arena=decks(p,mode,s.tick);
    c.save();c.scale(c.canvas.width/1000,c.canvas.height/520);
    c.clearRect(0,0,1000,520);
    const haze=c.createLinearGradient(0,0,0,520);
    haze.addColorStop(0,'#08142645');haze.addColorStop(.55,'#04132b7d');haze.addColorStop(1,'#071024ec');
    c.fillStyle=haze;c.fillRect(0,0,1000,520);
    if(!reduced){
      c.fillStyle=tint+'86';
      for(let n=0;n<35;n++){
        const k=n*87+s.tick*.32;
        c.fillRect((n*213+p.seed)%1000,520-k%520,2+n%3,2+n%3);
      }
    }
    // Keep an airborne silhouette and its warning in view. The camera
    // stays fixed when reduced motion is enabled.
    const top=reduced?-101:Math.min(0,s.you.y-192,s.foe.y-212);
    const bottom=reduced?600:Math.max(520,s.you.y+18,s.foe.y+18);
    const side=reduced?140:Math.max(0,66-Math.min(s.you.x,s.foe.x),Math.max(s.you.x,s.foe.x)-934);
    const zoom=Math.min(520/(bottom-top),1000/(1000+2*side));
    c.translate(500,260);c.scale(zoom,zoom);c.translate(-500,-(bottom+top)/2);
    for(const [j,deck] of [...arena.entries()].reverse()){
      const [x,y]=deck,active=mode==='relay'&&deliveries[s.delivered]===j;
      if(j===0){
        c.fillStyle='#0a1c30';c.fillRect(x-deck[2]+28,y+61,deck[2]*2-56,160);
      }else{
        const [cx,cy,r]=deck;
        for(const off of [-r+25,r-25]){
          c.fillStyle='#111f32b3';c.fillRect(cx+off-4,cy+22,8,448-cy);
          c.fillStyle=tint+'a0';c.fillRect(cx+off-1,cy+22,2,435-cy);
          c.fillStyle='#af8a57';c.fillRect(cx+off-7,cy+25,14,9);
        }
      }
      const type=mode==='duel'?'duel':['pier','first','last'][j],key=type+active;
      if(!pieces.has(key))pieces.set(key,sealDeck(p.post,type,active));
      const layer=pieces.get(key);
      c.drawImage(layer,x-layer.width/4,y-8,layer.width/2,layer.height/2);
      if(!active)continue;
      c.save();c.translate(x,y-58);
      c.fillStyle='#ffce6940';c.fillRect(-52,-120,104,178);
      shape(c,'#1d2244','M0 -46 46 0 0 46 -46 0Z','#ffe696',5);
      c.translate(-24,-24);c.strokeStyle='#ffdc87';c.lineWidth=3;c.stroke(mark);
      c.restore();c.fillStyle='#fff';c.fillRect(x-52,y-8,104*s.stamp/holdTime,8);
    }
    fighter(c,s,s.foe,true,rigs[1],cache,reduced,null);
    fighter(c,s,s.you,false,rigs[0],cache,reduced,medal);
    if(s.effect&&s.tick-s.effect.at<14){
      const {x,y,at,type}=s.effect;
      c.translate(x,y);
      const r=reduced?44:16+4*(s.tick-at);
      c.strokeStyle=type==='hurt'?'#ff7b78':type==='parry'||type==='guard'?'#66fff4':'#ffdd80';
      c.lineWidth=6;c.beginPath();c.arc(0,0,r,0,7);c.stroke();
      for(let n=0;n<9&&!reduced;n++){
        c.rotate(Math.PI*2/9);c.fillStyle=c.strokeStyle;c.fillRect(r+6,0,21,5);
      }
    }
    c.restore();
  };
}
