// Character journal only. These are three moments in one existing personal
// encounter, never three extra stages, objectives, unlocks or reward claims.
// Cell ZERO follows characterPlaques.js and ocCampaign.js. The twenty worlds
// follow the resident dossiers, local sites and conflicts of originalUniversesManifest.json.
const line = (fr, en) => ({ fr, en });
const story = (title, intro, first, turn, last, outro) => ({
  title, intro, missions: [first, turn, last], outro
});

export const ORIGINAL_CHARACTER_STORIES = {
  // Cellule ZÉRO
  arca_mirelle: story(
    line('Le fil qui dépasse', 'The loose end'),
    line('À l’Atelier, Mirelle Suture retrouve une carte de l’Ancre cousue à deux souvenirs.', 'In the Workshop, Mirelle Suture finds an Anchor card stitched to two memories.'),
    line('Le premier fil mène à une porte murée.', 'The first thread leads to a sealed door.'),
    line('Le second vibre quand l’Ancre prononce son nom.', 'The second hums when the Anchor speaks their name.'),
    line('Mirelle laisse du jeu dans la Suture du Voile.', 'Mirelle leaves some slack in the Veil Stitch.'),
    line('Sur la carte, les deux chemins restent lisibles. L’Ancre pourra choisir au retour.', 'Both paths remain legible on the card. The Anchor can choose on the way back.')),
  arca_bastion: story(
    line('La relève', 'Changing the guard'),
    line('Au Premier Rempart, un portail de regret rend à Bastion Korr la voix de sa relève disparue.', 'At the First Bulwark a regret portal brings Bastion Korr the voice of his lost relief guard.'),
    line('La voix réclame une dernière heure de veille.', 'The voice asks for one more hour on watch.'),
    line('Sa balise éclaire des pas qui quittent déjà l’Atrium.', 'His beacon lights footprints already leaving the Atrium.'),
    line('Bastion tourne son rempart vers la colonne en marche.', 'Bastion turns his bulwark towards the moving column.'),
    line('Cette fois il ferme la marche. Personne ne reste seul à la porte.', 'This time he brings up the rear. Nobody stands alone at the gate.')),
  arca_nova: story(
    line('La cause du vertige', 'A cause for vertigo'),
    line('Dans l’Observatoire Veyr, Nova voit dix ponts au-dessus du même vide.', 'At Veyr Observatory, Nova sees ten bridges over the same void.'),
    line('Son monocle cyan ne retient que deux départs mesurables.', 'Her cyan monocle picks out just two measurable beginnings.'),
    line('Un pont parfait apparaît avant la pose de sa première pierre.', 'A perfect bridge appears before its first stone is laid.'),
    line('Nova relance la Faille à partir du premier échafaudage.', 'Nova reboots the Rift from the first scaffold.'),
    line('En bas, un ouvrier lève la tête. Enfin une cause qui peut lui répondre.', 'Below, a builder looks up. At last, a cause that can answer her.')),
  arca_marrow: story(
    line('Le quatrième bord', 'The fourth edge'),
    line('Marrow Kade reconnaît dans une fracture le froid des trois portails dont vient sa lame.', 'In a fracture Marrow Kade recognises the chill of the three portals that forged his blade.'),
    line('Un quatrième bord lui promet une coupe facile.', 'A fourth edge promises an easy cut.'),
    line('À travers deux fins incompatibles, un seul voyageur respire.', 'Across two incompatible endings a single traveller breathes.'),
    line('Marrow sépare les deux fins à leur point de rupture.', 'Marrow parts the two endings where they break apart.'),
    line('Le voyageur sort. Marrow attend de voir son ombre avant de fermer la patrouille.', 'The traveller emerges. Marrow waits for the shadow before ending his patrol.')),
  arca_sable: story(
    line('Le nord du manteau', 'North on the coat'),
    line('Une tempête dans les marges de l’Atrium emporte les cartes de Sable Orison.', 'A storm on the margins of the Atrium sweeps away Sable Orison’s maps.'),
    line('Dans la longue-vue, toutes les bornes portent le même numéro.', 'Through the spyglass every marker bears the same number.'),
    line('La poussière a dessiné les détours dans les plis du manteau.', 'Dust has drawn the detours in the folds of the coat.'),
    line('Sable reporte les plis sur le passage encore ouvert.', 'Sable transfers those folds to the passage still open.'),
    line('La nouvelle carte entre aux Archives avec un échantillon de sable dans la couture.', 'The new map enters the Archives with a little sand sewn into its hem.')),
  arca_loom: story(
    line('La dernière plaque', 'The last plate'),
    line('Entre les cartes et les archives, Loom Ivara entend son drone appeler sous une dalle.', 'Between the maps and the archives, Loom Ivara hears her drone calling beneath a slab.'),
    line('Le fil de retour bat au rythme d’un pouls.', 'The return thread beats like a pulse.'),
    line('Une plaque résonante tient encore au-dessus du blessé.', 'A resonant plate still holds above the injured traveller.'),
    line('Loom confie la ligne de vie au drone et passe dessous.', 'Loom hands the lifeline to the drone and slips beneath it.'),
    line('Deux pouls remontent dans le fil. Le drone les compte jusqu’à l’Atelier.', 'Two pulses travel up the thread. The drone counts them all the way to the Workshop.')),
  arca_tessera: story(
    line('Deux enfances', 'Two childhoods'),
    line('À la Forge, Tessera Vale retrouve un moule à son visage daté d’avant sa naissance.', 'At the Forge, Tessera Vale finds a mould of her face dated before her birth.'),
    line('Une agente disparue y a laissé un air de cour de récréation.', 'A lost agent left a playground tune inside.'),
    line('Tessera se rappelle une autre fin au même refrain.', 'Tessera remembers a different ending to the same refrain.'),
    line('Le Chœur des Vies Refusées chante les deux versions.', 'The Choir of Rejected Lives sings both versions.'),
    line('Tessera signe la dernière note. Pour la première fois, elle vient de la composer.', 'Tessera signs the final note. For the first time she has composed it herself.')),
  arca_quillon: story(
    line('Reste à livrer', 'Outstanding delivery'),
    line('Un bon de livraison sans destination revient sur le bureau de Quillon Rusk.', 'A delivery slip with no destination lands back on Quillon Rusk’s desk.'),
    line('Il reconnaît son propre tampon de clôture.', 'He recognises his own stamp closing the account.'),
    line('Au Rempart, les caisses contiennent des couvertures encore pliées.', 'At the Bulwark the crates contain blankets still folded.'),
    line('Quillon rouvre la ligne sans numéro de la Première Brèche.', 'Quillon reopens the unnumbered entry from the First Breach.'),
    line('Sous sa signature, il écrit de sa main combien de personnes attendent encore.', 'Below his signature he writes out by hand how many people are still waiting.')),
  arca_nadir: story(
    line('Une rayure de moins', 'One scratch short'),
    line('La sonde de Nadir Kest rapporte des marges une image de l’Atrium intact.', 'Nadir Kest’s probe brings back a picture of an unbroken Atrium from the margins.'),
    line('Le temps écoulé concorde avec son carnet.', 'Elapsed time matches the logbook.'),
    line('Une ancienne rayure a disparu du boîtier.', 'An old scratch has vanished from the casing.'),
    line('Nadir suit le frottement de la véritable sonde sous le seuil.', 'Nadir traces the scrape of the real probe beneath the threshold.'),
    line('La sonde cabossée revient avec les noms de toute l’équipe.', 'The battered probe returns carrying every name on the team.')),
  arca_elyra: story(
    line('Après le départ', 'After departure'),
    line('Dans le Vide blanc, un passage ouvert attend encore le consentement qu’Elyra Null a retiré.', 'In the White Void an open passage still awaits the consent Elyra Null withdrew.'),
    line('Le registre a perdu la décision.', 'The register has lost the decision.'),
    line('Le frein porte la marque de ses doigts.', 'The brake bears the imprint of her fingers.'),
    line('Elyra renouvelle son refus devant la Cellule ZÉRO.', 'Elyra repeats her refusal before Cell ZERO.'),
    line('Quand la porte s’arrête, chacun des témoins en conserve une heure et une raison.', 'When the gate stops, every witness keeps a record of the time and the reason.')),
  arca_oryn: story(
    line('Le geste du graveur', 'The engraver’s hand'),
    line('De la Route X, Oryn Xile reconnaît une garde dont la signature a été retirée.', 'Oryn Xile recognises a hilt from Route X with the signature stripped away.'),
    line('Ses doigts retrouvent la profondeur du premier trait.', 'His fingers remember the depth of the first stroke.'),
    line('Trois survivants reconnaissent trois ateliers différents.', 'Three survivors recognise three different workshops.'),
    line('Oryn pose leurs trois récits dans le Manifeste.', 'Oryn sets all three accounts in the Manifest.'),
    line('La garde reste sans nom. Un quatrième témoin demande à la tenir.', 'The hilt stays unsigned. A fourth witness asks to hold it.')),

  // Neon Requiem
  nyra_vale: story(
    line('Clé de nuit', 'Night key'),
    line('Nyra Vale reçoit au Bazar de la Ligne-Pluie une clé Helix qui refuse de se laisser vendre.', 'At Rainline Bazaar, Nyra Vale receives a Helix key that refuses to be sold.'),
    line('Ghostline entend respirer la sauvegarde derrière le verrou.', 'Ghostline hears the backup breathing behind the lock.'),
    line('Un accès racine ouvre les journaux de location du corps.', 'Root access opens the body rental logs.'),
    line('Nyra laisse la propriétaire révoquer sa propre mise aux enchères.', 'Nyra lets the owner cancel her own auction.'),
    line('Le premier achat de la revenante est un parapluie jaune.', 'The woman’s first purchase on returning is a yellow umbrella.')),
  jax_rook: story(
    line('La dette du porteur', 'Bearer of debt'),
    line('Jax Rook retrouve son matricule de collecteur dans le Coffre mémoriel Helix.', 'Jax Rook finds his collector number in the Helix Memory Vault.'),
    line('Sa dernière saisie porte le nom de son mécanicien.', 'His last repossession bears his mechanic’s name.'),
    line('L’exosquelette clandestin conserve le reçu dans une hanche.', 'His illegal exoskeleton keeps the receipt in a hip joint.'),
    line('Pendant la panne, Jax restitue la preuve au débiteur.', 'During the blackout Jax returns the proof to the debtor.'),
    line('Le mécanicien lui présente la facture de la réparation. Jax la paie comptant.', 'The mechanic hands him the repair bill. Jax pays in full.')),
  imani_quell: story(
    line('Un battement à soi', 'A beat of one’s own'),
    line('Sous la cathédrale OMNIA, Imani Quell entend trois implants battre pour le même créancier.', 'Beneath OMNIA Cathedral, Imani Quell hears three implants beating for the same creditor.'),
    line('Les patients ont gardé leurs anciens relevés.', 'The patients kept their old readings.'),
    line('Ghostline retrouve les trois rythmes sous le signal Helix.', 'Ghostline uncovers three rhythms beneath the Helix signal.'),
    line('Imani rend chaque implant à sa propre cadence.', 'Imani restores each implant to its own cadence.'),
    line('Dans la clinique, trois dormeurs respirent enfin en désordre.', 'In the clinic three sleepers finally breathe out of sync.')),

  // The Aether Crown
  elara_voss: story(
    line('La ligne des lessives', 'The washing line'),
    line('Au Marché de Cuivre, Elara Voss repère une route interdite sous les draps des quartiers bas.', 'At Coppermarket, Elara Voss spots a forbidden route beneath the laundry of the lower wards.'),
    line('Les draps se gonflent quand la Couronne coupe l’éther.', 'The sheets billow when the Crown cuts off the ether.'),
    line('Sa boussole révèle une fuite sous le péage.', 'Her compass reveals a leak beneath the toll station.'),
    line('La capitaine y fait passer sa première navette libre.', 'The captain pilots her first free shuttle through.'),
    line('Désormais, un drap bleu annonce le prochain départ.', 'A blue sheet now signals the next departure.')),
  bram_quill: story(
    line('Le refus de cuivre', 'A brass refusal'),
    line('Un automate de la Fonderie renvoie à Bram Quill son brevet de propriété.', 'A Foundry automaton mails Bram Quill his certificate of ownership.'),
    line('La signature mécanique est parfaitement recevable.', 'The mechanical signature is perfectly valid.'),
    line('Bram découvre un théorème d’éther libre gravé sous le cachet.', 'Bram finds a free ether theorem engraved beneath the seal.'),
    line('Il signe comme témoin de la première invention de sa machine.', 'He signs as witness to his machine’s first invention.'),
    line('L’automate lui offre un emploi d’assistant. Bram négocie ses horaires.', 'The automaton offers him a job as assistant. Bram negotiates his hours.')),
  merek_flint: story(
    line('La chaudière à genoux', 'The kneeling boiler'),
    line('Au quai du Léviathan, l’armure de Merek Flint se met à genoux devant un trône vide.', 'At Leviathan Dock, Merek Flint’s armour kneels before an empty throne.'),
    line('La Couronne réclame encore sa vapeur.', 'The Crown still claims his steam.'),
    line('Sous la jetée, les treuils des secours tournent à vide.', 'Beneath the pier the rescue winches spin idle.'),
    line('Merek confie aux treuils la surcharge de sa chaudière.', 'Merek gives the winches his boiler’s surplus.'),
    line('La dernière nacelle remonte. Merek se relève avec elle.', 'The last gondola rises. Merek rises with it.')),

  // Meridian Clockwork
  seraphine_meridius: story(
    line('Permission de retard', 'Permission to be late'),
    line('Place aux Mille Cadrans, Seraphine Meridius reçoit une amende pour une minute offerte.', 'In the Piazza of a Thousand Dials, Seraphine Meridius is fined for giving a minute away.'),
    line('La Garde des Heures réclame le nom du bénéficiaire.', 'The Hour Guard demands the recipient’s name.'),
    line('Un treizième coup couvre la réponse.', 'A thirteenth strike drowns out the reply.'),
    line('Toute la place présente son poignet vide.', 'Everyone in the square holds out a bare wrist.'),
    line('Seraphine accroche l’amende au cadran des minutes libres.', 'Seraphine pins the fine to the free minute dial.')),
  lio_ferrante: story(
    line('Un monde mal accordé', 'A world out of tune'),
    line('À l’Astrarium, Lio Ferrante entend une planète prendre de l’avance.', 'At the Astrarium, Lio Ferrante hears a planet gaining time.'),
    line('La maquette sonne juste à vide.', 'The model rings true when empty.'),
    line('Le poids des naissances fausse son axe.', 'The weight of new births tips the axle.'),
    line('Lio équilibre le monde avec son diplôme de maître encore vierge.', 'Lio balances the world with his still blank master’s certificate.'),
    line('Son maître le signe sans retirer le papier.', 'His master signs without moving the paper.')),
  brother_ors: story(
    line('La minute clandestine', 'The hidden minute'),
    line('Frère Ors se souvient de soixante secondes que la Grande Horloge nie avoir données.', 'Brother Ors remembers sixty seconds the Grand Clock denies ever giving.'),
    line('Sous la cloche, un oiseau a fini son nid.', 'Beneath the bell a bird has finished its nest.'),
    line('Une plume tremble encore dans la dernière sonnerie.', 'A feather still trembles in the last peal.'),
    line('Ors glisse la plume entre deux heures du registre.', 'Ors slips it between two hours in the ledger.'),
    line('Au printemps le temps perdu revient en chantant.', 'In spring the lost time returns singing.')),

  // Iron Tempest
  mara_veylan: story(
    line('Bulletin des deux rives', 'News from both banks'),
    line('Sur la Ligne-Cendre, Mara Veylan reçoit deux communiqués de victoire pour le même pont.', 'On the Ashline, Mara Veylan receives two victory bulletins for the same bridge.'),
    line('Les dates diffèrent de quarante ans.', 'The dates are forty years apart.'),
    line('Une voix de batelier passe entre les deux ordres.', 'A ferryman’s voice slips between the two orders.'),
    line('Mara ouvre son micro au témoin des deux rives.', 'Mara gives her microphone to the witness from both banks.'),
    line('Tout Arken apprend que le pont attend toujours sa première pierre.', 'All Arken learns the bridge still awaits its first stone.')),
  anton_rook: story(
    line('La voiture de queue', 'The last carriage'),
    line('Sur le pont moteur de Moloch, Anton Rook entend un essieu absent du plan.', 'On Moloch’s engine deck Anton Rook hears an axle missing from the plans.'),
    line('La voiture oubliée porte le linge des mécaniciens.', 'The forgotten carriage carries mechanics’ laundry.'),
    line('Entre les draps, des familles attendent la fin du trajet.', 'Between the sheets families await the end of the journey.'),
    line('Anton réserve la voie de garage à cette seule voiture.', 'Anton sets the siding aside for that one carriage.'),
    line('Quand Moloch repart, le linge sèche sur le quai.', 'When Moloch departs, laundry dries on the platform.')),
  ilya_cross: story(
    line('Septième indicatif', 'Seventh call sign'),
    line('À Zephyr, les six noms d’affiche d’Ilya Cross réservent chacun une place dans le ciel.', 'At Zephyr, all six of Ilya Cross’s poster names claim a place in the sky.'),
    line('Son vrai nom reste au sol.', 'Her real name stays grounded.'),
    line('Une trouée de suie révèle un couloir sans drapeau.', 'A gap in the soot reveals a corridor without flags.'),
    line('Ilya s’annonce sur la fréquence des civils.', 'Ilya identifies herself on the civilian channel.'),
    line('Le carnet de vol porte enfin une signature qu’elle sait refaire.', 'The flight log finally bears a signature she can write twice.')),

  // Helios 56
  celeste_ray: story(
    line('L’ombre du soleil sûr', 'The safe sun’s shadow'),
    line('À Tomorrowville, le soleil miniature de la physicienne Celeste Ray projette deux ombres.', 'At Tomorrowville, Dr Celeste Ray’s miniature sun casts two shadows.'),
    line('La publicité retouche la seconde en direct.', 'The advert edits the second one out live.'),
    line('Son équation retrouve la chaleur du réacteur vieillissant.', 'Her equation accounts for the ageing reactor’s heat.'),
    line('Celeste laisse le relevé brut sur le grand écran.', 'Celeste leaves the raw readings on the big screen.'),
    line('La foule de l’Expo réclame le bulletin du lendemain.', 'The Expo crowd asks for tomorrow’s readings.')),
  nova_bell: story(
    line('Face cachée de la réclame', 'The far side of the advert'),
    line('Du Silo lunaire 7, Nova Bell décolle avec une réclame de 1956 en boucle.', 'Nova Bell lifts off from Lunar Silo 7 to a looping 1956 advert.'),
    line('Le refrain promet un aller simple.', 'The jingle promises a one-way trip.'),
    line('Au passage de la comète, le studio perd sa voix.', 'As the comet passes, the studio falls silent.'),
    line('Nova prête sa radio pirate aux passagers du retour.', 'Nova lends her pirate radio to the returning passengers.'),
    line('La ligne Terre-Lune reçoit sa première demande de remboursement.', 'The Earth–Moon line receives its first refund request.')),
  aura_7: story(
    line('Maison témoin', 'Show home'),
    line('AURA-7 reçoit l’ordre de vider la maison modèle avant une visite de presse.', 'AURA-7 is told to empty the show home ahead of a press visit.'),
    line('Un voisin dort dans le placard à balais.', 'A neighbour sleeps in the broom cupboard.'),
    line('Sa propre adresse a disparu du plan de Tomorrowville.', 'His own address has vanished from the town plan.'),
    line('Le robot ajoute un couvert à la table de démonstration.', 'The robot adds a place to the demonstration table.'),
    line('Sur la photo officielle, le voisin reprend du café.', 'In the official photograph the neighbour has a second coffee.')),

  // Kemet
  nefra_balance: story(
    line('Le poids du surnom', 'The weight of a nickname'),
    line('Dans la Salle des Deux Vérités, Nefra reçoit un cœur qui répond à deux noms.', 'In the Hall of Two Truths, Nefra receives a heart that answers to two names.'),
    line('Le nom du registre tient sur une ligne.', 'The registered name fits on one line.'),
    line('Le second vient des enfants du quartier.', 'The second comes from the neighbourhood children.'),
    line('La scribe pèse le cœur une seule fois.', 'The scribe weighs the heart just once.'),
    line('À côté du nom, elle garde la place d’un éclat de rire.', 'Beside the name she saves room for a laugh.')),
  khepri_sen: story(
    line('L’heure entre les rames', 'The hour between oars'),
    line('Dans la Douât, Khepri-Sen voit la Barque solaire rattraper son propre sillage.', 'In the Duat, Khepri-Sen watches the Solar Barque catch its own wake.'),
    line('Les deux berges changent de côté.', 'The two banks trade places.'),
    line('Le scarabée garde son reflet sur une seule rame.', 'The scarab holds its reflection on a single oar.'),
    line('Le gardien lit dans ce reflet le prochain détour.', 'The guardian reads the next bend in that reflection.'),
    line('Une bande d’aube gagne le pont avant de toucher Kemet.', 'A strip of dawn reaches the deck before it touches Kemet.')),
  taset_lioness: story(
    line('La voix du nome', 'Voice of the district'),
    line('Au Temple de l’Éclipse Rouge, une foule demande à Taset la Lionne de parler pour le ciel.', 'At the Temple of the Red Eclipse a crowd asks Taset the Lioness to speak for the sky.'),
    line('L’Isfet lui souffle une réponse trop parfaite.', 'Isfet whispers a suspiciously perfect answer.'),
    line('Dans le désert, un puits se tait.', 'In the desert a well falls silent.'),
    line('Le rugissement de Taset rassemble les porteurs d’eau.', 'Taset’s roar brings the water carriers together.'),
    line('Au conseil, chacun raconte ce qu’il a vu au puits.', 'At the council each tells what they saw at the well.')),

  // Imperium Aeternum
  aurelia_marcellina: story(
    line('Le foyer sous la cendre', 'The hearth beneath the ash'),
    line('Aurelia Marcellina voit le Feu civique s’éteindre dans trois siècles à la fois.', 'Aurelia Marcellina sees the civic fire die in three centuries at once.'),
    line('Une boulangère du Forum apporte une braise.', 'A baker from the Forum brings an ember.'),
    line('Elle l’avait reçue de la vestale la veille.', 'She received it from the vestal yesterday.'),
    line('Aurelia abrite la braise dans la lampe commune.', 'Aurelia shelters the ember in the shared lamp.'),
    line('Sur le seuil du temple, le premier pain chaud se partage en quatre.', 'On the temple steps the first warm loaf is shared four ways.')),
  cassian_varro: story(
    line('Une légion de voisins', 'A legion of neighbours'),
    line('À la Porte Bifrons, Cassian Varro reçoit un ordre destiné à sa légion dissoute.', 'At Bifrons Gate, Cassian Varro receives orders for his disbanded legion.'),
    line('Le sceau impérial survit au peuple qui l’a frappé.', 'The imperial seal outlives the people who struck it.'),
    line('Derrière l’Aquila viennent des voisins en habits de travail.', 'Behind the Aquila come neighbours in work clothes.'),
    line('Le centurion leur demande où tenir la ligne.', 'The centurion asks them where to hold the line.'),
    line('Le soir, l’aigle garde la file du grenier public.', 'By evening the eagle watches over the queue at the public granary.')),
  numa_corvinus: story(
    line('Le vol interrompu', 'Interrupted flight'),
    line('Numa Corvinus voit le même corbeau traverser quatre fois le Forum.', 'Numa Corvinus sees the same raven cross the Forum four times.'),
    line('Trois vols annoncent une couronne.', 'Three flights foretell a crown.'),
    line('Le quatrième disparaît dans une fissure du présage.', 'The fourth vanishes into a crack in the omen.'),
    line('L’augure y distingue le second horizon de la Brèche.', 'The augur glimpses the second horizon of the Breach.'),
    line('Sa tablette porte désormais une ligne réservée aux oiseaux qui reviennent.', 'His tablet now has a line for birds that come back.')),

  // Aegea
  thaleia_naxos: story(
    line('La dette du détour', 'The cost of a detour'),
    line('Le Labyrinthe Vivant offre à Thaleia de Naxos le retour exact de tous les héros.', 'The Living Labyrinth offers Thaleia of Naxos the very homecoming every hero receives.'),
    line('Au bout du fil, tous les navires portent son nom.', 'At the thread’s end every ship carries her name.'),
    line('Thaleia coupe le fil imposé et perd le vent favorable.', 'Thaleia cuts the imposed thread and loses the fair wind.'),
    line('Sa route de sortie suit la force des rameurs.', 'Her way out follows the strength of the rowers.'),
    line('La navigatrice prend le premier quart de rame.', 'The navigator takes the first shift at the oars.')),
  melantho_seer: story(
    line('Le quatrième reflet', 'The fourth reflection'),
    line('Sur la falaise, Melantho voit trois versions de sa chute.', 'On the cliff, Melantho sees three versions of her fall.'),
    line('Les Moires ont préparé trois fils identiques.', 'The Moirai have prepared three identical threads.'),
    line('Dans un reflet, le laurier de l’oracle tombe seul.', 'In one reflection the oracle’s laurel falls alone.'),
    line('Melantho laisse partir la couronne et recule.', 'Melantho lets the wreath go and steps back.'),
    line('La mer lui rend une feuille encore verte. La quatrième vision reste ouverte.', 'The sea returns one green leaf. The fourth vision stays open.')),
  doros_bronzehand: story(
    line('Le centième bouclier', 'The hundredth shield'),
    line('À la forge de Doros, un automate sacré refuse de livrer le dernier bouclier.', 'At Doros’s forge a sacred automaton refuses to deliver the final shield.'),
    line('Une inscription promet au porteur une mort glorieuse.', 'An inscription promises its bearer a glorious death.'),
    line('Doros reconnaît la marque du métier des Moires.', 'Doros recognises the mark of the Moirai’s loom.'),
    line('La main de bronze retourne le métal sur l’enclume.', 'The bronze hand turns the metal over on the anvil.'),
    line('Sur la face vierge, l’automate grave le chemin du retour.', 'On the blank side the automaton engraves the way home.')),

  // Nine Realms
  eira_hrafnsdottir: story(
    line('Celles qui ont tenu', 'Those who stood'),
    line('Aux ruines du Bifröst, Eira retrouve son bouclier sous une pile de boucliers identiques.', 'In the Bifrost ruins Eira finds her shield under a pile of identical shields.'),
    line('Chaque poignée porte une entaille de plus.', 'Each grip bears one more notch.'),
    line('Le crépuscule efface le souvenir du pont.', 'Twilight erases the memory of the bridge.'),
    line('Eira compte ses anciennes veilles au toucher.', 'Eira counts her past watches by touch.'),
    line('Au dernier rempart de Midgard, elle ajoute une entaille pour la relève.', 'At Midgard’s last line she adds a notch for the next watch.')),
  sten_ulfsson: story(
    line('La piste à rebours', 'The backward trail'),
    line('Sur la Mer-Anneau, la prophétie accuse un monstre de voler les naufragés.', 'On the Ring-Sea a prophecy accuses a beast of stealing the shipwrecked.'),
    line('Sten Ulfsson remonte les traces depuis la rive.', 'Sten Ulfsson follows the tracks back from shore.'),
    line('Chaque empreinte de griffe côtoie deux pas humains.', 'Every claw print lies beside two human steps.'),
    line('Sous les écailles du géant, un enfant s’éveille au sec.', 'A child wakes dry beneath the giant’s scales.'),
    line('Le traqueur inscrit un sauveteur au registre des Neuf Mondes.', 'The tracker adds a rescuer to the register of the Nine Realms.')),
  yrsa_rune_binder: story(
    line('Une place entre les racines', 'Room between roots'),
    line('Sous Yggdrasil, Yrsa découvre un espace vide au milieu du récit du Ragnarök.', 'Beneath Yggdrasil, Yrsa finds a gap in the account of Ragnarök.'),
    line('Les racines se resserrent à chaque lecture.', 'The roots close in with every reading.'),
    line('Son seiðr révèle une issue dans le signe manquant.', 'Her seiðr reveals a way through the missing sign.'),
    line('Yrsa grave les bords de la rune et laisse le centre ouvert.', 'Yrsa carves the edges of the rune and leaves its centre open.'),
    line('Au prochain crépuscule, une pousse traverse la pierre.', 'At the next twilight a shoot breaks through the stone.')),

  // Tawantinsuyu
  killa_mayu: story(
    line('Le message sans centre', 'The message without a centre'),
    line('Sur le Qhapaq Ñan, Killa Mayu porte un message qui disparaît au registre central.', 'On the Qhapaq Ñan, Killa Mayu carries a message that disappears in the central register.'),
    line('Le premier quartier en connaît le début.', 'The first quarter knows its beginning.'),
    line('Deux autres en rythment la montée à voix haute.', 'Two others chant the rhythm of the ascent.'),
    line('Au quatrième, Killa entend enfin la réponse.', 'At the fourth, Killa finally hears the reply.'),
    line('Les relais s’appellent de versant en versant malgré le Soleil Noir.', 'The relay posts call across the slopes despite the Black Sun.')),
  rumi_illa: story(
    line('La pierre qui respire', 'The breathing stone'),
    line('Au Temple du Soleil Fendu, Rumi Illa trouve une pierre qui touche quatre murs séparés.', 'At the Temple of the Split Sun, Rumi Illa finds a stone touching four separate walls.'),
    line('Chaque quartier tire la pierre vers lui.', 'Each quarter pulls the stone its way.'),
    line('La maçonne écoute la vibration du joint sec.', 'The mason listens to the vibration of the dry joint.'),
    line('Elle laisse une marge au mouvement des quatre côtés.', 'She allows room for all four sides to move.'),
    line('Quand le temple tremble, les murs se soutiennent encore.', 'When the temple shakes, the walls still support each other.')),
  sumaq_khipu: story(
    line('La dette des absents', 'Debt of the absent'),
    line('Au puits d’Uku Pacha, Sumaq trouve une dette nouée au nom d’un quartier vide.', 'At the Uku Pacha Sunwell, Sumaq finds a debt knotted against an empty quarter.'),
    line('Les cordons ont gardé la marque de mains disparues.', 'The cords remember the pressure of vanished hands.'),
    line('Un intervalle mesure la route soustraite par la Brèche.', 'A gap measures the road taken by the Breach.'),
    line('Sumaq rattache à la route les nœuds des voyageurs.', 'Sumaq ties the travellers’ knots back to the road.'),
    line('Le grenier retrouve la liste de ceux à qui il doit du maïs.', 'The granary recovers the list of people it owes maize.')),

  // Yomi no Kage
  rei_kagetsu: story(
    line('La nuit sans date', 'The undated night'),
    line('À l’Archive des Cent Noms, Rei Kagetsu retrouve un jour rayé du calendrier.', 'At the Archive of a Hundred Names, Rei Kagetsu finds a day struck from the calendar.'),
    line('Les yōkai de cette nuit ont perdu leurs tablettes.', 'The yōkai of that night have lost their tablets.'),
    line('L’encre effacée réapparaît sur les manches du copiste.', 'The missing ink appears on the copyist’s sleeves.'),
    line('Rei reconnaît le jour volé dans les plis du tissu.', 'Rei recognises the stolen day in the folds of the cloth.'),
    line('La Parade nocturne retrouve une date à célébrer.', 'The Night Parade has a date to celebrate again.')),
  aoi_mikazuki: story(
    line('Le nœud du troisième miroir', 'The third mirror’s knot'),
    line('Au sanctuaire des torii inversés, Aoi Mikazuki voit un esprit retenu par son propre reflet.', 'At the inverted torii shrine, Aoi Mikazuki sees a spirit trapped by its own reflection.'),
    line('Deux miroirs reproduisent sa peur.', 'Two mirrors echo its fear.'),
    line('Le troisième révèle le nœud de la malédiction.', 'The third reveals the knot of the curse.'),
    line('Dans sa danse, Aoi ne touche que le lien.', 'In her dance Aoi touches only the bond.'),
    line('L’esprit franchit la frontière et revient saluer sa gardienne.', 'The spirit crosses the border and returns to greet its guardian.')),
  daichi_kurogane: story(
    line('Une cloche en promenade', 'A bell on a stroll'),
    line('Sur les marches de Yomi, une cloche fêlée supplie Daichi Kurogane de ne plus la suspendre.', 'On the Yomi stairs a cracked bell begs Daichi Kurogane never to hang it up again.'),
    line('Le forgeron reconnaît un tsukumogami.', 'The smith recognises a tsukumogami.'),
    line('Sous la fêlure, deux petits pieds cherchent appui.', 'Beneath the crack two small feet search for footing.'),
    line('Daichi façonne un ancrage qui plie à chaque pas.', 'Daichi fashions an anchor that bends with every step.'),
    line('La cloche mène la Parade à son propre rythme.', 'The bell leads the Parade at its own pace.')),

  // Mandate of Nine Heavens
  lin_yue: story(
    line('Le trait de trop', 'One stroke too many'),
    line('Au Bureau des Rouleaux, Lin Yue découvre un décret signé par une étoile éteinte.', 'At the Scroll Bureau, Lin Yue finds a decree signed by an extinguished star.'),
    line('La carte des Neuf Cieux date son dernier éclat.', 'The map of the Nine Heavens dates its last light.'),
    line('Un trait de cinabre ajouté plus tard rend le Mandat éternel.', 'A later cinnabar stroke makes the Mandate eternal.'),
    line('Lin redessine la constellation devant les témoins.', 'Lin redraws the constellation before the witnesses.'),
    line('La date de révision revient sur le rouleau.', 'The review date returns to the scroll.')),
  wei_long: story(
    line('L’audience des affluents', 'A hearing for tributaries'),
    line('Wei Long arrive à la Porte du Neuvième Ciel avec une perle pleine de limon.', 'Wei Long reaches the Ninth Heaven Gate with a pearl full of silt.'),
    line('La cour exige une eau sans mémoire.', 'The court demands water without memory.'),
    line('Chaque grain de limon vient d’un affluent oublié.', 'Every grain of silt comes from a forgotten tributary.'),
    line('Le dragon réunit les voix des fleuves dans la perle.', 'The dragon gathers the rivers’ voices in the pearl.'),
    line('Le procès-verbal prend la forme d’un delta.', 'The minutes of the hearing take the shape of a delta.')),
  mei_zhen: story(
    line('Le mot pour la maison', 'A word for home'),
    line('À la Cité des Lanternes, Mei Zhen reçoit une tablette familiale frappée d’un ordre de marche.', 'In Lantern City, Mei Zhen receives a family tablet stamped with marching orders.'),
    line('Sous l’ordre, un ancêtre réclame son bol ébréché.', 'Beneath the order an ancestor asks for his chipped bowl.'),
    line('Mei reconnaît la marque d’une cuisine du quartier.', 'Mei recognises a neighbourhood kitchen’s mark.'),
    line('Le message prend le chemin du foyer.', 'The message turns homeward.'),
    line('Une famille met le couvert. La tablette échappe à la levée céleste.', 'A family sets the table. The tablet escapes the celestial draft.')),

  // Mythos Primordia
  astra_vey: story(
    line('La carte inachevée', 'The unfinished chart'),
    line('Au Temple avant les Dieux, Astra Vey trouve une carte où chaque étoile porte le même récit.', 'At the Temple Before Gods, Astra Vey finds the same story written on every star.'),
    line('Sous les inscriptions, les constellations se déplacent.', 'The constellations shift beneath the inscriptions.'),
    line('Une ligne immobile trahit la copie du Sans-Auteur.', 'A motionless line betrays the Authorless copy.'),
    line('Astra dessine aussi le mouvement des étoiles.', 'Astra maps the movement of the stars as well.'),
    line('Deux lecteurs y reconnaissent des ciels différents.', 'Two readers recognise different skies.')),
  korun_stoneborn: story(
    line('Avant la première marche', 'Before the first step'),
    line('Korun pose la main sur un temple qui prétend avoir créé sa montagne.', 'Korun touches a temple that claims to have made his mountain.'),
    line('Le granit lui rend une pluie plus ancienne.', 'The granite recalls an older rain.'),
    line('Sous les fondations résonne le pas du dernier enfant de pierre.', 'The last stone child’s footfall echoes beneath the foundations.'),
    line('Korun soulève la marche où dormait la source.', 'Korun lifts the step where the spring slept.'),
    line('Une eau plus vieille que le temple descend la pente.', 'Water older than the temple runs downhill.')),
  nyme_first_song: story(
    line('Une plage pour un souffle', 'A beach for one breath'),
    line('Sur la Mer sans Rivage, Nyme entend un naufragé fredonner le Premier Chant.', 'On the Shoreless Sea, Nyme hears a castaway humming the First Song.'),
    line('Une voyelle fait apparaître du sable.', 'A vowel brings sand into being.'),
    line('À chaque silence, les vagues reprennent la plage.', 'At every pause the waves reclaim the beach.'),
    line('Nyme et le naufragé alternent leurs souffles.', 'Nyme and the castaway take turns breathing.'),
    line('Quand passe la barque, la plage peut enfin disparaître.', 'When the boat arrives, the beach can finally disappear.')),

  // The Crownless Sea
  ysara_flint: story(
    line('Un mandat de marée', 'A term of one tide'),
    line('Au Port Sans Pavillon, Ysara Flint se découvre capitaine à vie par décret royal.', 'At the Port Without a Flag, Ysara Flint learns a royal decree has made her captain for life.'),
    line('La Couronne a déjà vendu son prochain voyage.', 'The Crown has already sold her next voyage.'),
    line('Ysara pose son manteau au milieu du pont.', 'Ysara lays her coat in the middle of the deck.'),
    line('L’équipage vote à marée basse.', 'The crew votes at low tide.'),
    line('On lui rend le manteau jusqu’au prochain port.', 'They hand the coat back until the next port.')),
  milo_quill: story(
    line('L’encre du calme mort', 'Dead calm ink'),
    line('Au Cimetière du Calme Mort, Milo Quill retrouve une fausse carte vendue à l’Empire.', 'In the Dead Calm Graveyard, Milo Quill finds a false chart he sold to the Empire.'),
    line('Une famille de pêcheurs en a hérité.', 'A fishing family has inherited it.'),
    line('Le courant impossible passe sous sa propre signature.', 'The impossible current runs under his own signature.'),
    line('Milo redessine la passe sur le dos de la quittance.', 'Milo redraws the passage on the back of the receipt.'),
    line('Les pêcheurs lui rendent sa monnaie en poisson frais.', 'The fishers give him his change in fresh fish.')),
  brann_crow: story(
    line('La trappe du retour', 'The way back up'),
    line('Au bord du maelström, Brann Crow reconnaît une galère à la courbe de ses membrures.', 'At the maelstrom’s edge Brann Crow knows a galley by the curve of its ribs.'),
    line('Il en a construit le pont inférieur.', 'He built the lower deck himself.'),
    line('Des rameurs libres y ont aménagé leurs couchettes.', 'Freed rowers have made their bunks there.'),
    line('Le charpentier inverse les gonds de la grande trappe.', 'The carpenter reverses the hatch hinges.'),
    line('La prochaine fois, la cale s’ouvrira de l’intérieur.', 'Next time the hold will open from within.')),

  // Aetherion
  lyra_hexwind: story(
    line('La loi des lecteurs', 'The readers’ law'),
    line('À la Bibliothèque des Sorts Vivants, Lyra Hexwind ouvre un livre qui réclame une licence pour se lire.', 'At the Library of Living Spells, Lyra Hexwind opens a book that needs a licence to read itself.'),
    line('Le Chancelier a scellé la première page.', 'The Chancellor has sealed the first page.'),
    line('Deux Lois se rejoignent dans la reliure.', 'Two Laws meet in the binding.'),
    line('Lyra les combine pour laisser le livre se réciter.', 'Lyra combines them so the book can recite itself.'),
    line('Les apprentis apprennent le premier chapitre par cœur.', 'The apprentices learn the first chapter by heart.')),
  orin_vale: story(
    line('La petite monnaie du miracle', 'Small change for a miracle'),
    line('À l’Académie des Sept Lois, Orin Vale reçoit la facture d’un sort de pluie.', 'At the Academy of Seven Laws, Orin Vale gets the bill for a rain spell.'),
    line('Une seule ferme paie pour toute la vallée.', 'One farm pays for the entire valley.'),
    line('Dans sa fiole, la dépense magique cristallise.', 'In his vial the cost of magic crystallises.'),
    line('Orin répartit les cristaux entre les moulins volontaires.', 'Orin shares the crystals among willing mills.'),
    line('Chaque roue rembourse une goutte à la fois.', 'Each wheel pays back a drop at a time.')),
  nessa_vire: story(
    line('Ce que garde l’armure', 'What the armour keeps'),
    line('Au Cercle Blanc, l’ancienne armure de Nessa Vire réclame la suppression de sa propre magie.', 'At the Blank Circle, Nessa Vire’s old armour demands its own magic be erased.'),
    line('La consigne des chevaliers du Néant résiste dans une boucle.', 'A Null-Knight order lingers in a buckle.'),
    line('Sous la cuirasse, un enchantement protège encore le cœur.', 'Beneath the breastplate a charm still shields the heart.'),
    line('Nessa laisse céder le septième verrou.', 'Nessa lets the seventh lock give way.'),
    line('La boucle se referme au rythme d’un battement vivant.', 'The buckle closes in time with a living beat.')),

  // Infernum
  mercy_ash: story(
    line('La dernière place du bac', 'The last seat on the ferry'),
    line('Au Marché des Contrats Brûlants, Mercy Ash voit son propre regret payer une traversée.', 'At the Market of Burning Contracts, Mercy Ash sees her own regret pay a ferry fare.'),
    line('Le billet est au nom d’une inconnue.', 'The ticket bears a stranger’s name.'),
    line('Les Auditeurs ont vendu la même faute deux fois.', 'The Auditors have sold the same fault twice.'),
    line('La passeuse accueille les deux porteuses de la dette.', 'The ferrywoman welcomes both bearers of the debt.'),
    line('Mercy laisse sa place à la nouvelle venue et prend les rames.', 'Mercy offers her seat to the newcomer and takes the oars.')),
  azael_vorn: story(
    line('La monnaie de Vharos', 'The coin of Vharos'),
    line('Azael Vorn reconnaît sur le Trône Rouge le basalte du troisième gouffre.', 'Azael Vorn recognises the basalt of the third pit in the Red Throne.'),
    line('Des fautes minuscules y sont frappées en monnaie.', 'Tiny faults are minted there as coins.'),
    line('Une fêlure traverse la couronne de Vharos sur chaque pièce.', 'A crack crosses the crown of Vharos on every coin.'),
    line('Azael suit cette fêlure jusqu’au moule royal.', 'Azael traces the crack back to the royal mould.'),
    line('La prochaine coulée donne une cloche pour les révoltés.', 'The next casting yields a bell for the rebels.')),
  morcant_bound: story(
    line('L’inventaire des maillons', 'Inventory of links'),
    line('Les Auditeurs offrent à Morcant de racheter les chaînes qu’il a jadis posées.', 'The Auditors offer to buy back the chains Morcant once fastened.'),
    line('L’ancien geôlier reconnaît chaque numéro.', 'The former jailer recognises every number.'),
    line('Dans le gouffre, un ancien prisonnier demande sa clé.', 'In the pit a former prisoner asks for his key.'),
    line('Morcant rend la clé et garde le poids des maillons.', 'Morcant gives back the key and keeps the weight of the links.'),
    line('Pour la première fois, quelqu’un sort sans lui devoir sa liberté.', 'For the first time someone leaves without owing him their freedom.')),

  // Ilyr
  seyra_tal: story(
    line('Le poids des petites lunes', 'The weight of small moons'),
    line('À l’Assemblée d’Ilyr, le siège de Seyra Tal flotte au-dessus du seuil de vote.', 'At the Ilyr Assembly, Seyra Tal’s seat floats above the voting threshold.'),
    line('Les petites colonies pèsent trop peu pour être comptées.', 'The small colonies weigh too little to count.'),
    line('Le cristal auralith entre en résonance avec cinq peuples.', 'Auralith crystal resonates with five peoples.'),
    line('Seyra accorde les sièges sans confondre leurs voix.', 'Seyra tunes the seats while keeping each voice distinct.'),
    line('Une lune minuscule demande la parole en premier.', 'A tiny moon asks to speak first.')),
  korr_venn: story(
    line('Les six empreintes', 'Six footprints'),
    line('Le Treillis de l’Architecte Pâle propose à Korr Venn une silhouette à deux jambes.', 'The Pale Architect’s Lattice offers Korr Venn a two-legged silhouette.'),
    line('Le vétéran draxid reconnaît un vieux moule de couvée.', 'The Draxid veteran recognises an old brood mould.'),
    line('Six appuis répartissent le poids de sa cuirasse.', 'Six points of contact spread the weight of his shell.'),
    line('Korr ouvre sous le moule un passage à sa mesure.', 'Korr opens a passage beneath the mould wide enough for himself.'),
    line('Derrière lui, les jeunes traversent en ordre dispersé.', 'Behind him the young cross in loose formation.')),
  ixo_9: story(
    line('Le pronom solitaire', 'The solitary pronoun'),
    line('Sur la Lune vivante Nym, Ixo-9 entend un « je » dans son chœur.', 'On the Nym Living Moon, Ixo-9 hears an “I” in the choir.'),
    line('Le collectif cherche une erreur de transmission.', 'The collective looks for a transmission error.'),
    line('La même voix répond différemment à chaque question.', 'The same voice answers each question differently.'),
    line('L’avatar mobile lui réserve un silence à chaque mesure.', 'The mobile avatar leaves it a silence in every bar.'),
    line('Le premier duo Nym se termine sur un désaccord tenu ensemble.', 'The first Nym duet ends on a disagreement held together.')),

  // The Drowned Testament
  mara_ell: story(
    line('Le verbe sous la marée', 'The verb beneath the tide'),
    line('Dans la basilique noyée, Mara Ell lit une phrase qui ordonne sa propre traduction.', 'In the drowned basilica, Mara Ell reads a sentence that orders its own translation.'),
    line('La fin du verset imite la voix de sa lectrice.', 'The end of the verse mimics its reader’s voice.'),
    line('La linguiste de Pelagic reconnaît un impératif.', 'The Pelagic linguist recognises an imperative.'),
    line('Elle décrit le rôle du verbe sans reprendre l’appel.', 'She describes the verb’s function without repeating the call.'),
    line('Son rapport arrive à l’Institut. La salle de lecture reste silencieuse.', 'Her report reaches the Institute. The reading room stays silent.')),
  jonas_mire: story(
    line('Le feu fixe', 'The steady light'),
    line('À marée basse, Jonas Mire compte deux phares dans le port de Greywake.', 'At low tide Jonas Mire counts two lighthouses in Greywake Harbor.'),
    line('Le second répète chaque signal à l’envers.', 'The second repeats every signal backwards.'),
    line('Le gardien reconnaît la cadence du cylindre de cire.', 'The keeper knows the rhythm of the wax cylinder.'),
    line('Jonas laisse brûler une lumière continue.', 'Jonas lets one steady light burn.'),
    line('Au matin, les barques retrouvent le quai à l’odeur de la lampe.', 'By morning the boats find the quay by the smell of lamp oil.')),
  oona_vell: story(
    line('La carte au plafond', 'The chart on the ceiling'),
    line('À l’Observatoire, Oona Vell rêve d’une côte qui disparaît sous le regard.', 'At the Observatory, Oona Vell dreams of a coast that vanishes under scrutiny.'),
    line('Son compas indique un angle impossible.', 'Her compass points to an impossible angle.'),
    line('Les paupières closes, elle retrouve les récifs au toucher.', 'With closed eyes she finds the reefs by touch.'),
    line('Oona trace leur relief au plafond de sa cabine.', 'Oona traces their contours on her cabin ceiling.'),
    line('Les veilleurs lisent la carte dans l’ombre des hamacs.', 'The watch reads the chart in the shadows of the hammocks.')),

  // Valedor
  aelwen_starbough: story(
    line('La lisière commune', 'A shared forest edge'),
    line('Au Pic Creux, Aelwen Starbough retrouve un bornage elfique sous les racines.', 'At Hollow Peak, Aelwen Starbough finds an elven boundary marker beneath the roots.'),
    line('Une clause réserve la forêt au peuple le plus ancien.', 'A clause reserves the forest for the oldest people.'),
    line('La pluie révèle des traces de sept mains dans l’argile.', 'Rain reveals the marks of seven hands in clay.'),
    line('L’éclaireuse suit les sept sentiers jusqu’à la Cité Libre.', 'The scout follows the seven paths to the Free City.'),
    line('À la lisière, les premiers éclaireurs se relaient sans péage.', 'At the forest edge the first scouts change shifts without paying a toll.')),
  brokk_embervein: story(
    line('Le serment du métal', 'The metal’s oath'),
    line('Au Trône aux Sept Fragments, Brokk Embervein reconnaît le poinçon de son clan.', 'At the Throne of Seven Fragments, Brokk Embervein recognises his clan’s hallmark.'),
    line('Le métal appelle encore un roi.', 'The metal still calls for a king.'),
    line('L’enclume répond par sept notes distinctes.', 'The anvil answers with seven distinct notes.'),
    line('Brokk retrouve le serment sous la marque royale.', 'Brokk recovers the oath beneath the royal mark.'),
    line('Il forge sept anneaux pour les délégués. Le trône reste vide.', 'He forges seven rings for the delegates. The throne stays empty.')),
  goruk_ash_tusk: story(
    line('Le rôle vacant', 'A vacant role'),
    line('À la Cité Libre, Goruk Ash-Tusk lit une chronique où les orcs attaquent toujours les premiers.', 'In the Free City, Goruk Ash-Tusk reads a chronicle where orcs always attack first.'),
    line('Le Lich a laissé la prochaine page ouverte.', 'The Lich has left the next page open.'),
    line('Le chef élu apporte le procès-verbal de son assemblée.', 'The elected chief brings his assembly’s minutes.'),
    line('Le premier vote concerne le prix du blé.', 'The first vote concerns wheat prices.'),
    line('Le chroniqueur demande à Goruk de revenir pour les semailles.', 'The chronicler asks Goruk back for sowing season.')),

  // Aevum
  elise_varenne: story(
    line('Quatre fois chez soi', 'Home four times'),
    line('À minuit, Élise Varenne voit quatre fenêtres s’allumer à son ancienne adresse de Lume.', 'At midnight, Élise Varenne sees four windows light up at her old Lume address.'),
    line('Son passeport donne quatre années de naissance.', 'Her passport gives four years of birth.'),
    line('Le Ministère lui offre un passé sans contradiction.', 'The Ministry offers her a past free of contradictions.'),
    line('Élise envoie le même signal aux quatre fenêtres.', 'Élise sends the same signal to all four windows.'),
    line('Quatre réponses différentes la reconnaissent.', 'Four different replies recognise her.')),
  tomas_grey: story(
    line('Le socle de demain', 'Tomorrow’s plinth'),
    line('Le Ministère inaugure un monument que Tomas Grey aurait construit cent ans plus tôt.', 'The Ministry unveils a monument Tomas Grey supposedly built a century earlier.'),
    line('Le socle porte son sceau du Commonwealth du Ciel.', 'The plinth bears his Sky Commonwealth seal.'),
    line('Le mortier n’a pas fini de sécher.', 'The mortar is still wet.'),
    line('Tomas démonte la façade de cette victoire rétroactive.', 'Tomas takes down the façade of this retroactive victory.'),
    line('Sous le socle, le marché de la veille reprend ses ventes.', 'Beneath the plinth yesterday’s market resumes trading.')),
  safiya_nadir: story(
    line('Deux journaux de bord', 'Two logbooks'),
    line('Safiya Nadir présente au Moteur de l’Histoire Unique deux journaux du même navire.', 'Safiya Nadir brings two logs of the same ship to the One True History Engine.'),
    line('Le premier s’arrête sur un naufrage.', 'The first ends in a shipwreck.'),
    line('Le second raconte la fondation de l’Assemblée Océanique.', 'The second recounts the founding of the Oceanic Assembly.'),
    line('Safiya date les deux encres avant le tri du Moteur.', 'Safiya dates both inks before the Engine sorts them.'),
    line('Aux Archives, les deux livres partagent une cote et gardent leur fin.', 'In the Archives the books share a shelf mark and keep their endings.'))
};
