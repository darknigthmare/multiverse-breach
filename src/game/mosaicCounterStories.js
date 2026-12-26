import { getCityStory } from './mosaicCityStories.js';
import { originalWalk } from './mosaicOriginalWalks.js';
import { interiorEmblem } from './mosaicInteriorSigns.js';

// Travelling guild keepers, all original to the Nexus. Each has a different
// reason to be here and knows the neighbourhood from its actual journal.
const stewards={
  bastion:['Nell','quartier-maître','quartermaster'],
  precinct:['Ezra','archiviste de nuit','night archivist'],
  manor:['Ophélie','intendante','steward'],
  dojo:['Sola','maîtresse de cour','courtyard master'],
  lab:['Mina','analyste de terrain','field analyst'],
  stage:['Isel','régisseuse','stage manager'],
  vault:['Tess','serrurière','locksmith'],
  neon:['Lio','aiguilleur','dispatcher'],
  mill:['Venn','mécanicien','mechanic'],
  tomb:['Zora','épigraphiste','epigrapher'],
  glacier:['Yuri','veilleur des glaces','ice watcher']
};
const remarks={
  sun:['Tu vois cette ombre au plafond ? Elle indique le midi d’un autre ciel.','See the shadow on the ceiling? It points to noon under a different sky.'],
  planet:['Les éclats en orbite reviennent toujours à leur point de départ. Surveille le plus clair.','The orbiting fragments always come back to where they started. Watch the brightest one.'],
  levels:['La dernière crête a brisé les cadrans. J’ai appris à lire les vibrations dans le plancher.','The last peak cracked the gauges. I learned to read the vibrations in the floor.'],
  masks:['J’ai rangé tous les masques hier soir. Celui du gardien a changé de loge.','I put all the masks away last night. The guardian’s moved to another dressing room.'],
  mic:['Avant ton arrivée, le micro captait une voix dans la pièce vide.','Before you arrived, the microphone picked up a voice in the empty room.'],
  gem:['Ce cristal a deux couleurs. La seconde n’apparaît que près de la brèche.','This crystal has two colours. The second only appears near the breach.'],
  film:['Sur le dernier photogramme, tu étais déjà là, devant le comptoir.','On the last frame you were already here, standing at my counter.'],
  lamp:['Je garde cette lampe allumée. Les voyageurs privés de carte connaissent sa couleur.','I keep this lamp lit. Travellers who lost their maps know its colour.'],
  bell:['La cloche sonne parfois avant le premier coup. Les anciens reconnaissent cet écho.','Sometimes the bell rings before the first strike. The elders know that echo.'],
  eye:['La lentille suit ton regard. Où poserais-tu le premier piège ?','The lens follows your gaze. Where would you set the first trap?'],
  keys:['Une touche est encore enfoncée depuis la dernière traversée. Personne n’ose la relever.','One key has been down since the last crossing. Nobody dares lift it.'],
  star:['Je recouds les cartes du ciel à chaque passage. Une étoile change toujours de place.','I stitch the sky charts back together after each crossing. One star always moves.'],
  leaf:['Regarde la nervure de cette feuille. On y reconnaît les rues du quartier.','Look at the veins in this leaf. You can trace the streets of this district.'],
  disc:['J’ai trouvé un deuxième sillon sous le premier. Il tourne à rebours.','I found another groove below the first. It runs backwards.'],
  tray:['Une place reste dressée chaque soir. Le gardien y laisse une pièce.','We set an extra place each evening. The guardian leaves a coin there.'],
  flower:['Les fleurs se referment à l’approche du gardien. Celle-ci vient de bouger.','The flowers close when the guardian approaches. This one just moved.'],
  cargo:['La dernière caisse portait notre adresse, avec une date de livraison dans cent ans.','The last crate had our address and a delivery date a century from now.'],
  radio:['J’ai reçu ton indicatif avant même de brancher l’antenne.','I received your call sign before I even plugged in the antenna.'],
  shield:['Cette bosse sur la plaque vient de ma première garde. Elle m’a sauvé la vie.','That dent in the plate dates back to my first watch. It saved my life.'],
  pill:['Les fioles du haut réagissent aux secousses. Elles viennent de virer au rouge.','The vials on the top shelf react to tremors. They just turned red.'],
  storm:['À chaque éclair, une autre entrée se dessine sur le mur du fond.','With each flash, a different entrance appears on the far wall.'],
  snow:['J’ai relevé deux traces dans la neige. Une seule s’enfonce dans la glace.','I found two tracks in the snow. Only one leaves a mark in the ice.'],
  cog:['Un pignon manque depuis la dernière relève. La machine accélère pourtant.','A cog has been missing since the last shift. The machine is still speeding up.'],
  wheel:['Les marques de freinage s’arrêtent au seuil. Les roues tournent encore de l’autre côté.','The skid marks end at the threshold. On the other side the wheels are still turning.'],
  moon:['La lune du médaillon est presque pleine. Le gardien va changer de rythme.','The moon on the medallion is almost full. The guardian will change its rhythm.'],
  scroll:['Sous le sceau de cire, une autre main a laissé un message.','A second hand left a message under the wax seal.'],
  hook:['Le câble remonte toujours plus lourd. La dernière fois il a ramené un morceau de ciel.','The cable is heavier on the way up. Last time it brought back a piece of sky.'],
  fan:['L’air passe sous la porte à contre-courant. Il vient de la salle du gardien.','Air flows against the draught under the door. It comes from the guardian’s hall.'],
  wave:['Le niveau remonte après chaque traversée. J’ai marqué la dernière sur la rambarde.','The water rises after each crossing. I marked the last one on the railing.'],
  fire:['La forge a refroidi, sauf cette poignée. Le gardien vient de passer.','The forge is cold except for this handle. The guardian just passed through.'],
  rocket:['Le compte à rebours est arrêté. Les voyants se rallument pourtant un à un.','The countdown has stopped. Still, the lights are coming on one at a time.'],
  mail:['J’ai gardé le pli sans timbre. L’encre ne sèche que quand on le lit.','I kept the unstamped letter. The ink only dries when you read it.'],
  key:['Une clé ouvre les deux côtés de la porte. L’autre ouvre le souvenir du lieu.','One key opens both sides of the door. The other opens a memory of the place.'],
  clock:['L’aiguille s’arrête quand tu respires. Essaie de compter entre deux tours.','The hand stops when you breathe. Try counting between turns.'],
  scales:['Le plateau vide est le plus lourd. Le gardien y a laissé une promesse.','The empty pan is heavier. The guardian left a promise in it.'],
  bolt:['Le courant traverse le plancher avant les murs. Suis les éclats sous tes pieds.','The current reaches the floor before the walls. Watch the sparks underfoot.'],
  anchor:['Les amarres sont tendues vers le large. Une coque invisible tire sur les cordages.','The mooring lines pull out to sea. An invisible hull is tugging at the ropes.']
};

