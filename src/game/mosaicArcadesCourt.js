import { originalWalk } from './mosaicOriginalWalks.js';
import { carFor } from './mosaicArcadesLine.js';

// Each 3 × 3 bay is oriented towards a common service aisle. A, B and C
// are the three named stops. X is the district's central instrument.
// ~ basin, # pier, ^ grove, = moving bridge, | divider, * machinery.
// The placement of sites and obstacles here is authored, never shuffled.
export const courtBlueprints={
  'Neon Requiem':['hunt','Volière des minutes bleues','Aviary of blue minutes','A|X|C/.*.*./^=B=^'],
  'The Aether Crown':['beat','Salle des trois purgeurs','Three-valve chamber','*B*X*/|.=.|/A~.~C'],
  'Meridian Clockwork':['beat','Balancier des heures jumelles','Twin hour pendulum','A.#.C/*=B=*/..X..'],
  'Iron Tempest':['hunt','Darse des fréquences mortes','Dead air dock','X~A~*/|.B.|/C===.'],
  'Helios 56':['hunt','Orbite des lunes de verre','Glass moon orbit','~.A.~/B*X*C/~===~'],
  'Kemet: The Devoured Sun':['tide','Écluse de la Barque solaire','Solar barque lock','A~B~C/#===#/.^X^.'],
  'Imperium Aeternum':['beat','Forum des quatre ombres','Four shadows forum','#A#B#/.=X=./#C#.#'],
  'Aegea: War of the Moirai':['hunt','Métier des trois fuseaux','Loom of three spindles','A=B=C/|*.*|/.^X^.'],
  'Nine Realms: Last Twilight':['tide','Arche du givre neuf','Arch of new frost','~A#C~/=~B~=/..X..'],
  'Tawantinsuyu: The Split Sun':['beat','Terrasses des cordelettes','Knotted terraces','##X##/#B=C#/A=.=^'],
  'Yomi no Kage':['hunt','Jardin des lanternes d’encre','Ink lantern garden','^^C^^/A~X~B/^===^'],
  'Mandate of Nine Heavens':['tide','Citerne des sceaux de pluie','Rain seal cistern','A^X^B/~~~=~/C=..#'],
  'Mythos Primordia':['beat','Rotonde du premier souffle','First breath rotunda','^=A=^/B.X.C/^#*#^'],
  'The Crownless Sea':['tide','Hémicycle des voix portées','Hall of carried voices','~A~B~/=.X.=/~.C.~'],
  'Aetherion: Seven Laws of Magic':['hunt','Réserve des pages volantes','Flying page reserve','|A|C|/==X==/|B|.|'],
  'Infernum: Nine Pits':['tide','Puits des quittances','Receipt pit','B~*~A/|=X=|/~~C~~'],
  'Ilyr Concordat':['beat','Chambre des voix Nym','Chamber of Nym voices','*A.B*/.===./*C.X*'],
  'The Drowned Testament':['tide','Séchoir des cartes mouillées','Chart drying loft','A=B~C/~~~~=/..#X.'],
  'Valedor: The Shattered Crown':['beat','Forge des sept ateliers','Forge of seven workshops','*#X#*/A=B=C/*#*#*'],
  'Aevum Fracture':['hunt','Consigne des quatre dates','Four dates cloakroom','A|*|B/.X=C./*|=|*'],
  'Thalassa Mnémique':['tide','Réservoir des noms de sel','Salt name reservoir','A~~~B/~=X=~/~~C~~'],
  'Méridien Creux':['beat','Caisse des secondes saisies','Seized seconds bank','|B.X|/.*=*./A|.|C'],
  'Viridienne Ultime':['hunt','Serre des semis errants','Wandering seed greenhouse','^A^B^/~=X=~/C^^.^'],
  'Nexus de Convergence':['hunt','Bureau des renvois de Mirelle','Mirelle’s cross-reference office','|X|*|/B=A=C/|.~.|']
};

const forms={
  pulse:['beat','Auditorium','Auditorium','*.=#|'],boiler:['beat','Fonderie','Foundry','*~=#|'],
  leaf:['hunt','Orangerie','Orangery','^^~=|'],sail:['tide','Cale sèche','Dry dock','~~=#*'],
  lantern:['hunt','Pavillon','Pavilion','^~|=#'],coach:['beat','Galerie','Gallery','|#=*^'],
  jet:['hunt','Observatoire','Observatory','**=|#'],relic:['tide','Nymphée','Nymphaeum','#~^=|'],
  prism:['tide','Grotte','Grotto','~~#=*']
};
const cache=new WeakMap();
export const courtWidth=17,courtHeight=11;
export const courtX=p=>p%courtWidth,courtY=p=>Math.floor(p/courtWidth);
export const courtTile=(x,y)=>x+y*courtWidth;
export const courtDoors=[1,8,15].map(x=>courtTile(x,9));
const moves={U:-courtWidth,L:-1,R:1,D:courtWidth,W:0};

