import { binary } from './glb.js';
import { gloveMesh } from './gloveGeometry.js';
import { gloveClips,localPose } from './gloveClips.js';
import { gauntletPattern } from '../../src/game/gauntlet/patterns.js';
import { worldPin } from '../../src/game/gauntlet/insignia.js';
import { gauntletModel } from '../../src/game/gauntlet/model.js';
import { gauntletPose } from '../../src/game/gauntlet/motion.js';
import { gauntletPalette } from '../../src/game/gauntlet/foundry.js';
import { gauntletSurface } from '../../src/game/gauntlet/finish.js';

const linear=x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4;
function pbr(entry) {
  const values=entry.colour.map(linear);
  return {...entry,baseColorFactor:[...values,1],emissiveFactor:values.map(x=>Math.min(1,x*entry.emission))};
}

function embed(gltf,writer,images){
  gltf.images=['normal','orm'].map(name=>{
    if(!images[name]?.length)throw Error('Missing glove map '+name);
    return {name,mimeType:'image/png',bufferView:writer.view(images[name])};
  });
  gltf.textures=[{source:0},{source:1}];
}

export function gloveModel(item,style,images,options={}) {
  const pattern=gauntletPattern(item);
  const model=gauntletModel(item,style);
  if(!pattern||!model)throw Error('Missing original gauntlet fitting');
  const pin=worldPin(pattern.universe);
  const isolated=options.mode==='insignia';
  if(isolated){
    const part=model.parts.find(o=>o.name==='insignia');
    model.parts=[{...part,parent:-1,pivot:[0,0,0]}];
  }
  const {phase='idle',frame=0,skin,colour}=options;
  const sample=gauntletPose(model,phase,frame);
  if(!sample||!Number.isInteger(frame)||frame<0||frame>7)throw Error('Invalid pose');
  const palette=gauntletPalette(item,skin,colour);
  const colourAt=state=>gauntletSurface(item,palette,state).map(pbr);
  const finish=colourAt(sample);
  const root={name:isolated?pin.fr:pattern.fr,children:[]};
  const gltf={
    asset:{version:'2.0',generator:'Multiverse Breach · Gantelets'},
    scene:0,scenes:[{nodes:[0]}],nodes:[root],meshes:[],materials:[],accessors:[],bufferViews:[],
    extras:{units:'m',up:'+Y',forward:'-Z',heroId:item.heroId,suit:item.id,universe:item.universe,
      host:item.host,rig:item.rig,mark:item.mark,style,phase,frame,finish:item.finish,
      guard:{fr:pattern.fr,en:pattern.en,curve:pattern.curve,inset:pattern.inset},
      pin:{fr:pin.fr,en:pin.en},part:isolated?'insignia':'gauntlet'}
  };
  const writer=binary(gltf), panels=new Map();
  embed(gltf,writer,images);
  function paint(index) {
    if(!panels.has(index)){
      const f=finish[index];
      const pbrMetallicRoughness={
        baseColorFactor:f.baseColorFactor,roughnessFactor:f.rough,metallicFactor:f.metal,
        metallicRoughnessTexture:{index:1}
      };
      panels.set(index,gltf.materials.push({
        name:f.key,pbrMetallicRoughness,normalTexture:{index:0,scale:f.grain*.64},
        occlusionTexture:{index:1},emissiveFactor:f.emissiveFactor,
        extras:{thin:f.thin,tint:index}
      })-1);
    }
    return {material:panels.get(index)};
  }
  for(const [i,group] of model.parts.entries()){
    const mesh=gloveMesh(gltf,writer,group,paint);
    const parent=gltf.nodes[1+group.parent];
    if(!parent.children)parent.children=[];
    const extras={layer:group.layer,pivotCM:group.pivot};
    const node={name:group.name,mesh,...localPose(sample.pose[i]),extras};
    parent.children.push(gltf.nodes.push(node)-1);
  }
  if(!isolated)gloveClips(gltf,writer,model,panels,colourAt);
  return writer.finish();
}
