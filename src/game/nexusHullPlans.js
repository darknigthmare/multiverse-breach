import { sentinelFor } from './crewSentinel.js';
import { fieldMove, specialFrame } from './nexusStandInMoves.js';
import { createReducedMotionReader } from './reducedMotion.js';

// The crew, rather than the identity under review, owns these two sets.
// Each service selects a full chassis, a field tool and a colour ramp.
// The names and stories refer exclusively to the original Nexus agents.
const orders={
  signal:[
    ['Aiguille du départ','Departure switch','d96337 462438 8fffe7',
      'Ajonc ouvre la gorge du sifflet à chaque embranchement. Le train des exilés répond par deux appels.',
      'Ajonc opens the whistle at every fork. The exiles’ train answers with two calls.'],
    ['Lanterne du premier banc','First shoal lantern','136776 16344e ffc65a',
      'Le phare est sous la brume. Ajonc descend à pied dans les hauts-fonds et rallume une à une les bornes du chenal.',
      'Fog hides the lighthouse. Ajonc walks into the shallows and lights the channel markers one by one.']],
  fan:[
    ['Plis du manifeste','Manifest folds','297478 243956 ffe19c',
      'Soline glisse dans son éventail les billets que la gare a refusés. À l’ouverture, une autre destination apparaît.',
      'Soline folds rejected tickets into her fan. A new destination appears when it opens.'],
    ['Anémone des échos','Echo anemone','7752b5 322954 74ffe3',
      'Les lamelles de Soline s’écartent à chaque appel du fond. La dernière indique un sas encore habité.',
      'Soline’s blades spread at every call from below. The last points to an occupied airlock.']],
  pistons:[
    ['Étau des traverses','Sleeper press','ad5939 3e2834 ffdf73',
      'Basalte porte les deux moitiés d’un rail sur ses épaules pour rétablir la ligne du quai Zéro.',
      'Basalte shoulders both halves of a rail to reconnect Platform Zero.'],
    ['Pilier des abysses','Abyssal pillar','235979 192e53 ff915e',
      'Basalte plante ses vérins dans le sable. Les plongeurs ont le temps de sortir avant la fermeture du dôme.',
      'Basalte drives the pistons into sand, buying the divers time to leave before the dome closes.']],
  arc:[
    ['Courbe de rappel','Return bend','39549d 172e52 f5d675',
      'Lazuli tend son arceau sur la courbe privée de caténaire. Le wagon de tête retrouve le courant.',
      'Lazuli stretches a bow across the bend with the broken overhead line. Power returns to the lead car.'],
    ['Arc du contre-courant','Undertow bow','00668d 1f325b 7df9e6',
      'Lazuli accroche une voile au courant de retour pour remorquer les nacelles vides.',
      'Lazuli sets a sail in the return current to tow the empty pods.']],
  tandem:[
    ['Deux poinçons','Twin punches','c33b56 461d38 ffd37a',
      'Grenat valide deux billets d’un seul geste. Les jumelles de la cellule ZERO franchissent enfin le portillon.',
      'Grenat stamps two tickets at once. The twins from Cell ZERO finally cross the gate.'],
    ['Pinces de la crique','Cove shears','b34667 342c58 84fad4',
      'Grenat libère les deux mâts pris au piège dans la même forêt de cordages.',
      'Grenat frees two masts caught in the same forest of ropes.']],
  moons:[
    ['Cadran des croisements','Crossing dial','7c55a6 302753 fccd88',
      'Astrolabe fait tourner les disques de la gare jusqu’à retrouver le train absent des horaires.',
      'Astrolabe turns the station dials until the missing train comes back into view.'],
    ['Syzygie des baies','Syzygy of bays','454490 211e4c ff97d5',
      'Astrolabe superpose les trois lunes sur la vitre du casque. L’eau se retire de l’ancien chemin.',
      'Astrolabe aligns the three moons in the visor. Water recedes from the old causeway.']],
  streamer:[
    ['Banderole du convoi','Convoy streamer','db883f 613446 82efd8',
      'Rialto noue son fanion au dernier wagon pour que la relève sache où se termine la rame.',
      'Rialto ties a pennant to the last car so the next watch can see the end of the train.'],
    ['Soie des murènes','Moray silk','187e82 113950 fc9982',
      'Le ruban de Rialto se déroule sous les arches noyées et dessine le chemin du retour.',
      'Rialto’s ribbon unwinds beneath the flooded arches and traces the way home.']],
  shell:[
    ['Butoir du Rempart','Rampart stop','567944 253738 ffc35b',
      'Môle ferme son blindage derrière le dernier passager. Le tampon encaisse le choc à sa place.',
      'Môle closes the armour behind the last passenger. The buffer takes the blow.'],
    ['Carapace du récif','Reef shell','0e726c 183c4d e6fa8a',
      'Môle abrite une couvée de coquillages dans les plis de sa cuirasse pendant la tempête.',
      'Môle shelters a brood of shellfish in the folds of the breastplate through the storm.']],
  stacks:[
    ['Cheminées de la relève','Watch chimneys','734296 2e2847 ffad54',
      'Fusain dérive la fumée du tunnel vers ses cheminées pour rouvrir le passage aux civils.',
      'Fusain draws tunnel smoke through twin stacks to reopen the route to civilians.'],
    ['Sources noires','Black vents','35466b 162635 fa7461',
      'Fusain recueille la chaleur des sources noires et la transporte vers le sas gelé.',
      'Fusain gathers heat from the black vents and carries it to the frozen hatch.']],
  pincer:[
    ['Compas de la voie','Track callipers','207466 173344 ffce61',
      'Cisaille mesure l’écartement des voies sous le train immobilisé. Une dent de métal bloque l’aiguille.',
      'Cisaille measures the track gauge beneath the stranded train. A metal tooth jams the switch.'],
    ['Crabe du brise-lames','Breakwater crab','be5447 3b2540 98fcdf',
      'Cisaille soulève les pierres du brise-lames sans écraser les œufs qui y sont collés.',
      'Cisaille lifts the breakwater stones without crushing the eggs clinging underneath.']],
  vent:[
    ['Fourneau des bogies','Bogie furnace','cc522b 56303c fcee86',
      'Caldeira se glisse sous les essieux de la rame et dégage le givre avant le départ.',
      'Caldeira crawls beneath the axles and clears the frost before departure.'],
    ['Fumerolles du détroit','Strait fumaroles','26576b 24304c ffa555',
      'Caldeira dévie les bulles brûlantes sous la passerelle des plongeurs.',
      'Caldeira diverts the scalding bubbles beneath the divers’ walkway.']],
  coil:[
    ['Bobine de triage','Yard coil','456cce 242c57 6cfcff',
      'Quartz alimente la plaque tournante avec la charge recueillie au freinage.',
      'Quartz powers the turntable with energy captured during braking.'],
    ['Nasse des éclairs','Lightning trap','46449a 261b55 68f9d2',
      'Quartz referme la nasse avant l’orage. La balise du port reste allumée toute la nuit.',
      'Quartz closes the trap before the storm. The harbour beacon shines through the night.']],
  pack:[
    ['Treuil des passerelles','Walkway winch','c47332 562935 89ebff',
      'Nacelle tend un câble entre deux passerelles pour faire traverser les mécaniciens.',
      'Nacelle stretches a line between two walkways to carry the mechanics across.'],
    ['Coffre des déferlantes','Breaker chest','1e7279 17334d ffac7f',
      'Nacelle range dans son caisson les lettres repêchées après la grande vague.',
      'Nacelle seals the letters recovered after the great wave inside a dry case.']],
  radar:[
    ['Oreille du tunnel','Tunnel ear','9b58ba 392352 aaffa9',
      'Vigie descend dans le puits de ventilation. Le retour du signal donne la distance au train.',
      'Vigie descends the ventilation shaft. The returning signal gives the distance to the train.'],
    ['Raie des songes','Dream ray','5d58bc 1a2851 8cffea',
      'Vigie suit le chant des raies au-dessus des plaines de sel et réveille la station oubliée.',
      'Vigie follows the rays’ song over the salt flats and wakes the forgotten station.']],
  sail:[
    ['Cerf-volant des toits','Rooftop kite','3676ad 213858 ffd58e',
      'Alizé capte le souffle des locomotives pour inspecter les verrières suspendues.',
      'Alizé rides the locomotives’ drafts to inspect the suspended glass roofs.'],
    ['Voile de la passe','Channel sail','118f99 154455 ffdb74',
      'Alizé suit la brise qui descend des récifs et ramène la dernière chaloupe.',
      'Alizé follows the wind from the reefs and brings the last launch home.']],
  magnets:[
    ['Attelage des exilés','Exiles’ coupling','be3f43 472139 89f8f6',
      'Cendre ramène le wagon perdu avec ses deux aimants. Le dernier rang retrouve ses proches.',
      'Cendre retrieves the lost carriage with twin magnets. The back row rejoins their families.'],
    ['Boussole de marée','Tide compass','225b87 1e2753 ff9588',
      'Les aimants de Cendre pointent dans deux directions. Sous la houle, un second port répond.',
      'Cendre’s magnets point in two directions. A second harbour answers beneath the swell.']],
  briar:[
    ['Ronces du ballast','Ballast thorns','647e3c 293937 f49d61',
      'Roncier enlève les épines entre les rails et les replante au bord de la voie.',
      'Roncier clears the thorns between the rails and replants them beside the line.'],
    ['Corail des jetées','Pier coral','16775f 103c43 ffa48d',
      'Roncier rapporte au jardin de la jetée les branches de corail brisées par les ancres.',
      'Roncier carries the coral broken by anchors to the pier garden.']],
  arch:[
    ['Voûte des arrivées','Arrival vault','b78237 4c2842 eb9afe',
      'Sélène maintient l’arche de sortie ouverte jusqu’à la fin de l’appel des voyageurs.',
      'Sélène holds the exit arch open until the last passenger answers the roll call.'],
    ['Porte des lagons','Lagoon gate','4653b2 1c2350 92f4e3',
      'Sélène règle le rayon de son arche sur la profondeur du lagon pour guider les cloches de plongée.',
      'Sélène sets the span of the arch to the lagoon depth to guide the diving bells.']],
  feathers:[
    ['Plumes des aiguillages','Switch feathers','a1aabe 37496e ff895d',
      'Craie marque chaque voie de retour d’une plume que les lanternes font briller.',
      'Craie marks each return track with a feather that shines beneath the lanterns.'],
    ['Nacre des falaises','Cliff pearl','447b92 264262 ffcc93',
      'Craie recueille la nacre au pied des falaises et en répare les miroirs du phare.',
      'Craie gathers pearl shell beneath the cliffs and repairs the lighthouse mirrors.']]
};

