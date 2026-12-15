import manifest from './originalUniversesManifest.json' with { type: 'json' };
import { adaptedEventRule } from './resonanceAdaptations.js';
// The Compression translates a local artefact into battle units. Amounts are
// base values. Contacts still go through the current engine's combat rules.
const patterns = {
  neon_total_blackout: { slow: true, haste: true, shield: 55 },
  aether_tempest_overdrive: { push: 22, slow: true },
  meridian_noonfall: { weaken: true, slow: true },
  iron_thunder_run: { push: 26, breach: true },
  helios_sunrise_protocol: { burn: 22, cleanse: ['radiated'] },
  kemet_barque_of_dawn: { cleanse: true, shield: 80, push: 18 },
  roman_eternal_forum: { cleanse: true, rally: true },
  greek_fourth_choice: { cleanse: true, perCleanse: 45 },
  norse_bifrost_reopened: { burn: 16 },
  inca_four_quarters_align: { shield: 40 },
  japan_seal_yomi: { cleanse: ['glitched'], pulses: [35, 35] },
  china_mandate_returned: { cleanse: true, perCleanse: 30, weaken: true },
  primordia_many_beginnings: { strongest: true, pulses: [45, 45, 45] },
  pirate_black_tide_broadside: { breach: true, rally: true },
  magic_unwritten_exception: { haste: true, rally: true, cleanse: true },
  hell_nine_pits_revolt: { breach: true, pulses: [98] },
  alien_concordat_unbroken: { cleanse: true, shield: 100, perCleanse: 25, pulses: [20, 20, 20, 20] },
  lovecraft_break_testament: { cleanse: true, weaken: true, shield: 95 },
  fantasy_seven_oaths_united: { strongest: true, pulses: [28, 28, 28, 28, 28, 28] },
  uchronia_history_plural: { pulses: [40, 40, 40], slow: true },
};

// Divide each world's authored base damage between its opening hit, echoes
// and burn. A cleanse bonus is conditional and damage mitigation still applies.
const originals = Object.fromEntries(
  manifest.universes.map((world) => {
    const { id, effect } = world.battleItems.find((item) => item.tier === 'ultimate');
    const pattern = patterns[id];
    const echoes = pattern.pulses?.reduce((total, amount) => total + amount, 0) || 0;
    const hit = effect.ultimateDamage - echoes - 3 * (pattern.burn || 0);
    return [id, { ...pattern, hit, charge: effect.charge, heal: effect.heal }];
  }),
);

