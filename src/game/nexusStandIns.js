// Original Nexus field crew. Each helmet is drawn by hand on the same local
// pixel grid as the jointed armour in nexusStandInRenderer. The association
// lives on an identity review record, never on a name or a saved outfit.
import { QUARANTINED_CANON_SPRITES } from './canonicalSpriteQuarantine.js';
import { HISTORICAL_P0_SPRITE_QUARANTINES } from './runtimeSpriteQuarantine.js';

// Encode horizontal runs once. Transparent pixels are absent from the spans.
// k = outline, d/m/p/l = armour ramp, s/n = metal, a/b = enamel, w = light.
export function pixelPart(rows) {
  const width = Math.max(...rows.map(row => row.length));
  const spans = [];
  for (const [y, row] of rows.entries()) {
    for (let x = 0; x < row.length;) {
      const colour = row[x];
      let end = x + 1;
      while (row[end] === colour) end++;
      if (colour !== '.') spans.push([colour, x, y, end - x]);
      x = end;
    }
  }
  return { width, height: rows.length, spans };
}

const suit = (name, build, gear, primaryColor, secondaryColor, enamel, rows) =>
  Object.freeze({ name, build, gear, colors: Object.freeze({ primaryColor, secondaryColor }), enamel, helm: pixelPart(rows) });

