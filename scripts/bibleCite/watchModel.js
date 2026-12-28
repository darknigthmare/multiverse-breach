import { binary } from './glb.js';
import { colorRgba } from '../../src/game/kart/kart3DMath.js';
import { lightPart } from '../../src/game/watch/lanternState.js';
import { watchLamps } from '../../src/game/watch/lighting.js';
import { surface } from '../../src/game/watch/mesh.js';
import { east,south,rise,spacing } from '../../src/game/watch/streets.js';
import { near,far,watchView } from '../../src/game/watch/view.js';
import { ridgeWidth,ridgeHeight } from '../../src/game/mosaicRidges.js';
import { watches } from '../../src/game/watch/round.js';

const linear=x=>x<=.04045?Math.max(0,x)/12.92:((Math.min(x,1)+.055)/1.055)**2.4;
const axis=([x,y,z])=>{const d=Math.hypot(x,y,z);return [x/d,y/d,z/d];};

function tangent(v,i){
  const du=v[i+16]-v[i+6],dv=v[i+17]-v[i+7],su=v[i+26]-v[i+6],sv=v[i+27]-v[i+7];
  const det=du*sv-dv*su;
  if(Math.abs(det)<1e-10)throw Error('Missing watch UVs');
  const U=[],V=[];
  for(let j=i;j<i+3;j++){
    const a=v[j+10]-v[j],b=v[j+20]-v[j];
    U.push((sv*a-dv*b)/det);
    V.push((du*b-su*a)/det);
  }
  const [a,b,c]=axis([v[i+3],v[i+4],v[i+5]]);
  const dot=U[0]*a+U[1]*b+U[2]*c;
  const [x,y,z]=axis([U[0]-dot*a,U[1]-dot*b,U[2]-dot*c]);
  const sign=(b*z-c*y)*V[0]+(c*x-a*z)*V[1]+(a*y-b*x)*V[2];
  return [x,y,z,sign<0?-1:1];
}

function primitive(gltf,writer,source,group){
  const {triangles,material,sign}=group;
  const count=3*triangles.length,byteStride=sign?60:36;
  const bytes=new Uint8Array(count*byteStride),data=new DataView(bytes.buffer);
  const min=[Infinity,Infinity,Infinity],max=[-Infinity,-Infinity,-Infinity];
  let at=0;
  function put(n){
    if(!Number.isFinite(n))throw Error('Invalid street vertex');
    data.setFloat32(at,n,true);at+=4;
  }
  for(const first of triangles){
    const frame=sign?tangent(source,first):null;
    for(let i=first;i<first+30;i+=10){
      for(let j=0;j<3;j++){
        const p=source[i+j];
        min[j]=Math.min(min[j],p);max[j]=Math.max(max[j],p);put(p);
      }
      const n=axis([source[i+3],source[i+4],source[i+5]]);
      put(n[0]);put(n[1]);put(n[2]);
      const color=group.color;
      for(let j=0;j<3;j++)put(linear(sign?source[i+8]:color?color[j]:source[i+6+j]));
      if(sign){
        put(source[i+6]);put(source[i+7]*2);
        for(const v of frame)put(v);
      }
    }
  }
  const bufferView=writer.view(bytes,{byteStride,target:34962});
  const field=(byteOffset,type,bounds)=>gltf.accessors.push({
    bufferView,byteOffset,count,type,componentType:5126,...bounds
  })-1;
  const attributes={
    POSITION:field(0,'VEC3',{min,max}),NORMAL:field(12,'VEC3'),COLOR_0:field(24,'VEC3')
  };
  if(sign){
    attributes.TEXCOORD_0=field(36,'VEC2');
    attributes.TANGENT=field(44,'VEC4');
  }
  return {attributes,material};
}

export const watchMaps=['albedo','normal','orm','emission'];

