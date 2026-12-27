"""Verify the other 501 modular skylines and optionally export the painted views."""
from base64 import b64decode
import argparse
from contextlib import nullcontext
import json
from pathlib import Path
from shutil import which
import subprocess
from zipfile import ZipFile,ZIP_DEFLATED
from playwright.sync_api import sync_playwright

parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('--shots',type=Path)
parser.add_argument('--archive',type=Path)
parser.add_argument('--preview',action='store_true',help='Only render examples by biome')
args=parser.parse_args()
root=Path(__file__).resolve().parents[2]
bundle=subprocess.check_output(['node','--input-type=module','-e',"""
import {rolldown} from 'rolldown';
const b=await rolldown({input:'scripts/bibleCite/checkHorizons.mjs'});
const {output}=await b.generate({format:'iife',name:'views'});
process.stdout.write(output[0].code);
await b.close();
"""],text=True,cwd=root)
if args.shots:
    args.shots.mkdir(parents=True,exist_ok=True)
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=which('chromium'))
    p=browser.new_page(offline=True)
    p.add_script_tag(content=bundle)
    data=p.evaluate('views.houses')
    assert len(data)==501
    biomes=list(dict.fromkeys(item['biome'] for item in data))
    assert len(biomes)==24
    if args.shots:
        for i in range(0,len(biomes),6):
            jpg=p.evaluate("""names=>views.contact(0,names.map(b=>views.houses.find(item=>item.biome===b)))""",biomes[i:i+6])
            (args.shots/f'toits-{i:02}.png').write_bytes(b64decode(jpg))
    if args.preview:
        browser.close()
        raise SystemExit(0)
    seen=set()
    with (ZipFile(args.archive,'x',compression=ZIP_DEFLATED,compresslevel=2) if args.archive else nullcontext()) as out:
        if out:
            out.writestr('LIRE.txt',"""Multiverse Breach · Les trois maisons
501 vues composées à partir des façades et des parcours locaux. Les 24 peintures des mondes originaux forment une collection séparée.
Chaque PNG mesure 864 × 288 pixels. Les coordonnées des trois observations partent du coin supérieur gauche.
Pour obtenir les cinq plans indépendants en double définition, ouvrez belvederes.html dans la Bible, cherchez le quartier et choisissez le calque sous le carnet.
""")
            out.writestr('index.json',json.dumps(data,ensure_ascii=False,indent=2))
        for i,item in enumerate(data):
            try:
                result=p.evaluate('world=>views.inspect(world,false,false)',item['world'])
            except Exception:
                print('Failed',i,item['world'],flush=True)
                raise
            assert result['hash'] not in seen,item['world']
            seen.add(result['hash'])
            if out:
                out.writestr('vues/'+item['key']+'.png',b64decode(result['sheet']))
            if not i%50:
                print(i,item['world'],result['box'],result['ink'],flush=True)
    browser.close()
    if args.archive:
        with ZipFile(args.archive) as z:
            assert len(z.namelist())==503
            assert z.testzip() is None
    print(len(seen),'unique elevations in',len(biomes),'biomes. Targets and layers OK.')
