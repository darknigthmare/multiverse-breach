import routes from '../districtRoutes.json' with {type:'json'};

// The race still resolves against the original centreline, including alternate
// routes and jumps. The embankments are sampled from that same set of segments.
const styles = {
  nexus:      ['viaduct','prism','birch','#8295bb','#244057','#4eb39a','#d5edab'],
  city:       ['cable','metro','plane','#425071','#1a2636','#668554','#d7ae5e'],
  forest:     ['trestle','roots','fir','#935a38','#273341','#2b6f53','#94ba58'],
  coast:      ['cable','breakwater','palm','#b37749','#214151','#4a9369','#d3da6c'],
  ocean:      ['viaduct','glass','coral','#b5784c','#134051','#d55e68','#ffb77a'],
  industrial: ['truss','metro','stack','#b46433','#293745','#698597','#d09c67'],
  desert:     ['viaduct','vault','palm','#d69d5a','#823e35','#518061','#b4bf68'],
  snow:       ['trestle','ice','fir','#b3dcf4','#4d657b','#68a7a5','#f7fcff'],
  stage:      ['truss','prism','plane','#98486e','#342247','#8b569c','#fca098'],
  orbital:    ['viaduct','glass','prism','#789cb3','#212c4e','#49779e','#c3edf4'],
  ruins:      ['viaduct','vault','cypress','#d0b38a','#664545','#59794f','#aebb74'],
  castle:     ['trestle','vault','cypress','#ac8c75','#38424d','#316652','#8eb75f'],
  clockwork:  ['truss','brass','birch','#c37c45','#463b41','#8e8046','#ecc462'],
  laboratory: ['cable','glass','prism','#6eb5c0','#243843','#45779b','#93dbfb'],
  infernal:   ['truss','basalt','basalt','#a4452f','#2b1928','#65313a','#e47b45'],
  voxel:      ['trestle','ice','voxel','#af7541','#543d38','#347748','#88b24a']
};

// Direction on the lap, type of crossing, type of tunnel, planting and the
// two names printed in the road book for each of the original settings.
export const localWorks = {
  'Nexus de Convergence':    [1,6,'cable','prism','birch','Pont des Ancres','Voûte des Sutures','Anchor Bridge','Suture Vault'],
  'Thalassa Mnémique':       [3,9,'viaduct','glass','coral','Écluses de cuivre','Registres de sel','Copper Locks','Salt Records'],
  'Méridien Creux':          [4,8,'truss','brass','birch','Passage des secondes','Réserve de la Chronobanque','Second Hand Walk','Chronobank Reserve'],
  'Viridienne Ultime':       [3,6,'trestle','roots','fern','Bois greffé','Nef des radicelles','Grafted Wood','Rootlet Nave'],
  'Neon Requiem':            [1,8,'cable','metro','plane','Rail des enseignes','Ligne du bazar','Sign Rail','Bazaar Line'],
  'The Aether Crown':        [5,10,'cable','brass','stack','Pont suspendu des docks','Conduite de la forge','Dock Suspension Bridge','Forge Conduit'],
  'Meridian Clockwork':      [5,8,'truss','brass','cypress','Arche du Balancier','Échappement de l’Astrarium','Pendulum Arch','Astrarium Escapement'],
  'Iron Tempest':            [2,6,'truss','metro','stack','Triage de la Ligne-Cendre','Abri de Zephyr','Ash Line Yard','Zephyr Shelter'],
  'Helios 56':               [3,7,'viaduct','prism','palm','Esplanade des fanfares','Silo de la Lune','Parade Span','Moon Silo'],
  'Kemet: The Devoured Sun': [2,7,'viaduct','vault','palm','Pesée du cœur','Galerie du disque','Weighing of the Heart','Sun Disc Gallery'],
  'Imperium Aeternum':       [3,7,'viaduct','vault','cypress','Aqueduc des légions','Bouche du forum','Legion Aqueduct','Forum Mouth'],
  'Aegea: War of the Moirai':[1,9,'cable','vault','cypress','Fils des Moires','Stoa du destin','Moirai Threads','Fate Stoa'],
  'Nine Realms: Last Twilight':[3,8,'trestle','ice','fir','Traversée des mondes','Racines de givre','Realms Crossing','Rime Roots'],
  'Tawantinsuyu: The Split Sun':[4,9,'trestle','vault','fern','Cordes de l’aube','Terrasses jumelles','Dawn Ropes','Twin Terraces'],
  'Yomi no Kage':            [2,8,'trestle','roots','blossom','Pont aux pétales','Bois des lanternes','Petal Bridge','Lantern Grove'],
  'Mandate of Nine Heavens': [4,7,'viaduct','vault','blossom','Rives du mandat','Porte des neuf sceaux','Mandate Banks','Nine Seals Gate'],
  'Mythos Primordia':        [2,7,'cable','prism','prism','Détroit des origines','Faille de nacre','Origin Strait','Mother-of-pearl Rift'],
  'The Crownless Sea':       [2,7,'trestle','breakwater','palm','Estacade des capitaines','Brise-lames du port','Captains’ Pier','Harbour Breakwater'],
  'Aetherion: Seven Laws of Magic':[2,7,'cable','prism','birch','Pont des sept lois','Cristal des arcanes','Seven Laws Bridge','Arcane Crystal'],
  'Infernum: Nine Pits':     [4,8,'truss','basalt','basalt','Chaînes du brasier','Gueule des fosses','Blaze Chains','Pit Mouth'],
  'Ilyr Concordat':          [3,8,'viaduct','glass','prism','Assemblée haute','Paroi du Concordat','High Assembly','Concordat Hull'],
  'The Drowned Testament':   [3,9,'truss','breakwater','coral','Nef des amarres','Crypte noyée','Mooring Nave','Drowned Crypt'],
  'Valedor: The Shattered Crown':[2,7,'viaduct','vault','fir','Rempart des éclats','Voûte royale','Shard Rampart','Royal Vault'],
  'Aevum Fracture':          [3,8,'cable','brass','prism','Faille du cadran','Écluse des instants','Dial Rift','Moment Lock']
};

