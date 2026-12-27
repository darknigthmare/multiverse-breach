"""Transparent city layers from the game's canvas renderer, with placement data."""
import argparse
from base64 import b64decode
from pathlib import Path
from shutil import which
from zipfile import ZipFile,ZIP_DEFLATED
import json
import subprocess
from playwright.sync_api import sync_playwright

parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('archive',type=Path)
parser.add_argument('--vehicles',action='store_true',help='Export the four shuttle layers and timetable for every district')
parser.add_argument('--complete',action='store_true',help='Include both bridge states and all interior floors for every district')
parser.add_argument('--limit',type=int,default=525)
args=parser.parse_args()
root=Path(__file__).resolve().parents[2]
bundle=subprocess.check_output(['node','--input-type=module','-e',"""
import {rolldown} from 'rolldown';
const b=await rolldown({input:'scripts/bibleCite/laneLayers.mjs'});
const {output}=await b.generate({format:'iife',name:'layers'});
process.stdout.write(output[0].code);
await b.close();
"""],text=True,cwd=root)
with sync_playwright() as pw, ZipFile(args.archive,'x',compression=ZIP_DEFLATED,compresslevel=2) as out:
    browser=pw.chromium.launch(executable_path=which('chromium'))
    p=browser.new_page(offline=True)
    p.add_script_tag(content=bundle)
    worlds=p.evaluate('layers.worlds')
    all_worlds={}
    count=0
    for i,world in enumerate(worlds[:args.limit]):
        try:
            item=p.evaluate('([world,full,car])=>car?layers.exportTram(world):layers.exportLane(world,full)',[world,args.complete,args.vehicles])
        except Exception as e:
            raise ValueError(world) from e
        meta=item['metadata']
        base=f"{i+1:03}-{meta['id'][9:]}/"
        all_worlds[world]=base
        out.writestr(base+('ligne.json' if args.vehicles else 'plan.json'),json.dumps(meta,ensure_ascii=False,indent=2))
        for layer,data in item['images'].items():
            out.writestr(base+layer+'.png',b64decode(data))
            count+=1
        if not (i+1)%25:
            print(i+1,world,count,flush=True)
    out.writestr('index.json',json.dumps(all_worlds,ensure_ascii=False,indent=2))
    out.writestr('LIRE.txt',"""Multiverse Breach · Navettes des deux rives
Les quatre colonnes sont R D L U dans les axes de la grille isométrique. Chaque cellule mesure 152 × 144 et son ancre est [76, 104].
Empiler navette-coque, les deux places souhaitées de navette-places, puis navette-toit. Chaque rangée de places est une couche indépendante.
Rangées 1 à 3 pour le premier siège, 4 à 6 pour le second. Dans chaque bloc, prendre le passager turquoise, ambre ou mauve.
La planche navette est un exemple avec les passagers turquoise et ambre à bord.
Le fichier ligne.json contient les six arrêts et le dépôt, les couples de passagers, la distance cible et les chemins sur la grille de la venelle.
legs[i][j] est la liste des cases après le départ de i, arrivée en j incluse. Identifiant de case = y × 23 + x.
""" if args.vehicles else """Multiverse Breach · Les venelles
Les dossiers suivent index.json. Le plan de chaque rue donne les seuils et les noms français et anglais.
Sur une surface 1200 × 792, superposer ciel, rue-sol et rue-architecture. Les calques livree remplacent ceux de la rue après les deux décisions.
Pour les intérieurs, superposer fond-interieur, le sol et l’architecture A, B ou C.
Les trois façades sont aussi fournies séparément. Positionner leur ancre sur le seuil origin du plan. Elles sont déjà dans le calque d’architecture.
Les couches excluent les personnages, les commandes, les cibles et les objets mobiles. Les symboles de sol proviennent des dessins de la Cité.
Les 525 dossiers contiennent les plans et les trois façades. Les 24 univers originaux comportent aussi le ciel, les sols et les décors fixes des deux états de rue et des trois salles.
Dans la Bible, choisir Venelle puis Calques pour télécharger les décors de tout autre quartier, ou utiliser --complete pour exporter toutes les combinaisons.
""")
    browser.close()
    print(len(all_worlds),'worlds,',count,'independent PNG layers')
with ZipFile(args.archive) as z:
    assert z.testzip() is None
