import { watchPrecipitation,watchResolve } from './resolve.js';
import { FrameBudget,initialTier,edgeSmoothingEnabled,rasterSize } from '../graphicsProfile.js';
import { sceneEffects,RELIEF,AIR,REFLECTION } from '../sceneOptics.js';
import { lightPart } from './lanternState.js';
import { buildWatchStreet } from './streets.js';
import { standBudget } from './standBudget.js';
import { shadeStand } from './craftSurface.js';
import { tickStand } from './craftStand.js';
import { buildExhibit,exhibitView } from './roomExhibit.js';
import { buildWatchRoom } from './roomHall.js';
import { roomArticulate } from './roomMotion.js';
import { watchTextures,watchView,watchLight } from './view.js';
import { watchInstances,rasterWatch,watchGBuffer,watchFront } from './software.js';
import { backdropData,shadeWatch } from './shading.js';
import { lightHeights,watchLightField } from './lighting.js';
import { watchReflection } from './reflection.js';
import { buildWatchGL } from './gl.js';

export function watchResolution(w,h,dpr,tier,software,smooth,moving,study=false){
  // Supersample a still exhibit or a desk on small screens. Stop when a
  // gesture is in progress. The performance setting never adds a pass.
  if(study&&!moving&&smooth&&tier.name!=='performance'){
    const k=Math.min(2,(software?791:1048)/Math.max(w,h));
    if(k>1)return [Math.round(w*k),Math.round(h*k)];
  }
  const limit=software?(moving?396:smooth?832:674):2048;
  const ratio=software?1:Math.min(2,dpr||1);
  const target=rasterSize(w*ratio,h*ratio,tier,ratio);
  const k=Math.min(1,limit/Math.max(target.width,target.height));
  return [Math.max(1,Math.round(target.width*k)),Math.max(1,Math.round(target.height*k))];
}

function standResolution(scene,opts,w,h,dpr,software,study,force,data){
  const {tier,smooth,moving}=opts;
  const [width,height]=watchResolution(w,h,dpr,tier,software,smooth,moving,study);
  if(!scene.stand||!study||force||data.gameQuality!=='auto')return [width,height];
  // Small stamps lose entire rows under an aggressive downscale. Keep
  // one screen pixel per CSS pixel up to a 440px long edge, but avoid
  // repeated supersampling on slow devices while the tool is running.
  const longest=Math.max(w,h);
  const minimum=Math.min(longest,440);
  const cap=software&&!opts.still?Math.min(690,Math.max(520,longest)):Infinity;
  const k=Math.max(minimum,Math.min(cap,Math.max(width,height)))/longest;
  return [Math.max(1,Math.round(w*k)),Math.max(1,Math.round(h*k))];
}

