import { ridgeBlocked,ridgeRoute,ridgeX,ridgeY } from '../mosaicRidges.js';

// A street has three streetlight switches, on the approaches to the
// three highest consoles. Use walking distances, not a straight line
// through the plinths. The old high walk retains its own three levers.
function distances(street,start,phase,lit){
  const {floor,neighbours}=street;
  const steps=new Int16Array(floor.length).fill(-1),q=[start];
  steps[start]=0;
  for(let i=0;i<q.length;i++)for(let d=0;d<4;d++){
    const to=neighbours[q[i]*4+d];
    if(to<0||steps[to]>=0||ridgeBlocked(street,{lit,phase},to))continue;
    steps[to]=steps[q[i]]+1;
    q.push(to);
  }
  return steps;
}

function lightSwitches(street,posts){
  const {tiles,floor,height,neighbours,initial,bridges}=street;
  const fixed=[initial,...posts.map(p=>p.at),...bridges],pads=[];
  let lit=0;
  const apart=(a,b)=>Math.abs(ridgeX(a)-ridgeX(b))+Math.abs(ridgeY(a)-ridgeY(b));
  for(let i=0;i<3;i++){
    const entry=posts[i-1]?.at??initial,phase=posts[i-1]?.phase??0,post=posts[i];
    const from=distances(street,entry,phase,lit);
    const to=distances(street,post.at,post.phase,lit);
    const length=from[post.at];
    // Water and counterweights take their feed upstream. The press,
    // fire and clock each have a local outlet beside the workshop.
    const feed={a:5,g:7,v:9,h:3,p:2,r:3,b:5,m:6,f:8,l:4}[post.code];
    lit|=post.bit;
    let best=Infinity,choice=-1;
    for(const a of tiles){
      if(from[a]<0||floor[a]===4||fixed.some(b=>apart(a,b)<2)||pads.some(b=>apart(a,b)<7))continue;
      let extra=0;
      for(let d=0;d<4;d++){
        const b=neighbours[a*4+d];
        if(b<0)extra+=3;
        else if(height[b]>height[a])extra+=1;
      }
      const detour=from[a]+to[a]-length;
      const upstream=Math.abs(12*to[a]-feed*length);
      const downstream=Math.abs(12*from[a]-(12-feed)*length);
      const score=detour*5+upstream+downstream+extra+Math.abs(height[a]-post.h)*3;
      if(score<best||score===best&&a<choice){best=score;choice=a;}
    }
    if(choice===-1)throw Error('Missing approach in '+street.world);
    pads.push(choice);
  }
  return pads;
}

// Between two repairs the open bridges are constant for each colour.
// Walk backwards from the next console in BOTH layers of the street.
// A change of colour costs one action, just like crossing a square.
// Record only the first uninterrupted walk. The player pulls each lever.
function segment(street,switches,lit,post,from,phase){
  const n=street.floor.length,total=n*2;
  const distance=new Int16Array(total).fill(-1),line=new Uint8Array(total);
  const target=new Uint16Array(total),queue=new Uint16Array(total);
  let length=0;
  function seed(at,tone){
    const i=at+tone*n;
    queue[length++]=i;distance[i]=0;target[i]=at;
  }
  if(post)seed(post.at,post.phase);
  else{seed(street.initial,0);seed(street.initial,1);}
  for(let head=0;head<length;head++){
    const i=queue[head],at=i%n,offset=i-at;
    const state={lit,phase:offset/n};
    for(let d=0;d<4;d++){
      const to=street.neighbours[at*4+d],j=offset+to;
      if(to<0||distance[j]!==-1||ridgeBlocked(street,state,to))continue;
      distance[j]=distance[i]+1;
      target[j]=target[i];
      line[j]=1+(d+2)%4;
      queue[length++]=j;
    }
    if(!switches.includes(at))continue;
    const j=at+n-offset;
    if(distance[j]!==-1)continue;
    distance[j]=distance[i]+1;
    target[j]=at;
    queue[length++]=j;
  }
  const cost=distance[from+phase*n];
  if(cost<0)throw Error('Missing lantern route in '+street.world);
  return {lit,line,target,cost};
}

// Every repaired console fixes both the departure square and colour
// of the next stage. Optimal paths for these stages can be concatenated.
export function lanternGuide(street,posts){
  let from=street.initial,phase=0,lit=0,par=1;
  const stages=[],switches=lightSwitches(street,posts);
  for(const post of [...posts,null]){
    const stage=segment(street,switches,lit,post,from,phase);
    stages.push(stage);
    par+=stage.cost;
    if(!post)break;
    par+=2+post.length;
    from=post.at;phase=post.phase;lit|=post.bit;
  }
  return {stages,switches,par};
}

const index=(plan,s)=>s.at+plan.street.floor.length*s.phase;
export const lanternTarget=(plan,s)=>plan.stages[s.index].target[index(plan,s)];

export function lanternRoute(plan,s,to){
  const stage=plan.stages[s.index],street=plan.street;
  if(to!==lanternTarget(plan,s)){
    return ridgeRoute(street,{at:s.at,lit:stage.lit,phase:s.phase},to);
  }
  const offset=s.phase*street.floor.length;
  let at=s.at,path='';
  while(at!==to){
    const d=stage.line[offset+at]-1;
    if(d<0)return null;
    path+='URDL'[d];
    at=street.neighbours[4*at+d];
  }
  return path;
}

export function lanternClosed(plan,s,to){
  return ridgeBlocked(plan.street,{lit:plan.stages[s.index].lit,phase:s.phase},to);
}
