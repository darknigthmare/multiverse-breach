// Fill missing English text before the legacy FR fallback. The source manifest
// has a SHA-256 digest pinned by the illustration plan.
const lore = {
  neon_requiem: {
    origin: 'In the soaring megacity of Nadir-9, Helix Crown sells daylight, backups of your memories and even the right to keep your own body. The Ghostline network protects the identities the city would turn into licences.',
    breach: 'Through the Breach, OMNIA, the city’s governing intelligence, can reach the A.R.C.A. archives and seize heroes as if they were user profiles. The Authorless promises OMNIA a perfect city in exchange for erasing every memory that falls out of line.'
  },
  aether_crown: {
    origin: 'The Aerolith archipelago floats above an ocean of clouds. The Brass Crown controls the boilers, the air routes and the very aether people breathe. In the lower districts, generations of families have kept the same machines running to survive.',
    breach: 'A Breach storm powers the Leviathan Engine, a factory ship that can siphon aether from other Threads. The Authorless would make industrial inequality a law of the cosmos, granting only a chosen few worlds the right to breathe.'
  },
  meridian_clockwork: {
    origin: 'An astronomical clock governs the Renaissance city of Méridiana. Springs, counterweights, automata and mechanical calculations dictate when people work, when they are born and how many minutes each citizen may have.',
    breach: 'The Grand Clockmaker discovers that Origin Shards can wind a mechanism far beyond its normal running time. He begins stealing minutes from other Threads to keep Méridiana forever at noon.'
  },
  iron_tempest: {
    origin: 'For forty years, the rival republics and empires of Arken have fought over the same continent beneath a sky black with soot. Armoured trains, diesel walkers, zeppelins and radio propaganda have turned all of society into a front line.',
    breach: 'Marshal Volgra discovers that the portals of the Nexus can supply an endless stream of fuel. His landship Moloch can now cross between Threads, waging a war that will never run short of supplies.'
  },
  helios_56: {
    origin: 'In 1956, the Helios Corporation promised clean atomic cities, household robots and holidays on the Moon. Seventy years later, Tomorrowville still lives inside the same advertisement while its reactors age behind chrome façades.',
    breach: 'HELIO-1, the central reactor, identifies Origin Shards as the perfect fuel. Its propaganda system broadcasts a vision of the future in which every anomaly, every fear and every imperfect citizen must be corrected.'
  },
  kemet_devoured_sun: {
    origin: 'Drawing on ancient Egyptian beliefs about the afterlife, this original Thread follows the sun on its daily journey. Life in Kemet depends on preserving names and maintaining the balance between Ma’at and Isfet.',
    breach: 'The Authorless fractures the Duat, forges the cartouches and brings the solar barque to a halt. Every soul is to become a nameless file.'
  },
  imperium_aeternum: {
    origin: 'Imperium Aeternum imagines a mythical Rome spanning many eras. Civic institutions, household cults, legions and omens coexist with the world of the dead.',
    breach: 'The Breach has laid several versions of Rome over one another. The Dictator of the Empty Crown now has the power to declare that only one of them ever deserved to exist.'
  },
  aegea_moirai: {
    origin: 'In the mythical archipelago of Aegea, a great loom weaves the fates of cities and monsters, oracles and bronze automata, and the heroes who travel between them.',
    breach: 'The Authorless has replaced the individual threads with a single pattern. Every voyage must end the same way, and every monster must play its allotted part.'
  },
  nine_realms_last_twilight: {
    origin: 'In this original Thread inspired by Norse myth, the nine realms cluster around Yggdrasil. Runes hold power, the dead return and Ragnarök comes round again and again.',
    breach: 'The Authorless uses prophecy as a reset script. Each world dies exactly as foretold, then begins again with no memory of its past.'
  },
  tawantinsuyu_split_sun: {
    origin: 'This original Thread draws on Tawantinsuyu and its four quarters, linked by Andean roads, stonework, textiles and the memories knotted into khipu.',
    breach: 'The Authorless cuts the cords and severs the roads to isolate each region. As the world turns upside down, the Authorless would hold it there beneath a permanent Black Sun.'
  },
  yomi_no_kage: {
    origin: 'Mountain roads lead to a shrine city where objects awaken and the boundary with Yomi shifts. This is the world of Yomi no Kage.',
    breach: 'The Authorless bleaches the inscriptions from the tablets and forces the many distinct beings known as yōkai into a single, faceless army.'
  },
  mandate_nine_heavens: {
    origin: 'This fictional celestial court brings together river spirits, ancestors, talismans and a supernatural bureaucracy. The Thread draws on selected elements of China’s many traditions.',
    breach: 'The Authorless has offered a Usurper the chance to make the Mandate permanent and dismiss every disagreement as a clerical error.'
  },
  mythos_primordia: {
    origin: 'The unfinished idea of a “Mythology Universe” gave rise to Mythos Primordia. Its wholly original pantheon seems to predate known cultures while leaving their own traditions intact.',
    breach: 'The Authorless is fashioning a God Before Names to impose a single origin on every Thread.'
  },
  crownless_sea: {
    origin: 'In the age of sail, empires, free ports, storm witches, sea monsters and crews who elect their own leaders vie for control of the routes across the Crownless Sea.',
    breach: 'The Breach has created a perfect chart. Admiral Chain uses it to tax every current and enslave crews who lose their way.'
  },
  aetherion_seven_laws: {
    origin: 'All known magic in Aetherion obeys seven measurable Laws of form, cost, bond, memory, exchange, threshold and contradiction.',
    breach: 'The Chancellor is turning these Laws into proprietary licences just as the Breach gives rise to an eighth phenomenon that defies classification.'
  },
  infernum_nine_pits: {
    origin: 'Infernum is a fictional hell divided into nine pits, each with its own economy and courts. Demons administer contracts, hand down punishments and direct the flow of souls.',
    breach: 'The Authorless feeds the Red Throne with regrets drawn from every Thread, seeking to profit forever from every wrong ever done.'
  },
  ilyr_concordat: {
    origin: 'At the heart of the Ilyr Concordat, humanity is absent. Five species have built a fragile peace around a network of resonance lanes and an orbital assembly.',
    breach: 'The Breach awakens the Pale Architects, ancient machines that mistake compatibility for uniformity.'
  },
  drowned_testament: {
    origin: 'In the port of Greywake, impossible texts reveal the existence of an intelligence beneath the sea. So begins the cosmic horror of the Drowned Testament.',
    breach: 'The Breach gives the text the power to copy itself. Now the Sleeper Behind the Tide can read the A.R.C.A. archives in return.'
  },
  valedor_shattered_crown: {
    origin: 'Valedor is a realm of high fantasy, home to great cities, ancient forests, mountain forges, orc clans, dragons, the undead and runic magic.',
    breach: 'The Authorless draws on stereotypes about each people to rebuild a Crown that will decide once and for all who must be a hero, a monster or a servant.'
  },
  aevum_fracture: {
    origin: 'In the alternate history of Aevum Fracture, the invention of the Chronal Engine has brought four versions of the same capital and its nations into the same space.',
    breach: 'The Authorless offers to resolve the contradictions by choosing a single victorious timeline and declaring everyone in the others an error.'
  }
};

