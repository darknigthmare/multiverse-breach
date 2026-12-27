// Neck X/Y, shoulder span, torso length and waist offset. Each binding is
// measured on the field edition, never applied to a moving combat atlas.
// Coordinates follow the SVG viewBox (80×100), illustrated edition (480×720)
// or first pose of the campaign outfit (200×200).
export const firstOutfitFit = {
  neris_vale: [38, 29, 26, 19, -1],
  oryn_pell: [37, 37, 23, 16, 0],
  sio_lume: [37, 38, 20, 17, -1],
  kael_venn: [37, 30, 21, 21, -3],
  ysolde_quarz: [40, 28, 21, 21, -2],
  bramm_treize: [36, 30, 20, 19, -1],
  eira_solenne: [36, 28, 19, 17, 1],
  cael_rhizome: [37, 30, 21, 18, -2],
  mousse_noeud: [40, 45, 28, 15, 0],
  player_anchor: [39, 25, 30, 25, -2],
  arca_nova: [38, 25, 27, 24, 0],
  arca_marrow: [40, 26, 29, 24, -2],
  arca_sable: [37, 29, 24, 21, -1],
  arca_loom: [39, 30, 26, 21, -1],
  arca_tessera: [41, 28, 29, 24, 0],
  arca_quillon: [38, 28, 27, 26, -1],
  arca_nadir: [39, 24, 29, 24, -4],
  arca_elyra: [39, 29, 28, 22, -1],
  arca_oryn: [40, 26, 30, 23, -4],
  arca_mirelle: [260, 173, 103, 99, 10],
  arca_bastion: [242, 122, 169, 126, 6],
  seraphine_meridius: [283, 158, 111, 111, 11],
  nyra_vale: [103, 70, 31, 35, 3],
  jax_rook: [122, 51, 36, 36, 1],
  imani_quell: [91, 48, 29, 39, -5],
  elara_voss: [106, 73, 29, 30, -2],
  bram_quill: [90, 58, 34, 39, -3],
  merek_flint: [101, 57, 48, 41, 1],
  lio_ferrante: [100, 58, 35, 35, -1],
  brother_ors: [90, 62, 42, 33, -2],
  mara_veylan: [86, 51, 38, 38, -3],
  anton_rook: [82, 50, 49, 42, -4],
  ilya_cross: [91, 76, 24, 29, -2],
  celeste_ray: [90, 65, 34, 34, -3],
  nova_bell: [101, 54, 35, 33, 1],
  aura_7: [102, 62, 50, 32, 1],
  nefra_balance: [114, 68, 32, 30, 1],
  khepri_sen: [91, 39, 34, 37, 1],
  taset_lioness: [102, 84, 31, 28, 1],
  aurelia_marcellina: [99, 73, 31, 26, -2],
  cassian_varro: [104, 55, 42, 38, -2],
  numa_corvinus: [104, 86, 31, 32, -1],
  thaleia_naxos: [110, 69, 30, 30, 0],
  melantho_seer: [100, 65, 28, 30, -1],
  doros_bronzehand: [115, 59, 45, 37, -2],
  eira_hrafnsdottir: [106, 57, 34, 43, -4],
  sten_ulfsson: [94, 72, 39, 36, 3],
  yrsa_rune_binder: [101, 64, 34, 34, -1],
  killa_mayu: [117, 58, 41, 37, -1],
  rumi_illa: [110, 72, 40, 33, -4],
  sumaq_khipu: [101, 46, 37, 36, -1],
  rei_kagetsu: [95, 48, 33, 33, 1],
  aoi_mikazuki: [104, 56, 27, 27, 3],
  daichi_kurogane: [105, 61, 43, 37, 4],
  lin_yue: [111, 80, 29, 28, -1],
  wei_long: [79, 80, 36, 29, 0],
  mei_zhen: [103, 53, 29, 28, -3],
  astra_vey: [110, 49, 33, 41, 2],
  korun_stoneborn: [103, 41, 52, 48, 3],
  nyme_first_song: [104, 54, 32, 30, -1],
  ysara_flint: [109, 49, 39, 35, 1],
  milo_quill: [106, 50, 41, 45, 3],
  brann_crow: [89, 52, 42, 41, 1],
  lyra_hexwind: [87, 55, 36, 38, 4],
  orin_vale: [92, 48, 40, 44, -2],
  nessa_vire: [118, 71, 23, 24, 1],
  mercy_ash: [116, 77, 29, 29, 3],
  azael_vorn: [103, 38, 41, 44, 1],
  morcant_bound: [108, 48, 49, 39, 0],
  seyra_tal: [84, 65, 35, 37, 4],
  korr_venn: [104, 43, 37, 49, 4],
  ixo_9: [104, 56, 40, 33, 1],
  mara_ell: [77, 68, 38, 32, 4],
  jonas_mire: [104, 43, 40, 49, 3],
  oona_vell: [100, 52, 31, 37, 1],
  aelwen_starbough: [94, 57, 31, 30, -1],
  brokk_embervein: [102, 74, 54, 31, -2],
  goruk_ash_tusk: [107, 60, 59, 46, -3],
  elise_varenne: [106, 49, 32, 44, -1],
  tomas_grey: [105, 45, 40, 50, 1],
  safiya_nadir: [114, 61, 33, 36, 3]
};

