const material = (family, top, mid, side, underside, detail, accent, edge, sideFamily = family) =>
  ({ family, sideFamily, top, mid, side, underside, detail, accent, edge });

export const TACTICS_ORIGINAL_MATERIALS = Object.freeze({
  'crown-grate': material('grate', '#5f504d', '#4c403e', '#39302e', '#221c1b', '#74625e', '#65d8ff', '#6c5b57'),
  'crown-brass': material('panel', '#997048', '#7b5a3a', '#5d442b', '#372819', '#bc8958', '#65d8ff', '#ae7f52'),
  'meridian-dial': material('wood', '#785544', '#614437', '#493329', '#2b1e18', '#936853', '#2e79b9', '#88604d'),
  'meridian-gear': material('panel', '#9a763e', '#7c5f32', '#5d4725', '#372a16', '#bd914c', '#2e79b9', '#af8646'),
  'helios-deck': material('panel', '#a9a490', '#888474', '#676457', '#3c3b33', '#cfc9b1', '#23a9b0', '#c0baa4'),
  'helios-silo': material('grate', '#397478', '#2e5d61', '#224649', '#14292b', '#468e93', '#23a9b0', '#408488'),
  'kemet-sandstone': material('stone', '#93643f', '#775133', '#593d26', '#342416', '#b47b4d', '#22a6b3', '#a77147'),
  'kemet-gold': material('stone', '#b58742', '#926d35', '#6e5228', '#413017', '#dea651', '#22a6b3', '#ce994b'),
  'forum-marble': material('stone', '#998875', '#7b6e5e', '#5d5247', '#37302a', '#bca78f', '#c0392b', '#ae9b85'),
  'forum-porphyry': material('rock', '#85454d', '#6b373e', '#512a2e', '#2f181b', '#a3545e', '#c0392b', '#974e57'),
  'aegea-marble': material('stone', '#b29d80', '#907f67', '#6c5f4e', '#40382e', '#dac19d', '#9b59b6', '#cab291'),
  'aegea-ring': material('panel', '#455a80', '#374867', '#2a364e', '#18202e', '#546e9d', '#9b59b6', '#4e6691'),
  'norse-shale': material('rock', '#415769', '#344655', '#273540', '#171f25', '#4f6b81', '#9b59b6', '#4a6377'),
  'norse-root': material('wood', '#735468', '#5d4454', '#46333f', '#291e25', '#8d677f', '#9b59b6', '#835f76'),
  'magic-slate': material('rock', '#4f3a68', '#3f2e54', '#30233f', '#1c1425', '#61477f', '#7df9ff', '#5a4276'),
  'magic-crystal': material('panel', '#5966a3', '#485284', '#363e63', '#20243a', '#6d7dc8', '#7df9ff', '#6574b9'),
  'onmyo-floor': material('wood', '#77524a', '#533936', '#492424', '#260f1e', '#aa7563', '#ffbb8e', '#a47d6e'),
  'onmyo-walk': material('wood', '#983b47', '#66203b', '#471934', '#280e20', '#e36f7a', '#ffcc95', '#d76051'),
  'mandate-hall': material('stone', '#467365', '#2a5f54', '#1c443e', '#09201f', '#79b7a1', '#acffda', '#669480'),
  'mandate-desk': material('wood', '#986738', '#7b4926', '#572c1b', '#2c1410', '#eca96b', '#ffd975', '#b98453'),
  'primordia-block': material('rock', '#8a8272', '#6b6157', '#534641', '#302a2b', '#b8997e', '#f9dcac', '#b0a285'),
  'primordia-clay': material('mud', '#955747', '#814531', '#5b352b', '#331811', '#e09566', '#ffbe6e', '#ac745a'),
  'ilyr-deck': material('panel', '#304355', '#243447', '#1b2a40', '#081c2d', '#526f8d', '#77f2ff', '#556f93'),
  'ilyr-auralith': material('panel', '#347897', '#245c85', '#1c4255', '#081c2d', '#78c4df', '#77f2ff', '#5fb0d7'),
  'ilyr-draxid': material('rock', '#976542', '#78492e', '#5b3a29', '#251b21', '#eaac72', '#ff9f1c', '#bd8355'),
  'ilyr-nym': material('panel', '#634c93', '#48366c', '#382860', '#181933', '#9976d0', '#c77dff', '#9376d2'),
  'ilyr-velari': material('grate', '#827451', '#625637', '#493f29', '#251c18', '#e3cc86', '#ffe297', '#caba81'),
  'ilyr-kesh': material('panel', '#397965', '#2e5e58', '#154746', '#0c292e', '#65bd8d', '#7affad', '#60b7a1'),
  'helix-floor': material('panel', '#214955', '#173546', '#153441', '#081725', '#5ea5b1', '#64ffdd', '#487782'),
  'helix-grate': material('grate', '#66527f', '#443d60', '#352c52', '#1a1430', '#ba92cd', '#ff8bac', '#b186cc'),
  'helix-cooling': material('panel', '#294475', '#18355b', '#172d53', '#101531', '#618bd4', '#87c4ff', '#5b81b7'),
  'aevum-aisle': material('wood', '#674f4c', '#56403c', '#382a27', '#1c1411', '#a08272', '#f4c789', '#a08670'),
  'aevum-gallery': material('panel', '#86745c', '#78634c', '#5d4d3d', '#452719', '#cabb8b', '#ffe495', '#d9b679'),
  'tomb-floor': material('stone', '#85705c', '#6c5b4b', '#463931', '#342a23', '#b19c80', '#dfc59a', '#c1ad92'),
  'tomb-inlay': material('stone', '#33615e', '#244943', '#1e3937', '#102023', '#65a69f', '#9affd4', '#7cad93'),
  'ashline-grass': material('grass', '#6d7850', '#596344', '#77634c', '#44392e', '#a0a56c', '#c5bd86', '#9d9a65', 'strata'),
  'ashline-mud': material('mud', '#64533f', '#524534', '#473b2e', '#2e291f', '#917b57', '#b49b6d', '#8c7b55', 'strata'),
  'ashline-gravel': material('gravel', '#9b9986', '#817f6d', '#6d6251', '#413b30', '#d1cbbb', '#e5d9bc', '#b8ad92', 'strata'),
  'ashline-rock': material('rock', '#77776b', '#606458', '#4f5148', '#32382e', '#aaa792', '#cec2a2', '#a5a18a', 'strata'),
  'ashline-planks': material('wood', '#97764d', '#7b5d3d', '#674b33', '#3c2e23', '#c49f6d', '#dfbd83', '#b99a67'),
  'dead-calm-channel': material('water', '#265a69', '#204656', '#163643', '#101f29', '#6caca9', '#a4cbc1', '#699da0'),
  'dead-calm-silt': material('mud', '#635249', '#51443c', '#483e36', '#2d2a28', '#968073', '#bca496', '#a18b7d'),
  'dead-calm-shingle': material('gravel', '#80847b', '#68766e', '#5e6460', '#3b4745', '#a1b4aa', '#c2cec0', '#a2b4ab', 'strata'),
  'dead-calm-towpath': material('wood', '#887458', '#6b624d', '#594f43', '#392e26', '#b39b75', '#dbbf8b', '#ad9370'),
  'dead-calm-wreck': material('wood', '#976343', '#75513a', '#513a2e', '#392820', '#b8815a', '#dec09a', '#b88d63'),
  'dead-calm-reef': material('rock', '#525f63', '#3e535d', '#35444e', '#233039', '#788789', '#a7b9b2', '#7b9393', 'strata'),
  'greywake-causeway': material('stone', '#3c5d65', '#2b4852', '#28424c', '#172632', '#63949c', '#81c1cb', '#71a9b6'),
  'greywake-crypt': material('rock', '#2d424a', '#223640', '#1f2e3d', '#15212b', '#527581', '#72a4ab', '#5f8e95'),
  'greywake-gallery': material('panel', '#494b6b', '#383953', '#2e304f', '#1f2038', '#8c7fa0', '#d7abef', '#a184bc'),
  'greywake-amethyst': material('panel', '#5d4273', '#432e5b', '#3a2c56', '#221a3b', '#b68be6', '#f0b6ff', '#c193e9'),
  'greywake-verdigris': material('panel', '#346468', '#274c51', '#243d44', '#17282f', '#79baae', '#abffdb', '#84cbbb'),
  'valedor-commonway': material('stone', '#7d7965', '#696754', '#575746', '#40392f', '#a8a38a', '#d7c7a2', '#b8a88b'),
  'valedor-garden': material('grass', '#648653', '#4e7144', '#6c6245', '#474031', '#93b779', '#c5d58b', '#a7ba83', 'strata'),
  'valedor-forge': material('stone', '#99816e', '#846956', '#694b3c', '#49352e', '#c3a181', '#f1ba88', '#cba487'),
  'valedor-basalt': material('rock', '#514e57', '#443f47', '#39323c', '#292630', '#827286', '#c1a4ab', '#9c858d'),
  'valedor-market': material('wood', '#997149', '#805b3b', '#6a4933', '#463129', '#c1956a', '#dfb982', '#c09770'),
  'qhapaq-trail': material('earth', '#9c7c59', '#826249', '#654d3d', '#412f27', '#bd9b6e', '#e4bb78', '#bd9d74', 'strata'),
  'qhapaq-wall': material('stone', '#9a9484', '#81796c', '#655f55', '#41403c', '#b7b0a1', '#d6c6a1', '#c1b5a0'),
  'qhapaq-crag': material('rock', '#797783', '#646470', '#50505e', '#353441', '#9b99a5', '#c1b2bc', '#a29ba8', 'strata'),
  'qhapaq-pampa': material('grass', '#8a8453', '#706c49', '#665340', '#42362e', '#a49d62', '#d9c97e', '#b6a971', 'strata'),
  'infernum-clinker': material('rock', '#53353d', '#442b34', '#37262c', '#2a1c25', '#8d5965', '#b17c76', '#946570'),
  'infernum-iron': material('grate', '#6c4e4d', '#513939', '#442b2e', '#271c25', '#a17b6e', '#eca471', '#b28273'),
  'infernum-obsidian': material('rock', '#41323d', '#342735', '#312331', '#221923', '#71566a', '#a76f8c', '#885e79'),
  'infernum-lava': material('lava', '#c14f2e', '#9e3027', '#6d2e30', '#421d28', '#f79658', '#ffcc72', '#f67b53')
});

