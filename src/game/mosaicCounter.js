import { equippedPennant } from './mosaicArcades.js';
import { equippedBrooch } from './mosaicWorksites.js';
import { equippedCrest, sanctumActions, transactSanctum } from './mosaicSanctum.js';
import { equippedSuit, transactDescent } from './mosaicDescent.js';
import { interiorFor } from './mosaicInterior.js';
import { verifyGuardian } from './mosaicGuardians.js';
import { sealCount } from './mosaicStreetEvents.js';
import { interiorEmblem } from './mosaicInteriorSigns.js';

// The sign hanging on the south wall identifies the local guild. It also
// determines the guardian's name and the material offered by its keeper.
const guilds={
  sun:['Midi fixe','High Noon','ambre solaire','sun amber'],
  planet:['Astre captif','Bound Star','poussière orbitale','orbital dust'],
  levels:['Crête sonore','Peak Wave','verre vibrant','resonant glass'],
  masks:['Double jeu','Double Act','velours de scène','stage velvet'],
  mic:['Porte-voix','Vox Herald','fil de cuivre','copper wire'],
  gem:['Taille étoile','Star Cut','facettes de cristal','crystal facets'],
  film:['Dernière prise','Last Take','pellicule argentée','silver film'],
  lamp:['Lampe de veille','Night Light','laiton poli','polished brass'],
  bell:['Glas de bronze','Bronze Knell','bronze gravé','etched bronze'],
  eye:['Œil oblique','Slanted Eye','pierre de veille','watchstone'],
  keys:['Clavier muet','Silent Keys','ébène verni','lacquered ebony'],
  star:['Étoile filante','Shooting Star','mica étoilé','starlit mica'],
  leaf:['Ronce vive','Quickthorn','soie de feuille','leaf silk'],
  disc:['Face cachée','Hidden Side','vinyle nacré','pearl vinyl'],
  tray:['Couvert royal','Royal Setting','étain martelé','hammered tin'],
  flower:['Corolle de verre','Glass Blossom','pétales tressés','woven petals'],
  cargo:['Cale verrouillée','Sealed Hold','toile de fret','cargo canvas'],
  radio:['Fréquence morte','Dead Frequency','maille conductrice','conductive mesh'],
  shield:['Rempart mobile','Roaming Wall','plaques composites','composite plates'],
  pill:['Dose critique','Critical Dose','fibre stérile','sterile fibre'],
  storm:['Ciel fendu','Riven Sky','quartz d’orage','storm quartz'],
  snow:['Front de givre','Frost Front','cristaux de givre','frost crystals'],
  cog:['Dent de fer','Iron Tooth','acier bleui','blued steel'],
  wheel:['Axe libre','Free Axle','gomme renforcée','reinforced rubber'],
  moon:['Lune creuse','Hollow Moon','argent lunaire','lunar silver'],
  scroll:['Sceau de cire','Wax Seal','papier laqué','lacquered paper'],
  hook:['Griffe du treuil','Winch Claw','cordage de pont','deck cord'],
  fan:['Vent contraire','Headwind','bambou fendu','split bamboo'],
  wave:['Lame de fond','Undertow','écume de verre','sea glass'],
  fire:['Fournaise','Furnace','scories de forge','forge cinders'],
  rocket:['Dernier étage','Final Stage','titane orbital','orbital titanium'],
  mail:['Pli secret','Secret Letter','vélin filigrané','watermarked vellum'],
  key:['Passe-partout','Master Key','fer forgé','wrought iron'],
  clock:['Heure perdue','Lost Hour','rouages dorés','golden gears'],
  scales:['Contrepoids','Counterweight','bronze de balance','scale bronze'],
  bolt:['Arc électrique','Electric Arc','filament chargé','charged filament'],
  anchor:['Ancre des brumes','Mist Anchor','nacre des quais','harbour pearl']
};

export const counterItems=[
  {slot:'scarf',cost:1,fr:'Foulard',en:'Scarf'},
  {slot:'coat',cost:3,fr:'Veste',en:'Coat'},
  {slot:'orbit',cost:6,fr:'Ornement orbital',en:'Orbit charm'}
];
export function guildFor(room,lang){
  const entry=guilds[interiorEmblem(room.world)],i=lang==='fr'?0:1;
  return {name:entry[i],material:entry[i+2]};
}

