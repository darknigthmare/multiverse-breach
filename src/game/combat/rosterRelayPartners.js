// Pairs for the Cité relays. Keep both identities in the same live roster.
// A relay borrows a real action from its performer, including its targeting.
// No reliance on sort order, generated skills or the first available teammate.
const relays = new Map();
function group(universe, pairs) {
  for (const [caller, performerHeroId, slot = 'special'] of pairs) {
    if (caller === performerHeroId || relays.has(caller)) throw new Error('Invalid relay for ' + caller);
    relays.set(caller, Object.freeze({ universe, performerHeroId, slot, selectionId: 'city-roster-relay' }));
  }
}

// The twelve trios without a named deployment. Each member can answer a
// different call. Support actions retain their ally side and area of effect.
group('Aetherion: Seven Laws of Magic', [
  ['lyra_hexwind', 'nessa_vire', 'secondary'],
  ['nessa_vire', 'orin_vale'],
  ['orin_vale', 'lyra_hexwind'],
]);
group('Aevum Fracture', [
  ['elise_varenne', 'safiya_nadir'],
  ['safiya_nadir', 'tomas_grey', 'secondary'],
  ['tomas_grey', 'elise_varenne'],
]);
group('Helios 56', [
  ['celeste_ray', 'aura_7'],
  ['aura_7', 'nova_bell'],
  ['nova_bell', 'celeste_ray', 'secondary'],
]);
group('Imperium Aeternum', [
  ['aurelia_marcellina', 'numa_corvinus', 'secondary'],
  ['numa_corvinus', 'cassian_varro'],
  ['cassian_varro', 'aurelia_marcellina'],
]);
group('Infernum: Nine Pits', [
  ['mercy_ash', 'morcant_bound'],
  ['morcant_bound', 'azael_vorn'],
  ['azael_vorn', 'mercy_ash', 'secondary'],
]);
group('Iron Tempest', [
  ['mara_veylan', 'ilya_cross', 'secondary'],
  ['ilya_cross', 'anton_rook'],
  ['anton_rook', 'mara_veylan'],
]);
group('Kemet: The Devoured Sun', [
  ['nefra_balance', 'taset_lioness'],
  ['taset_lioness', 'khepri_sen'],
  ['khepri_sen', 'nefra_balance', 'secondary'],
]);
group('Mythos Primordia', [
  ['astra_vey', 'nyme_first_song'],
  ['nyme_first_song', 'korun_stoneborn', 'secondary'],
  ['korun_stoneborn', 'astra_vey'],
]);
group('Nine Realms: Last Twilight', [
  ['yrsa_rune_binder', 'eira_hrafnsdottir'],
  ['eira_hrafnsdottir', 'sten_ulfsson', 'secondary'],
  ['sten_ulfsson', 'yrsa_rune_binder'],
]);
group('The Crownless Sea', [
  ['ysara_flint', 'brann_crow', 'secondary'],
  ['brann_crow', 'milo_quill'],
  ['milo_quill', 'ysara_flint'],
]);
group('The Drowned Testament', [
  ['mara_ell', 'oona_vell'],
  ['oona_vell', 'jonas_mire', 'secondary'],
  ['jonas_mire', 'mara_ell'],
]);
group('Valedor: The Shattered Crown', [
  ['aelwen_starbough', 'goruk_ash_tusk', 'secondary'],
  ['goruk_ash_tusk', 'brokk_embervein'],
  ['brokk_embervein', 'aelwen_starbough'],
]);

