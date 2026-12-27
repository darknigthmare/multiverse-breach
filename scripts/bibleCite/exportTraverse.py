"""Verify the messenger streets using the production renderer, and optionally export each layer."""
import argparse
from base64 import b64decode
import hashlib
from io import BytesIO
import json
from pathlib import Path
from shutil import which
import subprocess
from zipfile import ZipFile,ZIP_DEFLATED

from PIL import Image
from playwright.sync_api import sync_playwright

root=Path(__file__).resolve().parents[2]
parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('--archive',type=Path)
parser.add_argument('--limit',type=int)
parser.add_argument('--out',type=Path)
parser.add_argument('--png',action='store_true',help='Lossless layers instead of transparent WebP')
args=parser.parse_args()
if args.out:args.out.mkdir(parents=True,exist_ok=True)
bundle=subprocess.check_output(['node','--input-type=module','-e',"""
import {rolldown} from 'rolldown';
const b=await rolldown({input:'scripts/bibleCite/traverseLayers.mjs'});
const {output}=await b.generate({format:'iife',name:'local'});
process.stdout.write(output[0].code);
await b.close();
"""],text=True,cwd=root)
expected=dict(backdrop=(1620,540),fronts=(3888,540),walkway=(3888,540),car=(166,154))
for key in ('fronts','walkway','car'):expected['west-'+key]=expected[key]
worlds={}
seen=set()
totals=dict.fromkeys(expected,0)
ext='png' if args.png else 'webp'
errors=[]
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=which('chromium'))
    p=b.new_page(offline=True)
    p.on('pageerror',lambda e: errors.append(str(e)))
    p.add_script_tag(content=bundle)
    archive=ZipFile(args.archive,'x',ZIP_DEFLATED,compresslevel=2) if args.archive else None
    try:
        roster=p.evaluate('local.worlds')[:args.limit]
        for j,world in enumerate(roster,1):
            item=p.evaluate("""([world,ext])=>{
              const {data,art}=window.street=local.design(world);
              const back=local.design(world,1,true);
              const pages={};
              for(const [name,img] of Object.entries({backdrop:art.backdrop,fronts:art.fronts,
                walkway:art.walkway,car:art.car,'west-fronts':back.art.fronts,
                'west-walkway':back.art.walkway,'west-car':back.art.car})){
                const src=img.toDataURL('image/'+ext,.90);
                if(!src.startsWith('data:image/'+ext+';'))throw Error('Missing canvas encoder '+ext);
                pages[name]=src.split(',')[1];
              }
              const {street,startX,exitX,blocks,run,briefs}=back.data;
              return {data:{...data,returnTrip:{street,startX,exitX,blocks,run,briefs,west:true}},pages};
            }""",[world,ext])
            info=item['data']
            assert info['world']==world and len(info['run']['stops'])==3,world
            back=info['returnTrip']
            assert all(len(p['briefs'])==9 and all(len(b)==2 for b in p['briefs']) for p in (info,back))
            assert len(back['run']['stops'])==3 and back['exitX']==info['startX'],world
            assert len({b['i'] for plan in [back,info] for b in plan['blocks'] if b['bit']})==6,world
            for key in ('fronts','walkway','car'):assert item['pages'][key]!=item['pages']['west-'+key],world
            prefix=f"{j:03}-{info['id'][9:]}/"
            worlds[world]=prefix
            for key,source in item['pages'].items():
                image=b64decode(source)
                with Image.open(BytesIO(image)) as img:
                    assert img.size==expected[key] and img.format.lower()==ext,(world,key)
                    if key!='backdrop':assert img.getchannel('A').getextrema()==(0,255),(world,key)
                    if key.endswith('fronts'):
                        digest=hashlib.sha256(image).hexdigest()
                        assert digest not in seen,world
                        seen.add(digest)
                        for i in range(9):
                            assert img.crop((432*i,0,432*(i+1),540)).getbbox(),(world,i)
                totals[key]+=len(image)
                if archive:archive.writestr(prefix+key+'.'+ext,image)
            if args.out and (j<6 or j%25==0):
                for i in range(3):
                    frame=p.evaluate("n=>window.street.render(n).toDataURL().split(',')[1]",i)
                    (args.out/f'passage-{j:03}-{i}.png').write_bytes(b64decode(frame))
            if archive:archive.writestr(prefix+'traverse.json',json.dumps(info,ensure_ascii=False,indent=2))
            if j%25==0:print(j,world,flush=True)
        assert not errors,errors[:2]
        assert len(seen)==2*len(worlds)
        print(len(seen),'distinct frontages in both directions',totals,flush=True)
        if archive:
            archive.writestr('index.json',json.dumps(worlds,ensure_ascii=False,indent=2))
            archive.writestr('LIRE.txt',"""Multiverse Breach · La grande traverse
Chaque fiche traverse.json décrit neuf secteurs. À l’aller, prends trois plis de gauche à droite.
Pour le retour, consulte returnTrip et utilise les trois calques west- avec le même panorama.
Les façades restent en place, les trois autres plis se prennent de droite à gauche.
Dans chaque secteur, at et y ancrent le sol. Le balcon est à la hauteur rail entre at - half et at + half.
Les trois bits 1, 2 et 4 repèrent les cachets de la tournée. La rampe fait 192 pixels entre les deux parties planes.
Superpose fronts et walkway sur un décor backdrop. Les calques de rue font 3 888 × 540 px.
Dans la fenêtre de 960 × 540, le panorama défile de 660 px pendant que la rue avance de 2 928 px.
Le pied de la navette car est à (83,111) sur une cellule de 166 × 154. Place-la au bout de la route.
Les champs briefs contiennent les consignes françaises et anglaises pour chaque secteur et chaque sens.
Dans le carnet, le plan des neuf secteurs permet de les enregistrer en TXT avec les sprites de 432 × 540 px.
Les quatre calques sont aussi téléchargeables séparément en PNG dans le carnet des promenades.
Le champ run conserve les commandes de démonstration et les temps en soixantièmes de seconde.
Les votes et les voyageurs proviennent de la rue du quartier. Les deux dénouements peuvent être lus dans chaque langue.
""")
    finally:
        if archive:archive.close()
        b.close()
if args.archive:
    with ZipFile(args.archive) as z:
        assert len(z.namelist())==(len(expected)+1)*len(worlds)+2 and z.testzip() is None
