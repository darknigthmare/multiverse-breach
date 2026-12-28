import { getExtinctionArena } from '../../src/game/extinctionArena.js';
import { createExtinctionResonance } from '../../src/game/extinctionResonance.js';
import { quarterPlan } from '../../src/game/extinctionWard/plan.js';
import { departureWalks } from '../../src/game/extinctionWard/footpaths.js';

const fields=['extraction','last_signal','infestation','hunt'].map(id=>getExtinctionArena(id));
const pair=o=>[o.fr,o.en];
const bounds=o=>[o.x,o.y,o.w,o.h];

export function surveyArena(world,posts){
  const first=createExtinctionResonance(fields[0],world);
  const plan=quarterPlan(first,world);
  const lots=plan.lots.map(({index,block,monument,garden,x,z,level,yaw,scale})=>{
    const site=posts.find(p=>p.index===monument);
    const kind=site?'monument':block?'house':'garden';
    const number=block?.sector??(site?monument+1:garden+1);
    const title=block?.title||site?.name||['Jardin '+number,'Garden '+number];
    return {kind,number,title,centre:[x,-z,level],yaw,scale,camera:index+1};
  });
  const missions=fields.map((field,k)=>{
    const a=k?createExtinctionResonance(field,world):first;
    const walks=departureWalks(a);
    if(walks.length!==4||walks.some(w=>!w?.distance))throw Error('Missing approach '+world+' '+field.id);
    return {
      id:field.id,title:pair(field.name),
      walls:a.obstacles.map(b=>[...bounds(b),b.height,b.shutter?2:b.kind==='barrier'?0:1]),
      pads:a.boostPads.map(bounds),gates:a.gates.map(g=>[g.wx,g.wy]),walks
    };
  });
  const circles=first.circles.map((c,i)=>({at:[c.wx,c.wy],radius:c.radius,call:c.call?pair(c.call):['Cercle '+(i+1),'Circle '+(i+1)],effect:pair(c.label)}));
  return {title:pair(first.name),lamp:plan.trim,limits:[first.minX,first.maxX,first.minY,first.maxY],circles,lots,missions};
}
