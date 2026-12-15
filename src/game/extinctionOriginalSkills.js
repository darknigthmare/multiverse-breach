// The three original expansions ship named skills beside the historical
// four-slot placeholders. Bind by pack, actor, equipment and exact skill ID.
// A fourth action comes from that actor's own equipment. The RPG skill copy
// is never displayed as a promise about the FPS version.
const skill = (id, type) => ({ id, type });
const equipment = (type, fr, en) => ({ type, name: { fr, en } });

const packs = {
  'oc-dlc-drowned-dawn': { universe: 'Thalassa Mnémique', heroes: ['neris_vale', 'oryn_pell', 'sio_lume'] },
  'oc-dlc-borrowed-hours': { universe: 'Méridien Creux', heroes: ['kael_venn', 'ysolde_quarz', 'bramm_treize'] },
  'oc-dlc-star-garden': { universe: 'Viridienne Ultime', heroes: ['eira_solenne', 'cael_rhizome', 'mousse_noeud'] }
};
const kits = new Map([
  ['neris_vale', {
    name: 'Neris Vale', weapon: 'mnemonic_sonar',
    simple: equipment('beam', 'Onde cartographique', 'Charting wave'),
    secondary: skill('neris_echo_mark', 'control'), defense: skill('neris_safe_current', 'dash'),
    special: skill('neris_true_name', 'sound_aoe')
  }],
  ['oryn_pell', {
    name: 'Oryn Pell', weapon: 'pressure_lance',
    simple: equipment('melee', 'Poussée abyssale', 'Abyssal thrust'),
    secondary: skill('oryn_decompression', 'melee_aoe'), defense: skill('oryn_bulkhead', 'shield'),
    special: skill('oryn_last_tank', 'support')
  }],
  ['sio_lume', {
    name: 'Sio Lume', weapon: 'echo_splicer',
    simple: equipment('sound', 'Écho découpé', 'Spliced echo'),
    secondary: skill('sio_feedback', 'hack_aoe'), defense: skill('sio_counter_song', 'support'),
    special: skill('sio_whole_chorus', 'beam')
  }],
  ['kael_venn', {
    name: 'Kael Venn', weapon: 'minute_blades',
    simple: equipment('dodge_strike', 'Revers de minute', 'Minute riposte'),
    secondary: skill('kael_shortcut', 'teleport'), defense: skill('kael_spare_second', 'guard'),
    special: skill('kael_refund', 'melee_aoe')
  }],
  ['ysolde_quarz', {
    name: 'Ysolde Quarz', weapon: 'chronal_suture',
    simple: equipment('energy', 'Fil chronal', 'Chronal thread'),
    secondary: skill('ysolde_stitch', 'heal'), defense: skill('ysolde_local_pause', 'time_aoe'),
    special: skill('ysolde_clean_cut', 'support')
  }],
  ['bramm_treize', {
    name: 'Bramm Treize', weapon: 'arrears_shield',
    simple: equipment('melee_aoe', 'Revers des arriérés', 'Arrears sweep'),
    secondary: skill('bramm_seize_chain', 'control'), defense: skill('bramm_moratorium', 'guard'),
    special: skill('bramm_void_invoice', 'support')
  }],
  ['eira_solenne', {
    name: 'Eira Solenne', weapon: 'photosphere_staff',
    simple: equipment('projectile', 'Étincelle de photosphère', 'Photosphere spark'),
    secondary: skill('eira_sun_seed', 'summon'), defense: skill('eira_prune_orbit', 'shield'),
    special: skill('eira_shared_light', 'heal')
  }],
  ['cael_rhizome', {
    name: 'Cael Rhizome', weapon: 'graft_blade',
    simple: skill('cael_graft_cut', 'melee'), secondary: skill('cael_root_step', 'teleport'),
    defense: equipment('guard', 'Écorce greffée', 'Grafted bark'),
    special: skill('cael_wild_union', 'earth_aoe')
  }],
  ['mousse_noeud', {
    name: 'Mousse-Nœud', weapon: 'symbiotic_nodes',
    simple: equipment('projectile', 'Spore symbiotique', 'Symbiotic spore'),
    secondary: skill('mousse_nurse_log', 'support'), defense: skill('mousse_vote', 'buff'),
    special: skill('mousse_seed_ballista', 'control')
  }]
]);
const legacy = {
  simple: ['melee', 'Signature Strike'], secondary: ['signature', 'Breach Technique'],
  defense: ['shield', 'Guard'], special: ['origin_aoe', 'Origin Burst']
};

export function getExtinctionOriginalSkill(hero, slot) {
  const kit = kits.get(hero?.id);
  if (!kit || !Object.hasOwn(legacy, slot) || hero.originalContent !== true || hero.contentOrigin !== 'oc'
    || !Object.hasOwn(packs, hero.contentPackId) || packs[hero.contentPackId].universe !== hero.universe
    || !packs[hero.contentPackId].heroes.includes(hero.id)
    || kit.name !== hero.name || kit.weapon !== hero.weapon || !Array.isArray(hero.skills)) return null;
  const [type, suffix] = legacy[slot];
  const original = hero[slot];
  if (original?.type !== type || original.name !== hero.name + ' ' + suffix) return null;
  const binding = kit[slot];
  const source = binding.id ? hero.skills.find(entry => entry?.id === binding.id) : binding;
  if (!source?.name?.fr || !source.name.en) return null;
  return {
    ...original, type: binding.type, name: source.name, skillId: binding.id || null,
    skillSource: hero.id + (binding.id ? '.skills.' + binding.id : '.weapon.' + kit.weapon),
    ...(slot === 'simple' && binding.type === 'dodge_strike' ? { dur: .2, reduce: .35 } : {})
  };
}
