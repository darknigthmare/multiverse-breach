import { dispatchFor } from './districtDispatch/index.js';

// A line belongs to the street, not the player. The three travellers have
// one seat each. Their coda follows the two public works in laneWorks.
function ticket(car,name,passengers,coda) {
  return {car,name,passengers,coda};
}
export const lastRuns={
  'Nexus de Convergence':ticket('spindle',['Le Point de reprise','The Backstitch'],[
    ['Aiguilleur','Signalman'],['Tisseuse','Weaver'],['Revenante','Returnee']],
    ['Deux fils arrivent ensemble. Pour la première fois, la table de renvoi enregistre un retour sans défaire l’autre.',
      'Two threads reach the desk together. For the first time, logging one return does not unmake the other.']),
  'Thalassa Mnémique':ticket('skiff',['Le Bathyphone','The Bathyphone'],[
    ['Plongeuse','Diver'],['Archiviste','Archivist'],['Chantre','Cantor']],
    ['Trois sondes remontent trois noms. Depuis le ponton, la plongeuse répond au sien.',
      'Three sounders call up three names. From the pier, the diver answers to her own.']),
  'Méridien Creux':ticket('clock',['Le Quart de minuit','Midnight Shift'],[
    ['Pointeuse','Timekeeper'],['Crieur','Auctioneer'],['Veilleuse','Watchkeeper']],
    ['La criée rend enfin le jour de paie. Une minute reste sur la table, pour le prochain retardataire.',
      'The auction house pays back the lost day. They leave one minute on the counter for the next late arrival.']),
  'Viridienne Ultime':ticket('seed',['La Gousse orbitale','The Orbital Pod'],[
    ['Greffeur','Grafter'],['Botaniste','Botanist'],['Pépiniériste','Grower']],
    ['La dernière racine traverse le canal. Au-dessus du pont, la première fleur suit une comète.',
      'The last root crosses the canal. Above the bridge the first flower turns to follow a comet.']),
  'Neon Requiem':ticket('coil',['L’Heure bleue','The Blue Hour'],[
    ['Câbleuse','Lineworker'],['Coursier','Runner'],['Disquaire','Record seller']],
    ['Les enseignes se passent le bleu une à une. Au dernier étal, on reconnaît le rythme de la pluie.',
      'Blue passes from sign to sign. At the last stall someone recognises the rhythm of the rain.']),
  'The Aether Crown':ticket('wing',['La Soupape royale','The Royal Valve'],[
    ['Gabier','Rigger'],['Mécanicienne','Mechanic'],['Aéronaute','Aeronaut']],
    ['La pression se stabilise. Les amarres se détendent toutes à la fois, sans arracher une seule dalle.',
      'The pressure settles. Every mooring line slackens at once without lifting a single paving stone.']),
  'Meridian Clockwork':ticket('clock',['Le Pignon libre','The Freewheel'],[
    ['Automate','Automaton'],['Régleuse','Regulator'],['Tourneur','Turner']],
    ['Le pont rend le battement manquant. Les automates arrivent à l’heure et choisissent de rester ensemble.',
      'The bridge gives back the missing beat. The automatons arrive on time and choose to stay together.']),
  'Iron Tempest':ticket('wing',['La Girouette de fer','The Iron Vane'],[
    ['Radio','Signaller'],['Pilote','Pilot'],['Arrimeuse','Loadmaster']],
    ['À chaque appel, une balise répond. La dernière indique un cap que les manches à air confirment enfin.',
      'A beacon answers every call. The last sends a heading that the windsocks finally confirm.']),
  'Helios 56':ticket('coil',['La Ligne de la Lune','Moon Line'],[
    ['Vacancière','Tourist'],['Receveur','Conductor'],['Cosmonaute','Cosmonaut']],
    ['Au kiosque on composte trois billets de 1956. Cette fois, la rampe s’abaisse côté Lune.',
      'The kiosk stamps three tickets dated 1956. This time the ramp comes down on the lunar side.']),
  'Kemet: The Devoured Sun':ticket('skiff',['La Barque des plumes','Barge of Feathers'],[
    ['Scribe','Scribe'],['Peseuse','Weigher'],['Passeur','Ferryman']],
    ['Sur la chaussée, le scribe lit le nom à haute voix. Le contrepoids remonte, léger comme une plume.',
      'On the causeway the scribe reads the name aloud. The counterweight rises, light as a feather.']),
  'Imperium Aeternum':ticket('sedan',['Le Char des augures','Augurs’ Chariot'],[
    ['Licteur','Lictor'],['Augure','Augur'],['Témoin','Witness']],
    ['Les deux sceaux se rejoignent sur la cire du forum. Les témoins font inscrire les absents au registre.',
      'The two seals meet in the wax at the forum. The witnesses enter the absent names in the register.']),
  'Aegea: War of the Moirai':ticket('spindle',['Le Fil de trame','The Weft'],[
    ['Fileuse','Spinner'],['Teinturier','Dyer'],['Tisserande','Weaver']],
    ['Le dernier fuseau rentre au métier. On garde le nœud du fil retrouvé à la lisière du tissu.',
      'The last spindle returns to the loom. They leave the knot of the recovered thread at the edge of the cloth.']),
  'Nine Realms: Last Twilight':ticket('sled',['Le Traîneau du seuil','Threshold Sled'],[
    ['Éclaireur','Scout'],['Revenant','Revenant'],['Gardienne','Keeper']],
    ['Au quai, la gardienne compte trois paires de traces dans le givre. Le revenant a laissé les siennes.',
      'On the quay, the keeper counts three sets of tracks in the frost. The revenant left his own.']),
  'Tawantinsuyu: The Split Sun':ticket('spindle',['La Tresse des cimes','Summit Braid'],[
    ['Chasqui','Chasqui'],['Tresseuse','Braider'],['Lecteur','Reader']],
    ['Entre les terrasses, la corde retrouve ses deux nœuds. Au relais, le chasqui peut repartir sans répéter le message.',
      'Between terraces the cord regains its two knots. At the relay the chasqui can leave without repeating the message.']),
  'Yomi no Kage':ticket('sedan',['La Litière du décompte','Counting Palanquin'],[
    ['Calligraphe','Calligrapher'],['Allumeur','Lamplighter'],['Masque','Mask']],
    ['Sous la dernière lanterne, deux noms s’impriment sur les talismans. La Parade peut reprendre son compte.',
      'Under the last lantern two names appear on the talismans. The Parade resumes its count.']),
  'Mandate of Nine Heavens':ticket('wing',['Le Courrier des nuées','Cloud Courier'],[
    ['Messagère','Courier'],['Greffier','Clerk'],['Batelière','Boatwoman']],
    ['Le rouleau porte encore les traces de l’eau. La requête du fleuve arrive intacte au palais.',
      'The scroll still bears water marks. The river’s petition reaches the palace intact.']),
  'Mythos Primordia':ticket('spindle',['La Ligne blanche','The Blank Line'],[
    ['Conteuse','Storyteller'],['Auditeur','Listener'],['Enlumineur','Illuminator']],
    ['La conteuse prononce le premier nom. Dans la marge, trois empreintes tiennent lieu de signature.',
      'The storyteller speaks the first name. Three prints in the margin stand in for signatures.']),
  'The Crownless Sea':ticket('skiff',['Le Suffrage','The Ballot'],[
    ['Quartier-maître','Quartermaster'],['Scrutatrice','Teller'],['Mousse','Deckhand']],
    ['La criée ferme pour le vote. Le dernier équipage peut enfin faire compter sa voix.',
      'The auction closes for the vote. The last crew can finally make its voice count.']),
  'Aetherion: Seven Laws of Magic':ticket('coil',['Le Sceau mobile','The Moving Seal'],[
    ['Copiste','Copyist'],['Mage','Mage'],['Examinateur','Examiner']],
    ['Les deux visas accrochent le jour au passage. La copiste peut les lire sans rompre le sceau.',
      'Both visas catch the light as they pass. The copyist reads them without breaking the seal.']),
  'Infernum: Nine Pits':ticket('sled',['Le Dernier Sursis','Last Reprieve'],[
    ['Débitrice','Debtor'],['Huissier','Bailiff'],['Caissier','Cashier']],
    ['La chaîne a refroidi. Sur le papier intact, la débitrice trouve enfin la clause qui la libère.',
      'The chain has cooled. On the intact paper the debtor finally finds the clause that sets her free.']),
  'Ilyr Concordat':ticket('sedan',['Le Quorum','The Quorum'],[
    ['Déléguée','Delegate'],['Interprète','Interpreter'],['Rapporteur','Rapporteur']],
    ['Les pupitres se rallument. Quand les deux tribunes répondent, l’interprète peut enfin s’asseoir.',
      'The desks light up again. When both galleries answer, the interpreter can finally sit down.']),
  'The Drowned Testament':ticket('skiff',['La Cloche du reflux','Ebb Bell'],[
    ['Cartographe','Mapper'],['Sondeur','Sounder'],['Relieuse','Bookbinder']],
    ['La cloche sonne. L’encre ne bouge plus. Sur le bord de la carte on distingue même la jetée renflouée.',
      'The bell rings. The ink holds. Even the raised jetty is visible at the edge of the chart.']),
  'Valedor: The Shattered Crown':ticket('sled',['La Coulée des clans','The Clan Casting'],[
    ['Fondeur','Founder'],['Forgeronne','Smith'],['Apprenti','Apprentice']],
    ['Les deux moitiés du moule laissent un seul joint sur le pont. Dans la cour trois marteaux sonnent ensemble.',
      'The two halves of the mould leave a single seam on the bridge. In the yard three hammers ring together.']),
  'Aevum Fracture':ticket('clock',['La Ligne des quatre dates','Four Dates Line'],[
    ['Voyageuse','Traveller'],['Contrôleur','Inspector'],['Témoin','Witness']],
    ['Sur le quai, les témoins comparent leurs billets. Les dates diffèrent toujours, mais le train est là.',
      'The witnesses compare tickets on the platform. The dates still differ, but the train is here.'])
};

