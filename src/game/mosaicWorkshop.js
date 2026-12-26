import { cartControl, circuitState, optics, ramps, rollCart, switchCircuit } from './mosaicStationPuzzles.js';

// Each machine sits at one of the three existing errand stops. Only a
// completed stop is saved. Leaving a panel discards its unfinished attempt.
const kits = { 'BIT.TRIP':'pulse', 'The Ball':'jade', Chappie:'arms',
  'R.E.P.O.':'cart', 'The Da Vinci Code':'optics', Sanctum:'grid' };

export const workshopFor = world => Object.hasOwn(kits,world) ? kits[world] : null;

const clamp = (x,lo,hi) => Math.min(hi,Math.max(lo,x));
const drive = [0.46,0.55,0.68];
export const beatPeriod = stage => [1640,1380,1140][stage];
export const beatSlot = m => Math.floor(m.time / beatPeriod(m.stage) * 8) % 8;
export const waveCount = stage => 3 + stage;
export const cupRadius = stage => [.116,.093,.076][stage];
export const atCup = m => Math.abs(m.x-m.goal) <= cupRadius(m.stage);
export const armGoals = [[4,2],[4,0],[1,4]];
export const armsAligned = m => armGoals[m.stage].every((v,i)=>m.arms[i]===v);

export function createWorkshop(kind, stage, manual=false) {
  if (!Number.isInteger(stage) || stage<0 || stage>2) return null;
  const base = {kind,stage,done:false};
  if (kind==='cart') return {...base,x:0,velocity:0,crossed:0,drive:0,broken:false};
  if (kind==='grid' || kind==='optics') return {...base,selected:0,bits:kind==='grid'?0:optics[stage].bits};
  if (kind==='pulse') return {...base,time:0,manual,hits:0,hitCycle:-1,feedback:''};
  if (kind==='jade') return {...base, x:[.08,.88,.17][stage], goal:[.65,.31,.73][stage],
    slope:0, velocity:0, settled:0, angle:0};
  if (kind==='arms') return {...base, arms:[[0,2],[4,4],[4,0]][stage],selected:stage===1 ? 1:0};
  return null;
}

export function operateWorkshop(m, action) {
  if (!m || m.done) return m;
  if (m.kind==='cart') return cartControl(m,action);
  if (m.kind==='grid' || m.kind==='optics') return switchCircuit(m,action);
  if (m.kind==='pulse') {
    const period=beatPeriod(m.stage);
    if (action==='mode') return {...m,manual:!m.manual,feedback:''};
    if (action==='advance' && m.manual) return {...m,time:m.time+period/8,feedback:''};
    if (action!=='hit') return m;
    const cycle=Math.floor(m.time/period);
    if (cycle===m.hitCycle) return m;
    const slot=beatSlot(m);
    if (slot!==3 && slot!==4) return {...m,feedback:slot<3 ? 'early':'late'};
    const hits=m.hits+1;
    return {...m,hits,hitCycle:cycle,feedback:'hit',done:hits===waveCount(m.stage)};
  }
  const sign=action==='left' ? -1 : action==='right' ? 1 : 0;
  if (m.kind==='jade') {
    if (sign) return {...m,slope:sign,settled:0};
    if (action==='brake') return {...m,slope:0};
    return m;
  }
  if (action==='select' && m.stage===2) return {...m,selected:1-m.selected};
  if (action==='lock' && armsAligned(m)) return {...m,done:true};
  if (!sign) return m;
  const arms=m.arms.slice();
  arms[m.selected]=clamp(arms[m.selected]+sign,0,5);
  return {...m,arms};
}

export function advanceWorkshop(m, ms) {
  if (!m || m.done || !Number.isFinite(ms) || ms<=0 || ms>50) return m;
  if (m.kind==='pulse' && !m.manual) {
    const time=m.time+ms;
    return {...m,time,feedback:beatSlot({...m,time}) < beatSlot(m) ? '' : m.feedback};
  }
  if (m.kind==='cart') return rollCart(m,ms);
  if (m.kind!=='jade') return m;
  // x spans the usable length of the rail. Small substeps keep rebound and
  // braking predictable on a slow device. A moving ball cannot score a catch.
  let {x,velocity,angle,settled}=m;
  for (let left=ms; left>0; left-=10) {
    const dt=Math.min(10,left)/1000;
    velocity=(velocity+drive[m.stage]*m.slope*dt)*Math.exp(-(m.slope ? 2.15 : 16)*dt);
    if (!m.slope && Math.abs(velocity)<.005) velocity=0;
    const prev=x;
    x=clamp(x+velocity*dt,0,1);
    if ((x===0 && velocity<0) || (x===1 && velocity>0)) velocity*=-.46;
    angle+=(x-prev)*19;
    settled=!m.slope && !velocity && Math.abs(x-m.goal)<=cupRadius(m.stage) ? settled+dt*1000 : 0;
  }
  return {...m,x,velocity,angle,settled,done:settled>=400};
}

export function workshopSolved(m,kind,stage) {
  if (!Number.isInteger(stage) || stage<0 || stage>2 || !m?.done || m.stage!==stage || m.kind!==kind) return false;
  if (kind==='cart') return !m.broken && m.velocity===0 && m.x===1 && m.crossed===ramps[stage].length;
  if (kind==='grid' || kind==='optics') return Number.isInteger(m.bits) && circuitState(m).connected;
  if (kind==='pulse') return m.hits===waveCount(stage);
  if (kind==='jade') return !m.slope && m.velocity===0 && atCup(m) && m.settled>=400;
  return kind==='arms' && armsAligned(m);
}
