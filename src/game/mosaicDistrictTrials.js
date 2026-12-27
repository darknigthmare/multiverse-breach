import { arcadeRecord, transactArcade, laneSummary } from './mosaicArcades.js';
import { worksiteFor, worksiteRecord, transactWorksite, wingEntrance } from './mosaicWorksites.js';
import { sanctumActions, sanctumSummary } from './mosaicSanctum.js';
import { clearedDescent } from './mosaicDescent.js';
import { counterRecord, guildFor, transactCounter } from './mosaicCounter.js';
import { advanceStreet, catchPulse, pulseLabel, sealCount, stepStreet } from './mosaicStreetEvents.js';
import { clearInterior, interiorFor, interiorModes } from './mosaicInterior.js';
import { workshopFor, workshopSolved } from './mosaicWorkshop.js';
import { findMosaicWalkablePosition, isMosaicSegmentClear, isMosaicPositionBlocked, getMosaicNavigationObstacles } from './mosaicCityRuntime.js';
import { localErrands } from './mosaicLocalErrands.js';

const format = (fr, en) => ({fr, en});
const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const spot = (x, y, fr, en, extra) => ({x, y, ...format(fr, en), ...extra});
const arches = [
  ['sun', 'Soleil', 'Sun', '#ffaf31'], ['moon', 'Lune', 'Moon', '#9ea9ff'],
  ['star', 'Étoile', 'Star', '#ffe677'], ['storm', 'Orage', 'Storm', '#e576fa'],
  ['river', 'Rivière', 'River', '#41c8f4'], ['ember', 'Braise', 'Ember', '#ff545a'],
  ['thorn', 'Épine', 'Thorn', '#78e662']
];

// The atlas must not build 525 layouts or expose locked districts to count trials.
const specials = {
  Gunnm:['motorball',16,'Motorball · Tour des stands','Motorball · Pit lap'],
  GTFO:['scan',4,'Cycle de décontamination','Decontamination cycle'],
  Hexen:['arches',7,'Les sept sceaux de Cronos','Seven seals of Cronos']
};
function trialInfo(world) {
  if (Object.hasOwn(specials,world)) {
    const [id,size,fr,en] = specials[world];
    return {id,size,title:format(fr,en)};
  }
  if (!Object.hasOwn(localErrands,world)) return null;
  const [fr,en,...actions] = localErrands[world];
  return {id:'errand',size:actions.length,title:format(fr,en)};
}

const workshopLabels = {
  cart:format('Transport fragile','Fragile cargo'), optics:format('Jeu de miroirs','Mirror puzzle'),
  grid:format('Réseau électrique','Power grid'), arms:format('Bras articulés','Robot arms'),
  jade:format('Rail à bascule','Tilting rail'), pulse:format('Rythme','Rhythm')
};

export function trialSummary(district, progress, lang) {
  const info = trialInfo(district.universe);
  if (!info) return null;
  const record = trialRecord(progress,district.id,info);
  const count=record.complete ? info.size : record.next;
  const summary={seals:sealCount(progress,district.id),label:trialText(info.title,lang),size:info.size,count};
  const kind=workshopFor(district.universe);
  const room=interiorFor(district.universe);
  if(room) Object.assign(summary,{bonus:Boolean(kind || info.id!=='errand'),interior:trialText(room,lang), mode:interiorModes[room.mode][lang==='fr'?0:1],
    best:interiorBest(progress,district.id)});
  if(room){
    const ledger=counterRecord(progress,district.id,room);
    summary.wings=[0,1].map(wing=>{
      const site=worksiteFor(room,wing);
      const score=worksiteRecord(progress,district.id,room,wing);
      const i=lang==='fr'?0:1;
      const passage=arcadeRecord(progress,district.id,room,wing);
      return {wing,label:site.name[i],location:site.location[i],passage,...score};
    });
    summary.lane=laneSummary(progress,district.id,room,lang);
    summary.guardian=guildFor(room,lang).name;
    summary.descent=clearedDescent(progress,district.id,room);
    if(summary.descent)summary.sanctum=sanctumSummary(progress,district.id,room,lang);
    summary.counter=Boolean(record.complete && summary.best);
    summary.wins=Number(Boolean(ledger.normal))+Number(Boolean(ledger.expert));
    summary.goods=[1,2,4].filter(flag=>flag & ledger.owned).length;
  }
  if (!kind) return summary;
  const next=localErrands[district.universe][count+2];
  return {...summary,workshop:trialText(workshopLabels[kind],lang),
    next:next ? next[lang==='fr'?1:2] : null};
}