const clamp=x=>Math.min(1,Math.max(0,x));
const smooth=x=>x*x*(3-2*x);
const ramp=(x,a,b)=>smooth(clamp((x-a)/(b-a)));
export function project(span,u,v){
  return [span.x+span.tx*u-span.tz*v,span.z+span.tz*u+span.tx*v];
}
export function distanceFromTrack(plan,x,z){
  let nearest=Infinity;
  for(const s of plan.segments){
    const dx=x-s.x,dz=z-s.z;
    const u=Math.max(-s.length/2,Math.min(s.length/2,dx*s.tx+dz*s.tz));
    const a=dx-u*s.tx,b=dz-u*s.tz;
    nearest=Math.min(nearest,a*a+b*b);
  }
  return Math.sqrt(nearest);
}

// Shared by the depth-tested mesh and the 2D perspective view.
const roundedBore=[[-1,-9],[-1,48],[-.93,72],[-.71,91],[-.38,105],[0,110],[.38,105],[.71,91],[.93,72],[1,48],[1,-9]];
const vaultedBore=[[-1,-9],[-1,61],[-.72,93],[-.2,104],[.2,104],[.72,93],[1,61],[1,-9]];
export function tunnelProfile(kind){
  return ['brass','roots','vault','breakwater'].includes(kind)?roundedBore:vaultedBore;
}

