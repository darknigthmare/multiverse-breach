import { districtHorizon } from './architecturalHorizons.js';
import { originalWalk } from './mosaicOriginalWalks.js';

// The second and third observations are measured from the base of the
// landmark. Targets belong to the artwork, never to the screen or the zoom.
const clue=(x,y,r,fr,en)=>({x,y,r,fr,en});
const sky=(fr,en)=>clue(null,null,null,fr,en);
const details={
  nexus:[
    clue(0,-98,31,'Le losange dans l’anneau de la Route X.','The diamond in the Route X ring.'),
    sky('Un anneau entoure aussi un monde.','A ring also surrounds a world.'),
    clue(-84,-152,22,'Le feu au sommet de l’aiguille de gauche.','The light atop the left spire.')],
  tide:[
    sky('Le disque vert que l’eau dédouble.','The green disc doubled in the water.'),
    clue(-6,-132,37,'La plus haute des trois sondes.','The tallest of the three sounders.'),
    clue(97,-80,27,'Sa petite sœur au large, tout à droite.','Its smaller sister on the far right.')],
  bank:[
    clue(-107,-67,22,'Le poids qui pend au flanc gauche de la banque.','The counterweight hanging to the left of the bank.'),
    clue(0,-120,44,'L’heure à laquelle la criée a fermé.','The clock giving the last hour of the auction.'),
    sky('Le grand couchant derrière les toits.','The sunset behind the rooftops.')],
  seeds:[
    clue(46,-170,32,'La fleur la plus haute.','The highest blossom.'),
    clue(-99,-119,31,'La fleur au bout de la branche gauche.','The flower at the tip of the left branch.'),
    sky('La planète qui a laissé tomber les graines.','The planet that shed the seeds.')],
  rental:[
    sky('Le vrai soleil se couche derrière les tours.','The real sun sets behind the towers.'),
    clue(4,-119,39,'La copie dont on vend les minutes.','The copy sold by the minute.'),
    clue(-96,-45,27,'La bâche la plus à gauche du marché.','The leftmost market awning.')],
  valves:[
    clue(9,-144,21,'Trois purges s’échappent de la haute cheminée.','Three puffs escape the tallest chimney.'),
    sky('La lueur derrière les vapeurs.','The glow behind the steam.'),
    clue(0,-55,32,'La grande roue des purgeurs.','The bleeders’ great gear.')],
  twin:[
    clue(55,-114,39,'La jumelle de droite.','The clock on the right.'),
    clue(-55,-114,39,'L’autre a pris la même heure.','The other clock shows the same time.'),
    clue(0,-71,21,'La roue entre les deux contrepoids.','The gear between the two counterweights.')],
  moor:[
    clue(125,-88,23,'Le feu de proue du Zephyr.','The Zephyr’s bow light.'),
    sky('L’astre qui rougit dans la suie.','The orb going red in the soot.'),
    clue(-126,-46,24,'Le feu de la tour d’amarrage de gauche.','The beacon on the left mooring tower.')],
  expo:[
    clue(95,-126,28,'Le hublot de la fusée.','The rocket’s porthole.'),
    clue(-34,-136,33,'Le noyau suspendu au-dessus du pavillon.','The nucleus floating above the pavilion.'),
    sky('Le monde cerclé du dépliant de vacances.','The ringed world in the holiday brochure.')],
  barque:[
    sky('L’éclipse qui laisse une faucille de lumière.','The eclipse leaving a sickle of light.'),
    clue(0,-103,35,'Le soleil intact à bord de la barque.','The whole sun aboard the barque.'),
    clue(147,-112,25,'L’œil de la proue droite.','The eye on the right prow.')],
  forum:[
    clue(-103,-115,23,'Le premier des quatre cadrans.','The first of the four dials.'),
    sky('L’unique soleil qui les éclaire.','The single sun lighting all four.'),
    clue(101,-115,23,'Le dernier cadran, au bout du portique.','The last dial at the end of the portico.')],
  loom:[
    clue(17,-42,25,'La navette rouge glissée sous le fil.','The red shuttle beneath the thread.'),
    clue(0,-148,22,'La pointe du fuseau central.','The tip of the middle spindle.'),
    sky('L’astre prisonnier des falaises.','The orb caught in the cliffs.')],
  span:[
    clue(0,-64,27,'Les éclats flottants entre les deux travées.','Floating shards between the two spans.'),
    sky('L’ultime lumière entre les pics.','The last light among the peaks.'),
    clue(86,-116,28,'La pierre claire de la tour de droite.','The pale stone of the right tower.')],
  terraces:[
    sky('Le Soleil Noir partagé en deux.','The Black Sun split in two.'),
    clue(-39,-170,26,'Le feu du relais haut de gauche.','The light of the upper left relay.'),
    clue(18,-80,32,'Les cordelettes contre l’escalier.','The cords beside the stairs.')],
  parade:[
    clue(0,-93,24,'La tablette au cœur du grand portail.','The tablet in the heart of the gate.'),
    sky('La lune teintée d’encre rouge.','The moon stained with red ink.'),
    clue(70,-137,26,'Le fleuron de la pagode la plus haute.','The finial of the tallest pagoda.')],
  bureau:[
    clue(0,-166,23,'Le fleuron au sommet du Bureau.','The finial atop the Bureau.'),
    clue(131,-148,21,'Le sceau de pluie qui flotte à droite.','The rain seal floating on the right.'),
    sky('L’œil pâle au-dessus de la brume.','The pale eye above the mist.')],
  voice:[
    sky('Le premier disque dans la brume.','The first disc in the mist.'),
    clue(0,-109,37,'La voix qui dessine des anneaux.','The voice that draws rings.'),
    clue(0,-22,31,'Le livre ouvert sous la voix.','The open book beneath the voice.')],
  fleet:[
    clue(0,-159,27,'Le plus haut mât, sans pavillon.','The highest mast, bare of flags.'),
    sky('Le feu du couchant sur l’eau.','The sunset over the water.'),
    clue(-85,-93,26,'Le grand mât du petit voilier de gauche.','The mainmast of the small boat on the left.')],
  seals:[
    clue(0,-94,24,'L’étoile parmi les sept visas.','The star among the seven permits.'),
    clue(0,-24,36,'Le livre ouvert le plus large.','The widest open book.'),
    sky('Le disque derrière la cité des licences.','The disc behind the city of licences.')],
  debt:[
    clue(0,-116,25,'Le pivot de la balance.','The pivot of the scales.'),
    sky('Le brasier rond au-dessus des cendres.','The round blaze above the ashes.'),
    clue(89,-71,30,'Le plateau le plus haut.','The higher pan.')],
  choir:[
    sky('La planète des colonies lointaines.','The world of the distant colonies.'),
    clue(0,-75,29,'L’accord lumineux de l’hémicycle.','The bright chord of the amphitheatre.'),
    clue(0,-169,23,'Le cristal qui chante le plus haut.','The crystal that sings the highest note.')],
  cape:[
    clue(0,-148,27,'La source des deux faisceaux.','The source of the twin beams.'),
    clue(0,-56,25,'La plus basse fenêtre de la tour.','The lowest window in the tower.'),
    sky('Le disque pâle au-delà de la lumière du phare.','The pale disc beyond the lighthouse beams.')],
  anvil:[
    clue(0,-48,24,'Le battant de la cloche.','The bell clapper.'),
    sky('Le soleil des forges.','The sun of the forges.'),
    clue(-125,-76,23,'La cheminée de l’atelier tout à gauche.','The chimney of the leftmost workshop.')],
  station:[
    sky('La lune du dernier départ.','The moon above the final departure.'),
    clue(-37,-116,24,'Le cadran qui porte deux traits.','The clock with two marks.'),
    clue(111,-65,24,'Le cadran qui porte quatre traits.','The clock with four marks.')]
};
const plates=new Map();
export function observations(world) {
  if(plates.has(world))return plates.get(world);
  const scene=districtHorizon(world);
  if(!scene)return null;
  if(scene.marks)return Object.freeze(scene.marks);
  const {focus:[u,v],sun:[x,y,r],key}=scene;
  const targets=details[key].map(item=>Object.freeze(item.x===null?
    {...item,x,y,r:Math.max(31,r)}:{...item,x:u+item.x,y:v+item.y}));
  plates.set(world,Object.freeze(targets));
  return targets;
}
export function observationJournal(world){
  const scene=districtHorizon(world);
  return scene?scene.notes||originalWalk(world):[];
}
export function identify(world,index,point) {
  if(!Number.isInteger(index)||index<0||index>=3)return false;
  const target=observations(world)?.[index];
  return !!target && Array.isArray(point) && point.length===2 && Number.isInteger(point[0]) &&
    Number.isInteger(point[1]) && point[0]>=0 && point[0]<864 && point[1]>=0 && point[1]<288 &&
    Math.hypot(target.x-point[0],target.y-point[1])<=target.r;
}
export function checkedPoints(world,points) {
  const found=[];
  if(Array.isArray(points))for(let j=0;j<3;j++){
    if(!identify(world,j,points[j]))break;
    found.push([...points[j]]);
  }
  return found;
}