// These are the vertices of the painted banking. The last stretch leaves
// the oval for the service lane, then joins the straight at the starting line.
function motorball(layout, info) {
  const track = layout.paths.find(p => p.id === 'velodrome').points;
  const lane = layout.paths.find(p => p.id === 'pit-lane').points;
  const gate = (index, fr, en, extra) => spot(...track[index], fr, en, extra);
  return {
    ...info,
    hint: format('Passe les balises dans l’ordre. Le chrono part au premier mouvement après la grille. Reste sur la piste pour accélérer. Immobilise-toi une seconde au stand, puis franchis la ligne.',
      'Pass the markers in order. Move off the grid to start the clock. Stay on the track for speed. Stop for one second in the pit box, then cross the line.'),
    points: [
      gate(0,'Grille','Grid'), gate(1,'Virage relevé','Banked turn'), gate(2,'Dévers','Banking'),
      gate(3,'Secteur 1','Sector 1',{split:true}), gate(4,'Chicane','Chicane'), gate(5,'Ligne haute','High line'),
      gate(6,'Crête','Crest'), gate(7,'Secteur 2','Sector 2',{split:true}), gate(8,'Descente','Descent'),
      gate(9,'Long virage','Long bend'), gate(10,'Sortie du virage','Turn exit'),
      spot(...lane[4],'Arrêt au stand','Pit stop',{hold:1000, color:'#ffb159'}),
      spot(...lane[3],'Relance','Pit exit'), spot(...lane[2],'Ligne droite','Straight'),
      spot(...lane[1],'Dernier virage','Last turn'), gate(0,'Arrivée','Finish',{split:true})
    ]
  };
}

export function districtTrial(district, layout, stops) {
  const trial=baseTrial(district,layout,stops);
  if(!trial || trial.interior)return trial;
  // Keep the six stations and three bespoke challenges intact. The
  // second landmark also leads to a bonus room after the first clear.
  return {...trial,bonusRoom:interiorFor(district.universe)};
}

function baseTrial(district, layout, stops) {
  const world = district.universe;
  const info = trialInfo(world);
  if (!info) return null;
  if (world === 'Gunnm') return motorball(layout, info);
  if (world === 'GTFO') return {
    ...info,
    hint: format('Entre dans chaque cercle et reste immobile jusqu’au verrouillage. Si tu bouges, seule la charge en cours retombe. Termine devant l’iris du sas.',
      'Stand still inside each ring until it locks. Moving only resets the current charge. Finish at the airlock iris.'),
    points: [
      spot(824,680,'Calibrage','Calibration',{hold:1100}), spot(573,705,'Pression','Pressure',{hold:1400}),
      spot(1077,690,'Filtrage','Filtration',{hold:1600}), spot(819,546,'Verrou du sas','Airlock seal',{hold:1900})
    ]
  };
  if (world === 'Hexen') {
    const points = arches.map(([id,fr,en,color]) => {
      const stop = stops.find(s => s.prop.id === id);
      return stop && {...stop.point, id, fr, en, color, interact:true};
    });
    if (points.some(point => !point)) return null;
    return {
      ...info, points,
      hint: format('Suis les rayons de la rosace. Devant chaque arche, utilise E ou Interagir pour accorder sa pierre. Les numéros reprennent l’ordre des vitraux.',
        'Follow the rose window. Press E or Interact at each arch to tune its stone. Numbers match the order of the stained glass.')
    };
  }
  const actions = localErrands[world].slice(2);
  const points = actions.map(([id, name, english]) => {
    const stop = stops.find(s => s.prop.id === id);
    return stop && { ...stop.point, id, ...format(name, english), interact:true };
  });
  const workshop=workshopFor(world), interior=workshop?null:interiorFor(world);
  return points.every(Boolean) ? {
    ...info, points, workshop, interior,
    hint:interior ? format('À la deuxième étape, entre dans « '+interior.fr+' » avec E ou Interagir. Termine la salle puis reviens à la porte pour enregistrer ta sortie.',
      'At the second stop, enter '+interior.en+' with E or Interact. Clear the room and return to the door to save your exit.') : workshop ? format('Rejoins chaque poste et ouvre son mécanisme avec E ou Interagir. Réussis le réglage puis valide pour enregistrer l’étape.',
      'Reach each station and open its controls with E or Interact. Solve the task and confirm to save the step.') : format('Rejoins chaque repère, puis utilise E ou Interagir sur place. Les étapes validées sont conservées.',
      'Reach each marker and use E or Interact there. Completed steps are saved.')
  } : null;
}

