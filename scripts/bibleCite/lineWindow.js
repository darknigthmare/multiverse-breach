// The atlas owns the overview and its zoom. The close camera samples the
// unscaled 2880 × 1800 canvas so a map click never replaces the ride state.
export function installLineWindow({
  table,boardCityShuttle,stepCityShuttle,stopCell,stopPin,paintStation,
  paintCityCar,paintCityStops,paintShuttlePath,MOSAIC_PERSON_FOOT_OFFSET
}){
  const $=id=>document.getElementById(id);
  const routes=new Map(table);
  // A static exhibition line has no runs, rewards or access to a save.
  let current;
  function view(){
    const world=$('world').textContent;
    const card=routes.get(world);
    const opened=$('open').getAttribute('aria-pressed')==='true';
    if(!card)return null;
    if(current?.room.universe===world && current.layout===opened)return current;
    const [id,edition,name,car,coda,passengers,palette,stamp,stops,gate,...walls]=card;
    const story={name,car,coda,passengers};
    const service={id,record:{done:3},open:true,story,
      plan:{world,edition,story,palette,stamp},
      stops:stops.map(([code,x,y,fr,en])=>({code,x,y,fr,en}))};
    const room={id,universe:world,service,worldW:$('plan').width,worldH:$('plan').height};
    const obstacles=walls.filter((_,i)=>!(opened && i===gate)).map(([x,y,w,h])=>({x,y,w,h}));
    return current={room,layout:opened,obstacles};
  }
  const stages=['project1','project2','both','running'];
  const colSize=stopCell.map(n=>n*2);
  const pin=stopPin.map(n=>n*2);
  function stationSheet(line){
    const out=document.createElement('canvas');
    out.width=colSize[0]*line.stops.length;out.height=colSize[1]*stages.length;
    const c=out.getContext('2d');
    for(const [row,done] of [1,2,3,3].entries()){
      const branch={...line,record:{done},open:row===3};
      for(let i=0;i<line.stops.length;i++){
        c.save();c.translate(i*colSize[0]+pin[0],row*colSize[1]+pin[1]);c.scale(2,2);
        paintStation(c,branch,i);c.restore();
      }
    }
    return out;
  }
  function lineCard(line){
    return {
      id:line.id,world:line.plan.world,edition:line.plan.edition,...line.story,
      stops:line.stops,columns:line.stops.map(s=>s.code),rows:stages,cell:colSize,anchor:pin,
      origin:'top-left',footOffset:MOSAIC_PERSON_FOOT_OFFSET
    };
  }

  function download(name,blob){
    if(!blob){$('line-reading').textContent='Export impossible. Réessaie après avoir libéré de la mémoire.';return;}
    const a=document.createElement('a');
    a.download=name;a.href=URL.createObjectURL(blob);a.click();
    setTimeout(()=>URL.revokeObjectURL(a.href),4000);
  }
  const follow=(value,width,total)=>Math.round(Math.max(0,Math.min(value-width/2,total-width)));
  const label=s=>s.code+' · '+s.fr;

  function setupShuttle(paper,load){
    const panel=$('line-book'),canvas=$('line-stage'),c=canvas.getContext('2d');
    const reading=$('line-reading'),pause=$('line-pause');
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    const narrow=matchMedia('(max-width: 560px)');
    let line,room,layout,state,frame=0,last=null,paused=false,here;
    const ride=()=>state?.destination?.ride;
    function paint() {
      if(!line||!panel.open)return;
      const active=ride(),person=state.player;
      const width=narrow.matches?540:1000,height=narrow.matches?376:500;
      if(canvas.width!==width){canvas.width=width;canvas.height=height;}
      const x=follow(person.x,width,room.worldW),y=follow(person.y,height,room.worldH);
      c.fillStyle='#061322';c.fillRect(0,0,width,height);
      c.drawImage(paper,x,y,width,height,0,0,width,height);
      const mask=$('street-light').open?Number($('street-light').dataset.effects)||0:0;
      c.save();c.translate(-x,-y);
      const time=reduced.matches?0:(active?.ms||0)/1000;
      paintCityStops(c,line,active,time,mask);
      paintCityCar(c,line,active||{heading:'R',coast:0,wait:1},person,reduced.matches,mask);
      c.restore();
      // Inset follows the exact remaining corners of the current leg.
      const sx=(width===540?102:144)/room.worldW,sy=sx;
      const u=width-room.worldW*sx-14,v=14;
      c.save();
      c.fillStyle='#07111edb';c.fillRect(u-5,v-5,room.worldW*sx+10,room.worldH*sy+10);
      for(const s of line.stops){
        c.fillStyle=s.code===here?.code?'#fff5b4':'#b0a7d2';
        c.fillRect(u+s.x*sx-1.6,v+s.y*sy-1.6,3.2,3.2);
      }
      paintShuttlePath(c,state,u,v,sx,sy);
      c.fillStyle='#ffcb6b';c.beginPath();c.arc(u+person.x*sx,v+person.y*sy,3,0,Math.PI*2);c.fill();
      c.restore();
    }
    function status(problem=false){
      const active=ride();
      pause.disabled=!active;
      pause.textContent=paused?'Reprendre':'Pause';
      const note=problem?'Trajet interrompu. Change de destination.':
        active?.wait ? (paused?'Pause · ':'Halte · ')+label(here) :
          active ? (paused?'Pause · ':'')+
          (active.stops.length===6?(active.index+1)+'/6 · ':'')+label(active.station) : label(here);
      if(reading.textContent!==note)reading.textContent=note;
      const code=active?.wait?here.code:active?.station.code||here.code;
      if(canvas.dataset.stop!==code){
        canvas.dataset.stop=code;
        for(const b of $('line-marks').children)b.setAttribute('aria-pressed',String(b.value===code));
      }
      canvas.dataset.state=paused?'paused':active?'riding':'arrived';
    }
    function tick(now){
      frame=0;
      if(!panel.open||!ride()||paused||document.hidden){last=null;return;}
      const result=stepCityShuttle(state,room,line,last===null?0:now-last);
      last=now;
      if(result?.arrival)here=result.arrival;
      paint();
      if(result?.arrival||result?.end||(!ride()?.wait&&state.atPlatform)){
        status(result?.blocked);
        state.atPlatform=!!ride()?.wait;
      }
      if(ride())frame=requestAnimationFrame(tick);
    }
    function schedule(){
      last=null;
      if(frame)cancelAnimationFrame(frame);
      frame=0;
      if(panel.open&&ride()&&!paused&&!document.hidden)frame=requestAnimationFrame(tick);
    }
    function go(code){
      if(!line)return;
      paused=false;
      const ok=boardCityShuttle(state,room,line,code);
      paint();status(!ok);schedule();
    }
    function reset(){
      here=line.stops.at(-1);
      state={player:{x:here.x,y:here.y},keys:{},obstacles:load().obstacles,npcs:[]};
      paused=false;
      delete canvas.dataset.stop;
      paint();status();schedule();
    }
    function refresh(){
      if(!panel.open){schedule();return;}
      const next=load();
      if(!next?.room)return;
      if(room===next.room&&layout===next.layout){paint();if(!frame)schedule();return;}
      ({room,layout}=next);
      line=room.service;
      $('line-name').textContent=line.story.name[0];
      $('line-coda').textContent=line.story.coda[0];
      $('line-marks').replaceChildren(...line.stops.map(s=>{
        const b=document.createElement('button');
        b.type='button';b.title=label(s);b.setAttribute('aria-label',label(s));
        const code=document.createElement('b'),name=document.createElement('span');
        code.textContent=s.code;name.textContent=s.fr;
        b.replaceChildren(code,name);b.value=s.code;b.onclick=()=>go(s.code);
        return b;
      }));
      reset();
    }
    pause.onclick=()=>{if(ride()){paused=!paused;status();schedule();}};
    $('line-full').onclick=()=>go('tour');
    $('line-reset').onclick=reset;
    $('line-frame').onclick=()=>{
      if(!line)return;
      const name=room.id+'-navette.png';
      canvas.toBlob(blob=>download(name,blob));
    };
    $('line-stops').onclick=()=>{
      if(!line)return;
      const name=room.id+'-arrets.png';
      stationSheet(line).toBlob(blob=>download(name,blob));
    };
    $('line-desc').onclick=()=>download(room.id+'-ligne.json',new Blob(
      [JSON.stringify(lineCard(line),null,2)],{type:'application/json'}));
    panel.ontoggle=refresh;
    document.addEventListener('visibilitychange',schedule);
    narrow.addEventListener('change',paint);
    if(new URLSearchParams(location.search).has('line'))panel.open=true;
    return refresh;
  }

  const refresh=setupShuttle($('plan'),view);
  // Drawing the overview also writes its accessible route description.
  // Refresh for changes of district, lighting, routes and shortcuts.
  const observer=new MutationObserver(refresh);
  observer.observe($('route'),{childList:true});
  observer.observe($('world'),{childList:true});
  refresh();
}
