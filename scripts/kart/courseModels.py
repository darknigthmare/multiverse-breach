"""Download and inspect complete GLBs from the offline school, including its material maps."""
import argparse
import io
import json
from pathlib import Path
from shutil import which
import struct
import subprocess
from zipfile import ZipFile, ZIP_DEFLATED

from PIL import Image
from playwright.sync_api import sync_playwright,expect

root=Path(__file__).resolve().parents[2]
parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('--guide',type=Path,default=root/'docs/bible/pilotage.html')
parser.add_argument('--archive',type=Path,help='Save all 76 original models, including any embedded maps')
parser.add_argument('--all',action='store_true',help='Also inspect every guest download')
args=parser.parse_args()
catalogue=json.loads(subprocess.check_output(['node','--input-type=module','-e',"""
import {originalHorizons} from './src/game/originalHorizons.js';
import {getKartUniverseTracks} from './src/game/kart/kartTracks.js';
import {courseProps,propEnglish} from './scripts/bibleCite/courseProps.js';
console.log(JSON.stringify(Object.values(getKartUniverseTracks()).map(t=>({
  world:t.universe,id:t.id,original:originalHorizons[t.universe]?.key,
  names:courseProps(t).map(l=>[l.label,propEnglish(t,l)])
}))));
"""],cwd=root))

def inspect(data,course,prop):
    header=struct.unpack_from('<4sIII4s',data)
    assert header[:3]==(b'glTF',2,len(data)) and header[4]==b'JSON'
    stop=20+header[3]
    model=json.loads(data[20:stop])
    raw=data[stop+8:]
    assert struct.unpack_from('<I4s',data,stop)==(len(raw),b'BIN\x00')
    assert model['buffers']==[{'byteLength':len(raw)}]
    meta=model['nodes'][0]['extras']
    assert meta['world']==course['world'] and meta['course']==course['id']
    assert [meta['label'],meta['labelEn']]==course['names'][prop]
    primitives=model['meshes'][0]['primitives']
    assert sum(model['accessors'][o['attributes']['POSITION']]['count'] for o in primitives)==3*meta['triangles']
    maps={}
    for image in model.get('images',[]):
        view=model['bufferViews'][image['bufferView']]
        k=view['byteOffset']
        assert 'uri' not in image and k%4==0
        with Image.open(io.BytesIO(raw[k:k+view['byteLength']])) as png:
            assert png.format=='PNG' and png.size==(1024,512)
            maps[image['name']]=png.convert('RGBA').tobytes()
    assert sorted(maps)==(['albedo','emission','normal','occlusion'] if len(primitives)==2 else [])
    return meta,maps

def fetch(page,button):
    with page.expect_download() as grab:
        page.locator(button).click()
    data=grab.value.path().read_bytes()
    filename=grab.value.suggested_filename
    grab.value.delete()
    return filename,data

with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=which('chromium'))
    p=browser.new_page(viewport={'width':1280,'height':920},reduced_motion='reduce')
    errors=[]
    p.on('pageerror',lambda error:errors.append(str(error)))
    p.route('**/*',lambda r:r.fulfill(path=args.guide.resolve(),content_type='text/html'))
    p.goto('http://127.0.0.1/pilotage.html?view=2d#architecture')
    archive=ZipFile(args.archive,'x',ZIP_DEFLATED,compresslevel=2) if args.archive else None
    entries=[]
    tested=0
    textured=0
    courses=0
    for course in catalogue:
        key=course.get('original')
        if not (key or args.all):
            continue
        p.locator('#school-course').select_option(value=course['id'])
        expect(p.locator('.course-workshop')).to_have_attribute('aria-label',course['world'])
        expect(p.locator('#prop-choice option')).to_have_count(len(course['names']))
        layers={}
        for i in range(len(course['names'])):
            p.locator('#prop-choice').select_option(str(i))
            filename,data=fetch(p,'#prop-model')
            assert filename.endswith('.glb')
            meta,maps=inspect(data,course,i)
            tested+=1
            if maps:
                if not layers:
                    for m in maps:
                        p.locator('[data-frontage='+m+']').click()
                        _,plane=fetch(p,'#facade-save')
                        with Image.open(io.BytesIO(plane)) as png:
                            layers[m]=png.convert('RGBA').tobytes()
                assert layers==maps,(filename,meta['label'])
                textured+=1
            if key:
                path=key+'/'+filename
                entries.append(dict(meta,path=path,textured=bool(maps)))
                if archive:
                    archive.writestr(path,data)
        assert not errors,errors[:1]
        courses+=1
        if key or courses%25==0:
            print(courses,course['world'],tested,'models,',textured,'textured',flush=True)
    assert courses==(525 if args.all else 24) and tested==(1588 if args.all else 76)
    assert len(entries)==len(set(o['path'] for o in entries))==76
    if archive:
        archive.writestr('index.json',json.dumps(entries,ensure_ascii=False,indent=2))
        archive.writestr('LIRE.txt',"""Multiverse Breach · Les repères du Nexus
76 fichiers glTF 2.0 autonomes au format binaire GLB. Importe chaque objet directement
dans ton éditeur. L’axe Y est vertical, le pied tombe sur le plan Y = 0.
Les couleurs des pièces sont enregistrées sur leurs sommets. Les façades présentes
embarquent leur albédo, leurs normales, leur occlusion et leur émission.
Les lumières du circuit, les ombres, le vent et le brouillard restent dans le jeu.

La dimension la plus longue de l’emplacement vaut 2 m. Le décor peut en occuper une partie.
Les données du nœud, reprises dans index.json, indiquent le site d’origine et la pose.
Pour restituer les unités du circuit, divise les positions par metresPerUnit, tourne
autour de Y de rotation radians, puis translate de (x, 0, z) avant de poser sur le relief.
Dans pilotage.html, ouvre Architecture du circuit pour exporter les autres quartiers.
""")
        archive.close()
        with ZipFile(args.archive) as z:
            assert len(z.namelist())==78 and z.testzip() is None
    print(courses,'circuits,',tested,'downloaded GLBs,',textured,'embedded sets matched the four PNGs')
    browser.close()
