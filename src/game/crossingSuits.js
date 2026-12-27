import bindings from './mantleBindings.json' with {type:'json'};
import { planInlay } from './wardrobeInlays.js';
import { expeditionMantles,fieldUniforms } from './expeditionMantles.js';
import { specialFrame } from './nexusStandInMoves.js';
import { fittingDrawer } from './crossingDrawer.js';
import { createReducedMotionReader } from './reducedMotion.js';

// Full enclosed field gear. These original shells are never passed off as
// the identity, costume artwork or approved sprite of the pilot underneath.
const silhouettes = {
  armure:['Portefaix','Bearer'], tenue:['Estafette','Outrider'], civil:['Éclusier','Lock Keeper'],
  scène:['Carillon','Chimes'], machine:['Marcheur','Walker'], créature:['Limier','Hound'],
  mascotte:['Luciole','Firefly'], ensemble:['Essaim','Swarm'], écho:['Vigile','Vigil'], objet:['Reliquaire','Reliquary']
};
// Material, finish, and dorsal component ordered by the host workshop.
// A crossed suit borrows a real workshop and its dyes from the dossier.
const finish = {
  nexus:['Céramique des Ancres','Anchor ceramic',0,0],
  marée:['Nacre des sondes','Sounder nacre',1,1],
  horloge:['Laiton de la Chronobanque','Chronobank brass',2,2],
  jardin:['Fibres orbitales','Orbital fibres',3,3],
  néon:['Verre des minutes bleues','Blue minute glass',4,4],
  vapeur:['Tôle des dirigeables','Airship plating',2,5],
  cadran:['Cuivre des remonteurs','Winders’ copper',2,2],
  train:['Acier des dérives','Tailfin steel',0,5],
  lune:['Émail lunaire','Lunar enamel',0,6],
  soleil:['Or de la barque solaire','Solar barque gold',2,7],
  foyer:['Bronze du forum','Forum bronze',2,8],
  fil:['Soie des fuseaux','Spindle silk',5,9],
  rune:['Givre des travées','Span rime',4,10],
  nœud:['Tresse des chasquis','Runner braid',5,9],
  papier:['Laque des ofuda','Ofuda lacquer',0,11],
  fleuve:['Jade des requêtes','Petition jade',1,7],
  chant:['Quartz du premier nom','First name quartz',4,6],
  mer:['Toile de misaine','Foresail cloth',5,1],
  lois:['Cristal des licences','Licence crystal',4,10],
  cendre:['Obsidienne des saisies','Seizure obsidian',4,8],
  facette:['Prisme du quorum','Quorum prism',4,4],
  phare:['Verre du reflux','Ebb glass',1,1],
  forge:['Acier des clans','Clan steel',0,8],
  livres:['Velours des témoins','Witness velvet',5,11]
};

// Crown profile, back device, hand tool, offset of the moving seam. Each
// original has a fitting independent of their existing four outfits.
export const crossingFittings = {
  player_anchor:[0,0,0,6],arca_mirelle:[1,9,2,1],arca_bastion:[2,8,7,5],arca_nova:[3,6,6,3],
  arca_marrow:[4,5,4,0],arca_sable:[5,1,1,4],arca_loom:[6,9,5,2],arca_tessera:[7,4,3,7],
  arca_quillon:[8,11,2,5],arca_nadir:[9,10,0,2],arca_elyra:[10,3,6,1],arca_oryn:[11,2,5,0],
  neris_vale:[1,1,2,2],oryn_pell:[2,1,7,4],sio_lume:[10,6,1,5],
  kael_venn:[5,2,5,0],ysolde_quarz:[7,10,3,1],bramm_treize:[2,2,4,6],
  eira_solenne:[3,3,6,2],cael_rhizome:[6,3,0,5],mousse_noeud:[1,3,5,0],
  nyra_vale:[7,4,1,1],jax_rook:[2,4,4,5],imani_quell:[11,4,3,7],
  elara_voss:[8,5,6,6],bram_quill:[1,5,2,0],merek_flint:[4,5,4,2],
  seraphine_meridius:[11,2,3,3],lio_ferrante:[5,2,2,7],brother_ors:[2,5,7,1],
  mara_veylan:[4,5,1,5],anton_rook:[8,8,7,3],ilya_cross:[0,4,4,1],
  celeste_ray:[3,6,6,0],nova_bell:[1,6,2,6],aura_7:[0,6,3,1],
  nefra_balance:[3,7,5,7],khepri_sen:[6,7,7,4],taset_lioness:[8,7,1,1],
  aurelia_marcellina:[11,8,2,5],cassian_varro:[8,8,0,2],numa_corvinus:[9,11,5,7],
  thaleia_naxos:[10,9,5,1],melantho_seer:[3,9,3,2],doros_bronzehand:[4,8,4,7],
  eira_hrafnsdottir:[8,10,0,4],sten_ulfsson:[4,10,7,1],yrsa_rune_binder:[10,10,5,7],
  killa_mayu:[6,7,6,0],rumi_illa:[2,9,0,5],sumaq_khipu:[11,9,2,2],
  rei_kagetsu:[5,11,1,7],aoi_mikazuki:[10,11,6,3],daichi_kurogane:[4,11,7,0],
  lin_yue:[1,7,3,6],wei_long:[8,7,7,2],mei_zhen:[11,3,2,4],
  astra_vey:[3,10,6,0],korun_stoneborn:[2,10,4,3],nyme_first_song:[10,6,5,7],
  ysara_flint:[5,1,0,4],milo_quill:[1,11,2,2],brann_crow:[9,1,4,6],
  lyra_hexwind:[10,10,6,2],orin_vale:[1,10,2,5],nessa_vire:[6,10,7,1],
  mercy_ash:[9,8,3,7],azael_vorn:[4,8,1,3],morcant_bound:[2,5,0,5],
  seyra_tal:[7,4,3,6],korr_venn:[11,10,0,2],ixo_9:[0,10,5,4],
  mara_ell:[1,1,6,5],jonas_mire:[5,1,0,1],oona_vell:[10,1,3,7],
  aelwen_starbough:[6,3,1,0],brokk_embervein:[2,8,4,6],goruk_ash_tusk:[4,8,7,2],
  elise_varenne:[11,11,2,1],tomas_grey:[8,2,4,4],safiya_nadir:[7,2,3,7]
};

