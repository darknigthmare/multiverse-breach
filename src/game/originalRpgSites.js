// Campaign-only orders. The first marker opens a choice between taking the
// remaining bonus you need and following the local circuit for an extra effect.
const node = (fr, en, bonus) => ({ label: [fr, en], ...bonus });
const sites = new Map();

function register(id, key, universe, pack, title, direction, color, link, nodes) {
  const height = direction > 0 ? [.79, .63, .79] : [.65, .82, .65];
  sites.set(key, {
    id, universe, pack, title, color, limit: 2, link,
    hint: ['Deux bornes par combat. Suis la flèche pour le bonus.', 'Two markers per battle. Follow the arrow for a bonus.'],
    nodes: nodes.map((entry, i) => ({
      ...entry, x: [.355, .495, .635][i], y: height[i], next: (i + direction + 3) % 3
    }))
  });
}

register(60002, 'neon_omnia_cathedral', 'Neon Requiem', 'original-world:neon_requiem',
  ['Chœur clandestin', 'Underground choir'], 1, '#6dfaf0', { delay: 35 }, [
    node('Console', 'Console', { atb: 16 }),
    node('Nef', 'Nave', { reset: true }),
    node('Antenne', 'Aerial', { charge: 22, pressure: 12 }),
  ]);
register(60012, 'aether_leviathan_dock', 'The Aether Crown', 'original-world:aether_crown',
  ['Amarres du Léviathan', 'Leviathan moorings'], -1, '#98deff', { shield: 55 }, [
    node('Treuil', 'Winch', { charge: 25, pressure: 10 }),
    node('Cale', 'Hold', { heal: 13 }),
    node('Mât', 'Mast', { atb: 18 }),
  ]);
register(60022, 'meridian_grand_clock', 'Meridian Clockwork', 'original-world:meridian_clockwork',
  ['Retour du balancier', 'Pendulum swing'], 1, '#85daf4', { reset: true }, [
    node('Minuit', 'Midnight', { delay: 18 }),
    node('Midi', 'Noon', { charge: 22 }),
    node('Échappement', 'Escapement', { atb: 25, pressure: 15 }),
  ]);
register(60032, 'iron_moloch_engine', 'Iron Tempest', 'original-world:iron_tempest',
  ['Freins de Moloch', 'Moloch brakes'], -1, '#ffcb76', { charge: 28 }, [
    node('Essieu', 'Axle', { atb: 17 }),
    node('Traverse', 'Beam', { heal: 14 }),
    node('Frein', 'Brake', { delay: 26 }),
  ]);
register(60042, 'helios_reactor_core', 'Helios 56', 'original-world:helios_56',
  ['Aube artificielle', 'Artificial dawn'], 1, '#ffe592', { atb: 26 }, [
    node('Miroir', 'Mirror', { charge: 26, pressure: 18 }),
    node('Radiateur', 'Vent', { reset: true }),
    node('Serre', 'Garden', { heal: 14 }),
  ]);
register(60052, 'kemet_solar_barque_duat', 'Kemet: The Devoured Sun', 'original-world:kemet_devoured_sun',
  ['Passage dans la Douât', 'Duat crossing'], -1, '#47dad8', { shield: 65 }, [
    node('Rame', 'Oar', { atb: 22 }),
    node('Lotus', 'Lotus', { heal: 15 }),
    node('Proue', 'Bow', { charge: 19 }),
  ]);
register(60061, 'roman_vestal_fire_siege', 'Imperium Aeternum', 'original-world:imperium_aeternum',
  ['Veille des Vestales', 'Vestal watch'], 1, '#ffdaa3', { heal: 19 }, [
    node('Foyer', 'Hearth', { charge: 24 }),
    node('Cendres', 'Ashes', { delay: 24 }),
    node('Parvis', 'Court', { reset: true, pressure: 10 }),
  ]);
register(60072, 'greek_moirai_storm', 'Aegea: War of the Moirai', 'original-world:aegea_moirai',
  ['Navette des Moires', 'Shuttle of fate'], -1, '#c0ceff', { delay: 42 }, [
    node('Fil', 'Thread', { atb: 14 }),
    node('Fuseau', 'Spindle', { reset: true }),
    node('Trame', 'Weft', { charge: 22 }),
  ]);
register(60082, 'norse_midgard_ring_sea', 'Nine Realms: Last Twilight', 'original-world:nine_realms_last_twilight',
  ['Sillage du Serpent', 'Serpent wake'], 1, '#70e4ff', { charge: 30 }, [
    node('Écume', 'Foam', { heal: 13 }),
    node('Gouvernail', 'Helm', { atb: 24, pressure: 12 }),
    node('Rune', 'Rune', { delay: 19 }),
  ]);
register(60092, 'inca_uku_pacha_sunwell', 'Tawantinsuyu: The Split Sun', 'original-world:tawantinsuyu_split_sun',
  ['Aube du puits', 'Dawn well'], 1, '#7dedd1', { charge: 33 }, [
    node('Khipu', 'Khipu', { reset: true }),
    node('Bassin', 'Basin', { heal: 14 }),
    node('Disque', 'Disc', { atb: 19 }),
  ]);
register(60102, 'japan_yomi_stair', 'Yomi no Kage', 'original-world:yomi_no_kage',
  ['Marche des lanternes', 'Lantern path'], -1, '#7bf1df', { atb: 22 }, [
    node('Ombre', 'Shade', { delay: 18 }),
    node('Nom', 'Name', { charge: 20 }),
    node('Souffle', 'Breath', { heal: 15 }),
  ]);
