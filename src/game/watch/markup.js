// All HTML comes from these fixed strings. District names and journal
// entries are assigned as text after the controls have been mounted.
const marks={
  forward:'M6 9l6-6 6 6M12 3v18',back:'M6 15l6 6 6-6M12 21V3',
  left:'M9 6l-6 6 6 6M3 12h18',right:'M15 6l6 6-6 6M21 12H3',
  turnLeft:'M8 3L2 9l6 6M3 9h11q7 0 7 7v5',
  turnRight:'M16 3l6 6-6 6M21 9H10q-7 0-7 7v5',
  undo:'M9 3L3 9l6 6M4 9h11a6 6 0 0 1 0 12h-2',
  artisans:'M12 2l9 6v8l-9 6-9-6V8zM3 8l9 6 9-6M12 22v-8M7.5 5l9 6M16.5 5l-9 6',
  map:'M3 5l6-3 6 3 6-3v17l-6 3-6-3-6 3zM9 2v17M15 5v17',
  pause:'M7 4h3v16H7zM14 4h3v16h-3z',
  near:'M16 9a7 7 0 1 1-14 0 7 7 0 1 1 14 0M14 14l8 8M9 5v8M5 9h8',
  far:'M16 9a7 7 0 1 1-14 0 7 7 0 1 1 14 0M14 14l8 8M5 9h8',
  centre:'M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
  guide:'M12 2l9 19-9-5-9 5zM12 16V9',
  resume:'M5 3l15 9-15 9z',use:'M3 12l6 6L21 5',
  photo:'M3 6h5l1-3h6l1 3h5v15H3zM16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0',
  reset:'M5 8a8 8 0 1 1-1 7M5 3v6h6',confirmReset:'M4 12l5 5L20 6',
  exit:'M11 3H4v18h7M9 12h13M16 6l6 6-6 6',cancel:'M6 6l12 12M6 18L18 6',
  cw:'M20 9a8 8 0 1 0 0 6M20 4v6h-6',ccw:'M4 9a8 8 0 1 1 0 6M4 4v6h6'
};
const svg=key=>'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+marks[key]+'"/></svg>';
const box=(key,tag='span')=>'<'+tag+' data-watch-ref="'+key+'"></'+tag+'>';
const kbd=key=>'<kbd>'+key+'</kbd>';

