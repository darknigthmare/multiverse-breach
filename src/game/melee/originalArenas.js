// Stage keys, labels and palettes belong to the original worlds manifest.
// Only the level geometry and its playable interpretation are authored here.
import manifest from '../originalUniversesManifest.json' with { type: 'json' };

const objectives = {
  rout: ['waves', 4], commander: ['boss', 100], survive: ['survival', 900],
  control: ['capture', 100], overload: ['overload', 2400], portals: ['portals', 2], artifact: ['collect', 3]
};

const slide = (range, periodMs, reverse = false) => ({ axis: 'x', range, periodMs, reverse });
const lift = (range, periodMs, reverse = false) => ({ axis: 'y', range, periodMs, reverse });
const design = (material, rule, periodMs, decks, fr, en) => ({ material, rule, periodMs, decks, hint: { fr, en } });

// [left, right, height, motion]. Index zero is always the continuous deck.
// The first two shelves carry the mission beacons, even on moving stages.
const designs = {
  nexus_relay: design('nexus', 'relay', 5200, [
    [.12, .42, .60], [.58, .88, .60], [.34, .66, .44]
  ], 'Rejoins le relais actif pour charger ton spécial.', 'Reach the active relay to charge your special.'),
  neon_rainline_bazaar: design('cyber', 'acid', 4900, [
    [.10, .39, .59, slide(.05, 5400)], [.62, .89, .57, slide(.05, 6100, true)], [.32, .61, .41]
  ], 'Abrite-toi sous un rail pour éviter la pluie acide.', 'Shelter under an advertising rail to evade acid rain.'),
  aether_coppermarket: design('industrial', 'steam', 4800, [
    [.08, .38, .56, lift(.04, 5800)], [.55, .86, .60], [.35, .63, .39, slide(.08, 6300)]
  ], 'Une conduite clignote avant d’éjecter les combattants du pont.', 'Flashing pipes launch fighters off the bridge.'),
  meridian_thousand_dials: design('arcane', 'pendulum', 4000, [
    [.09, .38, .58, lift(.07, 8000)], [.62, .91, .58, lift(.07, 8000, true)], [.38, .62, .39]
  ], 'Prends le contrepoids descendant au carillon pour remonter.', 'Ride the descending counterweight at the chime for a boost.'),
  iron_zephyr_airfield: design('war', 'siren', 5600, [
    [.07, .37, .54], [.60, .89, .61, lift(.07, 7400)], [.40, .60, .46, lift(.08, 6800)]
  ], 'Évite la bande hachurée avant la sirène.', 'Leave the striped lane before the siren.'),
  helios_tomorrowville_expo: design('lab', 'reactor', 5100, [
    [.13, .33, .53], [.67, .87, .53], [.33, .67, .61, lift(.05, 5500)], [.42, .58, .38]
  ], 'Tiens le pavillon entre les réacteurs pour charger ton spécial.', 'Hold the pavilion between reactors to charge your special.'),
  kemet_temple_eclipse: design('arcane', 'sand', 6800, [
    [.11, .36, .58], [.64, .89, .58], [.32, .68, .43, lift(.06, 6100)]
  ], 'Le sable engloutit la colonne centrale. Rejoins un pylône latéral.', 'Sand swallows the central column. Head for a side pylon.'),
  roman_janus_gate: design('coliseum', 'janus', 6000, [
    [.09, .49, .565, lift(.055, 6000)], [.51, .91, .565, lift(.055, 6000, true)], [.41, .59, .34]
  ], 'Change de moitié au passage de Janus pour accélérer.', 'Switch sides as Janus passes to gain speed.'),
  greek_gorgon_cliff: design('coliseum', 'gaze', 5400, [
    [.09, .34, .59], [.66, .91, .59], [.26, .48, .41], [.52, .74, .41]
  ], 'Tourne le dos au miroir allumé ou accroupis-toi pour éviter la pétrification.', 'Turn away from the lit mirror or crouch to avoid petrification.'),
  norse_bifrost_ruins: design('arcane', 'bifrost', 4500, [
    [.07, .32, .57], [.68, .93, .57], [.32, .50, .48], [.50, .68, .48]
  ], 'Les deux moitiés du pont s’effacent à tour de rôle.', 'Bridge halves fade in turn.'),
  inca_qorikancha_split_sun: design('arcane', 'sun', 5200, [
    [.06, .29, .59], [.71, .94, .59], [.32, .68, .44], [.38, .62, .61]
  ], 'Suis le soleil sur les quatre terrasses. Tiens la terrasse dorée.', 'Follow the sun across four terraces. Hold the golden one.'),
  japan_torii_forest: design('arcane', 'torii', 5700, [
    [.12, .37, .60], [.63, .88, .53], [.27, .52, .41, lift(.04, 5700)], [.54, .71, .32]
  ], 'La lanterne éteinte annonce la chute du linteau.', 'A dark lantern warns of the lintel falling.'),
  china_lantern_city: design('city', 'lantern', 6000, [
    [.09, .43, .57], [.57, .91, .57], [.32, .68, .37], [.42, .58, .63]
  ], 'Tiens le toit éclairé. La passerelle opposée est une illusion.', 'Hold the lit roof. The opposite crossing is an illusion.'),
  primordia_shoreless_sea: design('organic', 'song', 4200, [
    [.13, .34, .61], [.61, .85, .58], [.32, .59, .44], [.66, .82, .33]
  ], 'Survis au Chant. Quitte l’île qui s’efface ou tombe sur un souvenir.', 'Survive the Song. Leave the fading island or fall into a memory.'),
  pirate_port_no_flag: design('city', 'bells', 7200, [
    [.12, .41, .60, slide(.07, 7200)], [.59, .88, .60, slide(.07, 7200, true)], [.41, .59, .38]
  ], 'Alterne les cloches pour libérer les amarres et accélérer.', 'Alternate bells to cast off and gain speed.'),
  magic_living_library: design('arcane', 'pages', 4900, [
    [.08, .38, .59], [.62, .92, .59], [.23, .49, .42, slide(.09, 5400)], [.51, .77, .36, slide(.09, 5400, true)]
  ], 'Sur la page illuminée, le livre te projette vers les rayonnages.', 'The glowing page launches you towards the shelves.'),
  hell_market_contracts: design('horror', 'bargain', 7000, [
    [.10, .40, .59, lift(.04, 7000)], [.61, .90, .55, lift(.04, 7000, true)], [.35, .62, .36]
  ], 'Tiens l’échoppe active. À gauche, charge contre lenteur. À droite, vitesse.', 'Hold the active stall. Left trades speed for charge. Right grants speed.'),
  alien_nym_living_moon: design('organic', 'consensus', 5600, [
    [.135, .385, .60, slide(.064, 5600)], [.615, .865, .60, slide(.064, 5600, true)], [.37, .63, .46, lift(.04, 5600, true)]
  ], 'Survis aux pulsations. Le camp majoritaire en hauteur gagne de la charge.', 'Survive the pulses. The side with more fighters above gains charge.'),
  lovecraft_greywake_harbor: design('horror', 'lighthouse', 7000, [
    [.10, .38, .62, lift(.035, 7000)], [.64, .91, .55], [.34, .63, .42]
  ], 'Survis sur les quais. Monte au-dessus de la marée et évite le faisceau.', 'Survive on the docks. Climb above the tide and dodge the beam.'),
  fantasy_hollow_peak: design('arcane', 'breath', 5300, [
    [.12, .33, .58], [.67, .88, .58], [.39, .61, .41], [.33, .67, .62]
  ], 'Le souffle du dragon brise la passerelle basse.', 'Dragon breath breaks the low bridge.'),
  uchronia_four_midnights: design('city', 'midnight', 30000, [
    [.09, .36, .60], [.64, .91, .60], [.35, .65, .47, lift(.045, 7000)]
  ], 'Garde la balise active. Toutes les 30 s, une nouvelle époque change les appuis et les bonus.', 'Hold the beacon. Every 30 s a new era shifts platforms and bonuses.')
};