const tactics={
  duel:['Évite la croix, puis les diagonales.','Avoid the cross, then the diagonals.'],
  ascent:['Le tir passe d’un quart de salle à l’autre.','Fire shifts between quarters of the room.'],
  glide:['Le danger glisse le long des diagonales.','Danger slides along the diagonals.'],
  stealth:['Le faisceau balaie un côté à chaque tour.','The beam sweeps a different side each turn.'],
  defense:['Les impacts forment des losanges autour du noyau.','Impacts form diamonds around the core.'],
  outage:['Avance entre les rangées obliques.','Move between the diagonal rows.'],
  freight:['Deux colonnes avancent ensemble.','Two columns move together.'],
  surge:['Laisse passer les deux lignes de la vague.','Let both rows of the wave pass.'],
  signal:['Le quadrillage se resserre puis se rouvre.','The grid closes and opens again.']
};

export function counterStory(room,lang){
  const fr=lang==='fr',i=fr?0:1;
  const [name,role,english]=stewards[room.style];
  const story=getCityStory(room.world);
  const note=originalWalk(room.world)?.[room.seed%3];
  return {name,role:fr?role:english,remark:remarks[interiorEmblem(room.world)][i],
    cue:story?.[fr?'laneFr':'laneEn'] ?? note?.[lang],
    memory:story?.[lang] ?? note?.[fr?'noteFr':'noteEn'],tactic:tactics[room.mode][i]};
}
