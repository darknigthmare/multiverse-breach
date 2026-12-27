"""Audit the standalone material exports and the live camera-independent props."""
import argparse
import json
from base64 import b64decode
from pathlib import Path
from shutil import which
from zipfile import ZipFile, ZIP_DEFLATED
from kartBrowserFixture import build_race_fixture
from playwright.sync_api import sync_playwright

parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('--all',action='store_true',help='Also check all guest circuits')
parser.add_argument('--archive',type=Path,help='Save the 24 original course sets')
parser.add_argument('--out',type=Path,help='Save a contact sheet')
args=parser.parse_args()
if args.out:
    args.out.mkdir(exist_ok=True,parents=True)
script=build_race_fixture()
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=which('chromium'))
    p=browser.new_page(viewport={'width':960,'height':540})
    errors=[]
    p.on('pageerror',lambda e: errors.append(e.stack))
    p.route('**/*',lambda route:route.fulfill(content_type='text/html',body='<html></html>'))
    p.route('**/fixture.js',lambda route:route.fulfill(content_type='application/javascript; charset=utf-8',body=script))
    p.goto('http://127.0.0.1/')
    p.add_script_tag(type='module',url='http://127.0.0.1/fixture.js')
    worlds=p.evaluate("""() => {
      const {getKartUniverseTracks,originalHorizons,roadsideSprite,courseArt}=Fixture;
      const {frontageCanvas,mapKinds,courseProps,propEnglish,propView,propSize,atlasLayout}=courseArt;
      const tracks=Object.values(getKartUniverseTracks());
      const paint=(w,h)=>{
        const c=document.createElement('canvas');
        c.width=w;c.height=h;
        return c.getContext('2d',{willReadFrequently:true});
      };
      const png=c=>c.toDataURL().split(',')[1];
      const contact=paint(1312,1272);
      contact.fillStyle='#071928';contact.fillRect(0,0,1312,1272);
      contact.font='bold 14px sans-serif';contact.textAlign='center';
      window.contact=()=>png(contact.canvas);
      let card=0;
      window.check=(index,full,write)=>{
        const track=tracks[index];
        const files={},meta={world:track.universe,layout:atlasLayout,objects:[]};
        let hash=0xd073;
        for(const kind of mapKinds){
          const c=frontageCanvas(track,kind),d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;
          if(c.width!==1024||c.height!==512)throw Error('Incorrect atlas size');
          let min=255,max=0;
          for(let i=0;i<d.length;i+=4){
            if(d[i+3]!==255)throw Error('Premultiplied '+kind+' '+track.universe+' / '+i);
            min=Math.min(min,d[i]);max=Math.max(max,d[i]);
            if(kind==='albedo')hash=Math.imul(hash^(d[i]|d[i+1]<<8|d[i+2]<<16),16777619)>>>0;
            if(kind==='normal' && d[i+2]<128)throw Error('Inverted Z');
            if((kind==='occlusion'||kind==='emission')&&(d[i+1]!==d[i]||d[i+2]!==d[i]))throw Error('Not grayscale');
          }
          if(max-min<32)throw Error('Empty plane '+kind+' '+track.universe);
          if(write)files[kind]=png(c);
        }
        let number=0;
        for(const prop of courseProps(track)){
          const id=String(++number).padStart(2,'0')+'-'+prop.kind;
          const sheet=full?paint(propSize*4,propSize*2):null;
          const views=[];
          for(let i=0;i<(full?8:1);i++){
            const {canvas:c,azimuth,usesAtlas,triangles,pivot,dimensions}=propView(track,prop,i);
            const d=c.getContext('2d').getImageData(0,0,propSize,propSize).data;
            let n=0,xmin=propSize,ymin=propSize,xmax=0,ymax=0;
            for(let j=3;j<d.length;j+=4){
              if(!d[j])continue;
              const x=(j>>2)%propSize,y=Math.floor((j>>2)/propSize);
              n++;xmin=Math.min(xmin,x);xmax=Math.max(xmax,x);
              ymin=Math.min(ymin,y);ymax=Math.max(ymax,y);
            }
            if(n<100||xmin<2||ymin<2||xmax>propSize-3||ymax>propSize-3)
              throw Error('Frame bounds '+track.universe+' / '+prop.label+' / '+i+' / '+[xmin,ymin,xmax,ymax,n]);
            views.push(azimuth);
            if(sheet)sheet.drawImage(c,i%4*propSize,(i>>2)*propSize);
            if(i!==0)continue;
            const stamp=roadsideSprite(track,prop,document);
            if((full||usesAtlas) && !stamp)throw Error('Missing retro model '+prop.label);
            if(stamp&&roadsideSprite(track,prop,document)!==stamp)throw Error('Cache miss');
            const labelEn=propEnglish(track,prop);
            if(full&&!labelEn)throw Error('Missing translation '+prop.label);
            meta.objects.push({id,label:prop.label,labelEn,triangles,dimensions,usesAtlas,cell:propSize,pivot,views});
            if(full){
              const x=card%8*164,y=Math.floor(card/8)*127;
              contact.fillStyle=card%2?'#102938':'#123044';
              contact.fillRect(x+2,y+2,160,123);
              contact.drawImage(c,x+30,y+1,104,104);
              contact.fillStyle='#f8e6ab';
              contact.fillText(String(prop.label||prop.kind),x+82,y+118,148);
              card++;
            }
          }
          if(write)files[id]=png(sheet.canvas);
        }
        return {hash,files,meta};
      };
      return tracks.map(t=>[t.universe,originalHorizons[t.universe]?.key]);
    }""")
    seen=set()
    index={}
    total=0
    out=ZipFile(args.archive,'x',compression=ZIP_DEFLATED,compresslevel=2) if args.archive else None
    for j,(world,key) in enumerate(worlds):
        if not (key or args.all):
            continue
        result=p.evaluate('([idx,full,write])=>check(idx,full,write)',[j,bool(key),bool(key and out)])
        assert result['hash'] not in seen,world
        seen.add(result['hash'])
        total+=len(result['meta']['objects'])
        if key:
            index[key]=result['meta']
            if out:
                for k,v in result['files'].items():
                    out.writestr(key+'/'+k+'.png',b64decode(v))
            print(world,len(result['meta']['objects']),'sheets, eight angles and four planes',flush=True)
        if len(seen)%50==0:
            print(len(seen),'tracks checked',flush=True)
    if args.out:
        (args.out/'reperes.png').write_bytes(b64decode(p.evaluate('contact()')))
    if out:
        out.writestr('index.json',json.dumps(index,ensure_ascii=False,indent=2))
        out.writestr('LIRE.txt',"""Multiverse Breach · Façades et repères des circuits
Les quatre plans de matériau mesurent 1 024 × 512 pixels chacun. L’ordre des huit tuiles
de 256 × 256 pixels est donné par layout.slots, de gauche à droite puis de haut en bas.
Albedo porte les couleurs, normal les normales tangentes avec +Y vers le haut et Z positif.
Occlusion assombrit les creux et emission porte les lumières de nuit en niveaux de gris.
Chaque planche de décor utilise 4 colonnes × 2 rangées de 384 × 384 pixels transparents.
Huit vues, par pas de 45 degrés. Aligner le bas du modèle sur (192, 381).
Ces repères sont issus des volumes de la course, avec une lumière de jour fixe et sans HUD.
Certains motifs emploient leurs couleurs de sommet sans ces textures. Voir usesAtlas dans l’index.
""")
        out.close()
        with ZipFile(args.archive) as z:
            assert z.testzip() is None
            assert len(z.namelist())==2+4*len(index)+sum(len(item['objects']) for item in index.values())
    assert len(index)==24 and sum(len(item['objects']) for item in index.values())==76
    assert len(seen)==(525 if args.all else 24) and not errors,errors
    print(len(seen),'distinct atlases,',total,'landmarks,',76*8,'full angles, no clipping')
    browser.close()
