import { FrameBudget,initialTier } from '../graphicsProfile.js';

// Sample presentation intervals, including animation frames on which a
// tool holds its pose. Otherwise the 30 Hz animation cap alone would be
// interpreted as a missed 60 Hz render budget. The street keeps its own
// history, so opening the inspection never lowers the next street view.
export function standBudget(){
  const budget=new FrameBudget();
  let stalls=0,slowUntil=0;
  function reset(){
    budget.reset('auto');
    stalls=slowUntil=0;
  }
  function observe(now,data){
    const previous=budget.last;
    const choice=budget.observe(true,now,data);
    if(data.gameQuality!=='auto'){
      stalls=slowUntil=0;
      return choice;
    }
    const elapsed=previous===null?0:now-previous;
    // Very slow software GL implementations take more than one second
    // per frame, outside the normal moving average. Require two successive
    // stalls to exclude a one-off shader compilation or a resumed tab.
    stalls=elapsed>150&&elapsed<5000?stalls+1:0;
    if(stalls>=2)slowUntil=now+3500;
    return slowUntil>now?initialTier('performance'):choice;
  }
  return {observe,reset};
}
