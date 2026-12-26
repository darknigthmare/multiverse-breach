// Nine original Cité venues. References indexed by universe in scripts/bibleCite.
// Plans use actor coordinates. Footprints, sprite anchors and the individual
// export briefs share the same source, including the two states of each pass.
import { path, block, run, site } from './mosaicStreetPlans.js';
import { STREET_ROUTES } from './mosaicStreetRoutes.js';
import { MOSAIC_PERSON_FOOT_OFFSET as FOOT } from './mosaicCityRuntime.js';
import { drawBiomeGround } from './mosaicBiomeGround.js';
import { TAU, ink, cream, gold, chestnut, rect, line, poly, oval, glow, at, floor, flag, stone, windowPane, door } from './mosaicFacadeBrushes.js';

const CASTLE='BlazBlue', RIDGE='Brütal Legend', CRYPT='Crypt of the NecroDancer', INFERNO='Guitar Hero';
const DEN='Killer Instinct', SCHOOL='Rival Schools', JAZZ='Skullgirls', PIER='Streets of Rage', COURT='Tekken';
const black='#110f21', snow='#fff5e0', copper='#bb6141', red='#d53544', ice='#7efaff', rose='#ff61a1';
const sides=[-1,1];

function venue(name,brief,palette,props,relays,route,streets,draw) {
  function plan() {
    return {
      landmarks:props.map(([id,x,y,w,h])=>block(id,id==='pass'?'gate':h>=125?'stacks':'kiosk',x,y,w,h)),
      paths:[path('circuit',70,[180,245],...route,[1740,245]),...streets.map(s=>path(...s))],
      sites:relays.map((s,i)=>site(i?'B':'A',...s)),
      flow:run(...STREET_ROUTES[name].slice(3),...route)
    };
  }
  const sprites=Object.fromEntries(props.map(([id,,,,,text])=>[id,text]));
  const [base,surface,rim,trim,light]=palette;
  function ground(c,d,l) {
    drawBiomeGround(c,d,l);
    c.save();c.translate(0,FOOT);
    // Keep the five southern feeders and both eastern streets visible
    // through the seam between the local palette and the outer district.
    c.beginPath();c.rect(0,-FOOT,1800,1124);c.clip();
    rect(c,0,-FOOT,1800,1124,base);
    c.lineJoin='round';c.lineCap='round';
    foundation(c,name,palette);
    const roads=l.paths.filter(p=>!p.id.startsWith('outer-')||p.id.startsWith('outer-link-')||p.id==='outer-entrance'||p.id==='outer-market-road');
    for(const [color,padding] of [[black,10],[rim,6],[black,1],[surface,-4]]) {
      for(const {points,width} of roads)line(c,points,color,width+padding);
    }
    for(const {points,width} of roads){
      if(name===RIDGE||name===SCHOOL||name===PIER) {
        c.setLineDash(name===SCHOOL?[24,3]:[19,12]);
        line(c,points,trim+'99',3);c.setLineDash([]);
      } else if(name===CRYPT||name===INFERNO||name===COURT){
        c.setLineDash(name===CRYPT?[40,8]:[4,14]);
        line(c,points,rim+'44',width-9);c.setLineDash([]);
      }
    }
    apron(c,name,palette);
    for(const {points,width} of roads){
      // Low stone kerbs, lights or rail spikes along the longer stretches.
      for(let i=1;i<points.length;i++){
        const [x,y]=points[i-1],[u,v]=points[i];
        const d=Math.hypot(u-x,v-y);
        if(d<155)continue;
        const ax=(u-x)/d,ay=(v-y)/d;
        for(let length=47;length<d-29;length+=43){
          for(const s of sides){
            const px=x+ax*length-ay*s*(width-11)/2,py=y+ay*length+ax*s*(width-11)/2;
            if(py>540&&py<790&&px>605&&px<1070)continue;
            rect(c,px-2,py-2,4,4,black+'60');
            rect(c,px-1,py-2,3,3,light+'95');
          }
        }
      }
    }
    for(let i=0;i<3200;i++){
      const x=(i*163)%1797,y=(i*149)%1060;
      rect(c,x,y,1+i%4,2,i%5?black+'1c':snow+'26');
    }
    for(const b of l.landmarks)if(!b.id.startsWith('outer-')){
      const x=b.x-b.w/2,y=b.y-b.h/2;
      floor(c,x,y,b.w,b.h,black+'68',rim+'98');
      for(const j of sides)for(const k of sides)rect(c,b.x+j*(b.w/2-5),b.y+k*(b.h/2-5),4,4,trim);
    }
    c.restore();
  }

  // Local two-unit grid, shared by live scenery, arrival cards and the atlas.
  const art=new Map();
  function paint(c,b) {
    if(b.id==='pass')barrier(c,b,palette,name);
    else draw(c,b.id,b.w/2-4);
  }
  function prop(c,d,b,time,{player}={}) {
    c.save();c.translate(b.x,b.y+FOOT+b.h/2);
    if(player && player.y<b.y && player.y>b.y-235 && Math.abs(player.x-b.x)<b.w/2+20)c.globalAlpha*=.38;
    if(!b.opened)oval(c,4,-3,b.w*.54,13,black+'8b');
    const key=b.opened?'open':b.id;
    let layer=art.get(key);
    if(!layer && c.canvas?.ownerDocument) {
      const tile=c.canvas.ownerDocument.createElement('canvas');
      tile.width=Math.ceil(b.w/2)+58;tile.height=174;
      const brush=tile.getContext('2d');
      if(brush) {
        brush.scale(.5,.5);brush.translate(tile.width,316);
        brush.lineJoin='round';paint(brush,b);
        art.set(key,tile);layer=tile;
      }
    }
    if(layer){c.imageSmoothingEnabled=false;c.drawImage(layer,-layer.width,-316,2*layer.width,348);}
    else paint(c,b);
    c.restore();
  }
  function air(c,d,l,time,{reducedMotion}={}) {
    const t=reducedMotion?0:time;
    c.save();c.translate(0,FOOT);
    if(name===CRYPT) {
      for(let j=0;j<4;j++)for(let i=0;i<7;i++){
        const x=696+i*48,y=558+j*48;
        if((i+j)%4===Math.floor(t*2.25)%4)rect(c,x,y,42,42,light+'47');
      }
    } else if(name===JAZZ||name===INFERNO){
      for(const s of sides) {
        const x=830+s*315,dx=830+s*Math.sin(t*.85)*300;
        poly(c,[[x-5,414],[x+5,414],[dx+104,813],[dx-104,813]],(s>0?light:trim)+'1c',null);
        oval(c,dx,813,104,27,(s>0?light:trim)+'2a');
      }
    } else if(name===PIER) {
      for(let i=0;i<44;i++)rect(c,(113*i+t*18)%1730,853+(i*29)%137,10+i%6*5,3,i%3?ice+'44':rose+'77');
    } else {
      const rising=name===DEN||name===RIDGE;
      for(let i=0;i<45;i++){
        const x=(i*761+26*t+10*Math.sin(i+t))%1750,y=(i*167+38*t)%1030;
        rect(c,x,rising?1030-y:y,i%3+3,4,i%2?light+'b6':trim+'ba');
        if(rising)rect(c,x,1034-y,2,7,trim+'62');
      }
    }
    c.restore();
  }
  return {plan,ground,prop,air,sprites,brief};
}

function gem(c,x,y,r,color) {
  poly(c,[[x,y-r],[x+r*.75,y],[x,y+r],[x-r*.75,y]],color,black,3);
  poly(c,[[x,y-r+3],[x,y+1],[x-r*.75+2,y]],snow,null);
}
function pillar(c,x,y,w,h,color,trim) {
  floor(c,x-w/2,y-h,w,h,color,black);
  rect(c,x-w/2+3,y-h,3,h,snow+'72');
  rect(c,x+w/4,y-h,w*.25,h,black+'5a');
  for(const yy of [y-10,y-h])floor(c,x-w*.65,yy,w*1.3,9,trim);
}
function barrier(c,b,[base,,rim,trim,light],name) {
  const x=b.w/2-13;
  for(const s of sides){
    pillar(c,x*s,-2,19,65,base,rim);
    gem(c,x*s,-72,10,b.opened?ice:light);
    rect(c,x*s-4,-35,8,17,b.opened?ice:trim);
  }
  if(b.opened) {
    for(let j=0;j<3;j++)line(c,[[-14,-8-j*9],[0,-14-j*9],[14,-8-j*9]],ice,3);
  } else {
    floor(c,-x,-50,x*2,36,base,black);
    for(let i=-x+4;i<x-3;i+=10){
      if(name===CASTLE||name===COURT||name===DEN)floor(c,i,-57,4,51,rim);
      else if(name===CRYPT||name===INFERNO||name===JAZZ)rect(c,i,-41,6,6+i*i%18,light);
      else line(c,[[i-2,-19],[i+6,-45]],trim,4);
    }
    for(const y of [-45,-22])floor(c,-x-2,y,2*x+4,5,trim);
    gem(c,0,-31,20,light);
  }
}

function fan(c,x,y,r,count,colors,arc=TAU) {
  for(let i=0;i<count;i++){
    const a=arc*i/count-(arc===TAU?0:Math.PI),b=a+arc/count*.66;
    poly(c,[[x,y],[x+r*Math.cos(a),y+r*Math.sin(a)],[x+r*Math.cos(b),y+r*Math.sin(b)]],colors[i%colors.length],null);
  }
}

function foundation(c,n,[,surface,rim,trim,light]) {
  if(n===COURT||n===PIER) {
    for(let j=0;j<51;j++){
      const y=j*22-24;
      for(let i=-j%3;i<15;i++){
        const x=i*129+(j%3)*43;
        rect(c,x,y,127,20,(j+i)%2?surface+'62':rim+'46');
        rect(c,x+3,y+1,120,2,snow+'26');rect(c,x+5,y+9,4,3,black+'76');
      }
    }
    if(n===PIER){
      rect(c,0,833,1799,194,'#0c2e54');
      for(let i=0;i<520;i++){
        const x=i*137%1780,y=833+i*53%190;
        rect(c,x,y,8+i%7*4,2+i%4,i%7?ice+'27':rose+'66');
      }
    }
  } else if(n===SCHOOL) {
    for(let k=0;k<19;k++)rect(c,95*k,-23,95,1110,k%2?'#7abd7b':'#6aa771');
    for(let i=0;i<3;i++){
      const x=300+i*594;
      rect(c,x-153,257,306,277,'#437e70');
      line(c,[[x,257],[x,534]],snow,4);
      oval(c,x,396,76,76,null,snow,4);
    }
  } else if(n===CASTLE||n===CRYPT||n===JAZZ) {
    for(let i=0;i<38;i++)for(let j=-1;j<23;j++){
      const x=48*i,y=48*j;
      const color=(i+j)%2?surface+'57':rim+'41';
      if(n===CASTLE)poly(c,[[x,y-24],[x+24,y],[x,y+24],[x-24,y]],color,black+'57');
      else {
        rect(c,x,y,46,46,color);
        rect(c,x+2,y+2,42,3,snow+'16');
        if(n===JAZZ&&!(i%4+j%4))fan(c,x,y,72,8,[rim+'88',trim+'44'],Math.PI);
      }
    }
  } else {
    for(let i=0;i<225;i++){
      const x=(i*263)%1790,y=(i*147)%1061;
      poly(c,[[x-51,y],[x+5,y-33],[x+59,y-24],[x+32,y+26],[x-11,y+17]],i%2?surface+'6d':rim+'36',black+'66',3);
      if(i%3===0)line(c,[[x-42,y],[x+6,y-29],[x+34,y-23]],light+'64',3);
    }
  }
}

