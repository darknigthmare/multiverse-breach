"""Blender import smoke test for the published workshop kits.
Run in a new background instance with --factory-startup --disable-autoexec.
"""
from collections import Counter
import json
from math import isfinite
from pathlib import Path
from struct import unpack_from
from tempfile import TemporaryDirectory
from zipfile import ZipFile

import bpy

if not bpy.app.background:
    raise RuntimeError('This check resets the scene. Run in a new background process.')

root = Path(__file__).resolve().parents[2] / 'docs/bible/terrasses'
counts = {
    'phare': 1, 'allumeurs-thalassa': 1, 'atelier-thalassa': 4, 'flotte': 81, 'neris': 1,
    **{'gantelets-' + str(k): 18 for k in range(1, 10)},
    'gantelets-insignes': 24, 'neris-gestes': 1, 'neris-gantelet': 1
}


def check_model(raw, output):
    magic, version, byte_length, length, tag = unpack_from('<5I', raw)
    assert (magic, version, byte_length, tag) == (0x46546C67, 2, len(raw), 0x4E4F534A)
    doc = json.loads(raw[20:20+length])
    # Never resolve an external resource, even if an archive changes.
    assert not any('uri' in obj for obj in [*doc['buffers'], *doc.get('images', [])])
    faces = 0
    for mesh in doc['meshes']:
        for group in mesh['primitives']:
            assert group.get('mode', 4) == 4
            index = group.get('indices', group['attributes']['POSITION'])
            vertices = doc['accessors'][index]['count']
            assert vertices and vertices % 3 == 0
            faces += vertices // 3
    output.write_bytes(raw)
    bpy.ops.wm.read_factory_settings(use_empty=True)
    assert bpy.ops.import_scene.gltf(filepath=str(output)) == {'FINISHED'}
    objects = [o for o in bpy.data.objects if o.type == 'MESH']
    assert objects and all(isfinite(x) for o in objects for row in o.matrix_world for x in row)
    assert len(bpy.data.meshes) == len(doc['meshes'])
    assert sum(len(m.loop_triangles) for m in bpy.data.meshes) == faces
    assert len(bpy.data.images) >= len(doc.get('images', []))
    assert all(min(image.size) > 0 for image in bpy.data.images)
    clips = doc.get('animations', [])
    actions = [a.name for a in bpy.data.actions]
    # Blender splits a clip into actions per object or material.
    for clip in clips:
        assert any(clip['name'] in name for name in actions), (clip['name'], actions[:2])
    return Counter(files=1, triangles=faces, clips=len(clips), images=len(doc.get('images', [])))


totals = Counter()
with TemporaryDirectory() as work:
    for kit, count in counts.items():
        with ZipFile(root / (kit + '.zip')) as archive:
            assert archive.testzip() is None
            names = [name for name in archive.namelist() if name.endswith('.glb')]
            assert len(set(names)) == len(names) == count
            for name in names:
                try:
                    totals.update(check_model(archive.read(name), Path(work) / 'scene.glb'))
                except Exception:
                    print('Failed', kit, name, flush=True)
                    raise
        print(kit, dict(totals), flush=True)
print('Workshop kits', dict(totals))
