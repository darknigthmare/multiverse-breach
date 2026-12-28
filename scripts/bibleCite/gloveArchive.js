import { gloveModel } from './gloveModel.js';
import { gauntletPattern } from '../../src/game/gauntlet/patterns.js';
import { worldPin } from '../../src/game/gauntlet/insignia.js';
import { rigCode } from '../../src/game/crossingParts.js';

const utf=text=>new TextEncoder().encode(text);
export function gloveCollection(catalogue,number) {
  if(number==='insignes') {
    const seen=new Set(),pins=[];
    for(const member of catalogue)if(!seen.has(member.world)){
      seen.add(member.world);
      pins.push({member,item:member.suits[0],mode:'insignia'});
    }
    return pins;
  }
  if(!Number.isInteger(number)||number<1||number>9)throw Error('Use 1 to 9 or insignes');
  return catalogue.slice((number-1)*9,number*9).flatMap(member=>
    member.suits.map(item=>({member,item,mode:'bench'})));
}

export function gloveArchiveEntry(spec,maps){
  const {member,item,mode}=spec;
  const {style,id,name,world}=member, pin=worldPin(world), guard=gauntletPattern(item);
  if(!guard||id!==guard.id||world!==guard.universe||!pin)throw Error('Mismatched glove operator');
  const label=mode==='insignia'?'insigne':item.guest?'crossover':'nexus';
  const file=label+'-'+id+'.glb';
  const data=gloveModel(item,style,maps,{mode});
  const row={file,id,name,world,style,suit:item.id,rig:rigCode(item.rig),host:item.host,
    pin:[pin.fr,pin.en],guard:[guard.fr,guard.en]};
  return {file,data,row};
}

export function gloveManifest(number,rows,maps) {
  const title=number==='insignes'?'Insignes des vingt-quatre univers originaux':'Gantelets · lot '+number+' sur 9';
  const note=number==='insignes'?[
    'Chaque broche est centrée sur son attache, dans les couleurs Nexus du premier porteur de son univers.',
    'Each pin is centred on its mount, in the Nexus colours of the first operator from that home world.'
  ]:[
    'Les cinq gestes sont des clips de présentation. Chaque mouvement possède huit poses et une clé de fin.',
    'Dans Extinction, la ressource et les délais du geste pilotent le passage de pose en pose.',
    'Les animations de voyants utilisent KHR_animation_pointer. Si le lecteur ignore cette extension, les voyants gardent leur teinte initiale.',
    'The five preview clips use eight poses and an end key each. In Extinction, the actual cooldown controls the gesture.',
    'Viewers that skip KHR_animation_pointer keep the initial indicator colours.'
  ];
  return [
    ['index.json',utf(JSON.stringify({version:1,number,units:'m',up:'+Y',forward:'-Z',rows},null,2)+'\n')],
    ['LIRE.txt',utf([title,'','Multiverse Breach · 1 unité = 1 m · +Y haut / up · −Z avant / forward',...note,
      '','normal.png · normales tangentes / tangent normals',
      'orm.png · occlusion, rugosité, métal / occlusion, roughness, metalness',
      'Les deux textures répétables, également embarquées, modulent les coefficients des matières.',
      'Both tileable maps are also embedded and modulate the material factors.',''].join('\n'))],
    ['normal.png',maps.normal],['orm.png',maps.orm]
  ];
}
