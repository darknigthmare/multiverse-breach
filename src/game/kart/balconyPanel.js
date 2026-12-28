const glyph={
  left:'M20 5l-7 7 7 7M11 5l-7 7 7 7',
  right:'M4 5l7 7-7 7M13 5l7 7-7 7',
  up:'M5 20l7-7 7 7M5 11l7-7 7 7',
  down:'M4 7h16M4 12h16M4 17h16',
  space:'M4 20l6-6a4 4 0 0 0 0-5 3 3 0 0 1 4-4M13 20l4-4a6 6 0 0 0 0-8',
  go:'M6 4l13 8-13 8Z',
  post:'M3 5h18v14H3ZM3 6l9 7 9-7',
  demo:'M2 12q10-14 20 0-10 14-20 0ZM15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
  replay:'M4 9a9 9 0 1 1 2 10M4 3v6h6M10 8l6 4-6 4Z',
  pause:'M7 4h2v16H7zM15 4h2v16h-2z',
  camera:'M3 5h18v14H3ZM7 9h10v6H7Z',
  photo:'M3 7h5l1-3h6l1 3h5v13H3zM16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0',
  exit:'M11 3H4v18h7M9 12h12M16 7l5 5-5 5',
  ghost:'M4 20V10a8 8 0 0 1 16 0v10l-4-3-4 3-4-3ZM9 10v2M15 10v2',
  share:'M12 3v12M6 9l6 6 6-6M4 16v5h16v-5',
  rival:'M12 3v13M6 9l6-6 6 6M4 16v5h16v-5',
  again:'M5 8a8 8 0 1 1-1 7M5 3v6h6'
};
const svg=key=>'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" '+
  'stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+glyph[key]+'"/></svg>';
const tag=(key,node='span')=>'<'+node+' data-bal="'+key+'"></'+node+'>';

// Only fixed labels enter this markup. Track and pilot names use textContent.
export function balconyPanel(fr){
  const t=(a,b)=>fr?a:b;
  const button=(key,title,binding='',compact=false)=>{
    const text=compact?'':tag(key+'Text')+(binding?'<kbd>'+binding+'</kbd>':'');
    return '<button type="button" data-bal-run="'+key+'"'+(compact?' aria-label="'+title+'"':'')+
      ' title="'+title+(binding?' · '+binding:'')+'">'+svg(key)+text+'</button>';
  };
  const pedal=(key,title,binding)=>'<button type="button" data-pedal="'+key+'" aria-pressed="false" '+
    'aria-label="'+title+'" title="'+title+' · '+binding+'">'+svg(key)+'<small>'+binding+'</small></button>';
  const list=n=>Array.from({length:9},(_,i)=>tag(n+i,'li')).join('');
  return '<div class="bal-world"><canvas data-bal="world" width="960" height="540" aria-hidden="true"></canvas>'+
    '<canvas hidden data-bal="flat" width="960" height="540" aria-hidden="true"></canvas></div>'+
    '<section class="bal-race" data-bal="race" hidden>'+
      '<div class="bal-band">'+
        '<div class="bal-docket">'+tag('hits','b')+'<ol class="bal-dots">'+list('dot')+'</ol></div>'+
        '<div data-bal="cue" class="bal-cue">'+tag('symbol','strong')+
          '<div>'+'<b role="status" data-bal="target"></b>'+tag('house','small')+'</div>'+tag('distance','i')+'</div>'+
        '<div class="bal-clock">'+tag('clock','b')+tag('remaining','small')+'</div>'+
        button('pause','Pause','P',true)+'</div>'+
      '<div role="status" data-bal="neutral" class="bal-neutral" hidden>'+
        t('Relâche le stick et les gâchettes pour reprendre','Release the stick and triggers to continue')+'</div>'+
      '<div data-bal="report" class="bal-report">'+tag('result','b')+tag('delta')+'</div>'+
      '<div class="bal-map"><canvas data-bal="map" width="384" height="216" aria-hidden="true"></canvas>'+
        tag('speed','b')+tag('pedal','span')+'</div>'+
      '<div class="bal-rail">'+tag('kind')+tag('step')+tag('upcoming')+'</div>'+
      '<div class="bal-drive" data-bal="drive">'+
        '<div>'+pedal('left',t('Gauche','Left'),'←')+pedal('right',t('Droite','Right'),'→')+'</div>'+
        '<div>'+pedal('space',t('Déraper','Drift'),t('Glisse','Drift'))+
          pedal('down',t('Freiner','Brake'),'↓')+pedal('up',t('Accélérer','Accelerate'),'↑')+'</div>'+
      '</div>'+
    '</section>'+
    '<div class="bal-curtain" data-bal="curtain"><article class="bal-menu" data-bal="menu">'+
      '<div class="bal-stamp">'+tag('label')+tag('venue')+'</div>'+
      tag('heading','h2')+tag('identity','p')+
      '<ol class="bal-seals" data-bal="seals">'+list('seal')+'</ol>'+
      '<div class="bal-sum" role="status">'+tag('summary','b')+tag('best')+tag('challenge')+'</div>'+
      '<ol class="bal-awards" aria-label="'+t('Timbres du quartier','District stamps')+'">'+
        tag('round','li')+tag('centre','li')+tag('express','li')+'</ol>'+
      tag('help','p')+
      '<div class="bal-buttons">'+
        button('go',t('Piloter','Drive'),t('Entrée','Enter'))+
        button('again',t('Recommencer','Restart'),'R')+
        button('demo',t('Démonstration','Demo'),'G')+
        button('replay',t('Revoir le record','Watch best lap'),'V')+
        button('post',t('Le courrier','The courier'),'Y')+
        button('ghost',t('Fantôme','Ghost'),'T')+
        button('camera',t('Changer de vue','Change camera'),'C')+
        button('share',t('Exporter le record','Export best'))+
        button('rival',t('Ouvrir un défi','Open challenge'))+
        button('photo','Photo','F')+button('exit',t('Retour','Back'),'B')+
      '</div><input hidden type="file" accept=".json,application/json" data-bal="file">'+
      '<small data-bal="status" role="status"></small>'+
    '</article></div>';
}
