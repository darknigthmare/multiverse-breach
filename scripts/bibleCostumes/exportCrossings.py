"""Check the real Canvas poses and export the original suits by layer."""
from pathlib import Path
import argparse
import json
import subprocess
from zipfile import ZipFile,ZIP_DEFLATED
from base64 import b64decode
from playwright.sync_api import sync_playwright

parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('--chromium',default='/usr/bin/chromium')
parser.add_argument('--output',type=Path)
parser.add_argument('--contact',type=Path)
parser.add_argument('--report',type=Path)
parser.add_argument('--all',action='store_true',help='Scan all bodies, including shared rigs')
parser.add_argument('--sample',type=int)
args=parser.parse_args()
root=Path(__file__).resolve().parents[2]
source=subprocess.check_output(['node','--input-type=module','-e',"""
import {crossingSource} from './scripts/bibleCostumes/crossingBook.mjs';
process.stdout.write(crossingSource());
"""],text=True,cwd=root)
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=args.chromium)
    p=browser.new_page(offline=True)
    p.on('pageerror',lambda e: print(e.stack))
    p.add_script_tag(content=source+"""
      const items=cast.flatMap(actor=>actor.pair);
      const canvas=document.createElement('canvas'),{w,h}=crossingBox;
      canvas.width=w;canvas.height=h;
      const ctx=canvas.getContext('2d',{willReadFrequently:true});
      const bitmap=c=>c.toDataURL().split(',')[1];
      function overview(){
        const grid=document.createElement('canvas');
        const cuts=[...new Set(items.map(item=>item.cut))];
        grid.width=5*224;grid.height=4*200;
        const c=grid.getContext('2d');
        c.fillStyle='#192439';c.fillRect(0,0,grid.width,grid.height);
        for(let i=0;i<20;i++){
          const item=items.find(r=>r.cut===cuts[i%10] && r.guest===(i>=10));
          c.setTransform(1,0,0,1,w*(i%5),h*Math.floor(i/5));
          c.fillStyle='#699395';c.fillRect(0,172,224,1);
          paintCrossingSuit(c,item,i>=10?4:0,i>=10?4:0);
        }
        return bitmap(grid);
      }
      function scan(i){
        const item=items[i],base=cast[Math.floor(i/2)];
        const poses=[],bad=[];
        let x0=999,x1=0,y0=999,y1=0,sole;
        for(let row=0;row<8;row++){
          const hashes=new Set();
          for(let k=0;k<8;k++){
            ctx.clearRect(0,0,w,h);
            paintCrossingSuit(ctx,item,row,k);
            const rgba=ctx.getImageData(0,0,w,h).data;
            let count=0,touch=0,floor=0,hash=1;
            for(let off=3;off<rgba.length;off+=4){
              if(!rgba[off])continue;
              const n=off>>>2,x=n%w,y=Math.floor(n/w);
              if(!x || x===w-1 || !y || y===h-1)touch++;
              x0=Math.min(x0,x);y0=Math.min(y0,y);
              x1=Math.max(x1,x);y1=Math.max(y1,y);floor=Math.max(floor,y);
              hash=Math.imul(hash^n,31)+rgba[off]>>>0;
              count++;
            }
            if(touch || count<1400)bad.push([row,k,touch,count]);
            hashes.add(hash);
            if(!row&&!k)sole=floor;
          }
          poses.push(hashes.size);
        }
        return {id:item.id,cut:item.cut,box:[x0,y0,x1,y1],sole,bad,poses,original:base.original};
      }
    """)
    if args.contact:
        args.contact.write_bytes(b64decode(p.evaluate('overview()')))
    if args.sample==0:
        browser.close()
        raise SystemExit
    indices=p.evaluate("""all=>cast.flatMap((actor,i)=>all||actor.original?[i*2,i*2+1]:[])""",args.all)
    if args.sample:
        indices=indices[:args.sample]
    stats=[]
    for j in range(0,len(indices),12):
        stats.extend(p.evaluate('indexes=>indexes.map(scan)',indices[j:j+12]))
        if j%120==0:
            print(len(stats),'suits scanned',flush=True)
    failures=[item for item in stats if item['bad']]
    if args.report:
        args.report.write_text(json.dumps(stats,ensure_ascii=False))
    print(len(stats),'suits,',len(failures),'touching an edge or empty',failures[:2],flush=True)
    assert not failures
    if args.output:
        with ZipFile(args.output,'x',compression=ZIP_DEFLATED,compresslevel=2) as out:
            cast=p.evaluate('cast.filter(a=>a.original)')
            out.writestr('costumes.json',json.dumps(cast,indent=2,ensure_ascii=False))
            out.writestr('LIRE.txt',"""Multiverse Breach · Équipement des passeurs
Les 81 fiches originales ont deux équipements modulaires chacune. Les dossiers suivent leur identifiant de jeu.
Chaque planche contient 8 lignes de 8 cellules de 224 × 200. Le point d’appui est à (100,172).
De haut en bas, les huit lignes montrent le repos, la course, le saut, la frappe, la spéciale, la garde, l’impact et la chute.
Superposer wake (dos), frame (corps), mask (casque), tool (outil), ou ouvrir all pour voir la tenue complète.
""")
            for j in p.evaluate('cast.flatMap((a,i)=>a.original?[2*i,2*i+1]:[])'):
                actor=p.evaluate('i=>items[i].heroId',j)
                for layer in ['all','wake','frame','mask','tool']:
                    data=p.evaluate('([i,layer])=>bitmap(crossingSheet(items[i],layer))',[j,layer])
                    out.writestr(f"{actor}/{'croise' if j%2 else 'nexus'}/{layer}.png",b64decode(data))
        with ZipFile(args.output) as z:
            assert z.testzip() is None
    browser.close()
