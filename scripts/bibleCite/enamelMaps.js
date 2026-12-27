import {fieldPanel} from '../../src/game/extinctionEnamel.js';

export const panelLabels={
  albedo:'Albédo',normal:'Normales',occlusion:'Occlusion',height:'Hauteur',
  roughness:'Rugosité',metal:'Métal',emission:'Émission'
};
export function enamelTextures(arena){
  const panel=fieldPanel(arena);
  if(!panel)return null;
  const {width:w,height:h,albedo,maps:{relief,finish}}=panel;
  return Object.fromEntries(Object.keys(panelLabels).map(layer=>{
    const canvas=document.createElement('canvas');
    canvas.width=w;canvas.height=h;
    const c=canvas.getContext('2d'),image=c.createImageData(w,h);
    const pixels=image.data;
    const channel={occlusion:2,height:3,roughness:0,metal:1,emission:2}[layer];
    if(layer==='albedo')pixels.set(albedo);
    else for(let i=0;i<albedo.length;i+=4){
      if(layer==='normal'){
        pixels[i]=relief[i];
        pixels[i+1]=relief[i+1];
        const nx=relief[i]/127.5-1,ny=relief[i+1]/127.5-1;
        pixels[i+2]=127.5*(1+Math.sqrt(Math.max(0,1-nx*nx-ny*ny)));
      }else{
        const data=layer==='occlusion'||layer==='height'?relief:finish;
        pixels[i]=pixels[i+1]=pixels[i+2]=data[i+channel];
      }
      pixels[i+3]=255;
    }
    c.putImageData(image,0,0);
    return [layer,canvas];
  }));
}

export function printEnamel(arena,root){
  root.replaceChildren();
  const maps=enamelTextures(arena);
  if(!maps){
    const text=document.createElement('p');
    text.textContent='Choisis un univers de Résonance pour ouvrir les sept cartes de son pilier.';
    root.append(text);
    return;
  }
  for(const [key,canvas] of Object.entries(maps)){
    const a=document.createElement('a');
    a.href=canvas.toDataURL();
    a.dataset.channel=key;
    a.download=arena.universe.replace(/[^\p{L}0-9-]+/gu,'-')+'-'+key+'.png';
    a.setAttribute('aria-label','Télécharger la carte « '+panelLabels[key]+' » en PNG');
    a.append(canvas,panelLabels[key]+' ↓');
    root.append(a);
  }
}