function localBlueprint(plan){
  const [kind,fr,en,materials]=forms[carFor(plan)];
  let seed=plan.stamp;
  const choose=n=>{
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    return Math.floor(n*seed/4294967296);
  };
  const symbols=Array.from({length:15},()=>materials[choose(materials.length)]);
  for(const [k,shop] of plan.shops.entries())symbols[5*((shop.roof+choose(3))%3)+2*k]='ABC'[k];
  symbols[5*choose(3)+(choose(2)?3:1)]='X';
  if(!symbols.slice(5).includes('=')){
    const bays=symbols.flatMap((symbol,i)=>i>=5 && materials.includes(symbol)?[i]:[]);
    symbols[bays[choose(bays.length)]]='=';
  }
  return [kind,fr+' · '+plan.name[0],en+' · '+plan.name[1],symbols.join('')];
}

export function courtFor(plan){
  if(cache.has(plan))return cache.get(plan);
  const world=plan.room.world,walk=originalWalk(world);
  const [kind,fr,en,grid]=courtBlueprints[world]||localBlueprint(plan);
  const cells=Array(courtWidth*courtHeight).fill('#');
  const sites=[],bridges=new Map();
  let stage;
  for(let y=1;y<=9;y++)for(let x=1;x<=15;x++)cells[courtTile(x,y)]='.';
  for(const [i,tile] of [...grid.replaceAll('/','')].entries()){
    const x=1+3*(i%5),y=1+3*Math.floor(i/5),p=courtTile(x,y);
    const k='ABC'.indexOf(tile);
    if(k>=0){
      const note=walk?.[k];
      sites[k]={at:p+1,loop:[p+1,p+2,p+courtWidth+2,p+courtWidth+1],
        name:note?[note.fr,note.en]:plan.shops[k].label,
        text:note?[note.noteFr,note.noteEn]:plan.gates[k%2].caption};
    }else if(tile==='X')stage=p+1;
    else if(tile!=='.'){
      const width=tile==='|'?1:tile==='='?3:2;
      for(let j=0;j<2;j++)for(let n=0;n<width;n++){
        const at=p+j*courtWidth+n;
        // Against the glass wall a bridge runs along the pool. Elsewhere
        // it joins the north and south aisles across two rows of water.
        let t=tile;
        if(tile==='='){
          if(y===1)t=!j?'~':n===1?'=':'.';
          else t=n===1?'=':'~';
        }
        cells[at]=t;
        if(t==='=')bridges.set(at,(plan.stamp+i*3)%6);
      }
    }
  }
  // With the fixed aisles the player can always take the long way around a
  // closed bridge. A gate only tests arrival, never the player's current cell.
  const room={cells,kind,title:[fr,en],sites,stage,bridges,phase:plan.stamp%12,grid};
  cache.set(plan,room);
  return room;
}
export function courtOpen(room,p,turn){
  return room.cells[p]==='.' || (room.cells[p]==='=' && (turn+room.bridges.get(p))%6<3);
}

export function courtGoal(room,s,turn=s.turn){
  const n=s.attuned||0;
  if(s.overture)return {at:courtDoors[1],exit:true,ready:true};
  if(n===3 || s.carry)return {at:room.stage,stage:true,ready:true};
  const k=s.wing?2-n:n,site=room.sites[k],phase=turn+room.phase+3*k;
  const at=room.kind==='hunt'?site.loop[Math.floor(phase/3)%4]:site.at;
  const wait=room.kind==='beat' && phase%6>1?6-phase%6:0;
  return {at,site,k,ready:!wait,wait};
}

export function courtStep(plan,s,key){
  const turn=s.turn+1;
  if(!s.court){
    const home=plan.shops.findIndex(shop=>shop.till===s.at);
    if(key!=='B'||home<0||s.level||s.high)return s;
    return {...s,turn,court:{at:courtDoors[home],home}};
  }
  const room=courtFor(plan),{at,home}=s.court;
  if(key==='B'){
    const k=courtDoors.indexOf(at);
    if(k<0 || (k!==home && !s.overture))return s;
    return {...s,turn,at:plan.shops[k].till,court:null};
  }
  if(Object.hasOwn(moves,key)){
    const pos=at+moves[key];
    return key==='W' || courtOpen(room,pos,s.turn)?{...s,turn,court:{at:pos,home}}:s;
  }
  const goal=courtGoal(room,s);
  if(key!=='E' || s.overture || at!==goal.at || !goal.ready)return s;
  if(room.kind==='tide' && !s.carry)return {...s,turn,carry:true};
  const attuned=(s.attuned||0)+(s.carry||!goal.stage?1:0);
  return {...s,turn,attuned,carry:false,overture:goal.stage && attuned===3};
}

// Search time as well as position. An interception, a shutter opening or
// a rotating bridge may require waiting on the same tile for a few turns.
export function courtPath(room,s,to=null){
  if(to!==null && !['.','='].includes(room.cells[to]))return null;
  const size=room.cells.length,seen=new Uint8Array(size*12);
  const queue=[[s.court.at,'']];
  for(const [at,path] of queue){
    const turn=s.turn+path.length;
    const goal=to===null?courtGoal(room,s,turn):{at:to,ready:true};
    if(at===goal.at && goal.ready)return path;
    for(const [key,d] of Object.entries(moves)){
      const p=at+d,slot=p+size*((turn+1)%12);
      if(seen[slot] || (d && !courtOpen(room,p,turn)))continue;
      queue.push([p,path+key]);seen[slot]=1;
    }
  }
  return null;
}
