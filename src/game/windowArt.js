import { roofTile } from './windowRoutes.js';
import { dies } from './sealDecks.js';
import { sealPlaces } from './sealPlaces.js';
import { NEXUS_PATROL } from './nexusEditions.js';
import { paintPatrol,patrolPose } from './nexusPatrolArt.js';

const gold='#ffcf70',jade='#6ffce3';
function path(c,d,paint,edge,w=2){
  const p=new Path2D(d);
  if(paint){c.fillStyle=paint;c.fill(p);}
  if(edge){c.strokeStyle=edge;c.lineWidth=w;c.stroke(p);}
}
function glow(c,x,y,r,tone){
  const halo=c.createRadialGradient(x,y,0,x,y,r);
  halo.addColorStop(0,tone+'aa');halo.addColorStop(1,tone+'00');
  c.fillStyle=halo;c.fillRect(x-r,y-r,r*2,r*2);
}
function lamp(c,tone){
  path(c,'M-11 0H11L5 -5L2 -23H-2L-5 -5Z M-13 -50L0 -61L13 -50Z','#172037',tone);
  path(c,'M-10 -49H10L7 -27H-7Z',tone,'#21152c',3);
  path(c,'M0 -47V-28',null,'#fff5b4',4);
  glow(c,0,-38,37,tone);
}
function bird(c,tone){
  path(c,'M-21 -10L0 -3L19 -15L8 4L-3 10L0 3Z',tone,'#061b32');
  path(c,'M-18 -9L0 2L17 -13L2 -8Z','#ffffff');
}

// World-space effects deliberately stay outside the collision system.
export function lightDistrict(c,player,spawn,{windows:jobs,post,badge},seconds){
  if(!jobs?.anchor?.best&&!jobs?.relay?.best)return;
  c.save();
  if(jobs.anchor?.best&&spawn){
    for(const side of [-1,1]){
      c.save();c.translate(spawn.x+side*64,spawn.y+2);
      c.scale(.86,.86);lamp(c,gold);c.restore();
    }
  }
  if(badge!=null&&spawn){
    const tone=badge===0?gold:jade;
    const [,metal,mark,detail]=dies[post.id];
    c.save();c.translate(spawn.x,spawn.y);
    for(let k=0;k<12;k++){
      const a=k*Math.PI/6+seconds*.17,dx=122*Math.cos(a),dy=74*Math.sin(a);
      glow(c,dx,dy,13,tone);
      c.fillStyle=tone;c.fillRect(dx-2,dy-2,4,4);
    }
    for(const side of [-1,1]){
      c.save();c.translate(side*89,-15);
      path(c,'M-15 -28H15V8L0 19L-15 8Z','#07172a',tone);
      c.scale(.55,.55);c.translate(-24,-26);
      path(c,mark,null,metal,3);path(c,detail,null,tone);c.restore();
    }
    c.restore();
  }
  c.translate(player.x,player.y-56);
  if(jobs.anchor?.best)glow(c,0,45,43+Math.cos(seconds*2)*4,gold);
  if(jobs.relay?.best){
    for(let n=0;n<(jobs.relay.star?3:2);n++){
      const a=seconds*1.65+n*2.7;
      c.save();c.translate(49*Math.cos(a),Math.sin(a*2)*13);
      c.scale(Math.sin(a)>0?-.44:.44,.44);bird(c,jade);c.restore();
    }
  }
  c.restore();
}