function apron(c,n,[,,rim,trim,light]) {
  if(n===INFERNO){
    for(let j=-2;j<=2;j++){
      const hue=[ice,rose,gold,'#a9ee70',red][j+2];
      line(c,[[727+j*12,514],[727+j*14,680],[820+j*20,798],[820+j*30,1040]],black,9);
      line(c,[[727+j*12,514],[727+j*14,680],[820+j*20,798],[820+j*30,1040]],hue,4);
      for(let i=0;i<3;i++){
        const x=727+j*(12+i),y=554+48*i;
        if((i+j)%3===0)oval(c,x,y,9,7,hue,ink,3);
      }
    }
    for(const s of sides)for(let i=0;i<14;i++){
      const x=727+s*51+i*7,y=679+i*9;
      oval(c,x,y,4,4,i%2?gold:cream);
    }
    for(let j=-1;j<=1;j++){
      const x=782+j*16;
      oval(c,x,746,9,6,light,ink,3);
    }
  } else if(n===SCHOOL) {
    for(const x of [345,1203]){
      rect(c,x,694,194,10,'#4c855c');
      for(let i=0;i<43;i++)rect(c,x+5*i,688+i%5,3,7,'#c4cb79');
    }
    for(const x of [570,1040]){
      const side=x>820?1:-1;
      for(let j=0;j<2;j++){
        const start=x+side*j*27;
        line(c,[[start,719],[start+side*22,736],[start,753]],snow,6);
      }
    }
    for(let i=-3;i<=3;i++)rect(c,102,750+i*15,1630,2,snow+'c2');
    for(let i=0;i<8;i++)rect(c,535,705+i*13,9,12,i%2?snow:red);
    line(c,[[1200,705],[1200,795]],snow,6);
  } else if(n===CRYPT) {
    for(let j=0;j<4;j++)for(let i=0;i<7;i++){
      const x=696+i*48,y=558+j*48;
      floor(c,x,y,42,42,(i+j)%2?'#65438b':'#33265e',rim);
      rect(c,x+4,y+4,34,4,(i+j)%2?light:trim);
      gem(c,x+21,y+23,9,(i+j)%2?trim:rim);
    }
  } else if(n===JAZZ){
    fan(c,832,783,230,19,[light+'78',trim+'67'],Math.PI);
    for(let i=0;i<13;i++){
      const angle=Math.PI*i/12;
      oval(c,832+197*Math.cos(angle),783-197*Math.sin(angle),5,5,cream,ink);
    }
    gem(c,832,750,31,trim);
    for(const x of [634,1046])for(let i=-2;i<=2;i++)rect(c,x+i*11,749,6,61,cream+'b7');
  } else if(n===PIER) {
    for(let j=0;j<9;j++){
      const x=260+j*173;
      for(let i=0;i<6;i++)rect(c,x+i*11,570,9,6+i*5,i%2?ice+'44':rose+'55');
    }
    for(let j=0;j<2;j++)line(c,[[74,725+j*75],[1738,725+j*75]],gold,4);
    for(let i=0;i<11;i++)rect(c,870,724+i*7,83,4,snow+'ae');
  } else if(n===COURT){
    // Woven mats with alternately oriented reeds and deep indigo hems.
    for(let i=-2;i<=2;i++){
      const x=820+i*75-38;
      floor(c,x,574,73,204,i%2?'#c19862':'#b68b53','#4e3544');
      for(let j=0;j<39;j++)rect(c,x+3,578+j*5,67,2,'#7953324d');
      for(const inset of [1,68])rect(c,x+inset,575,4,202,'#433341');
      for(let j=0;j<8;j++)rect(c,x+1,582+j*26,4,6,gold);
    }
    const lacquer='#743535a1';
    for(let j=0;j<3;j++){
      const a=TAU*j/3;
      c.save();c.translate(821,676);c.scale(1.19,.79);c.rotate(a);
      oval(c,0,-48,23,23,lacquer);
      poly(c,[[-19,-59],[7,-79],[34,-69],[53,-56],[68,-33],[29,-56],[10,-43]],lacquer,null);
      c.restore();
    }
    for(let i=0;i<2;i++)oval(c,820,676,109+i*9,70+i*5,null,lacquer,i?3:6);
  } else if(n===DEN){
    // Three worn claw cuts on the sparring circle.
    oval(c,809,684,157,110,'#435453',rim,7);
    oval(c,809,684,145,98,null,trim,3);
    for(let j=-1;j<2;j++){
      const x=806+j*37;
      poly(c,[[x+65,604],[x+38,664],[x-75,761],[x-45,704]],'#253136',black+'92',3);
      line(c,[[x+65,604],[x+38,664],[x-70,759]],trim,3);
    }
    for(const s of sides)for(let i=0;i<3;i++){
      const x=808+s*(181+i*28);
      line(c,[[x,656],[x+s*14,680],[x,704]],trim+'cc',7);
    }
  } else if(n===RIDGE) {
    // Riveted steel platform at the centre of the amphitheatre.
    for(const j of [0,1]){
      const r=138-21*j;
      const points=Array.from({length:10},(_,i)=>[820+Math.cos(i*TAU/10)*r,690+Math.sin(i*TAU/10)*r*.78]);
      poly(c,points,j?'#8a4c38':'#4c3640',j?black:rim,4);
      if(!j)for(const [x,y] of points)oval(c,x,y,6,6,gold,ink);
    }
    for(let i=0;i<10;i++){
      const a=i*TAU/10;
      line(c,[[820,690],[820+Math.cos(a)*126,690+Math.sin(a)*98]],'#382832',3);
      oval(c,820+Math.cos(a)*105,690+Math.sin(a)*80,4,4,trim);
    }
    oval(c,820,690,69,55,'#664039',gold,4);
    poly(c,[[850,648],[812,648],[785,701],[818,695],[794,737],[860,677],[830,681]],gold,ink,3);
  } else if(n===CASTLE) {
    oval(c,802,684,113,99,'#292752','#bd8ddd',4);
    for(let i=0;i<12;i++){
      const a=i*TAU/12;
      gem(c,802+Math.cos(a)*107,684+Math.sin(a)*94,10,i%3?trim:gold);
    }
    oval(c,799,685,65,66,'#e5b879',light,4);
    oval(c,821,663,56,56,'#292752');
    gem(c,831,662,23,light);
    for(const [x,y] of [[782,683],[805,640],[852,696],[870,646]])gem(c,x,y,6,cream);
    for(const s of sides)for(let i=0;i<19;i++){
      const x=(s<0?337:1262)+i*12,y=570+Math.sin(i*.48)*9;
      oval(c,x,y,6,3,'#699579');
      if(i%3===0)oval(c,x+3,y-5,4,4,rose+'aa');
    }
  }
}

// The north path brushes the crenellations. The garden below fans out
// from the pavilion, with its shortcut between the two clipped yews.
const castle=venue(CASTLE,
  'Le pavillon de minuit se dresse entre les flèches violines. Un croissant de cuivre regarde la rosace bleue de la cour. Enchâsser la grille dans deux ifs à l’ouest et dessiner des parterres en pointe entre les allées obliques. Les terrasses méridionales longent le bassin et le labyrinthe.',
  ['#17253e','#384478','#9081b8','#d28cd3','#ffe399'],[
    ['thorn',222,430,153,151,'Bosquet du couchant. Trois ifs en pointes bleu nuit, roses carmin en petites grappes et bordure de pierres mauves.'],
    ['chapel',474,420,179,161,'Chapelle du couchant. Flèche lavande étroite sous un épi doré et longues fenêtres en ogive lumineuses.'],
    ['pavilion',834,445,354,146,'Pavillon de minuit. Double flèche d’ardoise sur un perron ivoire, grande verrière en rosace et croissant doré au faîte.'],
    ['turret',1142,434,125,167,'Tourelle des astres. Un cône pourpre ajouré de losanges clairs couronne la tour d’angle aux vitraux roses.'],
    ['rose',1330,470,140,96,'Massif aux roses. Deux étages de buis parsemés de roses rouges à cœur or dans un socle mauve.'],
    ['belfry',1608,438,153,167,'Clocheton du levant. Haute tour de pierre à toiture aubergine et cadran d’or sous les combles.'],
    ['yew',164,647,112,117,'If de gauche. Haie taillée en fuseaux sombres avec feuillage bleu et baie rouge, socle bas strié.'],
    ['pass',282,647,120,56,'Grille des ifs. Barreaux lilas à traverse rose avec diamant jaune. Levez la herse entre les deux bornes.'],
    ['bush',397,647,101,121,'If de droite. Trois cônes de feuillage vert bleuté derrière un parterre de roses rouges.'],
    ['fountain',985,663,126,104,'Coupe d’eau bleue. Flèche de cristal, deux vasques d’albâtre et bassin elliptique à reflets de lune.'],
    ['arbour',1558,683,152,112,'Kiosque des courtines. Flèche basse mauve, claire-voie et roses rouges dans le parterre de pied.'],
    ['maze',355,919,255,109,'Labyrinthe de buis. Deux haies dentées parsemées de roses, assises de briques de lavande.'],
    ['pool',1120,922,171,94,'Bassin des lunes. Deux coupes d’eau emboîtées avec un cristal bleu, cercles d’écume sur le rebord.'],
    ['stairs',1413,925,136,102,'Jardin du sud. Une succession de pointes bleu vert sur les briques du parapet, boutons rouges et jaunes.']
  ],[[95,1040,'Balcon des roses','Rose balcony'],[1740,245,'Balustre astral','Star rail']],
  [[392,121],[652,224],[934,115],[1192,235],[1450,119]],[
    ['wall',58,[180,245],[76,349],[76,1040],[1740,1040],[1740,245]],
    ['pavilion',87,[76,555],[461,555],[573,607],[711,607],[820,555],[1080,555],[1200,599],[1492,599],[1740,549]],
    ['dais',85,[820,555],[820,758],[820,1040]],
    ['key',58,[282,555],[282,754],[209,827],[76,827]],
    ['gables',52,[392,121],[340,264],[340,555]],
    ['ivy',68,[652,224],[611,265],[611,607]],
    ['bell',58,[1192,235],[1448,323],[1448,599]],
    ['upper',51,[934,115],[1041,222],[1041,555]],
    ['cut',60,[1448,599],[1370,777],[1140,777],[1080,701],[1080,555]],
    ['crescent',74,[76,827],[282,754],[488,754],[647,807],[820,758],[1140,777]],
    ['blades',62,[461,555],[504,652],[488,754]],
    ['walk',66,[1370,777],[1485,817],[1740,817]],
    ['hedge',48,[647,807],[563,891],[563,1040]],
    ['stone',58,[1370,777],[1256,891],[1256,1040]],
    ['pier',54,[1485,817],[1600,932],[1600,1040]]
  ],castleArt);

