// Original motifs, in scale degrees (null is a rest). The manifest's world
// keys also identify the three music cues in originalUniverseProduction.
// Only synthesis parameters are needed in the player, never the full manifest.
const scores = {
  'Neon Requiem': {
    key: 'neon_requiem', family: 'cyberNetwork', tempo: [119, 131], rootMidi: 45, scaleName: 'dorian',
    lead: 'square', cutoff: 1540, chords: [0, 5, 3, 1], motif: [0, null, 4, 3, null, 6, 4, 1], drums: [1, 3, 0, 2, 1, 0, 4, 3],
    instrumentation: ['ghostline-pulse', 'rain-click', 'helix-glass', 'vault-sub', 'omnia-pad'],
    scenes: ['rainline', 'memory-vault', 'omnia']
  },
  'The Aether Crown': {
    key: 'aether_crown', family: 'arcaneFantasy', tempo: [94, 108], rootMidi: 48, scaleName: 'lydian',
    lead: 'triangle', cutoff: 2220, chords: [0, 4, 1, 3], motif: [0, 2, 4, null, 6, 5], drums: [1, 0, 3, 2, 0, 4],
    instrumentation: ['copper-pipe', 'steam-hiss', 'valve-tick', 'boiler-bass', 'sky-string-pad'],
    scenes: ['coppermarket', 'foundry', 'leviathan']
  },
  'Meridian Clockwork': {
    key: 'meridian_clockwork', family: 'nexusArchive', tempo: [102, 114], rootMidi: 53, scaleName: 'harmonicMinor',
    lead: 'sine', cutoff: 3100, chords: [0, 3, 5, 4], motif: [0, 4, 2, 4, 6, null, 2, 1, null, 6], drums: [1, 3, 4, 3, 1, 3, 4, 3, 2, 0],
    instrumentation: ['clock-bell', 'escapement', 'spring-bass', 'astrarium-pluck', 'counterweight'],
    scenes: ['dials', 'astrarium', 'chronophage']
  },
  'Iron Tempest': {
    key: 'iron_tempest', family: 'industrialMetal', tempo: [108, 120], rootMidi: 41, scaleName: 'phrygian',
    lead: 'sawtooth', cutoff: 1150, chords: [0, 1, 0, 4], motif: [0, 0, null, 1, 4, null, 3, 1], drums: [1, 1, 2, 3, 1, 1, 2, 4],
    instrumentation: ['rail-clank', 'piston-bass', 'airship-horn', 'coal-hiss', 'moloch-engine'],
    scenes: ['ashline', 'zephyr', 'moloch']
  },
  'Helios 56': {
    key: 'helios_56', family: 'retroArcade', tempo: [110, 124], rootMidi: 52, scaleName: 'wholeTone',
    lead: 'sine', cutoff: 2650, chords: [0, 2, 1, 5], motif: [0, 2, null, 4, 5, 4, 1, null], drums: [1, 0, 3, 4, 2, 3, 0, 3],
    instrumentation: ['expo-organ', 'lunar-whistle', 'geiger-tick', 'radio-pad', 'reactor-hum'],
    scenes: ['tomorrowville', 'lunar-silo', 'helio-one']
  },
  'Kemet: The Devoured Sun': {
    key: 'kemet_devoured_sun', family: 'arcaneFantasy', tempo: [77, 89], rootMidi: 46, scaleName: 'ritualMinor',
    lead: 'triangle', cutoff: 1730, chords: [0, 2, 3, 1], motif: [0, null, 1, 3, null, 2, 1, null], drums: [1, 3, 0, 4, 1, 0, 3, 0],
    instrumentation: ['reed-tone', 'solar-drone', 'sistrum-rattle', 'barque-pulse', 'dawn-pad'],
    scenes: ['two-truths', 'eclipse', 'apep']
  },
  'Imperium Aeternum': {
    key: 'imperium_aeternum', family: 'militarySciFi', tempo: [92, 104], rootMidi: 43, scaleName: 'heroicMinor',
    lead: 'sawtooth', cutoff: 1410, chords: [0, 4, 5, 3], motif: [0, null, 4, 4, 6, 4, null, 2], drums: [1, 0, 2, 3, 1, 4, 2, 0],
    instrumentation: ['forum-brass', 'stone-step', 'vestal-chime', 'legion-drum', 'bifrons-drone'],
    scenes: ['forum', 'vestal-fire', 'bifrons']
  },
  'Aegea: War of the Moirai': {
    key: 'aegea_moirai', family: 'arcaneFantasy', tempo: [97, 109], rootMidi: 50, scaleName: 'dorian',
    lead: 'triangle', cutoff: 2390, chords: [0, 2, 5, 4], motif: [0, 3, 2, null, 4, 3, 1, null, 5, 2], drums: [1, 0, 3, 1, 0, 3, 2, 0, 4, 0],
    instrumentation: ['bronze-lyre', 'loom-click', 'wave-bass', 'cliff-echo', 'storm-reed'],
    scenes: ['labyrinth', 'gorgon', 'typhon']
  },
  'Nine Realms: Last Twilight': {
    key: 'nine_realms_last_twilight', family: 'arcaneFantasy', tempo: [81, 93], rootMidi: 40, scaleName: 'minor',
    lead: 'triangle', cutoff: 1490, chords: [0, 5, 6, 3], motif: [0, null, 4, 5, 4, null, 2, null], drums: [1, 0, 0, 2, 1, 3, 0, 4],
    instrumentation: ['root-drone', 'ice-bell', 'ring-sea-drum', 'dusk-horn', 'bowed-string'],
    scenes: ['bifrost', 'roots', 'midgard-ring']
  },
  'Tawantinsuyu: The Split Sun': {
    key: 'tawantinsuyu_split_sun', family: 'arcaneFantasy', tempo: [98, 112], rootMidi: 50, scaleName: 'suspended',
    lead: 'sine', cutoff: 2280, chords: [0, 3, 2, 4], motif: [0, 1, 3, 4, null, 2], drums: [1, 0, 3, 2, 4, 0],
    instrumentation: ['breath-pipe', 'stone-tap', 'terrace-echo', 'route-pulse', 'sunwell-pad'],
    scenes: ['cliff-road', 'split-sun', 'pachakuti']
  },
  'Yomi no Kage': {
    key: 'yomi_no_kage', family: 'psychologicalHorror', tempo: [68, 80], rootMidi: 49, scaleName: 'ritualMinor',
    lead: 'sine', cutoff: 1950, chords: [0, 1, 3, 2], motif: [0, null, 3, null, null, 1, 2, null], drums: [1, 0, 0, 3, 0, 0, 4, 0],
    instrumentation: ['workshop-bell', 'torii-knock', 'ink-pluck', 'shadow-drone', 'veil-pad'],
    scenes: ['inverted-torii', 'hundred-names', 'yomi-gate']
  },
  'Mandate of Nine Heavens': {
    key: 'mandate_nine_heavens', family: 'arcaneFantasy', tempo: [88, 102], rootMidi: 55, scaleName: 'suspended',
    lead: 'triangle', cutoff: 2980, chords: [0, 1, 4, 2], motif: [0, 2, 3, null, 4, 1, 2, null], drums: [1, 3, 4, 0, 2, 0, 3, 4],
    instrumentation: ['bronze-bell', 'scroll-rustle', 'lantern-pluck', 'sky-drum', 'dragon-bass'],
    scenes: ['lanterns', 'scrolls', 'ninth-heaven']
  },
  'Mythos Primordia': {
    key: 'mythos_primordia', family: 'nexusArchive', tempo: [72, 86], rootMidi: 48, scaleName: 'lydian',
    lead: 'sine', cutoff: 2450, chords: [0, 1, 3, 5], motif: [0, null, 2, 3, 4, null], drums: [1, 0, 0, 4, 0, 3],
    instrumentation: ['first-song', 'foam-harmonic', 'memory-bell', 'origin-pulse', 'unwritten-pad'],
    scenes: ['first-song', 'shoreless-sea', 'before-names']
  },
  'The Crownless Sea': {
    key: 'crownless_sea', family: 'arcaneFantasy', tempo: [105, 117], rootMidi: 47, scaleName: 'dorian',
    lead: 'triangle', cutoff: 1840, chords: [0, 3, 0, 4], motif: [0, 2, null, 4, 2, 1], drums: [1, 3, 0, 2, 3, 4],
    instrumentation: ['harbor-bell', 'rope-creak', 'deck-stomp', 'sail-whistle', 'maelstrom-bass'],
    scenes: ['free-port', 'dead-calm', 'kraken']
  },
  'Aetherion: Seven Laws of Magic': {
    key: 'aetherion_seven_laws', family: 'arcaneFantasy', tempo: [93, 105], rootMidi: 51, scaleName: 'harmonicMinor',
    lead: 'triangle', cutoff: 2790, chords: [0, 4, 2, 6], motif: [0, 2, 4, null, 6, 5, 3, null, 1, 3, null, 4, 2, null],
    drums: [1, 0, 3, 0, 1, 0, 4, 0, 2, 3, 0, 1, 0, 3],
    instrumentation: ['living-pages', 'law-bell', 'rune-harp', 'alchemy-glass', 'exception-drone'],
    scenes: ['living-library', 'seven-laws', 'unwritten-spell']
  },
  'Infernum: Nine Pits': {
    key: 'infernum_nine_pits', family: 'industrialMetal', tempo: [114, 128], rootMidi: 39, scaleName: 'chromaticTension',
    lead: 'sawtooth', cutoff: 930, chords: [0, 1, 3, 4], motif: [0, 1, 0, null, 3, 4, null, 1], drums: [1, 4, 2, 0, 1, 3, 2, 1],
    instrumentation: ['seal-impact', 'chain-tick', 'ember-hiss', 'ink-bass', 'throne-organ'],
    scenes: ['contracts', 'auditors', 'red-throne']
  },
  'Ilyr Concordat': {
    key: 'ilyr_concordat', family: 'nexusArchive', tempo: [79, 91], rootMidi: 50, scaleName: 'suspended',
    // Five pulses. The Nym voices stop together, one voice answers late.
    lead: 'sine', cutoff: 1850, chords: [0, 2, 4, 1], motif: [0, 2, 3, null, 1, 3, null, null, 4, 2], drums: [1, 0, 3, 0, 4, 0, 0, 0, 3, 0],
    instrumentation: ['orbital-glass', 'nym-choir', 'late-voice', 'living-moon-bass', 'lattice-pulse'],
    scenes: ['assembly', 'nym', 'pale-architect']
  },
  'The Drowned Testament': {
    key: 'drowned_testament', family: 'xenoHorror', tempo: [62, 74], rootMidi: 42, scaleName: 'chromaticTension',
    lead: 'sine', cutoff: 1080, chords: [0, 3, 1, 5], motif: [0, null, null, 3, 1, null, 5, null, null, 1], drums: [1, 0, 0, 4, 0, 0, 3, 0, 0, 0],
    instrumentation: ['greywake-bell', 'bent-glass', 'deep-choir', 'tide-hiss', 'abyssal-bass'],
    scenes: ['low-tide', 'impossible-angles', 'sleeper']
  },
  'Valedor: The Shattered Crown': {
    key: 'valedor_shattered_crown', family: 'arcaneFantasy', tempo: [100, 114], rootMidi: 45, scaleName: 'heroicMinor',
    lead: 'triangle', cutoff: 2070, chords: [0, 5, 3, 4], motif: [0, 4, 2, null, 5, 6, 4, null], drums: [1, 0, 2, 4, 1, 3, 2, 0],
    instrumentation: ['free-city-horn', 'forge-drum', 'hollow-peak-echo', 'fragment-chime', 'wyrm-bass'],
    scenes: ['crossroads', 'hollow-peak', 'vaelgor']
  },
  'Aevum Fracture': {
    key: 'aevum_fracture', family: 'cyberNetwork', tempo: [103, 119], rootMidi: 46, scaleName: 'wholeTone',
    lead: 'square', cutoff: 1320, chords: [0, 3, 2, 1], motif: [0, 3, null, 2, 3, null, 1, 0], drums: [1, 3, 4, 3, 2, 0, 1, 3],
    instrumentation: ['midnight-bell', 'archive-tape', 'broken-tick', 'epoch-pulse', 'history-engine'],
    scenes: ['four-midnights', 'ministry', 'single-history']
  }
};

