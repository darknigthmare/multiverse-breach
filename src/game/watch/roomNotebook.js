import { tourRecord } from './roomTour.js';

// The two rounds can lead to the same building. A second window may
// improve the record while another player is still walking. Never replace
// their more recent unfinished walk when merging a late personal best.
export function roomNotebook(win,book=false){
  const prefix=book?'multiverse-bible-ateliers-v1.':'multiverse-city-ateliers-v1.';
  const key=room=>prefix+encodeURIComponent(room.world)+'.'+room.post.index;
  function read(room){
    try{
      const data=win.localStorage.getItem(key(room));
      return data&&data.length<=1536?tourRecord(room,JSON.parse(data)):null;
    }catch{return null;}
  }
  function save(room,before,next){
    const checked=tourRecord(room,next);
    if(!checked)return false;
    const latest=read(room);
    const stale=(latest?.walk||'')!==(before?.walk||'');
    const improved=checked.best&&(!latest?.best||checked.best.length<latest.best.length);
    if(stale&&!improved)return false;
    const best=improved?checked.best:latest?.best||'';
    const merged={...checked,walk:stale?latest?.walk||'':checked.walk,best};
    try{win.localStorage.setItem(key(room),JSON.stringify(merged));}
    catch{return false;}
    return merged;
  }
  return {read,save};
}
