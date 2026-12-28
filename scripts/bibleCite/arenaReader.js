import { arenaFrame,fieldPackage,lotName,lotPainter } from './arenaKit.js';
import { quarterSheet } from './arenaPaper.js';

const formats={png:'image/png',svg:'image/svg+xml',glb:'model/gltf-binary',zip:'application/zip'};

function write(bytes,filename,mime){
  const blob=bytes instanceof Blob?bytes:new Blob([bytes],{type:mime});
  const link=document.createElement('a');
  const url=URL.createObjectURL(blob);
  link.href=url;link.download=filename;
  document.body.append(link);link.click();link.remove();
  setTimeout(()=>URL.revokeObjectURL(url),12000);
}

export function arenaReader({el,snapshot,initial}){
  const panel=el('field-kit'),controls=el('field-capture'),message=el('field-result');
  const choice=el('field-number'),target=el('field-picture'),plan=el('field-plan');
  const count=el('field-count'),label=el('field-address'),inactive=el('field-help');
  let number=Number.isInteger(initial)&&initial>0&&initial<=14?initial:1;
  let cache=null,paint=null,busy=false,list=false;
  const pages=el('field-pages');
  const fit=()=>{
    const svg=plan.querySelector('svg');
    if(!svg||!plan.clientWidth)return;
    const small=plan.clientWidth<565;
    const [left,width]=small?(list?[657,593]:[0,657]):[0,1250];
    pages.hidden=!small;
    el('field-show-plan').setAttribute('aria-pressed',String(!list));
    el('field-show-key').setAttribute('aria-pressed',String(list));
    svg.setAttribute('viewBox',left+' 0 '+width+' 850');
    svg.setAttribute('width',String(width));
  };
  el('field-show-plan').onclick=()=>{list=false;fit();};
  el('field-show-key').onclick=()=>{list=true;fit();};
  window.addEventListener('resize',fit);
  const report=t=>{message.textContent=t;};

  function update(){
    if(!panel.open){cache=paint=null;return;}
    const source=snapshot(false);
    const valid=source?.state?.arena?.universe&&el('quarters').checked;
    controls.hidden=!valid;inactive.hidden=!!valid;
    if(!valid){cache=paint=null;return;}
    const {state,canvas}=snapshot(true);
    cache=arenaFrame(state,canvas,cache);
    paint??=lotPainter(640);
    if(!busy)report('');
    const {data}=cache.survey;
    choice.replaceChildren(...data.street.map(s=>new Option(String(s.number).padStart(2,'0')+' · '+s.label[0],s.number)));
    count.textContent=data.world+' · '+(data.geometry.inside+data.geometry.outside).toLocaleString('fr')+' triangles';
    show();
  }

  function show(){
    choice.value=String(number);
    const {data}=cache.survey,s=data.street[number-1],kind=s.house?'Secteur '+s.house.sector:s.garden?'Jardin':'Repère '+s.landmark;
    const desc=kind+' · '+s.label[0];
    const c=target.getContext('2d');
    c.clearRect(0,0,target.width,target.height);
    c.drawImage(paint(cache,number),0,0);
    target.setAttribute('aria-label',desc);
    label.textContent=desc;
    plan.innerHTML=quarterSheet(cache.scene,data,number);
    fit();
  }

  function go(n){
    if(cache&&!busy&&Number.isInteger(n)&&n>=1&&n<=14){
      number=n;show();report('');
    }
  }
  choice.onchange=()=>go(Number(choice.value));
  el('field-prev').onclick=()=>go(1+(number+12)%14);
  el('field-next').onclick=()=>go(1+number%14);
  plan.addEventListener('click',e=>go(Number(e.target.closest('[data-lot]')?.dataset.lot)));
  panel.ontoggle=update;
  const buttons=Array.from(controls.querySelectorAll('button,select'));
  for(const button of buttons){
    const type=button.dataset.save;
    if(!type)continue;
    button.onclick=async()=>{
      if(busy||!panel.open)return;
      update();
      if(!cache)return;
      busy=true;
      for(const b of buttons)b.disabled=true;
      try{
        const file=cache.scene.plan.view.key+'-'+(type==='png'?lotName(number):'arene')+'.'+type;
        const bytes=await fieldPackage(cache,type,number,report);
        write(bytes,file,formats[type]);report(file);
      }catch(error){
        report('Export impossible. Relance le relevé pour réessayer.');
        console.error(error);
      }finally{
        busy=false;
        for(const b of buttons)b.disabled=false;
      }
    };
  }
  return {update,open(){panel.open=true;}};
}
