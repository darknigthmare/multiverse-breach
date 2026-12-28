import { png, sheet } from './sheets.js';
import { workshopKit } from './workshopKit.js';
import { frontageAtlas,frontageMaps,facadeWidth,facadeHeight } from '../../src/game/kart/kartFrontageArt.js';
import { racePanorama } from '../../src/game/kart/kartPanorama.js';
import { watchLight } from '../../src/game/watch/view.js';
import { paintWatchMap,watchCrest } from '../../src/game/watch/map.js';
import { encodeWatchModel,watchSurvey,watchMaps } from './watchModel.js';
import { packPatternArchive } from '../bibleCostumes/packPatterns.js';

export { png, sheet };

export function watchSurfacePlane(p,bytes,key){
  const size=facadeWidth*facadeHeight*4;
  if(bytes.length!==size*2||p.length!==size||!watchMaps.includes(key))throw Error('Invalid watch atlas');
  if(key==='albedo'){p.set(bytes.subarray(0,size));return;}
  for(let i=0,k=size;i<size;i+=4,k+=4){
    const glow=bytes[k+3];
    if(key==='orm'){
      p[i]=bytes[k+2];
      p[i+1]=Math.round(181-.21*glow);
      p[i+2]=0;
    }else if(key==='normal'){
      const x=(bytes[k]-128)/127,y=(bytes[k+1]-128)/127;
      p[i]=bytes[k];p[i+1]=256-bytes[k+1];
      p[i+2]=128+127*Math.sqrt(Math.max(0,1-x*x-y*y));
    }else{
      for(let j=0;j<3;j++)p[i+j]=Math.round(bytes[i+j]*glow/255);
    }
    p[i+3]=255;
  }
}

function notes(data,lang){
  const fr=lang==='fr',k=fr?0:1,t=(a,b)=>fr?a:b;
  const lines=[
    data.world+' · '+data.title[k],data.ending[k],'',
    t('L’unité du GLB est le mètre. Les coordonnées suivent X vers l’est, Y vers le haut et Z vers le sud.',
      'GLB units are metres. X points east, Y up, Z south.'),
    t('Les copies d’un groupe partagent un maillage. Rends la copie indépendante avant d’en modifier les sommets.',
      'Copies in one group share geometry. Make a copy independent before editing its vertices.'),
    t('Chaque case mesure 4 m. Un palier ajoute 0,88 m, en quatre marches. Dans le JSON, les voisins sont classés nord, est, sud, ouest. La valeur −1 marque un bord fermé.',
      'Each square spans 4 m. One landing rises 0.88 m in four steps. JSON neighbours are listed north, east, south, west. A value of −1 marks a closed edge.'),
    t('Les quatre cartes de façade sont intégrées au modèle. ORM utilise le rouge pour l’occlusion, le vert pour la rugosité et le bleu pour le métal.',
      'Four facade textures are embedded. ORM uses red for occlusion, green for roughness and blue for metallic.'),
    t('La lumière et la caméra sont fixes. Le vent, les particules, les reflets du moteur et les commandes restent dans la page jouable.',
      'Lights and camera are fixed. Wind, particles, engine reflections and controls remain in the playable page.'),''
  ];
  if(data.mode==='lanterns'){
    lines.push(t('Ronde des allumeurs','Lamplighter rounds')+' · '+data.colours[data.phase],
      t('Chaque levier inverse la flamme. Une croix lumineuse signale une passerelle fermée. Une vigie réparée maintient ses passages ouverts pour les deux couleurs.',
        'Each switch reverses the flame. A light cross marks a closed bridge. A repaired post keeps its crossings open to both colours.'),
      t('Pour les calques, isole le socle, le bras articulé, la poignée et la lentille. La lentille ambre est ronde, la bleue en losange. Conserve les croix indépendantes des arches.',
        'Separate the base, pivoting arm, handle and lens. The amber lens is round, the blue lens diamond-shaped. Keep the crosses separate from the arches.'));
    for(const s of data.switches)lines.push(s.letter+' · '+s.position.join(' / ')+' m');
    lines.push('');
  }
  for(const p of data.posts){
    lines.push(p.station+' · '+p.label[k]+' · '+p.part[k]+(data.colours?' · '+data.colours[p.phase]:''),
      p.model+' + '+p.kiosk+' · '+p.landing.join(' / ')+' m',
      t('Pour un sprite indépendant, conserve le profil et les ouvertures de la maquette. Place le pivot au centre du socle. Isole le pupitre, les parties mobiles et les points lumineux. Prévois une passe opaque et une passe émissive sur fond transparent.',
        'For a separate sprite, preserve the silhouette and openings of the model. Centre the pivot at the foot of the plinth. Separate the control desk, moving parts and light sources. Supply opaque and emissive passes with transparent backgrounds.'),'');
  }
  lines.push(t('Autour du quartier','District perimeter'),'');
  for(const roof of data.roofs){
    const deck=[];
    if(roof.outbound)deck.push(t('balcon d’aller doré','gold outbound balcony'));
    if(roof.returning)deck.push(t('balcon de retour bleu','blue return balcony'));
    lines.push(roof.name+' · '+roof.title[k],
      t('Secteur de la traverse ','Traverse sector ')+roof.sector+'/9 · '+t('palier ','level ')+roof.level,
      t('Hauteur sous la toiture ','Height to cornice ')+roof.height.toFixed(2)+' m',
      deck.join(' + ')||t('Aucun balcon de collecte','No pickup balcony'),'');
  }
  return lines.join('\n');
}

