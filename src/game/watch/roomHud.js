import { paintRoomMap } from './roomMap.js';
import { displayLabels } from './roomLabels.js';
import { craftName } from './shopFloor.js';
import { glassHud } from './glassHud.js';

export function roomHud(plan,k,root,refs,controls,set,label){
  const t=(a,b)=>k?b:a;
  const {gallery:pad,floor,exhibit}=controls;
  const glass=glassHud(refs,set,k);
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
    const q=[snap.panel,v.craft,state.at,state.lit,Math.round(yaw*21),marker,state.finish].join();
    if(q===previous)return;
    if(snap.panel==='gallery')paintRoomMap(refs.planlet.getContext('2d'),room,v,true);
    if(snap.panel==='floor')paintRoomMap(refs.floorMap.getContext('2d'),room,v);
    previous=q;
  }

  function sync(snap){
    const station=snap.station,v=station?.visit;
    if(!v&&root.dataset.roomAt!==undefined){
      for(const key of ['roomAt','seen','visitCount','visitBest','inspection','tourDone','tourPar','artisans','glassFace','glassFeedback','misses'])delete root.dataset[key];
    }
    if(!station)return;
    const {room}=station;
    const title=room.post.name[k];
    const explore=station.resume?t('Reprendre','Resume tour'):station.best?t('Visiter · ★ ','Explore · ★ ')+station.best:t('Visiter l’atelier','Explore workshop');
    label(controls.mechanism.aim,explore);
    controls.mechanism.aim.setAttribute('aria-label',explore);
    const info=station.glass;
    const door='Artisans'+(info.resume?' · '+info.resume:info.best?' · ★ '+info.best:'');
    label(controls.mechanism.artisans,door);
    controls.mechanism.artisans.setAttribute('aria-label',door+t(' · Restaurer le vitrail',' · Restore the window'));
    if(!v)return;
    const {walk,state,action,nearby,plaque,queue,route,goal,unsaved,craft,pieces}=v;
    const {best,par}=craft?info:station;
    const board=pieces?.board||room,n=board.stops.length;
    const names=craft?[...pieces.panels.map(s=>craftName[s.item][k]),t('Pupitre','Console')]:text.names;
    const lit=board.stops.filter((_,i)=>(state.lit>>i)&1).length;
    const completed=state.finish;
    Object.assign(root.dataset,{roomAt:String(state.at),seen:String(state.lit),visitCount:String(walk.length),
      visitBest:String(best),inspection:String(plaque),tourDone:String(completed),tourPar:String(par)});
    const score=walk.length+' / '+par+t(' gestes',' moves');
    const summary=score+(best?' · ★ '+best:'');
    const target=lit===n?n:board.nearby[goal];
    root.dataset.artisans=String(craft);
    if(craft)Object.assign(root.dataset,{glassFace:String(v.face),glassFeedback:v.feedback,misses:String(state.misses)});
    set('visitWorld',lit+' / '+n+' · '+summary);
    set('visitTitle',title);
    set('visitCount',unsaved?t('Sans sauvegarde','Not saved'):
      root.dataset.practice!==undefined?t('Essai libre','Practice'):t('Carnet local','Local notebook'));
    set('floorTitle',title);
    set('bayScore',summary);
    set('floorLabel',craft?t('Les quatre artisans','Four artisans'):t('Les trois vitrines','Three displays'));
    set('floorHelp',craft?t('Examine les quatre établis puis signe au losange bleu.',
      'Examine the four benches and sign at the blue diamond.'):
      t('Choisis une destination. Examine les trois vitrines avec E, puis valide ton passage au losange bleu.',
      'Pick a destination. Press E to study each display, then check in at the blue diamond.'));
    refs.floorMap.setAttribute('aria-label',craft?t('Plan et trajet vers le prochain établi','Map and route to the next bench'):
      t('Plan et trajet vers la prochaine vitrine','Map and route to the next display'));
    set('tourTarget',names[target]);
    set('tourHelp',queue?t('Guidage en cours','Following route'):
      action!==-1?t('Appuie sur E','Press E'):route.length+t(' pas · M pour le plan',' steps · M for map'));
    refs.restored.hidden=!craft||!completed;
    refs.comparison.hidden=!craft;
    exhibit.cancel.hidden=!craft;
    if(craft)glass(room,v);
    if(plaque>=0){
      const fitting=craft&&action===plaque;
      set('captionNumber',(craft?t('Établi ','Bench ')+(plaque+1):names[plaque])+' · '+lit+' / '+n);
      set('captionName',craft?names[plaque]:text.titles[plaque]);
      set('zoom',v.zoomPercent+' %');
      if(!craft)set('captionText',text.notes[plaque]);
      label(exhibit.use,fitting?t('Poser','Fit'):t('Ranger','Put back'));
      label(exhibit.guide,fitting?v.feedback==='compare'?t('Masquer','Hide'):t('Comparer','Compare'):t('Continuer','Continue'));
    }
    refs.tourEnd.hidden=!completed;
    if(completed){
      const perfect=walk.length===par;
      set('tourBadge',craft?(perfect?t('★ Vitrail parfait','★ Perfect window'):t('★ Vitrail restauré','★ Window restored')):perfect?t('★ Parcours parfait','★ Perfect tour'):t('★ Atelier visité','★ Tour complete'));
      set('tourScore',summary);
    }
    const use=action===n?t('Signer','Sign in'):
      action>=0?t('Examiner','Study'):nearby>=0?craft?t('Revoir','Review'):t('Relire','Reread'):t('Orienter','Face route');
    label(pad.use,use);
    label(pad.guide,queue?t('Arrêter','Stop'):t('Guider','Guide'));
    pad.use.dataset.ready=String(action!==-1);
    pad.undo.disabled=!walk.length;
    pad.guide.disabled=action!==-1&&!queue;
    floor.guide.setAttribute('aria-label',t('Guider','Guide'));
    floor.reset.setAttribute('aria-label',t('Recommencer','Restart'));
    floor.bay4.hidden=!craft;
    for(let i=0;i<=n;i++){
      const done=i<n&&(state.lit&(1<<i));
      set('number'+i,i===n?'◆':done?'✓':['I','II','III','IV'][i]);
      set('bayName'+i,i===n&&!craft?t('Retour au pupitre','Return to the console'):names[i]);
      floor['bay'+i].dataset.status=done?'done':target===i?'now':'later';
    }
    if(snap.panel==='pause')set('score',(craft?'Artisans · ':t('Visite de l’atelier · ','Workshop tour · '))+summary);
  }
  return {paint,sync};
}