// Keep these separate from the twenty full-ATB artefacts of the campaign.
// A signature invocation, when supported by the carrier, takes precedence.
const dedicated = {
  thalassa_chant_des_noms: { cleanse: ['glitched'], hit: 145, push: 18 },
  meridien_greve_des_secondes: { slow: true, weaken: true, haste: true },
  viridienne_germination_solaire: { heal: 145, hit: 60, burn: 20 },
  meshi_feast: { heal: 120, rally: true },
  prometheus_medpod: { cleanse: ['infected', 'radiated'], heal: 150 },
  azure_drain: { hit: 50, drain: true },
  companion_shield: { shield: 140 },
  spawn_snarks: { hit: 55, pulses: [35, 35] },
  aliens_sentries: { hit: 60, pulses: [30, 30, 30] },
  knights_of_the_round: { strongest: true, hit: 80, pulses: [55, 55, 55] },
  chain_bind: { strongest: true, slow: true, weaken: true },
  self_destruct: { delayed: 300 },
  chaff_scrambler: { slow: true, weaken: true },
  drill_drop: { strongest: true, hit: 200, breach: true },
  fire_wave: { hit: 130, burn: 15 },
  jack_box_trap: { hit: 180, push: 20 },
  hellraiser_lament_reversal: { strongest: true, hit: 190, slow: true },
  unreal_1998_nali_message: { haste: true, shield: 80 },
  harry_potter_patronus: { cleanse: true, shield: 105 },
  saw_follow_the_rules: { cleanse: true, weaken: true },
  disc_luggage: { hit: 185, push: 22 },
  joker_toxin: { slow: true, breach: true },
  dark_metal: { hit: 120, weaken: true },
  kaamelott_graal: { shield: 110, slow: true },
  a3_furnace: { strongest: true, hit: 145, burn: 35, slow: true },
  ar_betty: { hit: 135, rescue: 160 },
  covenant_airlock: { hit: 195, push: 28 },
  romulus_zerog: { hit: 125, cleanse: ['infected'], slow: true },
  p2_trophy: { strongest: true, hit: 260 },
  predators_preserve: { slow: true, haste: true, hit: 80 },
  tp_upgrade: { rally: true, hit: 140 },
  prey_mud: { shield: 100, hit: 135 },
  kok_trial: { strongest: true, hit: 95, pulses: [65, 65], breach: true },
  badlands_exile: { heal: 110, burn: 20, hit: 85 },
  avp_trial: { hit: 150, shield: 90 },
  avpr_cleaner: { cleanse: true, hit: 100, burn: 20 },
  noob_respawn: { heal: 125, slow: true },
  rammstein_pyro: { hit: 90, burn: 24, rally: true },
  soad_breakdown: { hit: 90, slow: true, pulses: [65] },
  rz_dragula: { hit: 175, push: 24 },
  daft_alive: { haste: true, hit: 135 },
  ot_scooter: { haste: true, slow: true, hit: 65 },
  splice_chimera: { slow: true, breach: true, hit: 80 },
  drebin_misfire: { slow: true, haste: true, shield: 50 },
  bb_say_my_name: { rally: true, weaken: true },
  sga_city_shield: { shield: 130, hit: 80, pulses: [35] },
  sgu_ftl_jump: { haste: true, weaken: true },
  sgi_gate_dash: { haste: true, hit: 115, shield: 40 },
  toaster_spark: { shield: 95, hit: 120 },
  evo_selenium: { cleanse: true, hit: 80, burn: 24 },
  evoa_counteragent: { weaken: true, haste: true, cleanse: ['infected'] },
  ee_front_page: { shield: 160, haste: true },
  charmed_power_three: { shield: 85, hit: 75, pulses: [45, 45] },
  buffy_slayer: { hit: 145, rally: true },
  aot_wall_breach: { strongest: true, hit: 205, haste: true },
  dn_name_rule: { strongest: true, weaken: true, breach: true },
  caw_immunity: { cleanse: ['infected', 'radiated'], hit: 155 },
  inu_machine_heart: { heal: 130, weaken: true },
  bl_lootsplosion: { hit: 160, push: 14 },
  vp_dino_sermon: { weaken: true, rally: true, shield: 30 },
  rubber_no_reason: { strongest: true, hit: 230, push: 24 },
  from_talisman_ring: { shield: 135, weaken: true },
  uzu_spiral_lock: { slow: true, hit: 75, pulses: [45, 45] },
  toxie_cleanup: { hit: 95, burn: 25, cleanse: ['radiated'] },
  exit8_anomaly_check: { cleanse: true, haste: true, shield: 80 },
  hhllc_static: { weaken: true, slow: true, hit: 80 },
  sp_food_riot: { hit: 125, slow: true },
  sperm_musical_surge: { slow: true, weaken: true, haste: true },
  sxf_mind_read: { haste: true, shield: 100 },
  terrifier_final_girl: { shield: 160, strongest: true, hit: 90 },
  fg_regrowth: { heal: 115, slow: true },
  page_story_shift: { breach: true, slow: true, hit: 70 },
  vdf_reset: { dispel: true, weaken: true, shield: 80 },
  td_master_exploder: { hit: 150, rally: true, push: 16 },
  m3gan_pairing: { shield: 140, strongest: true, slow: true, hit: 95 },
  cc_pause_cafe: { slow: true, haste: true, heal: 45 },
  oups_confusion: { weaken: true, shield: 70 },
  fiel_arrete: { slow: true, shield: 100 },
  perna_tirade: { weaken: true, slow: true, hit: 55 },
  wotw_emp: { dispel: true, weaken: true, hit: 95 },
  gb_cross_streams: { hit: 160, weaken: true },
  one_blood_rage: { hit: 140, rally: true, haste: true },
  kp_weeooweeoo: { shield: 100, slow: true },
  despiser_soulroad: { shield: 115, hit: 90, weaken: true },
  htmam_decompile: { cleanse: ['glitched'], weaken: true, breach: true },
  repo_opera: { heal: 120, hit: 110 },
  tremors_highground: { haste: true, strongest: true, hit: 195 },
  elvira_midnight: { weaken: true, slow: true, breach: true },
  skyline_blue_light: { shield: 80, hit: 130, cleanse: ['glitched'] },
  zandatsu: { strongest: true, hit: 170, heal: 90, haste: true },
  gh_star_power: { double: true },
  lilo_stitch_ohana: { rescue: 180, shield: 75, hit: 120 },
  inside_out_mixed_memory: { heal: 140, cleanse: true, shield: 65 },
  bebop_bell_peppers: { heal: 150, haste: true },
  ginosaji_head_start: { heal: 125, slow: true, haste: true },
};

export const isFullGaugeEvent = (effect) => Object.hasOwn(originals, effect);
export const getResonanceEvent = (effect) =>
  isFullGaugeEvent(effect)
    ? originals[effect]
    : Object.hasOwn(dedicated, effect)
      ? dedicated[effect]
      : adaptedEventRule(effect);