function paints(gltf,writer,maps,state){
  const lookup=new Map();
  if(maps){
    gltf.images=watchMaps.map(name=>{
      if(!maps[name]?.length)throw Error('Missing watch surface '+name);
      return {name,mimeType:'image/png',bufferView:writer.view(maps[name])};
    });
    gltf.samplers=[{wrapS:33071,wrapT:33071,minFilter:9987,magFilter:9729}];
    gltf.textures=watchMaps.map((name,source)=>({name,sampler:0,source}));
  }
  function brush(v,i){
    const tag=v[i+9];
    const sign=tag===surface.facade;
    if(sign&&!maps)throw Error('Untextured façade');
    const brass=tag===surface.brass,water=tag===surface.water;
    let color=null,name=tag<0?'Feuillage':sign?'Façades':brass?'Laiton':water?'Bassin':
      tag===surface.wall?'Maçonnerie':tag===surface.planks?'Platelage':tag===surface.paving?'Dallage':'Volume';
    if(tag===surface.lamp){
      color=[v[i+6],v[i+7],v[i+8]];name='Lanterne';
    }else if(tag>=surface.signal){
      const slot=tag>=surface.marker?tag-surface.marker:tag-surface.signal;
      color=state.finish||slot<state.index?[.26,1,.76]:slot===state.index?[1,.794,.295]:[.45,.63,.84];
      name='Vigie '+(slot+1);
    }
    const key=name+(color?color.map(n=>Math.round(255*n)).join('-'):'');
    if(!lookup.has(key)){
      const style={name,doubleSided:true,pbrMetallicRoughness:{
        metallicFactor:brass?.71:0,roughnessFactor:brass?.31:water?.135:.75
      }};
      if(sign){
        style.pbrMetallicRoughness={baseColorTexture:{index:0},metallicRoughnessTexture:{index:2}};
        style.normalTexture={index:1,scale:.46};
        style.occlusionTexture={index:2,strength:.76};
        style.emissiveTexture={index:3};
        style.emissiveFactor=[.49,.32,.174];
      }else if(color)style.emissiveFactor=color.map(n=>linear(n)*.66);
      lookup.set(key,{material:gltf.materials.push(style)-1,sign,color});
    }
    return lookup.get(key);
  }
  return brush;
}

export function cameraRotation(yaw,pitch){
  const c=Math.cos(yaw/2),s=Math.sin(yaw/2),a=Math.cos(pitch/2),b=Math.sin(pitch/2);
  return [c*b,-s*a,s*b,c*a];
}

function lightSurvey(plan,state,point){
  const stops=plan.street;
  return {mode:'lanterns',phase:state.phase??0,colours:['amber','blue'],
    switches:plan.switches.map((tile,i)=>({letter:'ABC'[i],tile,position:point(tile)})),
    bridges:stops.bridges.map(tile=>{
      const site=stops.sites[stops.gates[tile]-1];
      const post=plan.posts.findIndex(p=>p.index===site.index),phase=site.phase;
      return {tile,position:point(tile),station:post+1,phase,closed:lightPart({post,phase},state)};
    })
  };
}

export function watchSurvey(scene,state){
  const {plan}=scene,s=plan.street;
  const point=tile=>[east(tile),s.height[tile]*rise,south(tile)];
  return {
    version:plan.version,world:plan.world,course:scene.track.id,route:plan.slot,par:plan.par,entrance:point(s.initial),
    ...(plan.lanterns?lightSurvey(plan,state,point):{}),
    axes:{east:'+X',up:'+Y',south:'+Z',unit:'metre'},
    title:s.title,ending:s.final,roofs:scene.roofs,grid:{width:ridgeWidth,height:ridgeHeight,spacing,rise,origin:point(0)},
    legend:['void','perimeter','street','landing','bridge','plinth'],
    tiles:Array.from(s.floor),levels:Array.from(s.height),
    posts:plan.posts.map((p,i)=>({
      label:p.name,station:i+1,...(plan.lanterns?{phase:p.phase}:{}),part:watches[p.code].name,code:p.code,landing:point(p.at),
      centre:point(p.centre),floor:p.h,serviced:state.index>i,model:'landmark-'+i,kiosk:'fitting-'+i
    })),
    street:s.tiles.map(tile=>({tile,position:point(tile),neighbours:Array.from(s.neighbours.subarray(tile*4,tile*4+4))})),
    models:scene.models.filter(m=>lightPart(m.when,state)).map(m=>({name:m.name,triangles:m.count/3,instances:m.poses.length}))
  };
}

