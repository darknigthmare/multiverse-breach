import {decks,deliveries,inputs,keys,readySeal,stepSeal} from '../../src/game/sealFight.js';
export function pilotSeal(p,mode,s){
  const u=s.you,a=s.foe;
  const [x,y]=mode==='relay'?decks(p,mode,s.tick)[deliveries[s.delivered]]:[a.x,a.y];
  const [mid,,span]=decks(p,mode,s.tick)[0];
  const dx=(mode==='anchor'?Math.max(mid-span+40,Math.min(mid+span-40,x)):x)-u.x;
  let mask= Math.abs(dx)<(mode==='relay'?16:61)?0:dx>0?keys.right:keys.left;
  const gap=Math.abs(a.x-u.x),level=Math.abs(a.y-u.y);
  if(gap<119&&level<80)mask|=keys.strike|keys.burst;
  if(mode==='relay'&&u.y>y+21&&u.vy>=0&&Math.abs(dx)<360)mask|=keys.jump;
  if(mode!=='duel'&&u.deck>0&&u.y<y-56)mask|=keys.jump|keys.guard;
  if(mode==='anchor'&&u.y>y+75&&u.vy>=0)mask|=keys.jump;
  if(mode!=='relay'&&a.wind>0&&a.wind<=6&&level<90&&gap<190)mask|=keys.guard;
  return s.previous&keys.jump?mask&~keys.jump:mask;
}
export function solutionSeal(p,mode){
  const s=readySeal(p);
  let path='';
  while(s.status==='play'){
    const mask=pilotSeal(p,mode,s);
    stepSeal(p,mode,s,mask);
    path+=inputs[mask];
  }
  return {s,path};
}

if(process.argv[1]?.endsWith('/sealRoutes.mjs')){
  const {posts}=await import('../../src/game/swallowLetters.js');
  const {timetable}=await import('../../src/game/dawnMissions.js');
  const {bouts}=await import('../../src/game/sealFight.js');
  const data={};
  for(const post of posts)for(const slot of ['AC','AV','BC','BV']){
    const p=timetable(post,...slot);
    data[post.id+slot]=Object.fromEntries(bouts.map(m=>[m,solutionSeal(p,m).path]));
  }
  console.log(JSON.stringify({data,inputs,keys}));
}