// Each phrase is one bar. The pitch follows the chord changes. Named sections
// transpose the response, then the world boss answers in a lower register.
export function createOriginalWorldMusic({ SCALE_LIBRARY, detailedOverride }) {
  return Object.fromEntries(Object.entries(scores).map(([universe, score]) => {
    const { key, family, tempo, rootMidi, scaleName, lead, cutoff, chords, motif, drums, instrumentation, scenes } = score;
    const scale = SCALE_LIBRARY[scaleName];
    const [entry, crossing, finale] = scenes;
    const notes = motif.filter(n => n !== null).map(n => scale[n]);
    const accents = drums.map((code, i) => !i ? 1 : code === 1 ? .84 : code === 2 ? .72 : i % 2 ? .28 : .5);
    const voice = lead === 'sine' ? 'triangle' : 'sine';
    const form = [
      { name: entry, bars: 4, density: .64 },
      { name: crossing, bars: 8, density: .94, transpose: 2 },
      { name: finale, bars: 4, density: .78, transpose: -1 }
    ];
    return [universe, detailedOverride(family, {
      id: 'mus-' + key.replaceAll('_', '-'), worldKey: key, confidence: 'A-OC',
      sourcePolicy: 'original-procedural-only', tempo, rootMidi, scaleName, scale, chords, instrumentation,
      meter: { beats: motif.length / 2, unit: 4, subdivisions: 2, accents },
      waves: { lead, pad: voice, bass: lead === 'square' ? 'triangle' : 'sine' },
      filters: { lead: cutoff, pad: Math.round(cutoff * .58), bass: Math.round(cutoff * .24) },
      gains: { lead: lead === 'square' || lead === 'sawtooth' ? .026 : .038, pad: .017 },
      density: .73, restChance: .12, padEveryBars: 2, form,
      patterns: {
        motif, drums, lead: motif.map(n => n === null ? 0 : 1),
        bass: drums.map((code, i) => !i ? 1 : code === 1 ? .85 : code === 2 ? .62 : 0),
        pad: [1]
      },
      boss: { pattern: drums.map(code => code === 1 || code === 2 ? 1 : 0), stinger: [...notes.slice(0, 4), 12] },
      victory: { wave: voice, intervals: [0, notes[1], notes[2], 12], beats: [.5, .5, .75, 1.5] },
      modeProfiles: {
        tactics: { padEveryBars: 1, filters: { lead: Math.round(cutoff * .8) }, restChance: .28 },
        rpg: { waves: { pad: 'sine' }, restChance: .18 },
        fps: { padEveryBars: 4, filters: { noise: 1500 }, gains: { drums: .022 } },
        melee: { waves: { bass: 'triangle' }, restChance: .06 },
        combat: { filters: { lead: cutoff + 250 }, restChance: .08 },
        race: { patterns: { bass: drums.map((_, i) => i % 2 ? 0 : .95) }, restChance: .06 }
      },
      encounterProfiles: {
        boss: { density: .83, form: [form[1], form[2]], instrumentation: [...instrumentation, crossing + '-drum'] },
        worldBoss: {
          density: .94, restChance: .04, padEveryBars: 1,
          instrumentation: [...instrumentation, finale + '-bass'],
          form: [
            { name: finale + '-arrival', bars: 4, density: .74, transpose: -2 },
            { name: finale + '-fracture', bars: 4, density: .56, transpose: 1 },
            { name: finale + '-climax', bars: 8, density: 1.15, transpose: 3 }
          ]
        }
      }
    })];
  }));
}