function roses(c,r,y) {
  stone(c,-r,y-23,2*r,23,'#443152','#837da3');
  for(let i=0;i<r*2-12;i+=21){
    const x=-r+i+11,h=11+4*(i%5);
    floor(c,x-11,y-26-h,22,h+4,'#164044');
    rect(c,x-8,y-26-h,18,6,'#448883');
    oval(c,x,y-28-h*.5,8,7,'#ad1c56',ink);
    oval(c,x-2,y-31-h*.5,5,4,'#fc6075');
    rect(c,x,y-31-h*.5,4,4,gold);
  }
}
function spire(c,x,y,r,h,clock=false) {
  stone(c,x-r,y-h,2*r,h,'#524259','#9785a3');
  for(let j=0;j<2;j++)floor(c,x-r-4,y-h+j*12,2*r+8,8,cream);
  const a=y-h,t=a-r*1.65;
  poly(c,[[x-r-9,a],[x,t],[x+r+9,a]],'#513871',ink,4);
  poly(c,[[x-r-6,a-2],[x,t+3],[x-8,a-2]],'#9276b8',null);
  for(let i=1;i<4;i++)line(c,[[x-r*i/4,t+r*1.65*i/4],[x+r*i/4,t+r*1.65*i/4]],'#cd93c5');
  gem(c,x,t-3,11,gold);
  if(clock){
    oval(c,x,a+55,29,29,ink,gold,5);
    line(c,[[x-12,a+46],[x,a+55],[x+10,a+34]],cream,4);
  } else {
    for(const s of sides) {
      const px=x+s*r*.4;
      floor(c,px-6,a+38,12,h-52,'#ea86b4');
      gem(c,px,a+35,11,cream);
    }
  }
  floor(c,x-r-2,y-11,2*r+4,10,'#dad1dc');
}
function castleArt(c,id,r) {
  if(id==='pavilion'){
    stone(c,-r+22,-135,2*r-44,133,'#483756','#766aa0');
    poly(c,[[-r,-117],[0,-211],[r,-117]],'#503974',ink,5);
    line(c,[[-r,-111],[0,-205],[r,-111]],gold,6);
    for(const s of sides){
      spire(c,s*(r-32),-1,36,178);
      spire(c,s*77,-8,24,139);
    }
    oval(c,0,-229,36,36,gold,ink);
    oval(c,13,-238,29,29,'#533f78');
    door(c,0,-2,cream,29,40,true);
    oval(c,0,-134,48,48,ink,cream,4);
    fan(c,0,-134,43,12,['#64d6ff','#df72a8']);
    gem(c,0,-134,24,gold);
    for(let i=0;i<3;i++)floor(c,-49-i*9,-15+i*6,98+i*18,5,'#c7bfd7');
  } else if(id==='turret'||id==='belfry'||id==='chapel'||id==='arbour'){
    spire(c,0,-2,Math.min(49,r-9),id==='arbour'?100:156,id==='belfry');
    if(r>60)roses(c,r,-2);
  } else if(id==='pool'||id==='fountain'){
    for(let j=0;j<3;j++){
      const y=-15-j*33,w=r/(j+.98);
      if(j)pillar(c,0,y+26,15,32,'#9583b3',cream);
      oval(c,0,y,w,18,'#706195',ink,4);
      oval(c,0,y-6,w-3,15,'#3287bd',cream,4);
      oval(c,0,y-8,w*.64,6,null,ice);
    }
    gem(c,0,-109,24,ice);
  } else {
    for(let i=-1;i<=1;i++){
      const x=i*r*.55,y=i?-102:-145;
      poly(c,[[x-r*.45,-17],[x,y],[x+r*.45,-17]],'#143d4c',ink,4);
      line(c,[[x-r*.32,-34],[x,y+11],[x+7,y+49]],'#4b8c81',5);
    }
    if(id==='maze'||id==='rose')roses(c,r*.8,-41);
    roses(c,r,-1);
  }
}

// On Bladehenge the western climb snakes round a line of amplifier
// stacks. Only the raised steel chord gives direct access to the blades.
const ridge=venue(RIDGE,
  'Des falaises de baffles ferment les lacets de la crête. Autour du disque de forge, des lames chromées jaillissent d’une couche de basalte fendue. Couper la ligne centrale entre deux blocs d’amplis, puis redescendre par les banquettes décalées, le brasier et les étendards du sud.',
  ['#402530','#87513f','#bf7747','#e7c090','#ff8436'],[
    ['spire',173,438,125,159,'Aiguille du col. Trois pics de roche brune à facettes et fissures de lave orange.'],
    ['stack',417,431,198,154,'Montagne d’amplis. Trois étages de baffles noirs gainés de cuir à cônes de cuivre et rivets.'],
    ['fang',604,435,132,161,'Lame du versant. Lame dentée à deux pans acier plantée dans du basalte fissuré.'],
    ['anvil',835,442,205,158,'Cercle des lames. Trois lames de chrome ouvertes en éventail autour d’un disque de forge circulaire cuivré.'],
    ['tooth',1085,435,144,157,'Glaive du col. Acier bleuté et facette de lumière sur une arête de pierre incandescente.'],
    ['mount',1301,460,188,109,'Mur des amplis. Trois piles pyramidales de haut-parleurs noirs, coins protégés par de l’acier doré.'],
    ['basalt',1587,437,198,175,'Basalte des hauts. Colonnes de roche acérée à trois hauteurs, veinures orange sous les arêtes.'],
    ['banner',269,636,133,109,'Étendards du gué. Deux pavillons rouges sur mâts métalliques montés sur la roche de la crête.'],
    ['flame',462,665,92,82,'Forge du col. Brasier jaune rouge dans un creuset de métal cerclé sur pied riveté.'],
    ['sub',1549,683,212,133,'Baffles du défilé. Triple mur de caissons noirs, membranes de cuivre et coins dorés.'],
    ['fire',319,919,158,104,'Brasier de la route. Grande coupe sous trois flammes fourchues, bordure de cuivre à rivets.'],
    ['left',547,907,84,118,'Amplis de gauche. Deux colonnes de retour à cônes cerclés de bronze dans des caisses de cuir.'],
    ['pass',646,907,110,54,'Pont de cuir. Tablier à chevrons métalliques et losange de feu entre les amplificateurs. Libérer le tablier en remontant la chaîne.'],
    ['right',750,907,94,103,'Ampli de droite. Baffles noirs bas à cône orange, fixations rivetées entre les bornes.'],
    ['bannerRock',1181,914,232,111,'Drapeaux de la crête. Deux drapeaux rouges et cuivrés au-dessus du basalte sur des mâts chromés.'],
    ['boulder',1518,897,152,112,'Bloc du coude. Couronne de trois rochers ferrugineux avec fissure jaune et éclairages rouges.']
  ],[[94,806,'Belvédère des baffles','Speaker lookout'],[1740,978,'Ravin du chrome','Chrome ravine']],
  [[415,254],[637,103],[938,246],[1205,122],[1446,229]],[
    ['ravine',57,[180,245],[63,362],[63,775],[250,1040],[1740,1040],[1740,245]],
    ['summit',81,[63,562],[404,562],[529,592],[668,592],[871,549],[1102,606],[1390,553],[1740,553]],
    ['belt',68,[415,254],[279,350],[279,562]],
    ['plinth',53,[637,103],[701,299],[701,584]],
    ['iron',60,[938,246],[973,321],[973,574]],
    ['pit',60,[1446,229],[1446,545]],
    ['edge',41,[1205,122],[1180,254],[1180,595]],
    ['loop',76,[94,806],[379,806],[561,732],[768,732],[903,808],[1216,808],[1378,754],[1544,806],[1740,806]],
    ['fire',50,[63,562],[144,647],[144,808]],
    ['spur',50,[404,562],[379,618],[379,806]],
    ['fork',77,[668,592],[561,732],[477,850],[477,1040]],
    ['bridge',65,[871,549],[768,732],[646,843],[646,1040]],
    ['flint',58,[768,732],[1051,732],[1102,606]],
    ['drum',65,[1390,553],[1378,754],[1378,1040]],
    ['gap',56,[1051,732],[1051,808],[1001,927],[1001,1040]]
  ],ridgeArt);

function rock(c,r,h) {
  for(const s of [-1,1,0]){
    const x=s*r*.54,y=-h*(s===0?1:s>0?.66:.77),w=r*.45;
    poly(c,[[x-w,-3],[x-w*.77,y*.6],[x-w*.2,y],[x+w*.48,y+11],[x+w,-3]],'#66353a',ink,4);
    poly(c,[[x-w+5,-6],[x-w*.7,y*.6],[x-w*.2,y+5],[x+w*.48,y+12],[x-w*.2,y+21]],'#bd6950',null);
    line(c,[[x-4,y+24],[x+4,y*.56],[x-6,y*.48],[x+5,-5]],'#ff8030',4);
  }
}
function amp(c,x,y,r,hue=gold) {
  floor(c,x-r,y-r*2,2*r,2*r,'#3b3444',black);
  for(const s of sides)for(const d of sides)rect(c,x+s*(r-4)-2,y-r+d*(r-4)-2,4,4,hue);
  for(const [a,tint] of [[.85,black],[.71,hue],[.59,'#5b4454'],[.35,black],[.23,hue]])oval(c,x,y-r,r*a,r*a,tint);
}
function flames(c,x,y,r) {
  at(c,x,y,()=>{
    poly(c,[[-33,-7],[-46,-40],[-24,-30],[-5,-101],[10,-49],[33,-74],[44,-28],[23,-2]],'#de3329',ink,3);
    poly(c,[[-22,-4],[-28,-30],[-11,-16],[-5,-74],[6,-28],[22,-45],[25,-15],[13,-3]],'#ff9f21',null);
    poly(c,[[-11,-1],[-5,-34],[10,-10],[3,-1]],cream,null);
  },r/42);
}
function ridgeArt(c,id,r) {
  if(id==='anvil'||id==='fang'||id==='tooth') {
    for(const s of id==='anvil'?[-1,1,0]:[0]){
      c.save();c.translate(0,-29);c.rotate(s*.47);
      poly(c,[[-24,0],[-34,-117],[-20,-119],[-32,-140],[0,-214],[32,-140],[20,-119],[34,-117],[24,0]],'#8295a1',black,5);
      poly(c,[[-20,-3],[-30,-112],[-15,-119],[-26,-141],[0,-204],[0,0]],'#e4dee0',null);
      line(c,[[2,-6],[2,-163]],'#596383',6);
      gem(c,0,-82,15,gold);
      c.restore();
    }
    rock(c,r,62);
    if(id==='anvil'){
      oval(c,0,-54,51,51,copper,black,4);fan(c,0,-54,44,12,[ink,cream]);
      oval(c,0,-54,26,26,black,gold,5);gem(c,0,-54,15,'#ff4323');
    }
  } else if(['stack','mount','sub','left','right'].includes(id)){
    const count=r>72?3:2,w=r/count;
    for(let i=0;i<count;i++)for(let j=0;j<2+(i===1&&count===3);j++)amp(c,(2*i-count+1)*w,-2-j*2*w,w-1,'#e08a4d');
  } else if(id==='fire'||id==='flame'){
    pillar(c,0,-1,r*.67,70,'#724047',gold);
    for(const j of r<55?[0]:[-1,1,0])flames(c,j*r*.55,-66,j?32:48);
    floor(c,-r,-76,2*r,26,copper,black);
    for(let i=-r+7;i<r;i+=15)rect(c,i,-70,6,6,gold);
  } else if(id==='banner'||id==='bannerRock'){
    for(const s of sides)at(c,s*r*.46,-22,()=>{
      pillar(c,0,0,7,111,'#989aa9',cream);flag(c,0,-74,s>0?red:copper);
    },1.25);
    rock(c,r,66);
  } else rock(c,r,148);
}

