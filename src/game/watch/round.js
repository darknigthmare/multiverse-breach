import { ridgePlan,ridgeRoute,ridgeX,ridgeY } from '../mosaicRidges.js';
import { lanternStreet } from './lanternStreet.js';
import { lanternGuide,lanternTarget,lanternRoute,lanternClosed } from './lanternPath.js';
import { ridgeWorks } from '../mosaicRidgeStories.js';
import { getUniverseHubId } from '../mosaicHubId.js';

// Each column is one physical spindle. A 2:1 gear turns an adjacent
// indicator through a half turn in either direction. A negative value
// reverses rotation. All ten transmissions cover all 64 dial positions.
export const watches={
  a:{name:['Antenne','Aerial'],parts:[['Mât','Mast'],['Boucle','Loop'],['Onde','Wave']],
    gears:[[1,1,1],[0,1,1],[0,0,1]],
    note:['Oriente les deux boucles vers le signal de la balise.','Aim both loops at the beacon signal.']},
  g:{name:['Treuil','Winch'],parts:[['Frein','Brake'],['Câble','Cable'],['Crochet','Hook']],
    gears:[[1,0,0],[-1,1,0],[1,-1,1]],
    note:['Remonte le contrepoids sans tendre le câble de secours.','Raise the counterweight and leave the safety line slack.']},
  v:{name:['Vanne','Valve'],parts:[['Bief','Reach'],['Sas','Lock'],['Aval','Outlet']],
    gears:[[1,-1,0],[0,1,-1],[0,0,1]],
    note:['Égalise les deux niveaux avant de libérer le sas.','Level the water on both sides before releasing the lock.']},
  h:{name:['Foyer','Hearth'],parts:[['Air','Air'],['Braise','Ember'],['Évent','Vent']],
    gears:[[1,0,2],[0,1,1],[0,0,1]],
    note:['Règle le tirage pour que la braise tienne toute la nuit.','Set the draught so the embers keep until dawn.']},
  p:{name:['Presse','Press'],parts:[['Butée','Stop'],['Étau','Clamp'],['Marque','Stamp']],
    gears:[[1,0,0],[1,1,0],[0,2,1]],
    note:['Centre la marque de passage entre les deux butées.','Centre the passage stamp between the two stops.']},
  r:{name:['Horloge','Clock'],parts:[['Heure','Hour'],['Minute','Minute'],['Rappel','Alarm']],
    gears:[[1,2,0],[0,1,2],[0,0,1]],
    note:['Cale le rappel sur la dernière navette de la soirée.','Set the alarm for the last shuttle of the evening.']},
  b:{name:['Carillon','Chime'],parts:[['Basse','Bass'],['Tierce','Third'],['Écho','Echo']],
    gears:[[1,0,1],[1,1,-1],[0,0,1]],
    note:['Dégage les battants avant le prochain appel du quai.','Free the clappers before the next call from the quay.']},
  m:{name:['Miroir','Mirror'],parts:[['Source','Source'],['Verre','Glass'],['Foyer','Focus']],
    gears:[[1,-1,1],[0,1,-1],[0,0,1]],
    note:['Renvoie le trait de lumière sur la pierre de réception.','Reflect the beam onto the receiving stone.']},
  f:{name:['Frondaison','Canopy'],parts:[['Racine','Root'],['Sève','Sap'],['Bourgeon','Bud']],
    gears:[[1,1,0],[0,1,0],[1,1,1]],
    note:['Ouvre les rigoles pour irriguer les branches hautes.','Open the channels to irrigate the upper branches.']},
  l:{name:['Registre','Ledger'],parts:[['Page','Page'],['Ligne','Line'],['Sceau','Seal']],
    gears:[[1,0,0],[2,1,0],[2,1,1]],
    note:['Fais coïncider le sceau et la dernière ligne du registre.','Line up the seal with the last entry in the ledger.']}
};

export const watchTurns='abcABC';
export const watchLimit=2048;
export const watchNeedles=n=>[n&3,n>>2&3,n>>4&3];

function turn(gears,n,k){
  const [a,b,c]=gears[k%3],s=k<3?1:-1;
  return ((n+s*a)&3)|((((n>>2)+s*b)&3)<<2)|((((n>>4)+s*c)&3)<<4);
}

const answers=new Map();
export function watchSolution(code,n,goal){
  if(!Object.hasOwn(watches,code)||!Number.isInteger(goal)||goal<0||goal>63||
     !Number.isInteger(n)||n<0||n>63)return null;
  const key=code+goal;
  if(!answers.has(key)){
    const {gears}=watches[code],queue=[goal],table=[];
    table[goal]='';
    // Search backwards from the registration mark, applying the opposite
    // turn. There is always a physical path in both directions.
    for(let i=0;i<queue.length;i++)for(let k=0;k<6;k++){
      const to=turn(gears,queue[i],(k+3)%6);
      if(table[to]!=null)continue;
      table[to]=watchTurns[k]+table[queue[i]];
      queue.push(to);
    }
    answers.set(key,table);
  }
  return answers.get(key)[n]??null;
}

