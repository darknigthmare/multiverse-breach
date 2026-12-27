import { addQuad, addTriangle } from './kartMeshPrimitives.js';

// Small castings are made on the XY plane. The front cap faces the chase
// camera (+Z), the wall is a separate metal. All outlines below are convex.
export function coachParts(mesh, body, enamel, trim) {
  const edge = [.055, .097, .155, 1], steel = [.32, .42, .51, 1];
  const hot = [1, .162, .062, 1.33], cool = [...enamel.slice(0, 3), 1.45];
  function plate(shape, z, depth, face, side = edge) {
    const top = shape.map(([x, y]) => [x, y, z]);
    const back = shape.map(([x, y]) => [x, y, z - depth]);
    const [a, b, c] = top;
    if ((b[0] - a[0]) * (c[1] - a[1]) < (b[1] - a[1]) * (c[0] - a[0])) {
      top.reverse();
      back.reverse();
    }
    for (let i = 1; i < shape.length - 1; i++) {
      addTriangle(mesh, top[0], top[i], top[i + 1], face);
      if (depth) addTriangle(mesh, back[0], back[i + 1], back[i], side);
    }
    if (depth) for (let i = 0; i < shape.length; i++) {
      const j = (i + 1) % shape.length;
      addQuad(mesh, back[i], back[j], top[j], top[i], side);
    }
  }
  function bar(x, y, z, w, h, depth, face, side) {
    const r = Math.min(w * .24, h * .33);
    const l = x - w / 2, t = y - h / 2, u = x + w / 2, b = y + h / 2;
    plate([[l, t+r], [l+r, t], [u-r, t], [u, t+r], [u, b-r], [u-r, b], [l+r, b], [l, b-r]], z, depth, face, side);
  }
  function round(x, y, z, r, face, n = 10) {
    plate(Array.from({ length: n }, (_, j) => {
      const a = j * Math.PI * 2 / n;
      return [x + r * Math.cos(a), y + r * Math.sin(a)];
    }), z, 0, face);
  }
  // Each pair grows outwards from a light socket. Keep metal on its side
  // faces so that turning on the brake never paints the sides red.
  function fin(kind, x, y, z, d) {
    const local = (shape, color, forward = 0, thick = .118) =>
      plate(shape.map(([u, v]) => [x + d*u, y + v]), z + forward, thick, color, body);
    switch (kind) {
      case 'arrow':
        for (const sign of [-1, 1]) {
          local([[-.16, .025*sign], [.21, .22*sign], [.34, .20*sign], [.08, -.04*sign]], enamel);
          local([[-.02, .014*sign], [.205, .161*sign], [.17, .086*sign]], cool, .004, 0);
        }
        break;
      case 'fold':
        local([[-.17,-.05], [.12,.21], [.32,.30], [.22,-.035], [.05,-.135]], trim);
        local([[-.12,-.05], [.08,.015], [.32,.30], [.12,.20]], enamel,.005,0);
        local([[.08,.015], [.32,.30], [.20,-.033]], edge,.005,0);
        break;
      case 'blade':
        local([[-.14,-.12], [.063,.2], [.284,.407], [.16,-.077]], enamel);
        local([[-.096,-.095], [.06,.14], [.284,.407], [.1,-.068]], body,.005,0);
        local([[.013,.028], [.236,.347], [.098,.064]], cool,.01,0);
        break;
      case 'fan':
        for (let j = 0; j < 3; j++) {
          const a = .19 + .56*j, u = Math.cos(a), v = Math.sin(a);
          const leaf = (p, t) => [u*p - v*t, v*p + u*t];
          local([leaf(-.02, 0), leaf(.26, .083), leaf(.38, 0), leaf(.26, -.083)], j === 1 ? trim : enamel, j*.004);
          local([leaf(.06, 0), leaf(.26, .04), leaf(.34, 0)], edge, j*.004+.002, 0);
        }
        break;
      case 'reed':
        local([[-.14,-.08], [-.12,.31], [0,.445], [.12,.31], [.14,-.08]], enamel);
        local([[-.074,-.07], [0,.406], [.074,-.07]], edge,.005,0);
        local([[-.038,.1], [0,.35], [.038,.1]], cool,.009,0);
        break;
      case 'step':
        for (let j = 0; j < 3; j++) {
          const h = .07 + j * .065;
          local([[-.16,h], [.26-.05*j,h], [.205-.05*j,h+.06], [-.162,h+.06]], j === 1 ? enamel : steel, -j*.036);
        }
        break;
      case 'sword':
        local([[-.10,-.18], [.18,.28], [.34,.36], [.29,.196], [-.04,-.2]], trim);
        local([[-.08,-.16], [.34,.36], [.29,.196], [-.04,-.18]], steel,.003,0);
        local([[-.16,.124], [.135,-.099], [.08,-.14], [-.21,.087]], enamel,.007,.08);
        break;
      case 'valve':
      case 'radial':
        bar(x, y+.034, z-.025, .396, .264, .198, steel, body);
        for (let j = 0; j < 8; j++) {
          const a = j * Math.PI / 4;
          const gear = (r, t) => [r * Math.cos(a+t), r * Math.sin(a+t)];
          local([gear(.112,-.23), gear(.234,-.14), gear(.234,.14), gear(.112,.23)], kind === 'valve' ? enamel : trim, .008, .048);
        }
        break;
      case 'turbine':
        bar(x, y, z-.062, .36, .34, .174, edge, steel);
        for (let j = 0; j < 6; j++) {
          const a = j * Math.PI / 3;
          const finPoint = (r, t) => [r * Math.cos(a+t), r * Math.sin(a+t)];
          local([finPoint(.074,-.18), finPoint(.198,.19), finPoint(.214,.72), finPoint(.148,.52)], enamel,.006,.094);
        }
        break;
      case 'chain':
        for (let j = 0; j < 3; j++) {
          const u = x+d*(.015+.084*j), v = y+.05+.076*j;
          bar(u, v, z+j*.004, .173, .158, .118, j%2 ? steel : enamel);
          round(u, v, z+j*.004+.002, .049, edge, 6);
        }
        break;
    }
  }
  function lens(kind, x, y, z) {
    if (['arrow','step','fold','chain','sword'].includes(kind)) {
      bar(x, y, z, .382, .179, .13, edge, steel);
      bar(x, y-.014, z+.004, .298, .087, 0, hot);
      bar(x, y+.049, z+.004, .238, .021, 0, cool);
    } else {
      bar(x, y, z, .28, .268, .138, edge, enamel);
      round(x, y, z+.004, .123, steel);
      round(x, y, z+.008, .103, hot);
      round(x, y, z+.012, .051, edge, 8);
      round(x, y, z+.016, .034, cool, 8);
    }
  }
  function badge(x, y, z, mark) {
    bar(x, y, z, .365, .345, .118, enamel, steel);
    bar(x, y, z+.003, .307, .285, 0, edge);
    mark.forEach((bits, row) => {
      for (let col = 0; col < 5; col++) {
        if (!(bits & (16 >> col))) continue;
        const u = x + (col - 2) * .046, v = y + (2-row) * .046, r = .022, h = z+.006;
        addQuad(mesh, [u-r,v-r,h], [u+r,v-r,h], [u+r,v+r,h], [u-r,v+r,h], trim);
      }
    });
  }
  return { bar, fin, lens, badge, edge, steel, cool };
}