// The crypt is all right angles. The pulse follows a checkerboard where
// the five transverse rooms open onto the broad floor of the lower hall.
const crypt=venue(CRYPT,
  'Le premier niveau s’enfonce par degrés rectangulaires dans la roche violette. Les dalles du rythme se répondent par bandes diagonales entre deux piles d’ossements. Installer un orgue dans la travée nord, des alcôves à gemmes et un passage muré entre deux colonnes de briques au levant.',
  ['#190f31','#493563','#8662a2','#ff7e9f','#58ffe0'],[
    ['lamp',190,405,129,161,'Brasier gauche. Flamme turquoise sur pilier de briques violettes patinées, anneau doré sur le socle.'],
    ['coin',410,429,132,161,'Chambre du trésor. Coffre bombé de bois rouge à ferrures dorées avec serrure émeraude sur trois marches.'],
    ['wall',608,435,128,165,'Mur de la crypte. Pile de briques irrégulières violettes, quatre crénelures et diamant framboise.'],
    ['organ',845,443,238,157,'Orgue souterrain. Sept grands tuyaux en gradins, appliques or et touches ivoire devant un losange menthe.'],
    ['bones',1107,416,138,169,'Ossuaire nord. Crâne d’ivoire stylisé aux cavités sombres encastré dans une niche améthyste.'],
    ['stone',1301,468,113,97,'Contrefort de la herse. Briques pourpres en quinconce, sommet en créneaux, losange de verre rose.'],
    ['pass',1423,444,124,54,'Porte musicale. Barrettes de rythme vert menthe entre deux rails roses. Coulisser le panneau dans les murs latéraux.'],
    ['column',1585,432,180,167,'Mur de la porte. Épaisses assises de briques lavande, créneaux et diamant étincelant au milieu.'],
    ['loot',191,638,118,117,'Cachette du butin. Grand coffre roux sur un degré violet avec ferrures jaunes et pierre verte.'],
    ['bonesLeft',402,663,126,133,'Ossuaire ouest. Crâne ivoire schématique avec dents carrées et niche de pierre violette.'],
    ['lampEast',1600,670,156,132,'Torche du couloir. Brasier de feu turquoise en couronne dans une coupe dorée sur un pilier pourpre.'],
    ['grave',265,929,163,122,'Tombeau du sud. Au centre du mur à créneaux, un cristal rose dans une niche de briques.'],
    ['treasure',665,916,165,116,'Coffre des basses. Couvercle à deux niveaux en bois acajou, ferrures jaunes et serrure menthe.'],
    ['organSmall',1150,924,199,112,'Petit orgue. Sept tuyaux de métal bleu, clavier noir et blanc et diamant vert au-dessus du sommier.'],
    ['boneEast',1422,915,130,99,'Niche du retour. Crâne calcaire aux deux orbites noires sur trois lits de pierres violettes.']
  ],[[79,282,'Angle des osselets','Bone corner'],[1310,1040,'Galerie des basses','Bass gallery']],
  [[308,245],[580,245],[861,245],[1155,245],[1423,245]],[
    ['corridor',63,[180,245],[79,245],[79,1040],[1740,1040],[1740,245]],
    ['nave',91,[79,565],[1740,565]],
    ['aisle',68,[79,781],[1740,781]],
    ['beat',95,[851,565],[851,1040]],
    ['gems',53,[308,245],[308,565],[308,781]],
    ['coins',48,[580,245],[518,245],[518,565],[518,781],[518,1040]],
    ['cross',46,[727,245],[700,245],[700,565]],
    ['arcade',53,[995,245],[995,565],[995,1040]],
    ['passage',65,[1423,245],[1423,565]],
    ['hollow',61,[1220,245],[1220,565],[1220,781]],
    ['break',67,[1490,565],[1490,781],[1571,781],[1571,1040]],
    ['vault',51,[1310,781],[1310,1040]],
    ['seam',46,[518,665],[710,665],[710,781]],
    ['crypt',46,[995,665],[1220,665]]
  ],cryptArt);

function cryptArt(c,id,r) {
  const jade='#73fed9';
  stone(c,-r,-34,2*r,34,ink,'#705086');
  if(id.startsWith('organ')){
    for(let i=-3;i<=3;i++){
      const x=i*r*.26,y=-183+22*Math.abs(i);
      pillar(c,x,-35,r*.23,25-y*.98,'#5680a3',gold);
      floor(c,x-4,y-8,8,19,ink);
    }
    floor(c,-r+4,-93,2*r-8,64,'#482853');gem(c,0,-94,23,jade);
    for(let j=0;j<14;j++){
      const w=(r-9)/7,x=-r+9+j*w;
      floor(c,x,-63,w-1,31,cream);
      if(j%7!==2&&j%7!==6)rect(c,x+w-5,-65,8,18,black);
    }
  } else if(id==='loot'||id==='coin'||id==='treasure'){
    floor(c,-r+6,-98,2*r-12,65,'#8a3541');
    floor(c,-r+14,-112,2*r-28,16,copper);
    for(let y=-107;y<-35;y+=15)rect(c,-r+17,y,2*r-34,4,'#ffb54155');
    for(const s of sides)floor(c,s*(r-21)-4,-110,8,77,gold);
    floor(c,-r+4,-85,2*r-8,11,gold);
    gem(c,0,-73,20,jade);
  } else if(id.startsWith('lamp')){
    stone(c,-28,-105,56,89,ink,'#875394');
    floor(c,-40,-121,80,18,gold);
    poly(c,[[-28,-122],[-39,-159],[-21,-152],[-8,-211],[15,-161],[30,-184],[37,-145],[24,-122]],'#109ebd',ink,4);
    poly(c,[[-17,-122],[-17,-163],[-6,-148],[0,-185],[22,-147],[11,-122]],jade,null);
    glow(c,0,-155,58,jade+'77');
  } else {
    stone(c,-r,-122,r*2,110,ink,'#65507d');
    for(let i=0;i<4;i++)stone(c,-r+i*r*.53,-145,r*.4,24,ink,'#826499');
    if(id.startsWith('bone')){
      floor(c,-39,-108,78,58,cream);
      floor(c,-28,-121,56,15,cream,cream);
      for(const s of sides)rect(c,17*s-10,-93,21,24,black);
      rect(c,-5,-73,10,14,ink);
      for(let j=-1;j<2;j++)floor(c,j*17-6,-54,12,16,cream);
    } else {
      floor(c,-34,-111,68,81,'#38183f');
      gem(c,0,-71,34,rose);glow(c,0,-72,37,rose+'44');
    }
  }
}

const inferno=venue(INFERNO,
  'La rampe des guitares descend vers le portail avec cinq cordes de couleur. Sous les poursuites ambrées du proscenium, dessiner un second passage en biais vers les gradins côté jardin. Les caissons, fûts de batterie et gueules de feu cernent la fosse. La porte raccourcit le trajet derrière les retours du sud.',
  ['#2b1326','#772637','#df5141','#ffbc3d','#ff5e76'],[
    ['vents',215,425,164,179,'Bouches de feu. Trois langues orange et vermillon sortent du gril d’une conduite noire à rivets.'],
    ['rig',432,420,108,155,'Poursuite de gauche. Rampe verticale en profilés acier, trois foyers circulaires ambre couronnés de flammes.'],
    ['ampLeft',585,451,114,123,'Retour jardin. Deux colonnes d’enceintes sang-de-bœuf à membranes orange, boutons clairs et plaque de cuivre.'],
    ['guitar',795,448,254,144,'Totem de scène. Deux guitares écarlates en V, manches noirs écartés au-dessus des fûts orange et d’une grosse caisse étoilée.'],
    ['rigRight',1051,442,97,145,'Poursuite de droite. Trois disques de lumière jaunes sur tour en croisillons métalliques à couronne rouge.'],
    ['cabinet',1204,433,116,156,'Retour cour. Deux piles de trois baffles cerclés de rouge et panneau orange de réglage.'],
    ['pyro',1387,451,138,104,'Pyrotechnie latérale. Conduite couleur charbon, rivets de cuivre et jets de feu jaune et rouge.'],
    ['drums',1607,415,146,183,'Batterie de coulisse. Grosse caisse de cuivre à étoile rouge et deux toms jumeaux sous les cymbales de bronze.'],
    ['console',362,663,170,113,'Table de mixage. Châssis trapézoïdal, sept curseurs pâles, chaînes de diodes colorées et deux vumètres.'],
    ['wedge',954,657,108,104,'Baffle au sol. Deux paires de caissons noirs à cônes rouges et panneau de réglage orange.'],
    ['speakers',1555,679,193,142,'Mur du son. Deux colonnes de haut-parleurs rouges en bordure de fosse, tête d’ampli cuivrée.'],
    ['backs',340,904,212,98,'Régie du fond. Table noire à curseurs sur sept pistes, vumètres jaunes et diodes sur deux rangées.'],
    ['flue',595,919,131,107,'Évent de fosse. Flammes tricolores jaillissant derrière un conduit strié de cuivre.'],
    ['fire',1085,918,154,121,'Évent du vide. Bouche de feu avec grille noire, tuyau transversal de cuivre à têtes de boulons.'],
    ['pass',1231,918,132,44,'Accès au fond de la fosse. Barres rouges à hauteurs variables sous une traverse dorée qui glisse dans le plancher.'],
    ['stack',1400,919,200,112,'Caissons de fosse. Haut-parleurs rouges montés deux par deux sous une tête d’ampli et boutons or.']
  ],[[64,740,'Régie des flammes','Pyro desk'],[1740,245,'Coulisses du duel','Duel backstage']],
  [[311,127],[588,236],[819,114],[1102,249],[1435,142]],[
    ['stage',77,[180,245],[64,361],[64,1040],[1740,1040],[1740,245]],
    ['apron',68,[64,561],[503,561],[727,606],[959,555],[1237,555],[1393,592],[1740,548]],
    ['strings',133,[727,540],[727,680],[820,798],[820,1040]],
    ['pit',70,[64,740],[227,740],[311,824],[564,824],[820,798],[998,798],[1176,748],[1366,748],[1494,802],[1740,802]],
    ['pyro',56,[311,127],[343,246],[343,561]],
    ['fold',57,[588,236],[509,281],[509,561],[562,668],[562,824]],
    ['frets',44,[819,114],[963,258],[963,555]],
    ['truss',44,[1102,249],[1126,323],[1126,555]],
    ['brim',44,[1435,142],[1490,273],[1490,580]],
    ['rear',58,[727,680],[879,761],[1045,761],[1162,555]],
    ['pass',78,[1231,748],[1231,1040]],
    ['desk',49,[503,561],[476,735],[491,824],[476,1040]],
    ['aisle',57,[227,740],[154,827],[154,1040]],
    ['safety',71,[1494,802],[1564,872],[1564,1040]]
  ],infernoArt);