function installation(plan,site){
  const {h,phase,index,centre}=site;
  const code=ridgeWorks[plan.view.key][0][index][4];
  const goal=((ridgeX(centre)+phase)&3)|(((ridgeY(centre)+h)&3)<<2)|(((h+index+phase)&3)<<4);
  // A higher landing carries a longer transmission. Search a fixed ring
  // of positions to achieve the requested difficulty exactly.
  const length=h>=5?4:h>=3?3:2;
  for(let i=0;i<64;i++){
    const start=((plan.seed>>>index*7)+i*13)&63;
    if(watchSolution(code,start,goal)?.length===length)return {...site,code,start,goal,length};
  }
  throw Error('Unreachable watch setting '+plan.world+' '+index);
}

const regular=new WeakMap(),night=new WeakMap();
export function watchPlan(world,mode='watch'){
  if(mode!=='watch'&&mode!=='lanterns')return null;
  const lanterns=mode==='lanterns',plans=lanterns?night:regular;
  const street=lanterns?lanternStreet(world):ridgePlan(world);
  if(!street)return null;
  if(!plans.has(street)){
    const posts=street.sites.map(s=>installation(street,s)).sort((a,b)=>b.h-a.h||a.index-b.index);
    const id=getUniverseHubId(world);
    const plan={world,id,street,posts,mode,lanterns,version:lanterns?2:1,slot:lanterns?id+':lanterns':id};
    if(lanterns)Object.assign(plan,lanternGuide(street,posts));
    else{
      let from=street.initial,par=1;
      for(const to of [...posts.map(s=>s.at),street.initial]){
        par+=watchRoute(plan,{at:from},to).length;
        from=to;
      }
      plan.par=par+posts.reduce((n,p)=>n+2+p.length,0);
    }
    plans.set(street,plan);
  }
  return plans.get(street);
}

export const watchStart=plan=>({at:plan.street.initial,index:0,dials:plan.posts[0].start,inside:false,finish:false,
  ...(plan.lanterns?{phase:0}:{})});
const destination=(plan,s)=>plan.posts[s.index]?.at??plan.street.initial;
export const watchTarget=(plan,s)=>plan.lanterns?lanternTarget(plan,s):destination(plan,s);
export const onLever=(plan,s)=>plan.lanterns&&plan.switches.includes(s.at);

// The first crew carries a service pass. The lamplighters use only
// restored bridges and those which match their current flame.
export function watchRoute(plan,s,to=watchTarget(plan,s)){
  if(plan.lanterns)return lanternRoute(plan,s,to);
  return ridgeRoute(plan.street,{at:s.at,phase:0,lit:plan.street.full},to);
}

export function watchStep(plan,s,key){
  if(s.finish||typeof key!=='string'||key.length!==1)return null;
  const post=plan.posts[s.index];
  if(s.inside){
    if(key==='X')return {...s,inside:false};
    if(key==='E'&&s.dials===post.goal)return {...s,inside:false,index:s.index+1,dials:plan.posts[s.index+1]?.start??0};
    const k=watchTurns.indexOf(key);
    return k<0?null:{...s,dials:turn(watches[post.code].gears,s.dials,k)};
  }
  if(key==='E'){
    if(onLever(plan,s))return {...s,phase:1-s.phase};
    if(s.at!==destination(plan,s)||plan.lanterns&&post&&s.phase!==post.phase)return null;
    return post?{...s,inside:true}:{...s,finish:true};
  }
  const d='URDL'.indexOf(key);
  if(d<0)return null;
  const at=plan.street.neighbours[s.at*4+d];
  return at<0||plan.lanterns&&lanternClosed(plan,s,at)?null:{...s,at};
}

export function watchReplay(plan,walk){
  if(!plan||typeof walk!=='string'||walk.length>watchLimit)return null;
  let s=watchStart(plan);
  for(const key of walk){
    s=watchStep(plan,s,key);
    if(!s)return null;
  }
  return s;
}

export function watchRecord(plan,entry){
  if(!plan||!entry||entry.version!==plan.version||entry.world!==plan.world)return null;
  const best=entry.best&&watchReplay(plan,entry.best)?.finish?entry.best:'';
  const position=entry.walk&&watchReplay(plan,entry.walk);
  const walk=position&&!position.finish&&entry.walk.length<watchLimit?entry.walk:'';
  return walk||best?{version:plan.version,world:plan.world,best,walk}:null;
}

export function watchSave(plan,entry,moves){
  const s=watchReplay(plan,moves);
  if(!s||(!s.finish&&moves.length>=watchLimit))return null;
  const best=watchRecord(plan,entry)?.best||'';
  return {version:plan.version,world:plan.world,walk:s.finish?'':moves,
    best:s.finish&&(!best||moves.length<best.length)?moves:best};
}

// Share the existing city journal. A delayed close from an older terminal
// may improve a record but cannot overwrite a more recent unfinished walk.
export function storeWatch(progress,world,before,moves,mode=before?.version===2?'lanterns':'watch'){
  const plan=watchPlan(world,mode);
  if(!plan||before&&(before.world!==world||before.version!==plan.version))return progress;
  const all=progress?.cityWatches,old=watchRecord(plan,all?.[plan.slot]);
  const next=watchSave(plan,old,moves);
  if(!next)return progress;
  if((old?.walk||'')!==(before?.walk||'')){
    if(next.best===(old?.best||''))return progress;
    next.walk=old?.walk||'';
  }
  if(next.best===(old?.best||'')&&next.walk===(old?.walk||''))return progress;
  return {...progress,cityWatches:{...all,[plan.slot]:next}};
}