const crew = {
  harry: suit('Ajonc', 'runner', 'signal', '#ff8656', '#762440', '#61f8e6', [
    '..kk........',
    '.kawk.......',
    '..kk...kkkk.',
    '..skkkklpppk',
    '..klppppppmk',
    '.klppmmmmkkk',
    '.kpmddkkkaak',
    'kssnkkwaaaak',
    'ksankkbbkkk.',
    'knnskmmmpmk.',
    '.kkkdkapdk..',
    '...kndddk...',
    '....kkkk....'
  ]),
  hermione: suit('Soline', 'weaver', 'fan', '#50dcc8', '#224986', '#ffbf63', [
    '......kk......',
    '...k.kawk.....',
    '..klkkbbkk.k..',
    '..kplkpppklk..',
    '.kkpplllpppkk.',
    '.kdpppkkpppmk.',
    'kmdmmkwwkmmmk.',
    'kdnkkkaakkkak.',
    'kdsknkbbkknk..',
    '.knskkaakkk...',
    '.kdkkmppmk....',
    '.kk.kdpmk.....',
    '.....kkk......'
  ]),
  vader: suit('Basalte', 'bastion', 'pistons', '#e8b24c', '#76522e', '#79ffcb', [
    '...kkkkkkkkkk....',
    '..klllpplpppmk...',
    '.klpppmmpppppmk..',
    '..kmkkkkkkkkkkk..',
    '.knkssnnnnsnssk..',
    'kpskkkwwwaaaakk..',
    'kpnpmkbbbbbbknk..',
    'kmdmmkkkkkkkspmk.',
    '.kddksnkkksnkmk..',
    '..kkknnkkknnkk...',
    '....kkkkkkkk.....'
  ]),
  ahsoka_padawan: suit('Lazuli', 'runner', 'arc', '#4b98e9', '#1d316a', '#fdf080', [
    'kkkk...........',
    '.klpkkk........',
    '..kppplkkkk....',
    '...kmpllllpk...',
    '.kkkmpppppppk..',
    'klppmmdkkkpppk.',
    '.kmdnkwwaakkkk.',
    '..ksskbbbaak...',
    '..knnkkkbbk....',
    '...kkdpmmk.....',
    '....kkddk......',
    '......kk.......'
  ]),
  ahsoka: suit('Grenat', 'runner', 'tandem', '#df5474', '#45255a', '#a8ffae', [
    '...kkkkkk.....',
    '..klppplpkk...',
    '.kppmpklpmpk..',
    'kmmmdkdpppmk..',
    'kkkdkkmpppmmk.',
    '..knskkakkkkk.',
    '.kssnkawwaabk.',
    '.knnskkabbkk..',
    '..kkdkmkknk...',
    '...kmkpmkk....',
    '....kdddk.....',
    '.....kkk......'
  ]),
  joker_n52: suit('Astrolabe', 'weaver', 'moons', '#9b9af7', '#49356f', '#9afaff', [
    '....kkkkkk.....',
    '...kaawwaak....',
    '....kkkkkk.....',
    '.....kppk......',
    '....klpppk.....',
    '...klpmpppk....',
    '..klpmkkmpmk...',
    '.klmdksskddmk..',
    'kppmkkawkknmmk.',
    '.kkkkkakkkkkk..',
    '...ksknkksk....',
    '...kdkakmdk....',
    '....kkbkkk.....',
    '.....kkk.......'
  ]),
  harley_n52: suit('Rialto', 'runner', 'streamer', '#f6c073', '#854738', '#7efffd', [
    '.....kkkkkkk..',
    '....klppppk...',
    '...klpppmk....',
    '..kkmpmkkk....',
    '.klpppppppk...',
    'klppmkkkpppkk.',
    'kpmnkssnkkkkkk',
    'kmnknaankwaak.',
    '.kdkkbbkkbnk..',
    '..kkkpppnkk...',
    '....kmmdk.....',
    '.....kkk......'
  ]),
  batman_n52: suit('Môle', 'bastion', 'shell', '#a1cd78', '#235552', '#ff9761', [
    '....kkkkkkkk.....',
    '...kllppppppk....',
    '..klppkkkpppmk...',
    '.kppmkssskpppmk..',
    '.kpmkssnnskmmmk..',
    'ksnnskkkkkknnskk.',
    'knknkkawwakknknk.',
    'kssnkaawaabknssk.',
    '.kddkkbabkkdddk..',
    '..kkndkkkdnkkk...',
    '....kkkkkkk......'
  ]),
  grim_knight: suit('Fusain', 'bastion', 'stacks', '#a585ef', '#332d65', '#ffab53', [
    '.....kkkkkk....',
    '.kk.kllpppmk...',
    'knkklppmmmmk...',
    'kskdpppkkkkkk..',
    'kskdmknssnssnk.',
    'knkkdkwaakaaak.',
    'kpmkkkbbbkbbkk.',
    'kmdmdnkkkskkmk.',
    '.kkknsmppppmk..',
    '....kkdkdkdk...',
    '......kkkkk....'
  ]),
  cyber_spider_kelly: suit('Cisaille', 'crawler', 'pincer', '#62dbc5', '#193f57', '#ffb640', [
    '...kkkkkkk.......',
    '..kllpppppkk.....',
    '.klpppmmmpppkk...',
    'kppmkkkkkmpppmkk.',
    'kmmksnsnskmmmdmk.',
    '.kdnkkaakkkkkkkk.',
    '..ksskaawwwaaak..',
    '...kkdbbbbbbkk...',
    '.....kkkkkkk.....'
  ]),
  cyber_spider_flamethrower: suit('Caldeira', 'crawler', 'vent', '#ed7c44', '#70332b', '#eafb75', [
    '.kk...kk.......',
    'kssk.kssk......',
    'knnk.knnkkkkk..',
    'kpmkkkllpppppk.',
    'kpmmdkpppmmmpk.',
    'kmdmnkkkknknkk.',
    '.kdnkwwakakakak',
    '.kdnkabbkbkbkbk',
    '..kkmkkkknknkk.',
    '....kkkkkkkkk..'
  ]),
  cyber_spider_electro_beam: suit('Quartz', 'crawler', 'coil', '#80a9ff', '#412d82', '#79fdea', [
    '....k...k.....',
    '...kwk.kwk....',
    '..kpak.kapk...',
    '...kbkkkbk....',
    '..klpppppmkk..',
    '.kppmmkkmppmk.',
    'kmmnskwwknmmmk',
    '.kdnnkaaknddk.',
    '..kkmkkkkmkk..',
    '....kkkkkk....'
  ]),
  batman_tdk: suit('Nacelle', 'runner', 'pack', '#e77735', '#5a3b46', '#80f6fb', [
    '.....kkk......',
    '...kkssnkk....',
    '..kssnknnsk...',
    '.kkkknkknkkk..',
    'klpppppppppmk.',
    'kppmmlmkkkkkkk',
    'kmmknskwaaaak.',
    'kmdksnkbaabk..',
    '.kkkdknkkknk..',
    '...kmdspsnk...',
    '....kkmdmk....',
    '......kkk.....'
  ]),
  kevin_minions: suit('Vigie', 'drifter', 'radar', '#cb87ed', '#4a3078', '#95ffb6', [
    '...kkkkkkkkkk....',
    '..kaawwwaaaak....',
    '...kkkkdkkkk.....',
    '......knk........',
    '....kkkkkkk......',
    '..kkllppppmkk....',
    '.kpppppmmmpppkk..',
    'kpmmdkkkkkmmmppk.',
    '.kndkawwaakndkkk.',
    '.ksskkabbkkssk...',
    '..kkmmkkkmmdk....',
    '....kkkkkkkk.....'
  ]),
  stuart_minions: suit('Alizé', 'drifter', 'sail', '#319dce', '#1f3a64', '#ffd39a', [
    '...kkkkkkk.....',
    '..kppplllpk....',
    '.kmppplpppmk...',
    'kmmmpppppppmk..',
    'kmmmdkkkmmmdk..',
    '.kdnkssskndk...',
    'kpsnkawwakskk..',
    'knnskbaabksnk..',
    '.kkdkknnkkdk...',
    '...kkddddkk....',
    '.....kkkk......'
  ]),
  bob_minions: suit('Cendre', 'drifter', 'magnets', '#ee636c', '#672d52', '#7bf4cc', [
    '..kkk....kkk....',
    '.kssnk..kssnk...',
    'kkpppkkkkpppkk..',
    'klppppplpppppmk.',
    'kpmmdmmmmmdddkk.',
    'kdnkkkkkkkkknnk.',
    'ksnkawwaaawwalk.',
    'knnkbabbbbabknk.',
    '.kkmkkknnkkkmk..',
    '...kkkkkkkkkk...'
  ]),
  stitch_626: suit('Roncier', 'crawler', 'briar', '#9ac764', '#3c533b', '#ff7a66', [
    '...kk...........',
    'kk.klk..kk......',
    'klkkppkkpk..k...',
    '.kpppppppkkpk...',
    '..kmmppmppppk...',
    'kkkddmkkmmpppk..',
    'kppmnknnkkkkkkk.',
    '.kmdnkasakawwk..',
    '..kkmknnkkabk...',
    '....kkkkkkkk....'
  ]),
  raven_tt: suit('Sélène', 'weaver', 'arch', '#eeb65d', '#793d34', '#fe7f74', [
    '....kkkkkkk....',
    '..kkllllpppkk..',
    '.klpppmmmpppmk.',
    'kppmkknnnkkmmmk',
    'kpmk.ksssk.kmmk',
    'kmkkkknnnkkkkdk',
    'kk.kdkwwwkdk.kk',
    '..kkdkaaakdkk..',
    '..knnknnnknnk..',
    '...kkdkkkdkk...',
    '...kmmkpkmmk...',
    '....kkkmkkk....',
    '......kkk......'
  ]),
  starfire_tt: suit('Craie', 'weaver', 'feathers', '#ccdbea', '#315b78', '#ff8367', [
    '...kk.......',
    '...klk..k...',
    '....kpkkpk..',
    '...kkpppmk..',
    '..kllpppmk..',
    '.klppppmmmk.',
    'kppppkkkpmk.',
    '.kmkkwwakkkk',
    '.knskbbbkpk.',
    '.knnkknkkk..',
    '..kmmdmdk...',
    '...kdmdk....',
    '....kkk.....'
  ])
};

const reviews = new Map(HISTORICAL_P0_SPRITE_QUARANTINES.map(record => [record, crew[record.actorId]]));
for (const [id, record] of Object.entries(QUARANTINED_CANON_SPRITES)) {
  if (Object.hasOwn(crew, id)) reviews.set(record, crew[id]);
}

// Only accept the exact live quarantine record. Revan's reviewed correction
// and future records without a commissioned stand-in stay on their own path.
export const nexusStandIn = review => reviews.get(review) || null;
