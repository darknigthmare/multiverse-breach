"""Check the real school HUD at viewport breakpoints, in both languages."""
from json import loads
from pathlib import Path
from shutil import which
from subprocess import check_output
from playwright.sync_api import sync_playwright


ROOT = Path(__file__).resolve().parents[2]
BASE = ROOT / 'src/game/extinctionWard'
SIZES = [(320,480),(320,568),(360,640),(365,640),(366,640),(390,844),(412,915),
         (540,720),(620,760),(621,760),(720,1280),(768,1024),(820,1180),
         (480,320),(530,320),(539,320),(540,320),(568,320),(640,360),(667,375),
         (740,360),(812,375),(844,390),(915,412),(932,430),(850,490),(851,491),
         (960,540),(980,550),(1024,600),(1180,820),(1280,920),(1366,768),
         (1536,840),(1920,1080),(2560,1440)]


def layouts(browser):
    markup=loads(check_output(['node','--input-type=module','-e',"""
        import {paceMarkup} from './paceHud.js';
        console.log(JSON.stringify([paceMarkup((f)=>f),paceMarkup((_,e)=>e)]))
    """],cwd=BASE))
    page=browser.new_page(has_touch=True)
    total=0
    for ix,text in enumerate(markup):
        page.set_content('<!doctype html><meta charset="utf-8"><style>'+
            (BASE/'pace.css').read_text()+'*{transition-duration:.01ms!important}</style><dialog class="pa-approach">'+text+'</dialog>')
        page.evaluate("""() => {
          const d=document.querySelector('dialog'),find=k=>d.querySelector('[data-pa='+k+']');
          d.showModal()
          for (const k of ['clock','name','controls','lead','direction','mode','result','outcome','ladder','title','best']){
            find(k).textContent=({clock:'44,98 s',name:'A · Passage de la traversée de Thalassa',
              controls:'Stick gauche · marcher    /    Stick droit · tourner',lead:'19,6 m',direction:'↑',
              title:'Récif des cartes effacées',outcome:'Démonstration',ladder:'4 / 4',mode:'Démonstration',
              result:'★★★ · 1,08 s · 5,26 m · Nouveau record',best:'★★★ · 1,08 s · 5,26 m'})[k];
          }
          for(const k of ['world','mission'])find(k).add(new Option('Thalassa Mnémique'));
          for(const b of d.querySelectorAll('.pa-targets button'))b.textContent+=' ✓';
        }""")
        for w,h in SIZES:
            page.set_viewport_size(dict(width=w,height=h))
            errors=page.evaluate("""() => {
              const d=document.querySelector('dialog');
              const area=k=>d.querySelector('.pa-'+k);
              const button=k=>d.querySelector('[data-do='+k+']');
              const errors=[];
              for(const mode of ['ready','run','demo','review','pause']){
                d.dataset.phase=mode;
                const playing=['run','demo','review'].includes(mode),paused=mode==='pause';
                const show=(b,k)=>{b.hidden=!k};
                show(area('card'),!playing);show(area('hud'),playing);show(button('pause'),playing);
                show(d.querySelector('[data-pa=clock]'),playing);show(area('watch'),mode!=='run');
                show(area('controls'),mode==='run');show(button('take'),mode==='demo');
                for(const k of ['resume','back'])show(button(k),paused);
                for(const k of ['review','demo'])show(button(k),!paused);
                for(const k of ['settings','targets'])show(area(k),!paused);
                const boxes=['.pa-plot','.pa-name','[data-pa=clock]','[data-do=pause]','[data-do=exit]',
                  '.pa-heading','.pa-watch','.pa-controls','.pa-card','[data-hold]'];
                const name=b=>b.className||Object.values(b.dataset)[0];
                const bounds=b=>b.getBoundingClientRect();
                const visible=[...d.querySelectorAll(boxes.join(','))].filter(b=>b.offsetWidth);
                const overlap=(a,b)=>a.left<b.right&&a.right>b.left&&a.top<b.bottom&&a.bottom>b.top;
                const sight={left:innerWidth/2-19,right:innerWidth/2+19,top:innerHeight/2-19,bottom:innerHeight/2+19};
                for(const [i,b] of visible.entries()){
                  const p=bounds(b);
                  if(p.left<-.01||p.right>innerWidth+.01||p.top<-.01||p.bottom>innerHeight+.01||
                    (playing&&overlap(p,sight)))errors.push([mode,name(b),'frame']);
                  for(const c of visible.slice(0,i))if(overlap(bounds(c),p))errors.push([mode,name(b),name(c)]);
                }
                for(const b of d.querySelectorAll('button,select')){
                  if(!b.offsetWidth)continue;
                  const box=bounds(b);
                  if(box.width<43.95||box.height<43.95||box.left<-.01||box.right>innerWidth+.01)
                    errors.push([mode,name(b),'size',box.width,box.height]);
                }
                if(d.scrollWidth>d.clientWidth+1||area('pane').scrollWidth>area('pane').clientWidth+1)
                  errors.push([mode,'overflow']);
              }
              return errors;
            }""")
            assert not errors,(ix,w,h,errors)
            total+=5
    print('PASS',total,'layouts',len(SIZES),'sizes')
    page.close()


if __name__=='__main__':
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path=which('chromium'))
        layouts(browser)
        browser.close()