export const roofCell=(x,y)=>Math.floor((x-36)/102)+Math.floor((y-48)/68)*9;
export function roofPainter(canvas,post,mode){
  const c=canvas.getContext('2d');
  const [stone,rim,mark,detail]=dies[post.id],anchor=mode==='anchor',tone=anchor?gold:jade;
  const rig=NEXUS_PATROL.find(o=>o.heroId===sealPlaces[post.id].hero).patrol;
  const sprite=document.createElement('canvas');
  sprite.width=240;sprite.height=300;
  const ink=sprite.getContext('2d');
  const tile=c.createLinearGradient(0,-32,0,32);
  tile.addColorStop(0,'#426183');tile.addColorStop(1,'#24364d');
  return (s,pose,ticks,hint)=>{
    c.clearRect(0,0,990,550);
    c.fillStyle='#0610279c';c.fillRect(0,0,990,550);
    for(let n=0;n<63;n++){
      const code=roofTile(post,mode,s,n),here=n===s.at;
      if(code==='_')continue;
      c.save();c.translate(87+(n%9)*102,82+Math.floor(n/9)*68);
      c.lineJoin='round';
      if(code==='#'){
        path(c,'M-45 3H45V37H-45Z','#11182a','#030919');
        path(c,'M-47 -29H47V10L34 16H-35L-47 10Z',stone,'#111528',4);
        c.save();c.translate(-24,-23);path(c,mark,null,rim,2.2);path(c,detail,null,rim,1.4);c.restore();
        c.fillStyle=rim;
        for(let x=-32;x<36;x+=20)c.fillRect(x,22,6,6);
      }else if(code==='x'&&!here){
        path(c,'M-48 -29H-35V29H-48Z M48 -29H35V29H48Z',stone,rim);
        path(c,'M-12 -12L12 12M-12 12L12 -12',null,'#ff838a',6);
      }else{
        path(c,'M-49 14V35L-42 41H42L49 35V14Z','#0a1525');
        path(c,'M-48 -24L-42 -30H42L48 -24V23L42 29H-42L-48 23Z',here?'#036d78':tile,here?'#d9fff6':'#7998a8',here?4:2);
        path(c,'M-42 20H42M-42 -22H42',null,'#d7efff38',2);
        if(code==='='||code==='x'){
          for(let x=-40;x<41;x+=16){c.fillStyle='#bc8d56';c.fillRect(x-5,-26,11,52);}
        }
        if(code===':'&&!anchor)path(c,'M-36 -30L0 -6L-19 2L17 29M0 -6L18 2L29 -12',null,'#ffc399',4);
        if('123'.includes(code)){
          const lit=Boolean(s.lit&(1<<(Number(code)-1)));
          c.save();c.translate(-20,25);c.scale(.85,.85);
          if(anchor)lamp(c,lit?tone:'#bcd1ec');
          else {c.translate(0,-24);bird(c,lit?tone:'#abc4de');}
          c.restore();
          c.fillStyle=lit?tone:'#101d30';c.beginPath();c.arc(22,0,20,0,Math.PI*2);c.fill();
          c.font='900 30px system-ui';c.fillStyle=lit?'#192433':'white';c.textAlign='center';c.fillText(lit?'✓':code,22,10);
        }
        if(code==='S'){
          if(s.lit===7)glow(c,0,0,58,tone);
          path(c,'M-27 -3L0 -23L27 -3H19V18H6V4H-6V18H-19V-3Z',tone,'#102038');
        }
        if(code==='*'&&!s.star){
          glow(c,0,0,47,gold);path(c,'M0 -25L8 -8L26 -7L12 6L16 23L0 14L-16 23L-12 6L-26 -7L-8 -8Z','#ffde75','#382025');
        }
        if(code==='+'&&anchor)path(c,'M-6 -19H6V-6H19V6H6V19H-6V6H-19V-6H-6Z',jade,'#0e2937');
        if(n===hint)path(c,'M-41 -23H41V22H-41Z',null,'#fcf6a5',5);
      }
      c.restore();
    }
    const {row,frame}=patrolPose(pose,ticks);
    ink.clearRect(0,0,240,300);paintPatrol(ink,rig,row,frame);
    const x=87+s.at%9*102,y=82+Math.floor(s.at/9)*68;
    c.fillStyle='#051029ac';c.beginPath();c.ellipse(x,y+15,31,9,0,0,Math.PI*2);c.fill();
    c.drawImage(sprite,x-36,y-65,72,90);
    path(c,'M'+(x-9)+' '+(y-76)+'h18l-9 9Z',gold,'#201c2b');
  };
}
