import { getQuarantinedCanonSprite } from './runtimeSpriteQuarantine.js';
import { nexusStandIn, pixelPart } from './nexusStandIns.js';

// Independent of costume plans and booster rights. These uniforms belong to
// the emergency crew and disappear if a reviewed sheet replaces the agent.
const cut = {
  signal:['Balise des quais','Pier beacon',2], fan:['Prismes de secours','Rescue prisms',4],
  pistons:['Presse de cale','Hold press',3], arc:['Arc des écluses','Lock arc',1],
  tandem:['Éclats jumeaux','Twin shards',3], moons:['Orbites de veille','Watch orbits',2],
  streamer:['Flamme de poupe','Stern pennant',4], shell:['Coque de sauvetage','Rescue hull',1],
  stacks:['Tuyères de proue','Bow vents',4], pincer:['Pince de soute','Cargo claw',1],
  vent:['Foyer de forge','Forge hearth',3], coil:['Bobine du phare','Lighthouse coil',2],
  pack:['Treuil de coque','Hull winch',2], radar:['Onde de détresse','Distress wave',2],
  sail:['Voiles de brume','Mist sails',4], magnets:['Aimants de remorque','Tow magnets',1],
  briar:['Épines de digue','Breakwater thorns',4], arch:['Arche du chenal','Channel arch',1],
  feathers:['Plumes de vigie','Lookout plumes',3]
};
export function sentinelFor(actor){
  if(!actor || actor.sourceLocked || actor.sourceSceneId)return null;
  const review=getQuarantinedCanonSprite({id:actor.id,universe:actor.universe,incarnation:actor.incarnation});
  const suit=nexusStandIn(review);
  if(!suit)return null;
  const [fr,en]=cut[suit.gear];
  return {id:'nexus-sentinel-v1:'+suit.gear,name:{fr,en},suit};
}

export function resolveSentinel(actor,id){
  if(typeof id!=='string' || !id.startsWith('nexus-sentinel-v1:'))return null;
  const item=sentinelFor(actor);
  return item?.id===id?item:null;
}

const plates={
  runner:[
    'k...kkkkkk...k','kakkwwwwwkkkak','kwslpppppllswk','.kwkmmkkmmkwk.',
    '..kwknaankwk..','..kkawkkaakk..','..kmkakkkkmk..','..kpmkkddmpk..',
    '..knswwwwsnk..','..kaknsnsnak..','..kkddssddkk..','....kmaamk....','.....kkkk.....'],
  bastion:[
    'kk..kkkkkkkkkk..kk','kwkkssllllllsskkwk','kawwpwwwwwwwwpwwak','kpkwwpsssssspwwkpk',
    '.kkkwwkknnkkwwkkk.','..kskkkpkkpkkksk..','..ksmkakwwkakmsk..','..knskkkbbkkksnk..',
    '...kpsskwwksspk...','...kmpkksskkpmk...','...kwwskkkkswwk...','...kkamnnnnmakk...',
    '....kkmkwwkmkk....','......kkkkkk......'],
  crawler:[
    '.kkk..kkkkkkkk..kkk.','kwwwkkllppppllkkwwwk','kpspwwwwwwwwwwwwpspk',
    'knkkkpskksskkspkkknk','kmkaksakwwwwkaskakmk','.kkbksskaaaaksskbkk.',
    '..kkksmkkkkkkmskkk..','.....kmnssssnmk.....','......kkkkkkkk......'],
  drifter:[
    'k..kkkkkkkk..k','kakwwllllwwkak','kswwkppppkwwsk','kkskwkaakwkskk',
    '.knskkwkkksnk.','.kkmskwwksmkk.','..kskksskkssk.','..kkppkkppkk..',
    '....ksawks....','.....kkkk.....'],
  weaver:[
    '.kk......kk.','kwwkkkkkkwwk','kllwwwwwwllk','.kpwsssswpk.',
    '..kskaaksk..','..kkkwwkkk..','...ksbbsk...','...kswwsk...','..kpskkspk..',
    '.kwsknnkswk.','kwwkmaamkwwk','kskpmssmpksk','kkkakkkkakkk','...ksppsk...',
    '....kaak....','.....kk.....']
};
export const rescueChest=Object.fromEntries(Object.entries(plates).map(([k,rows])=>[k,pixelPart(rows)]));
export const rescueKnee=pixelPart(['.kkk.','kwwsk','kspnk','.kak.','..k..']);
export const rescueGauntlet=pixelPart(['..kkkkk..','.kwwwwsk.','kwknnskwk','ksskaaksk','kmmkwwkmk','.kkmnmmk.','...kkkk..']);
export const rescueGlove=pixelPart(['.kkkk..','kwwwsk.','kskaakk','kpsnppk','kmmnnkk','.kkkk..']);

// Splayed canvas skirts respond to a change in direction with the rear leg.
// The joint locations, foot contacts and attack sockets remain unchanged.
export function rescueSkirt({tile,link},suit,pose,x,y){
  const count=cut[suit.gear][2];
  const wide=suit.build==='bastion'||suit.build==='crawler';
  const base=y+rescueChest[suit.build].height-4;
  for(const s of [-1,1]){
    const a=x+s*(wide?5:3);
    const end=a+s*(count+3)-Math.round(pose.stride/2);
    const hem=Math.min(-4,base+5+(s===-1?count:0));
    link(a,base-3,end,hem,3,'m');
    link(a,base-1,end-s*2,hem,1,'s');
    tile('a',end-1,hem,2,1);
    tile('w',end,hem);
  }
}
