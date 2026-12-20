import { block, path } from './mosaicStreetPlans.js';
import { originalWalk } from './mosaicOriginalWalks.js';
import { STREET_ROUTES } from './mosaicStreetRoutes.js';

// Cross-section of the eastern bazaar, width of its avenues, corner cut,
// entrance to the great hall, and names of the three stops in walking order.
// A wall (B) cuts off a lane, M is a double row of stalls, N and S route
// pedestrians around a planted island. Unlike a tint these change the exits.
const quarters = {
  orbital: ['MBM', 88, 52, 'axis', 'Vigie', 'Observation post', 'Sas civil', 'Passenger lock', 'Pont de fret', 'Cargo deck'],
  foundry: ['BMM', 84, 26, 'east', 'Beffroi', 'Belfry', 'Halle des coulées', 'Casting hall', 'Monte-charge', 'Freight lift'],
  lab: ['MMB', 70, 0, 'west', 'Poste de veille', 'Watch station', 'Serre témoin', 'Control greenhouse', 'Sas de transfert', 'Transfer lock'],
  metro: ['MMM', 86, 0, 'axis', 'Toit-terrasse', 'Rooftop', 'Gare centrale', 'Central station', 'Terminus', 'Terminus'],
  noir: ['BMB', 58, 0, 'east', 'Fenêtre éclairée', 'Lit window', 'Cour de service', 'Service yard', 'Arrêt de nuit', 'Night stop'],
  neon: ['MSM', 76, 36, 'west', 'Passerelle', 'Skybridge', 'Marché de nuit', 'Night market', 'Quai express', 'Express platform'],
  harbor: ['MMN', 82, 16, 'east', 'Sémaphore', 'Signal tower', 'Criée', 'Fish auction', 'Cale sèche', 'Dry dock'],
  island: ['NSM', 62, 54, 'west', 'Cap', 'Headland', 'Marché aux voiles', 'Sail market', 'Ponton', 'Jetty'],
  forest: ['NMS', 52, 60, 'west', 'Affût', 'Hideout', 'Clairière', 'Glade', 'Gué', 'Ford'],
  garden: ['MNM', 64, 42, 'axis', 'Belvédère', 'Overlook', 'Orangerie', 'Orangery', 'Roseraie', 'Rose garden'],
  ruins: ['SBM', 56, 22, 'east', 'Corniche', 'Ledge', 'Forum brisé', 'Broken forum', 'Voûte basse', 'Low arch'],
  citadel: ['BMB', 86, 28, 'axis', 'Échauguette', 'Watchtower', 'Cour d’honneur', 'Great court', 'Barbacane', 'Barbican'],
  shrine: ['SMS', 64, 0, 'axis', 'Portique', 'Portico', 'Cour des vœux', 'Wishing court', 'Bassin rituel', 'Ritual pool'],
  desert: ['SMN', 76, 44, 'east', 'Tour du vent', 'Windcatcher', 'Caravansérail', 'Caravanserai', 'Puits', 'Well'],
  frost: ['MBN', 64, 56, 'east', 'Promontoire', 'Promontory', 'Refuge', 'Shelter', 'Ponton gelé', 'Frozen jetty'],
  volcanic: ['NBM', 58, 38, 'west', 'Crête', 'Ridge', 'Abri de basalte', 'Basalt shelter', 'Coulée', 'Lava flow'],
  cavern: ['BMS', 52, 50, 'west', 'Faille', 'Fissure', 'Grotte aux échos', 'Echo grotto', 'Filon', 'Mineral vein'],
  meadow: ['NMN', 72, 58, 'axis', 'Coteau', 'Hillside', 'Pré communal', 'Common green', 'Rive', 'Riverbank'],
  village: ['MMS', 68, 22, 'east', 'Pigeonnier', 'Dovecote', 'Place du marché', 'Market square', 'Lavoir', 'Washhouse'],
  dream: ['MSN', 64, 62, 'west', 'Mirage', 'Mirage', 'Palais des reflets', 'Mirror palace', 'Seuil', 'Threshold'],
  stage: ['MMM', 72, 36, 'axis', 'Balcon', 'Balcony', 'Scène ouverte', 'Open stage', 'Coulisses', 'Backstage'],
  manor: ['BMM', 56, 0, 'west', 'Lucarne', 'Dormer', 'Cour des fêtes', 'Ballroom court', 'Dépendances', 'Outbuildings'],
  arena: ['MBM', 92, 46, 'axis', 'Gradins', 'Stands', 'Tribune centrale', 'Grandstand', 'Vestiaires', 'Locker rooms'],
  highland: ['SNM', 58, 60, 'east', 'Éperon', 'Spur', 'Plateau', 'Plateau', 'Col', 'Mountain pass']
};