export function encodeWatchModel(scene,maps,frame){
  const {plan}=scene,{state,camera,light,width,height,object,work}=frame;
  const view=object?camera:watchView(camera.eye,camera.yaw,camera.pitch,width,height);
  const nodes=[],roots=[],lights=[],meshes=[],materials=[];
  const gltf={asset:{version:'2.0',generator:'Multiverse Breach · Ronde des vigies'},
    scene:0,scenes:[{name:plan.world,nodes:roots,extras:work?{}:{
      route:plan.slot,course:scene.track.id,entry:plan.street.initial,place:state.at,level:plan.street.height[state.at],
      completed:state.index,time:light.hour,axes:'X east, Y up, Z south',metresPerTile:spacing,rise
    }}],accessors:[],bufferViews:[],nodes,meshes,materials,
    extensionsUsed:['KHR_lights_punctual'],extensions:{KHR_lights_punctual:{lights}}};
  if(work){
    gltf.asset.generator='Multiverse Breach · Ateliers des vigies';
    gltf.scenes[0].name=work.title;
    gltf.scenes[0].extras={...work.extras,time:light.hour};
  }else if(plan.lanterns&&!object){
    gltf.asset.generator='Multiverse Breach · Ronde des allumeurs';
    Object.assign(gltf.scenes[0].extras,lightSurvey(plan,state,a=>[east(a),plan.street.height[a]*rise,south(a)]));
  }
  if(object){
    gltf.scenes[0].name=plan.world+' · '+object.block.name;
    gltf.scenes[0].extras={world:plan.world,...object.block,unit:'metre',pivot:[0,0,0],time:light.hour};
  }
  const writer=binary(gltf),paint=paints(gltf,writer,maps,state);
  for(const {name,vertices,poses,when} of object?object.parts:work?.models||scene.models){
    if(!lightPart(when,state))continue;
    const groups=new Map();
    for(let i=0;i<vertices.length;i+=30){
      const brush=paint(vertices,i);
      if(!groups.has(brush.material))groups.set(brush.material,{...brush,triangles:[]});
      groups.get(brush.material).triangles.push(i);
    }
    const primitives=[...groups.values()].map(g=>primitive(gltf,writer,vertices,g));
    const mesh=meshes.push({name,primitives})-1;
    const children=[],entry={name,children};
    roots.push(nodes.push(entry)-1);
    work?.node(name,entry,nodes.length-1);
    const roof=scene.roofs?.find(r=>r.name===name);
    if(roof)entry.extras={...roof};
    if(when)entry.extras={...when};
    const slot=/^(?:landmark|fitting|plate)-(\d+)$/.exec(name);
    if(slot&&plan.posts){
      const post=plan.posts[Number(slot[1])];
      entry.extras={label:post.name,...(plan.lanterns?{phase:post.phase}:{}),part:watches[post.code].name,code:post.code,landing:post.at,height:post.h};
    }
    poses.forEach(([x,y,z,rotation,k],i)=>{
      const node={name:name+'-'+(i+1),mesh,translation:[x,y,z]};
      if(rotation)node.rotation=[0,Math.sin(rotation*.5),0,Math.cos(rotation*.5)];
      if(k!==1)node.scale=[k,k,k];
      children.push(nodes.push(node)-1);
    });
  }
  function lamp(name,spec,pose){
    const light=lights.push({name,...spec})-1;
    return nodes.push({name,...pose,extensions:{KHR_lights_punctual:{light}}})-1;
  }
  const lamps=(object||work?.isolate?[]:watchLamps(scene,state.phase)).map(([x,y,z,range,cool],i)=>{
    const tint=colorRgba(cool?scene.paint.mint:scene.paint.amber).slice(0,3).map(linear);
    return lamp('Veilleuse '+(i+1),{type:'point',range,color:tint,intensity:6+29*light.night},{translation:[x,y,z]});
  });
  const [x,y,z]=light.sun;
  lamps.push(lamp('Heure locale',{type:'directional',intensity:3.1-1.6*light.night,color:light.light.map(v=>Math.min(1,v))},
    {rotation:cameraRotation(Math.atan2(-x,z),-Math.asin(y))}));
  roots.push(nodes.push({name:'Éclairage',children:lamps})-1);
  gltf.cameras=[{name:object||work?'Atelier':'Ronde',type:'perspective',
    perspective:{aspectRatio:width/height,yfov:2*Math.atan(height*.5/view.focus),znear:near,zfar:far}}];
  roots.push(nodes.push({name:object?'Vue du bâtiment':work?'Vue de l’atelier':'Vue du marcheur',camera:0,translation:camera.eye,rotation:cameraRotation(camera.yaw,camera.pitch)})-1);
  work?.finish(gltf,writer);
  return writer.finish();
}
