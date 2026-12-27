"""Export and verify the 81 independent sheets in the local, offline costume guide."""
import argparse
import json
from pathlib import Path
from shutil import which
from zipfile import ZipFile, ZIP_DEFLATED

from playwright.sync_api import sync_playwright

parser = argparse.ArgumentParser()
parser.add_argument('--guide', type=Path, default=Path('docs/bible/costumes.html'))
parser.add_argument('--output', type=Path, required=True)
parser.add_argument('--shots', type=Path)
parser.add_argument('--series', choices=['origine', 'patrouille', 'traversee', 'minuit'], default='patrouille')
args = parser.parse_args()
if args.shots:
    args.shots.mkdir(exist_ok=True, parents=True)

with sync_playwright() as pw, ZipFile(args.output, 'w', compression=ZIP_DEFLATED) as archive:
    browser = pw.chromium.launch(executable_path=which('chromium'))
    page = browser.new_page(viewport=dict(width=390, height=920), offline=True)
    page.route('http://localhost/costumes.html*',
               lambda r: r.fulfill(body=args.guide.read_bytes(), content_type='text/html'))
    page.goto('http://localhost/costumes.html#arca_mirelle')
    page.locator('#filters summary').click()
    page.select_option('#scope', 'patrol')
    ids = page.evaluate('matches.map(r=>r.id)')
    assert len(set(ids)) == 81
    courier = args.series == 'minuit'
    if courier:
        archive.writestr('LIRE.txt', '''MESSAGERS DE MINUIT · 81 tenues animées.
Chaque planche contient 8 lignes et 8 images de 240 × 300 pixels par ligne.
Lignes en ordre avec la durée indicative en pas de 1/60 s
1. Repos (9)
2. Course (4)
3. Attaque (3)
4. Garde (6)
5. Spéciale (4, synchronisée avec le combat en jeu)
6. Impact (4)
7. Saut (5)
8. À terre (tenir la dernière pose)
Origine centrale x = 120, ligne des pieds y = 292. Le moteur gère la hauteur du saut.
Chaque SVG comporte quatre groupes éditables, dos, corps, équipement et lumière.
Le PNG est le rendu complet de la même planche.
''')
        orders = page.evaluate('''() => matches.map(r=>{
            const [name,story,material,colours,body,pattern,brooch]=midnight[r.id];
            return {id:r.id,world:r.universe,name,story,material,colours,body,pattern,brooch};
        })''')
        archive.writestr('minuit.json',json.dumps(orders,ensure_ascii=False,indent=2))
    else:
        archive.writestr('LIRE.txt', args.series.upper() + """ · 81 tenues animées
PNG transparents de 1 440 × 2 400 pixels, six colonnes de 240 × 300 pixels par ligne.
Lignes de haut en bas avec durée de chaque image en pas de 1/60 s
1. Repos (10)
2. Course (5)
3. Attaque (4)
4. Garde (7)
5. Spéciale (5)
6. Impact (4)
7. Saut (5)
8. À terre (6, tenir la dernière pose)
Origine centrale x = 120, ligne des pieds y = 292. Le moteur gère la hauteur du saut.
Pour les séries Patrouille et Traversée, l’option Image SVG exporte la pose sélectionnée.
""")
    # Verify the actual pixels passed to the PNG encoder, not just the metadata.
    page.evaluate("""() => {
      const encode=HTMLCanvasElement.prototype.toBlob;
      HTMLCanvasElement.prototype.toBlob=function(...args){
        const ctx=this.getContext('2d');
        const data=ctx.getImageData(0,0,this.width,this.height).data;
        const alpha=(x,y)=>data[4*(y*this.width+x)+3];
        const issues=[],original=document.querySelector('#patrol-series').value==='origine';
        for(let x=0;x<this.width;x+=240)for(let y=0;y<this.height;y+=300){
          let feet=0;
          for(let a=x;a<x+240;a++){
            feet+=alpha(a,y+292)>90;
            if(original)for(let b=y+285;b<y+297;b++)feet+=alpha(a,b)>32;
            if(alpha(a,y)>90||alpha(a,y+299)>90) issues.push(['top/bottom',a,y]);
          }
          if(!feet)issues.push(['feet',x,y]);
          for(let b=y;b<y+300;b++)if(alpha(x,b)>90||alpha(x+239,b)>90)issues.push(['side',x,b]);
        }
        window.issues=issues;
        return encode.apply(this,args);
      };
    }""")
    for hero in ids:
        page.evaluate('hero=>set(records.find(r=>r.id===hero),"replaceState")', hero)
        path = page.evaluate("""({series,id})=>{
          const selector=document.getElementById('patrol-series');
          selector.value=series;
          selector.onchange();
          return firsts[id][0];
        }""", {'series': args.series, 'id': hero})
        if args.series == 'origine' and path:
            page.locator('#patrol-file').set_input_files('public' + path)
        page.locator('#patrol-png:enabled').wait_for()
        page.evaluate("""()=>{
          const pose=document.getElementById('patrol-pose');
          pose.selectedIndex=4;
          pose.onchange();
          document.getElementById('patrol-next').click();
        }""")
        if args.shots and hero in ['arca_mirelle', 'neris_vale', 'mousse_noeud']:
            page.locator('#patrol').screenshot(path=args.shots / (hero + '-' + args.series + '-guide.png'))
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth+1')
        with page.expect_download() as downloaded:
            page.evaluate("document.getElementById('patrol-png').click()")
        assert downloaded.value.suggested_filename == hero + '-' + args.series + '.png'
        png = downloaded.value.path().read_bytes()
        assert png[:4] == b'\x89PNG' and int.from_bytes(png[16:20], 'big') == (1920 if courier else 1440)
        assert int.from_bytes(png[20:24], 'big') == 2400
        archive.writestr(downloaded.value.suggested_filename, png)
        downloaded.value.delete()
        if courier:
            vector = page.evaluate("""id=>{
              const {face,hair,tool,mark}=visitors[id][2];
              const [,,,colours,body,night,brooch]=midnight[id];
              const rig={face,hair,tool,mark,colours,body,night,brooch,cut:'coat',back:'scarf'};
              const planes={back:[],body:[],gear:[],light:[]};
              for(let row=0;row<8;row++)for(let col=0;col<8;col++){
                for(const [fill,path,edge,m,layer] of patrolPaths(rig,row,col)){
                  const t=[...m];t[4]+=80*col;t[5]+=100*row;
                  planes[layer].push('<path transform="matrix('+t.join(' ')+')" fill="'+fill+'" '+
                    (edge?'stroke-width="'+edge+'"':'stroke="none"')+' d="'+path+'"/>');
                }
              }
              return '<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="2400" viewBox="0 0 640 800" stroke="#0a142a" stroke-linejoin="round">'+
                Object.entries(planes).map(([label,paths])=>'<g id="'+label+'">'+paths.join('')+'</g>').join('')+'</svg>';
            }""",hero)
            assert vector.count('<g id=')==4 and 'undefined' not in vector and 'NaN' not in vector
            archive.writestr(hero+'-minuit.svg',vector)
        issues = page.evaluate('window.issues')
        assert not issues, (hero, issues[:3])
        print(hero, 'OK', flush=True)
    browser.close()
