// The race simulation, start arch, practice strip and countdown all read the
// same open interval. A release followed by a fresh press is a legal recovery.
export const startTime=2.6,launchEarly=.72,launchLate=.18;
export const inLaunchWindow=t=>t<launchEarly&&t>launchLate;
export function catchLaunch(state,manualAccel,brake){
  return !!manualAccel&&!brake&&(!!state.startBoostWindow||!state.launchHeld&&inLaunchWindow(state.countdown));
}

const idle='#284260',red='#ff5b50',yellow='#ffbd48',green='#72ffe0';
const signal=(id,col,n,fr,en)=>Object.freeze({id,col,n,fr,en});
const signals={
  lightsOut:signal('off',idle,0,'',''),
  one:signal('one',red,1,'Prêt ?','Ready?'),
  two:signal('two',red,2,'Attends le vert','Wait for green'),
  three:signal('three',red,3,'Attends le vert','Wait for green'),
  release:signal('release',yellow,3,'Relâche','Release'),
  go:signal('go',green,3,'Accélère !','Accelerate!'),
  hold:signal('hold',green,3,'✓ Maintiens','✓ Hold'),
  late:signal('late',yellow,1,'Trop tard','Too late'),
  clear:signal('clear',green,3,'Partez !','Go!'),
  finish:signal('finish','#fff4cc',3,'Arrivée','Finish')
};
export function launchSignal(state){
  const t=state.countdown;
  if(state.finished)return signals.finish;
  if(!(t>0))return state.time>=0&&state.time<.95&&(!state.practice||state.launchLesson)?signals.clear:signals.lightsOut;
  if(state.startBoostWindow)return signals.hold;
  if(t<=launchLate)return signals.late;
  if(state.launchHeld)return signals.release;
  if(inLaunchWindow(t))return signals.go;
  return t>2?signals.one:t>1?signals.two:signals.three;
}

// The diagonal shoulders leave space above the steering controls on mobile.
// A moving needle and an engraved interval also convey timing without colour.
export function launchPanel(ctx,state,width,height,centerY){
  const light=launchSignal(state);
  const sx=Math.min(1.25,width/495,height/310);
  const y=Math.min(height-60*sx,Math.max(58*sx,centerY));
  ctx.save();
  ctx.fillStyle='rgba(0,5,15,.18)';ctx.fillRect(0,0,width,height);
  ctx.translate(width/2,y);ctx.scale(sx,sx);
  function block(x,y,w,h,tint){
    ctx.fillStyle=tint;ctx.fillRect(x,y,w,h);
  }
  function disk(x,y,r,fill){
    ctx.fillStyle=fill;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();
  }
  const navy='#0a1a2a',pearl='#fff6d2';
  block(-116,-40,232,80,'#031222ec');
  block(-122,-34,244,66,'#031222f2');
  block(-117,-34,234,64,navy);
  block(-114,-39,228,2,'#83adc5');
  block(-114,36,228,3,light.col);
  for(const sign of [-1,1])for(let n=0;n<3;n++)for(let j=0;j<2;j++){
    block(sign>0?93+n*7:-100-n*7,-31+j*7,7,7,(j+n)%2?pearl:'#142d47');
  }
  for(let n=0;n<3;n++){
    const x=-39+36*n;
    disk(x,-15,14,'#49647a');
    disk(x,-15,12,'#001122');
    disk(x,-15,9,n>=light.n?idle:light.col);
    if(n<light.n)disk(x-2,-18,3,pearl);
  }
  ctx.textAlign='center';ctx.textBaseline='middle';
  ctx.font='900 48px system-ui, sans-serif';ctx.fillStyle=pearl;
  ctx.fillText(String(Math.ceil(state.countdown)),-84,5);
  ctx.fillStyle=light.col;ctx.font='800 16px system-ui, sans-serif';
  ctx.fillText(light[state.lang==='en'?'en':'fr'],18,13,170);
  const offset=t=>Math.max(-102,Math.min(102,102-t/startTime*204));
  block(-102,27,204,5,idle);
  block(offset(launchEarly),27,offset(launchLate)-offset(launchEarly),5,green);
  const needle=offset(state.countdown);
  block(needle-3,24,6,11,'#081622');
  block(needle-1.5,23,3,12,pearl);
  ctx.restore();
}
