import { KART_ROSTER,getKartForHero,getKartHero } from './kartRoster.js';
import { gridUniform } from './kartDriverPalette.js';
import { applyKartLivery } from './kartLivery.js';
import { originalHorizons } from '../originalHorizons.js';

// The three slots keep their handling and reaction times. The host team
// supplies the pilots. If the player takes a local seat, a Nexus reserve
// fills it without cloning the selected driver or their personal paint.
const teams=new Map();
for(const car of KART_ROSTER) {
  if(!Object.hasOwn(originalHorizons,car.universe)||car.universe==='Nexus de Convergence')continue;
  if(!teams.has(car.universe))teams.set(car.universe,[]);
  teams.get(car.universe).push(car);
}
const reserves=['arca_bastion','arca_loom','arca_sable','arca_nova','arca_marrow'].map(getKartForHero);
const grid=[
  ['bastion',40,-1,-26,244,'#e28a29'],
  ['loom',40,1,22,252,'#8664ca'],
  ['sable',80,0,8,238,'#d74451']
];
function paintDifference(a,b){
  const first=parseInt(a.slice(1),16),second=parseInt(b.slice(1),16);
  return Math.hypot(...[16,8,0].map(shift=>((first>>shift)&255)-((second>>shift)&255)));
}
export function startingRivals(world,pilot){
  const pool=[...(teams.get(world)||[]),...reserves].filter(spec=>spec.heroId!==pilot?.heroId);
  const used=pilot?.color?[pilot.color]:[];
  return grid.map(([id,behind,side,laneOffset,maxSpeed,team],i)=>{
    const original=pool[i];
    // Resolve shared fleet greys using each driver's actual palette first.
    const hero=getKartHero(original.heroId);
    const distinct=color=>/^#[a-f0-9]{6}$/i.test(color)&&used.every(other=>paintDifference(color,other)>90);
    const fleet=pool.slice(0,3).some(other=>other!==original && other.color===original.color);
    const alternatives=[hero.secondaryColor,hero.primaryColor,team,'#76e3fa','#f6e58d','#88df78','#b04ed7','#e8463e'];
    const color=(!fleet && distinct(original.color)?original.color:alternatives.find(distinct))||team;
    used.push(color);
    const paint=color!==original.color?applyKartLivery(original,{id:'grid-'+id,color}):original;
    const kartSpec=gridUniform(paint,pilot?.gridSuit,hero);
    return {id,name:original.name,color,kartSpec,behind,side,laneOffset,maxSpeed,ai:true};
  });
}