export function mountWatchDisplay(host,plan,softOnly=false){
  const doc=host.ownerDocument;
  const street=buildWatchStreet(plan),outside=watchInstances(street);
  const city=watchTextures(street,doc);
  let scene=street,items=outside,textures=city,hall,frameView;
  // The stationary contact field excludes retractable parts. The
  // directional shadow and the reflection follow the current switch.
  textures.zone=watchLightField(scene,plan.lanterns?items.filter(i=>!i.model.when):items);
  const budget=new FrameBudget(),inspection=standBudget();
  let reflection=watchReflection();
  const surface=doc.createElement('canvas'),backup=doc.createElement('canvas');
  let gpu,gl,context,soft,buffer,frame,dirty=true,lastShot='',shadowKey='',lastStill=false,closed=false;
  let previousTier=initialTier('quality'),lastData,orbitKey='',orbitWait=0;
  const reportFailure=error=>{
    host.dataset.fallback=String(error?.message||error).slice(0,320);
    gpu?.dispose();gpu=null;dirty=true;
  };
  function hardware(){
    if(closed||gl?.isContextLost?.())return;
    try{
      gl=surface.getContext('webgl',{antialias:false,alpha:false,depth:true,preserveDrawingBuffer:false});
      if(!gl)throw Error('WebGL');
      gpu=buildWatchGL(gl,scene,textures);
      delete host.dataset.fallback;
      dirty=true;
    }catch(error){reportFailure(error);}
  }
  function lost(event){
    event.preventDefault();
    // WebGL resources become invalid at loss. The city simulation and
    // the step log continue without being tied to either canvas.
    gpu=null;
    host.dataset.fallback='contextlost';
    dirty=true;
  }
  if(!softOnly){
    surface.addEventListener('webglcontextlost',lost);
    surface.addEventListener('webglcontextrestored',hardware);
    hardware();
  }

  // A single canvas and context survive the doorway in either direction.
  // Never leave two copies of the city on the GPU. Static textures are
  // shared on the CPU and the street's contact field survives the visit.
  function changeFloor(room,exhibit=-1){
    if((scene.room||null)===(room||null)&&(scene.exhibit??-1)===exhibit)return;
    gpu?.dispose();
    gpu=null;
    context=soft=null;
    inspection.reset();
    dirty=true;
    lastShot=shadowKey='';
    reflection=watchReflection();
    if(room){
      if(hall?.scene.room!==room){
        const interior=buildWatchRoom(street,room);
        const instances=watchInstances(interior);
        const zone=watchLightField(interior,instances.filter(i=>!i.model.motion),384);
        hall={scene:interior,items:instances,textures:{...city,zone}};
      }
      if(exhibit>=0){
        scene=buildExhibit(hall.scene,exhibit);
        items=watchInstances(scene);
        textures={...city,zone:watchLightField(scene,items,256)};
      }else{
        scene=hall.scene;items=hall.items;textures=hall.textures;
      }
    }else{
      hall=null;scene=street;items=outside;textures=city;
    }
    if(!softOnly)hardware();
  }

  function software(view,light,options){
    if(!context){
      context=backup.getContext('2d',{alpha:false});
      if(!context)throw Error('Watch canvas');
      soft={...textures,backdrop:backdropData(textures.backdrop)};
    }
    const {width:w,height:h}=view;
    const relief=Boolean(options.mask&RELIEF);
    if(!buffer||buffer.w!==w||buffer.h!==h||!!buffer.normals!==relief){
      buffer=watchGBuffer(w,h,relief);
      soft.stand=null;
      frame=context.createImageData(w,h);
    }
    const visible=plan.lanterns&&!scene.room?items.filter(i=>lightPart(i.model.when,options)):items;
    if(scene.stand&&options.steady){
      soft.mirror=null;
      soft.atlas=textures.atlas;
      shadowKey='';
      shadeStand(buffer,visible,view,light,soft,options,scene);
      watchResolve(buffer,frame.data,options.smooth);
      context.putImageData(frame,0,0);
      return {instanced:false,reflection:0,shadow:soft.shadow?.size||0};
    }
    soft.stand=null;
    const turn=plan.lanterns?2*options.index+options.phase:0;
    const key=[scene.revision,turn,options.tier.shadowSize,...light.sun.map(t=>Math.round(t*14))].join();
    if(options.mask&RELIEF&&key!==shadowKey){
      soft.shadow=lightHeights(visible,Math.min(options.tier.shadowSize,640),light.sun,scene.extent);
      shadowKey=key;
    }
    soft.zone=options.phase&&textures.zone.blue||textures.zone;
    soft.atlas=watchFront(textures.atlas,options.mask&RELIEF);
    rasterWatch(buffer,visible,view,light,soft.atlas,102);
    // A stationary view can reuse the same reflection through every wave.
    // While walking, favour the primary projection on the software path.
    soft.mirror=scene.water&&(options.mask&REFLECTION)&&!options.moving
      ?reflection(visible,view,light,soft,options,buffer):null;
    shadeWatch(buffer,view,light,soft,options);
    watchPrecipitation(buffer,view,light,options);
    watchResolve(buffer,frame.data,options.smooth);
    context.putImageData(frame,0,0);
    return {instanced:false,reflection:soft.mirror?.w||0,shadow:options.mask&RELIEF?soft.shadow?.size:0};
  }

  function draw(camera,state,data,now,force=false){
    if(closed)return;
    const {index,phase=0,finish,still,moving,paused,seconds}=state;
    const mask=sceneEffects({dataset:data}),smooth=edgeSmoothingEnabled(mask,data);
    const w=host.clientWidth,h=host.clientHeight;
    if(!w||!h)return;
    changeFloor(state.room,camera.orbit?.index);
    const measuring=scene.stand&&!force&&!still&&!paused;
    const benchTier=measuring?inspection.observe(now,data):null;
    if(scene.stand)tickStand(scene,still?0:camera.orbit.phase||0,!gpu&&!force);
    frameView=camera.orbit?exhibitView(scene,camera.orbit):camera;
    const {yaw,pitch,eye}=frameView;
    if(scene.room&&scene.exhibit==null)roomArticulate(scene,state.turns,state.selected,state.seen,state.solved);
    const live=data.gameSky==='cycle'||Boolean(mask&AIR&&(!scene.room||scene.water));
    const orbit=camera.orbit?[scene.exhibit,yaw,pitch,camera.orbit.zoom].join('|'):'';
    if(orbit!==orbitKey){
      orbitWait=orbit&&orbitKey?now+136:0;
      orbitKey=orbit;
    }
    const study=Boolean(orbit?now>=orbitWait||force:scene.room&&paused);
    const shot=[scene.revision,study,w,h,...eye,yaw,pitch,index,phase,finish,still,moving,mask,smooth,data.gameQuality,data.gameSky,data.gameWeather].join('|');
    const animate=!still&&!paused&&live&&!scene.stand;
    if(!force&&!dirty&&shot===lastShot&&(!animate||(!gpu&&now-lastData<104))){
      if(!animate)budget.last=null;
      return;
    }
    if(!force&&!measuring){
      if(lastStill!==paused||(!gpu&&!moving))budget.last=null;
      previousTier=budget.observe(true,now,data);
      lastStill=paused;
    }
    const tier=force?initialTier('quality'):benchTier||previousTier;
    const opts={tier,mask,smooth,steady:study&&!force&&!still,plane:scene.plane,revision:scene.revision,index,phase,finish,still,moving:moving&&!force,seconds:still?0:seconds};
    const light=watchLight(scene,seconds,still,data);
    for(let i=0;i<2;i++){
      const target=gpu?surface:backup;
      const [width,height]=standResolution(scene,opts,w,h,doc.defaultView?.devicePixelRatio,!gpu,study,force,data);
      if(target.width!==width||target.height!==height){target.width=width;target.height=height;}
      const view=watchView(eye,yaw,pitch,width,height);
      let status;
      if(gpu){
        try{status=gpu.frame(view,light,opts);}
        catch(error){reportFailure(error);continue;}
      }else status=software(view,light,opts);
      if(host.firstChild!==target)host.replaceChildren(target);
      const fields={exhibit:String(scene.exhibit??-1),interior:scene.room?.code||'',backend:gpu?'webgl':'software',quality:tier.name,instanced:status.instanced?'1':'0',
        shadow:String(status.shadow||0),mirror:String(status.reflection||0),effects:String(mask)};
      for(const [key,value] of Object.entries(fields))if(host.dataset[key]!==value)host.dataset[key]=value;
      dirty=force;
      lastShot=shot;
      lastData=now;
      return target;
    }
  }
  function dispose(){
    if(closed)return;
    closed=true;
    surface.removeEventListener('webglcontextlost',lost);
    surface.removeEventListener('webglcontextrestored',hardware);
    gpu?.dispose();gpu=null;
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
    host.replaceChildren();
    backup.width=backup.height=surface.width=surface.height=1;
  }
  return {draw,dispose,scene:street,get active(){return scene;},get frameView(){return frameView;},refresh(){dirty=true;inspection.reset();}};
}
