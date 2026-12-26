// Each turn is a single commitment, so the two puzzles are also playable
// without timing input. No solution flags are stored outside the machine.
const mirrors = [
  [[2,3],[2,1]],
  [[1,3],[1,1],[5,1],[5,3]],
  [[1,3],[1,0],[4,0],[4,4],[7,4],[7,1]]
];
export const optics = [
  {exit:1, bits:2}, {exit:3, bits:6}, {exit:1, bits:53}
];
export function traceLight({stage,bits}) {
  const tiles=mirrors[stage], line=[[0,3]], seen=new Set(), lit=new Set();
  let x=0,y=3,dx=1,dy=0;
  while (true) {
    x+=dx; y+=dy;
    if (x<=0 || y<0 || x>=8 || y>4) {
      line.push([x,y]);
      return {line,lit,tiles,connected:x===8 && y===optics[stage].exit && lit.size===tiles.length};
    }
    const index=tiles.findIndex(([a,b])=>x===a && y===b);
    if (index<0) continue;
    line.push([x,y]);
    const edge=index+':'+dx+':'+dy;
    if (seen.has(edge)) return {line,lit,tiles,connected:false};
    seen.add(edge);
    lit.add(index);
    const sign=(bits & (1<<index)) ? 1 : -1;
    [dx,dy]=[dy*sign,dx*sign];
  }
}

// A relay feeds every lane connected to its socket. A lane can overload.
export const boards = [
  {pins:[[0],[0,1],[1],[2],[1,2]], demand:[1,1,1]},
  {pins:[[0,1],[0,2],[0],[1],[1,2],[2]], demand:[2,1,2]},
  {pins:[[0,2],[1,3],[2,3],[0,1],[1,2],[0,3],[3]], demand:[2,1,2,2]}
];
export function readGrid({stage,bits}) {
  const {pins,demand}=boards[stage];
  const power=demand.map((_,i)=>pins.reduce((n,lanes,j)=>n+Number(lanes.includes(i) && Boolean(bits & (1<<j))),0));
  return {pins,power,demand,connected:power.every((v,i)=>v===demand[i])};
}
export function circuitState(m) {
  return m.kind==='optics' ? traceLight(m) : readGrid(m);
}
export function switchCircuit(m,action) {
  if (Number.isInteger(action) && action>=0 && action<circuitControls(m).length)
    return switchCircuit({...m,selected:action},'flip');
  const step=action==='left' ? -1 : action==='right' ? 1 : 0;
  if (step) {
    const n=m.kind==='optics' ? mirrors[m.stage].length : boards[m.stage].pins.length;
    return {...m,selected:(m.selected+step+n)%n};
  }
  if (action!=='flip') return m;
  const next={...m,bits:m.bits^(1<<m.selected)};
  return {...next,done:circuitState(next).connected};
}

export const ramps = [[.54],[.31,.74],[.22,.52,.83]];
export const cartLimit = stage => [.14,.126,.112][stage];
export const cartWarning = m => m.drive>=0 && ramps[m.stage][m.crossed]-m.x<.135 && m.velocity>cartLimit(m.stage)*.85;
export function cartControl(m,action) {
  if (m.broken) return m;
  if (action==='left') return {...m,drive:0};
  if (action==='right') return {...m,drive:1};
  if (action==='brake' && m.velocity>0) return {...m,drive:-1};
  return m;
}
export function rollCart(m,ms) {
  if (m.broken) return m;
  let {x,velocity,crossed,drive}=m;
  for (let t=ms;t>0;t-=10) {
    const dt=Math.min(10,t)/1000;
    const hump=ramps[m.stage][crossed];
    const uphill=hump-x>0 && hump-x<.065;
    // Speed governor engages until the next crest. Coasting alone loses
    // momentum uphill. The catch after each crest lets players take a breath.
    const acceleration=(drive===0 ? -.085 : .31)-(uphill ? .12 : 0);
    velocity=drive<0 ? Math.max(.081,velocity-.73*dt) : Math.max(0,Math.min(.235,velocity+dt*acceleration));
    x=Math.min(1,x+velocity*dt);
    if (x>=hump) {
      if (velocity>cartLimit(m.stage)) return {...m,x:hump,velocity:0,drive:0,crossed,broken:true};
      crossed++;
      if (drive<0) drive=0;
    }
    if (x===1) return {...m,x,crossed,velocity:0,drive:0,done:true};
  }
  return {...m,x,velocity,crossed,drive};
}

// Input and canvas art share the same coordinates, including on narrow screens.
export function circuitControls(m) {
  if (m.kind==='optics') return mirrors[m.stage].map(([x,y])=>[39+60*x,30+40*y]);
  if (m.kind==='grid') {
    const {pins}=boards[m.stage];
    return pins.map((_,i)=>[56+i*448/(pins.length-1),175]);
  }
  return [];
}
