// The promenades of the 24 original districts have their own skyline paintings.
// Composition coordinates are in the 864 × 288 horizon, before parallax or crop.
// No image download, RNG, time or save state is needed to reconstruct a plate.
import { landscapeBrushes } from './horizonBrushes.js';
import { paintHorizonLandmark } from './horizonLandmarks.js';

const plate=(key,fr,en,sky,basin,sun,focus)=>({key,fr,en,
  palette:sky.split(' ').map(value=>'#'+value),basin,sun,focus});
export const originalHorizons=Object.freeze({
  'Nexus de Convergence':plate('nexus','La Route X','Route X',
    '0b163c 455597 ef9d83 95f5ed ffd37a 19284e','spire',[648,102,39],[190,205]),
  'Thalassa Mnémique':plate('tide','Les sondes de la marée des noms','Sounders at Name Tide',
    '081944 197997 80f2d1 72ffef f7db94 102645','reef',[224,77,47],[661,210]),
  'Méridien Creux':plate('bank','La Chronobanque à marée basse','Chronobank at low tide',
    '101635 805261 febc72 ffb768 fff5ce 281f3c','port',[599,126,69],[186,207]),
  'Viridienne Ultime':plate('seeds','Les semis en orbite','Seedlings in orbit',
    '092e35 1a7d6a b7e592 72ecb8 f9e58b 103c43','grove',[306,93,33],[675,226]),
  'Neon Requiem':plate('rental','Le soleil à la minute','Daylight by the minute',
    '0e1142 55268c f36690 57eefb ff5998 160f3f','city',[536,108,31],[164,205]),
  'The Aether Crown':plate('valves','Le marché des purgeurs','Bleeders’ market',
    '232048 666095 ffb774 edaa70 f5e5a5 2e2644','mist',[168,94,58],[634,166]),
  'Meridian Clockwork':plate('twin','Les heures jumelles','The twin hours',
    '202944 755268 ffbc81 7ffbdb ffb864 2b263e','spire',[398,91,43],[172,217]),
  'Iron Tempest':plate('moor','Les amarres du Zephyr','Zephyr moorings',
    '1a2636 77586a f0a364 a4e1f8 ff753f 1b2638','mist',[215,111,46],[647,151]),
  'Helios 56':plate('expo','Les départs de Tomorrowville','Tomorrowville departures',
    '263e84 7d9de1 fac1a6 79ffef ff7c76 3d4479','expo',[568,68,33],[183,216]),
  'Kemet: The Devoured Sun':plate('barque','La Barque solaire','The Solar Barque',
    '321b42 b6423c ffbd58 4df4e9 ffda72 431e33','dune',[241,70,53],[665,174]),
  'Imperium Aeternum':plate('forum','Le forum des quatre ères','Forum of the Four Eras',
    '26214a b35d6e ffd69b ffcba2 b03f48 452744','port',[608,91,40],[211,216]),
  'Aegea: War of the Moirai':plate('loom','Le métier des Moires','Loom of the Moirai',
    '1d2b63 4776a8 f3a784 f53f51 ffd183 233454','reef',[182,97,51],[650,204]),
  'Nine Realms: Last Twilight':plate('span','La dernière travée du givre','The last frozen span',
    '0b1243 3f56a0 f78995 59ffed d9f5ff 1e2954','ice',[406,106,38],[153,195]),
  'Tawantinsuyu: The Split Sun':plate('terraces','Les relais du Soleil Noir','The Black Sun relays',
    '382338 b54738 ffca65 62f1af ffea69 382338','peaks',[262,77,51],[660,223]),
  'Yomi no Kage':plate('parade','Le défilé des tablettes','The tablet procession',
    '100f35 562f63 f44a62 ff998b ffd779 170f32','grove',[169,76,45],[655,211]),
  'Mandate of Nine Heavens':plate('bureau','Le Bureau céleste','The Celestial Bureau',
    '132647 407790 fbd1a2 60e5cc ff8254 152644','mist',[605,105,58],[174,197]),
  'Mythos Primordia':plate('voice','La bibliothèque à naître','The library to come',
    '0d1746 5a469b f9939c eff2ff 7becfa 22194b','mist',[229,116,50],[654,191]),
  'The Crownless Sea':plate('fleet','L’anse des mâts nus','Cove of bare masts',
    '10335d 357f91 ffb979 f5e2bd ff9360 112647','port',[562,83,60],[175,209]),
  'Aetherion: Seven Laws of Magic':plate('seals','Les sept visas','The seven permits',
    '181344 724690 ee8f94 b3e5ff ffd579 251943','spire',[274,89,44],[660,200]),
  'Infernum: Nine Pits':plate('debt','Les balances noires','Black scales',
    '220f31 8a172b ff6d30 ff512d ffc964 210f25','ash',[535,88,56],[198,211]),
  'Ilyr Concordat':plate('choir','L’hémicycle des silences','Amphitheatre of silences',
    '0a1c50 3549a2 e286cb 66fff5 ab97ff 18194e','reef',[252,84,66],[659,203]),
  'The Drowned Testament':plate('cape','Les caps de Greywake','The capes of Greywake',
    '111634 40526a 87c6b7 77f3df ffd679 101d36','reef',[566,95,34],[154,198]),
  'Valedor: The Shattered Crown':plate('anvil','La cloche des sept ateliers','Bell of the seven workshops',
    '161d45 5e4769 ff9857 fc985d ffce86 25213c','port',[267,91,58],[630,209]),
  'Aevum Fracture':plate('station','La gare des quatre minuits','Station of the four midnights',
    '151735 364785 ee8b95 89e9fb ffab66 181b39','city',[671,63,38],[185,191])
});

export const horizonLayers=['sky','distance','monument','quay','reflection'];
export function paintOriginalHorizon(c,world,layer='all') {
  if(!Object.hasOwn(originalHorizons,world))return false;
  const plate=originalHorizons[world];
  const b=landscapeBrushes(c,plate);
  c.save();
  c.beginPath();c.rect(0,0,864,288);c.clip();c.lineJoin='round';c.lineCap='round';
  if(layer==='all'||layer==='sky')b.sky();
  if(layer==='all'||layer==='distance')b.distance();
  if(layer==='all'||layer==='monument') {
    c.save();c.translate(...plate.focus);
    paintHorizonLandmark(b,plate.key);
    c.restore();
  }
  if(layer==='all'||layer==='quay')b.quay();
  if(layer==='all'||layer==='reflection')b.reflection();
  c.restore();
  return true;
}