export function watchInterface(fr,lanterns=false){
  const t=(a,b)=>fr?a:b;
  const tip=(action,label,key='',compact=false,icon=action)=>
    '<button type="button" class="vig-key'+(compact?' vig-icon':'')+'" data-via="'+action+'"'+
    (compact?' aria-label="'+label+'" title="'+label+(key?' · '+key:'')+'"':'')+'>'+svg(icon)+
    (compact?'':'<span>'+label+'</span>'+(key?kbd(key):''))+'</button>';
  const labels=[t('Tourner à gauche','Turn left'),t('Avancer','Walk forward'),t('Tourner à droite','Turn right'),
    t('Pas à gauche','Step left'),t('Reculer','Walk back'),t('Pas à droite','Step right')];
  const dpad=['turnLeft','forward','turnRight','left','back','right'].map((key,i)=>tip(key,labels[i],
    ['←','↑','→',t('Q','A'),'↓','D'][i],true)).join('');
  const dials=Array.from({length:3},(_,k)=>{
    const label=t('Molette ','Dial ')+(k+1);
    return '<div class="vig-dial" data-gear="'+k+'"><div class="vig-part">'+kbd(k+1)+box('part'+k,'b')+'</div>'+
      '<div class="vig-face" aria-hidden="true"><i></i><i></i><i></i><i></i>'+
      box('target'+k,'em')+box('needle'+k,'strong')+'</div>'+
      box('value'+k,'small')+'<div class="vig-turns">'+
      tip('ABC'[k],label+t(' vers la gauche',' counterclockwise'),'',true,'ccw')+
      tip('abc'[k],label+t(' vers la droite',' clockwise'),'',true,'cw')+'</div></div>';
  }).join('');
  const undo=tip('undo',t('Annuler le dernier geste','Undo the last move'),'X',true);
  const close=tip('cancel',t('Retour','Back'),'',true);
  const leave=tip('exit',t('Sauver et sortir','Save and leave'),'B');
  const again=tip('reset',t('Recommencer','Restart'),'R');
  const play=tip('resume',t('Reprendre','Resume'),'P');
  const use=tip('use',t('Régler','Adjust'),'E');
  const photo=tip('photo',t('Photo sans interface','Photo without HUD'),'F');
  const map=tip('map',t('Plan','Map'),'M');
  const guide=tip('guide',t('Guider','Guide'),'G');
  const journal=lanterns?t('Ronde des allumeurs','Lamplighter rounds'):t('Ronde des vigies','Watch rounds');
  const route=lanterns?t('● Ambre · ◆ Bleu. Les croix ferment les passerelles. Rejoins un levier A, B ou C pour changer de feu.',
    '● Amber · ◆ Blue. Crosses mark closed bridges. Go to switch A, B or C to change flame.'):
    t('Choisis une rue ou une vigie pour y marcher. Le tracé doré mène au prochain réglage.',
      'Choose a street or a post to walk there. The gold line leads to your next stop.');
  const gallery='<div class="vig-walk vig-gallery" data-watch-ref="gallery" hidden>'+
    '<header><div class="vig-hero"><div>'+box('visitWorld','small')+box('visitTitle','strong')+
      box('visitCount','span')+'</div></div><div class="vig-actions">'+
      tip('aim',t('Pupitre','Console'),'V',false,'exit')+tip('pause','Pause','P',true)+'</div></header>'+
    '<button type="button" class="vig-radar vig-planlet" data-via="map" aria-label="'+t('Plan de la salle','Room map')+'">'+
      '<canvas width="336" height="336" data-watch-ref="planlet"></canvas></button>'+
    '<div class="vig-dock"><div class="vig-pad">'+dpad+'</div>'+
      '<div class="vig-step">'+box('tourTarget','b')+box('tourHelp')+'</div>'+
      '<div class="vig-direct">'+use+'<div>'+undo+guide+'</div></div></div>'+
    '<div class="vig-end" data-watch-ref="tourEnd" hidden role="status">'+
      box('tourBadge','small')+'<canvas class="vig-finished-glass" width="270" height="270" data-watch-ref="restored" hidden></canvas>'+box('tourScore','b')+'<div>'+tip('reset',t('Rejouer','Retry'),'R')+
      tip('aim',t('Pupitre','Console'),'V',false,'exit')+'</div></div>'+
    '<button type="button" data-via="map" class="vig-icon vig-map-key" aria-label="'+t('Plan','Map')+'">'+svg('map')+'</button></div>';
  const reading='<section class="vig-sheet vig-exhibit" data-watch-ref="exhibit" hidden>'+
    '<div class="vig-head"><div>'+box('captionNumber','small')+box('captionName','h2')+'</div>'+
      '<div class="vig-picture-tools">'+tip('photo',t('Photo de la pièce','Photograph the object'),'F',true)+close+'</div></div>'+
    '<div class="vig-compare" data-watch-ref="comparison" hidden>'+
      '<figure><canvas data-watch-ref="wanted" width="270" height="270"></canvas><figcaption>'+
        t('Modèle','Pattern')+'</figcaption></figure>'+
      '<figure><canvas data-watch-ref="shown" width="270" height="270"></canvas><figcaption data-watch-ref="faceName"></figcaption></figure>'+
      '<figure><canvas data-watch-ref="fitted" width="270" height="270"></canvas><figcaption>'+
        t('Vitrail','Window')+'</figcaption></figure></div>'+
    '<p role="status" data-watch-ref="captionText"></p><div class="vig-view-tools">'+
      tip('turnLeft',t('Tourner à gauche','Rotate left'),'←',true,'ccw')+
      tip('turnRight',t('Tourner à droite','Rotate right'),'→',true,'cw')+
      tip('back',t('Éloigner','Zoom out'),'↓',true,'far')+
      tip('forward',t('Rapprocher','Zoom in'),'↑',true,'near')+
      tip('centre',t('Vue initiale','Reset view'),'C',true)+'</div>'+
    '<div class="vig-art-tip">'+box('zoom','b')+t('Glisse sur la pièce pour la faire pivoter.','Drag over the object to rotate it.')+'</div>'+
    '<div class="vig-options">'+tip('use',t('Ranger','Put back'),'E')+
      tip('guide',t('Continuer','Continue'),'G')+'</div></section>';
  const chartRoom='<section class="vig-sheet vig-floor" data-watch-ref="floor" hidden>'+
    '<div class="vig-head"><div>'+box('floorTitle','small')+box('floorLabel','h2')+'</div>'+close+'</div>'+
    '<div class="vig-floor-cols"><canvas data-watch-ref="floorMap" width="600" height="600" aria-label="'+
    t('Plan de l’atelier et chemin vers la prochaine vitrine','Workshop map and path to the next display')+'"></canvas>'+
    '<div class="vig-bays">'+box('bayScore','small')+
    Array.from({length:5},(_,i)=>
      '<button type="button" data-via="bay'+i+'">'+box('number'+i,'b')+box('bayName'+i)+'</button>').join('')+
    box('floorHelp','p')+
    '<div class="vig-options">'+guide+tip('reset',t('Rejouer','Restart'),'R')+'</div></div></div></section>'+
    '<section class="vig-sheet" data-watch-ref="retryTour" hidden><small>'+t('Carnet local','Local notebook')+'</small>'+
      '<h2>'+t('Reprendre la visite au début ?','Restart this visit?')+'</h2>'+
      '<p>'+t('Ton record et le réglage de la machine sont conservés.','Your best and the machine settings will be kept.')+
      '</p><div class="vig-options">'+tip('cancel',t('Continuer','Continue'))+
      tip('newTour',t('Recommencer','Restart'),'R',false,'reset')+'</div></section>';
  const manual=lanterns?'<p>'+t(
    'Ta flamme est ambre au départ. Suis le tracé du plan. Sur un levier A, B ou C, appuie sur E pour changer de couleur. Le feu doit correspondre à la vigie et aux passerelles que tu empruntes. Une vigie réparée garde ses passages ouverts.',
    'Start with an amber flame. Follow the line on the map. Press E at switch A, B or C to change colour. Match the flame to the post and each bridge you cross. A repaired post keeps its crossings open.')+'</p>':'';
  const title='<div class="vig-hero"><canvas width="104" height="104" data-watch-ref="crest"></canvas><div>'+
    box('place','small')+box('objective','strong')+box('stages','span')+'</div></div>';
  return '<div class="vig-scene" data-watch-ref="scene" aria-hidden="true"></div>'+
    '<div class="vig-walk" data-watch-ref="walk">'+
      '<header>'+title+
      '<div class="vig-actions">'+map+tip('pause','Pause','P',true)+'</div></header>'+
      '<button class="vig-bearing" type="button" data-via="aim" title="'+t('Regarder vers la prochaine rue','Face the next street')+'">'+
        box('arrow','i')+box('bearing','b')+'</button>'+
      '<button class="vig-radar" type="button" data-via="map" aria-label="'+t('Agrandir le plan','Enlarge the map')+'">'+
        '<canvas width="360" height="264" data-watch-ref="radar"></canvas></button>'+
      '<div class="vig-dock"><div class="vig-pad">'+dpad+'</div>'+
        '<div class="vig-step">'+box('location','b')+box('status')+'</div>'+
        '<div class="vig-direct">'+use+'<div>'+undo+guide+'</div></div></div></div>'+
    gallery+'<div class="vig-cover" data-watch-ref="cover" hidden>'+chartRoom+reading+
      '<section class="vig-sheet vig-machine" data-watch-ref="mechanism" hidden>'+
        '<div class="vig-head"><div>'+box('machine','small')+box('site','h2')+'</div>'+close+'</div>'+
        box('note','p')+'<div class="vig-gears">'+dials+'</div>'+
        box('hint','p')+'<div class="vig-options">'+undo+
        tip('guide',t('Indice','Hint'),'G')+tip('use',t('Valider','Confirm'),'E')+'</div>'+
        '<div class="vig-tools">'+tip('aim',t('Visiter l’atelier','Explore workshop'),'V',false,'map')+
        tip('artisans','Artisans','T')+
        tip('photo',t('Photo sans interface','Photo without HUD'),'F',true)+tip('pause','Pause','P',true)+'</div></section>'+
      '<section class="vig-sheet vig-survey" data-watch-ref="map" hidden>'+
        '<div class="vig-head"><div>'+box('mapMeta','small')+box('mapTitle','h2')+'</div>'+close+'</div>'+
        '<div class="vig-chart"><canvas width="900" height="660" data-watch-ref="chart" aria-label="'+
        t('Plan du quartier et tracé vers la vigie','District map and route to the post')+'"></canvas>'+
        '<div class="vig-stations">'+box('stops','div')+(lanterns?box('switches','div'):'')+'<p>'+route+'</p>'+
        '<div class="vig-options">'+guide+'</div></div></div></section>'+
      '<section class="vig-sheet vig-help" data-watch-ref="pause" hidden>'+
        '<div class="vig-head"><div><small>'+journal+'</small>'+box('district','h2')+'</div>'+close+'</div>'+
        box('score','p')+'<div class="vig-manual">'+manual+
        '<p>'+t('Rejoins les vigies de la plus haute à la plus basse. Aligne les trois aiguilles sur les repères dorés. Termine sous le portique.',
        'Reach the posts from highest to lowest. Match all three needles with the gold marks. Check in at the gate.')+'</p>'+
        '<dl><dt>'+kbd(t('ZQSD','WASD'))+' '+kbd('↑ ↓')+'</dt><dd>'+t('Marcher et reculer','Walk and step back')+'</dd>'+
        '<dt>'+kbd('← →')+' '+kbd('V')+'</dt><dd>'+t('Tourner ou viser le prochain pas','Turn or face the next step')+'</dd>'+
        '<dt>'+kbd('M')+' '+kbd('G')+'</dt><dd>'+t('Plan et guidage jusqu’au prochain arrêt','Map and guide to the next stop')+'</dd>'+
        '<dt>'+kbd('E')+' '+kbd('X')+'</dt><dd>'+t('Action et annulation','Use and undo')+'</dd>'+
        '<dt>'+kbd('1 2 3')+'</dt><dd>'+t('Tourner une molette. Maj inverse le sens.','Turn a dial. Shift reverses it.')+'</dd>'+
        '<dt>'+kbd('V')+' '+kbd('L3')+'</dt><dd>'+t('Au pupitre, ouvre ou ferme la visite des trois vitrines.','At a console, start or leave the three-display tour.')+'</dd>'+
        '<dt>'+kbd('T')+' '+kbd('R3')+'</dt><dd>'+t('Au pupitre, restaure le vitrail. Tourne les établis pour reproduire le modèle.',
          'At the console, restore the window. Turn each workbench to match the pattern.')+'</dd>'+
        '</dl><p>'+t('Glisse sur le paysage pour regarder autour de toi. À la manette, utilise les deux sticks, A pour agir, Y pour guider et B pour revenir.',
        'Drag the view to look around. On a controller use both sticks, A to interact, Y to guide and B to go back.')+'</p></div>'+
        '<div class="vig-options">'+play+photo+again+leave+'</div></section>'+
      '<section class="vig-sheet" data-watch-ref="reset" hidden><small>'+t('Nouvelle ronde','New round')+'</small>'+
      '<h2>'+t('Repartir du portique ?','Return to the gate?')+'</h2><p>'+
      t('Cette tentative sera effacée. Ton meilleur parcours restera dans le journal.',
        'This attempt will be cleared. Your best round will stay in the journal.')+'</p><div class="vig-options">'+
      tip('resume',t('Continuer','Continue'))+tip('confirmReset',t('Recommencer','Restart'))+'</div></section>'+
      '<section class="vig-sheet" data-watch-ref="complete" hidden>'+box('seal','small')+
        box('endingTitle','h2')+box('ending','p')+box('result','strong')+
        '<div class="vig-options">'+again+photo+leave+'</div></section></div>'+
    '<div class="vig-toast" role="status" aria-live="polite" data-watch-ref="notice"></div>';
}
