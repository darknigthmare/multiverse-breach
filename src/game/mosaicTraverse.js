import { dispatchFor } from './districtDispatch/index.js';
import { firstStreets } from './districtDispatch/firstStreets.js';

// A walkable lower road joins every block. The messenger can pass through
// balconies from below, run across them or drop straight back to the street.
export const span=432,streetWidth=9*span,exitX=streetWidth-66;
export const traverseLimit=60*90;
const stride=6.5,gravity=.55,lift=14.5;
const cache=new Map();
const clamp=(x,a,b)=>Math.max(a,Math.min(x,b));
export function traversePlan(world,west=false){
  const story=Object.hasOwn(firstStreets,world)?firstStreets[world]:dispatchFor(world);
  if(!story)return null;
  const key=(west?'west/':'east/')+world;
  if(cache.has(key))return cache.get(key);
  // Return post has three other addresses in the same architecture.
  // Keep the original address string intact for previously saved runs.
  const code=west?[...story.street].map((c,k)=>
    story.back.includes(String(k>>1))?c.toUpperCase():c.toLowerCase()).join(''):story.street;
  const dir=west?-1:1;
  let index=0;
  const blocks=Array.from({length:9},(_,i)=>{
    const at=i*span+span/2,token=code[i*2],kind=token.toLowerCase(),level=Number(code[i*2+1]);
    const address=token===kind?-1:west?2-index++:index++;
    const y=459-level*28;
    const rise='ntkoxc'.includes(kind)?132:'jvlmds'.includes(kind)?116:100;
    const rail=y-rise,half='gbqsa'.includes(kind)?115:91;
    return {i,kind,at,level,y,rail,half,address,bit:address<0?0:1<<address};
  });
  const stops=blocks.filter(block=>block.bit);
  if(west)stops.reverse();
  const result={world,dir,west,code,blocks,stops,startX:west?exitX:66,endX:west?66:exitX};
  cache.set(key,result);
  return result;
}

export function streetY(plan,x){
  const u=(x-span/2)/span,i=Math.floor(u);
  if(i<0)return plan.blocks[0].y;
  const a=plan.blocks[i],b=plan.blocks[i+1];
  if(!b)return a.y;
  // 240 pixels of flat pavement, 192 pixels of continuous ramp.
  return a.y+(b.y-a.y)*clamp((x-a.at-120)/192,0,1);
}

export const traverseStart=plan=>({
  x:plan.startX,y:streetY(plan,plan.startX),vx:0,vy:0,face:plan.dir,step:0,on:-1,coyote:0,
  tick:0,buffer:0,held:false,mask:0,boost:0,perfect:0,finish:false
});

export function traverseKey(horizontal,jump){
  return (horizontal<0?1:horizontal>0?2:0)+(jump?3:0);
}
export function runTraverse(plan,s,key){
  if(s.finish||s.tick>=traverseLimit)return s;
  const axis=[0,-1,1][key%3];
  const held=key>=3;
  const jump=held&&!s.held;
  // A steep street costs time uphill. A downhill landing carries speed
  // through the next two strides. A jump keeps the take-off momentum.
  const slope=s.on===-1?(streetY(plan,s.x+3)-streetY(plan,s.x-3))/6:0;
  const speed=stride+(s.boost?2.5:0);
  const max=s.on===null&&axis*s.vx>0?
    clamp(Math.abs(s.vx),speed-.9,speed+.9):speed/Math.hypot(1,slope)+axis*slope*1.72;
  const axisX=axis*max;
  const a=s.on===null?.76:1.55;
  const vx=s.vx+clamp(axisX-s.vx,-a,a);
  const x=clamp(s.x+vx,23,streetWidth-23);
  let on=s.on,buffer=jump?7:Math.max(s.buffer-1,0),coyote=Math.max(0,s.coyote-1);
  let vy=s.vy,mask=s.mask,boost=Math.max(0,s.boost-1),perfect=s.perfect;
  if(buffer&&(on!==null||s.coyote)){
    vy=-lift;on=null;buffer=0;coyote=0;
  }
  const base=streetY(plan,x);
  if(on!==null&&on>=0&&Math.abs(plan.blocks[on].at-x)>plan.blocks[on].half){
    on=null;
    coyote=6;
  }
  let y=on===-1?base:s.y;
  if(on===null){
    vy+=gravity;y=s.y+vy;
    const floor=plan.blocks[Math.floor(x/span)];
    if(vy>0&&s.y<=floor.rail&&y>=floor.rail&&Math.abs(x-floor.at)<=floor.half){
      y=floor.rail;on=floor.i;
      if(floor.bit&&!(mask&floor.bit)&&Math.abs(x-floor.at)<=32){
        boost=45;perfect|=floor.bit;
      }
    }else if(y>=base){
      y=base;on=-1;
    }
  }
  if(on!==null){
    vy=0;coyote=0;
    if(on>=0&&Math.abs(x-plan.blocks[on].at)<=56)mask|=plan.blocks[on].bit;
  }
  const step=Math.abs(x-s.x)>.01?(s.step+Math.abs(x-s.x))%112:0;
  return {x,y,vx,vy,face:axis||s.face,step,on,coyote,buffer,held,mask,boost,perfect,
    tick:s.tick+1,finish:mask===7&&on===-1&&(x-plan.endX)*plan.dir>=0};
}

