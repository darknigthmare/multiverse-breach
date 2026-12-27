import { dispatchFor } from './districtDispatch/index.js';

// Door coordinates, alignment of the channel banks in five sections, chime
// order, then the job and two permanent outcomes. North bank first, east
// bank second, council last. Both works can coexist after two deliveries.
export const laneWorks = {
  'Nexus de Convergence': [[5,7,17,5,11,17], '10210', '231',
    ['Venelle des coutures', 'Seam Alley'], ['Les retours se croisent. Sépare les deux fils.', 'The returns are tangled. Separate both strands.'],
    ['Recoudre la passerelle', 'Mend the crossing'], ['Rouvrir la table des renvois', 'Restore the return desk']],
  'Thalassa Mnémique': [[7,6,16,7,9,16], '01221', '312',
    ['Échelle des sondes', 'Sounding Steps'], ['La marée a effacé les noms au bas du registre.', 'The tide erased the names at the foot of the ledger.'],
    ['Relever le ponton des noms', 'Raise the name pier'], ['Rendre les voix aux sondes', 'Give the sounders their voices']],
  'Méridien Creux': [[4,6,18,8,13,16], '21100', '132',
    ['Impasse du temps rendu', 'Returned Time Court'], ['Un jour de paie manque à la criée.', 'The auction is missing a payday.'],
    ['Restituer le quart de relève', 'Give the shift back'], ['Racheter la minute commune', 'Buy back the common minute']],
  'Viridienne Ultime': [[6,8,15,6,12,18], '21012', '213',
    ['Sous les orbites', 'Under the Orbits'], ['Les graines de comète ont germé sous la dalle.', 'Comet seeds have sprouted beneath the stones.'],
    ['Greffer un pont de racines', 'Graft a root bridge'], ['Rallumer la pépinière', 'Light the nursery']],
  'Neon Requiem': [[5,5,17,8,10,16], '00210', '321',
    ['Ruelle de la dernière enseigne', 'Last Sign Lane'], ['La pluie a noyé le dernier circuit des étals.', 'Rain flooded the last stall circuit.'],
    ['Dériver le courant vers la passerelle', 'Rewire the skywalk'], ['Rallumer les minutes bleues', 'Relight the blue minutes']],
  'The Aether Crown': [[4,7,15,5,14,17], '12100', '123',
    ['Coursive des purges', 'Bleed Valve Walk'], ['Les dirigeables attendent que la pression tombe.', 'The airships are waiting for the pressure to drop.'],
    ['Ouvrir le bras d’amarrage', 'Unlock the mooring arm'], ['Alimenter la bourse aux soupapes', 'Power the valve exchange']],
  'Meridian Clockwork': [[6,6,18,6,8,18], '22001', '213',
    ['Dents de laiton', 'Brass Teeth'], ['Un échappement a sauté un battement.', 'An escapement missed a beat.'],
    ['Remonter le pont à crémaillère', 'Wind the rack bridge'], ['Libérer les automates', 'Set the automatons free']],
  'Iron Tempest': [[5,8,16,5,9,17], '12012', '312',
    ['Traverse des dérives', 'Fin Passage'], ['Les manches à air ne donnent plus le même cap.', 'The windsocks no longer agree.'],
    ['Sangler le pont de service', 'Secure the service bridge'], ['Remettre les balises en ligne', 'Realign the beacons']],
  'Helios 56': [[7,5,15,7,12,17], '00122', '231',
    ['Allée des congés', 'Holiday Promenade'], ['Le pavillon attend encore le premier départ de 1956.', 'The pavilion still awaits the first departure of 1956.'],
    ['Abaisser la rampe lunaire', 'Lower the lunar ramp'], ['Relancer le kiosque de départ', 'Restart the departure booth']],
  'Kemet: The Devoured Sun': [[4,8,18,5,11,18], '21201', '132',
    ['Deux rives, deux plumes', 'Two Banks, Two Feathers'], ['La barque attend un nom et un contrepoids.', 'The barque awaits a name and a counterweight.'],
    ['Restaurer la chaussée solaire', 'Restore the sun causeway'], ['Rendre leur voix aux scribes', 'Return the scribes’ voices']],
  'Imperium Aeternum': [[6,7,16,7,8,16], '11002', '321',
    ['Venelle des présages', 'Omen Alley'], ['Le forum attend les deux sceaux des absents.', 'The forum awaits the two seals of the absent.'],
    ['Dégager la voie des augures', 'Clear the augurs’ road'], ['Réunir les témoins du forum', 'Gather the forum witnesses']],
  'Aegea: War of the Moirai': [[7,8,17,6,14,18], '20112', '123',
    ['Lisière du métier', 'Edge of the Loom'], ['Le fil perdu a pris dans la navette.', 'The lost thread caught in the shuttle.'],
    ['Tendre le passage des fuseaux', 'Stretch the spindle bridge'], ['Réinstaller les fileuses', 'Bring back the spinners']],
  'Nine Realms: Last Twilight': [[4,5,16,8,10,17], '01120', '213',
    ['Dégel des revenants', 'Thaw of the Returned'], ['La dernière travée craque sous le givre.', 'The last span is cracking under the rime.'],
    ['Fixer la travée de glace', 'Secure the ice span'], ['Rallumer le quai des revenants', 'Relight the quay of the returned']],
  'Tawantinsuyu: The Split Sun': [[5,6,18,7,12,16], '22110', '312',
    ['Relais des cordelettes', 'Knotted Cord Relay'], ['Deux nœuds du message des chasquis ont glissé.', 'Two knots slipped on the runners’ message cord.'],
    ['Tresser le pont des terrasses', 'Weave the terrace bridge'], ['Rouvrir le relais des chasquis', 'Reopen the runners’ post']],
  'Yomi no Kage': [[7,7,16,6,9,18], '10221', '132',
    ['Défilé des ofuda', 'Ofuda Procession'], ['Deux noms manquent au décompte de la Parade.', 'The Parade count is two names short.'],
    ['Réparer le pont des lanternes', 'Repair the lantern bridge'], ['Rouvrir l’étal des talismans', 'Reopen the charm stall']],
  'Mandate of Nine Heavens': [[6,5,15,8,11,16], '01022', '321',
    ['Escalier des requêtes', 'Petition Stair'], ['Les requêtes du fleuve ne remontent plus au palais.', 'River petitions no longer reach the palace.'],
    ['Rétablir la montée des courriers', 'Restore the couriers’ ascent'], ['Rouvrir le bureau des rouleaux', 'Reopen the scroll office']],
  'Mythos Primordia': [[5,7,18,6,13,18], '12021', '123',
    ['Marge du premier nom', 'First Name Margin'], ['La première ligne du récit est restée blanche.', 'The first line of the tale is blank.'],
    ['Relier les marges', 'Join the margins'], ['Redonner une voix aux conteurs', 'Give the storytellers their voices']],
  'The Crownless Sea': [[4,8,15,6,10,18], '21210', '231',
    ['Passage du scrutin', 'Ballot Passage'], ['La moitié des équipages ne peut rejoindre le vote.', 'Half the crews cannot reach the vote.'],
    ['Amarrer la passerelle du môle', 'Moor the jetty gangway'], ['Ramener la criée sur le quai', 'Return the auction to the quay']],
  'Aetherion: Seven Laws of Magic': [[7,6,17,7,14,16], '00121', '213',
    ['Coursive des copistes', 'Copyists’ Walk'], ['Deux visas ne prennent plus la lumière.', 'Two visas no longer catch the light.'],
    ['Lever le sceau du passage', 'Lift the crossing seal'], ['Restaurer le guichet des licences', 'Restore the licence desk']],
  'Infernum: Nine Pits': [[5,8,18,7,8,17], '10021', '312',
    ['Rue des petites lignes', 'Fine Print Street'], ['La quittance se consume avant la dernière clause.', 'The receipt burns before its last clause.'],
    ['Refroidir la chaîne des saisies', 'Cool the seizure chain'], ['Libérer la caisse des rémissions', 'Release the remission till']],
  'Ilyr Concordat': [[6,6,16,8,11,17], '02011', '132',
    ['Balcon du quorum', 'Quorum Balcony'], ['Deux pupitres de l’hémicycle restent muets.', 'Two assembly desks are silent.'],
    ['Réunir les deux tribunes', 'Connect the galleries'], ['Restituer la parole aux délégués', 'Return the floor to the delegates']],
  'The Drowned Testament': [[7,7,15,8,13,17], '02120', '123',
    ['Cours des cartes mouillées', 'Soaked Chart Court'], ['L’encre fuit dès que sonne la cloche du reflux.', 'Ink runs when the ebb bell rings.'],
    ['Renflouer la jetée', 'Refloat the pier'], ['Sécher les cartes du marché', 'Dry the market charts']],
  'Valedor: The Shattered Crown': [[4,6,17,8,9,16], '21120', '231',
    ['Rang des fondeurs', 'Founders’ Row'], ['Les clans ont apporté deux moitiés du même moule.', 'The clans brought two halves of one mould.'],
    ['Couler la passerelle des clans', 'Cast the clan crossing'], ['Rouvrir la cour des marteaux', 'Reopen Hammer Court']],
  'Aevum Fracture': [[6,8,18,5,12,18], '20211', '321',
    ['Passage des quatre dates', 'Four Dates Passage'], ['Les témoins attendent le même train à deux dates.', 'Witnesses await the same train on two dates.'],
    ['Synchroniser les deux quais', 'Synchronise the platforms'], ['Rétablir le départ des témoins', 'Restore the witnesses’ departure']]
};

