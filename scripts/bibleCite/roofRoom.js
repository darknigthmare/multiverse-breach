import { frontageAtlas } from '../../src/game/kart/kartFrontageArt.js';
import { watchLight } from '../../src/game/watch/view.js';
import { roofPainter,roofObject } from './roofPlate.js';
import { printRoofFrame,exportRoofs } from './roofExport.js';

export function roofRoom({by,t,lang,prefs,query,project,link}){
  const button=by('roofs'),room=by('roof-room'),sector=by('roof-sector'),preview=by('roof-preview');
  const layer=by('roof-layer'),sky=by('roof-sky');
  const outputs=[...room.querySelectorAll('[data-print]')];
  const busy=[sector,layer,sky,...outputs,by('roof-prev'),by('roof-next')];
  const write=(id,value)=>{by('roof-'+id).textContent=value;};
  let bearing=1,selected=1,object,light,draw,game,stamp=0,printing=false;
  const n=()=>lang.value==='fr'?0:1;
  function labels(){
    const name=t('Atelier des toits','Rooftop workshop');
    button.setAttribute('aria-label',name);
    button.querySelector('span').textContent=t('Toits','Roofs');
    write('name',name);
    write('close',t('Revenir','Return'));
    write('location',t('Secteur de la traverse','Street sector'));
    write('material',t('Calque','Layer'));
    write('time',t('Lumière','Light'));
    write('png',t('Vue · PNG','View · PNG'));
    write('angles',t('8 vues · PNG','8 views · PNG'));
    write('glb',t('Bâtiment · GLB','Building · GLB'));
    write('zip',t('Calques · ZIP','Layers · ZIP'));
    write('district',t('Les neuf secteurs · ZIP','All nine sectors · ZIP'));
    write('help',t('Les PNG suivent le calque affiché. Le GLB et les ZIP contiennent toutes les pièces. La croix indique le point d’appui et reste hors des fichiers.',
      'PNG follows your selected layer. GLB and ZIP include every part. The cross marks the anchor and stays out of exports.'));
    by('roof-prev').setAttribute('aria-label',t('Tourner à gauche','Rotate left'));
    by('roof-next').setAttribute('aria-label',t('Tourner à droite','Rotate right'));
    const times=t(['Aube','Midi','Couchant','Nuit'],['Dawn','Noon','Dusk','Night']);
    times.forEach((value,i)=>{sky.options[i].textContent=value;});
  }
  function params(p){
    if(!room.open||!game)return;
    p.set('roof',sector.value);p.set('angle',String(bearing));
    p.set('part',layer.value);p.set('lamp',sky.value);
  }
  function disable(value){
    printing=value;
    for(const field of busy)field.disabled=value;
    write('close',value?t('Annuler','Cancel'):t('Revenir','Return'));
  }
  function display(){
    const {block}=object;
    const direction=t(['Face','Avant droit','Droite','Dos droit','Dos','Dos gauche','Gauche','Avant gauche'],
      ['Front','Front right','Right','Back right','Back','Back left','Left','Front left'])[bearing];
    write('orientation',direction+' · '+(bearing+1)+'/8');
    write('status','');
    preview.setAttribute('aria-label',[block.title[n()],direction,layer.options[layer.selectedIndex]?.textContent].join(' · '));
    printRoofFrame(preview,draw,object,bearing,layer.value);
    link();
  }
  function updateLight(){
    light=watchLight(game.scene,0,true,{...prefs(),gameSky:sky.value});
    draw=roofPainter(frontageAtlas(game.scene.track,document),light,Number(prefs().gameEffects));
  }
  function choose(part='all'){
    selected=Number(sector.value);
    object=roofObject(game.scene,selected);
    const {block}=object;
    const names={
      all:t('Ensemble','Complete'),structure:t('Structure','Structure'),roof:t('Toit','Roof'),
      windows:t('Baies','Windows'),balconies:t('Balcons','Balconies')
    };
    layer.replaceChildren();
    const available=['all',...object.parts.map(p=>p.name)];
    for(const key of available)layer.add(new Option(names[key],key));
    layer.value=available.includes(part)?part:'all';
    const stops=[];
    if(block.outbound)stops.push(t('aller doré','gold outbound'));
    if(block.returning)stops.push(t('retour bleu','blue return'));
    const deck=stops.length?stops.join(' · '):t('sans point de collecte','no pickups');
    write('address',t('Palier ','Level ')+block.level+' · '+deck);
    const number=game.scene.models.find(m=>m.name===block.name).poses.length;
    write('metrics',number+t(' exemplaires · ',' copies · ')+t('corniche à ','cornice at ')+
      block.height.toFixed(2)+' m · 384 × 384 px · '+t('pied ','pivot ')+'(192, 305)');
    display();
  }
  function turn(delta){
    if(printing||!game)return;
    bearing=(bearing+delta+8)%8;
    display();
  }
  function open(initial){
    if(room.open||!project())return;
    game=project();
    game.pause(true);
    labels();
    write('world',game.scene.plan.world);
    disable(false);
    room.showModal();
    try{
      const hour=initial&&query.has('lamp')?query.get('lamp'):prefs().gameSky;
      sky.value=[...sky.options].some(o=>o.value===hour)?hour:'day';
      sector.replaceChildren();
      for(const row of game.scene.roofs)sector.add(new Option('0'+row.sector+'   '+row.title[n()],String(row.sector)));
      if(initial){
        selected=Number(query.get('roof'));
        const k=Number(query.get('angle'));
        bearing=Number.isInteger(k)&&k>=0&&k<8&&query.has('angle')?k:1;
      }
      sector.value=String(selected);
      updateLight();
      choose(initial?query.get('part'):'all');
      sector.focus({preventScroll:true});
    }catch(error){
      write('status',t('Vue indisponible','Preview unavailable')+' · '+error.message);
    }
  }
  async function save(kind){
    if(printing||!game||!object)return;
    const token=++stamp;
    disable(true);
    write('status',t('Préparation…','Preparing…'));
    async function step(done,total){
      if(total)write('status',t('Impression des vues ','Printing views ')+done+' / '+total);
      await new Promise(resolve=>window.requestAnimationFrame(resolve));
      if(token!==stamp||!room.open)throw Error('Cancelled');
    }
    try{
      const job={scene:game.scene,object,light,draw,bearing,layer:layer.value,lang:lang.value};
      const blob=await exportRoofs(job,kind,step);
      if(stamp!==token||!room.open)return;
      const prefix='toits-'+game.scene.plan.id;
      const unit=prefix+'-'+selected;
      const name=kind==='district'?prefix+'.zip':
        kind==='zip'||kind==='glb'?unit+'.'+kind:unit+'-'+layer.value+'-'+(kind==='angles'?'8v':bearing)+'.png';
      const url=URL.createObjectURL(blob),a=document.createElement('a');
      a.href=url;a.download=name;
      room.append(a);a.click();a.remove();
      window.setTimeout(()=>URL.revokeObjectURL(url),4000);
      write('status',t('Fichier prêt','File ready')+' · '+Math.ceil(blob.size/1024)+' KiB');
    }catch(error){
      if(stamp===token)write('status',t('Export indisponible','Export unavailable')+' · '+error.message);
    }finally{
      if(stamp===token)disable(false);
    }
  }
  room.addEventListener('keydown',e=>{
    if(e.target.tagName==='SELECT'||e.altKey||e.ctrlKey||e.metaKey)return;
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
      e.preventDefault();turn(e.key==='ArrowLeft'?-1:1);
    }
  });
  room.addEventListener('close',()=>{
    stamp++;
    disable(false);
    game?.pause(false);
    game=null;object=null;draw=null;light=null;
    link();
    by('watch').focus({preventScroll:true});
  });
  button.addEventListener('click',()=>open(false));
  by('roof-close').addEventListener('click',()=>room.close());
  by('roof-prev').addEventListener('click',()=>turn(-1));
  by('roof-next').addEventListener('click',()=>turn(1));
  for(const out of outputs)out.addEventListener('click',()=>save(out.dataset.print));
  sky.addEventListener('change',()=>{updateLight();display();});
  sector.addEventListener('change',()=>choose(layer.value));
  layer.addEventListener('change',display);
  return {labels,params,restore:()=>{if(/^[1-9]$/.test(query.get('roof')))open(true);}};
}