// Cité visitors. Prefer the actual members of each unit and local support
// actions. Visiting alternate versions never replaces a locked incarnation.
group('Doom', [
  ['doom_marine_classic', 'doom_marine', 'secondary'],
  ['vega', 'doomslayer'],
]);
group('Final Fantasy VIII', [
  ['squall_ff8', 'rinoa_ff8', 'secondary'],
  ['rinoa_ff8', 'squall_ff8'],
  ['zell_ff8', 'quistis_ff8'],
  ['quistis_ff8', 'zell_ff8', 'secondary'],
  ['irvine_ff8', 'selphie_ff8', 'secondary'],
  ['selphie_ff8', 'irvine_ff8'],
  ['laguna_ff8', 'squall_ff8', 'secondary'],
  ['seifer_ff8', 'rinoa_ff8'],
]);
group('Final Fantasy XIII', [
  ['lightning_ff13', 'hope_ff13', 'secondary'],
  ['hope_ff13', 'lightning_ff13'],
  ['fang_ff13', 'vanille_ff13', 'secondary'],
  ['vanille_ff13', 'fang_ff13'],
  ['snow_ff13', 'sazh_ff13', 'secondary'],
  ['sazh_ff13', 'snow_ff13'],
]);
group('Final Fantasy XV', [
  ['noctis_ff15', 'lunafreya_ff15'],
  ['lunafreya_ff15', 'noctis_ff15'],
  ['gladiolus_ff15', 'ignis_ff15', 'secondary'],
  ['ignis_ff15', 'prompto_ff15'],
  ['prompto_ff15', 'gladiolus_ff15', 'secondary'],
]);
group('Halo', [
  ['arbiter', 'masterchief', 'secondary'],
  ['johnson', 'arbiter'],
  ['cortana_fragment', 'masterchief'],
  ['buck', 'johnson', 'secondary'],
]);
group('Metal Gear', [
  ['snake', 'otacon'],
  ['otacon', 'snake'],
  ['raiden', 'otacon', 'secondary'],
]);
group('Resident Evil', [
  ['leon', 'ada_wong', 'secondary'],
  ['ada_wong', 'leon'],
  ['claire_redfield', 'leon', 'secondary'],
  ['jill', 'carlos_oliveira'],
  ['carlos_oliveira', 'jill', 'secondary'],
  ['chris_redfield', 'rebecca_chambers'],
  ['rebecca_chambers', 'chris_redfield', 'secondary'],
  ['barry_burton', 'jill'],
]);
group('Spider: The Video Game', [
  ['cyber_spider_kelly', 'cyber_spider_electro_beam', 'secondary'],
  ['cyber_spider_electro_beam', 'cyber_spider_flamethrower'],
  ['cyber_spider_flamethrower', 'cyber_spider_kelly'],
]);
group('Stargate', [
  ['vala_mal_doran', 'daniel_jackson'],
  ['cam_mitchell', 'sam_carter', 'secondary'],
  ['hammond', 'oneill'],
  ['cameron_mitchell', 'tealc'],
  ['bratac', 'tealc', 'secondary'],
]);
group('Stargate Atlantis', [['carson_beckett', 'elizabeth_weir']]);
group('Stargate Infinity', [
  ['gus_bonner', 'ecgab_infinity'],
  ['stacey_bonner', 'gus_bonner', 'secondary'],
  ['ecgab_infinity', 'stacey_bonner'],
]);
group('Stargate Universe', [['eli_wallace_sgu', 'rush_sgu', 'secondary']]);
group('The Simpsons', [
  ['homer_simpson', 'marge_simpsons'],
  ['bart_simpson', 'lisa_simpson'],
  ['lisa_simpson', 'bart_simpson', 'secondary'],
  ['marge_simpsons', 'homer_simpson'],
  ['lisa_simpsons', 'maggie_simpsons', 'secondary'],
  ['maggie_simpsons', 'marge_simpsons', 'secondary'],
  ['ned_flanders', 'homer_simpson', 'secondary'],
]);
group('Tomb Raider', [['winston_tr', 'jonah_tr', 'secondary']]);

export function rosterRelayFor(id, actor, caller) {
  const match = relays.get(id);
  if (!match || caller?.universe !== match.universe || actor.universe !== match.universe) return null;
  if (actor.sourceUniverse && actor.sourceUniverse !== match.universe) return null;
  if (actor.incarnation && actor.incarnation !== caller.incarnation) return null;
  return match;
}
