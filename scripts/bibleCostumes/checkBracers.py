"""Validate and export the FPS bracers from the assembled Crossing field guide."""
import argparse
from base64 import b64decode
from contextlib import nullcontext
import io
import json
from pathlib import Path
from shutil import which
from zipfile import ZipFile, ZIP_DEFLATED
from PIL import Image
from playwright.sync_api import sync_playwright

parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('--shots',type=Path)
parser.add_argument('--archive',type=Path)
parser.add_argument('--all',action='store_true')
args=parser.parse_args()
root=Path(__file__).resolve().parents[2]/'docs/bible'
if args.shots:args.shots.mkdir(exist_ok=True,parents=True)
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=which('chromium'))
    p=browser.new_page(viewport={'width':1280,'height':972})
    errors=[]
    p.on('pageerror',lambda e: errors.append(e.stack))
    p.route('**/*',lambda r:r.fulfill(path=root/'passeurs.html',content_type='text/html; charset=utf-8'))
    p.goto('http://127.0.0.1/passeurs.html?fps#neris_vale')
    assert not errors,errors[:1]
    assert p.locator('#layer').input_value()=='bracer'
    assert p.locator('#pose').is_disabled()
    assert p.locator('#bracerStyle option').count()==12
    assert p.locator('#bracerMotion option').count()==5
    assert p.locator('#bracerLayer option').count()==4
    p.select_option('#bracerStyle','beam')
    p.select_option('#bracerMotion','attack')
    p.evaluate("document.getElementById('frame').value='2';draw()")
    for width in [1280,844,390,320]:
        p.set_viewport_size({'width':width,'height':1030})
        assert p.evaluate("document.documentElement.scrollWidth<=innerWidth"),width
        if args.shots:
            p.screenshot(path=args.shots/f'gantelet-{width}.png',full_page=True)
    for k in ['all','brace','head','flux']:
        p.select_option('#bracerLayer',k)
        with p.expect_download() as save:
            p.locator('article button').first.click()
        file=save.value
        assert 'bracer-beam-'+k in file.suggested_filename
        with Image.open(file.path()) as img:
            assert img.size==(2560,1400) and img.getchannel('A').getextrema()==(0,255)
    assert p.evaluate("cast.filter(a=>a.delivery===null).length")==101
    p.evaluate("select(cast.find(a=>!a.delivery))")
    assert 'ne participe pas aux assauts' in p.inner_text('#format')
    p.evaluate("select(cast.find(a=>a.id==='neris_vale'))")
    assert 'En jeu' in p.inner_text('#format')
    print('Four widths, twelve modules, four transparent exports OK',flush=True)
    selections=p.evaluate("""()=>{
      const stages=Object.keys(bracerStyles),preview=document.createElement('canvas');
      const labels=['Repos','Attaque','Retour','Recharge','À vide'];
      const {width:w,height:h}=bracerBox;
      const probe=document.createElement('canvas');
      probe.width=w;probe.height=h;
      const g=probe.getContext('2d',{willReadFrequently:true});
      const original=cast.filter(actor=>actor.original);
      window.contact=()=>{
        const W=270,H=224;
        preview.width=W*4;preview.height=H*3;
        const c=preview.getContext('2d');
        for(const [i,key] of stages.entries()){
          const actor=original[(i*7)%original.length];
          const item=actor.pair[i%2];
          const x=(i%4)*W,y=Math.floor(i/4)*H;
          c.save();c.translate(x,y);
          c.fillStyle=(i+(i>>2))%2?'#142738':'#0a1a2a';c.fillRect(0,0,W,H);
          c.fillStyle='#ffcb84';c.font='bold 14px sans-serif';c.fillText(bracerStyles[key],16,22);
          c.fillStyle='#a5d6e0';c.font='12px sans-serif';c.fillText(labels[i%5],16,39);
          c.translate(25,28);c.scale(.7,.7);c.beginPath();c.rect(0,0,320,280);c.clip();
          paintBracer(c,item,null,key,bracerMotions[i%5],i===3?4:i%8);
          c.restore();
        }
        return preview.toDataURL().split(',')[1];
      };
      window.cellAudit=(item,style,full)=>{
        let poses=0,distinct=0,margin=w;
        const fingerprints=new Set();
        for(const phase of bracerMotions){
          for(let frame=0;frame<8;frame++){
            if(!full&&![0,4].includes(frame))continue;
            g.clearRect(0,0,w,h);
            if(!paintBracer(g,item,null,style,phase,frame))throw Error('Missing assembly');
            const data=g.getImageData(0,0,w,h).data;
            let n=0,hash=1;
            for(let j=3;j<data.length;j+=4){
              if(data[j]===0)continue;
              const y=Math.floor(j/(w*4)),x=(j>>2)%w;
              if(y<h-10)margin=Math.min(margin,x,w-1-x,y);
              hash=Math.imul(hash^(j+data[j]+data[j-3]),31)>>>0;
              n++;
            }
            if(n<10000||n>w*h*.74)throw Error('Bounds '+style+' '+phase+' '+n);
            fingerprints.add(hash);poses++;
          }
        }
        distinct+=fingerprints.size;
        return {poses,distinct,margin};
      };
      window.inspect=([i,full,exporting])=>{
        const item=original[i>>1].pair[i%2],style=original[i>>1].delivery;
        const summary=cellAudit(item,style,full),shots={};
        if(exporting)for(const layer of ['all','brace','head','flux']){
          shots[layer]=bracerSheet(item,null,style,layer).toDataURL().split(',')[1];
        }
        return {summary,shots};
      };
      const extra=stages.map((key,i)=>cellAudit(original[i].pair[i%2],key,true));
      return [original.map(x=>[x.id,x.delivery]),extra,contact()];
    }""")
    roster,extra,contact=selections
    assert len(roster)==81 and len(extra)==12
    if args.shots:(args.shots/'modules.png').write_bytes(b64decode(contact))
    assert all(v['poses']==v['distinct']==40 and v['margin']>=4 for v in extra),extra
    print('12 modules, 40 distinct poses each',flush=True)
    minimum=320
    poses=0
    with (ZipFile(args.archive,'x',compression=ZIP_DEFLATED,compresslevel=2) if args.archive else nullcontext()) as out:
        for i in range(len(roster)*2 if args.all or out else 2):
            actor,delivery=roster[i//2]
            label=actor+('/croise/' if i%2 else '/nexus/')
            data=p.evaluate('inspect',[i,args.all or bool(out),bool(out)])
            s=data['summary']
            if s['distinct']<s['poses'] or s['margin']<4:raise ValueError((label,s))
            poses+=s['poses']
            minimum=min(minimum,s['margin'])
            if out:
                for k,v in data['shots'].items():
                    out.writestr(label+delivery+'-'+k+'.png',b64decode(v))
            if (i+1)%30==0:print(i+1,poses,'poses',minimum,'px',flush=True)
        if out:
            out.writestr('index.json',json.dumps(dict(roster),ensure_ascii=False,indent=2))
            out.writestr('LIRE.txt',"""Multiverse Breach · Gantelets des Passeurs
Chaque personnage original dispose de son module de départ en tenue Nexus et croisée.
Chaque planche contient cinq lignes de huit cases transparentes de 320 × 280 pixels.
Les lignes représentent le repos, l’attaque, la récupération, la recharge et le chargeur vide, dans cet ordre.
Superposez brace, head et flux pour obtenir all. Le bas de la manche rejoint le bord inférieur.
La jauge de disponibilité est ajoutée dans le jeu. Le choix du module suit l’action de la partie.
""")
    if args.archive:
        with ZipFile(args.archive) as z:
            assert len(z.namelist())==650 and z.testzip() is None
    assert not errors,errors[:2]
    print('Done',poses,'poses, outer margin',minimum)
    browser.close()