export const trialText = (text, lang) => text[lang === 'fr' ? 'fr' : 'en'];
export const trialTime = ms => (ms / 1000).toFixed(2) + ' s';
export const trialRadius = point => point.hold ? 33 : point.interact ? 54 : 38;
export const trialPoint = run => run.trial.points[run.next];

export function trialRecord(progress, districtId, trial) {
  const value = progress?.districtTrials?.[districtId];
  if (value?.id !== trial.id) return {next:0};
  if (trial.id === 'motorball') {
    const splits = value.splits;
    return Array.isArray(splits) && splits.length === 3 &&
      splits.every((ms, i) => Number.isSafeInteger(ms) && ms > (splits[i-1] || 0))
      ? {next:0, complete:true, splits, bestMs:splits[2]} : {next:0};
  }
  if (value.complete === true) return {next:0, complete:true};
  return {next:Number.isInteger(value.next) && value.next > 0 && value.next < trial.size ? value.next : 0};
}

// Prop IDs come from the errand, not the current HUD. A replay, a closed
// panel or a reload must never switch off a station already calibrated.
export function calibratedStations(district, progress) {
  const world = district.universe;
  if (!workshopFor(world)) return null;
  const trial = trialInfo(world);
  const record = trialRecord(progress,district.id,trial);
  const count = record.complete ? trial.size : record.next;
  return new Set(localErrands[world].slice(2,2+count).map(([id])=>id));
}

export function startDistrictTrial(trial, districtId, progress) {
  return {trial, districtId, next:trialRecord(progress, districtId, trial).next,
    held:0, ms:0, splits:[], started:false};
}

// Old completed itineraries remain complete. They too can walk straight
// to the second stop to earn their first room record.
export function revisitInterior(trial,districtId,progress){
  const room=trial.interior || trial.bonusRoom;
  if(!room || !trialRecord(progress,districtId,trial).complete)return null;
  if(trial.bonusRoom){
    const points=trial.points.slice();
    points[1]={...points[1],hold:0,interact:true,fr:room.fr,en:room.en};
    trial={...trial,points,interior:room,workshop:null,
      hint:format('Rejoins le deuxième repère et entre avec E ou Interagir.',
        'Walk to the second marker and press E or Interact to enter.')};
  }
  return {...startDistrictTrial(trial,districtId,progress),next:1,roomOnly:true};
}

// The counter shares the original entrance, but is a separate visit.
// A replay cannot bypass the trial or credit a room that was never played.
export function visitCounter(trial,districtId,progress){
  if(!interiorBest(progress,districtId))return null;
  const run=revisitInterior(trial,districtId,progress);
  if(!run)return null;
  const room=run.trial.interior;
  const title=format('Comptoir · '+room.fr,'Counter · '+room.en);
  const points=run.trial.points.slice();
  points[1]={...points[1],...title};
  const hint=format('Utilise E ou Interagir pour rencontrer le gardien et visiter la boutique.',
    'Press E or Interact to meet the guardian and browse the shop.');
  return {...run,counter:true,trial:{...run.trial,points,title,hint}};
}

// The annex has its own street entrance. It is available on arrival,
// including before the first local errand, and never advances that errand.
export function visitDepths(trial,districtId,progress,layout){
  const room=trial.interior || trial.bonusRoom;
  const entrance=layout?.promenades?.[1];
  if(!room || !entrance)return null;
  const title=format('Annexe · '+entrance.fr,'Annex · '+entrance.en);
  const hint=format('Entre avec E ou Interagir pour rejoindre les souterrains du quartier.',
    'Use E or Interact to enter the district underground.');
  const point={...entrance,...title,interact:true,color:'#f9ce73'};
  const run=startDistrictTrial({...trial,interior:room,workshop:null,title,hint,
    points:[trial.points[0],point]},districtId,progress);
  return {...run,counter:true,depths:true,roomOnly:true,next:1};
}

