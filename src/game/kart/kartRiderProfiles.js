// Configuration of each original pilot's racing suit, authored against
// the workshop mark and the role of the pilot. Dimensions in centimetres.
// Crown, optic, shoulder, back, helmet half-width, shoulder span, height.
import { coachPlan } from './kartCoachPlans.js';

const patterns=Object.create(null);
function pilot(id,crown,optic,pad,back,width,span,height,fr,en){
  patterns[id]=Object.freeze({crown,optic,pad,back,width,span,height,fr,en});
}

// Atrium
pilot('player_anchor','keel','shield','tile','plate',26,58,80,'Lest de suture','Seam ballast');
pilot('arca_mirelle','orbit','split','ribbon','silk',25,54,82,'Boucle du Voile','Veil loop');
pilot('arca_bastion','battlement','slit','tile','plate',29,64,78,'Rempart roulant','Rolling rampart');
pilot('arca_nova','blade','split','wing','battery',24,53,80,'Seconde bleue','Blue second');
pilot('arca_marrow','tusk','port','shell','pump',27,61,79,'Scellés rompus','Broken seals');
pilot('arca_sable','radio','lens','ribbon','roll',25,54,81,'Rallye d’Orison','Orison rally');
pilot('arca_loom','reed','band','seam','battery',25,55,80,'Fil de secours','Lifeline');
pilot('arca_tessera','gem','split','wing','plate',24,54,81,'Verre de faille','Rift glass');
pilot('arca_quillon','vent','port','shell','pump',27,59,80,'Relais sous pression','Pressure relay');
pilot('arca_nadir','orbit','lens','tile','vial',25,56,81,'Sonde d’abîme','Abyss probe');
pilot('arca_elyra','wing','mask','seam','silk',24,54,82,'Lumière dépliée','Unfolded light');
pilot('arca_oryn','blade','slit','shell','plate',26,59,82,'Garde du serment','Oath guard');

// Les ports de la Cité, le puits de quartz et les serres.
pilot('neris_vale','fin','port','shell','vial',27,55,79,'Plongée des salines','Salt pan dive');
pilot('oryn_pell','vent','slit','tile','pump',28,61,80,'Treuil de marée','Tide winch');
pilot('sio_lume','reed','lens','wing','vial',25,53,80,'Lueur des fosses','Trench glow');
pilot('kael_venn','rail','split','seam','roll',25,56,81,'Sillage du méridien','Meridian wake');
pilot('ysolde_quarz','gem','mask','tile','battery',26,54,80,'Tranche de quartz','Quartz slice');
pilot('bramm_treize','battlement','port','shell','pump',28,63,79,'Treizième traverse','Thirteenth sleeper');
pilot('eira_solenne','frond','shield','ribbon','silk',24,54,82,'Canopée solaire','Solar canopy');
pilot('cael_rhizome','reed','port','seam','roll',25,55,80,'Bifurcation racinaire','Root fork');
pilot('mousse_noeud','frond','lens','shell','vial',29,58,74,'Capsule de mousse','Moss capsule');

// Ghostline, courriers à vapeur, Garde des Heures
pilot('nyra_vale','radio','band','seam','battery',24,53,81,'Clef fantôme','Ghost key');
pilot('jax_rook','rail','slit','tile','battery',28,64,80,'Dette effacée','Debt erased');
pilot('imani_quell','orbit','mask','shell','vial',25,54,79,'Secours de nuit','Night shift');
pilot('elara_voss','wing','port','ribbon','silk',26,55,82,'Passage interdit','Forbidden passage');
pilot('bram_quill','vent','lens','seam','battery',25,56,80,'Régulateur libre','Free governor');
pilot('merek_flint','vent','mask','tile','pump',28,62,81,'Chaudière ouverte','Open boiler');
pilot('seraphine_meridius','crown','slit','shell','silk',25,55,81,'Minutes libres','Free minutes');
pilot('lio_ferrante','rail','port','seam','roll',24,53,77,'Cliquet d’essai','Test ratchet');
pilot('brother_ors','cowl','lens','ribbon','plate',27,58,80,'Heure blanche','Blank hour');

// Blindés de Moloch et aérodrome Terre-Lune
pilot('mara_veylan','radio','slit','tile','roll',25,56,80,'Onde à découvert','Open signal');
pilot('anton_rook','battlement','shield','tile','pump',28,63,80,'Train de secours','Rescue train');
pilot('ilya_cross','wing','split','wing','battery',24,54,81,'Sixième indicatif','Sixth call sign');
pilot('celeste_ray','orbit','port','shell','battery',27,55,80,'Chambre à bulles','Bubble chamber');
pilot('nova_bell','keel','shield','wing','pump',26,54,81,'Radio lunaire','Moon radio');
pilot('aura_7','radio','lens','shell','plate',28,56,76,'Protocole sept','Seventh protocol');