function site(plan,index,wanted,kind){
  const seg=plan.segments[index];
  const margin=plan.half+15;
  // Bank supports stand outside the shoulder. Clip both ends at curves,
  // crossings and switchbacks that would otherwise run through a pillar.
  let lo=Infinity,hi=-Infinity,start=null;
  for(let u=-Math.min(123,seg.length/2-5);u<=Math.min(123,seg.length/2-5);u+=4){
    const clear=[-margin,margin].every(v=>{
      const [x,z]=project(seg,u,v);
      return distanceFromTrack(plan,x,z)>plan.half+10;
    });
    if(!clear){start=null;continue;}
    if(start===null)start=u;
    if(u-start>hi-lo){lo=start;hi=u;}
  }
  if(!(hi-lo>=44))return null;
  const [x,z]=project(seg,(lo+hi)*.5,0);
  const preference=Math.abs(index-wanted);
  const raw={...seg,x,z,kind,span:hi-lo,margin};
  // Give the authored site priority unless its straight is particularly short.
  const length=Math.min(hi-lo,134);
  const score=length-9*Math.min(preference,plan.segments.length-preference)
    +(index===wanted?58:0)-(index===0||index===plan.segments.length-1?64:0);
  return {...raw,score};
}
// Give ordinary bridges and tunnels a place name in both languages. In
// an arcade-derived course pick the closest marked building twice, reserving
// a different one for the tunnel. Older tracks use their local shop signs.
function localSignposts(track,bridge,tunnel){
  const anchors=(track.environment?.landmarks||[]).filter(p=>
    !p.decorative&&p.label&&p.labelEn&&Number.isFinite(p.x+p.z));
  const stops=routes[track.universe]?.[3];
  const nearest=(gate,index)=>{
    const dist=p=>Math.hypot(p.x-gate.x,p.z-gate.z);
    const p=anchors.sort((a,b)=>dist(a)-dist(b)).shift();
    return p?[p.label,p.labelEn]:stops?.[index]?.slice(0,2).map(s=>s.split(' · ')[0]);
  };
  return [nearest(bridge,0),nearest(tunnel,2)];
}
const cache=new WeakMap();
export function kartTopography(track){
  if(cache.has(track))return cache.get(track);
  const theme=track.environment?.theme||(track.universe?null:'nexus');
  const points=track.waypoints;
  if(!styles[theme]||!points?.length||points.length<6||!track.roadWidth)return null;
  const profile=localWorks[track.universe],style=styles[theme];
  const seed=[...(track.id||'')].reduce((n,c)=>(Math.imul(n,31)+c.codePointAt(0))>>>0,19);
  const segments=points.map((a,index)=>{
    const b=points[(index+1)%points.length],dx=b.x-a.x,dz=b.y-a.y,length=Math.hypot(dx,dz)||1;
    return {index,length,tx:dx/length,tz:dz/length,x:(a.x+b.x)*.5,z:(a.y+b.y)*.5};
  });
  const n=segments.length;
  const plan={half:track.roadWidth/2,segments,seed,theme,coastal:['ocean','coast'].includes(theme),
    planting:profile?.[4]||style[2],frame:style[3],stone:style[4],leaf:style[5],tip:style[6]};
  const select=(desired,kind,avoid)=>segments.map(s=>site(plan,s.index,desired,kind))
    .filter(s=>s&&(!avoid||(s.index!==avoid.index&&Math.hypot(avoid.x-s.x,avoid.z-s.z)>170)))
    .sort((a,b)=>b.score-a.score)[0];
  const bridge=select(profile?.[0]??Math.round(n*(.13+(seed%19)/100)),profile?.[2]||style[0]);
  const tunnel=select(profile?.[1]??Math.round(n*(.58+(seed%21)/100)),profile?.[3]||style[1],bridge);
  if(!bridge||!tunnel)return null;
  if(profile){
    bridge.name=[profile[5],profile[7]];
    tunnel.name=[profile[6],profile[8]];
  }else{
    const [west,east]=localSignposts(track,bridge,tunnel);
    bridge.name=['Pont','Bridge'].map((s,k)=>west?s+' · '+west[k]:s);
    tunnel.name=['Tunnel','Tunnel'].map((s,k)=>east?s+' · '+east[k]:s);
  }
  plan.bridge=bridge;plan.tunnel=tunnel;
  cache.set(track,plan);
  return plan;
}

// Surface height for wheels and track art. The separate bed drops below the
// deck, with a planar sea at y=0. Drivers leaving the roadway stay supported.
export function shapeTerrain(track,base){
  const plan=kartTopography(track);
  if(!plan)return base;
  const {bridge:b,half,seed,coastal}=plan;
  const shift=seed%31,relief=plan.theme==='snow'||plan.theme==='desert'?1.5:1;
  const field=(x,z,bed)=>{
    const dx=x-b.x,dz=z-b.z,u=dx*b.tx+dz*b.tz,v=dz*b.tx-dx*b.tz;
    const along=ramp(Math.abs(u),b.span*.46+90,b.span*.14);
    const across=ramp(Math.abs(v),half+90,half+16);
    const bank=along*across;
    const grade=base(x,z)+bank*(coastal?14:10)+(coastal?7:0);
    const dist=distanceFromTrack(plan,x,z)-half;
    const shore=ramp(dist,9,coastal?72:120);
    const ripple=Math.sin(x*.021+shift)*Math.sin(z*.028-shift)+.55*Math.cos((x+z)*.034);
    const earth=coastal?-6+8*ripple:grade+(12+9*ripple)*relief;
    const dip=bed?ramp(Math.abs(u),b.span*.56,b.span*.36)*ramp(Math.abs(v),half+76,half+14):0;
    const level=grade+(earth-grade)*shore;
    if(bed)return level-1.6-dip*(coastal?Math.max(0,level+9):29);
    return coastal?Math.max(0,level):level;
  };
  const height=(x,z)=>field(x,z,false);
  height.bed=(x,z)=>field(x,z,true);
  height.plan=plan;
  return height;
}