export const TACTICS_ORIGINAL_ENVIRONMENTS = Object.freeze({
  'crown-foundry': {
    sky: ['#7a5b3a', '#172333'], ground: '#3d2d22', haze: '#e7b85a',
    far: '#5a422a', near: '#3a2a1b', ridge: 'city', flora: 'none',
    accent: '#65d8ff', architecture: 'crown-foundry'
  },
  'meridian-astrarium': {
    sky: ['#18304a', '#f0c879'], ground: '#4a3728', haze: '#f6d68a',
    far: '#5a4524', near: '#3a2c17', ridge: 'spires', flora: 'none',
    accent: '#2e79b9', architecture: 'meridian-astrarium'
  },
  'helios-lunar': {
    sky: ['#56bfc4', '#ffcf72'], ground: '#f0e4c6', haze: '#e8503d',
    far: '#214446', near: '#152c2d', ridge: 'mesas', flora: 'none',
    accent: '#23a9b0', architecture: 'helios-lunar'
  },
  'kemet-scales': {
    sky: ['#120b22', '#020105'], ground: '#6b3e1f', haze: '#f4d35e',
    far: '#6a4f26', near: '#443319', ridge: 'mesas', flora: 'none',
    accent: '#22a6b3', architecture: 'kemet-scales'
  },
  'forum-eras': {
    sky: ['#281414', '#050202'], ground: '#5e4a3b', haze: '#d4af37',
    far: '#4e282d', near: '#321a1d', ridge: 'city', flora: 'none',
    accent: '#c0392b', architecture: 'forum-eras'
  },
  'aegea-labyrinth': {
    sky: ['#172a46', '#03060d'], ground: '#d7c7a1', haze: '#54a0ff',
    far: '#28354b', near: '#1a2230', ridge: 'hills', flora: 'none',
    accent: '#9b59b6', architecture: 'aegea-labyrinth'
  },
  'norse-roots': {
    sky: ['#101a2e', '#02040a'], ground: '#283845', haze: '#8ecae6',
    far: '#43313d', near: '#2b1f27', ridge: 'basalt', flora: 'none',
    accent: '#9b59b6', architecture: 'norse-roots'
  },
  'magic-academy': {
    sky: ['#21103d', '#030105'], ground: '#34294f', haze: '#b56dff',
    far: '#343c60', near: '#21263d', ridge: 'spires', flora: 'none',
    accent: '#7df9ff', architecture: 'magic-academy'
  },
  'onmyo-archive': {
    sky: ['#190927', '#843550'], ground: '#2a102b', haze: '#b06a93',
    far: '#472543', near: '#341433', ridge: 'hills', flora: 'none',
    accent: '#f7b483', architecture: 'none'
  },
  'mandate-bureau': {
    sky: ['#162a42', '#86b4bf'], ground: '#233740', haze: '#f7deb2',
    far: '#536b80', near: '#214e5b', ridge: 'spires', flora: 'none',
    accent: '#ffd872', architecture: 'none'
  },
  'primordia-temple': {
    sky: ['#2a203e', '#ffb877'], ground: '#31221c', haze: '#e5b17f',
    far: '#9c6558', near: '#59413c', ridge: 'mesas', flora: 'none',
    accent: '#ffce79', architecture: 'none'
  },
  'ilyr-orbit': {
    sky: ['#010306', '#081c2d'], ground: '#243447', haze: '#7764a9',
    far: '#22344d', near: '#193356', ridge: 'spires', flora: 'none',
    accent: '#77f2ff', architecture: 'none'
  },
  'helix-vault': {
    sky: ['#110e2c', '#675182'], ground: '#102537', haze: '#9e7ab3',
    far: '#472f5e', near: '#221f47', ridge: 'city', flora: 'none',
    accent: '#65f9da', architecture: 'helix-vault'
  },
  'aevum-ministry': {
    sky: ['#1a1828', '#a8775b'], ground: '#281e2a', haze: '#ffbc75',
    far: '#5d4350', near: '#3c2b38', ridge: 'city', flora: 'none',
    accent: '#f7cf87', architecture: 'aevum-ministry'
  },
  'relic-vault': {
    sky: ['#0e242d', '#42675b'], ground: '#16282d', haze: '#ceb77e',
    far: '#314b50', near: '#1e3636', ridge: 'spires', flora: 'none',
    accent: '#ffd798', architecture: 'relic-vault'
  },
  'iron-ashline': {
    sky: ['#59645f', '#a9ac98'], ground: '#4f5141', haze: '#c2b995',
    far: '#7c8270', near: '#5d6852', ridge: 'hills', flora: 'steppe',
    accent: '#d0b987', architecture: 'none'
  },
  'dead-calm-graveyard': {
    sky: ['#102a43', '#45707a'], ground: '#263d4a', haze: '#a7bbad',
    far: '#4a6570', near: '#334d5b', ridge: 'lowlands', flora: 'none',
    accent: '#e3b66f', architecture: 'dead-calm-wrecks'
  },
  'greywake-observatory': {
    sky: ['#071b24', '#172b3b'], ground: '#182b36', haze: '#9c88b5',
    far: '#324358', near: '#203442', ridge: 'spires', flora: 'none',
    accent: '#c77dff', architecture: 'greywake-observatory'
  },
  'valedor-crossroads': {
    sky: ['#243954', '#9ea99d'], ground: '#4e5349', haze: '#e0bd8b',
    far: '#6d807d', near: '#495654', ridge: 'hills', flora: 'broadleaf',
    accent: '#f4a261', architecture: 'valedor-crossroads'
  },
  'qhapaq-terraces': {
    sky: ['#294c60', '#a6a89e'], ground: '#4f4840', haze: '#dbbd90',
    far: '#74828a', near: '#615c60', ridge: 'valley', flora: 'steppe',
    accent: '#e9c46a', architecture: 'qhapaq-terraces'
  },
  'infernum-auditors': {
    sky: ['#260808', '#5d2728'], ground: '#31212a', haze: '#ad5940',
    far: '#673a40', near: '#49313f', ridge: 'basalt', flora: 'none',
    accent: '#f29b57', architecture: 'infernum-auditors'
  }
});

