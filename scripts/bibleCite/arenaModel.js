import { extinctionRamparts } from '../../src/game/extinctionWorld.js';
import { extinctionGeometry,EXTINCTION_SUN } from '../../src/game/extinctionGeometry.js';
import { extinctionFocalLength } from '../../src/game/extinctionPerspective.js';
import { fieldProfile,fieldLight } from '../../src/game/extinctionSky.js';
import { encodeWatchModel } from './watchModel.js';
import { addTerrain } from './arenaGeometry.js';
import { quarterShots,addStreetViews } from './arenaOptics.js';

// Snapshot of the live mission. Keep the untransformed floor coordinates
// and actual shutters, even if a link or the second core has just opened.
export function arenaSurvey(scene,state,width,height,settings={}){
  const {arena,px,py,angle,jumpHeight=0}=state;
  if(!arena.universe||arena.universe!==scene?.plan.world)throw Error('Choose a local field');
  const profile=fieldProfile(arena);
  const air=settings.gameEffects==='15'?fieldLight(profile,state.t,settings.still,settings):{
    light:[1,1,1],hour:12,sun:EXTINCTION_SUN,haze:profile.haze,night:0,weather:null
  };
  const [a,b,c]=air.sun;
  const light={...air,sun:[a,c,-b]};
  const camera={eye:[px,arena.eyeHeight+jumpHeight,-py],yaw:angle,pitch:0,
    width,height,focus:extinctionFocalLength(width)};
  const boxes=[...arena.obstacles,...extinctionRamparts(arena,true)];
  const base=extinctionGeometry(arena,boxes,true);
  const outline=quarterShots(scene);
  const data={
    version:1,world:scene.plan.world,course:scene.track.id,mission:arena.id,
    time:light.hour,tick:state.t,sky:settings.gameEffects==='15'?settings.gameSky:'standard',
    climate:air.weather,style:scene.plan.trim,accent:arena.accent,light,camera,
    unit:'metre',axes:'X east, Y up, Z south',
    floor:{axes:'X east, Y north, height up',minX:arena.minX,maxX:arena.maxX,minY:arena.minY,maxY:arena.maxY,
      boxes,gates:arena.gates,circles:arena.circles},
    geometry:{inside:base.data.length/24,outside:scene.count/3},
    street:outline
  };
  return {base,data};
}

// Reuse the City's glTF writer for the street, then add a separate set of
// ground and cover meshes with native FPS UVs, lights and focal length.
export function encodeArena(scene,survey,facades,maps){
  const {data,base}=survey,{world,light,camera,street,mission}=data;
  const {width,height,focus}=camera;
  const work={
    title:world+' · '+mission,models:scene.models,isolate:true,
    extras:{world,mission,unit:data.unit,axes:data.axes,style:data.style,tick:data.tick,
      geometry:data.geometry,street:street.map(s=>({stop:s.number,label:s.label,category:s.category}))},
    node(name,entry){
      const address=street.find(s=>s.nodes.some(p=>p.model===name));
      if(address&&!name.startsWith('plant-')){
        entry.extras={label:address.label,stop:address.number,category:address.category};
      }
    },
    finish(gltf,writer){
      gltf.asset.generator='Multiverse Breach · Extinction';
      const roots=gltf.scenes[0].nodes;
      const children=roots.splice(0,scene.models.length);
      roots.unshift(gltf.nodes.push({name:'Rue',children})-1);
      const entry=gltf.nodes.find(n=>n.camera===0);
      entry.name='Vue du joueur';
      gltf.cameras[0].name='FPS';
      Object.assign(gltf.cameras[0].perspective,{yfov:2*Math.atan(height*.5/focus),znear:.025,zfar:86});
      addTerrain(gltf,writer,base,maps,data.accent);
      addStreetViews(gltf,writer,street);
    }
  };
  return encodeWatchModel(scene,facades,{state:{},camera,width,height,light,work});
}