// The added wings use the same landmark footprint as the drawn doorway.
// Rank, eligibility and score are verified after a real walk to the door.
export function visitWorksite(trial,district,layout,obstacles,wing){
  const room=trial.interior || trial.bonusRoom;
  const site=worksiteFor(room,wing);
  if(!site || district.universe!==site.world)return null;
  const prop=layout.landmarks.find(item=>item.id===site.id);
  if(!prop)return null;
  const target=findMosaicWalkablePosition(wingEntrance(prop,wing),district,obstacles);
  if(!target)return null;
  const title=format(site.name[0]+' · '+site.location[0],site.name[1]+' · '+site.location[1]);
  const point={...target,id:site.id,...title,color:wing?'#ffc478':'#75e4ff',interact:true};
  const hint=format('Utilise E ou Interagir pour passer sous l’enseigne '+(wing+1)+'.',
    'Use E or Interact to enter below sign '+(wing+1)+'.');
  const stop={id:'worksite',size:2,points:[trial.points[0],point],title,hint,interior:room};
  return {...startDistrictTrial(stop,district.id,{}),counter:true,roomOnly:true,next:1,site};
}

export function visitArcade(trial,district,layout,obstacles,wing,openLane=false){
  const run=visitWorksite(trial,district,layout,obstacles,wing);
  const exit=visitWorksite(trial,district,layout,obstacles,1-wing);
  if(!run || !exit)return null;
  const title=openLane?format('Venelle · '+run.site.location[0],'Side street · '+run.site.location[1]):
    format('Arcades · '+run.site.location[0],'Arcades · '+run.site.location[1]);
  const point={...trialPoint(run),...title};
  const task={...run.trial,title,points:[run.trial.points[0],point]};
  return {...run,trial:task,arcade:true,openLane,exit:trialPoint(exit)};
}

export function commandCounter(run,progress,districtId,player,obstacles,command){
  if(!run?.counter || !inDoorway(run) || run.districtId!==districtId ||
    !trialInReach(run,player,obstacles))return null;
  if(run.site){
    if(run.depths || run.site!==worksiteFor(run.trial.interior,run.site.wing) || trialPoint(run).id!==run.site.id)return null;
    if(run.arcade)return transactArcade(progress,districtId,run.trial.interior,run.site.wing,command);
    return transactWorksite(progress,districtId,run.trial.interior,run.site.wing,command);
  }
  const descent=command?.type==='clearDepths'||command?.type==='wearSuit'||sanctumActions.includes(command?.type);
  if(descent!==Boolean(run.depths))return null;
  if(!descent && (!trialRecord(progress,districtId,run.trial).complete || !interiorBest(progress,districtId)))return null;
  return transactCounter(progress,districtId,run.trial.interior,command);
}

// A short cut across the infield is walkable but loses the speed boost.
export function districtTrialStride(run, player) {
  if (run.roomOnly || run.trial.id !== 'motorball' || !run.next) return 2.35;
  const a = run.trial.points[run.next-1], b = trialPoint(run);
  const x = b.x-a.x, y = b.y-a.y;
  const t = Math.max(0, Math.min(1, ((player.x-a.x)*x + (player.y-a.y)*y) / (x*x+y*y)));
  return Math.hypot(player.x-a.x-t*x, player.y-a.y-t*y) < 52 ? 4.65 : 2.35;
}

export function trialInReach(run, player, obstacles) {
  const p = trialPoint(run);
  return distance(p,player) <= trialRadius(p) && isMosaicSegmentClear(player,p,obstacles);
}

export function interiorBest(progress,id) {
  const entry=progress?.districtTrials?.[id];
  const best=entry?.bestTurns;
  return Number.isSafeInteger(best) && best>0 ? best : null;
}

export const inDoorway = run => run?.next===1 && Boolean(run.trial.interior);

function validate(run, progress, turns) {
  const {trial, districtId} = run;
  const motor = trial.id === 'motorball';
  const next = run.next + 1;
  const splits = trialPoint(run).split ? [...run.splits, Math.round(run.ms)] : run.splits;
  const complete = next === trial.points.length;
  const result = { run:complete ? null : {...run, next, held:0, splits}, event:complete ? 'finish' : 'step' };
  const old = trialRecord(progress,districtId,trial);
  if (motor && !complete) return result;
  if (motor) {
    result.ms = Math.round(run.ms);
    result.record = !old.bestMs || old.bestMs > result.ms;
    if (!result.record) return result;
  }
  const best=interiorBest(progress,districtId);
  const improved=turns && (!best || turns<best);
  if (!motor && old.complete && !improved) return result;
  // A replay can improve a room time without undoing a finished itinerary.
  const entry = motor ? {id:trial.id, splits, ...(best?{bestTurns:best}:{})} : {
    id:trial.id, next:old.complete ? trial.size:next, complete:old.complete || complete,
    ...((improved || best) ? {bestTurns:improved ? turns : best} : {})
  };
  result.progress = {...progress, districtTrials:{...progress.districtTrials, [districtId]:entry}};
  return result;
}