function axe(c,x,y,side) {
  c.save();c.translate(x,y);c.rotate(side*.4);
  floor(c,-9,-206,18,143,'#562936');
  for(let i=0;i<10;i++)rect(c,-8,-83-i*12,16,3,gold);
  poly(c,[[-10,-203],[-9,-230],[13,-247],[11,-205]],red,ink,4);
  for(let i=0;i<3;i++)rect(c,-15,-229+9*i,29,4,cream);
  poly(c,[[-48,1],[-13,-89],[12,-89],[51,1],[0,-25]],red,black,5);
  poly(c,[[-33,-18],[-7,-77],[8,-77],[21,-36],[-2,-44]],cream,null);
  for(let j=-1;j<=1;j++)rect(c,j*4-1,-207,2,163,ink);
  c.restore();
}
function infernoArt(c,id,r) {
  if(id==='guitar'||id==='drums'){
    for(const s of sides) {
      if(id==='guitar')axe(c,s*66,-18,s);
      pillar(c,s*r*.73,-4,6,104,'#7c7283',cream);
      oval(c,s*r*.73,-108,29,8,gold,ink,3);
      floor(c,s*26-23,-113,46,44,copper);oval(c,s*26,-114,23,9,snow,ink);
    }
    oval(c,0,-48,48,48,'#602331',cream,4);
    oval(c,0,-48,41,41,ink,gold,4);
    fan(c,0,-48,37,5,[red,gold]);gem(c,0,-48,15,cream);
  } else if(id==='rig'||id==='rigRight'){
    for(const s of sides)pillar(c,s*30,-1,8,181,'#817287',cream);
    for(let i=0;i<3;i++){
      const y=-39-i*56;
      for(const s of sides)line(c,[[s*29,y-27],[-s*29,y+27]],'#877991',8);
      oval(c,0,y,22,22,gold,black,5);oval(c,0,y,14,14,cream);
      glow(c,0,y,44,'#ffd54688');
    }
    flames(c,0,-181,29);
  } else if(['pyro','flue','fire','vents'].includes(id)){
    for(let i=-1;i<2;i++)flames(c,i*r*.52,-45,i===0?57:29);
    floor(c,-r,-58,r*2,57,'#612837');
    for(let i=-r+6;i<r-6;i+=13){rect(c,i,-45,6,39,black);rect(c,i,-55,5,5,gold);}
  } else if(id==='console'||id==='backs'){
    poly(c,[[-r,0],[-r+10,-110],[r-10,-110],[r,0]],'#2a273c',black,4);
    for(const s of sides){
      floor(c,s*31-25,-100,50,21,gold);
      line(c,[[s*31,-79],[s*43,-98]],red,4);
    }
    for(let i=-3;i<=3;i++){
      const x=i*18;
      rect(c,x-3,-59,6,54,black);
      rect(c,x-6,-56+i*i*4,12,8,snow);
      for(let j=0;j<3;j++)rect(c,x-6+j*5,-71,4,6,[rose,ice,gold][j]);
    }
  } else {
    const w=Math.min(r/2,36),h=r<59?2:3;
    for(const s of sides)for(let i=0;i<h;i++)amp(c,s*w,-w*i*2,w-1,'#ff5247');
    floor(c,-w*2,-w*h*2-21,4*w,20,copper);
    for(let i=-4;i<=4;i++)rect(c,i*w*.4,-w*h*2-16,5,8,cream);
  }
}

// Three claw alleys rise out of the smoke. The cut under the eastern
// terrace stays closed until both braziers have been visited.
const den=venue(DEN,
  'Le sanctuaire de Jago s’appuie contre le mur de la grotte, un fronton de cuivre et de jade percé de crocs. Ouvrir trois ruelles en griffes depuis le cercle d’entraînement. Dessiner des draperies safran aux extrémités, des braseros et une herse encaissée dans les rochers de l’est.',
  ['#243941','#50605c','#c09255','#e88b37','#ffe690'],[
    ['peak',184,449,131,163,'Roche du couchant. Trois pointes de granit vert aux fractures sombres et arêtes jade autour d’un tronc de pierre.'],
    ['silk',347,402,122,158,'Prière du versant. Deux banderoles safran très longues nouées à une traverse sur un socle de schiste.'],
    ['censer',563,430,210,165,'Grand encensoir. Brûle-parfum à deux anses de cuivre sur un socle échelonné avec trois bâtons inclinés.'],
    ['temple',840,446,269,138,'Sanctuaire de Jago. Relief de tigre en or strié de noir, œil de jade de chaque côté de la clé de voûte, crocs d’ivoire devant la grotte sombre.'],
    ['gong',1110,424,140,159,'Gong du Tigre. Disque jaune à anneau brun et battant de jade suspendu par deux cordes dans un portique de bois.'],
    ['wall',1278,461,128,100,'Roc oriental. Cristaux de schiste vert autour d’une aiguille de pierre à reflets émeraude.'],
    ['pass',1405,461,120,54,'Grille de la tanière. Pointes de cuivre entre les piliers d’ardoise. Remonter le treillis pour révéler les chevrons.'],
    ['shrine',1585,432,206,164,'Alcôve du gué. Deux grandes tentures orange et or sur une traverse brun rouge derrière un affleurement de jade.'],
    ['cairn',163,711,119,150,'Cairn de l’antre. Assemblage de trois éperons vert sombre à pans clairs imbriqués.'],
    ['fire',398,677,151,108,'Brasero du cercle. Flamme orangée dans une vasque cuivrée à deux anses sur trois degrés de grès.'],
    ['sun',1563,685,154,124,'Gong du seuil. Disque de laiton concentrique et attache de corde sous une traverse de cèdre rouge.'],
    ['crags',285,909,257,110,'Affleurement abrupt. Trois strates de schiste taillées en dents et touches de vert pâle le long des arêtes.'],
    ['embers',658,920,149,109,'Vasque du sud. Flamme tricolore sur un pied d’ardoise étagé, coupe cuivrée à anneaux.'],
    ['chime',1176,921,235,114,'Portique du sud. Deux bannières de cérémonie ocre à triangles jaunes sur tiges de bois et base rocheuse.'],
    ['crag',1501,899,168,95,'Roche du levant. Éclats de schiste vert à pans obliques et veines pâles en paliers.']
  ],[[60,1040,'Terrasse des prières','Prayer terrace'],[1740,678,'Escalier des gongs','Gong steps']],
  [[398,225],[634,137],[902,254],[1140,133],[1405,273]],[
    ['cliff',61,[180,245],[60,365],[60,1040],[1740,1040],[1740,245]],
    ['threshold',72,[60,601],[280,559],[570,559],[713,617],[864,553],[1134,573],[1358,587],[1663,568],[1740,491]],
    ['south',72,[60,811],[246,811],[541,743],[821,809],[1115,739],[1345,807],[1740,807]],
    ['north',48,[634,137],[686,241],[686,603]],
    ['west',41,[398,225],[437,283],[437,559]],
    ['gong',52,[902,254],[1016,306],[1016,564]],
    ['spear',42,[1140,133],[1198,227],[1198,579]],
    ['gate',63,[1405,273],[1405,585]],
    ['bowl',50,[280,559],[267,701],[246,811]],
    ['claw-l',65,[570,559],[718,746],[821,809]],
    ['claw-c',69,[864,553],[821,809],[821,1040]],
    ['claw-r',65,[1134,573],[935,768],[821,809]],
    ['cut',58,[1358,587],[1345,807],[1365,1040]],
    ['dust',64,[541,743],[480,906],[480,1040]],
    ['silks',69,[1115,739],[1002,840],[1002,1040]]
  ],denArt);
function slate(c,r,h) {
  for(const s of [-1,1,0]){
    const x=s*r*.54,y=-h*(s===0?1:s>0?.66:.77),w=r*.46;
    poly(c,[[x-w,-3],[x-w*.72,y*.43],[x-w*.3,y],[x+w*.5,y+15],[x+w,-3]],'#255056',ink,4);
    poly(c,[[x-w*.94,-6],[x-w*.66,y*.47],[x-w*.29,y+7],[x+w*.44,y+17],[x-w*.05,y+29]],'#558d82',null);
    line(c,[[x-w*.6,y*.45],[x-w*.26,y+6],[x+w*.39,y+19]],'#95b396',4);
  }
}
function denArt(c,id,r) {
  if(id==='temple'){
    slate(c,r,218);
    door(c,0,-1,'#c67831',51,54,true);
    for(const s of sides){
      c.save();c.scale(s,1);
      poly(c,[[0,-110],[0,-197],[52,-184],[97,-209],[93,-162],[119,-130],[96,-55],[48,-88],[40,-111]],'#d4842b',black,5);
      poly(c,[[22,-124],[45,-70],[83,-44],[96,-113],[79,-91]],cream);
      poly(c,[[43,-83],[60,-17],[77,-80]],snow,black,4);
      for(let i=0;i<3;i++)poly(c,[[94,-167+24*i],[107,-154+24*i],[62,-132+22*i]],black,null);
      poly(c,[[9,-122],[78,-159],[54,-120]],ice,black,6);
      rect(c,42,-137,6,16,black);c.restore();
    }
    for(let i=0;i<3;i++)poly(c,[[-34+i*6,-189+17*i],[0,-172+i*17],[34-i*6,-189+17*i]],black);
    poly(c,[[-26,-115],[0,-91],[26,-115]],black);
  } else if(id==='fire'||id==='embers'||id==='censer'){
    for(let i=0;i<3;i++)floor(c,-r+i*12,-15-14*i,r*2-24*i,14,'#5d7269');
    for(const s of sides)oval(c,s*41,-69,17,17,null,gold,7);
    oval(c,0,-64,43,24,copper,ink,4);floor(c,-46,-87,92,11,gold);
    if(id==='censer')for(let i=-1;i<=1;i++){
      line(c,[[i*13,-81],[i*39,-182]],gold,5);oval(c,i*39,-182,6,6,red);
    }else flames(c,0,-84,49);
  } else if(['silk','shrine','chime','sun','gong'].includes(id)){
    for(const s of sides)pillar(c,s*(r-13),0,13,149,chestnut,gold);
    floor(c,-r-6,-157,2*r+12,14,copper);
    if(id==='sun'||id==='gong'){
      for(const s of sides)rect(c,20*s,-143,4,36,cream);
      oval(c,0,-65,46,46,'#d58b39',black,4);
      oval(c,0,-65,36,36,'#aa562d',gold,6);
      gem(c,0,-65,20,ice);
    }else {
      for(const s of sides)at(c,s*r*.39,-144,()=>{
        floor(c,-15,0,30,102,copper);
        for(let i=0;i<3;i++)poly(c,[[-13,11+29*i],[0,33+29*i],[13,11+29*i]],gold);
      });
      slate(c,r,54);
    }
  } else slate(c,r,140);
}

