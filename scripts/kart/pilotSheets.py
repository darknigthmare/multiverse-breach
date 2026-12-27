"""Verify every direction, actual driver action and alpha layer from the game renderer."""
from base64 import b64decode
from pathlib import Path
from zipfile import ZipFile,ZIP_DEFLATED
from contextlib import nullcontext
import argparse,subprocess,json
from playwright.sync_api import sync_playwright

root=Path(__file__).resolve().parents[2]
parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('--walk',action='store_true',help='Check the walking animation with the same layer proof')
parser.add_argument('--compact',action='store_true',help='Export double game resolution for walkers')
parser.add_argument('--archive',type=Path)
parser.add_argument('--contact',type=Path)
parser.add_argument('--limit',type=int,default=162)
opts=parser.parse_args()
def node(source):
    return subprocess.check_output(['node','--input-type=module','-e',source],cwd=root,text=True)
assert not opts.compact or opts.walk
bundle=node("""
import {rolldown} from 'rolldown';
const b=await rolldown({input:'src/game/kart/kartPilotArt.js'});
const {output}=await b.generate({format:'iife',name:'pilots'});
process.stdout.write(output[0].code);
await b.close();
""".replace('kart/kartPilotArt.js','crossingWalker.js' if opts.walk else 'kart/kartPilotArt.js'))
suits=json.loads(node("""
import {getKartForHero} from './src/game/kart/kartRoster.js';
import {crossingSuits,crossingFittings} from './src/game/crossingSuits.js';
console.log(JSON.stringify(Object.keys(crossingFittings).flatMap(id=>{
  const {name,universe}=getKartForHero(id);
  return crossingSuits({id,universe}).map(suit=>({...suit,driver:name}));
})));
"""))
with sync_playwright() as pw, (ZipFile(opts.archive,'x',ZIP_DEFLATED,compresslevel=2) if opts.archive else nullcontext()) as out:
    browser=pw.chromium.launch(executable_path='/usr/bin/chromium')
    p=browser.new_page(offline=True)
    p.add_script_tag(content=bundle)
    meta=p.evaluate("""([walk,scale])=>{
      const pilotCell=walk?pilots.walkCell.map(v=>v*scale):pilots.pilotCell;
      const pilotSeat=walk?pilots.walkPin.map(v=>v*scale):pilots.pilotSeat;
      const pilotActions=walk?['idle',...Array.from({length:8},(_,k)=>'step-'+k),'raise','push','salute']:pilots.pilotActions;
      const pilotPlanes=walk?pilots.walkLayers:pilots.pilotPlanes;
      const [w,h]=pilotCell;
      const boards=Array.from({length:5},()=>document.createElement('canvas'));
      const sheet=boards[4],W=w*8,H=h*pilotActions.length;
      sheet.width=W;sheet.height=H;
      const brush=sheet.getContext('2d',{willReadFrequently:true});
      const all=[...pilotPlanes,'all'];
      const buffer=document.createElement('canvas');
      buffer.width=w*8;buffer.height=h*5;
      const proof=buffer.getContext('2d');
      proof.fillStyle='#06192c';proof.fillRect(0,0,buffer.width,buffer.height);
      window.contact=()=>buffer.toDataURL().split(',')[1];
      window.check=(item,row,archive)=>{
        const id=item.id;
        const images={};
        brush.clearRect(0,0,W,H);
        for(const [j,key] of all.entries()){
          const b=walk?pilots.walkerSheet(boards[j],item,key,scale):pilots.pilotSheet(boards[j],item,key);
          if(key!=='all')brush.drawImage(b,0,0);
          if(archive)images[key]=b.toDataURL().split(',')[1];
        }
        const src=boards[3].getContext('2d').getImageData(0,0,W,H).data;
        const dst=brush.getImageData(0,0,W,H).data;
        let delta=0,margin=Math.max(w,h),min=1e6;
        for(let d=0;d<8;d++){
          const actions=new Set();
          for(let a=0;a<pilotActions.length;a++){
            let solid=0,hash=187;
            for(let y=0;y<h;y++)for(let x=0;x<w;x++){
              const i=((y+a*h)*W+d*w+x)*4;
              const alpha=src[i+3];
              if(!alpha && !dst[i+3])continue;
              margin=Math.min(margin,x,y,w-x-1,h-y-1);
              if(alpha===255)solid++;
              hash=(Math.imul(hash,65599)^((src[i]<<16)+(src[i+1]<<8)+src[i+2]))>>>0;
              delta=Math.max(delta,Math.abs(alpha-dst[i+3]));
              for(let k=0;k<3;k++)delta=Math.max(delta,Math.abs(src[i+k]*alpha-dst[i+k]*dst[i+3])/255);
            }
            if(solid<1200*scale*scale || margin<=0 || delta>9)throw Error([id,d,a,solid,margin,delta].join(' / '));
            if(actions.has(hash))throw Error('repeated pose '+[id,d,a]);
            actions.add(hash);
            min=Math.min(min,solid);
          }
        }
        if(row>=0)for(let k=0;k<8;k++){
          proof.fillStyle=(k+row)%2?'#0c2137':'#142c44';proof.fillRect(k*w,row*h,w,h);
          const action=(k+row*2)%pilotActions.length;
          proof.drawImage(boards[3],k*w,action*h,w,h,k*w,row*h,w,h);
        }
        return {images,margin,delta,min};
      };
      return walk?{cell:pilotCell,anchor:pilotSeat,actions:pilotActions,layers:pilotPlanes}:
        {pilotCell,pilotSeat,pilotActions,pilotPlanes};
    }""",[opts.walk,.5 if opts.compact else 1])
    chosen=['neris_vale','arca_mirelle','rei_kagetsu','mousse_noeud','oryn_pell']
    summary=dict(min=1000000,margin=999,delta=0)
    samples=0
    data={}
    for i,item in enumerate(suits[:opts.limit]):
        hero=item['heroId']
        j=chosen.index(hero) if hero in chosen else -1
        row=j if j>=0 and int(item['guest'])==j%2 else -1
        if row>=0:
            samples+=1
        values=p.evaluate('([suit,row,archive])=>check(suit,row,archive)',[item,row,bool(out)])
        for k in summary:
            summary[k]=(max if k=='delta' else min)(values[k],summary[k])
        key=hero+('/cross' if item['guest'] else '/home')
        data[key]=item
        if out:
            for name,png in values['images'].items():
                out.writestr(key+'/'+name+'.png',b64decode(png))
        if (i+1)%10==0:
            print(i+1,hero,summary,flush=True)
    if opts.contact:
        assert samples==5,samples
        opts.contact.parent.mkdir(parents=True,exist_ok=True)
        opts.contact.write_bytes(b64decode(p.evaluate('contact()')))
    if out:
        out.writestr('index.json',json.dumps({**meta,'drivers':data},indent=2,ensure_ascii=False))
        out.writestr('LIRE.txt',"""Multiverse Breach · La relève
Chaque dossier présente deux tenues de marche. home pour le Nexus, cross pour l’atelier invité.
Les planches font 8 colonnes et 12 lignes. La vue de dos indique le nord. Tourner de 45 degrés vers la droite par colonne.
La première ligne montre la pause, puis viennent huit pas, la levée de la lanterne, la poussée et le salut.
Les dimensions, le point de contact et les lignes sont dans index.json. Aligner stride, helm et hand à l’origine du cadre.
Le calque all montre leur assemblage. Les insignes acquis auprès des guildes et l’ombre au sol restent indépendants.
""" if opts.walk else """Multiverse Breach · Pilotes des Passeurs
Chaque dossier présente deux tenues de course. home pour le Nexus, cross pour l’atelier invité.
Les planches font 8 colonnes et 9 lignes. Les vues partent du dos, passent par le profil et la face en colonne 5, puis reviennent de l’autre côté.
Les lignes suivent pilotActions dans index.json. Cellule 176 × 164, pivot du siège (88,153).
Superposer seat, helmet et grip à taille égale. Le calque all montre leur assemblage.
Le volant et les bras passent du fond au premier plan selon l’angle. Les karts et les circuits sont séparés.
""")
    print(len(data),'outfits',len(data)*(96 if opts.walk else 72),'walking poses' if opts.walk else 'cockpit poses',summary)
    browser.close()
if opts.archive:
    with ZipFile(opts.archive) as z:
        assert z.testzip() is None and len(z.namelist())==len(data)*4+2