export function interactDistrictTrial(run, progress, districtId, player, obstacles, solution) {
  if (!run || run.counter || run.districtId !== districtId || !trialPoint(run).interact || !trialInReach(run,player,obstacles)) return null;
  if(run.trial.id==='street')return catchPulse(run,progress);
  if (inDoorway(run)) {
    if(!clearInterior(run.trial.interior,solution))return null;
    const turns=solution.moves.length;
    if(!run.roomOnly)return validate(run,progress,turns);
    if(!trialRecord(progress,districtId,run.trial).complete)return null;
    const result={run:null,event:'room',turns};
    const best=interiorBest(progress,districtId);
    if(!best || turns<best){
      const records=progress.districtTrials;
      result.progress={...progress,districtTrials:{...records,[districtId]:{...records[districtId],bestTurns:turns}}};
    }
    return result;
  }
  if (run.trial.workshop && !workshopSolved(solution,run.trial.workshop,run.next)) return null;
  return validate(run,progress);
}

// Called by the simulation clock only. The map, help, tab suspension and
// session pause freeze both the lap time and the stationary hold.
export function stepDistrictTrial(run, progress, {districtId, from, to, elapsedMs, obstacles}) {
  if (!run || run.districtId !== districtId || !(elapsedMs > 0 && elapsedMs <= 50)) return null;
  const point = trialPoint(run);
  if (point.interact && run.trial.id!=='street') return null;
  const delta = distance(from,to);
  if (!(delta <= districtTrialStride(run,from) * elapsedMs * .06 + .001) || !isMosaicSegmentClear(from,to,obstacles)) return null;
  const moving = delta > .001;
  if (run.trial.id === 'motorball' && run.next && (moving || run.started)) {
    run = {...run, started:true, ms:run.ms + elapsedMs};
  }
  const inRange = trialInReach(run, to, obstacles);
  if(run.trial.id==='street'){
    const update=stepStreet(run,point,inRange,moving,elapsedMs);
    return update?.advance ? advanceStreet(run,progress) : update;
  }
  if (point.hold) {
    const held = inRange && !moving ? run.held + elapsedMs : 0;
    if (held < point.hold) return {run:held === run.held ? run : {...run,held}};
  } else if (!inRange || (run.next && !moving)) return {run};
  return validate(run,progress);
}

export function trialReading(run, player, obstacles, lang) {
  const point = trialPoint(run);
  const nearby = trialInReach(run,player,obstacles);
  let title = trialText(point,lang);
  if (nearby && point.hold) title = (lang === 'fr' ? 'Immobile' : 'Hold still') + ' · ' + Math.floor(100*run.held/point.hold) + ' %';
  if(nearby && run.openLane)title=lang==='fr'?'E · Rejoindre la venelle':'E · Enter the side street';
  else if(nearby && run.arcade)title=lang==='fr'?'E · Entrer sous les arcades':'E · Enter the arcades';
  else if(nearby && run.site)title='E · '+run.site.name[lang==='fr'?0:1];
  else if(nearby && run.depths)title=lang==='fr'?'E · Entrer dans l’annexe':'E · Enter annex';
  else if(nearby && run.counter)title=lang==='fr'?'E · Ouvrir le comptoir':'E · Open counter';
  else if(nearby && run.trial.id==='street' && point.interact)title='E · '+pulseLabel(run,lang);
  else if (nearby && point.interact) title = 'E · ' + (inDoorway(run)
    ? (lang==='fr'?'Entrer · ':'Enter · ')+trialText(run.trial.interior,lang) : title);
  if (run.started) title += ' · ' + (run.ms / 1000).toFixed(1) + ' s';
  return {...point, title, next:run.next, size:run.trial.points.length};
}

// An unlocked arch can reach any other arch in the same courtyard. No step
// of a walk, time trial or panorama is simulated by taking this passage.
export function openArch(trial, state, districtId, progress, targetId) {
  if (trial?.id !== 'arches' || state.relayRun || state.flowRun || state.trialRun ||
    !trialRecord(progress,districtId,trial).complete) return null;
  const source = trial.points.find(p => distance(p,state.player) <= trialRadius(p) &&
    isMosaicSegmentClear(state.player,p,state.obstacles));
  const destination = trial.points.find(p => p.id === targetId);
  return source && destination && source !== destination && !isMosaicPositionBlocked(destination,getMosaicNavigationObstacles({...state, pendingInteraction:null}))
    ? destination : null;
}