export const nextStop=(plan,s)=>plan.stops.find(p=>!(s.mask&p.bit))||null;
export const elapsedText=(ticks,lang='fr')=> (ticks/60).toFixed(2).replace('.',lang==='en'?'.':',')+' s';

// Predict the landing rather than drawing a fixed jump stripe. A boost,
// an interrupted approach or coming back from the right changes the arc.
export function jumpPreview(plan,s,axis=s.face){
  if(s.on===null||s.held||s.finish)return null;
  let p=runTraverse(plan,s,traverseKey(axis,true));
  const points=[];
  for(let i=0;i<78&&p.on===null;i++){
    if(i%4===0)points.push([p.x,p.y]);
    p=runTraverse(plan,p,traverseKey(axis,false));
  }
  if(p.on===null||p.on<0)return null;
  const target=plan.blocks[p.on];
  if(!target.bit||(s.mask&target.bit))return null;
  return {points,x:p.x,y:p.y,target,perfect:!!(p.perfect&target.bit)};
}

// Store just the input changes using runs of one to ten ticks. Six symbols
// encode left, right and neutral with or without a press of Jump.
const symbols='0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwx';
export function packTraverse(keys){
  let code='';
  for(let i=0;i<keys.length;){
    const key=keys[i];
    let len=1;
    while(len<10&&keys[i+len]===key)len++;
    code+=symbols[(len-1)*6+key];
    i+=len;
  }
  return code;
}
export function replayTraverse(plan,code,frames=null){
  if(!plan||typeof code!=='string'||!code.length||code.length>traverseLimit)return null;
  let s=traverseStart(plan);
  for(const token of code){
    const n=symbols.indexOf(token);
    if(n===-1)return null;
    const len=Math.floor(n/6)+1;
    if(s.tick+len>traverseLimit)return null;
    for(let i=0;i<len;i++){
      if(s.finish)return null;
      s=runTraverse(plan,s,n%6);
      if(frames)frames.push(s);
    }
  }
  return s.finish?s:null;
}
const recent=new Map();
export function checkedTraverse(world,record,west=false){
  const plan=record&&traversePlan(world,west);
  if(!plan||record.street!==plan.code)return null;
  const code=record.code,last=recent.get(plan);
  if(last&&code===last.code)return last;
  const result=replayTraverse(plan,code);
  if(!result)return null;
  const race=Object.freeze({street:plan.code,code,ticks:result.tick,perfect:result.perfect});
  recent.set(plan,race);
  return race;
}
export function traverseBest(world,old,code,west=false){
  const record=checkedTraverse(world,{street:traversePlan(world,west)?.code,code},west);
  if(!record)return null;
  return old&&old.ticks<=record.ticks?old:record;
}
