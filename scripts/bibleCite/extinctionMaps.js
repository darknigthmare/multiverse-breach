// Port only local additions. The common geometry stays in the production FPS
// module. New runs always start with closed doors and a fresh relay state.
export function unpackExtinctionMap(base, site, atlas) {
  const index = atlas.modes.indexOf(base.id);
  if (index < 0 || base.layout) throw Error('A resonance requires a standard arena');
  const extra = site.boxes.map(({ levels, ...box }) => levels ? { ...box, y: levels[index] } : box);
  const arena = { ...base, layout: 'resonance', name: site.name, universe: site.universe, localMode: site.localMode, accent: site.accent,
    circles: site.circles.map(c => ({ ...c, ...atlas.effects[c.effect] })), obstacles: [...base.obstacles, ...extra] };
  if (site.link) arena.link = { ...site.link, wall: extra.find(b => b.shutter === 'link') };
  if (site.district) arena.district = site.district;
  return arena;
}
