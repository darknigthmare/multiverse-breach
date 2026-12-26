import { beginWatch, watchStep, watchForecast } from '../../src/game/watchCampaign.js';

// Simulate each order before dispatch. Take the exposed route when asked
// so archive recovery, an extra repair and the alternate relay get tested.
export function watchRoute(plan,route,gear=null,first=0,link=true){
  let s=beginWatch(plan,route,gear);
  const orders=[];
  while(watchForecast(plan,s)){
    const {next}=watchForecast(plan,s);
    const k=!s.bound.length?first:s.bound.length>1?null:link?next:3-first-next;
    const gain=key=>watchStep(plan,s,key,k);
    const move=gain('move');
    const key=route && !link && !s.local?'mend':
      gain('burst')!==s?'burst':move.log.damage>5?'brace':'move';
    const result=gain(key);
    if(result===s)throw Error(plan.world+' blocked turn');
    orders.push([key,k]);
    s=result;
  }
  if(s.leg!==2)throw Error(plan.world+' failed '+JSON.stringify({s,orders}));
  return orders;
}