// Keep a district's palette independent of the order of the catalogue.
// A small variation in lightness keeps the scarf distinct from the coat.
export function guildColors(room){
  let k=room.seed;
  for(const c of room.world)k=(Math.imul(k,31)+c.codePointAt(0))>>>0;
  const h=k%360,contrast=112+((k>>>8)%136);
  const hue=(a,l)=>'hsl('+((h+a)%360)+' '+(74+(k>>>18)%23)+'% '+l+'%)';
  return {coat:hue(0,66),shade:hue(0,38),scarf:hue(contrast,62),
    stitch:hue(contrast,81),orbit:hue(contrast+38,74)};
}

const validBest=n=>Number.isSafeInteger(n) && n>0 ? n : null;
// Coins are local credit, computed from immutable milestones. Replays
// improve records without minting coins. A visit never spends real money.
export function counterRecord(progress,id,room){
  const raw=progress?.cityCounters?.[id];
  const entry=raw?.world===room.world?raw:{};
  const normal=validBest(entry.normal),expert=normal && validBest(entry.expert);
  const seals=sealCount(progress,id);
  const earned=1+seals+(normal?3:0)+(expert?3:0);
  let balance=earned,owned=0;
  for(const [i,item] of counterItems.entries()){
    if(Number.isInteger(entry.owned) && entry.owned>=0 && entry.owned<8 && (entry.owned & (1<<i)) && balance>=item.cost){
      owned|=1<<i;
      balance-=item.cost;
    }
  }
  return {world:room.world,normal,expert,owned,balance,earned,seals};
}

// Verify ownership before using a global slot, including on imported saves.
// Only the local scout is recoloured. Party heroes keep their wardrobe.
export function counterOutfit(progress){
  const result={};
  const flag=equippedPennant(progress);
  if(flag)result.pennant={wing:flag.wing,gold:flag.gold,beacon:flag.beacon,scenic:flag.scenic,overture:flag.overture,favor:flag.favor,...guildColors(flag.room)};
  const brooch=equippedBrooch(progress);
  if(brooch)result.brooch={wing:brooch.wing,...guildColors(interiorFor(brooch.world))};
  const crest=equippedCrest(progress);
  if(crest)result.crest={...guildColors(crest),seed:crest.seed};
  const suit=equippedSuit(progress);
  if(suit)result.suit={...guildColors(suit),style:suit.style,seed:suit.seed};
  for(const [i,{slot}] of counterItems.entries()){
    const id=progress?.cityOutfit?.[slot];
    if(typeof id!=='string')continue;
    const room=interiorFor(progress?.cityCounters?.[id]?.world);
    if(!room || !(counterRecord(progress,id,room).owned & (1<<i)))continue;
    const colors=guildColors(room);
    result[slot]=colors[slot];
    if(i===0)result.stitch=colors.stitch;
    if(i===1)result.shade=colors.shade;
  }
  return result;
}

// The city validates the physical visit separately. The offline training
// copy uses the same rules against a temporary ledger.
export function transactCounter(progress,id,room,command){
  if(sanctumActions.includes(command?.type))return transactSanctum(progress,id,room,command);
  if(command?.type==='clearDepths' || command?.type==='wearSuit')return transactDescent(progress,id,room,command);
  const {world,normal,expert,owned,balance}=counterRecord(progress,id,room);
  const next={world,normal,expert,owned};
  let outfit=progress.cityOutfit;
  if(command?.type==='victory'){
    const proof=command.proof;
    if((proof?.expert && !normal) || !verifyGuardian(room,proof))return null;
    const key=proof.expert?'expert':'normal';
    if(next[key] && next[key]<=proof.moves.length)return progress;
    next[key]=proof.moves.length;
  }else{
    const i=counterItems.findIndex(x=>x.slot===command?.slot);
    if(i===-1)return null;
    const item=counterItems[i];
    if(command.type==='buy'){
      if((owned & (1<<i)) || balance<item.cost)return null;
      next.owned|=1<<i;
    }else if(command.type!=='wear' || !(owned & (1<<i)))return null;
    const remove=command.type==='wear' && outfit?.[item.slot]===id;
    outfit={...outfit,[item.slot]:remove?null:id};
  }
  return {...progress,cityCounters:{...progress.cityCounters,[id]:next},cityOutfit:outfit};
}