// For the remaining locations, keep the existing dispatch and street names.
// The local work follows the construction and services available on that street.
const construction = {
  dream: ['Tisser le pont des songes','Weave the dream bridge','Rouvrir le marché du soir','Reopen the evening market'],
  ruins: ['Rebâtir la travée des fouilles','Rebuild the dig crossing','Rouvrir les fouilles','Reopen the excavation'],
  orbital: ['Pressuriser la passerelle','Pressurise the gangway','Relancer la desserte','Resume the shuttle service'],
  forest: ['Guider les racines','Guide the roots','Protéger la clairière','Shelter the clearing'],
  noir: ['Rallumer la passerelle','Relight the crossing','Rouvrir le kiosque de nuit','Reopen the night kiosk'],
  lab: ['Isoler la passerelle stérile','Seal the sterile bridge','Remettre le sas en service','Restore the airlock'],
  neon: ['Raccorder la passerelle','Power the skywalk','Réparer les enseignes','Repair the signs'],
  frost: ['Renforcer le gué de glace','Reinforce the ice ford','Réchauffer le relais','Warm the way station'],
  metro: ['Libérer la voie piétonne','Free the footpath','Réactiver le quai','Reopen the platform'],
  stage: ['Lever la rampe','Lift the ramp','Rouvrir les coulisses','Reopen the wings'],
  arena: ['Raccorder les gradins','Connect the stands','Rouvrir les guichets','Reopen the ticket gates'],
  garden: ['Restaurer le pont fleuri','Restore the flower bridge','Irriguer les jardins','Irrigate the gardens'],
  manor: ['Restaurer la galerie','Restore the gallery','Rouvrir la cour de service','Reopen the service yard'],
  foundry: ['Riveter le pont mobile','Rivet the moving bridge','Rallumer les fourneaux','Fire the furnaces'],
  desert: ['Dégager la chaussée','Clear the causeway','Rétablir le puits','Restore the well'],
  volcanic: ['Refroidir la passerelle','Cool the crossing','Rouvrir les ateliers','Reopen the workshops'],
  citadel: ['Baisser le pont-levis','Lower the drawbridge','Rouvrir les halles','Reopen the market hall'],
  village: ['Remplacer les madriers','Replace the planks','Rouvrir la foire','Reopen the fair'],
  harbor: ['Amarrer la passerelle','Moor the gangway','Réparer la criée','Repair the fish auction'],
  cavern: ['Ancrer le pont suspendu','Anchor the hanging bridge','Rallumer les galeries','Relight the tunnels'],
  meadow: ['Réparer le pont de bois','Mend the wooden bridge','Rouvrir les granges','Reopen the barns'],
  highland: ['Tresser le pont de corde','Weave the rope bridge','Réparer le relais','Repair the way station'],
  island: ['Rétablir le ponton','Restore the pontoon','Réparer les appontements','Repair the docks'],
  shrine: ['Rétablir la traversée','Restore the crossing','Rallumer les lanternes','Relight the lanterns']
};

export function laneBrief(plan) {
  const local = laneWorks[plan.room.world];
  if (local) return local;
  const [a,b,c] = plan.shops;
  const passage = construction[plan.biome];
  const code = plan.stamp;
  const order = ['132','213','312','321','123','231'][code % 6];
  const coordinates = [4 + a.y % 4,5 + code % 4,15 + b.y % 4,5 + (code >>> 5) % 4,8 + (code >>> 7) % 7,16 + c.y % 3];
  const banks = Array.from({length:5},(_,k)=>(code >>> (3*k)) % 3).join('');
  const works = dispatchFor(plan.room.world)?.works || [passage.slice(0,2),passage.slice(2)];
  return [coordinates,banks,order,plan.name,plan.gates[0].caption,...works];
}
