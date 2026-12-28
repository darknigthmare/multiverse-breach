import { binary } from './glb.js';
import { coachPlan } from '../../src/game/kart/kartCoachPlans.js';

const linear = v => v <= .04045 ? Math.max(v,0)/12.92 : ((Math.min(v,1)+.055)/1.055)**2.4;
const variants = 'KHR_materials_variants';

function coachPaint(gltf) {
  const materials = new Map();
  function add(name, metallicFactor, roughnessFactor, light) {
    if (materials.has(name)) return materials.get(name);
    const item = { name, pbrMetallicRoughness:{ metallicFactor, roughnessFactor } };
    if (light) {
      item.emissiveFactor = light;
      item.pbrMetallicRoughness.baseColorFactor = [...light,1];
    }
    const index = gltf.materials.push(item)-1;
    materials.set(name,index);
    return index;
  }
  function signal(brake, rgb) {
    const idle = brake ? add('Position',.24,.23,[.87,.024,.009]) : add('Liseré',.25,.25,rgb);
    const stop = brake ? add('Frein',.19,.17,[1,.134,.024]) : add('Contour rouge',.24,.25,[1,.027,.008]);
    const turbo = brake ? add('Turbo',.27,.14,[.018,.66,1]) : add('Contour bleu',.19,.20,[.23,.85,1]);
    return [idle,stop,turbo];
  }
  return (rgb, code) => {
    if (code > 1.2) return signal(code < 1.39,rgb.map(linear));
    const peak = Math.max(...rgb);
    if (peak < .145) return [add('Gomme',.03,.83)];
    if (peak > .31 && peak-Math.min(...rgb) < .185) return [add('Acier',.73,.305)];
    return [add('Émail',.13,.45)];
  };
}

// A steering pivot is the parent of an axle. Rotating that pivot about Y
// preserves the rolling clip on the child's local X. Hidden rollers keep
// their actual radius, and the disc has no wheels.
function spin(gltf, writer, nodes, radius) {
  if (!nodes.length) return;
  const seconds = Math.fround(2*Math.PI*radius);
  const bytes = new Uint8Array(9*20), data = new DataView(bytes.buffer);
  for (let i=0; i<=8; i++) {
    data.setFloat32(i*4, i/8*seconds,true);
    const theta = -i*Math.PI/8;
    data.setFloat32(36+i*16, Math.sin(theta),true);
    data.setFloat32(48+i*16, Math.cos(theta),true);
  }
  const input = gltf.accessors.push({bufferView:writer.view(bytes.subarray(0,36)),componentType:5126,
    count:9,type:'SCALAR',min:[0],max:[seconds]})-1;
  const output = gltf.accessors.push({bufferView:writer.view(bytes.subarray(36)),componentType:5126,
    count:9,type:'VEC4'})-1;
  gltf.animations = [{
    name:'Roulement à 1 m/s',
    samplers:[{input,output,interpolation:'LINEAR'}],
    channels:nodes.map(node=>({sampler:0,target:{node,path:'rotation'}}))
  }];
}

function triangles(gltf, writer, mesh, group, center, signal) {
  const min = [Infinity,Infinity,Infinity], max = [-Infinity,-Infinity,-Infinity];
  const count = group.faces.length*3, lights = group.materials.length > 1;
  const stride = lights ? 24 : 36;
  const bytes = new Uint8Array(count*stride), view = new DataView(bytes.buffer);
  let at = 0;
  for (const first of group.faces) for (let i=first; i<first+3; i++) {
    for (let axis=0; axis<3; axis++) {
      const value = Math.fround(mesh.positions[3*i+axis] - center[axis]);
      min[axis] = Math.min(value,min[axis]);
      max[axis] = Math.max(value,max[axis]);
      view.setFloat32(at,value,true); at+=4;
    }
    for (let j=0; j<3; j++) { view.setFloat32(at,mesh.normals[i*3+j],true); at+=4; }
    if (!lights) for (let j=0; j<3; j++) { view.setFloat32(at,linear(mesh.colors[i*4+j]),true); at+=4; }
  }
  const bufferView = writer.view(bytes,{target:34962,byteStride:stride});
  const field = (byteOffset,extra) => gltf.accessors.push({
    bufferView,byteOffset,componentType:5126,count,type:'VEC3',...extra
  })-1;
  const attributes = {POSITION:field(0,{min,max}), NORMAL:field(12)};
  const primitive = {attributes,material:group.materials[lights ? signal : 0]};
  if (lights) primitive.extensions = { [variants]: {
    mappings:group.materials.map((material,index)=>({material,variants:[index]}))
  }};
  else attributes.COLOR_0 = field(24);
  return primitive;
}

