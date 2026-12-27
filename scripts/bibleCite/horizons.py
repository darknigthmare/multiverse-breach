"""Render the 24 skies, isolated landmarks and their real street framing."""
from base64 import b64decode
from pathlib import Path
from shutil import which
from zipfile import ZipFile,ZIP_DEFLATED
import json
import subprocess
import argparse
from playwright.sync_api import sync_playwright

parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('--shots',type=Path)
parser.add_argument('--archive',type=Path)
parser.add_argument('--first',type=int,default=0)
parser.add_argument('--last',type=int,default=24)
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
    catalogue=p.evaluate('views.catalogue')
    assert len(catalogue)==24
    seen=set()
    out=ZipFile(args.archive,'x',compression=ZIP_DEFLATED,compresslevel=2) if args.archive else None
    if out:
        out.writestr('horizons.json',json.dumps(catalogue,indent=2,ensure_ascii=False))
        out.writestr('LIRE.txt',"""Multiverse Breach · Aux belvédères des 24 mondes
Les cinq plans se superposent dans l’ordre de leur numéro. Le fichier 00 contient l’horizon complet.
Chaque image de 1 728 × 576 pixels correspond à une vue sans premier plan ni personnages.
Le fichier horizons.json associe chaque dossier au monde, au titre de l’œuvre et à ses points de repère.
Les coordonnées sont exprimées dans le repère logique de 864 × 288 pixels, au double pour cet export.
""")
    for item in catalogue[args.first:args.last]:
        key=item['key']
        result=p.evaluate('([world,hd])=>views.inspect(world,hd)',[item['world'],bool(out)])
        assert result['hash'] not in seen,key
        seen.add(result['hash'])
        if args.shots:
            for name in ['sheet','street']:
                (args.shots/f'{key}-{name}.png').write_bytes(b64decode(result[name]))
        if out:
            for image,data in result['assets'].items():
                out.writestr(key+'/'+image+'.png',b64decode(data))
        print(key,result['box'],result['ink'],flush=True)
    if args.shots:
        for i in range(args.first,args.last,6):
            (args.shots/f'tableau-{i:02}.png').write_bytes(b64decode(p.evaluate('i=>views.contact(i)',i)))
    if out:
        out.close()
        with ZipFile(args.archive) as z:
            assert z.testzip() is None
    browser.close()