const crews={
  dream:['wing','Dormeur','Rêveuse','Veilleur','Sleeper','Dreamer','Watcher'],
  ruins:['sedan','Tailleur','Fouilleuse','Guide','Mason','Excavator','Guide'],
  orbital:['coil','Pilote','Vigie','Ingénieure','Pilot','Lookout','Engineer'],
  forest:['seed','Herboriste','Pisteuse','Forestier','Herbalist','Tracker','Forester'],
  noir:['sedan','Détective','Témoin','Journaliste','Detective','Witness','Reporter'],
  lab:['coil','Chimiste','Technicien','Médecin','Chemist','Technician','Doctor'],
  neon:['coil','Coursière','Artiste','Régisseur','Runner','Artist','Manager'],
  frost:['sled','Alpiniste','Sauveteur','Patineuse','Climber','Rescuer','Skater'],
  metro:['clock','Contrôleuse','Abonné','Aiguilleur','Inspector','Commuter','Signalman'],
  stage:['spindle','Costumière','Danseur','Machiniste','Costumer','Dancer','Stagehand'],
  arena:['sedan','Arbitre','Athlète','Soigneur','Referee','Athlete','Medic'],
  garden:['seed','Fleuriste','Jardinier','Greffeuse','Florist','Gardener','Grafter'],
  manor:['sedan','Majordome','Invitée','Intendant','Butler','Guest','Steward'],
  foundry:['clock','Fondeur','Apprentie','Soudeuse','Founder','Apprentice','Welder'],
  desert:['wing','Nomade','Éclaireur','Porteuse','Nomad','Scout','Porter'],
  volcanic:['sled','Géologue','Vigie','Forgeron','Geologist','Lookout','Smith'],
  citadel:['sedan','Sentinelle','Héraut','Écuyer','Sentry','Herald','Squire'],
  village:['spindle','Boulanger','Couturière','Marchand','Baker','Seamstress','Trader'],
  harbor:['skiff','Pêcheur','Matelot','Batelière','Fisher','Sailor','Boatwoman'],
  cavern:['clock','Mineuse','Géomètre','Lampiste','Miner','Surveyor','Lamplighter'],
  meadow:['seed','Bergère','Meunier','Fermière','Shepherd','Miller','Farmer'],
  highland:['wing','Guide','Bergère','Messager','Guide','Shepherd','Courier'],
  island:['skiff','Plaisancier','Plongeuse','Gabier','Sailor','Diver','Rigger'],
  shrine:['spindle','Pèlerine','Gardien','Calligraphe','Pilgrim','Keeper','Calligrapher']
};
export function transitStory(plan) {
  if(Object.hasOwn(lastRuns,plan.world))return lastRuns[plan.world];
  const [car,...names]=crews[plan.biome];
  const local=dispatchFor(plan.world);
  if(local)return ticket(car,local.line,local.riders,local.coda);
  const passengers=[0,1,2].map(i=>[names[i],names[i+3]]);
  const [a,b,c]=plan.buildings.map(shop=>shop.label);
  return ticket(car,plan.title,passengers,[
    'La première feuille de route porte les trois cachets du quartier. '+a[0]+', '+b[0]+' et '+c[0]+' partagent désormais la même ligne.',
    'Three stamps on the first waybill. '+a[1]+', '+b[1]+' and '+c[1]+' now share one line.']);
}