const outline = (ctx, points) => {
  ctx.beginPath();
  ctx.moveTo(...points[0]);
  for (const point of points.slice(1)) ctx.lineTo(...point);
  ctx.closePath();
};

// Local silhouettes stay behind the playable volume. All lengths scale
// from the horizon so the landmarks also fit on the small arena preview.
const sectorLandmarks = {
  'crown-foundry'(ctx, p, shape) {
    for (let i = 0; i < 3; i++) {
      const x = -70 + 66 * i, y = -60 - 13 * i;
      shape(p.near, [[x - 18, 20], [x - 9, y], [x + 9, y], [x + 18, 20]]);
      ctx.fillStyle = p.haze;
      for (const offset of [4, 11]) ctx.fillRect(x - 10, y + offset, 20, 3);
      ctx.strokeStyle = p.far; ctx.lineWidth = 8; ctx.beginPath();
      ctx.moveTo(x, -22); ctx.lineTo(x + 36, -22); ctx.lineTo(x + 36, 15); ctx.stroke();
    }
  },
  'meridian-astrarium'(ctx, p) {
    ctx.fillStyle = p.near; ctx.fillRect(-11, -43, 22, 72);
    ctx.strokeStyle = p.haze; ctx.lineWidth = 3;
    for (const r of [34, 49]) {
      ctx.beginPath(); ctx.arc(0, -52, r, 0, Math.PI * 2); ctx.stroke();
    }
    ctx.fillStyle = p.haze;
    for (let i = 0; i < 12; i++) {
      const a = i * Math.PI / 6;
      ctx.fillRect(42 * Math.cos(a) - 2, 42 * Math.sin(a) - 54, 4, 4);
    }
    ctx.beginPath(); ctx.moveTo(-13, -33); ctx.lineTo(0, -52); ctx.lineTo(26, -68); ctx.stroke();
  },
  'helios-lunar'(ctx, p) {
    for (const x of [-65, 0, 65]) {
      ctx.fillStyle = p.near; ctx.beginPath(); ctx.arc(x, -43, 25, Math.PI, Math.PI * 2); ctx.fill();
      ctx.fillRect(x - 25, -44, 50, 68);
      ctx.fillStyle = p.haze; ctx.fillRect(x - 25, -39, 50, 7);
      ctx.fillStyle = p.accent;
      for (let i = -1; i <= 1; i++) ctx.fillRect(x + i * 11 - 3, -21, 6, 7);
    }
  },
  'kemet-scales'(ctx, p, shape) {
    ctx.fillStyle = p.haze; ctx.beginPath(); ctx.arc(0, -67, 26, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = p.sky[0]; ctx.beginPath(); ctx.arc(7, -73, 23, 0, Math.PI * 2); ctx.fill();
    for (const x of [-59, 59]) {
      shape(p.near, [[x - 15, 23], [x - 8, -58], [x, -83], [x + 8, -58], [x + 15, 23]]);
      shape(p.haze, [[x - 8, -58], [x, -83], [x + 8, -58]]);
    }
  },
  'forum-eras'(ctx, p, shape) {
    shape(p.near, [[-90, -53], [0, -87], [90, -53]]);
    ctx.fillStyle = p.haze; ctx.fillRect(-88, -52, 176, 4);
    for (let i = -3; i <= 3; i++) {
      ctx.fillStyle = p.near; ctx.fillRect(i * 23 - 7, -48, 14, 75);
      ctx.fillRect(i * 23 - 10, -48, 20, 6);
      ctx.fillStyle = p.accent; ctx.fillRect(i * 23, -41, 3, 42);
    }
  },
  'aegea-labyrinth'(ctx, p) {
    ctx.strokeStyle = p.haze; ctx.lineWidth = 3; ctx.beginPath();
    ctx.moveTo(0, -41);
    for (let i = 1; i <= 5; i++) {
      const r = i * 8, s = i % 2 ? 1 : -1;
      ctx.lineTo(s * r, -41 - s * (r - 8)); ctx.lineTo(s * r, -41 + s * r);
    }
    ctx.stroke();
    ctx.fillStyle = p.near;
    for (const x of [-74, 74]) {
      ctx.fillRect(x - 11, -74, 22, 101);
      ctx.fillRect(x - 17, -82, 34, 9);
    }
  },
  'norse-roots'(ctx, p, shape) {
    shape(p.near, [[-56, 24], [-17, -14], [-7, -83], [12, -83], [19, -9], [54, 24]]);
    for (const sign of [-1, 1]) {
      shape(p.far, [[0, -35], [sign * 62, -62], [sign * 91, -99], [sign * 53, -74], [0, -71]]);
      shape(p.near, [[0, -65], [sign * 47, -112], [sign * 57, -83], [sign * 83, -78], [0, -52]]);
      ctx.fillStyle = p.haze; ctx.fillRect(sign * 52, -67, 3, 18);
    }
  },
  'magic-academy'(ctx, p, shape) {
    for (let i = -3; i <= 3; i++) {
      const x = 26 * i, y = -92 + 12 * Math.abs(i);
      shape(p.near, [[x - 11, 20], [x - 11, y + 29], [x, y], [x + 11, y + 29], [x + 11, 20]]);
      shape(p.accent, [[x - 5, y + 31], [x, y + 20], [x + 5, y + 31], [x, y + 42]]);
    }
  }
};

export function drawOriginalTacticsLandmarks(ctx, profile, width, horizon, pan) {
  if (Object.hasOwn(sectorLandmarks, profile.architecture)) {
    ctx.save();
    ctx.translate(width * 0.76 + pan, horizon);
    const scale = Math.min(1.6, width / 620, horizon / 134);
    ctx.scale(scale, scale);
    sectorLandmarks[profile.architecture](ctx, profile, (color, points) => {
      ctx.fillStyle = color;
      outline(ctx, points);
      ctx.fill();
    });
    ctx.restore();
    return true;
  }
  if (profile.architecture === 'helix-vault') {
    ctx.save();
    for (let i = -1; i < width / 42 + 1; i++) {
      const x = i * 42 + pan, top = horizon - 47 - 24 * Math.cos(i * 0.7);
      ctx.fillStyle = '#171632'; ctx.fillRect(x, top, 36, horizon + 40 - top);
      for (let row = 0; row < 12; row++) {
        ctx.fillStyle = row % 3 === 0 ? '#473665' : '#28274a';
        ctx.fillRect(x + 3, top + 4 + row * 7, 30, 5);
        ctx.fillStyle = (row + i) % 4 === 0 ? '#ef8ebe' : '#59b3ab';
        ctx.fillRect(x + 6, top + 5 + row * 7, 4, 2);
      }
    }
    ctx.restore();
    return true;
  }
  if (profile.architecture === 'aevum-ministry' || profile.architecture === 'relic-vault') {
    ctx.save();
    const archive = profile.architecture === 'aevum-ministry';
    ctx.translate(pan, horizon);
    for (let x = -32; x <= width + 64; x += 84) {
      ctx.fillStyle = profile.near;
      ctx.fillRect(x, -60, 16, 110);
      ctx.fillRect(x - 6, -64, 28, 8);
      ctx.fillStyle = profile.accent;
      ctx.fillRect(x - 3, -54, 22, 2);
      ctx.strokeStyle = profile.near; ctx.lineWidth = 7;
      ctx.beginPath();
      if (archive) ctx.arc(x + 50, -22, 37, Math.PI, Math.PI * 2);
      else { ctx.moveTo(x + 12, -30); ctx.lineTo(x + 50, -67); ctx.lineTo(x + 88, -30); }
      ctx.stroke();
      ctx.fillStyle = profile.near;
      ctx.fillRect(x + 32, -37, 36, 40);
      if (archive) {
        ctx.fillStyle = '#ad8764';
        for (let row = 0; row < 5; row++) ctx.fillRect(x + 35, -34 + row * 7, 30, 2);
      } else {
        ctx.strokeStyle = profile.accent; ctx.lineWidth = 2;
        outline(ctx, [[x + 50, -31], [x + 59, -18], [x + 50, -5], [x + 41, -18]]);
        ctx.stroke();
      }
    }
    ctx.restore();
    return true;
  }
  if (profile.architecture === 'dead-calm-wrecks') {
    for (const [position, scale, lean] of [[0.23, 0.8, -1], [0.72, 1, 1]]) {
      ctx.save();
      ctx.translate(position * width + pan, horizon + 10);
      ctx.scale(scale * lean, scale);
      ctx.fillStyle = '#223844';
      outline(ctx, [[-65, -1], [-47, 8], [46, 7], [68, -12], [21, -6], [-41, -15]]);
      ctx.fill();
      ctx.lineWidth = 4;
      ctx.strokeStyle = '#293e49';
      ctx.beginPath();
      ctx.moveTo(-18, -4); ctx.lineTo(-23, -64);
      ctx.moveTo(16, -4); ctx.lineTo(8, -46);
      ctx.moveTo(-38, -47); ctx.lineTo(3, -56);
      ctx.stroke();
      ctx.lineWidth = 1;
      ctx.strokeStyle = '#52636a';
      ctx.beginPath();
      ctx.moveTo(-23, -60); ctx.lineTo(-60, -9);
      ctx.moveTo(-23, -60); ctx.lineTo(31, -7);
      ctx.stroke();
      ctx.restore();
    }
    return true;
  }
  if (profile.architecture === 'greywake-observatory') {
    ctx.save();
    ctx.translate(width * 0.75 + pan, horizon + 28);
    ctx.fillStyle = '#172936';
    outline(ctx, [[-48, 12], [-31, -21], [-27, -63], [-10, -63], [18, -34], [31, 12]]);
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#645281';
    for (const [x, y, radius, tilt] of [[-12, -45, 25, -0.42], [15, -34, 35, 0.38], [18, -45, 19, 1.05]]) {
      ctx.beginPath();
      ctx.ellipse(x, y, radius, radius * 0.36, tilt, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.fillStyle = '#c491e8';
    outline(ctx, [[14, -56], [20, -44], [14, -34], [8, -44]]);
    ctx.fill();
    ctx.restore();
    return true;
  }
  if (profile.architecture === 'valedor-crossroads') {
    ctx.save();
    for (const [index, roofColor] of ['#556d50', '#915c48', '#6c555c', '#937451'].entries()) {
      const x = width * (0.2 + 0.19 * index) + pan;
      const y = horizon + 23;
      ctx.fillStyle = '#495050';
      ctx.fillRect(x - 21, y - 29, 42, 37);
      ctx.fillStyle = roofColor;
      outline(ctx, [[x - 29, y - 28], [x + (index % 2 ? 5 : -5), y - 51], [x + 28, y - 28]]);
      ctx.fill();
      ctx.fillStyle = '#d29c61';
      ctx.fillRect(x - 8, y - 18, 3, 6);
      ctx.fillRect(x + 6, y - 18, 3, 6);
    }
    ctx.restore();
    return true;
  }
  if (profile.architecture === 'qhapaq-terraces') {
    ctx.save();
    ctx.translate(width * 0.62 + pan, horizon + 4);
    for (const [x, y, color] of [[-56, 0, '#4a4547'], [-40, -13, '#756759'], [-18, -26, '#9f8768']]) {
      ctx.fillStyle = color;
      outline(ctx, [[x - 12, y + 12], [x, y], [x + 78, y - 9], [x + 91, y - 2], [x + 78, y + 6]]);
      ctx.fill();
    }
    ctx.restore();
    return true;
  }
  if (profile.architecture === 'infernum-auditors') {
    ctx.save();
    ctx.translate(width * 0.59 + pan, horizon + 16);
    for (const [x, h] of [[-41, 50], [2, 76], [39, 43]]) {
      ctx.fillStyle = '#341f2a';
      outline(ctx, [[x - 13, 0], [x - 10, -h], [x + 8, -h - 12], [x + 13, 0]]);
      ctx.fill();
      ctx.fillStyle = '#e08e51';
      ctx.fillRect(x - 2, -h + 10, 3, h * 0.36);
    }
    ctx.restore();
    return true;
  }
  return false;
}

export function drawDeadCalmWreck(ctx, { obstacle, point, width, height }) {
  if (obstacle?.sceneryKind !== 'dead-calm-wreck') return false;
  ctx.save();
  ctx.translate(point.x, point.y);
  ctx.scale(width, height);
  ctx.fillStyle = '#654734';
  outline(ctx, [[-0.5, -0.83], [-0.22, -0.56], [0.19, -0.42], [0.48, -0.12], [0.25, -0.02], [-0.29, -0.04]]);
  ctx.fill();
  ctx.lineWidth = 0.045;
  ctx.strokeStyle = '#c09b75';
  ctx.beginPath();
  ctx.moveTo(-0.42, -0.48); ctx.lineTo(-0.47, -0.96);
  ctx.moveTo(-0.19, -0.32); ctx.lineTo(-0.23, -0.72);
  ctx.moveTo(0.07, -0.2); ctx.lineTo(0.03, -0.56);
  ctx.moveTo(-0.38, -0.32); ctx.lineTo(0.32, -0.1);
  ctx.stroke();
  ctx.restore();
  return true;
}

export function drawRecoveryMarker(ctx, point, surface, active, zoom) {
  const destination = surface.recoveryDestination;
  const accent = active ? (destination ? '#63ffe0' : '#ffe392') : '#99a6ac';
  ctx.save();
  ctx.translate(point.x, point.y - 5 * zoom);
  ctx.scale(Math.max(0.85, zoom), Math.max(0.85, zoom));
  ctx.fillStyle = '#0c1b2e';
  ctx.strokeStyle = accent; ctx.lineWidth = 1.5;
  if (destination) {
    outline(ctx, [[-11, -8], [-4, -8], [-2, -5], [11, -5], [11, 7], [-11, 7]]);
  } else {
    outline(ctx, [[0, -12], [11, -1], [0, 10], [-11, -1]]);
  }
  ctx.fill(); ctx.stroke();
  ctx.textAlign = 'center';
  ctx.fillStyle = accent;
  ctx.font = 'bold 11px monospace';
  ctx.fillText(destination ? (active ? '↓' : '–') : (active ? surface.recoveryIndex : '✓'), 0, 3);
  ctx.restore();
}

export function drawRecoveryScenery(ctx, { obstacle, point, width, height }) {
  const server = obstacle?.sceneryKind === 'helix-rack';
  if (!server && obstacle?.sceneryKind !== 'aevum-stack') return false;
  ctx.save();
  ctx.translate(point.x, point.y); ctx.scale(width, height);
  ctx.fillStyle = server ? '#102134' : '#402622';
  ctx.fillRect(-0.42, -1, 0.84, 1);
  for (let row = 0; row < 4; row++) {
    const y = -0.94 + row * 0.23;
    ctx.fillStyle = server ? '#354460' : '#a27950';
    ctx.fillRect(-0.36, y, 0.72, server ? 0.17 : 0.04);
    if (server) {
      ctx.fillStyle = row === 2 ? '#ff7bb9' : '#6affe3';
      ctx.fillRect(-0.31, y + 0.06, 0.1, 0.05);
      ctx.fillRect(0.07, y + 0.06, 0.25, 0.03);
    } else {
      for (let i = 0; i < 5; i++) {
        ctx.fillStyle = ['#935445', '#e8bb7c', '#527774'][(row + i) % 3];
        ctx.fillRect(-0.33 + i * 0.14, y + 0.06, 0.11, 0.14);
      }
    }
  }
  ctx.restore();
  return true;
}

export function drawInfernumLedger(ctx, { obstacle, point, width, height }) {
  if (obstacle?.sceneryKind !== 'infernum-ledger') return false;
  ctx.save();
  ctx.translate(point.x, point.y);
  ctx.scale(width, height);
  ctx.fillStyle = '#331d26';
  ctx.fillRect(-0.34, -0.42, 0.68, 0.42);
  ctx.fillStyle = '#6f4141';
  outline(ctx, [[-0.46, -0.5], [-0.38, -0.92], [0.34, -0.92], [0.46, -0.5]]);
  ctx.fill();
  ctx.fillStyle = '#c49a70';
  outline(ctx, [[-0.36, -0.57], [-0.31, -0.87], [-0.03, -0.84], [0.3, -0.87], [0.35, -0.57], [-0.03, -0.53]]);
  ctx.fill();
  ctx.fillStyle = '#693942';
  for (const row of [-0.81, -0.74, -0.67]) {
    ctx.fillRect(-0.26, row, 0.19, 0.02);
    ctx.fillRect(0.03, row, 0.21, 0.02);
  }
  ctx.fillStyle = '#e89b56';
  ctx.fillRect(-0.07, -0.52, 0.14, 0.13);
  ctx.restore();
  return true;
}