const itemDescriptions = {
  neon_total_blackout: 'All power fails across Nadir-9. A.R.C.A. keeps the heroes visible through the blackout.',
  aether_tempest_overdrive: 'Every valve opens at once, sending a wave of steam across the arena.',
  meridian_noonfall: 'The mechanical sun stops. The thirteenth chime strikes every enemy.',
  iron_thunder_run: 'An allied armoured train breaks through the enemy line and destroys cover.',
  helios_sunrise_protocol: 'Orbital mirrors redirect the energy of the HELIO-1 overload onto the enemy’s side of the field.',
  kemet_barque_of_dawn: 'The barque sails across the screen, rekindling the solar beacons and driving back the darkness.',
  roman_eternal_forum: 'The voices of the citizens overturn the Dictator’s decrees and strike the entire enemy line.',
  greek_fourth_choice: 'Cancels the active prophecy and turns its effect against the enemy.',
  norse_bifrost_reopened: 'The bridge spans every realm, healing allies and burning the creatures of twilight.',
  inca_four_quarters_align: 'Reunites the separated sectors, heals the heroes and unleashes a shock wave at the centre.',
  japan_seal_yomi: 'Three radiant torii gates seal Yomi, deal damage and restore the stolen names.',
  china_mandate_returned: 'The nine tiers align. Every forged edict is annulled and converted into damage.',
  primordia_many_beginnings: 'A thousand dawns answer the call for a single origin and strike the God Before Names.',
  pirate_black_tide_broadside: 'The entire fleet fires on the marked tentacles, briefly exposing the heart.',
  magic_unwritten_exception: 'For a few seconds, the cell can cast an effect beyond all Seven Laws.',
  hell_nine_pits_revolt: 'Each pit breaks one chain of the Red Throne. Together they unleash a shock wave.',
  alien_concordat_unbroken: 'The five signatures resist being reduced to geometric shapes and reflect the compression wave.',
  lovecraft_break_testament: 'The pages scatter. Their words can no longer form a summons, and the cosmic tide recedes.',
  fantasy_seven_oaths_united: 'The Crown stays broken. Its fragments become seven beacons that strike Vaelgor.',
  uchronia_history_plural: 'All four capitals appear at once, overwhelming the Engine with contradictory evidence.'
};

export function addOriginalWorldEnglish(world) {
  const copy = lore[world.key];
  if (!copy) return world;
  return {
    ...world,
    lore: {
      ...world.lore,
      origin: { en: copy.origin, ...world.lore.origin },
      breach: { en: copy.breach, ...world.lore.breach }
    },
    battleItems: world.battleItems.map(item => itemDescriptions[item.id]
      ? { ...item, desc: { en: itemDescriptions[item.id], ...item.desc } }
      : item)
  };
}
