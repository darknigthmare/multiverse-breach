import { enterWorksite, worksiteStep, worksitePlan } from '../../src/game/mosaicWorksites.js';

export function worksiteRoute(site,master=false){
  const plan=worksitePlan(site,master);
  const fields=s=>plan.nodes?s.bits:
    s.boxes?[s.at,...s.boxes.toSorted((a,b)=>a-b)].join('/'):[s.at,s.delivered].join('/');
  const enter=enterWorksite(plan);
  const keys=plan.nodes?plan.nodes.map((_,k)=>String(k+1)):'UDLR';
  const queue=[[enter,'']],seen=new Set([fields(enter)]);
  for(const [s,path] of queue)for(const key of keys){
    const n=worksiteStep(plan,s,key);
    if(n===s)continue;
    if(n.won)return path+key;
    const code=fields(n);
    if(!seen.has(code)){
      queue.push([n,path+key]);
      seen.add(code);
    }
  }
  throw Error('No route for '+site.world+' '+site.kind+' '+master);
}
