import plans from './kartWorkshopPlans.json' with { type: 'json' };

// Competing incarnations retain the existing commissioned model, with
// different rear hardware for the editions which used identical faces or projected outlines.
const editions = Object.freeze({
  harry_potter:4,max_rockatansky_fr:3,buck:2,bishop_aliens:6,newt_hadley:1,
  harrigan_p2_core:0,harrigan_p2:8,naru_prey:5,royce_predators:0,niobe:7,
  mai_valentine:4,rachel_alucard:5,hazama:7,hermione_granger:9,ron_weasley:1,
  leia:3,obiwan:9,furiosa_fr:8,nux_fr:2,lisa_simpsons:6,
  morcant_bound:0,terminator_sarah_connor:5,jim_gordon_tdk:1,merlin_kaamelott:6,rei_kagetsu:5
});

const bodies = [
  ['Pulsar','Pulsar','pulsar','circuit'],['Écume','Seafoam','spray','water'],
  ['Flèche','Bolt','bolt','neon'],['Enclume','Anvil','anvil','armor'],
  ['Canopée','Canopy','canopy','leaves'],['Baladin','Bard','bard','equalizer'],
  ['Oratoire','Oratory','oracle','runes'],['Sirocco','Sirocco','drift','crystals']
];
export const NEXUS_KART_BODIES = Object.freeze(bodies.map(b=>'nexus-'+b[2]));
const noses = [
  ['Bouclier à trois pans','Three-face shield'],['Étrave fendue','Split bow'],
  ['Longue portée','Fog lamps'],['Optique centrale','Central lens'],['Grille sonore','Speaker grille'],
  ['Pointe de cristal','Crystal tip'],['Traverse renforcée','Reinforced bar'],
  ['Dièdre lumineux','Light wedge'],['Double admission','Twin intake'],['Pare-chocs tubulaire','Tube bumper']
];
const sides = [
  ['Écailles','Scales'],['Ailes delta','Delta wings'],['Coffres latéraux','Side cases'],
  ['Disques','Turntables'],['Turbines','Turbines'],['Arcs','Arches'],
  ['Jupes fendues','Split skirts'],['Patins','Skids'],['Stabilisateurs','Outriggers'],['Pétales','Petals']
];
const tails = [
  ['Aileron droit','Flat spoiler'],['Dérives jumelles','Twin fins'],['Tuyères','Jet nozzles'],
  ['Collecteur triple','Triple exhaust'],['Arceaux','Roll hoops'],['Volets ouverts','Open flaps'],
  ['Balises','Beacons'],['Flèche inversée','Inverted sweep'],['Raidisseurs','Rear truss'],['Moulins','Wind wheels']
];
const rims = ['Rallye','Sport','Raid'];
const width = ['étroit','standard','large'], widthEn = ['narrow','standard','wide'];
export function axleSettings(index) {
  const size=Math.floor(index/3);
  return {wheelX:[.77,.89,1.02][index%3],wheelZ:[.91,1.03,1.13][size],
    radius:[.31,.27,.36][size],wheelWidth:[.24,.22,.31][size]};
}
export function kartFitLabels(fit,lang='fr'){
  if(!fit)return [];
  const i=lang==='fr'?0:1;
  if(fit.edition)return [tails[fit.tail][i]];
  return [bodies[fit.body][i],noses[fit.nose][i],sides[fit.side][i],tails[fit.tail][i],
    rims[Math.floor(fit.stance/3)]+' '+(i?widthEn:width)[fit.stance%3]];
}
export function workshopProfiles(historical) {
  const profiles = {...historical};
  for(const [id,tail] of Object.entries(editions)){
    const old=profiles[id],fit=Object.freeze({edition:true,tail});
    profiles[id]={...old,fit,recognition:[...old.recognition,...kartFitLabels(fit)]};
  }
  for(const [id,code] of Object.entries(plans)){
    const [body,nose,side,tail,stance]=Array.from(code,Number);
    const fit=Object.freeze({body,nose,side,tail,stance});
    const {wheelX,wheelZ,radius}=axleSettings(stance);
    profiles[id]={
      fit,model:NEXUS_KART_BODIES[body],variant:null,
      sourceKind:'universe-invention',referenceVehicle:null,sourceUrls:[],
      width:wheelX*2,wheelbase:wheelZ*2,wheelRadius:radius,
      recognition:kartFitLabels(fit),recognitionEn:kartFitLabels(fit,'en'),
      label:bodies[body][0]+' · '+noses[nose][0],labelEn:bodies[body][1]+' · '+noses[nose][1],
      rationale:'Modèle du Nexus. La géographie du quartier guide le châssis et les dérives. Les attributs du pilote guident le nez et la voie.'
    };
  }
  return profiles;
}

// Keep one local material or emblem on the new body. Dedicated shapes
// retained by the legacy racing models never transfer to a new vehicle.
const common = new Set(['armor','antenna','tools','gears','lamp','lanterns','steam','books','leaves',
  'flowers','gems','treasure','suture','circuit','scanner','star','electric','moon','sun','snow',
  'fire','water','vines','rainbow','neon','cards','flag','speakers','guitar','film',
  'pixel','medical','camera','vinyl','clock','exhaust','spines','crystals','runes','equalizer']);
export function workshopMotifs(body,local) {
  const first=bodies[body][3];
  return [first,local?.find(m=>m!==first && common.has(m)) || (first==='circuit'?'gems':'circuit')];
}
