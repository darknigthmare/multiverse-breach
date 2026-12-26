// The same clock follows the player through portals. Only the City advances
// state.t, so a drawer, a room, a hidden tab or a pause cannot consume a shift.
export const ticksPerMinute = 15;
const startMinute = 7 * 60 + 15;
export const cityPhases = [
  {at:300,fr:'Aube',en:'Dawn',color:'#ffbe93'},
  {at:480,fr:'Jour',en:'Day',color:'#ffe5a0'},
  {at:1020,fr:'Crépuscule',en:'Dusk',color:'#ff9d8b'},
  {at:1200,fr:'Nuit',en:'Night',color:'#b0bdff'}
];

export const localConditions = {
  clear:['Ciel dégagé','Clear sky','#ffe991'],
  rain:['Averse','Shower','#94caff'],
  mist:['Brume','Mist','#bde3ed'],
  breeze:['Brise','Breeze','#b1e6d3'],
  blossom:['Pétales au vent','Blossom drift','#ffb8ce'],
  leaves:['Feuilles au vent','Falling leaves','#c6dd88'],
  snow:['Neige','Snow','#dcf7ff'],
  ice:['Poudrerie','Blowing snow','#a5dfff'],
  sand:['Vent de sable','Blowing sand','#ffbe76'],
  heat:['Chaleur sèche','Dry heat','#ff9359'],
  salt:['Embruns','Sea spray','#8cf1e8'],
  tide:['Courant marin','Tidal current','#89e8ff'],
  bubbles:['Bulles en suspension','Drifting bubbles','#a7fff5'],
  plankton:['Plancton lumineux','Glowing plankton','#8bfbdb'],
  ember:['Braises','Embers','#ff9761'],
  ash:['Cendres','Ashfall','#d4c7bd'],
  steam:['Vapeur','Steam','#baddf3'],
  dust:['Poussière','Drifting dust','#f1cd9b'],
  still:['Air calme','Still air','#c5dcfa'],
  glow:['Lueurs diffuses','Soft glow','#f5c2ff'],
  beam:['Faisceaux','Light shafts','#ffacea'],
  static:['Interférences','Static','#8bf9eb'],
  orbit:['Éclats orbitaux','Orbital glints','#b4cfff'],
  aurora:['Aurore polaire','Polar lights','#86fbcf'],
  eclipse:['Ombre planétaire','Planetary shadow','#a5a9ff'],
  spore:['Spores lumineuses','Glowing spores','#93ffb3']
};

// Only outdoor climates can produce precipitation. The other cycles describe
// what is actually visible in a confined room, on a deck or under the sea.
const cycles={
  metro:['clear','breeze','rain','mist'],
  dream:['glow','mist','static','beam'],
  ruins:['dust','ash','breeze','mist'],
  neon:['rain','mist','breeze','clear','rain','breeze'],
  orbital:['orbit','eclipse','static','glow'],
  shrine:['blossom','mist','clear','breeze'],
  manor:['dust','still','beam','glow'],
  forest:['leaves','rain','mist','spore'],
  foundry:['steam','dust','ember','still'],
  lab:['still','static','steam','glow'],
  frost:['snow','ice','clear','snow','aurora','ice'],
  noir:['mist','rain','breeze','rain'],
  village:['blossom','clear','breeze','rain','mist','leaves'],
  citadel:['clear','mist','rain','breeze'],
  arena:['beam','glow','still','dust'],
  stage:['glow','beam','static','still'],
  island:['salt','clear','breeze','rain'],
  harbor:['mist','salt','rain','breeze'],
  desert:['sand','heat','dust','clear'],
  highland:['breeze','mist','clear','rain'],
  cavern:['mist','dust','glow','still'],
  volcanic:['ember','ash','heat','steam'],
  garden:['blossom','leaves','clear','breeze'],
  meadow:['clear','breeze','rain','leaves'],
  underwater:['bubbles','tide','plankton','tide'],
  cloud:['mist','ash','breeze','mist','static','ash'],
  board:['static','beam','glow','still']
};

