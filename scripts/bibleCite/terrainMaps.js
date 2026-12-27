// The atlas never reads a game save. Only the current world is in the URL.
const $=id=>document.getElementById(id);
const atlas=JSON.parse($('data').textContent);
const searchKey=s=>s.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu,'');
const names=atlas.map(d=>searchKey([d.world,...d.kart.name,...d.tactics.name,...d.fps[0].name,
  ...d.rpg.name,...d.rpg.nodes.flatMap(n=>n[0])].join(' ')));
const params=new URLSearchParams(location.search);
let lang=Number(params.get('lang')==='en');
let page=atlas.find(d=>d.world===params.get('world'))||atlas.find(d=>d.world==='Nexus de Convergence');
let picks=[];
const t=(fr,en)=>lang?en:fr;
const attr=(element,attrs)=>{for(const [k,v] of Object.entries(attrs))element.setAttribute(k,v);};
const gold='#ffd380',mint='#84f6d5',red='#ff897a',blue='#89ccff',night='#081424';
function plot(id,w,h,name){
  const area=$(id).querySelector('.map');
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
  attr(svg,{viewBox:'0 0 '+w+' '+h,role:'img','aria-label':name});
  area.replaceChildren(svg);
  return function draw(tag,attrs,text){
    const node=document.createElementNS(svg.namespaceURI,tag);
    attr(node,attrs);
    if(text!=null)node.textContent=text;
    svg.append(node);
    return node;
  };
}
function mark(draw,x,y,r,tint,name){
  draw('circle',{cx:x,cy:y,r,fill:tint,stroke:night,'stroke-width':r*.15});
  if(name)draw('text',{x,y:y+r*.42,'font-size':r*1.35,'font-weight':900,'text-anchor':'middle',fill:night},name);
}
function heading(id,data){
  $(id).querySelector('h2').textContent=data.name[lang];
  $(id).style.setProperty('--ink',data.accent||gold);
  if(data.intro)$(id).querySelector('p').textContent=data.intro[lang];
}
function key(id,text){$(id).querySelector('.key').textContent=text;}

function showKart(){
  const k=page.kart;
  heading('kart',k);
  const draw=plot('kart',1000,580,k.name[lang]);
  for(const [delta,stroke] of [[12,k.accent],[0,'#2d4258'],[4,'#acc4dd']]){
    draw('polygon',{points:k.course.map(([x,y])=>[x+20,y+20].join(',')).join(' '),fill:'none',
      'stroke-linejoin':'round',stroke,'stroke-width':delta===4?4:k.width+delta,
      'stroke-dasharray':delta===4?'14 16':'none'});
  }
  for(const [x,y] of k.pads)mark(draw,x+20,y+20,17,mint,'+');
  for(const [x,y] of k.hazards)mark(draw,x+20,y+20,15,red,'!');
  k.turns?.forEach(([x,y],i)=>mark(draw,x+20,y+20,27,gold,i+1));
  for(const [x,y,angle] of k.gates){
    for(const [stroke,width] of [[night,13],['#fff59e',7]]){
      draw('path',{d:'M -16 -22 L 0 -43 L 16 -22 M -16 22 L 0 43 L 16 22',
        transform:'translate('+(x+20)+' '+(y+20)+') rotate('+angle*180/Math.PI+')',
        fill:'none',stroke,'stroke-width':width,'stroke-linecap':'round','stroke-linejoin':'round'});
    }
  }
  const [x,y]=k.start,[u,v]=k.course[1];
  draw('path',{d:'M -20 -25 L 35 0 L -20 25 L -8 0Z',fill:'white',stroke:night,'stroke-width':5,
    transform:'translate('+(x+20)+' '+(y+20)+') rotate('+Math.atan2(v-y,u-x)*180/Math.PI+')'});
  $('kart').querySelector('h3').textContent=k.laps+t(' tours · Largeur ',' laps · Width ')+k.width;
  key('kart',t('▶︎ Départ    + Accélération    ! Danger','▶︎ Start    + Boost    ! Hazard')+
    (k.turns?.length?t('    ① ② Fourches du rallye','    ① ② Rally forks'):'')+
    t('    ◇ Précision · ','    ◇ Precision · ')+k.gates.map(g=>g[3][lang]).join(' / '));
}