// Local coordinates range from -50 to 50 at the shoulders, 0 to 100
// between the collar and belt. Every panel is shared by the card and canvas.
const seams = {
  convergence: [
    ['#18283c', 'M-48 2 L-23 0 0 24 23 0 48 2 34 31 26 94 0 126 -26 94 -34 31Z'],
    ['#ecf8ee', 'M-44 4 L-26 4 0 32 26 4 44 4 0 52Z'],
    ['#26425a', 'M-27 56 L0 74 27 56 24 93 0 112 -24 93Z'],
    ['#44ffec', 'M-26 69 L0 86 26 69 25 79 0 96 -25 79Z'],
    ['#6cffee', 'M-6 28 L-17 36 -17 49 0 62 17 49 17 36 7 28 7 39 10 41 10 46 0 53 -10 46 -10 41 -6 39Z']
  ],
  expedition: [
    ['#52362f', 'M-60 22 L-41 0 -18 2 -13 26 -41 44 -62 35Z'],
    ['#c66731', 'M-54 21 L-39 6 -23 7 -20 17 -38 30Z'],
    ['#94502c', 'M-34 7 L-15 2 35 93 20 101Z'],
    ['#ffd381', 'M-28 10 L-22 8 26 93 21 94Z'],
    ['#422c2a', 'M-33 86 L34 82 35 99 -31 103Z'],
    ['#9a552d', 'M-38 87 L-8 85 -7 119 -39 123Z M10 84 L35 82 39 107 12 111Z'],
    ['#ffbd50', 'M-37 87 L-9 85 -10 96 -24 102 -37 98Z M12 85 L35 84 34 93 24 97 12 94Z']
  ],
  nocturne: [
    ['#342055', 'M-59 31 L-44 6 -24 0 1 13 27 0 45 8 58 32 32 24 20 46 0 64 -26 44 -34 22Z'],
    ['#af80db', 'M-54 25 L-38 9 -26 9 -9 24 -19 36 -34 17Z M54 25 L38 9 26 9 9 24 19 36 34 17Z'],
    ['#6b448d', 'M-23 18 L-6 25 -17 101 -33 146 -38 117 -26 83Z M23 18 L6 25 17 101 33 146 38 117 26 83Z'],
    ['#f3edff', 'M-25 7 L0 18 25 7 0 42Z M-24 64 L-20 79 -26 88 -30 77Z M24 64 L20 79 26 88 30 77Z'],
    ['#e1a3ff', 'M0 10 L11 22 0 35 -11 22Z']
  ],
  commando: [
    ['#202f32', 'M-42 9 L-22 0 -12 23 12 23 22 0 42 9 33 97 0 107 -33 97Z'],
    ['#7a8760', 'M-36 11 L-24 5 -14 30 14 30 24 5 36 11 30 54 0 64 -30 54Z'],
    ['#353f34', 'M-31 13 L-25 12 -15 51 -24 48Z M31 13 L25 12 15 51 24 48Z'],
    ['#96a175', 'M-30 62 L-6 68 -8 91 -31 87Z M30 62 L6 68 8 91 31 87Z'],
    ['#ffc56b', 'M-18 33 H18 V43 H-18Z M-4 86 H4 V98 H-4Z']
  ]
};
const bindings = new Map();

export function fieldTailoring(outfit, collection) {
  if (!outfit || !Object.hasOwn(firstOutfitFit, outfit.heroId) || !Object.hasOwn(seams, collection)) return null;
  const key = outfit.id + '/' + collection;
  if (!bindings.has(key)) {
    const [x, y, w, h, dx] = firstOutfitFit[outfit.heroId];
    const [width, height] = outfit.scene ? [480, 720] : outfit.fieldPose ? [200, 200] : [80, 100];
    bindings.set(key, {
      width, height, matrix: [w / 100, 0, dx / 100, h / 100, x, y],
      layers: seams[collection], heroId: outfit.heroId, universe: outfit.universe, outfitId: outfit.id
    });
  }
  return bindings.get(key);
}

const paths = new Map();
export function drawFieldTailoring(ctx, actor, outfit, left, top, width, height) {
  if (!actor?.fieldCollection || actor.sourceLocked || actor.sourceSceneId || !outfit
    || actor.nexusOutfitId !== outfit.id || actor.id !== outfit.heroId || actor.universe !== outfit.universe) return;
  const design = fieldTailoring(outfit, actor.fieldCollection);
  if (!design || typeof Path2D === 'undefined') return;
  ctx.save();
  try {
    ctx.translate(left, top);
    ctx.scale(width / design.width, height / design.height);
    ctx.transform(...design.matrix);
    ctx.strokeStyle = '#0c1020';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 3;
    for (const [color, data] of design.layers) {
      if (!paths.has(data)) paths.set(data, new Path2D(data));
      const path = paths.get(data);
      ctx.fillStyle = color;
      ctx.fill(path);
      ctx.stroke(path);
    }
  } finally { ctx.restore(); }
}
