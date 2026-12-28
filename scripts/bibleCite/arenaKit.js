import { watchInstances,watchGBuffer } from '../../src/game/watch/software.js';
import { watchView } from '../../src/game/watch/view.js';
import { paintQuarter } from '../../src/game/extinctionWard/software.js';
import { frontageAtlas } from '../../src/game/kart/kartFrontageArt.js';
import { quarterStreet } from '../../src/game/extinctionWard/street.js';
import { lotPieces } from './arenaOptics.js';
import { quarterSheet } from './arenaPaper.js';
import { arenaLayers } from './arenaLayers.js';
import { arenaSurvey,encodeArena } from './arenaModel.js';
import { watchSurfaces } from './watchKit.js';
import { packPatternArchive } from '../bibleCostumes/packPatterns.js';
import { png,sheet } from './sheets.js';

export function arenaFrame(state,canvas,cache,doc=document){
  const {arena}=state;
  const reused=cache?.scene.plan.world===arena.universe;
  const scene=reused?cache.scene:quarterStreet(arena,arena.universe);
  const atlas=reused?cache.atlas:frontageAtlas(scene.track,doc);
  const flags=doc.documentElement.dataset;
  const still=flags.gameMotion==='reduced'||!!globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const {width,height}=canvas;
  const survey=arenaSurvey(scene,state,width,height,{...flags,still});
  const instances=reused?cache.instances:watchInstances(scene);
  const {sun:[x,y,z]}=survey.data.light;
  const air={...survey.data.light,sun:[x,-z,y]};
  return {scene,arena,survey,atlas,instances,air,canvas,mask:Number(flags.gameEffects)||0};
}

// One reusable supersampled plate. Only the lot and its own stairs are
// present. Transparent pixels preserve the silhouette for later layering.
export function lotPainter(width,doc=document){
  const w=width*2,h=w*9/16;
  const buffer=watchGBuffer(w,h),raw=sheet(doc,w,h),target=sheet(doc,w/2,h/2);
  const rc=raw.getContext('2d'),image=rc.createImageData(w,h),c=target.getContext('2d');
  c.imageSmoothingEnabled=true;
  c.imageSmoothingQuality='high';
  return (frame,number)=>{
    const {scene,instances,survey,atlas,air,mask}=frame;
    const {lens}=survey.data.street[number-1],lot=scene.plan.lots[number-1];
    const view=watchView(lens.eye,lens.yaw,lens.pitch,w,h);
    view.focus=h*.5/Math.tan(lens.yfov*.5);
    const pieces=lotPieces(instances,lot);
    paintQuarter(buffer,{atlas,instances:pieces},view,air,mask);
    image.data.set(buffer.rgba);
    rc.putImageData(image,0,0);
    c.clearRect(0,0,width,h/2);
    c.drawImage(raw,0,0,width,h/2);
    return target;
  };
}

function notes(data){
  return [
    data.world+' · Zone d’Extinction',data.mission+' · '+data.sky,
    'Unité du GLB en mètres. X vers l’est, Y vers le haut et Z vers le sud.',
    'Le plan du jeu emploie X vers l’est et Y vers le nord. Une position de jeu (x, y, hauteur) devient (x, hauteur, −y).',
    '',
    'arene.glb conserve la rue, le sol et les obstacles à l’instant du relevé. Chaque groupe peut être masqué séparément.',
    'La caméra FPS correspond à la vue du joueur. Les caméras R01 à R14 regardent les maquettes depuis le belvédère.',
    'La caméra « Tour des quatorze adresses » effectue une révolution en 28 secondes. Lance le clip du même nom.',
    'Les acteurs, le ciel, les reflets mobiles, les effets de combat et les caustiques restent dans le moteur. vue.png garde la scène jouée.',
    'plan.svg et arene.json donnent les adresses, les obstacles, les objectifs et les angles de prise de vue.',
    'Les cartes ORM contiennent l’occlusion en rouge, la rugosité en vert et le métal en bleu.',
    '',
    'Chaque calque 1 280 × 720 comprend son socle et son accès. Le cadre et le numéro sont ceux de la caméra correspondante.',
    ...data.street.map(s=>lotName(s.number)+'.png  ·  '+s.label.join(' / '))
  ].join('\n')+'\n';
}
export const lotName=number=>'rue-'+String(number).padStart(2,'0');

export async function fieldPackage(frame,format,number,report=()=>{},doc=document){
  const {survey,scene,canvas,arena}=frame,{data,base}=survey;
  const text=s=>new TextEncoder().encode(s);
  if(format==='svg')return text(quarterSheet(scene,data));
  if(format==='png')return png(lotPainter(1280,doc)(frame,number));
  const entries=format==='zip'?[]:null;
  if(entries){
    entries.push(['vue.png',await png(canvas)],['plan.svg',text(quarterSheet(scene,data))],
      ['arene.json',text(JSON.stringify(data,null,2))],['guide.txt',text(notes(data))]);
  }
  report('Matières des façades et du sol');
  const fronts=await watchSurfaces(scene.track,doc,entries);
  const maps=await arenaLayers(arena,data.floor.boxes,base.ranges,entries,doc);
  const model=encodeArena(scene,survey,fronts,maps);
  if(!entries)return model;
  entries.push(['arene.glb',model]);
  const paint=lotPainter(1280,doc);
  for(const s of data.street){
    report('Maquette '+s.number+' / 14');
    entries.push([lotName(s.number)+'.png',await png(paint(frame,s.number))]);
  }
  return packPatternArchive(entries);
}