const school=venue(SCHOOL,
  'La cour de Taiyo High oppose la brique claire des classes et les pistes rouge ocre du tournoi. Poser des couloirs de sprint blancs sur la ligne droite sud, tailler les virages en pans coupés et ouvrir un accès par les vestiaires à gauche. Répartir panneaux de basket, cages et fanions des clubs sur le gazon.',
  ['#6caa6d','#bd5b43','#fce0a7','#fff6da','#ff7b5d'],[
    ['shed',208,419,161,150,'Vestiaire du gymnase. Toit de tôle bleu ciel, deux baies à montants clairs dans la brique beige.'],
    ['turf',431,449,177,142,'Panneau ouest. Arceau orange et filet de basket à chevrons sur plateau blanc à cadre vert et mât gris.'],
    ['campus',833,446,477,140,'Bâtiment de Taiyo High. Longue aile de classes crème à trois niveaux de fenêtres bleu ciel, porche central à horloge et toiture plate turquoise.'],
    ['hoop',1182,441,113,139,'Panneau est. Planche blanche rectangulaire à bord vert, cercle orange et filet sur poteau gainé de bleu.'],
    ['nets',1395,468,159,94,'Cage de hand. Filet en treillis clair sous une traverse à bandes rouge et blanc avec deux montants.'],
    ['gym',1602,437,137,153,'Annexe des clubs. Aile crème à deux niveaux de baies bleues, toit turquoise et porte sur la cour.'],
    ['low',166,620,97,96,'Mât du vestiaire. Fanion écarlate sur petite tribune de bois et de métal à trois degrés.'],
    ['pass',282,620,130,52,'Portillon de piste. Barrière ocre rayée d’ivoire entre deux bornes. Escamoter la lisse pour entrer sur la ligne droite.'],
    ['bench',418,636,111,76,'Banc de touche. Gradins à trois rangées de bois miel, montant d’acier et drapeau du club.'],
    ['stand',1552,612,217,93,'Tribune est. Trois gradins de bois à pieds métalliques et drapeau azur au coin de la travée.'],
    ['goal',236,901,187,115,'But de football. Filet blanc tendu entre deux montants, traverse découpée en bandes rouges.'],
    ['standB',643,919,222,107,'Tribune des coureurs. Trois rangées de lattes miel et fanion turquoise au-dessus des gradins.'],
    ['kit',1162,925,221,128,'Réserve du club. Petite aile beige à toit bleu clair, portes vitrées et larges fenêtres symétriques.'],
    ['net',1448,915,199,112,'Cage d’exercice. Treillis de corde blanche sous une barre horizontale zébrée, poteaux ivoire.']
  ],[[108,750,'Ligne des clubs','Club line'],[1671,750,'Ligne des séries','Heat line']],
  [[432,146],[721,146],[984,257],[1271,146],[1515,146]],[
    ['outer',63,[180,245],[74,351],[74,930],[184,1040],[1630,1040],[1740,930],[1740,245]],
    ['sprint',106,[74,750],[1740,750]],
    ['bend',64,[74,400],[74,494],[121,541],[540,541],[590,591],[1080,591],[1130,541],[1690,541],[1740,491]],
    ['field',48,[432,146],[317,261],[317,541]],
    ['whistle',48,[721,146],[560,307],[560,561]],
    ['class',48,[984,257],[1099,257],[1099,570]],
    ['clubs',47,[1271,146],[1271,541]],
    ['short',75,[282,541],[282,750]],
    ['relay',47,[540,541],[540,750]],
    ['jump',69,[838,591],[838,1040]],
    ['court',50,[1130,541],[1130,750]],
    ['sports',57,[1395,541],[1395,750]],
    ['retreat',55,[468,750],[468,1040]],
    ['runoff',48,[1310,750],[1310,1040]],
    ['return',56,[1614,750],[1614,1040]]
  ],schoolArt);

function schoolArt(c,id,r) {
  if(['gym','campus','kit','shed'].includes(id)){
    const main=id==='campus',h=main?176:123;
    floor(c,-r,-h,2*r,h,'#efd9ae');
    floor(c,-r-6,-h-10,2*r+12,13,'#478d9e');
    for(let j=0;j<(main?3:2);j++){
      const y=-h+40+j*50;
      rect(c,-r,y+7,2*r,5,'#b67754');
      for(let x=-r+21;x<r-14;x+=37)windowPane(c,x,y);
    }
    floor(c,-42,-95,84,95,'#dc8851');
    for(const s of sides)floor(c,s*15-13,-58,26,56,'#417493');
    floor(c,-49,-69,98,11,'#4f938e');
    if(main){
      floor(c,-42,-219,84,145,'#cf734a');
      floor(c,-47,-224,94,12,'#357e90');
      oval(c,0,-166,31,31,snow,ink,5);
      line(c,[[0,-189],[0,-166],[19,-157]],ink,4);
      for(let i=-2;i<=2;i++)rect(c,i*14-4,-126,9,38,cream);
    }
  } else if(id==='turf'||id==='hoop'){
    pillar(c,0,0,13,125,'#7fa7ab',snow);
    floor(c,-48,-156,96,65,snow,'#295f52');
    floor(c,-24,-129,48,31,snow,'#295f52');
    for(let i=-2;i<=2;i++)line(c,[[i*8,-90],[-i*6,-64]],snow,3);
    oval(c,0,-94,20,6,null,'#ee4725',5);
    floor(c,-14,-47,28,44,'#4284a3');
  } else if(id==='bench'||id==='low'||id.startsWith('stand')){
    at(c,-r*.73,-41,()=>flag(c,0,0,id.startsWith('stand')?'#399ed1':red),1.6);
    for(let i=0;i<3;i++){
      for(const s of sides)floor(c,(r-16)*s-4,-67+i*22,8,22,'#95a6a9');
      floor(c,-r,-75+i*24,r*2,15,'#cb7436');rect(c,-r+1,-74+i*24,r*2-2,4,gold);
    }
  } else {
    floor(c,-r,-93,2*r,90,'#3f704c');
    for(let i=-r+8;i<r;i+=11)rect(c,i,-90,2,88,snow);
    for(let i=-86;i<-2;i+=10)rect(c,-r,i,2*r,2,snow);
    for(const s of sides)floor(c,s*(r-4)-4,-95,9,93,snow);
    floor(c,-r-2,-101,r*2+4,10,snow);
    for(let i=-r;i<r-13;i+=31)rect(c,i,-100,14,9,red);
  }
}

// Two bow-tie junctions face the theatre. Cabs can reach both arcades
// over the side avenues, but pedestrians gain a cut through the west lobby.
const jazz=venue(JAZZ,
  'Au pied des immeubles de New Meridian, éclairer la marquise Art déco par deux poursuites croisées. Une mosaïque en éventail donne sur les passages piétons du boulevard. Dessiner deux carrefours en nœud papillon. Prolonger la galerie ouest par une petite grille entre les guichets et ménager une voie de taxi devant les cafés.',
  ['#39253b','#664057','#d78a64','#ffcf69','#80f3e1'],[
    ['bank',170,430,121,165,'Agence de change. Façade de brique prune à retraits, baies verticales orangées et pinacle Art déco doré.'],
    ['pass',302,430,137,55,'Grille du foyer. Traverse dorée et panneaux de verre turquoise de hauteurs variables. Replier la grille côté guichet.'],
    ['ticket',463,432,171,161,'Guichet à billets. Vitrine turquoise, fenêtre cintrée, corniche à trois retraits et comptoir de laiton.'],
    ['show',825,443,405,149,'Marquise Art déco. Grand éventail doré dominant les portes vitrées, double rangée d’ampoules miel et trois bandeaux en saillie sur velours rouge.'],
    ['hotel',1140,438,110,164,'Hôtel de l’avenue. Trois niveaux décalés vers le sommet, baies turquoise et grands pilastres de laiton.'],
    ['piano',1313,470,131,95,'Club de jazz. Clavier d’ivoire et d’ébène au-dessus de l’entrée du cabaret, volutes de laitons géométriques.'],
    ['tower',1588,431,213,172,'Tour de nuit. Masse de brique pourpre à retraits successifs, rangées de baies couleur corail, paratonnerre doré.'],
    ['lobby',203,641,155,128,'Entrée du café. Clavier en saillie, deux baies de verre d’eau, tympan en éventail et pilastres dorés.'],
    ['kiosk',429,660,121,111,'Kiosque des programmes. Petite façade vert d’eau, corniche à gradins et comptoir en cuivre.'],
    ['taxi',1586,665,211,91,'Taxi de soirée. Berline jaune d’époque vue de côté, roues à flancs blancs, vitres d’eau et petit voyant sur le toit.'],
    ['cab',373,915,258,109,'Voiture du théâtre. Long capot jaune, deux portes de laiton, ailes carmin, fenêtres bleu clair et pneus à flancs blancs.'],
    ['poster',661,921,121,112,'Kiosque à l’affiche de jazz. Sous le lanternon en diamant, encadrer de laiton une affiche aubergine au saxophone doré devant un soleil corail.'],
    ['keys',1151,918,194,128,'Enseigne de piano. Grandes touches d’ivoire en corniche au-dessus d’une fenêtre de cabaret à motif rayonnant.'],
    ['rooms',1442,903,155,114,'Petit hôtel de l’angle. Fenêtres en rubans de couleur émeraude, étagement du toit et flèche jaune.']
  ],[[302,245,'Balcon du foyer','Lobby balcony'],[1740,1040,'Terminus des taxis','Cab rank']],
  [[302,245],[554,119],[824,255],[1091,121],[1364,253]],[
    ['rear',58,[180,245],[64,361],[64,1040],[1740,1040],[1740,245]],
    ['marquee',79,[64,554],[389,554],[575,605],[824,554],[1074,605],[1350,554],[1740,554]],
    ['boulevard',88,[64,795],[396,795],[575,744],[824,795],[1074,744],[1350,795],[1740,795]],
    ['lobby',54,[302,245],[302,554]],
    ['cashier',65,[554,119],[585,266],[585,603]],
    ['theatre',48,[1091,121],[1054,250],[1054,601]],
    ['overpass',60,[1364,253],[1422,312],[1422,554]],
    ['swing',49,[575,605],[776,795]],
    ['counter',49,[575,744],[776,554]],
    ['bow',49,[1074,605],[879,795]],
    ['tie',49,[1074,744],[879,554]],
    ['rain',67,[824,554],[824,1040]],
    ['loft',56,[1350,554],[1454,656],[1350,795],[1292,854],[1292,1040]],
    ['arcade',51,[396,795],[308,694],[308,554]],
    ['court',69,[575,744],[546,887],[546,1040]],
    ['garages',54,[1540,795],[1616,871],[1616,1040]]
  ],jazzArt);

