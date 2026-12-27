// Original clothing and support devices only. Both the game and the offline
// guide draw these layers. No body, face, insignia artwork or collision data.
const uniformNames = [
  ['Brigandine du quai Zéro','Platform Zero brigandine'],['Plastron à vérins','Piston breastplate'],
  ['Garde du premier anneau','First ring guard'],['Combinaison de rentrée','Re-entry suit'],
  ['Redingote des messagers','Courier frock coat'],['Pourpoint des éclaireurs','Scout doublet'],
  ['Tabard des pactes','Pact tabard'],['Vareuse des passeurs','Ferry jacket'],
  ['Blouse de relève','Relief coat'],['Tablier des machines','Engine apron'],
  ['Veste des arpenteurs','Surveyor jacket'],['Gilet de cartographe','Chartmaker waistcoat'],
  ['Habit de première','Opening night coat'],['Boléro des fanfares','Brass band bolero'],
  ['Kimono des lanternes','Lantern kimono'],['Frac des constellations','Constellation tails'],
  ['Flasques de maintenance','Service flanges'],['Flotteurs de cale','Dock floats'],
  ['Aérofreins des crêtes','Ridge airbrakes'],['Écopes magnétiques','Magnetic intakes'],
  ['Balises de migration','Migration beacons'],['Jalons de la canopée','Canopy markers'],
  ['Cercle des marées','Tide circle'],['Éclats de la faille','Breach fragments'],
  ['Fanions du départ','Launch pennants'],['Lampions de la gare','Station lanterns'],
  ['Cerfs-volants des toits','Rooftop kites'],['Mobiles des quais','Platform mobiles'],
  ['Arches des retrouvailles','Reunion arches'],['Pavillons de liaison','Link flags'],
  ['Portique des accords','Harmony gate'],['Voûte des voix','Choir vault'],
  ['Prismes de réception','Receiver prisms'],['Ondes de retour','Return waves'],
  ['Portée lumineuse','Luminous stave'],['Lentilles du seuil','Threshold lenses'],
  ['Écrin de transit','Transit case'],['Compas de calibrage','Calibration compass'],
  ['Vitrine des voies','Track showcase'],['Berceau de fret','Cargo cradle']
];

// A motif determines the metalwork and the cut. In the absence of a match,
// the job determines the clasp. No random assignment or catalogue position.
const uniformMotifs = [
  /engrenage|pignon|roue|écrou|boulon|mécani|acier|moteur|outil|clé |forge|vapeur|métal|rail|locomotive|levier|charnière/,
  /onde|vague|marée|rivière|fleuve|mer |sel |navire|nageoire|marin|ancre|océan|eau|coquill|phare|port |plongée/,
  /feuille|herbe|arbre|graine|plante|liane|forêt|branche|fleur|pétale|racine|bois|jungle|pousse|épine|lierre/,
  /œil|iris|verre|miroir|prisme|cristal|reflet|masque|visière|lentille|lunette|loupe|regard|optique/,
  /soin|croix|médic|sang|clinique|bandage|pouls|plasma|psalmodie|hôpital|sérum|diagnostic|seringue|cellule/,
  /anneau|orbite|planète|étoile|lune|soleil|astre|comète|galaxie|ciel|espace|éclipse|satellite|constellation/,
  /circuit|pixel|signal|interface|code|clavier|écran|câble|donnée|binaire|puce|éclair|foudre|prise|flux|réseau/,
  /page|livre|message|pli |sceau|insigne|plume|journal|encre|lettre|carte|archive|papier|registre|fiche|rouleau/,
  /lame|katana|pointe|épée|griffe|dent |griffure|morsure|hache|flèche|dague|croc|couteau|lance|tranchant|massue/,
  /aile|hélice|vol |turbine|sillage|aileron|avion|oiseau|vent |ailes|plumage|vitesse|voile/,
  /flamme|cendre|feu |feu$|braise|explosion|chaleur|bombe|corne|brûlure|étincelle|enfer/,
  /chant|voix|musique|ruban|note|micro|rythme|son |écharpe|guitare|tambour|danse|bal |nœud|galon|accord/,
  /bouclier|armure|écusson|rempart|griffon|blason|casque|cuirasse|plaque|écaille|protection|carapace|couronne/,
  /spirale|horloge|sablier|temps|montre|heure|date|aiguille|cadran|annee|compteur|chiffre/,
  /sangle|ceinture|poche|bandoulière|revolver|canon|chargeur|munition|pistolet|fusil|cartouche|viseur|impact/
];
const uniformJobs={tactical:14,marine:12,horror:3,slayer:8,hacker:6,support:4,trial:9,operator:0,
  ranger:2,guardian:12,racer:9,investigator:7,survivor:4,medic:4,technician:0,performer:11};