export async function watchSurfaces(track,doc,entries){
  const atlas=frontageAtlas(track,doc);
  const bytes=frontageMaps(atlas.data),maps={};
  const paint=sheet(doc,facadeWidth,facadeHeight),ctx=paint.getContext('2d');
  const image=ctx.createImageData(facadeWidth,facadeHeight);
  for(const key of watchMaps){
    watchSurfacePlane(image.data,bytes,key);
    ctx.putImageData(image,0,0);
    maps[key]=await png(paint);
    if(entries)entries.push([key+'.png',maps[key]]);
  }
  return maps;
}

export async function watchPackage(game,preferences,lang,archive,doc=document,report){
  const snap=game.session.snapshot();
  const still=preferences.gameMotion==='reduced'||Boolean(doc.defaultView?.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches);
  const canvas=game.capture();
  if(!canvas)throw Error('Missing view');
  const {width,height}=canvas;
  const scene=game.active||game.scene,{track,plan}=scene;
  const camera=game.frameView||game.session.camera();
  const light=watchLight(scene,snap.time,still,preferences);
  if(scene.room){
    return workshopKit(scene,snap,{state:snap.s,camera,light,width,height},canvas,lang,archive,doc,watchSurfaces,report);
  }
  const entries=[];
  // Read before yielding. WebGL can discard the drawing buffer between frames.
  if(archive)entries.push(['vue.png',await png(canvas)]);
  const maps=await watchSurfaces(track,doc,archive?entries:null);
  const glb=encodeWatchModel(scene,maps,{state:snap.s,camera,light,width,height});
  if(!archive)return new Blob([glb],{type:'model/gltf-binary'});
  const data=watchSurvey(scene,snap.s);
  const map=sheet(doc,1440,1056);
  paintWatchMap(map.getContext('2d'),plan,snap);
  const crest=sheet(doc,520,520);
  watchCrest(crest.getContext('2d'),plan.world);
  const skyline=racePanorama(track,track.environment,doc);
  const encoder=new TextEncoder();
  entries.push(['quartier.glb',glb],['plan.png',await png(map)],['vitrail.png',await png(crest)]);
  if(skyline)entries.push(['horizon.png',await png(skyline)]);
  entries.push(['quartier.json',encoder.encode(JSON.stringify(data))],
    ['guide.txt',encoder.encode(notes(data,lang))]);
  return packPatternArchive(entries);
}
