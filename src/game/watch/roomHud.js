import { paintRoomMap } from './roomMap.js';
import { displayLabels } from './roomLabels.js';

export function roomHud(plan,k,root,refs,controls,set,label){
  const t=(a,b)=>k?b:a;
  const {gallery:pad,floor}=controls;
  let previous='',text,lastRoom;
  function paint(snap){
    const station=snap.station,v=station?.visit;
    if(lastRoom!==station?.room){
      lastRoom=station?.room;
      previous='';
      text=lastRoom&&displayLabels(plan,lastRoom,k);
    }
    if(!v)return;
    const {room}=station;
    const {yaw,state,marker}=v;
    const q=[snap.panel,state.at,state.lit,Math.round(yaw*21),marker,state.finish].join();
    if(q===previous)return;
    if(snap.panel==='gallery')paintRoomMap(refs.planlet.getContext('2d'),room,v,true);
    if(snap.panel==='floor')paintRoomMap(refs.floorMap.getContext('2d'),room,v);
    previous=q;
  }

  function sync(snap){
    const station=snap.station,v=station?.visit;
    if(!v&&root.dataset.roomAt!==undefined){
      for(const key of ['roomAt','seen','visitCount','visitBest','inspection','tourDone','tourPar'])delete root.dataset[key];
    }
    if(!station)return;
    const {room,best,resume,par}=station;
    const title=room.post.name[k];
    const explore=resume?t('Reprendre','Resume tour'):best?t('Visiter · ★ ','Explore · ★ ')+best:t('Visiter l’atelier','Explore workshop');
    label(controls.mechanism.aim,explore);
    controls.mechanism.aim.setAttribute('aria-label',explore);
    if(!v)return;
    const {walk,state,action,nearby,plaque,queue,route,goal,unsaved}=v;
    const lit=[0,1,2].filter(i=>(state.lit>>i)&1).length;
    const completed=state.finish;
    Object.assign(root.dataset,{roomAt:String(state.at),seen:String(state.lit),visitCount:String(walk.length),
      visitBest:String(best),inspection:String(plaque),tourDone:String(completed),tourPar:String(par)});
    const score=walk.length+' / '+par+t(' gestes',' moves');
    const summary=score+(best?' · ★ '+best:'');
    const target=state.lit===7?3:room.nearby[goal];
    set('visitWorld',lit+' / 3 · '+summary);
    set('visitTitle',title);
    set('visitCount',unsaved?t('Sans sauvegarde','Not saved'):
      root.dataset.practice!==undefined?t('Essai libre','Practice'):t('Carnet local','Local notebook'));
    set('floorTitle',title);
    set('bayScore',summary);
    set('tourTarget',text.names[target]);
    set('tourHelp',queue?t('Guidage en cours','Following route'):
      action!==-1?t('Appuie sur E','Press E'):route.length+t(' pas · M pour le plan',' steps · M for map'));
    if(plaque>=0){
      set('captionNumber',text.names[plaque]+' · '+lit+' / 3');
      set('captionName',text.titles[plaque]);
      set('zoom',Math.round(100*v.orbit.zoom)+' %');
      set('captionText',text.notes[plaque]);
    }
    refs.tourEnd.hidden=!completed;
    if(completed){
      const perfect=walk.length===par;
      set('tourBadge',perfect?t('★ Parcours parfait','★ Perfect tour'):t('★ Atelier visité','★ Tour complete'));
      set('tourScore',summary);
    }
    const use=action===3?t('Signer','Sign in'):
      action>=0?t('Examiner','Study'):nearby>=0?t('Relire','Reread'):t('Orienter','Face route');
    label(pad.use,use);
    label(pad.guide,queue?t('Arrêter','Stop'):t('Guider','Guide'));
    pad.use.dataset.ready=String(action!==-1);
    pad.undo.disabled=!walk.length;
    pad.guide.disabled=action!==-1&&!queue;
    for(let i=0;i<4;i++){
      floor['bay'+i].dataset.status=i<3&&(state.lit&(1<<i))?'done':target===i?'now':'later';
    }
    if(snap.panel==='pause')set('score',t('Visite de l’atelier · ','Workshop tour · ')+summary);
  }
  return {paint,sync};
}
