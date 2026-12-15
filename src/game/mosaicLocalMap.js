import { planMosaicPath } from './mosaicCityRuntime.js';

// The plan and the small HUD share the same inks. The hatch is only on the
// survey paper, behind all roads and collisions. It never indicates a wall.
const style = (paper, street, structure, accent, hatch) => ({ paper, street, structure, accent, hatch });
const localInks = {
  orbital: style('#081c29', '#276176', '#385267', '#80f0ff', 'circuit'),
  foundry: style('#221915', '#704229', '#654737', '#ffb36b', 'rivet'),
  lab: style('#0c1f24', '#265e60', '#385561', '#83ffe2', 'cell'),
  metro: style('#0a1928', '#385471', '#354462', '#92cee7', 'avenue'),
  noir: style('#181c29', '#424968', '#553641', '#ffa79b', 'avenue'),
  neon: style('#1e112c', '#5a3877', '#523766', '#f694fa', 'circuit'),
  harbor: style('#091c28', '#375f70', '#514a40', '#ffdc9a', 'swell'),
  island: style('#082b31', '#237574', '#306550', '#92f5dd', 'swell'),
  forest: style('#0f261f', '#3e6646', '#34493e', '#ace795', 'leaf'),
  garden: style('#152723', '#476c52', '#314c47', '#fcdda9', 'leaf'),
  ruins: style('#261d19', '#6b5641', '#54413b', '#e9bc83', 'masonry'),
  citadel: style('#142033', '#365579', '#475162', '#dabd8b', 'masonry'),
  shrine: style('#2b1923', '#6d394a', '#553848', '#ffaca7', 'lattice'),
  desert: style('#2e1f19', '#805438', '#644437', '#fbd592', 'ridge'),
  frost: style('#102237', '#426b87', '#365366', '#aff1ff', 'cell'),
  volcanic: style('#27191d', '#754032', '#60413d', '#ff905c', 'ridge'),
  cavern: style('#171527', '#484061', '#393749', '#b6a4ed', 'ridge'),
  meadow: style('#152822', '#4d6745', '#414d36', '#dfed90', 'leaf'),
  village: style('#291d16', '#70513a', '#594037', '#f7be84', 'masonry'),
  dream: style('#211936', '#584579', '#493555', '#ecc3fa', 'swell'),
  stage: style('#26152b', '#6e3c66', '#54345c', '#ffb6e3', 'lattice'),
  manor: style('#201924', '#58384a', '#473343', '#e2b283', 'lattice'),
  arena: style('#1f2021', '#505954', '#495257', '#ffcf77', 'rivet'),
  highland: style('#101e25', '#375859', '#364c51', '#b1dcc2', 'ridge')
};

export const localHatches = {
  circuit: 'M0 64H32L64 32V0M68 128V96L96 68H128M0 0L128 128',
  rivet: 'M0 0H128V128H0ZM14 14h6v6h-6zM108 108h6v6h-6zM0 64H128',
  cell: 'M32 0H96L128 64L96 128H32L0 64ZM0 64H128',
  avenue: 'M0 0H128V128H0ZM11 11H117V117H11ZM11 52H70V117M70 90H117',
  swell: 'M0 30Q32 0 64 30T128 30M0 75Q32 45 64 75T128 75M0 90Q32 60 64 90T128 90',
  leaf: 'M24 64Q24 20 68 20Q68 64 24 64L52 36M80 84Q104 84 104 108Q80 108 80 84L96 100',
  masonry: 'M0 0H128M0 64H128M64 0V64M0 64V128M128 64V128',
  lattice: 'M0 0L128 128M0 128L128 0M0 64L64 0L128 64L64 128Z',
  ridge: 'M0 64L32 32L64 80L96 48L128 64M0 100L32 68L64 116L96 84L128 100'
};

export function localMapInk(district) {
  const biome = district?.place?.biome;
  return district?.universe && Object.hasOwn(localInks, biome) ? localInks[biome] : null;
}

export function localMapDestinations(district, layout, atlas, services, lang, flowRun) {
  const fr = lang === 'fr';
  const siteEntries = layout.sites.map(s => ({
    key: 'relay/' + s.id, label: s.label + ' · ' + (fr ? s.fr : s.en), point: s
  }));
  const gate = layout.gate;
  if (gate.opened) siteEntries.push({
    key: 'gate', label: fr ? 'Raccourci ouvert' : 'Open shortcut', point: gate
  });
  const targets = [
    ...services.map(s => ({ key: 'service/' + s.id, label: s.label, point: s })),
    ...district.portals.map(p => ({ key: 'portal/' + p.id, label: p.label, point: p })),
    ...siteEntries,
    ...(layout.promenades || []).map(p => ({
      key: 'walk/' + p.id, label: (p.seen ? '✓ ' : '') + 'P' + p.number + ' · ' + (fr ? p.fr : p.en), point: p
    })),
    ...atlas.views.map(v => ({ key: 'vista/' + v.id, label: v.number + ' · ' + v.title, point: v }))
  ];
  if (layout.flow) {
    const points = flowRun?.reverse ? [...layout.flow.points].reverse() : layout.flow.points;
    points.forEach((point, i) => targets.push({
      key: 'flow/' + i, label: (fr ? 'Anneau ' : 'Ring ') + (i + 1), point
    }));
  }
  return targets;
}

// Use walkable corners and the same terminal approach as live movement.
// A failed search never draws a line through a building.
export function localMapRoute(from, to, district, obstacles) {
  const points = planMosaicPath(from, to, district, obstacles);
  if (!points.length) return null;
  let length = 0, last = from;
  for (const point of points) {
    length += Math.hypot(point.x - last.x, point.y - last.y);
    last = point;
  }
  return {
    path: [from, ...points].map(p => p.x + ',' + p.y).join(' '),
    length: Math.round(length)
  };
}