const uniformCuts={armure:0,tenue:1,civil:2,scène:3,machine:4,créature:5,mascotte:6,ensemble:7,écho:8,objet:9};
const uniformSymbols=[
  ['Engrenage','Cog'],['Marée','Tide'],['Feuille','Leaf'],['Lentille','Lens'],
  ['Secours','Rescue'],['Orbite','Orbit'],['Impulsion','Pulse'],['Feuillet','Page'],
  ['Lame','Blade'],['Aile','Wing'],['Braise','Ember'],['Accord','Chord'],
  ['Rempart','Rampart'],['Cadran','Dial'],['Boussole','Compass'],['Relais','Relay']
];
export function uniformDesign(record,pair,job,crew,guest) {
  const motif=record.motif.toLowerCase();
  const match=uniformMotifs.findIndex(pattern=>pattern.test(motif));
  const symbol=match<0?(uniformJobs[job]??15):match;
  const type=crew?(['pincer','vent','coil'].includes(crew)?4:0):uniformCuts[record.kind];
  const home=[1,3,2,0,0,3,1,2,1,3,0,2,0,3,1,2][symbol];
  const partner=pair[1];
  const variation=guest?(home+1+(partner.mark[2]%3))%4:home;
  const index=type*4+variation;
  const [fr,en]=uniformNames[index];
  const [tag,seal]=uniformSymbols[symbol];
  const source=pair[guest?1:0];
  return {id:'nexus-uniform-v1:'+record.id+(guest?':cross':':nexus'),
    heroId:record.id,universe:record.universe,host:source.host,guest,crew,
    name:{fr,en},symbolName:{fr:tag,en:seal},index,type,variation,symbol,
    thread:source.thread,cloth:source.cloth,mark:source.mark,accent:source.accent,
    pattern:source.pattern,motif:record.motif};
}

function uniformTint(a,b,mix) {
  const rgb=hex=>[1,3,5].map(i=>Number.parseInt(hex.slice(i,i+2),16));
  const target=rgb(b);
  return '#'+rgb(a).map((v,i)=>Math.round(v+(target[i]-v)*mix).toString(16).padStart(2,'0')).join('');
}