function brass(c,x,y,r) {
  fan(c,x,y,r,13,[gold,'#d58448',cream],Math.PI);
  oval(c,x,y,15,14,ink,gold,4);gem(c,x,y,10,ice);
}
function wheel(c,x,y,r) {
  oval(c,x,y,r,r,black,ink,3);oval(c,x,y,r*.68,r*.68,'#45495c',cream,4);oval(c,x,y,r*.28,r*.28,gold);
}
function cab(c,r,tint,roof) {
  poly(c,[[-r+8,-43],[-r*.67,-46],[-r*.41,-83],[r*.3,-83],[r*.57,-49],[r-8,-43],[r,-18],[-r,-18]],tint,black,4);
  for(const s of sides) {
    floor(c,s*r*.21-r*.16,-75,r*.32,26,'#78bbcf',ink);
    line(c,[[s*r*.21+1,-72],[s*r*.21-13,-51]],snow,4);
    rect(c,s*r*.25-6,-40,15,4,ink);wheel(c,s*r*.61,-20,20);
    rect(c,s*(r-8)-5,-37,10,8,s>0?cream:red);
  }
  floor(c,-r*.36,-89,r*.69,7,roof);rect(c,-2,-45,3,26,ink);
  for(let i=0;i<8;i++)rect(c,-25+i*6,-29,6,6,i%2?ink:snow);
}
function jazzArt(c,id,r) {
  if(id==='cab'||id==='taxi'){
    cab(c,r,gold,red);floor(c,-17,-103,34,13,cream);rect(c,-10,-99,20,5,red);
  } else if(id==='show'){
    floor(c,-r+18,-150,2*r-36,149,'#682343');
    for(let i=-3;i<=3;i++){
      floor(c,i*43-18,-75,36,72,'#3b6974');
      rect(c,i*43-14,-68,12,56,'#88ded0');rect(c,i*43+8,-68,5,56,'#70c6ae');
    }
    for(const s of sides) {
      for(let j=0;j<3;j++)pillar(c,s*(158+j*15),0,11,190-26*j,'#ae5139',gold);
      brass(c,s*121,-135,46);
    }
    brass(c,0,-122,128);
    poly(c,[[-r,-127],[-62,-127],[0,-110],[62,-127],[r,-127],[r-24,-79],[68,-79],[0,-59],[-68,-79],[-r+24,-79]],'#a32b45',gold,5);
    for(let i=-12;i<=12;i++){
      const offset=Math.max(0,20-4*Math.abs(i));
      for(const j of [0,1])oval(c,i*14,-117+offset+j*26,4,4,cream);
    }
    for(const s of sides)line(c,[[s*(r-23),-103],[s*70,-103],[0,-84]],gold,4);
    gem(c,0,-87,27,ice);glow(c,0,-92,91,gold+'4d');
  } else if(['tower','bank','hotel','rooms'].includes(id)){
    const h=id==='rooms'?140:194,lit=id==='hotel'||id==='rooms'?ice:gold;
    for(let j=0;j<3;j++){
      const w=r*(1-j*.28),y=-h-j*32;
      floor(c,-w,y,w*2,h+j*32,'#56304c');
      floor(c,-w,y,w*2,8,gold);
      for(let i=-w+8;i<w-9;i+=16){
        rect(c,i,y+15,9,-y-24,ink);
        for(let l=y+22;l<-22;l+=29)rect(c,i+2,l,5,17,lit);
      }
    }
    pillar(c,0,-h-64,9,38,'#af7638',gold);
  } else if(['piano','lobby','keys'].includes(id)) {
    floor(c,-r,-126,2*r,123,'#334350');
    for(const s of sides)pillar(c,s*(r-11),0,13,126,'#973547',gold);
    brass(c,0,-51,r*.71);
    for(let i=0;i<14;i++){
      const w=r/7,x=i*w-r;
      floor(c,x,-153,w-1,36,snow);if(i%7!==2&&i%7!==6)rect(c,x+w-5,-154,8,22,ink);
    }
  } else {
    floor(c,-r,-126,2*r,124,'#814447');
    for(let i=0;i<3;i++)floor(c,-r+9*i,-131-i*10,2*r-18*i,9,gold);
    gem(c,0,-155,19,ice);
    oval(c,0,-76,39,39,'#64baba',ink,5);floor(c,-39,-72,78,35,'#64baba','#64baba');
    for(let i=-2;i<=2;i++)rect(c,13*i-2,-101,4,63,'#264865');
    if(id==='poster'){
      // A framed concert print, with a brass horn over a rising sun.
      floor(c,-35,-114,70,80,gold);
      floor(c,-30,-109,60,70,'#422443');
      oval(c,-5,-83,21,21,'#e46361',cream,2);
      for(let j=0;j<3;j++)rect(c,-26,-79+6*j,43,3,'#422443');
      line(c,[[18,-98],[8,-95],[8,-59],[1,-51],[-10,-51],[-16,-59],[-16,-69]],ink,11);
      line(c,[[18,-98],[8,-95],[8,-59],[1,-51],[-10,-51],[-16,-59],[-16,-69]],gold,6);
      poly(c,[[-21,-66],[-27,-79],[-5,-79],[-12,-66]],gold,ink,2);
      rect(c,-27,-79,22,4,cream);
      for(const y of [-82,-74,-66])oval(c,13,y,3,3,cream,ink,1);
    }
    floor(c,-r-4,-35,2*r+8,12,gold);
  }
}

// The southern boardwalk has five short jetties over reflected light.
const pier=venue(PIER,
  'Sur le front de mer de Wood Oak, aligner la salle de billard, les enseignes de bars et les boutiques le long de la chaussée aux doubles liserés jaunes. Faire piquer les petites jetées vers les lattes du ponton sud où se reflètent les lettres de néon. La grille du parking coupe la rue arrière à droite.',
  ['#192846','#394062','#8582b2','#ff6194','#54fff9'],[
    ['arcade',196,427,159,165,'Boutique de l’angle. Store rayé rose et bleu, deux étages de baies et enseigne cyan horizontale.'],
    ['garage',458,433,206,173,'Atelier de la jetée. Rideau métallique à bandes horizontales, devanture de brique et barre de néon cyan.'],
    ['saloon',785,447,302,145,'Bar du front de mer. Enseigne au verre rose et citron jaune, bandes de néon bleu, portes violettes et façades à stores rayés.'],
    ['billiard',1115,421,210,180,'Salle de billard. Boule de billard en caisson lumineux, marquise striée et porte d’un bleu profond sous vitres rose vif.'],
    ['stall',1317,463,131,109,'Comptoir du parking. Rideau gris bleuté et casquette rose sous un linteau de brique en néon cyan.'],
    ['pass',1453,463,132,48,'Sortie du parking. Chevrons magenta sur un rideau teinté de bleu. Lever le rideau et garder les montants cyan.'],
    ['high',1604,431,157,175,'Salle de l’est. Petite discothèque avec grandes baies roses, bandeaux cyan et store bicolore.'],
    ['van',352,650,245,107,'Coupé sous le néon. Carrosserie bleu électrique teintée de mauve, deux vitres brillantes et roues à jantes claires.'],
    ['dumpster',974,637,107,73,'Benne de l’arrière-rue. Tôle turquoise nervurée, couvercle bleu et deux roues sombres sous les barres jaunes.'],
    ['ride',1573,645,212,105,'Berline du quai. Tôle fuchsia sous un toit bleu sombre, phares crème, vitrages clairs et grands pneus noirs.'],
    ['posts',255,923,183,120,'Amarre du port. Trois pieux foncés avec cordage clair et bouée orange à bandes blanches.'],
    ['boat',632,915,246,118,'Canot à moteur. Coque effilée en blanc et corail, cabine turquoise et courte antenne sur un pont à deux hublots.'],
    ['jetty',1125,916,183,114,'Cloche du ponton. Suspendre une cloche de laiton au grand pilotis droit à fanion rouge. Conserver les cordes et la bouée orange sous la potence.'],
    ['speedboat',1461,906,220,110,'Hors-bord du quai. Coque rose et blanche avec hublots, vitrage bleu et mat télescopique sombre.']
  ],[[65,762,'Borne du bar','Bar marker'],[1740,1040,'Ponton du large','Offshore jetty']],
  [[352,101],[570,236],[871,133],[1180,254],[1469,232]],[
    ['sea',79,[180,245],[65,360],[65,1040],[1740,1040],[1740,245]],
    ['bars',61,[65,562],[575,562],[648,615],[813,615],[886,562],[1740,562]],
    ['road',97,[65,762],[1740,762]],
    ['arcade',51,[352,101],[315,273],[315,562]],
    ['loading',47,[570,236],[599,301],[599,562]],
    ['pool',49,[871,133],[969,270],[969,562]],
    ['park',57,[1469,232],[1453,306],[1453,562]],
    ['lane',52,[165,562],[165,762]],
    ['street',68,[575,562],[507,630],[507,762]],
    ['cross',76,[813,615],[813,762],[840,880],[840,1040]],
    ['nook',57,[886,562],[886,684],[951,720],[1071,720],[1141,650],[1141,562]],
    ['exit',85,[1303,562],[1303,1040]],
    ['south',57,[421,762],[421,1040]],
    ['landing',55,[951,720],[951,1040]],
    ['east',66,[1619,762],[1619,1040]]
  ],pierArt);

