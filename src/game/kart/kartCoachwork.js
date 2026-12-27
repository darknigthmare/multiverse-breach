import { kartColor, buildKartMesh } from './kartModel.js';
import { addBox, addQuad, meshBuilder } from './kartMeshPrimitives.js';
import { coachPlan } from './kartCoachPlans.js';
import { coachParts } from './kartCoachParts.js';

// Sockets measured from the unmodified model, in metres. Z is the rear lip,
// ±X the two lenses, Y their centres. The last column is the seat height.
// The mount lies above or behind the swept volume of the road wheels.
const sockets = {
  suture:       [1.32, .51, .625, .86],
  'suture-disc':[1.15, .55, .572, .92],
  tank:         [1.34, .55, .734, 1.02],
  clockwork:    [1.335, .48, .638, .9],
  buggy:        [1.33, .495, .602, .88],
  jeep:         [1.35, .50, .64, .89],
  apc:          [1.354, .53, .721, 1.01],
  crystal:      [1.386, .475, .645, .89],
  truck:        [1.30, .58, .77, 1.03],
  'lab-pod':    [1.356, .49, .686, .91],
  reliquary:    [1.23, .50, .817, 1.115],
  submarine:    [1.42, .61, .653, 1.02],
  nature:       [1.30, .49, .584, .938],
  lightcycle:   [1.44, .54, .831, .975],
  'muscle-car': [1.45, .57, .68, .935],
  biplane:      [1.33, .444, .707, 1.045],
  train:        [1.394, .389, .776, .974],
  saucer:       [1.225, .478, .656, .902],
  starfighter:  [1.358, .432, .649, .95],
  ship:         [1.34, .496, .792, 1.004],
  beast:        [1.341, .507, .698, .937],
  carriage:     [1.18, .51, .828, 1.114],
  mech:         [1.15, .423, .667, .93],
  hoverboard:   [1.51, .448, .522, .916],
  wagon:        [1.19, .517, .785, 1.052],
  dragon:       [1.34, .494, .705, .958],
  book:         [1.37, .487, .539, .936],
  cauldron:     [1.06, .446, .666, 1.03],
  motorbike:    [1.304, .395, .741, .949],
  minecart:     [1.17, .546, .739, 1.09]
};

function fitCoachwork(spec, plan, mesh, mount) {
  const [z, x, y, seat] = mount;
  const body = kartColor(spec.color), enamel = kartColor(spec.accent, '#6dded5');
  const trim = kartColor(spec.detailColor, '#f4e3ba');
  const { bar, fin, lens, badge, edge, steel, cool } = coachParts(mesh, body, enamel, trim);
  const dive = plan.model === 'submarine';
  const narrow = plan.model === 'lightcycle' || plan.model === 'motorbike';
  const aero = plan.model === 'biplane';
  // The headrest supports the raised sprite on tall bodies. Its two piping
  // strips remain visible even when the driver leans towards the inside.
  addBox(mesh, 0, .66, .431, .568, seat-.325, .146, edge);
  addBox(mesh, 0, .67, .197, .526, seat-.655, .415, body);
  for (const d of [-1, 1]) {
    addBox(mesh, .261*d, .69, .438, .044, seat-.367, .164, enamel);
    // Stitched twin chevrons face the chase camera.
    for (const y of [seat+.039, seat+.169]) {
      const corners = [[0,y,.509], [d*.202,y+.082,.509],
        [d*.202,y+.139,.509], [0,y+.056,.509]];
      if (d < 0) corners.reverse();
      addQuad(mesh, ...corners, y > seat+.1 ? cool : steel);
    }
  }
  // Enclose the fixed garage steering column. The live wheel is drawn
  // with the hands of the seated sprite and follows their steering pose.
  if (plan.model !== 'suture-disc') {
    addBox(mesh, 0, .565, -.403, .477, .545, .258, edge);
    addBox(mesh, 0, 1.073, -.439, .521, .047, .209, enamel);
    addBox(mesh, 0, .871, -.541, .352, .165, .023, body);
    for (const d of [-1, 1]) {
      const x = .102*d;
      addQuad(mesh, [x-.051,.933,-.555], [x-.051,.988,-.555],
        [x+.051,.988,-.555], [x+.051,.933,-.555], cool);
      addQuad(mesh, [x-.045,.991,-.272], [x+.045,.991,-.272],
        [x+.045,1.036,-.272], [x-.045,1.036,-.272], trim);
    }
  }
  if (['clockwork', 'crystal', 'train', 'saucer'].includes(plan.model)) {
    // Bridge the low rear deck with two separate vertical supports.
    for (const d of [-1, 1]) addBox(mesh, d*.143, .365, z-.265, .076, y-.311, .169, steel);
  }
  if (narrow) addBox(mesh, 0, y-.04, z-.354, x*2, .084, .073, enamel);
  if (!dive && !narrow) {
    bar(0, y, z, x*2+.232, aero ? .128 : .262, .298, edge, body);
    bar(0, y+.038, z+.007, x*2+.131, .13, 0, enamel);
    bar(0, y+.054, z+.01, x*2+.098, .032, 0, cool);
    if (!aero) for (const d of [-1, 1]) {
      bar(d*.248, y-.065, z+.007, .111, .04, 0, steel);
    }
  } else {
    for (const d of [-1, 1]) {
      bar(x*d, y, z, .308, .222, dive ? .498 : .539, edge, body);
      // Cross braces stop before the propeller shaft and the centre tyre.
      addBox(mesh, d*(x-.12), y-.048, z-.354, .412, .101, .141, steel);
    }
  }
  for (const d of [-1, 1]) {
    fin(plan.fin, d*x, y, z+.079, d);
    lens(plan.fin, d*x, y, z+.112);
  }
  if (dive) badge(.49, 1.046, .943, plan.mark);
  else if (narrow) badge(-x, y+.251, z+.066, plan.mark);
  else badge(0, y+.004, z+(aero ? .137 : .102), plan.mark);
}

function join(a, b) {
  const out = new Float32Array(a.length + b.length);
  out.set(a);
  out.set(b, a.length);
  return out;
}

export function buildCoachMesh(spec, base = buildKartMesh(spec)) {
  const plan = coachPlan(spec);
  if (!plan) return base;
  // Rei's crossed sabres extend past the standard wagon lamps.
  const mount = plan.id === 'rei_kagetsu' ? [1.223, .412, 1.012, 1.052] : sockets[plan.model];
  const body = meshBuilder();
  fitCoachwork(spec, plan, body, mount);
  const min = [...base.bounds.min], max = [...base.bounds.max];
  for (let i = 0; i < body.positions.length; i++) {
    const n = Math.fround(body.positions[i]), axis = i % 3;
    min[axis] = Math.min(min[axis], n);
    max[axis] = Math.max(max[axis], n);
  }
  const part = { id: 'coach-' + plan.id, kind: 'body', start: base.positions.length / 3, count: body.positions.length / 3 };
  const driverAnchor = [...base.driverAnchor];
  driverAnchor[1] = mount[3];
  return { ...base, driverAnchor, bounds: { min, max }, parts: [...base.parts, part],
    positions: join(base.positions, body.positions), normals: join(base.normals, body.normals),
    colors: join(base.colors, body.colors) };
}