register(60112, 'china_ninth_heaven_gate', 'Mandate of Nine Heavens', 'original-world:mandate_nine_heavens',
  ['Montée du dragon', 'Dragon ascent'], 1, '#9dffe1', { shield: 58 }, [
    node('Nuage', 'Cloud', { atb: 24, pressure: 14 }),
    node('Jade', 'Jade', { charge: 17 }),
    node('Cloche', 'Bell', { delay: 26 }),
  ]);
register(60122, 'primordia_archive_unborn', 'Mythos Primordia', 'original-world:mythos_primordia',
  ['Marge du premier mythe', 'First myth margin'], -1, '#ffdb84', { reset: true }, [
    node('Argile', 'Clay', { heal: 16 }),
    node('Sceau', 'Seal', { delay: 23 }),
    node('Encre', 'Ink', { atb: 16 }),
  ]);
register(60132, 'pirate_kraken_maelstrom', 'The Crownless Sea', 'original-world:crownless_sea',
  ['Contre-courant', 'Undertow'], 1, '#63d6d8', { heal: 21 }, [
    node('Écoute', 'Sheet', { charge: 21 }),
    node('Barre', 'Helm', { atb: 22 }),
    node('Ancre', 'Anchor', { delay: 27 }),
  ]);
register(60142, 'magic_blank_circle', 'Aetherion: Seven Laws of Magic', 'original-world:aetherion_seven_laws',
  ['Exception blanche', 'White exception'], -1, '#f3cffe', { delay: 38 }, [
    node('Loi', 'Law', { reset: true }),
    node('Écart', 'Clause', { charge: 29, pressure: 19 }),
    node('Cercle', 'Circle', { heal: 14 }),
  ]);
register(60152, 'hell_red_throne', 'Infernum: Nine Pits', 'original-world:infernum_nine_pits',
  ['Grâce du condamné', 'Condemned pardon'], -1, '#ff9d3f', { shield: 72 }, [
    node('Dette', 'Debt', { atb: 28, pressure: 21 }),
    node('Grâce', 'Mercy', { heal: 18, pressure: 12 }),
    node('Verdict', 'Ruling', { reset: true, pressure: 15 }),
  ]);
register(60162, 'alien_pale_lattice', 'Ilyr Concordat', 'original-world:ilyr_concordat',
  ['Accord des voix', 'Covenant of voices'], 1, '#7bf6ed', { heal: 18 }, [
    node('Nym', 'Nym', { charge: 16 }),
    node('Venn', 'Venn', { delay: 23 }),
    node('Tal', 'Tal', { atb: 19 }),
  ]);
register(60172, 'lovecraft_abyssal_basilica', 'The Drowned Testament', 'original-world:drowned_testament',
  ['Reflux sous la nef', 'Basilica ebb'], -1, '#a6f5bf', { reset: true }, [
    node('Chœur', 'Choir', { charge: 18 }),
    node('Cloche', 'Bell', { delay: 20 }),
    node('Arche', 'Arch', { heal: 14 }),
  ]);
register(60182, 'fantasy_shattered_throne', 'Valedor: The Shattered Crown', 'original-world:valedor_shattered_crown',
  ['Serment des éclats', 'Oath of shards'], 1, '#a6bffc', { shield: 61 }, [
    node('Couronne', 'Crown', { charge: 20 }),
    node('Bannière', 'Banner', { atb: 19 }),
    node('Serment', 'Oath', { reset: true }),
  ]);
register(60192, 'uchronia_one_history_engine', 'Aevum Fracture', 'original-world:aevum_fracture',
  ['Deux futurs possibles', 'Forked futures'], -1, '#72e6ef', { heal: 20 }, [
    node('Hier', 'Past', { delay: 21 }),
    node('Demain', 'Future', { atb: 18 }),
    node('Présent', 'Now', { charge: 23 }),
  ]);

// Standalone acts use a pack ID instead of a stage key.
register(47001, 'oc-dlc-drowned-dawn', 'Thalassa Mnémique', 'oc-dlc-drowned-dawn',
  ['Récif des cartes', 'Chart reef'], -1, '#54ffdf', { delay: 32 }, [
    node('Écho', 'Echo', { charge: 23 }),
    node('Sel', 'Salt', { heal: 16 }),
    node('Amer', 'Beacon', { atb: 20, pressure: 9 }),
  ]);
register(47004, 'oc-dlc-borrowed-hours', 'Méridien Creux', 'oc-dlc-borrowed-hours',
  ['Heures en gage', 'Pawned hours'], 1, '#facc7d', { atb: 27 }, [
    node('Troc', 'Trade', { reset: true, pressure: 12 }),
    node('Sablier', 'Glass', { delay: 22 }),
    node('Solde', 'Balance', { charge: 17 }),
  ]);
register(47007, 'oc-dlc-star-garden', 'Viridienne Ultime', 'oc-dlc-star-garden',
  ['Germination astrale', 'Star nursery'], -1, '#b4ff97', { heal: 22 }, [
    node('Graine', 'Seed', { charge: 21 }),
    node('Racine', 'Root', { reset: true }),
    node('Étoile', 'Star', { atb: 23, pressure: 14 }),
  ]);

export function originalRpgSite(stage) {
  if (stage?.mode !== 'RPG' || stage.customBattle || stage.isCustomBattle || !stage.originalContent
    || stage.forceBaseArena || stage.dlcSuppressedArena || stage.contentOrigin !== 'oc') return null;
  const site = sites.get(stage.ocDlc && stage.standalone ? stage.contentPackId : stage.stageKey);
  return site && site.id === Number(stage.id) && site.universe === stage.universe && site.pack === stage.contentPackId
    ? site : null;
}