function pierArt(c,id,r) {
  if(id==='ride'||id==='van')cab(c,r,id==='ride'?rose:'#6473bf','#4c335d');
  else if(id==='boat'||id==='speedboat'){
    floor(c,-32,-132,7,83,ink);rect(c,-30,-132,3,81,cream);
    poly(c,[[-r*.6,-58],[-r*.48,-106],[r*.21,-106],[r*.6,-58]],'#277999',snow,7);
    line(c,[[0,-105],[6,-57]],cream,6);
    poly(c,[[-r,-62],[r,-72],[r*.56,-8],[-r*.7,-8]],id==='boat'?red:rose,ink,5);
    line(c,[[-r+2,-58],[r-5,-67]],snow,8);
    for(const s of sides)oval(c,s*28,-35,10,10,ink,snow,4);
  } else if(id==='posts'||id==='jetty'){
    if(id==='jetty'){
      const x=r*.74;
      // The landing bell hangs above the mooring rope.
      pillar(c,x,-86,14,102,chestnut,'#d79562');
      line(c,[[x,-130],[x-47,-176]],chestnut,10);
      floor(c,x-85,-183,95,11,chestnut);
      rect(c,x-84,-181,93,3,cream);
      line(c,[[x-65,-175],[x-65,-153]],gold,5);
      oval(c,x-65,-119,7,9,gold,ink,2);
      oval(c,x-65,-142,15,16,gold,ink,3);
      poly(c,[[x-80,-144],[x-86,-124],[x-44,-124],[x-50,-144]],gold,ink,3);
      rect(c,x-77,-149,6,20,snow);
      floor(c,x-88,-129,46,8,'#da893c');
      poly(c,[[x+5,-186],[x+40,-172],[x+5,-158]],red,ink,3);
    }
    for(let i=-1;i<=1;i++)pillar(c,i*r*.74,-4,23,108,chestnut,'#d79562');
    for(let i=0;i<3;i++)line(c,[[-r*.74,-91+6*i],[0,-75+6*i],[r*.74,-91+6*i]],cream,4);
    oval(c,0,-42,33,33,null,ink,23);oval(c,0,-42,33,33,null,'#ff5531',16);
    for(const s of sides){rect(c,-7,s*33-51,14,18,snow);rect(c,s*33-9,-49,18,14,snow);}
  } else if(id==='dumpster'){
    for(const s of sides)wheel(c,s*28,-9,10);
    floor(c,-r,-77,2*r,62,'#297681');
    for(let i=-2;i<=2;i++)rect(c,i*16-3,-67,6,43,'#185465');
    floor(c,-r-2,-88,2*r+4,11,'#38557f');rect(c,-26,-55,52,5,gold);
  } else if(id==='garage'||id==='stall'){
    stone(c,-r,-157,r*2,156,'#381f42','#7c405f');
    floor(c,-r+12,-110,r*2-24,109,'#4e4870');
    for(let i=0;i<9;i++)rect(c,-r+14,-105+i*12,r*2-28,4,'#9484a6');
    floor(c,-r-2,-125,r*2+4,12,rose);
    rect(c,-r+4,-143,2*r-8,6,ice);
  } else {
    floor(c,-r,-182,r*2,181,'#38294a');
    for(let i=-r+8;i<r-16;i+=24){
      floor(c,i,-173,17,41,rose);rect(c,i,-162,18,3,ink);
      floor(c,i,-73,17,57,'#276a9e');rect(c,i,-69,17,8,ice);
    }
    floor(c,-33,-82,66,79,'#503680',rose);
    rect(c,-3,-77,6,72,ice);rect(c,-25,-72,6,64,'#ac84ca');
    for(let i=0;i<12;i++){
      const w=r/6,x=i*w-r;
      floor(c,x,-120,w,29,i%2?rose:'#375289');
    }
    for(const y of [-126,-92])rect(c,-r-3,y,r*2+6,5,ice);
    if(id==='billiard'){
      oval(c,0,-149,42,42,black,ice,6);oval(c,0,-150,27,27,snow);
      for(const s of sides)oval(c,0,-150+s*9,8,8,null,ink,5);
    }
    if(id==='saloon'){
      floor(c,-84,-206,168,103,'#331e45',ice);
      line(c,[[-27,-115],[27,-115],[0,-115],[0,-145],[-45,-187],[45,-187],[0,-145]],rose,7);
      oval(c,44,-183,18,18,null,gold,7);line(c,[[-27,-198],[14,-164]],ice,4);
      glow(c,0,-162,92,rose+'4d');
    }
  }
}

// The lower gallery crosses two strips of garden. The raised door in
// the dojo axis gives a shortcut through the centre of the north hall.
const court=venue(COURT,
  'Le Hon-Maru déroule un long parquet de cèdre entre les galeries. À l’axe du portail nord, séparer les deux ailes du dojo Mishima par un lourd vantail, puis tendre des nattes couleur paille dans la cour d’exercice. Disposer les jardins de pins et les lanternes de pierre le long du passage sud et de la galerie ouest.',
  ['#533335','#975744','#d49a5e','#f2ca78','#ffd7ad'],[
    ['tree',209,437,164,154,'Pin de l’entrée. Tronc tortueux, trois bouquets aplatis de feuillage vert et roches grises au pied.'],
    ['gallery',465,429,205,172,'Galerie occidentale. Treillis brun sur papier crème sous un avant-toit gris à pointes relevées et bordure de cuivre.'],
    ['hall',696,443,172,147,'Dojo Mishima, aile ouest. Double toit gris ardoise et or, piliers vermillon, fenêtre de papier et fanal orangé côté porte.'],
    ['pass',850,443,134,54,'Vantail du dojo. Montants de bois brun, hautes lattes dorées et loquet de nacre. Libérer le seuil en retirant les lattes.'],
    ['east',1006,445,173,149,'Dojo Mishima, aile est. Pignon à deux pans superposés, barre rouge vermillon et fanal nervuré côté seuil.'],
    ['court',1230,462,147,102,'Cour des lanternes. Tour de pierre moussue à toit étagé au-dessus d’une fenêtre de feu couleur miel.'],
    ['branch',1398,460,118,102,'Pin du levant. Tronc de cèdre en S et trois bouquets de branches horizontales à reflets jade.'],
    ['annex',1619,433,148,160,'Annexe des gardes. Panneaux de papier jaune sur cadres de cèdre et tuiles d’ardoise à faîtière dorée.'],
    ['zen',210,652,153,98,'Lanterne du jardin. Lanterne de granit patiné à base carrée, fenêtre quadrillée orange et couverture aux bords relevés.'],
    ['bell',408,658,112,98,'Cloche du temple. Cloche ventrue en bronze foncé avec deux filets d’or entre deux poteaux rouges.'],
    ['eastBell',1579,649,186,109,'Cloche de la galerie. Cloche de bronze à gradins dorés, poutre rouge et toit de protection en tuiles grises.'],
    ['porch',280,927,218,122,'Pavillon du bas. Treillis en bois devant les panneaux de papier, terrasse de cèdre et longue avancée de toiture grise.'],
    ['south',652,921,176,112,'Pin du jardin. Branche principale en biais portant des touffes vertes taillées en plateaux sur des roches de granit.'],
    ['garden',1147,913,188,115,'Lanterne des dalles. Pierre claire à moulures, toit de granit gris, pare-feu quadrillé et cœur ambre.'],
    ['maple',1475,905,172,111,'Érable du jardin. Trois nuages de feuillage écarlate sur un tronc brun penché, rochers à la base.']
  ],[[76,560,'Avant-cour des pins','Pine court'],[1740,785,'Cloche des gardes','Watch bell']],
  [[308,245],[587,148],[850,148],[1100,245],[1427,245]],[
    ['engawa',66,[180,245],[76,349],[76,1040],[1740,1040],[1740,245]],
    ['threshold',80,[76,560],[1740,560]],
    ['dojo',89,[850,148],[850,560],[820,784],[820,1040]],
    ['runner',72,[76,784],[1740,784]],
    ['eaves',59,[308,245],[324,302],[324,560],[324,784]],
    ['tier',44,[587,148],[587,560]],
    ['ash',43,[1100,245],[1125,328],[1125,560]],
    ['roof',49,[1427,245],[1500,318],[1500,560]],
    ['tea',50,[495,560],[495,784],[465,920],[465,1040]],
    ['cloister',56,[1389,560],[1389,784],[1312,862],[1312,1040]],
    ['martial',55,[635,560],[635,784]],
    ['rings',55,[1035,560],[1035,784],[997,883],[997,1040]],
    ['mat',49,[495,683],[1389,683]],
    ['red',59,[1622,784],[1622,1040]]
  ],courtArt);

function eaves(c,y,r) {
  poly(c,[[-r,y-15],[-r*.67,y-20],[-r*.25,y-56],[r*.25,y-56],[r*.67,y-20],[r,y-15],[r-10,y+2],[0,y+11],[-r+10,y+2]],'#4e5360',ink,4);
  for(let i=-5;i<=5;i++){
    const x=i*r*.149;
    line(c,[[x,y],[x*.36,y-50]],'#888b90',4);
  }
  line(c,[[-r+4,y-8],[-r*.68,y-4],[0,y+5],[r*.68,y-4],[r-4,y-8]],gold,4);
  floor(c,-r*.36,y-59,r*.72,9,'#b77942');
}
function courtArt(c,id,r) {
  if(['tree','south','branch','maple'].includes(id)){
    const autumn=id==='maple';
    const branch=[[0,-9],[-r*.24,-69],[r*.14,-99],[0,-142]];
    line(c,branch,ink,23);line(c,branch,'#914d33',15);
    for(const s of [-1,1,0]){
      const x=r*s*.48,y=s===0?-153:s>0?-103:-79;
      line(c,[[0,y+41],[x,y]],'#73393a',9);
      for(let j=0;j<4;j++){
        const xx=x+r*.25*(j-1.5),yy=y+13*Math.cos(j*2.15);
        oval(c,xx,yy,r*.26,17,autumn?'#a5322b':'#235248',ink,3);
        oval(c,xx,yy-7,r*.23,12,autumn?'#ff6735':'#598450');
        rect(c,xx-9,yy-16,16,5,autumn?gold:'#8ca658');
      }
    }
    for(let i=-2;i<=2;i++)oval(c,i*r*.35,-15,18,16-i*2,'#817971',ink);
  } else if(['court','garden','zen'].includes(id)){
    for(let j=0;j<3;j++)floor(c,-48+j*8,-12-j*11,96-16*j,11,'#817878');
    pillar(c,0,-33,28,44,'#ae9983','#ccb89b');
    floor(c,-32,-132,64,61,gold);
    for(let i=-2;i<=2;i++)rect(c,i*11-2,-123,4,50,ink);
    rect(c,-32,-109,64,5,ink);
    eaves(c,-129,54);gem(c,0,-201,18,cream);
    glow(c,0,-96,63,'#ffb64368');
  } else if(id==='bell'||id==='eastBell'){
    for(const s of sides)pillar(c,s*(r-9),-1,12,127,'#b73726',gold);
    rect(c,-5,-120,10,26,ink);
    poly(c,[[-39,-17],[-31,-82],[-16,-103],[16,-103],[31,-82],[39,-17]],'#53675d',ink,4);
    for(const y of [-27,-39,-80])floor(c,y===-80?-31:-40,y,y===-80?62:80,6,'#cc9e58');
    gem(c,0,-59,11,gold);eaves(c,-122,r);
  } else {
    const main=id==='hall'||id==='east';
    floor(c,-r+7,-125,2*r-14,124,'#efca8f');
    for(let i=-r+11;i<r-6;i+=12)rect(c,i,-120,4,115,'#64302f');
    for(let i=-115;i<-5;i+=21)rect(c,-r+7,i,2*r-14,5,'#64302f');
    for(const s of sides)pillar(c,s*(r-10),0,17,147,main?'#a63729':chestnut,gold);
    floor(c,-r,-18,r*2,16,chestnut);
    if(main){
      floor(c,-r+12,-185,2*r-24,64,'#a7302b');
      eaves(c,-177,r-5);gem(c,0,-152,16,gold);
    }
    eaves(c,-114,r+5);
    if(main){
      const x=(id==='hall'?1:-1)*r*.77;
      rect(c,x-3,-110,6,36,ink);
      oval(c,x,-72,16,25,'#e55724',ink,4);
      for(let j=-2;j<=2;j++)rect(c,x-13,-74+j*9,26,3,gold);
    }
  }
}

export default {
  [CASTLE]:castle,
  [RIDGE]:ridge,
  [CRYPT]:crypt,
  [INFERNO]:inferno,
  [DEN]:den,
  [SCHOOL]:school,
  [JAZZ]:jazz,
  [PIER]:pier,
  [COURT]:court
};