export function coachModel(spec, mesh, signal = 0) {
  const plan = coachPlan(spec);
  if (!plan || plan.id !== mesh.heroId || !mesh.parts.some(p=>p.id === 'coach-'+plan.id)) {
    throw Error('Mismatched kart and coachwork');
  }
  const lamp = signal < 0 ? 1 : signal > 0 ? 2 : 0;
  const root = { name:spec.kartName.fr, children:[] };
  const gltf = {
    asset:{version:'2.0', generator:'Multiverse Breach · Carrosseries'},
    scene:0, scenes:[{nodes:[0]}], nodes:[root], meshes:[], materials:[], accessors:[], bufferViews:[],
    extensionsUsed:[variants],
    extensions:{ [variants]: {variants:[{name:'Position'},{name:'Frein'},{name:'Turbo'}]} },
    extras:{id:spec.id, heroId:spec.heroId, universe:spec.universe, model:plan.model,
      mark:plan.mark, label:{fr:plan.fr,en:plan.en}, units:'m', up:'+Y', forward:'-Z',
      signal, driverAnchor:mesh.driverAnchor, colors:[spec.color,spec.accent,spec.detailColor]}
  };
  const writer = binary(gltf), coat = coachPaint(gltf), wheels = [];
  const child = node => { root.children.push(gltf.nodes.push(node)-1); };
  let radius;
  for (const part of mesh.parts) {
    if (!part.count) continue;
    const rolling = part.kind === 'wheel', center = rolling ? part.pivot : [0,0,0];
    const groups = new Map();
    for (let i=part.start; i<part.start+part.count; i+=3) {
      const col = i*4;
      const rgb = Array.from(mesh.colors.subarray(col,col+3));
      const materials = coat(rgb,mesh.colors[col+3]), key = materials.join('-');
      if (!groups.has(key)) groups.set(key,{materials,faces:[]});
      groups.get(key).faces.push(i);
    }
    const primitives = [...groups.values()].map(g=>triangles(gltf,writer,mesh,g,center,lamp));
    // Blender 4.3 reads the variant flag once per mesh. Declare the same
    // material for all three settings on the unlit faces of a mixed part.
    if (primitives.some(p=>p.extensions?.[variants])) {
      for (const p of primitives) {
        if (p.extensions?.[variants]) continue;
        p.extensions = { [variants]: {mappings:[{material:p.material,variants:[0,1,2]}]} };
      }
    }
    const index = gltf.meshes.push({name:part.id,primitives})-1;
    const node = {name:part.id,mesh:index,extras:{kind:part.kind}};
    if (!rolling) { child(node); continue; }
    if (radius && part.radius !== radius) throw Error('Mixed wheel radii');
    radius = part.radius;
    const axle = gltf.nodes.push(node)-1;
    wheels.push(axle);
    child({name:'pivot-'+part.id,translation:center,children:[axle],
      extras:{radius,steering:part.steering,rollAxis:'X'}});
  }
  child({name:'pilotSeat',translation:mesh.driverAnchor,extras:{sprite:true}});
  spin(gltf,writer,wheels,radius);
  return writer.finish();
}
