import {inputs,keys} from '../../src/game/sealFight.js';
import {solutionSeal} from './sealPilot.mjs';
export {pilotSeal,solutionSeal} from './sealPilot.mjs';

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
