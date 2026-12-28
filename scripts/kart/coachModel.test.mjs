import test from 'node:test';
import assert from 'node:assert/strict';
import { KART_ROSTER } from '../../src/game/kart/kartRoster.js';
import { coachPlan } from '../../src/game/kart/kartCoachPlans.js';
import { buildCoachMesh } from '../../src/game/kart/kartCoachwork.js';
import { coachModel } from '../bibleCite/coachModel.js';

function parse(bytes) {
  const view = new DataView(bytes.buffer);
  const u = off => view.getUint32(off,true);
  assert.equal(u(0),0x46546c67);
  assert.equal(u(4),2);
  assert.equal(u(8),bytes.length);
  assert.equal(u(16),0x4e4f534a);
  const end = 20+u(12);
  const object = JSON.parse(new TextDecoder().decode(bytes.subarray(20,end)));
  assert.equal(u(end+4),0x004e4942);
  assert.equal(end+8+u(end),bytes.length);
  assert.equal(object.buffers[0].byteLength,u(end));
  for (const b of object.bufferViews) {
    assert.equal(b.byteOffset%4,0);
    assert.ok(b.byteOffset+b.byteLength <= u(end));
  }
  function read(index) {
    const a = object.accessors[index];
    const b = object.bufferViews[a.bufferView];
    const width = {VEC3:3,VEC4:4,SCALAR:1}[a.type], stride = b.byteStride || width*4;
    assert.equal(a.componentType,5126);
    assert.ok((a.byteOffset || 0) + (a.count-1)*stride + width*4 <= b.byteLength);
    const pos = end+8+b.byteOffset+(a.byteOffset || 0);
    return (n,i) => view.getFloat32(pos+n*stride+i*4,true);
  }
  return { object,read };
}

test('the editable GLBs preserve triangles, material variants, pivot space, metre scale and one full wheel turn', t => {
  let total = 0, wheels = 0, bodies = 0, bytes = 0, copies = 0;
  const variants = 'KHR_materials_variants';
  for (const spec of KART_ROSTER.filter(coachPlan)) {
    const mesh = buildCoachMesh(spec), signal = [0,-1,1][total%3];
    const raw = coachModel(spec,mesh,signal), {object:g,read} = parse(raw);
    assert.equal(g.extras.heroId,spec.heroId);
    assert.deepEqual(g.nodes.find(n=>n.name==='pilotSeat').translation, mesh.driverAnchor);
    assert.equal(g.extensions[variants].variants.length,3);
    const parents = new Map(), visited = new Set([0]);
    for (const node of g.nodes) for (const child of node.children || []) {
      assert.ok(g.nodes[child] && !visited.has(child));
      parents.set(child,node);
      visited.add(child);
    }
    assert.equal(visited.size,g.nodes.length);
    let lens = 0, triangles = 0;
    for (const [index,node] of g.nodes.entries()) {
      if (node.mesh === undefined) continue;
      const part = mesh.parts.find(p=>p.id === node.name);
      const pivot = parents.get(index).translation || [0,0,0];
      if (part.kind==='wheel') {
        wheels++;
        assert.deepEqual(pivot,part.pivot);
        assert.equal(parents.get(index).extras.steering,part.steering);
        assert.ok(g.animations[0].channels.some(c=>c.target.node===index&&c.target.path==='rotation'));
      }
      const lo = [Infinity,Infinity,Infinity], hi = [-Infinity,-Infinity,-Infinity];
      let vertices = 0;
      const primitives = g.meshes[node.mesh].primitives;
      const mixed = primitives.some(p=>p.attributes.COLOR_0==null);
      for (const p of primitives) {
        const {POSITION:pos,NORMAL:normal,COLOR_0:colors} = p.attributes;
        const counts = g.accessors[pos];
        assert.equal(counts.count%3,0);
        const point = read(pos), direction = read(normal), color = colors != null && read(colors);
        if (!color) {
          const mappings = p.extensions[variants].mappings;
          assert.equal(mappings.length,3);
          assert.equal(mappings[total%3].material,p.material);
          for (const m of mappings) assert.ok(g.materials[m.material].emissiveFactor);
          lens++;
        } else if (mixed) {
          assert.deepEqual(p.extensions[variants].mappings,[{material:p.material,variants:[0,1,2]}]);
        } else {
          assert.equal(p.extensions,undefined);
        }
        let unit = true, inside = true;
        for (let k=0; k<counts.count; k++) {
          const length = Math.hypot(direction(k,0), direction(k,1), direction(k,2));
          if (!(Math.abs(length-1)<.00001)) unit = false;
          for (let axis=0; axis<3; axis++) {
            const x = point(k,axis), y = x+pivot[axis];
            lo[axis] = Math.min(lo[axis],y);
            hi[axis] = Math.max(hi[axis],y);
            if (!(x>=counts.min[axis] && x<=counts.max[axis])) inside = false;
            if (color && !(color(k,axis)>=0 && color(k,axis)<=1)) inside = false;
          }
        }
        assert.ok(inside && unit);
        vertices += counts.count;
        triangles += counts.count / 3;
      }
      assert.equal(vertices,part.count);
      for (let j=0; j<3; j++) {
        let start = Infinity, end = -Infinity;
        for (let n=part.start; n<part.start+part.count; n++) {
          start = Math.min(start,mesh.positions[n*3+j]);
          end = Math.max(end,mesh.positions[n*3+j]);
        }
        assert.ok(Math.abs(start-lo[j])<.000001 && Math.abs(end-hi[j])<.000001);
      }
    }
    assert.ok(lens>=2);
    assert.equal(triangles,mesh.positions.length/9);
    const tyre = mesh.parts.find(p=>p.kind==='wheel');
    if (tyre) {
      const clip = g.animations[0], axis = clip.samplers[0];
      const time = read(axis.input), rotation = read(axis.output);
      assert.equal(clip.channels.length,4);
      assert.ok(Math.abs(time(8,0)-tyre.radius*2*Math.PI)<1e-6);
      for (let j=0; j<=8; j++) {
        if (j>0) assert.ok(time(j,0)>time(j-1,0));
        assert.ok(Math.abs(rotation(j,0) - Math.sin(-j*Math.PI/8)) < 1e-6);
        assert.ok(Math.abs(rotation(j,3) - Math.cos(-j*Math.PI/8)) < 1e-6);
      }
    } else assert.equal(g.animations,undefined);
    bytes += raw.length;
    bodies += g.meshes.length;
    copies += triangles;
    total++;
  }
  assert.equal(wheels,320);
  assert.equal(total,81);
  t.diagnostic(JSON.stringify({total,wheels,bodies,triangles:copies,bytes}));
});