function makeLayout(stage, colors, id) {
  const { stageKey, universe, name: label, objectiveType } = stage;
  const realm = designs[stageKey];
  const [objective, objectiveTarget] = objectives[objectiveType];
  const floorY = h => Math.round(.76 * h);
  const platforms = (w, h) => [
    { x1: Math.round(.05 * w), x2: Math.round(.95 * w), y: floorY(h), kind: 'main', passThrough: false },
    ...realm.decks.map(([x1, x2, y, motion]) => ({
      x1: Math.round(x1 * w), x2: Math.round(x2 * w), y: Math.round(y * h), kind: 'soft', passThrough: true,
      ...(motion ? { motion: {
        axis: motion.axis, periodMs: motion.periodMs, phase: motion.reverse ? Math.PI : 0,
        range: Math.round(motion.range * (motion.axis === 'x' ? w : h))
      } } : {})
    }))
  ];
  const point = (w, h, index) => {
    const [a, b, y] = realm.decks[index];
    return { x: Math.round((a + b) * w / 2), y: Math.round(y * h) };
  };
  return {
    id, label, realm, objective, objectiveTarget: realm.rule === 'midnight' ? 420 : objectiveTarget, tags: ['loreArena', 'platformHeavy', objective],
    source: { universe, stageKey, objectiveType },
    realmTheme: { material: realm.material, accent: colors.grid, secondary: colors.accent, danger: '#ff685b' },
    gravity: .24, jump: -8.35, dropDelay: 480,
    ...(objective === 'boss' || objective === 'overload' ? { maxWaves: 1 } : {}),
    platforms,
    spawns(w, h) {
      const onDeck = x => ({ x: Math.round(x * w), y: floorY(h) });
      return { heroes: [.14, .23, .32].map(onDeck), enemies: [.86, .77, .68].map(onDeck), boss: onDeck(.58) };
    },
    pickups(w, h) {
      return [{ x: w * .17, y: h * .70 }, { x: w * .83, y: h * .70 },
        ...[0, 1, 2].map(i => { const p = point(w, h, i); return { x: p.x, y: p.y - h * .05 }; })];
    },
    objectiveNodes(w, h) {
      if (objective !== 'portals' && objective !== 'collect') return [];
      const portal = objective === 'portals';
      return Array.from({ length: objectiveTarget }, (_, i) => ({
        ...point(w, h, i), id: stageKey + '-' + i, type: portal ? 'portal' : 'fragment',
        radius: portal ? 40 : 30, progress: 0, collected: false, sealed: false
      }));
    }
  };
}

const nexus = makeLayout({ stageKey: 'nexus_relay', universe: 'Nexus de Convergence',
  name: { fr: 'Nexus — Relais A.R.C.A.', en: 'Nexus — A.R.C.A. Relay' }, objectiveType: 'rout'
}, { grid: '#56f7dc', accent: '#ffce71' }, 'nexus_relay');
const layouts = manifest.universes.map(world => {
  const stage = world.stages.find(item => item.mode === 'Smash');
  return makeLayout(stage, world.visual.colors, stage.stageKey === 'alien_nym_living_moon'
    ? 'ilyr_nym_moon' : stage.stageKey + '_smash');
});
export const ORIGINAL_MELEE_ARENAS = Object.freeze(Object.fromEntries([nexus, ...layouts].map(layout => [layout.id, layout])));
const byWorld = new Map(Object.values(ORIGINAL_MELEE_ARENAS).map(layout => [layout.source.universe, layout]));

export function originalArenaId(stage) {
  const layout = byWorld.get(stage.universe);
  if (!layout || (stage.mode && stage.mode !== 'Smash')) return null;
  if (stage.isCustomBattle) return layout.id;
  return layout !== nexus && (stage.stageKey || stage.contentStageId) === layout.source.stageKey ? layout.id : null;
}