// Barque solaire, légion, îles de bronze
pilot('nefra_balance','reed','split','ribbon','roll',25,54,82,'Plume du Tribunal','Tribunal feather');
pilot('khepri_sen','crown','mask','shell','plate',28,62,79,'Barque du matin','Morning barque');
pilot('taset_lioness','ears','shield','wing','silk',26,56,81,'Crinière du nome','Mane of the nome');
pilot('aurelia_marcellina','blade','mask','ribbon','silk',25,55,80,'Flamme du forum','Forum flame');
pilot('cassian_varro','fan','slit','tile','plate',27,61,81,'Dernière cohorte','Last cohort');
pilot('numa_corvinus','wing','lens','ribbon','roll',25,54,81,'Oiseau augural','Bird of omen');
pilot('thaleia_naxos','fin','split','wing','silk',24,54,81,'Fil des îles','Island thread');
pilot('melantho_seer','cowl','band','seam','silk',26,55,80,'Futurs parallèles','Parallel futures');
pilot('doros_bronzehand','vent','port','tile','battery',27,60,78,'Rivet de bronze','Bronze rivet');

// Dernier pont, route haute, sanctuaire des objets, constellations
pilot('eira_hrafnsdottir','wing','slit','shell','plate',26,58,81,'Rive du dernier pont','Last bridge watch');
pilot('sten_ulfsson','ears','split','seam','roll',26,59,80,'Trace fraîche','Fresh tracks');
pilot('yrsa_rune_binder','frond','mask','ribbon','silk',25,54,80,'Rune des racines','Root rune');
pilot('killa_mayu','fan','shield','ribbon','roll',24,53,78,'Courrier de la route haute','High road courier');
pilot('rumi_illa','battlement','split','tile','plate',27,61,79,'Pierre sans joint','Dry stone');
pilot('sumaq_khipu','reed','band','seam','roll',25,54,81,'Cordon des passages','Passage cord');
pilot('rei_kagetsu','blade','lens','ribbon','roll',24,55,81,'Nom rendu','Name restored');
pilot('aoi_mikazuki','crown','split','wing','silk',25,55,80,'Lune du seuil','Threshold moon');
pilot('daichi_kurogane','tusk','port','tile','plate',27,60,79,'Forge des éveillés','Awakened forge');
pilot('lin_yue','orbit','band','seam','roll',24,53,82,'Encre sidérale','Star ink');
pilot('wei_long','tusk','mask','shell','silk',28,61,80,'Confluent des dragons','Dragon confluence');
pilot('mei_zhen','fan','split','ribbon','plate',25,55,80,'Lettre gravée','Engraved letter');

// Mémoire du monde, équipage libre, Lois et contrats
pilot('astra_vey','gem','band','wing','roll',25,54,82,'Atlas des origines','First atlas');
pilot('korun_stoneborn','gem','slit','tile','plate',29,64,76,'Mémoire de roche','Stone memory');
pilot('nyme_first_song','wing','mask','ribbon','silk',24,53,81,'Premier souffle','First breath');
pilot('ysara_flint','keel','port','ribbon','silk',26,56,81,'Pavillon libre','Free colours');
pilot('milo_quill','fin','lens','seam','roll',24,54,80,'Fausse carte','False chart');
pilot('brann_crow','rail','split','tile','roll',27,60,79,'Varangue de secours','Spare floor timber');
pilot('lyra_hexwind','cowl','split','seam','silk',24,54,82,'Lois composées','Combined laws');
pilot('orin_vale','cowl','port','shell','vial',26,55,79,'Essence partagée','Shared essence');
pilot('nessa_vire','blade','shield','tile','plate',27,60,80,'Faille du néant','Void fracture');
pilot('mercy_ash','cowl','mask','ribbon','roll',25,53,82,'Lettre de passage','Passage writ');
pilot('azael_vorn','tusk','band','wing','pump',28,62,81,'Troisième gouffre','Third abyss');
pilot('morcant_bound','rail','slit','shell','plate',28,63,79,'Fer volontaire','Willing iron');

// Concordat, Greywake, serment brisé et capitales de Lume
pilot('seyra_tal','gem','lens','wing','battery',26,55,81,'Prisme des colonies','Colony prism');
pilot('korr_venn','tusk','split','shell','pump',29,64,78,'Six appuis','Six points of contact');
pilot('ixo_9','orbit','lens','seam','battery',28,54,76,'Neuvième voix','Ninth voice');
pilot('mara_ell','fin','mask','seam','vial',26,55,80,'Alphabet pélagique','Pelagic alphabet');
pilot('jonas_mire','vent','lens','shell','battery',27,59,80,'Lanterne de Greywake','Greywake lamp');
pilot('oona_vell','orbit','port','ribbon','vial',25,54,81,'Carte de biais','Oblique chart');
pilot('aelwen_starbough','frond','split','wing','roll',24,53,82,'Branche de veille','Watch branch');
pilot('brokk_embervein','vent','slit','tile','pump',28,61,75,'Braise du serment','Oath ember');
pilot('goruk_ash_tusk','tusk','shield','tile','silk',29,63,79,'Défenses de cendre','Ash tusks');
pilot('elise_varenne','fan','band','seam','plate',25,55,80,'Quatre capitales','Four capitals');
pilot('tomas_grey','rail','port','tile','battery',27,61,80,'Démontage céleste','Sky salvage');
pilot('safiya_nadir','reed','shield','ribbon','roll',25,54,82,'Sources croisées','Parallel accounts');

export function riderPattern(spec){
  const coach=coachPlan(spec);
  if(!coach||!patterns[coach.id]||spec.driverSprite?.identity!==coach.id)return null;
  return patterns[coach.id];
}
