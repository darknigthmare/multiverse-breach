// Fixed promenade IDs belong to the save. Only titles and field notes vary.
// Each entry can be read on its own, in any walking order.
const stop = (fr,en,noteFr,noteEn) => ({fr,en,noteFr,noteEn});
const walks = {
  'Nexus de Convergence': [
    stop('Balustrade des absents','Rail of the missing','Un nom manque au registre de Mirelle. Son empreinte reste sur le papier suivant.','A name is missing from Mirelle’s register. Its imprint remains on the next sheet.'),
    stop('Table des renvois','Cross-reference desk','Quelqu’un a relié deux lignes vides avec un fil de cuivre.','Someone has joined two blank lines with a copper thread.'),
    stop('Embarcadère de la Route X','Route X landing','À la dernière marche, le fil se tend au passage d’une barque invisible.','At the last step, the thread pulls tight as an unseen boat passes.')
  ],
  'Neon Requiem': [
    stop('Vigie du soleil loué','Rented sun lookout','Le compteur du jour tourne encore sous la bâche de nuit.','The daylight meter is still running under the night tarp.'),
    stop('Marché des minutes bleues','Blue minute market','Une vendeuse plie des coupons de soleil en petits oiseaux.','A vendor folds daylight coupons into little birds.'),
    stop('Dernier rail de Nadir-9','Last rail of Nadir-9','Sur la rame de nuit, chaque oiseau de papier éclaire une fenêtre.','On the night train, each paper bird lights up one window.')
  ],
  'The Aether Crown': [
    stop('Belvédère des purgeurs','Bleed valve lookout','Les mécaniciens guettent trois bouffées courtes au-dessus des nuages.','Mechanics watch for three short puffs above the clouds.'),
    stop('Bourse des soupapes','Valve exchange','Une soupape minuscule porte le poinçon du quartier bas.','A tiny valve bears the hallmark of the lower quarter.'),
    stop('Quai des paniers de cuivre','Copper basket pier','Dans la brume, trois coups sur la chaîne annoncent la remontée des paniers.','In the fog, three tugs on the chain signal the baskets coming up.')
  ],
  'Meridian Clockwork': [
    stop('Galerie du premier cran','First notch gallery','Un poids descend. À la fenêtre voisine, un enfant souffle sa première bougie.','A weight drops. In the next window a child blows out a first candle.'),
    stop('Cours des remonteurs','Winders’ court','Les apprentis offrent une seconde de silence aux cadrans retardataires.','The apprentices give the slow dials a second of silence.'),
    stop('Passage des heures jumelles','Twin hours passage','Deux horloges marquent la même heure. Sur la plus vieille, la poussière remonte.','Two clocks show the same hour. On the older one, dust rises.')
  ],
  'Iron Tempest': [
    stop('Tour des fréquences mortes','Dead air tower','Une voix grésille à la radio. Le registre date cet ordre de quarante ans.','A voice crackles on the radio. The log dates this order to forty years ago.'),
    stop('Parc des dérives','Tailfin yard','Le numéro du dirigeable appelé est peint sous une couche de suie.','The airship being called has its number painted under a layer of soot.'),
    stop('Anneau de la dernière amarre','Last mooring ring','Le câble du vieux dirigeable vibre chaque fois que la radio se tait.','The old airship’s cable hums whenever the radio falls silent.')
  ],
  'Helios 56': [
    stop('Terrasse des lunes de verre','Glass moons terrace','Une lune miniature s’allume dans la vitrine à chaque réservation.','A tiny moon lights up in the window with every booking.'),
    stop('Pavillon des congés de 1956','1956 holiday pavilion','Toutes les brochures promettent le même dimanche sur la Lune.','Every brochure promises the very same Sunday on the Moon.'),
    stop('Salle des départs lunaires','Lunar departure hall','La valise sur le tapis porte déjà une fine couche de poussière lunaire.','The suitcase on the belt already wears a fine coat of moon dust.')
  ],
  'Kemet: The Devoured Sun': [
    stop('Corniche des cartouches','Cartouche ledge','Des signes peints à l’encre pâle attendent le bord du soleil.','Signs painted in pale ink await the rim of the sun.'),
    stop('Cour des deux plumes','Court of two feathers','Sur la balance, la plume de gauche se penche vers un nom effacé.','On the scales, the left feather leans towards an erased name.'),
    stop('Débarcadère de la Barque solaire','Solar Barque landing','Une traînée d’or traverse les roseaux et rejoint les signes de la corniche.','A streak of gold cuts through the reeds and reaches the signs on the ledge.')
  ],
  'Imperium Aeternum': [
    stop('Tribune des quatre ombres','Tribune of four shadows','Le soleil baisse et chacune des quatre ombres suit son propre soir.','The sun sinks and each of the four shadows follows its own evening.'),
    stop('Forum des consuls absents','Forum of absent consuls','Quatre décrets donnent un nom différent à la même place.','Four decrees give different names to the same square.'),
    stop('Quai des bornes milliaires','Milestone quay','Une seule borne indique quatre distances pour rentrer chez soi.','A single milestone gives four distances for the journey home.')
  ],
  'Aegea: War of the Moirai': [
    stop('Loge de la navette rouge','Red shuttle box','Un fil rouge passe sous le bronze au moment où le mur pivote.','A red thread slides under the bronze as the wall turns.'),
    stop('Croisée des trois fuseaux','Three spindles crossing','Chaque battement du métier ouvre une autre issue du labyrinthe.','Each beat of the loom opens another way out of the labyrinth.'),
    stop('Marche du nœud défait','Untied knot step','Un nœud s’est défait. Pour la première fois, le fil dessine une boucle libre.','A knot has come undone. For the first time, the thread forms a loose loop.')
  ],
  'Nine Realms: Last Twilight': [
    stop('Surplomb du givre neuf','Fresh frost overlook','La glace conserve neuf teintes du même couchant.','The ice holds nine shades of the same sunset.'),
    stop('Place de la travée brisée','Broken span square','Au retour du crépuscule, la neige comble les empreintes des voyageurs.','When twilight returns, snow fills the travellers’ footprints.'),
    stop('Appui du dernier arc','Last arch footing','Sous l’arche, une trace de main reste tiède à travers le gel.','Beneath the arch, a handprint stays warm through the frost.')
  ],
  'Tawantinsuyu: The Split Sun': [
    stop('Hauteur des quatre relais','Four relay heights','Le premier relais projette une ombre vers chacun des quatre quartiers.','The first relay casts a shadow towards each of the four quarters.'),
    stop('Place des cordelettes','Cord square','Les messagers nouent ensemble les quatre brins qu’ils ont portés séparément.','Messengers knot together the four strands they carried separately.'),
    stop('Palier du Soleil Noir','Black Sun landing','Au ras de la falaise, les nœuds dessinent un chemin entre les ombres.','Along the cliff, the knots trace a path between the shadows.')
  ],
  'Yomi no Kage': [
    stop('Balcon des noms pâlis','Balcony of fading names','À contre-jour, des traces de pinceau apparaissent sur la première tablette.','Against the light, brush marks appear on the first tablet.'),
    stop('Carrefour de la Parade','Parade crossing','Quand la Parade s’arrête, cent ombres se tournent vers les archives.','When the Parade stops, a hundred shadows turn towards the archives.'),
    stop('Ponton des lanternes d’encre','Ink lantern pier','Une goutte tombe du papier blanc. Son reflet forme un nom entier.','A drop falls from the white paper. Its reflection spells out a whole name.')
  ],
  'Mandate of Nine Heavens': [
    stop('Balcon des sceaux de pluie','Rain seal balcony','Une averse imprime des sceaux ronds sur les requêtes ouvertes.','A shower stamps round seals on the open petitions.'),
    stop('Escalier des dix mille rouleaux','Ten thousand scrolls stair','Les scribes remontent les marches avec des brassées de rouleaux encore humides.','The scribes climb the steps with armfuls of damp scrolls.'),
    stop('Cale du fleuve pétitionnaire','Petitioning river slipway','La plus longue requête du bureau porte la signature du fleuve.','The longest petition in the bureau bears the river’s signature.')
  ],
  'Mythos Primordia': [
    stop('Balcon de la première voix','Balcony of the first voice','Une voyelle tenue assez longtemps dessine le dos d’une île.','A vowel held long enough draws the curve of an island.'),
    stop('Salle des rayons vacants','Hall of empty shelves','Les rayons sont vides. Les étiquettes décrivent pourtant des saisons entières.','The shelves are empty. Their labels still describe entire seasons.'),
    stop('Rive du dernier souffle','Last breath shore','L’île se dissipe. Une vague minuscule arrive quand même au rivage.','The island dissolves. A tiny wave still reaches the shore.')
  ],
  'The Crownless Sea': [
    stop('Vigie des mâts nus','Bare mast lookout','Sur chaque mât sans pavillon pend une corde à un seul nœud.','A rope with a single knot hangs from each flagless mast.'),
    stop('Place du vote à voix haute','Open ballot square','Le plus jeune mousse a le même temps de parole que le capitaine.','The youngest deckhand gets as much time to speak as the captain.'),
    stop('Quai des voix portées','Quay of carrying voices','La dernière voix arrive de la mer. Quelqu’un votait depuis une chaloupe.','The last voice comes from the sea. Someone was voting from a dinghy.')
  ],
  'Aetherion: Seven Laws of Magic': [
    stop('Mezzanine des marges','Marginalia mezzanine','Dans la marge du traité, une petite flamme remonte les lignes.','A little flame climbs the lines in the margin of the treatise.'),
    stop('Salle des sept visas','Seven permits hall','Les sept visas sont en règle. Un huitième tampon essaie de se cacher.','All seven permits are in order. An eighth stamp is trying to hide.'),
    stop('Escalier des pages volantes','Flying pages stair','Un sort sans licence plie sa page en aile et prend le large.','An unlicensed spell folds its page into a wing and takes flight.')
  ],
  'Infernum: Nine Pits': [
    stop('Loge des balances noires','Black scales gallery','Un poids de basalte porte le nom d’un regret racheté deux fois.','A basalt weight bears the name of a regret bought back twice.'),
    stop('Marché des petites lignes','Fine print market','Les petites lignes du contrat se déplacent vers la main qui signe.','The fine print creeps towards the hand signing the contract.'),
    stop('Déversoir des quittances','Receipt spillway','La quittance se consume. Dans la cendre, le montant reste lisible.','The receipt burns away. The amount is still legible in the ash.')
  ],
  'Ilyr Concordat': [
    stop('Gradin des voix Nym','Nym voices gallery','Le verre sous les sièges vibre à la note la plus basse du chœur.','The glass beneath the seats vibrates at the choir’s lowest note.'),
    stop('Hémicycle des silences','Hall of silences','Sur la partition de l’assemblée, la pause occupe une page entière.','On the assembly’s score, the rest takes up an entire page.'),
    stop('Amarre des colonies','Colonial mooring','La réponse de la colonie arrive dans la vitre avant de passer dans les haut-parleurs.','The colony’s reply reaches the glass before it comes through the speakers.')
  ],
  'The Drowned Testament': [
    stop('Vigie des caps mouvants','Shifting headlands lookout','Après le passage du faisceau, le cap a gagné un clocher.','After the beam sweeps past, the headland has gained a steeple.'),
    stop('Cour des cartes mouillées','Court of wet charts','Les cartes de Greywake sèchent à l’intérieur des terres. Le bord des feuilles reste salé.','The charts of Greywake dry inland. The edges of the sheets stay salty.'),
    stop('Ponton de basse mer','Low tide pier','Sous les planches, une cloche répond au phare à chaque tour.','Below the boards, a bell answers the lighthouse with every turn.')
  ],
  'Valedor: The Shattered Crown': [
    stop('Guet des sept ateliers','Seven workshops watch','Les sept cheminées de la Cité Libre crachent chacune une couleur de fumée.','Each of the Free City’s seven chimneys sends up a different colour of smoke.'),
    stop('Parvis des marteaux levés','Raised hammers court','Au premier coup de cloche, les marteaux restent suspendus au-dessus des enclumes.','At the first chime, the hammers hang above the anvils.'),
    stop('Quai des outils rendus','Quay of returned tools','Les marins ont rapporté une enclume. Sa fêlure chante comme la cloche.','The sailors have brought back an anvil. Its crack sings like the bell.')
  ],
  'Aevum Fracture': [
    stop('Horloge du minuit d’hier','Yesterday’s midnight clock','Le guichet a fermé hier. Le dernier voyageur attend toujours sa monnaie.','The ticket office closed yesterday. The last passenger is still waiting for change.'),
    stop('Hall des quatre dates','Hall of four dates','Les quatre gares annoncent minuit. Il faut une date pour choisir le bon train.','All four stations announce midnight. It takes a date to choose the right train.'),
    stop('Terminus du lendemain','Tomorrow’s terminus','Le poinçon de demain épouse exactement le trou du billet d’hier.','Tomorrow’s punch fits the hole in yesterday’s ticket exactly.')
  ],
  'Méridien Creux': [
    stop('Loge des échéances','Due date gallery','Le reçu jaunit entre tes doigts avant même que l’encre sèche.','The receipt yellows between your fingers before the ink dries.'),
    stop('Criée des secondes saisies','Seized seconds auction','À la criée, une minute entière se vend par petits lots de trois secondes.','At auction, a whole minute sells in lots of three seconds.'),
    stop('Guichet des heures rendues','Returned hours counter','La Chronobanque rend la monnaie. Un des jetons bat encore.','The time bank gives change. One of the tokens is still ticking.')
  ],
  'Thalassa Mnémique': [
    stop('Vigie des noms de sel','Salt names lookout','Sur la carte incrustée de sel, une île porte le nom du dernier visiteur.','On the salt-encrusted chart, an island bears the last visitor’s name.'),
    stop('Parvis des sondes muettes','Silent probes square','Une sonde remonte avec une coquille gravée du nom précédent.','A probe returns with a shell engraved with the previous name.'),
    stop('Cale de la marée des noms','Tide of names slipway','Au premier ressac, les lettres se détachent et nagent vers la passe.','With the first backwash, the letters break free and swim towards the channel.')
  ],
  'Viridienne Ultime': [
    stop('Verrière des petites éclipses','Little eclipses glasshouse','L’ombre d’une graine-planète fait se replier une seule feuille.','The shadow of a planet seed makes a single leaf fold up.'),
    stop('Jardin des orbites basses','Low orbit garden','La plus jeune pousse a déjà un satellite de pollen.','The youngest shoot already has a satellite of pollen.'),
    stop('Souche des semis errants','Wandering seedlings stump','Un sillon de mousse garde la trace d’une orbite qui a changé de centre.','A furrow in the moss marks an orbit whose centre has shifted.')
  ]
};

export function originalWalk(universe) {
  return Object.hasOwn(walks,universe) ? walks[universe] : null;
}
