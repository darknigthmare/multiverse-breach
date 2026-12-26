/**
 * Allocate homologated parts to pilots missing an individual design. Keep the
 * fitted combinations under source control. Installing a DLC or changing
 * roster order can never reassign another pilot's vehicle.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { HEROES_DB } from '../../src/game/heroes.js';
import { HISTORICAL_KART_IDENTITIES, UNIVERSE_KART_IDENTITIES } from '../../src/game/kart/kartIdentityCatalog.js';
import districts from '../../src/game/districtRoutes.json' with {type:'json'};

const file = new URL('../../src/game/kart/kartWorkshopPlans.json',import.meta.url);
const existing = JSON.parse(readFileSync(file,'utf8'));
const plans = new Map(), used = new Set(), rearViews = new Set();
const heroes = HEROES_DB.filter(hero => !Object.hasOwn(HISTORICAL_KART_IDENTITIES,hero.id))
  .sort((a,b)=>a.id<b.id?-1:a.id>b.id?1:0);

// Local roads determine the underframe. An amphibious vehicle retains
// pontoons inland, a musician retains their stage outside the auditoria.
function chassis(model,biome) {
  if (['ship','submarine'].includes(model)) return 1;
  if (['stage','camera-rig'].includes(model)) return 5;
  if (['train','truck','tank','apc'].includes(model)) return 3;
  if (['motorbike','speeder','hoverboard'].includes(model)) return 2;
  return ({
    orbital:0, lab:0, neon:0, island:1, harbor:1, highland:1,
    metro:2, avenue:2, arena:2, foundry:3, volcanic:3, cavern:3,
    garden:4, forest:4, meadow:4, village:4, stage:5, dream:5, noir:5,
    shrine:6, manor:6, ruins:6, citadel:6, frost:7, desert:7
  })[biome];
}

// A long striking arc favours an extended splitter. Instruments get
// resonators. Support roles carry fog lamps. Precision gets a survey lens.
function nose(hero) {
  const cue = [hero.weaponType,...(hero.equipment||[])].join(' ').toLowerCase();
  if (/shield|armor|guardian|hammer/.test(cue)) return 0;
  if (/katana|sword|blade|knife|spear|slash|claw/.test(cue)) return 1;
  if (/medic|heal|rescue|support|briefing/.test(cue)) return 2;
  if (/bow|rifle|camera|scanner|radio/.test(cue)) return 3;
  if (/mic|music|voice|sound|drum|guitar|dance/.test(cue)) return 4;
  if (/wand|sickle|magic|psychic|focus|staff|spell/.test(cue)) return 5;
  if (/fist|glove|melee|axe|club/.test(cue)) return 6;
  if (/laser|terminal|energy|beam|tablet|electric/.test(cue)) return 7;
  if (/gun|pistol|ammo/.test(cue)) return 8;
  return 9;
}
const trim = {guardian:0,marine:0,slayer:1,ranger:1,investigator:2,medic:2,
  performer:3,technician:4,tactical:4,horror:5,hacker:6,racer:6,operator:7,
  survivor:7,support:8,trial:9};
const physicalKey=code=>code[0]+code.slice(2);
function reserve(id,code) {
  if(!/^[0-7]\d\d\d[0-8]$/.test(code) || used.has(code) || rearViews.has(physicalKey(code)))throw Error(id+' invalid workshop plan '+code);
  plans.set(id,code);
  used.add(code);
  rearViews.add(physicalKey(code));
}
for(const {id} of heroes)if(Object.hasOwn(existing,id)) reserve(id,existing[id]);
for(const h of heroes){
  if(plans.has(h.id))continue;
  const {id,universe,category,stats}=h;
  const [,biome,,,[origin,,,bend,finish]]=districts[universe];
  const base=chassis(UNIVERSE_KART_IDENTITIES[universe].model,biome);
  const front=nose(h);
  const side=(trim[category]+Math.floor(Math.abs(bend[0]-origin[0])/56)+Math.floor(stats.hp/20))%10;
  const vane=Math.floor((Math.abs(bend[0]-finish[0])+Math.abs(bend[1]-finish[1]))/33+stats.atk)%10;
  const stance=(Math.min(2,Math.floor(stats.def/5))*3+(stats.spd+Math.round(origin[0]/100))%3);
  if(![base,front,side,vane,stance].every(Number.isInteger))throw Error('Missing local fit for '+id+' '+[base,front,side,vane,stance]);
  // Prefer the local rear geometry, then compatible tail heights and
  // suspension lengths, and only then another pair of side rails.
  for(let offset=0;offset<900;offset++){
    const code=[base,front,(side+Math.floor(offset/90))%10,(vane+Math.floor(offset/9))%10,(stance+offset)%9].join('');
    if(!rearViews.has(physicalKey(code))){reserve(id,code);break;}
  }
  if(!plans.has(id))throw Error('All workshop plans in use '+id);
}
const data=JSON.stringify(Object.fromEntries(heroes.map(h=>[h.id,plans.get(h.id)])),null,2)+'\n';
if(process.argv.includes('--check')){
  if(readFileSync(file,'utf8')!==data)throw Error('Run node scripts/kart/buildKartWorkshop.mjs');
}else writeFileSync(file,data);
console.log(plans.size,'personal kart combinations');
