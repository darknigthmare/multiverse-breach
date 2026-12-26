import {enterInterior,moveInside} from '../../src/game/mosaicInterior.js';

// Breadth-first input search, used only in QA. Store one representative
// per hazard phase. A later arrival never helps in the shield challenge.
export function findInteriorRoute(room) {
  const cycle={duel:3,glide:1,ascent:1,stealth:8,defense:1,outage:3,signal:1,freight:1,surge:room.seed%2?11:7}[room.mode];
  const stateKey=s=>((((s.mask*2+s.damaged)*cycle+s.turn%cycle)*234+s.at)*118+s.crate+1)*118+s.pursuer+1;
  const start=enterInterior(room),seen=new Set([stateKey(start)]),queue=[[start,'']];
  for(let i=0;i<queue.length;i++){
    const [prev,path]=queue[i];
    for(const action of 'URDLW'){
      const n=moveInside(room,prev,action);
      if(n.failed || n===prev)continue;
      if(n.done)return path+action;
      const key=stateKey(n);
      if(seen.has(key))continue;
      seen.add(key);
      queue.push([n,path+action]);
    }
  }
  return null;
}
