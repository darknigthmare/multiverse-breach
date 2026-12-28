import { watchRoute,watchStep,watchStart,watchSolution,watchSave } from '../../src/game/watch/round.js';
import { roomPlan,roomRoute } from '../../src/game/watch/roomPlans.js';
import { tourGuide,tourSave } from '../../src/game/watch/roomTour.js';
import { glassGuide,glassSave } from '../../src/game/watch/glassTour.js';
import { glassPieces } from '../../src/game/watch/glassPieces.js';

// Addresses use the original street lot (1–4), not the post's ordinal in
// the current repair order. Both rounds therefore link to the same room.
export function passQuery(params){
  const lot=params.get('atelier'),item=params.get('vitrine'),walk=params.get('visite');
  const setting=params.get('cran'),extra=/^[1-4]$/.test(setting)?{setting:Number(setting)}:{};
  if(!/^[1-4]$/.test(lot))return null;
  const maker=params.get('artisan'),at=params.get('pas'),side=params.get('face');
  if(/^[1-4]$/.test(maker)){
    const face=/^[1-4]$/.test(side)?{face:Number(side)}:{};
    return {lot:Number(lot),...extra,...face,view:'bench'+maker};
  }
  if(maker==='plan')return {lot:Number(lot),...extra,view:'glassMap'};
  if(maker==='libre'){
    if(/^(0|[1-9][0-9]?)$/.test(at))return {lot:Number(lot),...extra,view:'glassStep',step:Number(at)};
    return {lot:Number(lot),...extra,view:'glass'};
  }
  if(/^[1-3]$/.test(item))return {lot:Number(lot),...extra,view:'piece'+item};
  if(walk==='plan'||walk==='libre')return {lot:Number(lot),...extra,view:walk};
  if(/^(0|[1-9][0-9]?)$/.test(walk))return {lot:Number(lot),...extra,view:'step',step:Number(walk)};
  return {lot:Number(lot),...extra,view:'desk'};
}

export function linkPass(params,slot){
  if(!slot)return;
  params.set('atelier',String(slot.lot));
  if(slot.setting)params.set('cran',String(slot.setting));
  if(slot.view.startsWith('bench')){
    params.set('artisan',slot.view.slice(-1));
    if(slot.face)params.set('face',String(slot.face));
  }else if(slot.view.startsWith('glass')){
    params.set('artisan',slot.view==='glassMap'?'plan':'libre');
    if(slot.view==='glassStep')params.set('pas',String(slot.step));
  }else if(slot.view.startsWith('piece'))params.set('vitrine',slot.view.slice(-1));
  else if(slot.view==='step')params.set('visite',String(slot.step));
  else if(slot.view!=='desk')params.set('visite',slot.view);
}

// Build a legal prefix, including any lighting switches and repairs.
// The player can walk out, test other repairs, or try a better route,
// without a synthetic state or any write access to the regular record.
function arrive(plan,post){
  let walk='',s=watchStart(plan);
  while(walk.length<=plan.par&&!s.finish){
    const target=plan.posts[s.index];
    if(!target)break;
    if(s.inside&&target===post)return watchSave(plan,null,walk);
    const moves=s.inside?watchSolution(target.code,s.dials,target.goal):watchRoute(plan,s);
    if(moves==null)break;
    for(const key of moves+'E'){
      s=watchStep(plan,s,key);
      if(!s)return null;
      walk+=key;
    }
  }
  return null;
}

function firstRoom(room,slot){
  let walk='',craft='',commands=[];
  const view=slot.view;
  if(view.startsWith('bench')){
    const bench=glassPieces(room).panels[Number(view.slice(-1))-1];
    craft=roomRoute(room,room.start,bench.at);
    commands=['artisans','use',...Array((slot.face||1)-1).fill('turnRight')];
  }else if(view==='glassStep'){
    const guide=glassGuide(room);
    const step=Math.min(guide.length,slot.step);
    craft=guide.slice(0,Math.min(guide.length-1,step));
    commands=step===guide.length?['artisans','use']:['artisans'];
  }else if(view==='glassMap')commands=['artisans','map'];
  else if(view==='glass')commands=['artisans'];
  else if(view==='step'){
    const guide=tourGuide(room);
    const step=Math.min(guide.length,slot.step);
    walk=guide.slice(0,Math.min(guide.length-1,step));
    commands=step===guide.length?['aim','use']:['aim'];
  }else if(view.startsWith('piece')){
    const tile=room.stops[Number(view.slice(-1))-1];
    walk=roomRoute(room,room.start,tile)+'E';
    commands=['aim','use'];
  }else if(view==='plan')commands=['map'];
  else if(view==='libre')commands=['aim'];
  return {walk,craft,commands};
}

function temporary(index,record){
  const local=new Map([[index,record]]);
  return {
    read:r=>local.get(r.post.index),
    save(r,before,next){local.set(r.post.index,next);return next;}
  };
}

export function workshopPass(plan,slot){
  if(!slot)return null;
  const post=plan.posts.find(p=>p.index===slot.lot-1);
  if(!post)return null;
  const room=roomPlan(plan,post);
  let record=arrive(plan,post);
  if(!record)return null;
  if(slot.setting){
    const apply=watchSolution(post.code,post.start,post.goal).slice(0,slot.setting);
    record=watchSave(plan,record,record.walk+apply);
  }
  const {walk,craft,commands}=firstRoom(room,slot);
  const notebook=temporary(post.index,tourSave(room,null,walk));
  const artisanBook=temporary(post.index,glassSave(room,null,craft));
  let resume=commands;
  return {
    slot,plan,room,
    options(){
      return {practice:true,record,notebook,artisanBook,save(before,walk,next){record=next;}};
    },
    park(snapshot){
      // A language or renderer switch should not finish a round, discard
      // an unsolved dial, or turn a temporary tour into a real record.
      const visit=snapshot.station?.visit;
      if(visit?.craft){
        resume=['artisans'];
        if(visit.panel==='floor')resume.push('map');
        if(visit.plaque>=0){
          const first=visit.state.lit&(1<<visit.plaque)?visit.pieces.panels[visit.plaque].face:0;
          resume.push('use',...Array((visit.face+4-first)%4).fill('turnRight'));
        }
      }else resume=!visit?[]:visit.panel==='floor'?['map']:visit.plaque>=0?['aim','use']:['aim'];
    },
    show(game){for(const key of resume)game.run(key);}
  };
}