// The visual family describes the architecture, not necessarily the sky.
// These exceptions use stable world IDs, never a translated district label.
const exceptions={
  manor:['Big Mouth','Camera Cafe','Dead Rising','Les Kassos','Mr. Bean','Parasyte','Police Squad',
    'Sausage Party','Zootopia','Jersey Devil','REC','Sam & Max','Tokyo Ghoul','Tom Clancy’s Splinter Cell',
    'VelociPastor','Death Note','Spy Fox','Zero Escape: The Nonary Games','Fullmetal Alchemist','Yomi no Kage',
    'La Petite Histoire de France','Malcolm in the Middle','Oggy et les Cafards','Small Soldiers',
    'Wallace & Gromit','Final Fantasy VIII','Mandate of Nine Heavens','Peepoodo — Safe Educational Adaptation'],
  cavern:['Exit 8','Soldier of Fortune','Onechanbara','Eminem','The Darkness','Overlord Anime',
    'Demon Slayer','Ghost','Killer Instinct','Alien vs Predator','Solo Leveling'],
  lab:['PSY','Psycho-Pass','Aliens vs Predator: Requiem','Max Payne 2','The Silence of the Lambs',
    'Stargate Atlantis','John Wick','Gantz','Helluva Boss'],
  stage:['Aural Vampire','Daft Punk','Deadmau5','Little Big','Buckshot Roulette','Heart Eyes',
    'Gorillaz','Nightwish','Blackpink'],
  orbital:['Le Cinquième Element','Alien Resurrection','Yu-Gi-Oh'],
  underwater:['Ecco the Dolphin','Freddi Fish','Seaman','BioShock'],
  cloud:['Silent Hill','Silent Hill f','Dead by Daylight','The Ring'],
  board:['The Matrix','Digimon','LittleBigPlanet'],
  shrine:['Naruto','Boruto: Naruto Next Generations','Boruto: Two Blue Vortex',
    'Rurouni Kenshin'],
  frost:['Gremlins','Lost Planet 2'],
  metro:['Steins;Gate','Ghostbusters','Team Fortress 2']
};
const byWorld=new Map(Object.entries(exceptions).flatMap(([family,worlds])=>worlds.map(world=>[world,family])));
const profiles=new WeakMap();

export function localProfile(district){
  if(profiles.has(district))return profiles.get(district);
  const family=byWorld.get(district.universe) || district.place?.biome;
  const seed=Array.from(district.id).reduce((s,c)=>(Math.imul(s,31)+c.codePointAt(0))>>>0,7);
  const profile={family,seed,cycle:cycles[family] || cycles.lab};
  profiles.set(district,profile);
  return profile;
}

export function cityTime(minute){
  const n=minute%1440;
  return String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0');
}
function conditionFor(profile,slot){
  const {seed,cycle}=profile;
  const day=Math.floor(slot/12);
  const weather=cycle[(seed+slot+day+cycle.length)%cycle.length];
  const hour=((slot+12)%12)*2;
  if(weather==='aurora' && hour>=6 && hour<20)return 'mist';
  if(weather==='clear' && profile.family==='frost' && (hour>=20 || hour<6))return 'aurora';
  return weather;
}
export function localClimate(district,absolute){
  const profile=localProfile(district);
  const minute=absolute%1440;
  const phase=minute<300||minute>=1200?3:minute<480?0:minute<1020?1:2;
  const next=cityPhases[(phase+1)%4];
  const wait=(1440+next.at-minute)%1440;
  const slot=Math.floor(absolute/120);
  const weather=conditionFor(profile,slot);
  const forecast=conditionFor(profile,slot+1);
  const sun=Math.min(1,Math.max(0,Math.min(minute-300,1200-minute)/180));
  return {absolute,minute,day:1+Math.floor(absolute/1440),phase,next,wait,slot,weather,forecast,
    previous:conditionFor(profile,slot-1),profile,night:1-sun,twilight:Math.sin(sun*Math.PI)};
}

// Cache one snapshot per simulated minute. Reading from the map is pure.
export function cityClock(state,district){
  if(!district.universe)return null;
  const minute=startMinute+Math.floor((state.t+(state.clockOffset||0))/ticksPerMinute);
  const last=state.climate;
  return last?.absolute===minute && last.profile===localProfile(district) ? last : localClimate(district,minute);
}
export function waitForShift(state,district){
  if(!district.universe || state.relayRun || state.flowRun || state.trialRun)return false;
  const now=cityClock(state,district);
  state.clockOffset=(now.absolute+now.wait-startMinute)*ticksPerMinute-state.t;
  state.climate=cityClock(state,district);
  return true;
}
