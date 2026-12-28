import { png,sheet } from './sheets.js';
import { tooling } from './craftModel.js';
import { craftBrief } from './craftBrief.js';
import { roofCell } from './roofPlate.js';
import { craftAtlas,craftLayout,craftPainter,craftLayer,craftViews,craftFrames,craftMaps } from './craftPlates.js';

export function spriteNotes(layout,lang){
  const k=lang==='fr'?0:1,t=(a,b)=>k?b:a;
  return [
    craftBrief[layout.item][k],
    t('Ancre au sol (192, 305) dans chaque case de 384 × 384. Lis de gauche à droite sur quatre colonnes. La vue de face est suivie de sept autres à intervalles de 45° vers la droite.',
      'Ground anchor (192, 305) in each 384 × 384 cell. Read four columns from left to right. The first view faces the front, then orbit to the right in seven steps of 45°.'),
    t('lit.png donne le rendu éclairé. Superpose les quatre calques visibles socle, corps, garniture et mobile pour le retrouver. Les planches libre-* montrent les pièces entières, même les portions que les autres pièces cachent.',
      'lit.png is the lit rendering. Stack the four visible layers socle, corps, garniture and mobile to restore it. The libre-* sheets show full parts including surfaces hidden behind other parts.'),
    t('geste.png suit le clip Geste de face. Lis 16 images en quatre secondes, en boucle. Superpose geste-support et geste-mobile pour retrouver chaque image. geste-libre est la pièce mobile entière.',
      'geste.png follows the Geste clip from the front. Loop 16 frames over four seconds. Combine geste-support with geste-mobile to recover each frame. geste-libre shows the complete moving part.'),
    t('Les cartes ont la même transparence que lit.png. albedo et emission sont en sRGB. Pour normal, lis X vers la droite, Y vers le haut et Z vers la caméra. Dans orm, le rouge donne l’occlusion ambiante, le vert la rugosité et le bleu la part de métal.',
      'Maps share the alpha of lit.png. albedo and emission use sRGB. Read normal with X right, Y up, Z towards the viewer. In orm, red is ambient occlusion, green roughness and blue metallic fraction.'),
    t('depth code la distance le long de la visée, du noir à 54,5 m au blanc à 51,5 m. shadow donne la lumière directe qui passe. Lis les données de ces cartes en valeurs linéaires.',
      'depth encodes distance along the viewing axis from black at 54.5 m to white at 51.5 m. shadow gives direct light visibility. Read these data maps as linear values.')
  ];
}

// Each sheet reuses just one scratch canvas. Keep the eight visible
// images for exact recomposition, release their maps before the sequence.
// The caller can cancel between pictures without leaving play paused.
export async function craftPrint(stand,light,doc,entries,report=()=>{}){
  const prop=craftAtlas(stand.source,stand.model.phase);
  const draw=craftPainter(prop,light);
  const canvas=sheet(doc,roofCell*4,roofCell*2),context=canvas.getContext('2d',{alpha:true});
  const image=context.createImageData(roofCell,roofCell);
  const total=craftViews*(1+tooling.length)+2*craftFrames;
  let done=0;
  async function frame(bearing,f=0,part=-1,maps=false){
    report(done,total);
    if(!(done%2))await new Promise(resolve=>setTimeout(resolve,0));
    done++;
    return draw(bearing,f,part,maps);
  }
  async function save(name,count,read){
    for(let i=0;i<count;i++){
      const data=await read(i);
      image.data.set(data);
      context.putImageData(image,i%4*roofCell,Math.floor(i/4)*roofCell);
    }
    entries.push([name+'.png',await png(canvas)]);
  }
  try{
    const still=[];
    for(let i=0;i<craftViews;i++)still.push(await frame(i,0,-1,true));
    for(const key of craftMaps){
      await save(key,craftViews,i=>still[i].sheets[key]);
      if(key!=='lit')for(const page of still)delete page.sheets[key];
    }
    for(const [part,name] of tooling.entries()){
      await save(name,craftViews,i=>craftLayer(still[i],part));
      await save('libre-'+name,craftViews,async i=>(await frame(i,0,part)).sheets.lit);
    }
    still.length=0;
    canvas.height=roofCell*4;
    const motion=[];
    for(let f=0;f<craftFrames;f++)motion.push(await frame(0,f));
    await save('geste',craftFrames,f=>motion[f].sheets.lit);
    await save('geste-mobile',craftFrames,f=>craftLayer(motion[f],3));
    await save('geste-support',craftFrames,f=>{
      const {sheets,indices}=motion[f];
      const pixels=new Uint32Array(sheets.lit.buffer);
      for(let j=0;j<indices.length;j++)if(indices[j]===4)pixels[j]=0;
      return sheets.lit;
    });
    motion.length=0;
    await save('geste-libre',craftFrames,async f=>(await frame(0,f,3)).sheets.lit);
    report(total,total);
    return craftLayout(prop,light);
  }finally{
    canvas.width=canvas.height=1;
  }
}