const catalogue=new Map();
export function hullsFor(actor) {
  const agent=sentinelFor(actor)?.suit;
  if(!agent)return [];
  const {gear,build,name}=agent;
  if(!catalogue.has(gear)){
    const motion=Array.from({length:8},(_,phase)=>fieldMove(gear,phase));
    catalogue.set(gear,Object.freeze(orders[gear].map(([fr,en,pigments,storyFr,storyEn],series)=>Object.freeze({
      id:'nexus-hull-v1:'+gear+(series?':reef':':rail'),gear,build,agent:name,series,
      name:{fr,en},story:{fr:storyFr,en:storyEn},pigments,motion
    }))));
  }
  return catalogue.get(gear);
}

export function resolveHull(actor,id){
  if(typeof id!=='string'||!id.startsWith('nexus-hull-v1:'))return null;
  return hullsFor(actor).find(item=>item.id===id)||null;
}

const reduced=createReducedMotionReader();
export function hullPose(actor,time){
  const row=({run:1,dash:1,walk:1,move:1,jump:2,air:2,fall:2,
    attack:3,secondary:3,special:4,super:4,cast:4,support:4,
    defense:5,block:5,guard:5,parry:5,hit:6,hurt:6,stun:6,dead:7,ko:7,defeat:7})[actor.state]||0;
  const tick=Number.isFinite(time)?Math.max(0,time):0;
  const step=row===1&&actor.state==='walk'?8:[8,4,6,3,4,7,5,7][row];
  const frame=row===7?7:reduced()?[0,2,3,4,4,2,2,7][row]:row===4?specialFrame(actor,tick):Math.floor(tick/step)%8;
  return {row,frame};
}
