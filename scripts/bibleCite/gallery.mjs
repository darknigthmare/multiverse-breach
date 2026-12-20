import { getMosaicCityLayout } from '../../src/game/mosaicCityLayout.js';
import { drawMosaicDistrictPlan } from '../../src/game/mosaicCityTerrain.js';

// The preview crops the playable approach. One drawing context per page keeps
// the full-size floor cache bounded regardless of how many cards are visited.
export function setupGallery(centres,types,normalize) {
  const $ = id => document.getElementById(id);
  const dialog = $('gallery'), search = $('galleryQuery'), cards = $('cards');
  const perPage=6;
  let page=0, frame;
  $('browse').textContent='Galerie des '+centres.length+' centres';
  function show() {
    cancelAnimationFrame(frame);
    const words=normalize(search.value.trim()).split(/\s+/);
    const matches=centres.filter(d=>words.every(w=>d.search.includes(w)));
    const from=page*perPage, items=matches.slice(from,from+perPage);
    $('galleryCount').textContent=items.length ? (from+1)+'–'+(from+items.length)+' / '+matches.length : 'Aucun résultat';
    $('earlier').disabled=!page;
    $('later').disabled=from+items.length===matches.length;
    const thumbnails=items.map(d=>{
      const link=document.createElement('a');
      link.href='#'+d.id;
      const image=document.createElement('canvas');
      image.width=600; image.height=350;
      image.setAttribute('aria-hidden','true');
      const place=document.createElement('b'), world=document.createElement('span');
      place.textContent=d.label;
      world.textContent=d.universe+' · '+types[d.place.biome];
      link.append(image,place,world);
      link.onclick=()=>dialog.close();
      return link;
    });
    cards.setAttribute('aria-busy',String(items.length>0));
    cards.replaceChildren(...thumbnails);
    cards.scrollTop=0;
    if(!items.length) {
      cards.textContent='Essaie le nom d’un univers, d’un lieu ou d’un repère.';
      return;
    }
    const buffer=document.createElement('canvas');
    buffer.width=600; buffer.height=350;
    const ctx=buffer.getContext('2d');
    ctx.setTransform(.5,0,0,.5,-110,-112);
    let i=0;
    function paintCard() {
      if(!dialog.open)return;
      const d=items[i];
      drawMosaicDistrictPlan(ctx,d,getMosaicCityLayout(d));
      thumbnails[i].firstChild.getContext('2d').drawImage(buffer,0,0);
      if(++i<items.length)frame=requestAnimationFrame(paintCard);
      else cards.setAttribute('aria-busy','false');
    }
    frame=requestAnimationFrame(paintCard);
  }
  $('browse').onclick=()=>{dialog.showModal();show();};
  $('dismiss').onclick=()=>dialog.close();
  dialog.onclose=()=>{cancelAnimationFrame(frame);cards.removeAttribute('aria-busy');cards.replaceChildren();};
  search.oninput=()=>{page=0;show();};
  search.onkeydown=e=>{if(e.key==='Enter')cards.querySelector('a')?.click();};
  $('earlier').onclick=()=>{page--;show();};
  $('later').onclick=()=>{page++;show();};
}