// These two towns have custom streets in the original district instead of
// an entry in STREET_ROUTES. Continue their deck and back-alley networks.
const special = {
  Halo: ['FNSMF', '024', 'B', 'Vigie de l’anneau', 'Ring observation deck',
    'Parvis du hangar Pélican', 'Pelican hangar forecourt', 'Rampe des Warthogs', 'Warthog ramp'],
  'Resident Evil': ['MSMNF', '013', 'W', 'Toit de l’hôpital', 'Hospital rooftop',
    'Place du tramway', 'Tram square', 'Quai du dépôt municipal', 'Municipal depot platform']
};

function stops(district, course, names, points) {
  const { universe, place } = district;
  const local = universe === 'Resident Evil 2' ? special['Resident Evil'] : special[universe];
  const walk = originalWalk(universe);
  const references = [place?.lookout || [], [place?.fr, place?.en], course.slice(3)];
  return points.map(([x, y], i) => {
    const title = lang => local ? local[3 + i * 2 + lang]
      : [names[i * 2 + lang], references[i][lang] || universe].join(' · ');
    return { id: ['outer-vista', 'outer-square', 'outer-landing'][i], x, y, ...(walk?.[i] || { fr: title(0), en: title(1) }) };
  });
}

// The eastern and southern additions share the line y=1160. The north
// approaches (1740,245) and (1740,812) are on different sides of the old
// gate. Neither approach needs an opened relay or a change to an old save.
export function extendMosaicDistrict(district, source) {
  const universe = district?.universe;
  if (!universe || universe === 'Naruto' || source.promenades?.length) return source;
  const biome = district.place?.biome;
  const [bazaar, width, cut, entry, ...names] = quarters[biome] || quarters.village;
  const course = STREET_ROUTES[universe] || special[universe] || special['Resident Evil'];
  const [forms, exits, quays] = course;
  const paths = [...source.paths], landmarks = [...source.landmarks];
  const street = (id, w, ...points) => paths.push(path('outer-' + id, w, ...points));
  const footprint = (id, kind, ...rect) => landmarks.push(block('outer-' + id, kind, ...rect));
  const lane = Math.max(40, width - 18);
  const organic = ['island', 'forest', 'garden', 'highland', 'village', 'meadow'].includes(biome);
  const mass = organic ? 'planter' : ['orbital', 'lab', 'foundry'].includes(biome) ? 'turbine' : 'stacks';
  const low = organic ? 'planter' : 'plinth';
  // The rows below also follow the composition of the old district. The
  // span of the tower keeps a walkable side lane even at its widest.
  const west = quays === 'B' || quays === 'W';
  const east = quays === 'B' || quays === 'E';
  const axis = 2375 + (Number(exits[0]) + Number(exits.at(-1)) - 4) * 12;
  const left = axis - 166, right = axis + 166;
  const vista = [axis, 408];
  const spireWidth = forms[2] === 'F' ? 254 : forms[2] === 'M' ? 184 : 220;
  footprint('spire', mass, axis, 239, spireWidth, 126 + width);
  const frontiers = [1950, left, right, 2800];
  const centres = frontiers.slice(1).map((x, i) => Math.round((frontiers[i] + x) / 2));
  for (const i of [0, 2]) {
    const wing = i ? east : west;
    const span = frontiers[i + 1] - frontiers[i];
    footprint('bastion-' + i, mass, centres[i], wing ? 206 : 250, span - 106, wing ? 122 : 190);
    if (wing) {
      // A low wing leaves an extra passage between the observatory and
      // the upper ring. A full-height wing closes it in the other towns.
      const door = i ? right : left, side = i ? 2800 : 1950;
      street('tower-stair-' + i, lane, [side, 331], [door, 331], [door, 90]);
    }
  }
  street('entrance', width, [1740, 245], [1950, 245]);
  street('crown', lane, [1950, 245], [1950, 90 + cut], [1950 + cut, 90],
    [2800 - cut, 90], [2800, 90 + cut], [2800, 245]);
  street('vista-road', width, [1950, 245], [1950, 408 - cut], [1950 + cut, 408], vista,
    [2800 - cut, 408], [2800, 408 - cut], [2800, 245]);

  // Individual market lanes meet at the two internal alleys. Long halls
  // interrupt the crossing, a two-sided stall or garden opens an arcade.
  for (const [i, role] of [...bazaar].entries()) {
    const a = frontiers[i], b = frontiers[i + 1], x = centres[i];
    const span = b - a - 100;
    if (role === 'B') {
      footprint('bastion-' + (i + 3), mass, x, 609, span, 208);
      continue;
    }
    const row = role === 'M';
    const y = row ? 610 : role === 'N' ? 486 : 734;
    if (row) {
      for (const [j, height] of [508, 712].entries()) {
        footprint('market-' + (2 * i + j), 'kiosk', x, height, Math.min(150, span), 76 + (j ? 0 : 16));
      }
    } else {
      footprint('garden-' + i, 'planter', x, role === 'N' ? 646 : 574, Math.min(span, 200), 172);
    }
    const bevel = Math.min(38, cut);
    const dy = role === 'N' ? -bevel : bevel;
    street('arcade-' + i, lane, [a, y + dy], [a + bevel, y], [b - bevel, y], [b, y - dy]);
  }
  // With bevelled corner plots the end streets meet the diagonals, not
  // the empty corners of their bounding rectangle.
  for (const [i, x] of frontiers.entries()) {
    street('alley-' + i, i === 1 || i === 2 ? lane : width,
      [x, i === 0 || i === 3 ? 408 - cut : 408], [x, 812]);
  }
  street('market-road', width, [1740, 812], [1950, 812], [2800, 812]);

  // The freight yard has two ways round its median. A staggered descent
  // follows the zigzag of the skybridges or the bends in the forest.
  footprint('garden-3', 'planter', centres[0], west ? 937 : 1018, 126, 140);
  footprint('garden-4', 'planter', centres[2], east ? 1018 : 937, 126, 140);
  footprint('courtyard-1', low, axis, 986, 126, 106);
  const approach = forms[2] === 'S' ? -1 : 1;
  for (const [i, x] of [left, right].entries()) {
    const dx = (i ? -1 : 1) * Math.min(52, cut);
    const bend = approach === (i ? 1 : -1) ? 868 : 1046;
    street('descent-' + i, lane, [x, 812], [x, bend], [x + dx, bend + Math.abs(dx)],
      [x + dx, 1160]);
  }
  for (const x of [1950, 2800]) street('rim-' + x, width, [x, 812], [x, 1160]);
  street('terrace', width, [80, 1160], [1950, 1160], [2800, 1160]);

  // Great hall. Ceremonial towns have a central approach between two
  // plinths. Other towns have a side entrance behind a pair of screens.
  const shift = entry === 'east' ? -60 : entry === 'west' ? 60 : 0;
  const hall = 2375 + shift;
  const square = [hall, 1520];
  footprint('hall', mass, hall, 1330, 266 + width, 134 + Math.floor(width / 2));
  street('forecourt', width, [1950, 1160], [1950, 1520], square, [2800, 1520], [2800, 1160]);
  street('procession', lane, [1950, 1520], [1950, 1710 - cut], [1950 + cut, 1710],
    [2800 - cut, 1710], [2800, 1710 - cut], [2800, 1520]);
  for (const side of [-1, 1]) {
    const x = hall + side * 251;
    const inner = side * shift > 0;
    footprint('courtyard-' + (side + 1), low, hall + side * 144, 1622, 128, 74);
    if (!inner) {
      const wall = side < 0 ? 1950 : 2800;
      footprint('garden-' + (side < 0 ? 5 : 6), 'planter', (wall + x) / 2, 1320, 80, 138);
      street('portico-' + (side + 1), lane, [x, 1160], [x, 1520], [x, 1710]);
    }
  }
  street('steps', width, square, [hall, 1710]);

  // Five new blocks face the original skyline across the district. Each
  // exit number extends a street towards the old quays. On a fork both
  // sides lead back into the next block, through the same narrow junction.
  const edges = [80, 452, 820, 1200, 1570, 1950];
  let landing;
  const shore = [], levels = [];
  for (const [i, form] of [...forms].entries()) {
    const a = edges[i], b = edges[i + 1];
    const split = form === 'F';
    const dual = form === 'M';
    const north = form === 'N' || (split && exits.includes(String(i)));
    const shiftX = { F: 0, N: -18, M: 12, S: 18 }[forms[(i + 1) % 5]];
    const cx = Math.round((a + b) / 2) + shiftX;
    const connected = exits.includes(String(i));
    const span = (connected ? 126 : 150) + Math.round(width * 0.8);
    const y = dual ? 1430 : north ? 1264 : 1600;
    const single = split ? 1430 : north ? 1504 : 1352;
    if (dual || !north) footprint('workshop-' + i, mass, cx, dual ? 1292 : single, span, dual ? 130 : 190);
    if (dual || north) footprint('wharf-' + i, low, cx, dual ? 1574 : single, span + 14, dual ? 140 : 190);
    if (connected) {
      const feeder = Math.max(180, a);
      street('link-' + i, width, [feeder, 1040], [feeder, 1160], [a, 1160], [a, i ? y : 1160]);
    }
    if (!i) {
      street('strand', lane, [a, 1160], [a, y], [a, 1710]);
      landing = [cx, y];
    }
    levels.push(y);
    shore.push([a, y], [cx, y], [b, y]);
    if (split) {
      const alt = north ? 1600 : 1264;
      street('fork-' + i, lane, [a, y], [a, alt], [b, alt], [b, y]);
    }
  }
  shore.push([1950, 1520]);
  street('shore', width, ...shore);
  if (west) street('breakwater', lane, [80, 1710], [820, 1710], [820, levels[1]]);
  if (east) street('jetty', lane, [1200, levels[3]], [1200, 1710], [1950 + cut, 1710]);
  return { ...source, paths, landmarks, promenades: stops(district, course, names, [vista, square, landing]) };
}