function showBoard(){
  const b=page.tactics;
  heading('tactics',b);
  const draw=plot('tactics',b.cols+1,b.rows+1,b.name[lang]);
  const layer=+$('layer').value;
  const labels={fill:'#b1c6df','font-size':.53,'font-weight':650,'text-anchor':'middle'};
  for(let i=0;i<b.cols;i++)draw('text',{...labels,x:i+1.4,y:.64},String.fromCharCode(65+i));
  for(let i=0;i<b.rows;i++)draw('text',{...labels,x:.44,y:i+1.56},i+1);
  const cells=b.cells.filter(c=>layer<0 || c[3]===layer).sort((a,b)=>a[2]-b[2]);
  for(const [x,y,z,,type,bits,goal] of cells){
    const floor='hsl(208 34% '+Math.max(14,26+7*z)+'%)';
    const fill=[floor,'#376268','#53607e','#8d4941','#35755d','#b59653','#b59653','#b59653',night][type];
    const rect=draw('rect',{x:x+.93,y:y+.93,width:.94,height:.94,rx:.08,fill,stroke:night,'stroke-width':.04});
    const title=document.createElementNS(rect.namespaceURI,'title');
    title.textContent=String.fromCharCode(65+x)+(y+1)+' · z '+z;
    rect.append(title);
    if(goal)mark(draw,x+1.4,y+1.4,.43,gold,goal===1?'A':'B');
    else if(bits&4 || type===8)draw('path',{d:'M'+(x+1.17)+' '+(y+1.17)+'l.46 .46m0 -.46l-.46 .46',stroke:'#c0cee1','stroke-width':.11});
    else if(bits&1)mark(draw,x+1.4,y+1.4,.33,mint);
    else if(bits&34)mark(draw,x+1.4,y+1.4,.29,red);
    else if(bits&8 || (type>=5 && type<=7))mark(draw,x+1.4,y+1.4,.37,gold,'◆');
    else if(bits&16)mark(draw,x+1.4,y+1.4,.29,blue,'+');
  }
  key('tactics',t('Vert · départ allié, corail · ennemi, ◆ objectif ou sortie, × obstacle. Les cases élevées sont plus claires.',
    'Green · ally, coral · enemy, ◆ goal or exit, × obstacle. Higher tiles are lighter.'));
}
function showArena(){
  const a=page.fps[+$('mission').value];
  heading('fps',a);
  const [left,bottom,right,top]=a.area;
  const draw=plot('fps',top-bottom,right-left,a.name[lang]);
  // Rotated 90 degrees so forward movement reads from left to right.
  for(const group of [a.pads,a.walls])for(const [x,y,w,h,seal] of group){
    draw('rect',{x:y-bottom,y:x-left,width:h,height:w,fill:seal?red:group===a.pads?mint:'#57748d',rx:.09});
  }
  for(const [x,y,name] of a.gates)mark(draw,y-bottom,x-left,.65,blue,name);
  mark(draw,-bottom,-left,.66,'white','▶︎');
  const labels=[];
  a.circles.forEach(([x,y,r,call,label],i)=>{
    mark(draw,y-bottom,x-left,r,gold,i+1);
    labels.push([i+1,call?.[lang],label?.[lang]].filter(Boolean).join(' · '));
  });
  $('fps').querySelector('p').textContent=labels.join('  /  ');
  $('reward').textContent=a.bonus?'1 → 2 · '+a.bonus[lang]+(a.reverse?'   /   2 → 1 · '+a.reverse[lang]:''):'';
  key('fps',t('▶︎ Départ vers la droite. A/B passages, vert accélérateurs, rouge cloison à ouvrir.',
    '▶︎ Start facing right. A/B gates, green boosts, red removable wall.'));
}
function effect(n){
  return [n.atb?'ATB +'+n.atb:'',n.reset?t('Compétence prête','Skill ready'):'',
    n.charge?t('Spécial +','Special +')+n.charge:'',n.heal?'+'+n.heal+t(' % PV','% HP'):'',
    n.shield?t('Prochain impact −','Next hit −')+n.shield+'%':'',n.delay?t('ATB adverse −','Foe ATB −')+n.delay:'',
    n.pressure?t('ATB adverse +','Foe ATB +')+n.pressure:''].filter(Boolean).join(' · ');
}
function showOrders(){
  const r=page.rpg;
  heading('rpg',r);
  const target=r.nodes[picks[0]]?.[1];
  const fault=r.suture;
  $('suture').hidden=!fault;
  if(fault){
    const first=fault.start,second=r.nodes[first][1],linked=picks[1]===target && picks.length===2;
    const chance=t('Ondes · ','Pulses · ')+(first+1)+' → '+(second+1)+' · '+(fault.period/60).toFixed(1)+' s';
    $('suture').textContent=fault.name[lang]+' · #'+fault.id+' · '+chance+' · '+fault.event[lang]+
      (picks.length===2?' · '+picks.filter(i=>i===first||i===second).length+t('/2 parades possibles','/2 possible blocks')+
        (linked?t(' · Cœur −25 % PV',' · Core −25% HP'):''):'');
  }
  $('rpg').querySelector('p').textContent=t('Teste deux bornes dans l’ordre de ton choix. Le liseré doré indique la liaison.',
    'Try two markers in any order. Gold marks the linked option.');
  $('runes').replaceChildren(...r.nodes.map(([name,,bonus],i)=>{
    const button=document.createElement('button'),label=document.createElement('strong'),gain=document.createElement('span');
    button.dataset.alert=String(fault?.start===i);
    label.textContent=(fault?.start===i?'⚠ ':'')+(i+1)+' · '+name[lang];
    gain.textContent=effect(bonus);
    button.append(label,gain);
    attr(button,{'aria-pressed':picks.includes(i),'data-linked':picks.length===1 && target===i});
    button.onclick=()=>{
      picks=picks.length===2 || picks.includes(i)?[i]:[...picks,i];
      showOrders();
      $('runes').children[i].focus({preventScroll:true});
    };
    return button;
  }));
  $('outcome').textContent=picks.length===2?picks.map(i=>i+1).join(' → ')+
    (picks[1]===target?t(' · Liaison gagnée',' · Link earned'):t(' · Deux effets simples',' · Two single effects')):
    picks.length?(picks[0]+1)+' → '+(target+1):t('Choisis la première borne','Choose a first marker');
  key('rpg',t('Bonus de liaison · ','Link bonus · ')+effect(r.link));
}
function showDuel(){
  const d=page.duel;
  heading('duel',d);
  const draw=plot('duel',960,374,d.name[lang]);
  draw('rect',{x:35,y:298,width:890,height:8,fill:'#536e8a'});
  for(const [a,b,dir,short,long] of d.lanes){
    const x=(a+b)/2;
    draw('rect',{x:a,y:282,width:b-a,height:24,rx:6,fill:short?d.accent:gold});
    draw('text',{x,y:350,fill:'white','font-size':40,'text-anchor':'middle'},dir>0?'→':dir<0?'←':'↔');
    if(!short)continue;
    for(const sign of dir?[dir]:[1,-1]){
      for(const [dist,y,color] of [[long,24,mint],[short,160,gold]]){
        const end=x+dist*sign;
        draw('path',{d:['M',x,280,'Q',(x+end)/2,y-120,end,262].join(' '),fill:'none',
          stroke:color,'stroke-width':6,'stroke-dasharray':color===mint?'none':'10 10'});
        mark(draw,end,265,14,color);
      }
    }
  }
  key('duel',[d.rule?.[lang],t('Or · saut freiné. Vert · saut long. Portées depuis le centre des plaques.',
    'Gold · braked jump. Green · long jump. Range from the centre of each plate.')].filter(Boolean).join(' '));
}
function showMelee(){
  const m=page.melee;
  heading('melee',m);
  const draw=plot('melee',1040,460,m.name[lang]);
  for(const [a,b,y] of m.decks){
    draw('rect',{x:a,y,width:b-a,height:18,rx:6,fill:'#426281'});
    draw('rect',{x:a,y,width:b-a,height:6,fill:mint});
  }
  m.marks?.forEach(([x,y],i)=>mark(draw,x,y-33,29,m.first===i?gold:blue,i?'B':'A'));
  key('melee',m.marks?.map(([,,name],i)=>(i?'B':'A')+' · '+name[lang]).join(' / ')||
    t('Plateformes au départ','Starting platforms'));
}
function render(){
  const l=$('layer');
  l.replaceChildren(new Option(t('Vue du dessus','Top view'),-1),
    ...page.tactics.layers.map((name,i)=>new Option(name==='ground'?t('Sol','Ground'):name,i)));
  picks=[];
  const sky=$('panorama');
  DistrictSprites.paintDistrictSky(sky.getContext('2d'),page.rpg.sky);
  sky.setAttribute('aria-label',t('Panorama de ','Skyline of ')+page.world);
  const glass=$('glass'),gild=$('gild');
  const paintWindow=()=>{
    const gold=gild.getAttribute('aria-pressed')==='true';
    const enamel=['dawn','dusk'].find(id=>$(id).getAttribute('aria-pressed')==='true');
    DistrictSprites.drawGlass(glass,page.rpg.sky,7,gold,-1,enamel);
    $('dawn').textContent=t('Aube','Dawn');
    $('dusk').textContent=t('Crépuscule','Dusk');
    $('glass-title').textContent=t('Vitrail · ','Stained glass · ')+page.rpg.name[lang];
    glass.setAttribute('aria-label',$('glass-title').textContent);
    gild.textContent=gold?t('Cuivre','Copper'):t('Or de Cauchemar','Nightmare gold');
    $('glass-rules').textContent=t('Après la Traque, retrouve les trois volets en Kart, FPS et Tactique. Aube et Crépuscule demandent trois sceaux chacune après restauration. Essaie les quatre finitions ici sans changer la sauvegarde.',
      'After the Hunt, restore the three panes in Kart, FPS and Tactics. Dawn and Dusk each need three seals after restoration. Preview the four finishes here without affecting your save.');
    const file=page.id+'-glass'+(gold?'-gold':enamel?'-'+enamel:'');
    $('glass-png').textContent=t('Vitrail PNG ↓','Window PNG ↓');
    $('glass-png').download=file+'.png';
    $('glass-png').onclick=()=>$('glass-png').href=glass.toDataURL();
    ['Kart','FPS',t('Tactique','Tactics')].forEach((label,i)=>{
      const link=$('pane'+i);
      link.textContent=label+' PNG ↓';
      link.download=file+'-'+(i+1)+'.png';
      link.onclick=()=>{
        const c=document.createElement('canvas');
        c.width=glass.width;c.height=glass.height;
        DistrictSprites.drawGlass(c,page.rpg.sky,7,gold,i,enamel);
        link.href=c.toDataURL();
      };
    });
  };
  const finishes=[gild,$('dawn'),$('dusk')];
  for(const button of finishes)button.onclick=()=>{
    const active=button.getAttribute('aria-pressed')!=='true';
    for(const other of finishes)other.setAttribute('aria-pressed',String(other===button&&active));
    paintWindow();
  };
  paintWindow();
  const phases=$('hunt-phases'),brush=phases.getContext('2d');
  brush.clearRect(0,0,480,160);
  brush.drawImage(DistrictSprites.sheet(page.rpg.sky,'hunt'),0,0);
  $('hunt-name').textContent=t('Traque · ','Hunt · ')+page.rpg.hunt[lang];
  phases.setAttribute('aria-label',$('hunt-name').textContent+t(' · trois phases',' · three phases'));
  $('hunt-help').textContent=page.rpg.hunt[2+lang]+t(' Reproduis de un à trois numéros avant l’impact. Le diadème absorbe une erreur et la maîtrise donne une seconde de plus.',
    ' Match one to three numbers before impact. A crest absorbs one miss and mastery grants one extra second.');
  for (const layer of ['sky','warden','shards','hunt']) {
    const link=$(layer+'-png');
    link.download=page.id+'-'+layer+'.png';
    link.onclick=()=>link.href=(layer==='sky'?sky:DistrictSprites.sheet(page.rpg.sky,layer)).toDataURL();
    link.href='#';
    link.hidden=layer==='shards'&&!page.rpg.suture;
  }
  showKart();showBoard();showArena();showOrders();showDuel();showMelee();
  const suffix='?world='+encodeURIComponent(page.world)+(lang?'&lang=en':'');
  $('watch').href='veilleurs.html'+suffix;$('garage').href='garage.html'+suffix;
  $('school').href='pilotage.html'+suffix;
  const url='interieurs.html?world='+encodeURIComponent(page.world)+(lang?'&lang=en':'');
  $('sanctum').href=url+'&sanctum=1';
  $('depth').href=url+'&depths=1';$('counter').href=url+'&counter=1';$('city').href='cite.html#'+page.id;
  const hash='#'+encodeURIComponent(page.world);
  if(location.hash!==hash){
    try{history.replaceState(null,'',hash);}
    catch{if(location.protocol==='file:')location.replace(hash);}
  }
}
function select(){
  page=atlas.find(d=>d.world===$('world').value);
  if(page)render();
}
function filter(){
  const terms=searchKey($('search').value).trim().split(/\s+/);
  const matches=atlas.filter((d,i)=>terms.every(w=>names[i].includes(w)));
  $('world').replaceChildren(...matches.map(d=>new Option(d.world,d.world,false,d===page)));
  $('total').textContent=matches.length+' / '+atlas.length+t(' univers',' worlds');
  $('none').hidden=!!matches.length;
  $('maps').hidden=$('links').hidden=$('world').disabled=!matches.length;
  $('prev').disabled=$('next').disabled=matches.length<2;
  if(matches.length)select();
}
function setup(){
  document.documentElement.lang=lang?'en':'fr';
  const strings={school:['École de précision →','Precision school →'],'hunt-png':['Traque · 3 phases PNG ↓','Hunt · 3 phases PNG ↓'],'warden-png':['Sentinelle · 3 phases PNG ↓','Warden · 3 phases PNG ↓'],
    'shards-png':['Éclats et cœur PNG ↓','Shards and core PNG ↓'],sanctum:['Sanctuaire →','Sanctum →'],'sky-png':['Panorama PNG ↓','Skyline PNG ↓'],watch:['Jouer aux Veilleurs →','Play The Watch →'],garage:['Garage des karts →','Kart garage →'],
    'm-title':['06  /  Mêlée','06  /  Melee'],title:['Atlas des terrains','Terrain atlas'],language:['English','Français'],none:['Aucun résultat','No results'],
    city:['Plan du quartier →','District map →'],depth:['Explorer le souterrain →','Explore underground →'],
    counter:['Gardien et boutique →','Guardian and shop →'],reset:['Effacer la séquence','Reset sequence'],
    'search-label':['Recherche','Search'],'world-label':['Univers','World'],'t-title':['02  /  Tactique','02  /  Tactics'],
    'layer-label':['Calque','Layer']};
  for(const [id,pair] of Object.entries(strings))$(id).textContent=pair[lang];
  $('prev').setAttribute('aria-label',t('Précédent','Previous'));
  $('next').setAttribute('aria-label',t('Suivant','Next'));
  $('mission').setAttribute('aria-label',t('Mode FPS','FPS mode'));
  const m=Math.max(0,$('mission').selectedIndex);
  $('mission').replaceChildren(...['Extraction',t('Dernier signal','Last signal'),t('Infestation','Infestation'),t('Chasse au champion','Champion hunt')].map((s,i)=>new Option(s,i)));
  $('mission').selectedIndex=m;
  filter();
}
$('world').onchange=select;
$('search').oninput=filter;
$('mission').onchange=showArena;
$('layer').onchange=showBoard;
$('reset').onclick=()=>{picks=[];showOrders();};
$('language').onclick=()=>{lang=1-lang;setup();};
for(const [id,d] of [['prev',-1],['next',1]])$(id).onclick=()=>{
  const s=$('world');
  s.selectedIndex=(s.selectedIndex+d+s.length)%s.length;
  select();
};
page=atlas.find(d=>'#'+encodeURIComponent(d.world)===location.hash)||page||atlas[0];
setup();
