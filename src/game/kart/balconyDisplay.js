import { FrameBudget,initialTier } from '../graphicsProfile.js';
import { retroCoach } from './kartCoachArt.js';
import { buildCoachMesh } from './kartCoachwork.js';
import { BalconyRenderer,balconyArch,balconyInk } from './balconyArch.js';

export function balconyMap(c,lap){
  const {track,player}=lap.engine;
  const dot=(x,y,r,ink)=>{
    c.fillStyle=ink;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill();
  };
  c.save();
  c.setTransform(c.canvas.width/960,0,0,c.canvas.height/540,0,0);
  c.clearRect(0,0,960,540);
  c.lineCap=c.lineJoin='round';
  c.beginPath();
  for(const [i,p] of track.waypoints.entries()){
    if(i)c.lineTo(p.x,p.y);else c.moveTo(p.x,p.y);
  }
  c.closePath();
  c.strokeStyle='#04142d';c.lineWidth=44;c.stroke();
  c.strokeStyle='#839fb2';c.lineWidth=13;c.stroke();
  for(const gate of lap.gates){
    const checked=lap.marks[gate.id];
    const ink=checked?(checked.points?'#80ecb9':'#ff8681'):balconyInk[gate.lane+1];
    if(gate===lap.target)dot(gate.x,gate.y,43,'#fff6da');
    dot(gate.x,gate.y,31,'#03152c');
    dot(gate.x,gate.y,21,ink);
  }
  if(lap.ghost){
    dot(lap.ghost.x,lap.ghost.y,33,'#153e62');
    dot(lap.ghost.x,lap.ghost.y,21,'#b1fdff');
  }
  c.translate(player.x,player.y);c.rotate(player.angle);
  c.beginPath();
  c.moveTo(48,0);c.lineTo(-34,36);c.lineTo(-20,0);c.lineTo(-34,-36);c.closePath();
  c.lineWidth=19;c.strokeStyle='#02152c';c.stroke();c.fillStyle='#fffbdb';c.fill();
  c.restore();
}

export function balconyDisplay(refs,lap,options,lost){
  const {world,flat}=refs;
  const doc=flat.ownerDocument,win=doc.defaultView;
  const canvas=flat.getContext('2d',{alpha:false});
  const data=doc.documentElement.dataset;
  const coach=data.gameCoachwork!=='0'?buildCoachMesh:null;
  if(coach)lap.engine.coachView=retroCoach(lap.engine);
  const budget=new FrameBudget();
  let view=['2d','overview'].includes(options.camera)?options.camera:'chase';
  let renderer=null,fallback=false,dead=false,last=-1;
  function failed(){
    if(fallback||dead)return;
    fallback=true;
    renderer?.dispose();renderer=null;
    view='2d';
    lost();
  }
  function draw(now,still=false){
    return lap.draw(engine=>{
      if(view!=='2d'){
        world.hidden=false;flat.hidden=true;
        try{
          if(!renderer){
            renderer=new BalconyRenderer(world,{
              quality:options.quality,coach,onContextLost:failed,onError:failed
            });
          }
          if(last>lap.frames||last<0)renderer.camera=null;
          renderer.setCameraMode(view);
          if(still)renderer.budget.interrupt();
          renderer.draw(engine,Math.max(0,lap.frames-last)/60);
          last=lap.frames;
          return world;
        }catch{failed();}
      }
      world.hidden=true;flat.hidden=false;
      const profile=still?initialTier(data.gameQuality):budget.observe(true,now,data);
      if(still)budget.last=null;
      const width=(flat.clientWidth||960)*(win.devicePixelRatio||1);
      const size=Math.max(20,Math.ceil(Math.min(72,width/16)*profile.scale));
      if(flat.width!==size*16||flat.height!==size*9){
        flat.width=16*size;flat.height=9*size;
      }
      canvas.setTransform(size/60,0,0,size/60,0,0);
      canvas.clearRect(0,0,960,540);
      engine.drawRaceCameraBackdrop(canvas);
      engine.drawRearRoad(canvas,true);
      balconyArch(canvas,engine);
      engine.drawRearPlayerKart(canvas);
      engine.drawSlipstreamWindLines(canvas);
      return flat;
    });
  }
  return {
    draw,
    get view(){return view;},
    get fallback(){return fallback;},
    cycle(){
      if(fallback)return;
      view=view==='chase'?'overview':view==='overview'?'2d':'chase';
      last=-1;
    },
    dispose(){dead=true;renderer?.dispose();renderer=null;}
  };
}