// The neck socket is (48,16). The collar is 24 units across, the long
// back panels have 64 units of clearance. The rendering API supplies the
// measured socket from the currently displayed source animation cell.
export function paintUniform(ctx,item,row,col,front,palette) {
  const {type,variation:v,symbol,pattern,guest,mark}=item;
  const [p,q,r,s]=pattern;
  const ink='#0b1020',white='#fff6d8';
  const trim=palette?.secondaryColor||item.thread;
  const heritage=palette?.primaryColor||item.accent;
  const cloth=uniformTint(item.cloth,heritage,guest ? .18 : .36);
  const mid=uniformTint(cloth,white,.24),dark=uniformTint(cloth,ink,.56);
  const metal=uniformTint(trim,white,.54);
  const light=uniformTint(trim,heritage,.38);
  const wave=[0,-1,-1,0,1,1][col];
  const swing=[0,1,2,0,-1,-2][col];
  const reach=[0,-1,-2,3,2,1][col];
  const wind=[wave,-6+wave*2,-reach,1,2*wave,3-wave,-4+wave,0][row];
  const shift=[0,swing,reach,-1,0,-reach,swing,0][row];
  const lift=[0,2,0,3,1,4,8,7][row];
  const flare=row===4||row===2&&col===3?white:trim;
  const gloss=col===2||col===3?white:metal;
  const widen=p%4, seam=1+q%3, tail=r%6;
  ctx.save();
  ctx.translate(48,16);
  ctx.strokeStyle=ink;
  ctx.lineWidth=1.5;
  ctx.lineJoin='round';
  const shape=(fill,d,edge=true)=>{
    const part=new Path2D(d);
    ctx.fillStyle=fill;ctx.fill(part);
    if(edge)ctx.stroke(part);
  };
  const poly=(fill,...points)=>shape(fill,'M'+points.join(' ')+'Z');
  const silk=(fill,...points)=>shape(fill,'M'+points.join(' ')+'Z',false);
  function circle(x,y,radius,fill,edge=true){
    ctx.beginPath();ctx.arc(x,y,radius,0,Math.PI*2);ctx.fillStyle=fill;ctx.fill();
    if(edge)ctx.stroke();
  }
  function gem(x,y,radius,colour=flare) {
    poly(colour,x-radius,y,x,y-radius,x+radius,y,x,y+radius);
    silk(gloss,x-radius+1,y,x,y-radius+1,x,y);
  }
  function badge(x,y,size){
    ctx.save();ctx.translate(x,y);ctx.scale(size,size);
    const motifs=[
      'M-6 -3H-3V-6H3V-3H6V3H3V6H-3V3H-6ZM-2 -2V2H2V-2Z',
      'M-7 -1 -4 -5 1 -5 5 -2 0 -2 -1 1 4 2 7 -1 6 4 0 6 -4 4Z',
      'M-5 5 -6 -2 -2 -6 6 -6 5 1 2 5 -3 5 3 -2Z',
      'M-7 0 -3 -5 3 -5 7 0 3 5 -3 5ZM-2 0 0 2 2 0 0 -2Z',
      'M-2 -6H2V-2H6V2H2V6H-2V2H-6V-2H-2Z',
      'M-7 2 -4 -1 -2 -5 3 -5 5 -2 7 -3 6 0 3 2 1 5 -4 4 -5 2Z',
      'M0 -7 5 -7 1 -1 6 -1 -3 7 -1 2 -6 2Z',
      'M-6 -6 0 -3 6 -6 6 4 0 6 -6 4ZM0 -2 -1 3 1 4Z',
      'M-6 6 -4 0 5 -6 3 2 -1 4 -2 2Z',
      'M-6 -5 7 -5 3 0 -2 0 3 2 -1 6 -5 2Z',
      'M-1 -7 5 -3 4 0 7 -1 4 4 0 6 -5 4 -6 -3 -2 0Z',
      'M-4 -5 5 -6 5 3 2 5 0 3 2 0 3 0 3 -3 -2 -2 -2 4 -5 6 -7 4 -6 1 -4 1Z',
      'M-6 -5 0 -3 6 -5 5 1 0 6 -5 1Z',
      'M-6 -6H6L2 0 6 6H-6L-2 0ZM-2 -4 0 -1 2 -4Z',
      'M-7 5 -3 -4 6 -6 4 3ZM-3 2 2 -2 -1 -2Z',
      'M-6 -4 0 -6 6 -4 6 3 0 6 -6 3ZM-3 -2V2L0 3 3 2V-2L0 -3Z'
    ];
    shape(flare,motifs[symbol],false);
    lightThread(-2,-3);
    ctx.restore();
  }
  function lightThread(x,y){
    ctx.fillStyle=gloss;ctx.fillRect(x,y,2,1);
  }
  function stamp(x,y){
    ctx.fillStyle=dark;ctx.fillRect(x-3,y-3,7,7);
    for(let i=0;i<5;i++)for(let j=0;j<5;j++)if(mark[i]&(16>>j)){
      ctx.fillStyle=i===col?white:trim;ctx.fillRect(x+j-2,y+i-2,1,1);
    }
  }
  function backPanel(side) {
    ctx.save();ctx.scale(side,1);
    // Each trailing half hangs from its own pin. Different lengths, side
    // slits and turnbacks keep the legs readable throughout the stride.
    const short=type===2?11:type===0?6:1;
    const end=56-tail-lift-short+side*wave;
    const spread=15+widen+v*2+Math.min(3,Math.abs(wind));
    const x=spread+side*wind;
    const y=3+seam;
    const z=5+(side<0?s%6:0);
    if(type===0){
      const limbs=[
        [9,0,17,y,20,17,x,end-7,x-7,end,7,32,5,16],
        [9,0,22,-1,20,12,x,25,x-2,end-9,x-8,end,8,24],
        [8,2,17,-4,18,14,x+3,23,x-3,end-3,x-8,end,6,16],
        [8,0,19,3,18,9,x+5,end-12,x,end,12,end-9,9,24]
      ];
      poly(dark,...limbs[v]);
      poly(mid,11,2,18,y+1,19,15,13,22,10,19);
      silk(trim,11,5,16,y+2,17,14,15,17);
      for(let j=0;j<3;j++){
        const d=19+j*6;
        const a=12+Math.round((x-14)*(j/4));
        poly(j===1?mid:cloth,a-3,d,a+5,d-2,a+6,d+3,a-2,d+5);
        silk(j===col%3?gloss:trim,a-1,d,a+3,d-1,a+3,d+1);
      }
    }else if(type===1){
      const cuts=[
        [1,1,13,0,16,19,x+6,end-5,x,end-9,x-6,end,z,34],
        [5,2,14,0,18,11,x,31,x+5,end-10,15,end-18,z,40],
        [1,-2,13,1,15,17,x,end-4,x-9,end,6,48,3,55],
        [4,0,15,2,17,19,x+5,end-3,x-5,end-6,9,35]
      ];
      poly(dark,...cuts[v]);
      const lower=v===1?end-16:end-10;
      silk(cloth,8,5,13,7,x-1,lower,10,lower-7);
      silk(mid,12,12,17,32,x-5,lower-5);
      silk(trim,10,9,x+1,lower,x-2,lower-1);
      if(v===2)gem(x-5,end-8,3);
      if(v===3)poly(trim,14,6,17,8,x+4,lower-2,x-1,lower-5);
    }else if(type===2){
      const work=[
        [3,0,14,2,15,18,x,end,6,end-2,4,36],
        [7,1,13,3,14,14,x+2,27,x,36,13,32],
        [3,0,14,4,16,18,x,33,12,41,7,25],
        [7,2,17,4,15,22,x,34,11,29]
      ];
      poly(cloth,...work[v]);
      silk(mid,12,y,13,22,x-2,30,8,26);
      silk(trim,12,7,14,14,13,22);
      if(v===0)poly(mid,x-12,end-13,x-4,end-12,x-4,end-5,x-11,end-5);
      else {
        const toolX=15+side*wave;
        poly(dark,12,14,toolX+3,11,toolX+4,23,11,24);
        silk(trim,14,15,toolX+2,14,toolX+2,16,14,17);
      }
    }else{
      const pleats=[
        [2,0,14,0,17,24,x+4,end-7,x-2,end-13,x-5,end,7,42],
        [2,0,15,0,20,9,x+5,35,x+2,29,x-8,42,10,23],
        [3,1,19,2,x+7,end-10,x,end,12,35,10,44],
        [5,0,14,0,15,15,x+5,end-14,x-6,end,14,38]
      ];
      poly(dark,...pleats[v]);
      silk(mid,12,8,x,31,x-3,35);
      for(let j=0;j<3;j++){
        const a=12+3*j+side*wave;
        const d=36-j*5+tail;
        poly(j===1?trim:cloth,11+j,8,a+2,13,a+2,d,a-2,d+5,a-3,19);
        gem(a,d-2,2,j===col%3?gloss:trim);
      }
    }
    ctx.restore();
  }

  function fronts(side){
    ctx.save();ctx.scale(side,1);
    const sash=side===1?v:3-v;
    const hem=34+sash*3+tail-lift;
    const flareX=11+side*wave+v;
    // The hem is split at the hip. The centre of the sprite, the weapon
    // hand and the lower legs remain available to the original drawing.
    if(type===0){
      poly(cloth,1,21,10,20,flareX,32,10,hem-4,5,35,3,28);
      silk(mid,5,25,9,25,11,32,8,35);
      silk(trim,8,25,10,30,8,31);
    }else if(type===1){
      const apron=[
        [1,20,10,19,16,hem,8,hem-4,6,32],
        [2,20,9,19,14,29,6,33],
        [0,19,10,20,12,hem-3,5,hem+1,2,33],
        [2,20,10,20,14,31,8,36,6,30]
      ];
      poly(cloth,...apron[v]);
      silk(trim,5,23,8,24,10,30,8,30);
      if(v===2)silk(mid,6,28,10,34,6,hem-4);
    }else if(type===2){
      if(v===1)poly(mid,0,18,10,20,12,hem,0,hem+1);
      else poly(cloth,2,19,10,19,13,32,8,34,4,30);
      poly(dark,4,22,10,21,11,29,5,30);
      silk(trim,4,22,10,21,10,24,5,25);
      lightThread(7,23);
    }else{
      const tip=14+v+side*shift;
      poly(cloth,1,19,8,18,tip,hem-4,tip-6,hem+1);
      silk(trim,4,23,7,23,tip-4,hem-3);
      gem(tip-4,hem-4,2);
    }
    const guard=row===3?-2:0;
    ctx.translate(9,3+guard);
    ctx.rotate((shift*side+wave)*.06);
    const cap=[
      [-3,0,1,-4,9,-2,12,5,7,9,0,6],
      [-3,1,4,-4,11,-4,11,4,8,12,2,8],
      [-2,-1,5,-4,13,1,9,10,4,6],
      [-3,0,2,-3,10,0,13,6,8,7,6,12,0,7]
    ];
    if(type===0){
      poly(mid,...cap[v]);silk(dark,0,3,8,2,8,6,4,7);
      silk(trim,0,-1,5,-2,8,0,5,1);
      poly(cloth,1,6,8,4,7,11,1,10);
      lightThread(3,7);
    }else if(type===3){
      poly(cloth,-2,0,5,-4,10,4,6,10,2,7);
      silk(trim,-1,1,4,-2,9,4,4,3);
      for(let j=0;j<3;j++) {
        const dx=3+j*2;
        poly(j===1?trim:mid,dx,5,dx+2,4,dx+1+wave,9+j);
      }
    }else{
      poly(mid,-2,1,3,-2,7,1,9,5,3,6,1,10,-3,8);
      silk(trim,-1,1,3,-1,6,2,2,1);
      if(v===1||v===3)gem(3,4,2);
    }
    ctx.restore();
  }

  function bodice(){
    for(const side of [-1,1])fronts(side);
    poly(cloth,-10,1,-4,4,0,7,5,4,10,1,11,11,8,21,5,24,-7,22,-11,11);
    silk(dark,-9,6,-5,9,6,18,8,22,-7,20);
    if(type===0){
      poly(mid,-10,5,-1,8,10,4,8,13,0,17,-8,13);
      silk(dark,-8,8,0,13,8,8,7,12,0,15,-7,12);
      for(let j=0;j<2;j++)poly(cloth,-7,14+j*3,0,17+j*3,7,14+j*3,6,18+j*3,0,21+j*3,-6,18+j*3);
    }else if(type===1){
      poly(mid,-10,2,-5,3,0,10,7,2,11,1,6,9,1,15,-8,8);
      silk(heritage,-9,4,-4,5,0,10,5,5,8,4,0,14);
      for(let j=0;j<3;j++)lightThread(4,12+3*j);
    }else if(type===2){
      poly(mid,-8,2,-5,3,0,11,-1,16,-7,8);
      poly(mid,8,2,4,4,0,11,2,16,6,9);
      silk(heritage,-5,14,-3,14,-3,22,-5,21);
    }else{
      poly(mid,-12,1,0,7,12,1,9,9,1,14,-9,10);
      silk(trim,-11,2,-5,5,0,10,9,4,3,12,-3,11);
      gem(-7,8,2);
      gem(7,8,2);
    }
    // A personal brooch and an embroidered host clasp can be read even
    // when an enamel palette replaces both major fabric colours.
    circle(0,12,6,dark);
    badge(0,12,.76);
    const slant=(s%3)-1;
    poly(dark,-11,19,10,19+slant,11,24+slant,-10,24);
    silk(heritage,-10,20,9,20+slant,9,22+slant,-10,22);
    stamp(v%2?3:-3,22);
    for(let i=0;i<seam;i++)lightThread(v%2?-8+i*2:5+i*2,21);
  }
  // Robots receive articulated housings outside of the existing chassis.
  // Non-wearers keep their silhouette, their number of heads and their
  // locomotion. Place the corresponding hardware off the central axis.
  function support(side) {
    ctx.save();ctx.scale(side,1);
    const x=22+widen;
    const y=15+side*wave;
    const d=43+tail-lift;
    const pin=25+v+side*wave;
    if(type===4){
      if(front){
        const covers=[
          [6,4,13,1,18,8,17,26,10,29,6,16],
          [8,6,17,1,19,14,16,24,10,26],
          [8,3,14,2,19,17,15,28,8,21],
          [7,5,14,1,17,6,13,22,17,28,9,24]
        ];
        poly(mid,...covers[v]);
        silk(cloth,10,6,14,5,15,20,11,22);
        for(let i=0;i<3;i++)silk(i===col%3?gloss:dark,10,11+3*i,15,10+3*i,15,12+3*i);
        gem(12,7,3);stamp(12,23);
      }else{
        const fins=[
          [9,0,20,0,x+3,17,x,38,12,29],
          [9,3,18,-2,x+6,10,x+6,33,19,40,9,22],
          [9,0,x+6,-7,x+2,9,x+8,15,14,39],
          [8,0,18,0,x+8,8,20,27,x,36,13,33]
        ];
        poly(dark,...fins[v]);
        poly(cloth,13,6,21,3,x,15,18,29,11,20);
        silk(trim,17,7,21,9,18,22);
        circle(19,15,6,mid);circle(19,15,4,dark);badge(19,15,.53);
      }
    }else if(type===5){
      if(!front){
        const fronds=[
          [11,14,21,-4,30,1,24,12,32,14,x,26,19,d,14,20],
          [11,8,26,-6,26,3,34,2,28,17,34,17,22,d,16,25],
          [9,1,20,-1,30,7,34,21,29,36,20,d,16,34,24,22],
          [16,9,31,-4,30,8,37,11,26,19,29,34,15,d]
        ];
        poly(dark,...fronds[v]);
        silk(mid,19,11,26,4,x+2,24,21,33);
        silk(trim,21,6,24,7,22,14);
        gem(x+3,y+1,4);
      }else{
        circle(pin,y+13,6,cloth);
        badge(pin,y+13,.69);
        gem(pin-4,y+20,2);
        gem(pin+2,y+5,2);
      }
    }else if(type===6){
      if(!front){
        poly(dark,13,33,18,35,x,6,x+2,6,19,43);
        const flags=[
          [x,2,36,-4,32,6,37,11,x,13],
          [x-4,9,x+2,0,x+11,2,37,13,x,18],
          [x-4,7,x+6,-5,37,4,x+7,20],
          [x-3,3,29,-5,34,4,40,7,31,16,x,12]
        ];
        poly(cloth,...flags[v]);
        silk(trim,x,4,32,2,27,9);
        gem(19,d-5,3);
      }else{
        const tip=pin+wave;
        poly(mid,pin,18,pin+2,17,tip+5,y+18,tip,y+14);
        circle(pin,y+2,6,dark);badge(pin,y+2,.65);
      }
    }else if(type===7){
      if(!front){
        const truss=[
          [13,0,25,-2,34,10,36,34,25,d,30,17],
          [17,1,39,3,34,12,39,19,31,23,29,d,24,12],
          [16,-3,36,-3,36,d,29,d,29,5,16,5],
          [16,0,25,-6,35,3,40,21,32,43,29,14]
        ];
        poly(dark,...truss[v]);
        silk(trim,27,3,33,6,32,23);
        for(let i=0;i<seam;i++)gem(30+i,4+6*i,2);
      }else{
        circle(31,y+11,6,cloth);badge(31,y+11,.69);
        for(let i=0;i<3;i++)gem(27+i*3,40+wave-i,2,i===col%3?gloss:light);
      }
    }else if(type===8){
      if(!front){
        for(let i=0;i<4;i++){
          const a=17+4*i,b=2+(col+i)%4*2;
          const end=40-i*(v+1)+wave*(i+1);
          poly(cloth,a,b,a+2,b-v,a+4,end-4,a+1,end);
          silk(i===col%4?gloss:trim,a,b,a+2,b-v,a+2,end-14);
        }
      }else{
        const h=21+v*4;
        poly(dark,20,h,25,h-5,37,h-5,40,h,35,h+3,21,h+3);
        badge(30,h,.52);gem(24,y-6,3);
      }
    }else{
      if(!front){
        const cases=[
          [13,-1,27,-1,33,8,30,39,22,d,21,35,27,22,21,6],
          [11,0,34,-4,26,7,37,21,32,d,26,36,28,21],
          [15,-5,35,-5,35,43,13,43,13,37,29,37,29,1,15,1],
          [10,4,19,0,28,2,37,33,31,d,12,d,12,41,26,35]
        ];
        poly(mid,...cases[v]);
        silk(dark,27,3,31,4,31,27,28,21);
        gem(26+wave,7,3);
      }else{
        poly(cloth,14,35,27,31,34,35,29,42,18,43);
        stamp(25,36);
        circle(29,y,6,dark);badge(29,y,.66);
      }
    }
    ctx.restore();
  }

  if(type<4){
    if(front)bodice();
    else for(const side of [-1,1])backPanel(side);
  }else for(const side of [-1,1])support(side);
  ctx.restore();
}