const suits = new Map(), prefix='nexus-crossing-v1:';
export function crossingSuits(actor) {
  const id=actor?.id;
  if (!id || actor.sourceLocked || actor.sourceSceneId || !Object.hasOwn(bindings,id)
      || bindings[id].universe!==actor.universe) return [];
  if (suits.has(id)) return suits.get(id);
  const own=planInlay(actor,'nexus'),other=planInlay(actor,'cross');
  if(!own || !other)return [];
  const {accent,standIn}=bindings[id];
  const cut=standIn?'armure':own.cut;
  const [fr,en]=silhouettes[cut];
  const [garment]=fieldUniforms(actor);
  const [body]=expeditionMantles(actor);
  const [a,b,x,y]=body.pattern;
  const stamp=garment?.symbol ?? (a%16);
  const fit=crossingFittings[id] || [(stamp+b)%12,(stamp+x)%12,(stamp+y)%8,a%8];
  const pair=[own,other].map((ink,guest)=>{
    const [label,material,finishId,device]=finish[ink.stamp];
    const host=guest?other.host:'Nexus de Convergence';
    // Leave the home crown profile readable across versions, but reserve a
    // different faceplate, tool and silhouette for the visiting workshop.
    const rig=[(fit[0]+guest*5)%12,guest?device:fit[1],(fit[2]+guest*3)%8,fit[3]];
    return Object.freeze({id:prefix+id+(guest?':cross':':home'),heroId:id,universe:actor.universe,
      name:{fr:fr+' · '+label,en:en+' · '+material},host,cut,guest:!!guest,
      finish:finishId,rig:Object.freeze(rig),accent,cloth:ink.cloth,thread:ink.thread,
      mark:ink.mark,stitch:(x+y*17+stamp)%31,trim:(a+b*5)%8,crest:stamp});
  });
  suits.set(id,Object.freeze(pair));
  return pair;
}
const drawer=fittingDrawer();
function stockFor(actor,id) {
  if(typeof id!=='string'||!id.startsWith(prefix))return null;
  return crossingSuits(actor).find(item=>item.id===id)||null;
}
export function changeCrossingRig(actor,id,code) {
  const stock=stockFor(actor,id);
  if(!stock||!Object.hasOwn(crossingFittings,stock.heroId))return null;
  return drawer.change(stock,code);
}
export function resolveCrossingSuit(actor,id) {
  const stock=stockFor(actor,id);
  return stock&&Object.hasOwn(crossingFittings,stock.heroId)?drawer.get(stock):stock;
}
export function wornCrossingSuit(actor) {
  if(actor?.activeSkin?.kind!=='crossing' || actor.sourceLocked || actor.sourceSceneId)return null;
  const id=actor.activeSkin.id;
  const original=actor.sourceHeroId || actor.sourceId || actor.heroId;
  if(!Object.hasOwn(bindings,actor.id) && original) {
    return resolveCrossingSuit({id:original,universe:actor.universe},id);
  }
  return resolveCrossingSuit(actor,id);
}

const reduced=createReducedMotionReader();
const rows={run:1,dash:1,walk:1,move:1,jump:2,air:2,fall:2,
  attack:3,secondary:3,special:4,super:4,cast:4,support:4,
  defense:5,block:5,guard:5,parry:5,hit:6,hurt:6,stun:6,dead:7,ko:7,defeat:7};
export function crossingPose(actor,time,still=reduced()) {
  const row=Object.hasOwn(rows,actor.state)?rows[actor.state]:0;
  const tick=Number.isFinite(time)?Math.max(0,time):0;
  const step=row===1 && actor.state==='walk'?7:[9,4,5,3,4,6,5,7][row];
  const frame=still?[0,2,3,4,4,2,2,7][row]:row===4?specialFrame(actor,tick):
    row===7?Math.min(7,Math.floor(tick/step)):Math.floor(tick/step)%8;
  return [row,frame];
}
